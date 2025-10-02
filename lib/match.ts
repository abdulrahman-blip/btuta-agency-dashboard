import type { MatchRequest, Package } from './types';
import companies from '@/data/companies.json';
import hotels from '@/data/hotels.json';
import activities from '@/data/activities.json';
import transport from '@/data/transport.json';
import rules from '@/data/pricing_rules.json';
import constraints from '@/data/constraints.json';

function dateInRange(dateStr: string, start: string, end: string): boolean {
  const d = new Date(dateStr), s = new Date(start), e = new Date(end);
  return d >= s && d <= e;
}

export function buildPackages(req: MatchRequest): Package[] {
  const { destinationCity, nights, groupSize } = req;
  const startDate = new Date().toISOString().slice(0,10);
  const eligible = companies.filter(c => hotels.some(h => h.company_id===c.company_id && h.city.toLowerCase()===destinationCity.toLowerCase()));
  const results: Package[] = [];

  for(const c of eligible){
    const H = hotels.filter(h => h.company_id===c.company_id && h.city.toLowerCase()===destinationCity.toLowerCase()).filter(h => h.min_nights <= nights);
    if(!H.length) continue;
    const chosenHotel = H[0];

    let hotelPrice = chosenHotel.price_per_night;
    rules.filter(r => r.company_id===c.company_id && r.applies_to==='hotel' && r.target_id===chosenHotel.hotel_id)
      .forEach(r => { if(r.type==='season_multiplier' && dateInRange(startDate, r.start_date, r.end_date)) hotelPrice *= r.value; });

    const A = activities.filter(a => a.company_id===c.company_id && a.city.toLowerCase()===destinationCity.toLowerCase()).slice(0,2);
    const T = transport.find(t => t.company_id===c.company_id) || null;

    let total = hotelPrice * nights;
    const breakdown: any = {
      hotel: { name: chosenHotel.hotel_name, nights, price_per_night: Math.round(hotelPrice*100)/100, subtotal: Math.round(hotelPrice*nights*100)/100 }
    };
    if(A.length){
      breakdown.activities = A.map(a => ({ name: a.activity_name, price: a.price, subtotal: a.price * (a.price_type==='per_person'? groupSize : 1) }));
      total += breakdown.activities.reduce((s:any,x:any)=>s+x.subtotal,0);
    }
    if(T){
      const times = T.pricing_model==='per_day'? nights : 1;
      breakdown.transport = { mode: T.mode, pricing_model: T.pricing_model, price: T.price, subtotal: T.price * times };
      total += breakdown.transport.subtotal;
    }

    // score
    let score = 0;
    if(chosenHotel.city.toLowerCase()===destinationCity.toLowerCase()) score += 40;
    if(T) score += 10;
    if(A.length>=1) score += 15;
    if(req.budgetPerPerson){
      const budgetTotal = req.budgetPerPerson * groupSize;
      score += total <= budgetTotal ? 25 : 10;
    } else score += 20;

    results.push({ company_id: c.company_id, company_name: c.company_name, score: Math.round(score), currency: 'USD', total_price: Math.round(total*100)/100, breakdown });
  }

  return results.sort((a,b)=>b.score-a.score).slice(0,5);
}
