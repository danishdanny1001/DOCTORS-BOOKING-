import React from "react";

const CustomButton = ({
  label,
  onClick,
  className = "",
  Icon,
  type = "contain",
}) => {
  return (
    <button
      className={`${
        type === "contain"
          ? "text-white active:bg-primary/90 duration-150 bg-primary text-lg"
          : "bg-white shadow-sm border border-border-gray text-primary"
      } rounded-lg  cursor-pointer ${className}   `}
      onClick={onClick}
    >
      {Icon ? <Icon size={20} /> : label}
    </button>
  );
};

export default CustomButton;
