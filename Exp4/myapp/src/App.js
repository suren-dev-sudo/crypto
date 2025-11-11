import { useState } from "react";

function App() 
{
  const[traderid,settraderid] = useState('');
  const[tradername,settradername] = useState('');
  const[assetname,setassetname] = useState('');
  const[owner,setowner] = useState('');
  const[fromtrader,setfromtrader] =useState('');
  const[totrader,settotrader] = useState('');
  const[transfer,settransfer] = useState('');
  const[ledger,setledger] = useState([]);
  const[transaction,settransaction] = useState('');

  const gettime =()=> new Date().toLocaleString(); 
  const registertrader=()=>
  {
    if(!traderid || !tradername)
    {
      alert("Enter the Trader ID and Trader Name");
      return;
    }

    const newTrader = {id:traderid,name:tradername,assets:[]};
    const updatedLedger = [...ledger];
    updatedLedger.push(newTrader);
    setledger(updatedLedger);

    const newTransaction =  `[${gettime()}] New Trader Registered - Trader ID : - ${traderid} , Trader Name : - ${tradername}\n`;
    settransaction(transaction+newTransaction);

    displayLedger();
    settraderid('');
    settradername('');
  };

  const registerAsset=()=>
  {
    if(!assetname || !owner)
    {
      alert("Enter the Asset Name and Owner ID");
      return;
    }

    const updatedLedger = [...ledger];
    let found = false;
    let newTransaction;
    for(let i=0;i<updatedLedger.length;i++)
    {
      if(updatedLedger[i].id===owner)
      {
        found = true;
        updatedLedger[i].assets.push(assetname);
        newTransaction = `[${gettime()}] New Asset : ${assetname} Added to the Trader ID : - ${owner}, Trader Name : ${updatedLedger[i].name} \n`;
        break;
      }
    }
    if(!found)
    {
      newTransaction = `[${gettime()}] Trader Not Found\n`;
    }

    setledger(updatedLedger);
    settransaction(transaction+newTransaction);
    displayLedger();
    setassetname('');
    setowner('');
  };

  const transferAsset=()=>
  {
    if(!fromtrader ||!totrader ||!transfer)
    {
      alert("Enter all the three Details for Transfer");
      return;
    }

    const updatedLedger = [...ledger];
    let found = false;
    let newTransaction;
    let fromtra = null;
    let totra = null;
    for(let i=0;i<updatedLedger.length;i++)
    {
      if(updatedLedger[i].id===fromtrader)
      {
        fromtra = updatedLedger[i];
      }

      if(updatedLedger[i].id===totrader)
      {
        totra = updatedLedger[i];
      }
    }

    if(fromtra && totra)
    {
      const index = fromtra.assets.indexOf(transfer);
      if(index!==-1)
      {
        fromtra.assets.splice(index,1);
        totra.assets.push(transfer);
        newTransaction = `[${gettime()}] Asset : ${transfer} is Transfered from Trader : ${fromtra.name} to Trader : ${totra.name}\n`;
      }
      else
      {
        newTransaction = `[${gettime()}] Asset : ${transfer} is not found\n`;
      }
    }
    else
    {
      newTransaction = `[${gettime()}] Both the Trader are not Found..\n`;
    }

    setledger(updatedLedger);
    settransaction(transaction+newTransaction);

    displayLedger();
    setfromtrader('');
    settotrader('');
    settransfer('');
  };

  const displayLedger=()=>
  {
    let display="";
    for(let i=0;i<ledger.length;i++)
    {
      const u = ledger[i];
      display+=`Trader ID : ${u.id} , Trader Name : ${u.name} , Assets : ${u.assets}\n`;
    }
    return display;
  }
  return (
    <div className="container">
      <h1>Asset Transfer Application</h1>
      <div className="box1">
        <h3>Register Trader</h3>
        <input type="text" value={traderid} onChange={(e)=>settraderid(e.target.value)} placeholder="Enter the Trader ID" className="input"/>
        <input type="text" value={tradername} onChange={(e)=>settradername(e.target.value)} placeholder="Enter the Trader Name" className="input"/>
        <button type="submit" onClick={registertrader} className="btn">Register</button>
      </div>
      <div className="box2">
        <h3>Register Asset</h3>
        <input type="text" value={assetname} onChange={(e)=>setassetname(e.target.value)} placeholder="Enter the Asset Name" className="input"/>
        <input type="text" value={owner} onChange={(e)=>setowner(e.target.value)} placeholder="Enter the Trader ID" className="input"/>
        <button type="submit" onClick={registerAsset} className="btn">Register</button>
      </div>
      <div className="box3">
        <h3>Transfer Asset</h3>
        <input type="text" value={fromtrader} onChange={(e)=>setfromtrader(e.target.value)} placeholder="Enter the From Trader ID" className="input"/>
        <input type="text" value={totrader} onChange={(e)=>settotrader(e.target.value)} placeholder="Enter the To Trader ID" className="input"/>
        <input type="text" value={transfer} onChange={(e)=>settransfer(e.target.value)} placeholder="Enter the Transfer Asset Name" className="input"/>
        <button type="submit" onClick={transferAsset} className="btn">Transfer</button>
      </div>
      <div className="box4">
        <h3>Ledger</h3>
        <pre>{displayLedger() || "NIL"}</pre>
      </div>
      <div className="box5">
        <h3>Transactional Data Block</h3>
        <pre>{transaction || "No Transactions Yet"}</pre>
      </div>
    </div>
  );
}

export default App;
