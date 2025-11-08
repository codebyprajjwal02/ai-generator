import React, { useState } from "react";
import { IoIosSunny } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";

const Navbar = () => 
{
  const [active, setActive] = useState(null);
  return (
    <div className="nav flex items-center justify-between px-[100px] h-[90px] border-b border-gray-800">
      <div className="logo">
        <h3 className="text-[35px] font-[700] sp-text">Prajjwal UI</h3>
      </div>
      <div className="icon-container flex items-center gap-[20px]">
        <div
          className={`icons ${active === 0 ? "active" : ""}`}
          onClick={() => setActive(0)}
        >
          <IoIosSunny />
        </div>

        <div
          className={`icons ${active === 1 ? "active" : ""}`}
          onClick={() => setActive(1)}
        >
          <FaUser />
        </div>

        <div
          className={`icons ${active === 2 ? "active" : ""}`}
          onClick={() => setActive(2)}
        >
          <IoMdSettings />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
