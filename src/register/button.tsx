import React, { useState } from "react";
import Registration from "./registration";
import Entrance from "./entrance";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const Button = () => {
  const [activeModal, setActiveModal] = useState <string | null> (null);

  const handleOpen = (modal: "entrance" | "registration") => {
    setActiveModal(modal);
  };

  const handleClose = () => {
    setActiveModal(null);
  };

  return (
    <div>
      
      <button
        className="bg-blue-500 text-white p-2 rounded mx-2 "
        onClick={() => handleOpen("entrance")}>
        ВХОД
      </button>
      <button
        className="bg-green-500 text-white p-2 rounded mx-2 "
        onClick={() => handleOpen("registration")}>
        РЕГИСТРАЦИЯ
      </button>

      {activeModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 ">
          <div className="bg-white border border-gray-300 p-10 rounded shadow-lg ">
            <ArrowBackIcon
              className="size-10 cursor-pointer mb-4"
              onClick={handleClose}
            />

            {activeModal === "entrance" && <Entrance />}
            {activeModal === "registration" && <Registration />}
          </div>
        </div>
      )}
    </div>
  );
};

export default Button;
