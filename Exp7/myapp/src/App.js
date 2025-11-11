import { use, useState } from "react";

function App() 
{
  const[pid,setpid] = useState('');
  const[pname,setpname] = useState('');
  const[price,setprice] = useState('');
  const[prid,setprid] = useState('');
  const[bid,setbid] = useState('');
  const[bname,setbname] = useState('')
  const[bprice,setbprice] = useState('');
  const[ledger,setledger] = useState([]);
  const[transction,settransaction] = useState('');

  const gettime=()=> new Date().toLocaleString();
  const registerProperty=()=>
  {
    if(!pid || !pname)
    {
      alert("Enter the Property ID and Property Name");
      return;
    }

    const newProperty = {id:pid,name:pname,startprice:parseInt(price),highprice:parseInt(price),bidder:"None"};
    const updatedLedger = [...ledger];
    updatedLedger.push(newProperty);
    setledger(updatedLedger);

    const newTransaction = `[${gettime()}] New Property Registered - Property ID : - ${pid} , Property Name : - ${pname}\n`;
    settransaction(transction+newTransaction);

    setpid('');
    setpname('');
  };

  const bidProperty=()=>
  {
    if(!prid || !bid || !bname ||!bprice)
    {
      alert("Enter all the details");
      return;
    }

    const updatedLedger = [...ledger];
    let found = false;
    let newTransaction;
    for(let i=0;i<updatedLedger.length;i++)
    {
      if(updatedLedger[i].id===prid)
      {
        if(updatedLedger[i].highprice < parseInt(bprice))
        {
          found = true;
          updatedLedger[i].highprice = bprice;
          newTransaction = `[${gettime()}] Bidder ${bname} bidded to the Property ${updatedLedger[i].name} with amount of ${bprice}\n`;
          break;
        }
        else
        {
          newTransaction = `[${gettime()}] Bidder ${bname} bidded to the Property ${updatedLedger[i].name} with amount of ${bprice} but it is less\n`;
        }
      }
      else
      {
         newTransaction = `[${gettime()}] Property Not Found\n`;
      }
    }

    setledger(updatedLedger);
    settransaction(transction+newTransaction);

    setprid('');
    setbid('');
    setbname('');
    setbprice('');
  };

  const displayLedger=()=>
  {
    let display="";
    for(let i=0;i<ledger.length;i++)
    {
      const u = ledger[i];
      display += `Property ID : ${u.id} , Property Name : ${u.name} , Starting Price : ${u.startprice} , Highest Price : ${u.highprice} , Bidder : ${u.bidder}\n`;
    }
    return display;
  }
  return (
    <div className="container">
      <h1>Auction Application</h1>
      <div className="box1">
        <h3>Register Property</h3>
        <input type="text" value={pid} onChange={(e)=>setpid(e.target.value)} className="input" placeholder="Enter the Property ID"/>
        <input type="text" value={pname} onChange={(e)=>setpname(e.target.value)} className="input" placeholder="Enter the Property Name"/>
        <input type="text" value={price} onChange={(e)=>setprice(e.target.value)} className="input" placeholder="Enter the Property Price"/>
        <button type="submit" onClick={registerProperty}>Register</button>
      </div>
      <div className="box2">
        <h3>Bid the Property</h3>
        <input type="text" value={prid} onChange={(e)=>setprid(e.target.value)} className="input" placeholder="Enter the Property ID"/>
        <input type="text" value={bid} onChange={(e)=>setbid(e.target.value)} className="input" placeholder="Enter the Bidder ID"/>
        <input type="text" value={bname} onChange={(e)=>setbname(e.target.value)} className="input" placeholder="Enter the Bidder Name"/>
        <input type="text" value={bprice} onChange={(e)=>setbprice(e.target.value)} className="input" placeholder="Enter the Bidding Amount"/>
        <button type="submit" onClick={bidProperty}>Bid</button>
      </div>
      <div className="box3">
        <h3>Ledger</h3>
        <pre>{displayLedger() || "NIL"}</pre>
      </div>
      <div className="box4">
        <h3>Transactional Block</h3>
        <pre>{transction || "No Transaction Yet.."}</pre>
      </div>
    </div>
  );
}

export default App;
