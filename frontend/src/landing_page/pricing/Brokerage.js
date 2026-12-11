import React from "react";

export default function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5  text-center border-top">
        <div className="col-8" P-4>
           <a href="" className="text-decoration-none"><h5>Brokerage Calculator</h5></a> 
           <ul style={{textAlign:"left",lineHeight:"2.5"}} className="text-muted">
           <li>Call & Trade and RMS auto-squareoff: Additional charges of 250+ GST per order.</li>
           <li>Digital contract notes will be sent via e-mail.</li>
           <li>Physical copies of contract notes, if required, shall be charged 20 per contract note. Courier charges apply.</li>
           <li>For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
           <li>For NRI account (PIS), 0.5% or 2200 per executed order for equity (whichever is lower).</li>
           <li>If the account is in debit balance, any order placed will be charged 240 per executed order instead of 220 per executed order.</li>
           </ul>
        </div>
        <div className="col-4" P-4>
            <a href="" className="text-decoration-none"><h5>List of Charges</h5></a>
        </div>
      </div>
    </div>
  );
}
