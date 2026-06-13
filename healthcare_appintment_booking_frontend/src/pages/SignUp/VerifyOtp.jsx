import React, { useState } from "react";
import OTPInputs from "../../components/FormElements/OTPInputs";
import Box from "@mui/material/Box";
import CustomButton from "../../components/CustomButton/CustomButton";
import { verifyPatient } from "../../api/endpoints/users";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { showSnackbar } from "../../redux/snachbar/snachbarSlice";

const VerifyOtp = ({ email }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [otpValue, setOtpValue] = useState("");
  const onOtpSubmit = (otp) => {
    setOtpValue(otp);
  };

  const handleSubmit = async () => {
    const otpNum = Number(otpValue);
    try {
      const res = await verifyPatient({
        email: email,
        otp: otpNum,
      });
      if (res.data && res.data.success) {
        navigate("/login");
        dispatch(showSnackbar({ message: "OTP Verified Successfully" }));
      } else {
        dispatch(
          showSnackbar({
            message: "Invalid OTP or Expiried",
            severity: "error",
          })
        );
      }
    } catch (error) {
      console.log(error);
      dispatch(
        showSnackbar({
          message: error.response.data.message,
          severity: "error",
        })
      );
    }
  };
  return (
    <div>
      <div className="mb-5">
        <h3 className="text-4xl font-[400] max-md:text-center ">
          Verify Otp.{" "}
        </h3>
        <p className="max-md:text-center">
          please Verify your OTP sent to {email}
        </p>
      </div>

      <Box sx={{ marginBottom: "20px" }}>
        <OTPInputs length={6} onOtpSubmit={onOtpSubmit} />
      </Box>
      <CustomButton
        label="Verify Otp"
        onClick={handleSubmit}
        className=" w-full h-[50px] mb-3 "
      />
    </div>
  );
};

export default VerifyOtp;
