'use client';
import React, { useEffect, useMemo, useState } from 'react';
import seedCompanies from '@/data/companies.json';
import seedHotels from '@/data/hotels.json';
import seedActivities from '@/data/activities.json';
import seedTransport from '@/data/transport.json';
import seedRules from '@/data/pricing_rules.json';
import seedConstraints from '@/data/constraints.json';

type Company = typeof seedCompanies[number];
type Hotel = typeof seedHotels[number];
type Activity = typeof seedActivities[number];
type Vehicle = typeof seedTransport[number];
type Rule = typeof seedRules[number];
type Constraint = typeof seedConstraints[number];

function usePersisted<T>(key: string, seed: T){
  const [data, setData] = useState<T>(seed as T);
  useEffect(()=>{
    const raw = localStorage.getItem(key);
    if(raw){ setData(JSON.parse(raw)); }
  }, [key]);
  useEffect(()=>{ localStorage.setItem(key, JSON.stringify(data)); }, [key, data]);
  return [data, setData] as const;
}

export default function Agency(){
  const [companies, setCompanies] = usePersisted<Company[]>('btuta_companies', seedCompanies);
  const [hotels, setHotels] = usePersisted<Hotel[]>('btuta_hotels', seedHotels);
  const [activities, setActivities] = usePersisted<Activity[]>('btuta_activities', seedActivities);
  const [transport, setTransport] = usePersisted<Vehicle[]>('btuta_transport', seedTransport);
  const [rules, setRules] = usePersisted<Rule[]>('btuta_rules', seedRules);
  const [allConstraints, setAllConstraints] = usePersisted<Constraint[]>('btuta_constraints', seedConstraints);

  const [companyId, setCompanyId] = useState(companies[0]?.company_id || '');
  const c = useMemo(()=> companies.find(x=>x.company_id===companyId), [companies, companyId]);

  const cHotels = useMemo(()=> hotels.filter(h=>h.company_id===companyId), [hotels, companyId]);
  const cActivities = useMemo(()=> activities.filter(a=>a.company_id===companyId), [activities, companyId]);
  const cTransport = useMemo(()=> transport.filter(t=>t.company_id===companyId), [transport, companyId]);
  const cRules = useMemo(()=> rules.filter(r=>r.company_id===companyId), [rules, companyId]);
  const cConstraint = useMemo(()=> allConstraints.find(x=>x.company_id===companyId), [allConstraints, companyId]);

  const addHotel = () => {
    const id = 'H' + (Math.random()*1e6|0);
    setHotels([...hotels, { company_id: companyId, hotel_id: id, hotel_name: 'New Hotel', city: c?.city || 'City', stars: 4, room_type: 'Double', price_per_night: 100, currency: 'USD', season: 'Low', min_nights: 1 } as Hotel]);
  };
  const addActivity = () => {
    const id = 'A' + (Math.random()*1e6|0);
    setActivities([...activities, { company_id: companyId, activity_id: id, activity_name: 'New Activity', city: c?.city || 'City', duration_hours: 4, price_type: 'per_person', price: 20, currency: 'USD', includes_transport: false } as Activity]);
  };
  const addVehicle = () => {
    const id = 'T' + (Math.random()*1e6|0);
    setTransport([...transport, { company_id: companyId, transport_id: id, mode: 'Private Car', capacity: 3, pricing_model: 'per_day', price: 60, currency: 'USD' } as Vehicle]);
  };

  return (
    <main className="grid" style={{gap:16}}>
      <div className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <h2 style={{fontSize:18,fontWeight:800}}>Agency Catalog</h2>
          <div style={{fontSize:12,color:'#6b7280'}}>Manage your company catalog. Data is stored in your browser (localStorage) for MVP.</div>
        </div>
        <div>
          <select value={companyId} onChange={e=>setCompanyId(e.target.value)}>
            {companies.map(co => <option key={co.company_id} value={co.company_id}>{co.company_name}</option>)}
          </select>
        </div>
      </div>

      <section className="grid grid-3">
        <div className="card"><div style={{fontSize:12,color:'#6b7280'}}>Hotels</div><div style={{fontSize:24,fontWeight:800}}>{cHotels.length}</div></div>
        <div className="card"><div style={{fontSize:12,color:'#6b7280'}}>Activities</div><div style={{fontSize:24,fontWeight:800}}>{cActivities.length}</div></div>
        <div className="card"><div style={{fontSize:12,color:'#6b7280'}}>Vehicles</div><div style={{fontSize:24,fontWeight:800}}>{cTransport.length}</div></div>
      </section>

      <section className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <h3 style={{fontWeight:700}}>Hotels</h3>
          <button onClick={addHotel}>+ Add Hotel</button>
        </div>
        <table>
          <thead><tr><th>Hotel</th><th>City</th><th>Stars</th><th>Room</th><th>Price/Night</th><th>Season</th><th></th></tr></thead>
        <tbody>
          {cHotels.map(h => (
            <tr key={h.hotel_id}>
              <td><input defaultValue={h.hotel_name} onBlur={e=>{ h.hotel_name = e.target.value; setHotels([...hotels]); }} /></td>
              <td><input defaultValue={h.city} onBlur={e=>{ h.city = e.target.value; setHotels([...hotels]); }} /></td>
              <td><input type="number" defaultValue={h.stars} onBlur={e=>{ h.stars = Number(e.target.value); setHotels([...hotels]); }} /></td>
              <td><input defaultValue={h.room_type} onBlur={e=>{ h.room_type = e.target.value; setHotels([...hotels]); }} /></td>
              <td><input type="number" defaultValue={h.price_per_night} onBlur={e=>{ h.price_per_night = Number(e.target.value); setHotels([...hotels]); }} /></td>
              <td><input defaultValue={h.season} onBlur={e=>{ h.season = e.target.value; setHotels([...hotels]); }} /></td>
              <td><button onClick={()=> setHotels(hotels.filter(x=>x.hotel_id!==h.hotel_id))}>Delete</button></td>
            </tr>
          ))}
        </tbody>
        </table>
      </section>

      <section className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <h3 style={{fontWeight:700}}>Activities</h3>
          <button onClick={addActivity}>+ Add Activity</button>
        </div>
        <table>
          <thead><tr><th>Activity</th><th>City</th><th>Duration (h)</th><th>Price</th><th>Includes Transport</th><th></th></tr></thead>
          <tbody>
            {cActivities.map(a => (
              <tr key={a.activity_id}>
                <td><input defaultValue={a.activity_name} onBlur={e=>{ a.activity_name=e.target.value; setActivities([...activities]); }} /></td>
                <td><input defaultValue={a.city} onBlur={e=>{ a.city=e.target.value; setActivities([...activities]); }} /></td>
                <td><input type="number" defaultValue={a.duration_hours} onBlur={e=>{ a.duration_hours=Number(e.target.value); setActivities([...activities]); }} /></td>
                <td><input type="number" defaultValue={a.price} onBlur={e=>{ a.price=Number(e.target.value); setActivities([...activities]); }} /></td>
                <td><select defaultValue={a.includes_transport? 'yes':'no'} onChange={e=>{ a.includes_transport = e.target.value==='yes'; setActivities([...activities]); }}><option value='no'>No</option><option value='yes'>Yes</option></select></td>
                <td><button onClick={()=> setActivities(activities.filter(x=>x.activity_id!==a.activity_id))}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <h3 style={{fontWeight:700}}>Transport</h3>
          <button onClick={addVehicle}>+ Add Vehicle</button>
        </div>
        <table>
          <thead><tr><th>Mode</th><th>Capacity</th><th>Pricing</th><th>Price</th><th></th></tr></thead>
          <tbody>
            {cTransport.map(t => (
              <tr key={t.transport_id}>
                <td><input defaultValue={t.mode} onBlur={e=>{ t.mode=e.target.value; setTransport([...transport]); }} /></td>
                <td><input type="number" defaultValue={t.capacity} onBlur={e=>{ t.capacity=Number(e.target.value); setTransport([...transport]); }} /></td>
                <td><select defaultValue={t.pricing_model} onChange={e=>{ t.pricing_model=e.target.value as any; setTransport([...transport]); }}><option value='per_day'>per_day</option><option value='per_transfer'>per_transfer</option></select></td>
                <td><input type="number" defaultValue={t.price} onBlur={e=>{ t.price=Number(e.target.value); setTransport([...transport]); }} /></td>
                <td><button onClick={()=> setTransport(transport.filter(x=>x.transport_id!==t.transport_id))}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid grid-2">
        <div className="card">
          <h3 style={{fontWeight:700, marginBottom:8}}>Pricing Rules</h3>
          <table><thead><tr><th>Target ID</th><th>Type</th><th>Value</th><th>From</th><th>To</th></tr></thead><tbody>
            {cRules.map(r => (<tr key={r.rule_id}><td>{r.target_id}</td><td>{r.type}</td><td>{r.value}</td><td>{r.start_date}</td><td>{r.end_date}</td></tr>))}
          </tbody></table>
        </div>
        <div className="card">
          <h3 style={{fontWeight:700, marginBottom:8}}>Constraints</h3>
          {cConstraint ? (
            <table><tbody>
              <tr><td>Min Group Size</td><td>{cConstraint.min_group_size}</td></tr>
              <tr><td>Max Group Size</td><td>{cConstraint.max_group_size}</td></tr>
              <tr><td>Min Lead Days</td><td>{cConstraint.min_lead_days}</td></tr>
            </tbody></table>
          ) : <div style={{color:'#6b7280'}}>No constraints.</div>}
        </div>
      </section>
    </main>
  );
}
