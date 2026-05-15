
import {useEffect,useState} from 'react';

export default function Home(){
 const [data,setData]=useState({});
 useEffect(()=>{fetch('http://localhost:4000/api/metrics').then(r=>r.json()).then(setData);},[]);

 return (
  <div style={{padding:20}}>
   <h1>Avatar Studio SaaS</h1>
   <p>Users: {data.users}</p>
   <p>Revenue: ${data.revenue}</p>
   <button onClick={()=>fetch('/api/checkout')}>Upgrade</button>
  </div>
 );
}
