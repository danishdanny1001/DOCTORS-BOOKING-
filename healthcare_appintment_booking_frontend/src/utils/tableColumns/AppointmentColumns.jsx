import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import dayjs from "dayjs";
import { useState } from "react";

const appointmentStatus = ["pending", "confirmed", "completed", "cancelled"];

export const appointmentColumns = (onStatusChange, currentUserRole) => [
  {
    accessorKey: "date",
    header: "Appointment Date",
    cell: ({ getValue }) => (
      <span>{dayjs(getValue()).format("DD-MM-YYYY")}</span>
    ),
  },
  {
    accessorKey: "doctor.name",
    header: "Doctor",
    cell: ({ row }) => row.original.doctor?.name || "-",
  },
  {
    accessorKey: "patient.name",
    header: "Patient",
    cell: ({ row }) => row.original.patient?.name || "-",
  },
  {
    accessorKey: "patient.email",
    header: "Patient Email",
    cell: ({ row }) => row.original.patient?.email || "-",
  },
  {
    accessorKey: "tokenNumber",
    header: "Token",
    cell: ({ row }) => {
      const { tokenNumber } = row.original;
      return <span>{tokenNumber ? tokenNumber : "Not Confirmed"}</span>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row, getValue }) => {
      const status = getValue();
      const [anchorEl, setAnchorEl] = useState(null);
      const open = Boolean(anchorEl);

      const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
      };
      const handleClose = () => {
        setAnchorEl(null);
      };

      // Only allow menu for doctor or admin
      if (currentUserRole === "doctor" || currentUserRole === "admin") {
        return (
          <>
            <Button
              id={`status-menu-${row.id}`}
              aria-controls={open ? `action-menu-${row.id}` : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
              variant="contained"
              color={
                status === "confirmed"
                  ? "success"
                  : status === "pending"
                  ? "warning"
                  : status === "completed"
                  ? "primary"
                  : "error"
              }
            >
              {status}
            </Button>
            <Menu
              id={`action-menu-${row.id}`}
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              anchorOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
            >
              {appointmentStatus.map((s) => (
                <MenuItem
                  key={s}
                  onClick={() => {
                    onStatusChange(row.original._id, s);
                    handleClose();
                  }}
                >
                  {s}
                </MenuItem>
              ))}
            </Menu>
          </>
        );
      }

      // Badge display for other roles
      return (
        <span
          className={`px-2 py-1 rounded text-white ${
            status === "confirmed"
              ? "bg-green-500"
              : status === "pending"
              ? "bg-yellow-500"
              : status === "completed"
              ? "bg-blue-500"
              : "bg-red-500"
          }`}
        >
          {status}
        </span>
      );
    },
  },
];
