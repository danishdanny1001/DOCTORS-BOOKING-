import React, { useState } from "react";
import { IoMdArrowBack } from "react-icons/io";
import {
  Days,
  genderList,
  specializations,
} from "../../utils/constants/constants";
import InputField from "../../components/FormElements/InputField";
import SelectField from "../../components/FormElements/SelectField";
import CustomButton from "../../components/CustomButton/CustomButton";
import { useNavigate } from "react-router-dom";
import { createDoctors } from "../../api/endpoints/doctor";
import { useDispatch } from "react-redux";
import { showSnackbar } from "../../redux/snachbar/snachbarSlice";

const emptyFormData = {
  name: "",
  email: "",
  password: "",
  role: "doctor",
  specialization: "",
  experience: "",
  availableSlots: [
    {
      day: "",
      slots: [{ startTime: "", endTime: "" }],
    },
  ],
  phone: "",
  location: "",
  gender: "",
};

const CreateDoctor = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ ...emptyFormData });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 8)
      newErrors.password = "Password must be at least 8 characters";

    if (!formData.specialization)
      newErrors.specialization = "Specialization is required";

    if (!formData.experience || formData.experience <= 0)
      newErrors.experience = "Experience must be greater than 0";

    if (!formData.phone) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone))
      newErrors.phone = "Invalid phone number";

    if (!formData.location.trim()) newErrors.location = "Location is required";

    if (!formData.gender) newErrors.gender = "Gender is required";

    if (!formData.availableSlots[0]?.day)
      newErrors.availableSlots = "At least one available day is required";

    if (
      !formData.availableSlots[0]?.slots[0]?.startTime ||
      !formData.availableSlots[0]?.slots[0]?.endTime
    )
      newErrors.slotTimes = "Slot start and end time are required";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      try {
        const res = await createDoctors(formData);
        if (res.data && res.data.success) {
          dispatch(showSnackbar({ message: res.data.message }));
          setFormData({ ...emptyFormData });
        }
      } catch (error) {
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
    <div>
      <div className="flex gap-2 items-center mb-5">
        <IoMdArrowBack
          size={22}
          onClick={() => navigate(-1)}
          className="cursor-pointer mt-1"
        />
        <h3 className="text-2xl font-semibold ">Create New Doctor</h3>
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
        <InputField
          onChange={handleChange}
          label={"Location"}
          name={"location"}
          value={formData.location}
          errorMessage={errors.location}
        />
      </div>
      <div className="flex gap-5 items-start mb-3">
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
        <SelectField
          label={"Specialization"}
          name={"specialization"}
          options={specializations}
          value={formData.specialization}
          onSelect={(newValue) => {
            setFormData((prev) => ({ ...prev, specialization: newValue }));
          }}
          errorMessage={errors.gender}
        />
      </div>
      <div className="flex flex-col gap-5 mb-3">
        {formData.availableSlots.map((slot, slotIndex) => (
          <div key={slotIndex} className="flex gap-5 items-center">
            <SelectField
              label="Day"
              name={`day-${slotIndex}`}
              options={Days}
              value={slot.day}
              onSelect={(newDay) => {
                const updatedSlots = [...formData.availableSlots];
                updatedSlots[slotIndex].day = newDay;
                setFormData((prev) => ({
                  ...prev,
                  availableSlots: updatedSlots,
                }));
              }}
              errorMessage={errors.availableSlots}
            />
            <InputField
              label="Start Time"
              type="time"
              value={slot.slots[0].startTime}
              onChange={(e) => {
                const updatedSlots = [...formData.availableSlots];
                updatedSlots[slotIndex].slots[0].startTime = e.target.value;
                setFormData((prev) => ({
                  ...prev,
                  availableSlots: updatedSlots,
                }));
              }}
              errorMessage={errors.slotTimes}
            />
            <InputField
              label="End Time"
              type="time"
              value={slot.slots[0].endTime}
              onChange={(e) => {
                const updatedSlots = [...formData.availableSlots];
                updatedSlots[slotIndex].slots[0].endTime = e.target.value;
                setFormData((prev) => ({
                  ...prev,
                  availableSlots: updatedSlots,
                }));
              }}
              errorMessage={errors.slotTimes}
            />
            {formData.availableSlots.length > 1 && (
              <button
                type="button"
                className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer mt-8"
                onClick={() => {
                  const updatedSlots = formData.availableSlots.filter(
                    (_, i) => i !== slotIndex
                  );
                  setFormData((prev) => ({
                    ...prev,
                    availableSlots: updatedSlots,
                  }));
                }}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="bg-green-500 text-white px-3 py-1 rounded mt-2 cursor-pointer"
          onClick={() => {
            setFormData((prev) => ({
              ...prev,
              availableSlots: [
                ...prev.availableSlots,
                { day: "", slots: [{ startTime: "", endTime: "" }] },
              ],
            }));
          }}
        >
          Add Slot
        </button>
      </div>
      <div className="flex gap-5 items-start mb-3">
        <InputField
          onChange={handleChange}
          label={"Experiance (Years)"}
          name={"experience"}
          value={formData.experience}
          type="number"
          errorMessage={errors.experience}
        />
        <InputField
          onChange={handleChange}
          label={"Password"}
          name={"password"}
          value={formData.password}
          errorMessage={errors.password}
        />
      </div>
      <div className="flex justify-end">
        <CustomButton
          label="Add Doctor"
          onClick={handleSubmit}
          className="px-3 py-1.5"
        />
      </div>
    </div>
  );
};

export default CreateDoctor;
