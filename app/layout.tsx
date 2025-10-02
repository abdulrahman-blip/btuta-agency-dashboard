import React from 'react';
import './globals.css';

export const metadata = {
  title: 'btuta.ai – Agency Dashboard (MVP)',
  description: 'Catalog manager for agencies (hotels, activities, transport, extras)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{maxWidth:1100, margin:'0 auto', padding:16}}>
          <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0'}}>
            <div style={{display:'flex',gap:12,alignItems:'center'}}>
              <div style={{width:36,height:36,borderRadius:12,background:'#e5e7eb'}}/>
              <div>
                <div style={{fontWeight:700}}>btuta.ai</div>
                <div style={{fontSize:12,color:'#6b7280'}}>Agency Dashboard · MVP</div>
              </div>
            </div>
            <nav style={{display:'flex',gap:12}}>
              <a href="/">Home</a>
              <a href="/agency">Agency</a>
              <a href="/api-docs">API</a>
            </nav>
          </header>
          {children}
          <footer style={{fontSize:12,color:'#6b7280',padding:'24px 0'}}>© {new Date().getFullYear()} btuta.ai</footer>
        </div>
      </body>
    </html>
  );
}
