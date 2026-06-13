const TextAreaField = ({ label, name, value, onChange, ...rest }) => {
  return (
    <div className="flex flex-col gap-2 items-start w-full">
      <label htmlFor={name} className=" tracking-wide text-[#807b7a]">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={2}
        {...rest}
        className="w-full  px-4 py-2 outline-none rounded-md bg-white border focus:border-blue-300  border-gray-300 "
      />
    </div>
  );
};

export default TextAreaField;
