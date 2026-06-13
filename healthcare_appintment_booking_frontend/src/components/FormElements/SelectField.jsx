import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const SelectField = ({ label, options, value, onSelect, errorMessage }) => {
  const containerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const selected = options.find((item) => item.value === value);

  const handleSelect = (item) => {
    onSelect(item);
    setOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);
  return (
    <div className="flex flex-col gap-2 items-start w-full">
      <label htmlFor="" className=" tracking-wide text-[#807b7a]">
        {label}
      </label>
      <div className="w-full  relative ">
        <div
          className={`h-[40px] rounded-md  bg-white border ${
            errorMessage
              ? "border-red-500"
              : open
              ? "border-primary/50 "
              : "border-gray-300 "
          } flex justify-between items-center gap-5 px-4 py-1 cursor-pointer`}
          onClick={() => setOpen(!open)}
        >
          <p>
            {!selected ? (
              <span className="text-gray-500 text-sm">Please select Any</span>
            ) : (
              selected.label
            )}
          </p>
          <IoIosArrowDown
            size={16}
            className={` ${
              open ? "rotate-180" : "rotate-0"
            } duration-300  text-primary`}
          />
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              ref={containerRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-10 left-0  w-full max-h-[180px] bg-white shadow-md rounded-lg overflow-auto p-2 z-10 "
            >
              {options.map((item, ind) => (
                <div
                  key={ind}
                  className={`p-2 ${
                    selected?.value === item.value
                      ? "bg-primary/20 text-primary font-semibold"
                      : "bg-white text-black hover:bg-gray-100"
                  }  rounded duration-150 text-sm cursor-pointer`}
                  onClick={() => handleSelect(item.value)}
                >
                  {item.label}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {errorMessage && (
        <p className="text-red-500 text-[12px] -mt-1">{errorMessage}</p>
      )}
    </div>
  );
};

export default SelectField;
