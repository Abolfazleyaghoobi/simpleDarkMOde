import Card from "./Card";
import { SiAdobephotoshop, SiThreedotjs } from "react-icons/si";
import { TbBrandNodejs } from "react-icons/tb";

import { RiTailwindCssFill } from "react-icons/ri";
import "./CardContainer.css";
function CardContainer({ them }) {
  const contentCard = [
    {
      id: 1,
      title: "photoshop",
      icon: <SiAdobephotoshop />,
      className:"photoshop",
      bgclassName:"bgphotoshop"
    },
    {
      id: 2,
      title: "Node.js",
      icon: <TbBrandNodejs />,
      className:"Nodejs",
      bgclassName:"bgNodejs"
    },
    {
      id: 3,
      title: "Three.js",
      icon: <SiThreedotjs />,
      className:"Threejs",
      bgclassName:"bgThreejs"
    },
    {
      id: 4,
      title: "Tailwind",
      icon: <RiTailwindCssFill />,
      className:"Tailwind",
      bgclassName:"bgTailwind"
    },
  ];
  return (
    <div className="cardContainer">
        {contentCard.map((content)=><Card key={content.id} {...content} them={them} />)}
      
   
    </div>
  );
}

export default CardContainer;
