import { useState } from "react";

function GenerateBill() {
  const [bill, setBill] = useState({});

  const generate = () => {
    fetch("http://localhost:8080/reception/bill", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bill)
    })
      .then(() => alert("Bill Generated"));
  };

  return (
    <div className="card">
      <h3>Generate Bill</h3>
      <input placeholder="Patient ID" onChange={e=>setBill({...bill,patientId:e.target.value})}/>
      <input placeholder="Amount" onChange={e=>setBill({...bill,amount:e.target.value})}/>
      <button onClick={generate}>Generate</button>
    </div>
  );
}

export default GenerateBill;
