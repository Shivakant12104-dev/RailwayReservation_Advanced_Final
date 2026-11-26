import React,{useState} from "react";
import {createRoot} from "react-dom/client";
import "./style.css";
function App(){
 const [pnr,setPnr]=useState("");
 return <main>
  <header><small>SMART RAIL</small><h1>Advanced Railway Reservation</h1>
  <p>Secure booking • Smart allocation • RAC/WL • PNR • Analytics</p></header>
  <section><h2>PNR Status</h2><input value={pnr} onChange={e=>setPnr(e.target.value)} placeholder="Enter PNR"/><button>Check Status</button>
  <p>{pnr ? "PNR lookup UI ready for API integration." : "Enter a PNR to begin."}</p></section>
 </main>
}
createRoot(document.getElementById("root")).render(<App/>);
