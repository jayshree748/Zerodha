import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
          <h1>The Zerodha Universe</h1>
          <p>Extend your trading and investment experience even further with our partner platforms</p>
        
        <div className="col-4 p-3 mt-3">
          <img src="media\images\smallcaseLogo.png" style={{width: "150px", height: "50px"}} />
          <p className="text-muted text-small">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-3">
          <img src="media\images\streakLogo.png" style={{width: "150px", height: "50px"}} />
          <p className="text-muted text-small">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-3">
          <img src="media\images\sensibullLogo.svg" style={{width: "150px", height: "50px"}} />
          <p className="text-muted text-small">Thematic investment platform</p>
        </div>

        <div className="col-4 p-3 mt-3">
          <img src="media\images\zerodhaFundhouse.png" style={{width: "150px", height: "50px"}} />
          <p className="text-muted text-small">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-3">
          <img src="media\images\goldenpiLogo.png" style={{width: "150px", height: "50px"}} />
          <p className="text-muted text-small">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-3">
          <img src="media\images\dittoLogo.png" style={{width: "150px", height: "50px"}}/>
          <p className="text-muted text-small">Thematic investment platform</p>
        </div>

        <button className='p-3 btn btn-primary fs-5 mt-5 mb-5' style={{width:"20%", margin: "0 auto"}}>Sign up Now</button>
        
        </div>
      </div>
  );
}

export default Universe;
