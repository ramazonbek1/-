import React from "react";
import "./index.css"
import Button from "./register/button";


function Header(){
    return (
      <div className="flex items-center justify-between bg-white border border-gray-300 p-2 rounded shadow-lg">
       
          <img
            src="https://cdn.svglogos.dev/logos/wildfly.svg"
            alt="logo"
            className="w-60"/>
      
          <Button />
    </div>
    );
}

export default Header