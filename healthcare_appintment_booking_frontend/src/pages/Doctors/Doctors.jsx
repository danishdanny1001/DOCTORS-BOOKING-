import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { userState } from "../../redux/auth/AuthSlice";
import { useNavigate } from "react-router-dom";
import { getAllDoctors } from "../../api/endpoints/doctor";
import CustomButton from "../../components/CustomButton/CustomButton";
import DataTable from "../../components/DataTable/DataTable";
import { doctorColumns } from "../../utils/tableColumns/doctorColumns";
import LoaderMui from "../../components/LoaderMui/LoaderMui";
import FilterDropdown from "../../components/FilterDropdown/FilterDropdown";
import { LiaStarOfLifeSolid } from "react-icons/lia";
import { specializations } from "../../utils/constants/constants";

const Doctors = () => {
  const { user } = useSelector(userState);
  const navigate = useNavigate();
  const [doctorList, setDoctorList] = useState([]);
  const [isLoader, setIsLoader] = useState(false);
  const [transactionParams, setTransactionParams] = useState({
    specialization: "",
  });

  const fetchDoctorList = async () => {
    setIsLoader(true);
    try {
      const res = await getAllDoctors(transactionParams);
      if (res.data && res.data.success) {
        setDoctorList(res.data.data);
        setIsLoader(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClick = () => {
    navigate("create");
  };

  const handleClearFilter = (name) => {
    setTransactionParams((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSelectFilter = (name, value) => {
    setTransactionParams((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    fetchDoctorList();
  }, [transactionParams.specialization]);

  if (isLoader) {
    return <LoaderMui />;
  }
  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <div className="flex gap-3 items-center">
          <h3 className="text-2xl font-semibold">Doctor List</h3>
          <FilterDropdown
            Icon={LiaStarOfLifeSolid}
            label="Specialized"
            options={specializations}
            onClear={() => handleClearFilter("specialization")}
            onSelect={(value) => handleSelectFilter("specialization", value)}
            selectedItem={transactionParams.specialization}
          />
        </div>
        {user.role === "admin" && (
          <CustomButton
            label="Add Doctor"
            onClick={handleClick}
            className="px-3 py-1.5"
          />
        )}
      </div>
      <DataTable columns={doctorColumns} data={doctorList} />
    </div>
  );
};

export default Doctors;
