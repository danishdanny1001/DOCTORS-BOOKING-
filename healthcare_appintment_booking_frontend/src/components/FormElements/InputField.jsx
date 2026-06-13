const InputField = ({
  label,
  name,
  optionalLabel,
  classname = "",
  errorMessage,
  onChange,
  value,
  hint,
  ...rest
}) => {
  return (
    <div className={`flex flex-col gap-2 items-start w-full ${classname} `}>
      <label htmlFor={name} className=" tracking-wide text-[#807b7a]">
        {label} <span className="text-[12px]">{optionalLabel}</span>
      </label>
      <input
        id={name}
        name={name}
        onChange={onChange}
        value={value}
        {...rest}
        className={`w-full h-[40px] px-4 py-1 outline-none rounded-md bg-white border ${
          errorMessage
            ? "border-red-500"
            : "focus:border-primary/50  border-gray-300 "
        } `}
      />

      {errorMessage ? (
        <p className="text-red-500 text-[12px] -mt-1">{errorMessage}</p>
      ) : (
        hint && <p className="text-gray-500 text-[12px] -mt-1">NB: {hint}</p>
      )}
    </div>
  );
};

export default InputField;
