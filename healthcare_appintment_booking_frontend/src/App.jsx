import { Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./pages/Login/Login";
import ProtectRoute from "./components/ProtectRoute/ProtectRoute";
import Layout from "./pages/Layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import SnackbarComponent from "./components/SnachbarComponent/SnachbarComponent";
import Appointment from "./pages/Appointment/Appointment";
import Users from "./pages/Users/Users";
import Doctors from "./pages/Doctors/Doctors";
import SignUp from "./pages/SignUp/SignUp";
import CreateAppointment from "./pages/Appointment/CreateAppointment";
import CreateDoctor from "./pages/Doctors/CreateDoctor";

// const fetchAppointmentList=async()=>{
//   try{
// const res=await
//   }catch(error){
// console.log(error);
//   }
// }

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectRoute allowedRoles={["admin", "patient", "doctor"]}>
              <Layout />
            </ProtectRoute>
          }
        >
          <Route
            index
            element={
              <ProtectRoute allowedRoles={["admin", "patient", "doctor"]}>
                <Dashboard />
              </ProtectRoute>
            }
          />
          <Route
            path="appointment"
            element={
              <ProtectRoute allowedRoles={["admin", "patient", "doctor"]}>
                <Appointment />
              </ProtectRoute>
            }
          />
          <Route
            path="appointment/create"
            element={
              <ProtectRoute allowedRoles={["patient"]}>
                <CreateAppointment />
              </ProtectRoute>
            }
          />
          <Route
            path="users"
            element={
              <ProtectRoute allowedRoles={["admin"]}>
                <Users />
              </ProtectRoute>
            }
          />
          <Route
            path="doctor"
            element={
              <ProtectRoute allowedRoles={["admin", "patient"]}>
                <Doctors />
              </ProtectRoute>
            }
          />
          <Route
            path="doctor/create"
            element={
              <ProtectRoute allowedRoles={["admin"]}>
                <CreateDoctor />
              </ProtectRoute>
            }
          />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      <SnackbarComponent />
    </>
  );
}

export default App;
