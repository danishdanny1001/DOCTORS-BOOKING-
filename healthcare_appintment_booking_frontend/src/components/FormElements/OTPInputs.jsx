import React, { useRef, useState } from "react";

const OTPInputs = ({ length = 4, onOtpSubmit }) => {
  const [otp, setOtp] = useState(new Array(length).fill(""));
  const inputref = useRef([]);

  const handleChange = (e, index) => {
    const { value } = e.target;

    if (isNaN(value)) return;

    const newotp = [...otp];
    // setting one value only
    newotp[index] = value.substring(value.length - 1);
    setOtp(newotp);

    // compining otp
    const companed = newotp.join("");
    if (companed.length === length) onOtpSubmit(companed);

    // move next field
    if (value && index < length - 1 && inputref.current[index + 1]) {
      inputref.current[index + 1].focus();
    }
  };
  const handleClick = (index) => {
    inputref.current[index].setSelectionRange(1, 1);
  };
  const handleKeydown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      inputref.current[index - 1] &&
      index > 0
    ) {
      inputref.current[index - 1].focus();
    }
  };

  return (
    <>
      {otp.map((value, index) => (
        <input
          type="text"
          key={index}
          value={value}
          ref={(input) => (inputref.current[index] = input)}
          onChange={(e) => handleChange(e, index)}
          onClick={() => handleClick(index)}
          onKeyDown={(e) => handleKeydown(e, index)}
          className="w-10 h-10 m-1 mr-5 text-center text-black bg-transparent text-lg border border-gray-300 rounded"
        />
      ))}
    </>
  );
};

export default OTPInputs;
