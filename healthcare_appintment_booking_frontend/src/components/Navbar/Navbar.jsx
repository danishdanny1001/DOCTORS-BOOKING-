import { Menu, MenuItem } from "@mui/material";
import React, { useState } from "react";
import { FaUser } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/auth/AuthSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (e) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleClose();
  };
  return (
    <div className=" h-[80px] md:h-[60px] bg-white w-full sticky top-0 left-0 md:z-[1301] border-b border-b-gray-200 flex justify-between items-center px-3 md:px-5 py-2 ">
      <div className="flex gap-3 items-center">
        <h3 className="text-xl font-semibold">Dashboard</h3>
      </div>
      <div className="flex gap-3 items-center">
        {/* <div className="relative w-[40px] h-[40px] rounded-full bg-primary/20 flex justify-center items-center text-primary cursor-pointer">
          <FaBell size={22} />
          <div className="w-3 h-3 bg-red-500 rounded-full absolute top-0 right-0"></div>
        </div> */}
        <div
          className="w-[40px] h-[40px] rounded-full flex justify-center items-center bg-primary/20 cursor-pointer "
          onClick={handleClick}
        >
          <FaUser className="text-primary text-xl " />
        </div>
        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            list: {
              "aria-labelledby": "basic-button",
            },
          }}
          sx={{
            zIndex: 1400,
          }}
        >
          <MenuItem
            onClick={handleLogout}
            sx={{ minWidth: "120px", textAlign: "center" }}
          >
            Logout
          </MenuItem>
        </Menu>
      </div>
    </div>
  );
};

export default Navbar;
