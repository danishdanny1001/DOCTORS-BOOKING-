import React, { useEffect, useState } from "react";
import { getAllDoctors } from "../../api/endpoints/doctor";
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import SelectField from "../../components/FormElements/SelectField";
import DatePickerMui from "../../components/FormElements/DatePicker";
import dayjs from "dayjs";
import TextAreaField from "../../components/FormElements/TextAreaField";
import CustomButton from "../../components/CustomButton/CustomButton";
import { createAppointment } from "../../api/endpoints/appointment";
import { useDispatch, useSelector } from "react-redux";
import { userState } from "../../redux/auth/AuthSlice";
import { showSnackbar } from "../../redux/snachbar/snachbarSlice";

const CreateAppointment = () => {
  const { user } = useSelector(userState);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    doctor: "",
    date: "",
    reason: "",
  });
  const [errors, setErrors] = useState({});

  const [doctorList, setDoctorList] = useState([]);
  const fetchDoctorList = async () => {
    try {
      const res = await getAllDoctors();
      if (res.data && res.data.success) {
        const { data } = await res.data;
        console.log(data);

        const docList = data.map((doc) => ({
          label: doc.name,
          value: doc._id,
        }));
        setDoctorList(docList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async () => {
    const payload = { ...formData, patient: user._id };
    try {
      const res = await createAppointment(payload);
      
      if (res.data && res.data.success) {
        dispatch(
          showSnackbar({
            message: "Appointment booked successfully!",
            severity: "success",
          })
        );
  
      
        setFormData({
          doctor: "",
          date: "",
          reason: "",
        });

        navigate("/Appointment");
  
        
      }

      console.log(res);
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

  useEffect(() => {
    fetchDoctorList();
  }, []);
  return (
    <div>
      <div className="flex gap-2 items-center mb-5">
        <IoMdArrowBack
          size={22}
          onClick={() => navigate(-1)}
          className="cursor-pointer mt-1"
        />
        <h3 className="text-2xl font-semibold ">Create New Appointment</h3>
      </div>
      <div className="flex gap-5 items-start mb-3">
        <SelectField
          label={"Doctor"}
          name={"doctor"}
          options={doctorList}
          value={formData.doctor}
          onSelect={(newValue) => {
            setFormData((prev) => ({ ...prev, doctor: newValue }));
          }}
          errorMessage={errors.doctor}
        />
        <DatePickerMui
          label={"Appointment Date"}
          name={"date"}
          value={formData.date ? dayjs(formData.date, "YYYY-MM-DD") : null}
          onChange={(newValue) =>
            setFormData({
              ...formData,
              date: newValue ? dayjs(newValue).format("YYYY-MM-DD") : "",
            })
          }
          errorMessage={errors.dob}
        />
      </div>
      <div className="mb-5">
        <TextAreaField
          label={"Reason"}
          name={"reason"}
          value={formData.reason}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              [e.target.name]: e.target.value,
            }))
          }
        />
      </div>
      <div className="flex justify-end">
        <CustomButton
          label="Add Appointment"
          onClick={handleSubmit}
          className="px-3 py-1.5"
        />
      </div>
    </div>
  );
};

export default CreateAppointment;
