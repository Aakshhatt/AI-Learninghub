const Input = ({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  name,
  error,
  disabled = false,
  className = "",
}) => {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          {label}
        </label>
      )}

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`
          w-full rounded-xl
          border border-white/10
          bg-white/[0.04]
          px-4 py-3
          text-sm text-white
          placeholder:text-gray-500
          outline-none
          transition-all duration-200
          focus:border-violet-500/60
          focus:ring-2
          focus:ring-violet-500/10
          disabled:cursor-not-allowed
          disabled:opacity-50
          ${className}
        `}
      />

      {error && (
        <p className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;