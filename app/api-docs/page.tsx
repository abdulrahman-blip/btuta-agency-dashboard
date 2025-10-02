export default function APIDocs(){
  return (
    <main className="grid" style={{gap:16}}>
      <h1 style={{fontSize:24,fontWeight:800}}>API · Matching</h1>
      <p>Chatbot calls the endpoint below to build <b>single-company</b> packages.</p>
      <pre style={{background:'#0b1020',color:'#cbd5e1',padding:12,borderRadius:12,overflowX:'auto'}}>
POST /api/match
Content-Type: application/json

{`{
  "destinationCity": "Amman",
  "nights": 7,
  "groupSize": 4,
  "budgetPerPerson": 300,
  "interests": ["family", "relax"],
  "paymentPreference": "USDC|BTUTA"
}`}
      </pre>
    </main>
  )
}
