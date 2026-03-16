import { Bookmark } from "lucide-react";
const Card = (props) => {

  
  return (
    <div className="parents">
      <div className="cardContainer">
        <div className="top">
          <div className="logo">
            <img
              src="https://imgs.search.brave.com/GxVOq9xuqtiB4Tpa8JJxeWKumoDP0A9x9UXm7yU0e4A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdDMu/ZGVwb3NpdHBob3Rv/cy5jb20vMTAwMTg2/MC8xNjM3NS9pLzQ1/MC9kZXBvc2l0cGhv/dG9zXzE2Mzc1NzYz/Mi1zdG9jay1waG90/by1hbWF6b24tbG9n/by1vbi1hLXdoaXRl/LmpwZw"
              alt="logo"
            />
          </div>
          <div className="save">
            Save <Bookmark size={10} />
          </div>
        </div>

        <div className="center">
          <h5>
            {props.company} <span className="days">{props.datepost}</span>
          </h5>
          <h3>{props.post}</h3>
          <p>
            <span className="part">{props.tag1}</span>
            <span className="senior">{props.tag2}</span>
          </p>
        </div>
       
       <div className="bottom">
        <hr />
        <div className="leftbottom">
<h2>{props.pay}$/hr</h2>
<h6>{props.location}</h6>
        </div>
        <button>Apply now</button>
       </div>
      </div>
    </div>
  );
};

export default Card;
