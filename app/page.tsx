export default function Home(){
  return (
    <main className="grid" style={{gap:16}}>
      <h1 style={{fontSize:24,fontWeight:800}}>btuta.ai – Agency Dashboard (MVP)</h1>
      <div className="grid grid-3">
        <div className="card">
          <div style={{fontWeight:700, marginBottom:8}}>1) Manage Catalog</div>
          <p style={{color:'#374151'}}>Hotels, Activities, Transport, Extras, Pricing Rules & Constraints.</p>
        </div>
        <div className="card">
          <div style={{fontWeight:700, marginBottom:8}}>2) Matching API</div>
          <p style={{color:'#374151'}}>Chatbot calls <code>/api/match</code> to build single-company packages.</p>
        </div>
        <div className="card">
          <div style={{fontWeight:700, marginBottom:8}}>3) Crypto-Ready</div>
          <p style={{color:'#374151'}}>Designed to accept USDC & BTUTA token (auto-swap friendly).</p>
        </div>
      </div>
      <a href="/agency"><button className="primary">Open Agency Dashboard</button></a>
    </main>
  )
}
