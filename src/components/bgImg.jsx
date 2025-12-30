import React from "react";
import bgMobile from "../assets/images/background-pattern-mobile.svg";
import bgDesktop from '../assets/images/background-pattern-desktop.svg'

const BgImg = () => {
    return(
    <img className="bg-mobile" src={window.innerWidth >= 760 ? bgDesktop : bgMobile} alt="Background pattern" />
  );

  
};

export default BgImg;
