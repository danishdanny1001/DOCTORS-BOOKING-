import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";

const Layout = () => {
  // const [open, setOpen] = useState(true);
  return (
    <div className="flex w-full min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className=" p-4 ">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
