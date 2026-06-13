import React from "react";

const LoginInput = ({ type, handleChange, name, value, placeholder }) => {
  return (
    <input
      type={type}
      onChange={handleChange}
      name={name}
      placeholder={placeholder}
      value={value}
      className="w-full h-[50px] bg-[#ececec] px-4 outline-none rounded-lg"
    />
  );
};

export default LoginInput;
