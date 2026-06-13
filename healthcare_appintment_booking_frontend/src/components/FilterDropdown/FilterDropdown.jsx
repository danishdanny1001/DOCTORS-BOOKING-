import ClickAwayListener from "@mui/material/ClickAwayListener";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Paper from "@mui/material/Paper";
import { useRef, useState } from "react";
import { IoClose } from "react-icons/io5";

const FilterDropdown = ({
  Icon,
  label,
  options,
  onSelect,
  onClear,
  selectedItem,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const toggleList = () => setOpen((prev) => !prev);
  const closeList = () => setOpen(false);

  const handleSelect = (item) => {
    onSelect(item);
    closeList();
  };

  if (selectedItem) {
    return (
      <div className="relative ">
        <p>{selectedItem}</p>
        <div
          className="w-3 h-3 bg-primary rounded-full flex justify-center items-center absolute -top-0.5 -right-3 text-white cursor-pointer"
          onClick={onClear}
        >
          <IoClose />
        </div>
      </div>
    );
  }

  return (
    <ClickAwayListener onClickAway={closeList}>
      <div className="relative inline-block" ref={containerRef}>
        <div
          onClick={toggleList}
          className="flex gap-2 text-sm items-center cursor-pointer text-gray-500 "
        >
          <Icon size={20} color="gray" />
          <p>{label}</p>
        </div>
        {open && (
          <Paper
            className="absolute mt-2 z-20 w-[200px] max-h-[200px] overflow-y-auto shadow-lg"
            sx={{
              transformOrigin: "top",
              animation: "slideDown 0.2s ease-out",
              "@keyframes slideDown": {
                "0%": {
                  transform: "scaleY(0)",
                  opacity: 0,
                },
                "100%": {
                  transform: "scaleY(1)",
                  opacity: 1,
                },
              },
            }}
          >
            <List>
              {options.map((item, index) => (
                <ListItemButton
                  key={index}
                  onClick={() => handleSelect(item.value)}
                >
                  {item.label}
                </ListItemButton>
              ))}
            </List>
          </Paper>
        )}
      </div>
    </ClickAwayListener>
  );
};

export default FilterDropdown;
