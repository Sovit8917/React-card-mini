import React from "react";

import { Bookmark } from "lucide-react";
function Cards(props) {
  console.log(props.company);

  return (
    <div className="card">
      <div className="top">
        <img src={props.logo}
        />
        <button className="button">
          Save <Bookmark className="book" />{" "}
        </button>
      </div>
      {/* Card Center */}
      <div className="center">
        <h3>
          {props.company} <span>{props.posted}</span>
        </h3>
        <h2>{props.post}</h2>
        <div className="tag">
          <h4>{props.tag1}</h4>
          <h4>{props.tag2}</h4>
        </div>
      </div>
      {/* Card Buttom */}
      <div className="buttom">
        <div>
          <h3>{props.pay}</h3>
          <p>{props.loco}</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  );
}

export default Cards;
