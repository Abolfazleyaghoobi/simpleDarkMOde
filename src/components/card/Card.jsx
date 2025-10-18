import "./Card.css";

function Card({them,title,icon,className,bgclassName}) {
  return (
    <div className={`card ${them} ${bgclassName}`}>
      <p className={`icon  ${className}`}>
        {icon}
      </p>
      <h2>{title}</h2>
      <p className="ali">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus voluptates, dolorem ad earum vel maiores consequatur magnam non neque iure modi esse maxime iusto porro animi veritatis at odio iste!</p>
      <div className="ali"></div>
    </div>

  );
}

export default Card;
