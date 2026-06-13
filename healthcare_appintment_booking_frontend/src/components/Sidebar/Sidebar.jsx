import React from "react";
import { BiSolidBookAdd } from "react-icons/bi";
import { FaUserDoctor } from "react-icons/fa6";
import { PiUsersThreeFill } from "react-icons/pi";
import { RiDashboardFill } from "react-icons/ri";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { userState } from "../../redux/auth/AuthSlice";

const Sidebar = () => {
  const { user } = useSelector(userState);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const path = pathname.split("/")[1];

  const sidebarItems = [
    {
      label: "Dashboard",
      Icon: RiDashboardFill,
      url: "",
      roles: ["patient", "doctor", "admin"],
    },
    {
      label: "Appointments",
      Icon: BiSolidBookAdd,
      url: "appointment",
      roles: ["patient", "doctor", "admin"],
    },
    {
      label: "Users",
      Icon: PiUsersThreeFill,
      url: "users",
      roles: ["admin"],
    },
    {
      label: "Doctors",
      Icon: FaUserDoctor,
      url: "doctor",
      roles: ["patient", "admin"],
    },
  ];

  const filteredSidebar = sidebarItems.filter((item) =>
    item.roles.includes(user.role)
  );
  return (
    <div className="max-md:hidden bg-white w-[220px] lg:w-[280px] h-screen  sticky top-0 left-0 shrink-0 border-r border-r-gray-200 px-2 z-[1400] ">
      <div className=" text-center py-2 mb-10">
        <h3 className="text-3xl font-bold tracking-[2px] text-primary ">
          Health Care
        </h3>
      </div>
      {filteredSidebar.map((sideItem, index) => {
        const { Icon, label, url } = sideItem;
        return (
          <div
            key={index}
            className={`w-full h-12 ${
              path === url
                ? "bg-primary/10 text-primary font-semibold"
                : "font-normal hover:bg-primary/5"
            } text-lg  duration-300 mb-2 rounded-2xl flex items-center gap-4 px-5 py-1 cursor-pointer`}
            onClick={() => navigate(`/${url}`)}
          >
            <Icon size={25} />
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Sidebar;
