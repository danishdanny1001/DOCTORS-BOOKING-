import React, { useState } from "react";
import InputField from "../../components/FormElements/InputField";
import SelectField from "../../components/FormElements/SelectField";
import { genderList } from "../../utils/constants/constants";
import DatePickerMui from "../../components/FormElements/DatePicker";
import CustomButton from "../../components/CustomButton/CustomButton";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { createPatient } from "../../api/endpoints/users";
import { VERIFYOTP } from "./SignUp";
import { showSnackbar } from "../../redux/snachbar/snachbarSlice";
import { useDispatch } from "react-redux";

const SignUpForms = ({ setSteps, setEmail }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "patient",
    weight: "",
    height: "",
    dob: "",
    phone: "",
    location: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.confirmPassword)
      newErrors.confirmPassword = "Confirm password is required";
    if (
      formData.password &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    )
      newErrors.confirmPassword = "Passwords do not match";

    if (!formData.weight) newErrors.weight = "Weight is required";
    if (!formData.height) newErrors.height = "Height is required";
    if (!formData.dob) newErrors.dob = "Date of Birth is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.gender) newErrors.gender = "Gender is required";

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      try {
        const res = await createPatient(formData);
        if (res.data && res.data.success) {
          setEmail(formData.email);
          setSteps(VERIFYOTP);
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
    }
  };
  return (
    <div className="p-5">
      <div className=" mb-5">
        <h3 className="text-4xl font-[400] max-md:text-center ">
          Create You Account.{" "}
        </h3>
        <p className="max-md:text-center">
          Hello there, please create your account
        </p>
      </div>
      <div className="flex gap-5 items-start mb-3 w-full">
        <InputField
          label={"Name"}
          name={"name"}
          value={formData.name}
          onChange={handleChange}
          errorMessage={errors.name}
        />
        <InputField
          onChange={handleChange}
          label={"Email"}
          name={"email"}
          value={formData.email}
          errorMessage={errors.email}
        />
      </div>
      <div className="flex gap-5 items-start mb-3">
        <InputField
          onChange={handleChange}
          label={"Phone Number"}
          name={"phone"}
          value={formData.phone}
          type="number"
          errorMessage={errors.phone}
        />
        <SelectField
          label={"Gender"}
          name={"gender"}
          options={genderList}
          value={formData.gender}
          onSelect={(newValue) => {
            setFormData((prev) => ({ ...prev, gender: newValue }));
          }}
          errorMessage={errors.gender}
        />
      </div>
      <div className="flex gap-5 items-start mb-3">
        <InputField
          onChange={handleChange}
          label={"Location"}
          name={"location"}
          value={formData.location}
          errorMessage={errors.location}
        />

        <div className="flex-1">
          <DatePickerMui
            label={"Date of Birth"}
            name={"height"}
            value={formData.dob ? dayjs(formData.dob, "DD-MM-YYYY") : null}
            onChange={(newValue) =>
              setFormData({
                ...formData,
                dob: newValue ? dayjs(newValue).format("DD-MM-YYYY") : "",
              })
            }
            errorMessage={errors.dob}
          />
        </div>
      </div>
      <div className="flex gap-5 items-start mb-3">
        <InputField
          onChange={handleChange}
          label={"Weight"}
          name={"weight"}
          value={formData.weight}
          type="number"
          errorMessage={errors.weight}
        />
        <InputField
          onChange={handleChange}
          label={"Height"}
          name={"height"}
          value={formData.height}
          type="number"
          errorMessage={errors.height}
        />
      </div>
      <div className="flex gap-5 items-start mb-3">
        <InputField
          onChange={handleChange}
          label={"Password"}
          name={"password"}
          value={formData.password}
          type="password"
          errorMessage={errors.password}
        />
        <InputField
          onChange={handleChange}
          label={"Confirm Password"}
          name={"confirmPassword"}
          value={formData.confirmPassword}
          type="text"
          errorMessage={errors.confirmPassword}
        />
      </div>
      <CustomButton
        label="SignUp in"
        onClick={handleSubmit}
        className=" w-full h-[50px] mb-3 "
      />

      <p>
        Already have an account?{" "}
        <Link to={"/login"} className="text-[#4285F4] cursor-pointer">
          Login
        </Link>
      </p>
    </div>
  );
};

export default SignUpForms;
