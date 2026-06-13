import { useSelector } from "react-redux";
import { userState } from "../../redux/auth/AuthSlice";
import { useNavigate } from "react-router-dom";
import CustomButton from "../../components/CustomButton/CustomButton";
import {
  getAllAppointments,
  updateStatus,
} from "../../api/endpoints/appointment";
import { useEffect, useState } from "react";
import DataTable from "../../components/DataTable/DataTable";
import { appointmentColumns } from "../../utils/tableColumns/AppointmentColumns";
import LoaderMui from "../../components/LoaderMui/LoaderMui";

const Appointment = () => {
  const { user } = useSelector(userState);
  console.log(user);

  const navigate = useNavigate();
  const [appointmentList, setAppointmentList] = useState([]);
  const [isLoader, setIsLoader] = useState(false);

  const fetchAppointmentList = async () => {
    setIsLoader(true);
    let params = {};

    if (user.role === "patient") {
      params = { patient: user._id };
    } else if (user.role === "doctor") {
      params = { doctor: user._id };
    }
    try {
      const res = await getAllAppointments(params);
      if (res.data && res.data.success) {
        setAppointmentList(res.data.data);
        setIsLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClick = () => {
    navigate("create");
  };

  const handelStatusUpdate = async (id, status) => {
    try {
      const res = await updateStatus(id, { status });
      if (res.data && res.data.success) {
        fetchAppointmentList();
      }
    } catch (error) {
      console.log(error);
    }
    console.log(id);
    console.log(status);
  };

  useEffect(() => {
    fetchAppointmentList();
  }, []);

  const column = appointmentColumns(handelStatusUpdate, user.role);

  if (isLoader) {
    return <LoaderMui />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-2xl font-semibold">Appointment List</h3>
        {user.role === "patient" && (
          <CustomButton
            label="Add Appointment"
            onClick={handleClick}
            className="px-3 py-1.5"
          />
        )}
      </div>
      <DataTable columns={column} data={appointmentList} />
    </div>
  );
};

export default Appointment;
