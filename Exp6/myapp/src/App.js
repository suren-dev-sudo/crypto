import { useState } from "react";

function App() 
{
  const[userid,setuserid] = useState('');
  const[username,setusername] = useState('');
  const[ptsid,setptsid] = useState('');
  const[pts,setpts] = useState('');
  const[ledger,setledger] = useState([]);
  const[transaction,settransaction] = useState('');

  const gettime=()=> new Date().toLocaleString();
  const registerUser=()=>
  {
    if(!userid || !username)
    {
      alert("Enter the User Name and User ID");
      return;
    }

    const newUser = {id:userid,name:username,points:0,membership:"None"};
    const updatedLedger = [...ledger];
    updatedLedger.push(newUser);
    setledger(updatedLedger);

    const newTransaction = `[${gettime()}] New User Registered - User ID : ${userid}, User Name : ${username}\n`;
    settransaction(transaction+newTransaction);

    displayLedger();
    setuserid('');
    setusername('');
  };

  const registerPoints=()=>
  {
    if(!pts || !ptsid)
    {
      alert("Enter the Points and the Point Owner ID");
      return;
    }

    const updatedLedger = [...ledger];
    let found = false;
    let newTransaction;
    for(let i=0;i<updatedLedger.length;i++)
    {
      if(updatedLedger[i].id===ptsid)
      {
        found = true;
        updatedLedger[i].points += parseInt(pts);
        updatedLedger[i].membership = Member(updatedLedger[i].points);
        newTransaction = `[${gettime()}] Points of ${pts} added to User ID : ${updatedLedger[i].id}\n`;
      }
      else
      {
        newTransaction = `[${gettime()}] User ID Not Found\n`;
      }
    }

    setledger(updatedLedger);
    settransaction(transaction+newTransaction);

    displayLedger();
    setpts('');
    setptsid('');
  };

  const Member=(pts)=>
  {
    if(pts>=1000)
      return "Platinum";
    else if (pts>=500)
      return "Gold";
    else if(pts>=200)
      return "Silver";
    else if(pts>=0)
      return "Bronze";
    else
      return "None";
  }

  const displayLedger=()=>
  {
    let display="";
    for(let i=0;i<ledger.length;i++)
    {
      const u = ledger[i];
      display+=`User ID : ${u.id} , User Name : ${u.name} , User Points : ${u.points} , User Memebrship : ${u.membership}\n`;
    }
    return display;
  }
  return (
    <div className="container">
      <h1>Fitness Application</h1>
      <div className="box1">
        <h3>Register User</h3>
        <input type="text" value={userid} onChange={(e)=>setuserid(e.target.value)} placeholder="Enter the User ID" className="input"/>
        <input type="text" value={username} onChange={(e)=>setusername(e.target.value)} placeholder="Enter the User Name" className="input"/>
        <button type="submit" onClick={registerUser}>Register</button>
      </div>
      <div className="box2">
        <h3>Assign Points</h3>
        <input type="text" value={ptsid} onChange={(e)=>setptsid(e.target.value)} placeholder="Enter the User ID" className="input"/>
        <input type="text" value={pts} onChange={(e)=>setpts(e.target.value)} placeholder="Enter the Points" className="input"/>
        <button type="submit" onClick={registerPoints}>Register</button>
      </div>
      <div className="box3">
        <h3>Ledger</h3>
        <pre>{displayLedger() || "NIL"}</pre>
      </div>
      <div className="box4">
        <h3>Transactional Data Block</h3>
        <pre>{transaction || "No Transaction Yet"}</pre>
      </div>
    </div>
  );
}

export default App;
