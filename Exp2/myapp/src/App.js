import { useState } from "react";

function App() 
{
  const[data1,setdata1] = useState('');
  const[data2,setdata2] = useState('');
  const[root,setroot] = useState('');

  const Hash=(text)=>
  {
    let hash=0;
    for(let i=0;i<text.length;i++)
    {

      hash = (hash*31+text.charCodeAt(i))%9999;
    }
    return "H"+hash.toString(16);
  };

  const CheckData=()=>
  {
    if(!data1 || !data2) return;
    const hash1 = Hash(data1);
    const hash2 = Hash(data2);
    const roothash = Hash(data1+data2);
    setroot(`${roothash}`);
  }
  return (
    <div className="container">
      <h1>Simple Merkle Tree</h1>
      <div className="box1">
        <input type="text" value={data1} onChange={(e)=>setdata1(e.target.value)} className="input" placeholder="Enter the Data"/>
        <input type="text" value={data2} onChange={(e)=>setdata2(e.target.value)} className="input" placeholder="Enter the Data"/>
        <button type="submit" onClick={CheckData} className="btn">Generate</button>
      </div>
      <div className="result">
        {root &&(
          <>
          <h2>Leaf Values</h2>
          <p>Leaf Node Value 1 : {data1}</p>
          <p>Leaf Node Value 2 : {data2}</p>

          <h2>Leaf Hash Values</h2>
          <p>Leaf Node Hash Value 1: {Hash(data1)}</p>
          <p>Leaf Node Hash Value 2: {Hash(data2)}</p>

          <h2>Merkle Root</h2>
          <p>Root Hash : {Hash(data1+data2)}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
