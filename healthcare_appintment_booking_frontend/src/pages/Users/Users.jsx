import React, { useEffect, useState } from "react";
import { getAllPatient } from "../../api/endpoints/users";
import DataTable from "../../components/DataTable/DataTable";
import { patientColumns } from "../../utils/tableColumns/PatientColumns";
import LoaderMui from "../../components/LoaderMui/LoaderMui";

const Users = () => {
  const [patientList, setPatientList] = useState([]);
  const [isLoader, setIsLoader] = useState(false);

  const fetchPatientList = async () => {
    setIsLoader(true);
    try {
      const res = await getAllPatient();
      if (res.data && res.data.success) {
        setPatientList(res.data.data);
        setIsLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPatientList();
  }, []);

  if (isLoader) {
    return <LoaderMui />;
  }
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-5">Patient List</h3>
      <DataTable columns={patientColumns} data={patientList} />
    </div>
  );
};

export default Users;
