import React, { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";

const DashboardLayout = ({ children, activeMenu }) => {
  const { user } = useContext(UserContext);

  return (
    <div>
      {/* Navbar */}
      <Navbar activeMenu={activeMenu} />

      <div className="flex">
        {/* Sidebar */}
        <div className="max-[1080px]:hidden">
          <SideMenu activeMenu={activeMenu} />
        </div>

        {/* Main Content */}
        <div className="grow mx-5 my-5">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
