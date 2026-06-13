import React, { useState } from "react";
import SignUpForms from "./SignUpForms";
import VerifyOtp from "./VerifyOtp";
import LoginImage from "../../assets/images/LoginScreen.jpg";

export const EMAIL = "EMAIL";
export const VERIFYOTP = "VERIFYOTP";

const SignUp = () => {
  const [steps, setSteps] = useState(EMAIL);
  const [email, setEmail] = useState("");
  return (
    <div className="flex w-full h-screen gap-10 ">
      <div className="flex-1 flex w-full justify-center items-center  ">
        {steps === EMAIL && (
          <SignUpForms setSteps={setSteps} email={email} setEmail={setEmail} />
        )}
        {steps === VERIFYOTP && <VerifyOtp email={email} />}
      </div>
      <div className="flex-1 max-md:hidden">
        <img
          src={LoginImage}
          alt="Login Grapics"
          className="w-full h-screen object-fill"
        />
      </div>
    </div>
  );
};

export default SignUp;
