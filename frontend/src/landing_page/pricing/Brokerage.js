import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center">
        <div className="col-8 p-4">
          <a href="" style={{ textDecoration: "none" }}>
            <h3>Brokerage calculator</h3>
          </a>
          <ul style={{ textAlign: "left", lineHeight: "2.5", fontSize: "12px"}} className="text-muted">
            <li>
              Call & Trade RMS auto-squaroof: Additional charges of ₹50 + GST
              per order.
            </li>
            <li>Digital contract notes will be sent via email.</li>
            <li>
              Physical cpoies of contract motes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account PIS, 0.5% or ₹200 per executed order for equity.
            </li>
          </ul>
        </div>
        <div className="col-4 p-4">
          <a href="" style={{ textDecoration: "none" }}>
            <h3>List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
