import { useState } from "react";

function App() 
{
  const[recordid,setrecordid] = useState('');
  const[recordname,setrecordname] = useState('');
  const[searchid,setsearchid] = useState('');
  const[ledger,setledger] = useState('');
  const[transaction,settransaction] = useState('');

  const gettime=()=> new Date().toLocaleString();
  const registerRecord=()=>
  {
    if(!recordid || !recordname)
    {
      alert("Enter the Record ID and Record Name");
      return;
    }

    const newRecord = {id:recordid,name:recordname};
    const updatedLedger = [...ledger];
    updatedLedger.push(newRecord);
    setledger(updatedLedger);

    const newTransaction = `[${gettime()}] New Record Generated - Record ID : ${recordid} , Record Name : ${recordname}\n`;
    settransaction(transaction+newTransaction);
    displayLedger();
    setrecordid('');
    setrecordname('');
  };

  const searchRecord=()=>
  {
    if(!searchid)
    {
      alert("Enter the Search ID");
      return;
    }

    let found;
    const updatedLedger = [...ledger];
    for(let i=0;i<updatedLedger.length;i++)
    {
      if(updatedLedger[i].id===searchid)
      {
        found = updatedLedger[i];
        break;
      }
    }

    let newTransaction;
    if(found)
    {
      newTransaction = `[${gettime()}]  Record Found - Record ID : ${found.id} , Record Name : ${found.name}\n`;
    }
    else
    {
      newTransaction = `[${gettime()}]  Record Not Found - Record ID : ${searchid}\n`;
    }

    setledger(updatedLedger);
    settransaction(transaction+newTransaction);
    displayLedger();
    setsearchid('');
  };

  const displayLedger=()=>
  {
    let display="";
    for(let i=0;i<ledger.length;i++)
    {
      const u = ledger[i];
      display += `Record ID : - ${u.id} , Record Name : - ${u.name}`
    }
    return display
  }

  return (
    <div className="container">
      <h1>Simulated Fabric Network</h1>
      <p>Enter the data to simulate to fabric network</p>
      <div className="box1">
        <h2>Register the Record</h2>
        <input type="text" value={recordid} onChange={(e)=>setrecordid(e.target.value)} placeholder="Enter the Record ID" className="input"/>
        <input type="text" value={recordname} onChange={(e)=>setrecordname(e.target.value)} placeholder="Enter the Record Name" className="input"/>
        <button type="submit" onClick={registerRecord} className="btn">Register</button>
      </div>
      <div className="box2">
        <h2>Search the Record</h2>
        <input type="text" value={searchid} onChange={(e)=>setsearchid(e.target.value)} placeholder="Enter the Record ID" className="input"/>
        <button type="submit" onClick={searchRecord} className="btn">Search</button>
      </div>
      <div className="box3">
        <h2>Ledger</h2>
        <pre>{displayLedger() || "NIL"}</pre>
      </div>
      <div className="box4">
        <h2>Transactional Data Block</h2>
        <pre>{transaction|| "No Transaction Yet"}</pre>
      </div>
    </div>
  );
}

export default App;
