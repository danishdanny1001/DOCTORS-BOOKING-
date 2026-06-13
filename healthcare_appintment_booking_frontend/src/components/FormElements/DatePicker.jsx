import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useState } from "react";

const DatePickerMui = ({
  className = "",
  label,
  disabled,
  value,
  onChange,
  errorMessage,
}) => {
  const [open, setopen] = useState(false);
  return (
    <div className={`flex flex-col gap-2 items-start w-full ${className} `}>
      {label && (
        <label htmlFor="" className="tracking-wide text-[#807b7a]">
          {label}
        </label>
      )}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          open={open}
          format="DD-MM-YYYY"
          disabled={disabled}
          value={value}
          onChange={(newValue) => {
            onChange(newValue);
          }}
          onOpen={() => setopen(true)}
          onClose={() => setopen(false)}
          slotProps={{
            popper: {
              //for datepicker callender
              sx: {
                "& .MuiPaper-root": {
                  bgcolor: "white",
                  borderRadius: "5px",
                  boxShadow: "0px 5px 20px rgba(0, 0, 0, 0.1)",
                },
              },
            },
            textField: {
              variant: "standard",
              sx: {
                border: errorMessage ? "1px solid red" : "1px solid #d1d5dc",
                height: "40px",
                borderRadius: "6px",
                padding: "5px 16px",
                width: "100%",
              },
              InputProps: {
                slotProps: {
                  input: {},
                },
              },
            },
          }}
        />
      </LocalizationProvider>
      {errorMessage && (
        <p className="text-red-500 text-[12px] -mt-1">{errorMessage}</p>
      )}
    </div>
  );
};

export default DatePickerMui;
