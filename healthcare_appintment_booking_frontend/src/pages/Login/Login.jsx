import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginSuccess } from "../../redux/auth/AuthSlice";
import { showSnackbar } from "../../redux/snachbar/snachbarSlice";
import LoginInput from "../../components/FormElements/LoginInput";
import CustomButton from "../../components/CustomButton/CustomButton";
import LoginImage from "../../assets/images/LoginScreen.jpg";
import axios from "axios";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!loginForm?.email || !loginForm?.password) {
      dispatch(
        showSnackbar({
          message: "Email and password are required.",
          severity: "error",
        })
      );
      return;
    }
    const BASE_URL = import.meta.env.VITE_BASE_URL;
    try {
      const res = await axios.post(`${BASE_URL}/auth/login`, loginForm);
      const { data } = res;
      if (!data.success || !data?.user || !data?.token) {
        dispatch(showSnackbar({ message: "Login failed. Invalid response." }));
        return;
      }
      const { _id, name, email, role } = await data.user;
      const userData = {
        _id,
        email,
        name,
        role,
      };
      dispatch(loginSuccess({ user: userData, token: data.token }));
      navigate("/");
      dispatch(showSnackbar({ message: "Welcome back to dashboard" }));
    } catch (error) {
      console.log(error);
      dispatch(
        showSnackbar({
          message: error.response.data.message || "Some error occured",
          severity: "error",
        })
      );
    }
  };
  return (
    <div className="flex w-full h-screen ">
      <div className="flex-1 flex justify-center items-center mx-auto relative ">
        <div className=" md:hidden absolute top-0 left-0 w-full h-[30%] bg-gradient-to-b from-primary  to-white -z-10 "></div>
        <div className="w-full lg:w-[500px] flex flex-col gap-8 px-5  ">
          <div className="">
            <h3 className="text-4xl font-[400] max-md:text-center ">
              Welcome back.{" "}
            </h3>
            <p className="max-md:text-center">
              Hello there, please log in to your account
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <LoginInput
              type="text"
              handleChange={handleChange}
              name="email"
              value={loginForm.email}
              placeholder="User Email"
            />
            <LoginInput
              type="password"
              handleChange={handleChange}
              name="password"
              value={loginForm.password}
              placeholder="Password"
            />
            <CustomButton
              label="Log in"
              onClick={handleSubmit}
              className=" w-full h-[50px] "
            />
            <p>
              don't have an account?{" "}
              <Link to={"/signup"} className="text-[#4285F4] cursor-pointer">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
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

export default Login;
