const Button = ({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  onClick,
  disabled = false,
  className = "",
}) => {
  const variants = {
    primary:
      "bg-violet-600 text-white hover:bg-violet-700 shadow-lg shadow-violet-600/20",

    secondary:
      "bg-white/10 text-white border border-white/10 hover:bg-white/15",

    outline:
      "border border-violet-500/50 text-violet-300 hover:bg-violet-500/10",

    ghost:
      "text-gray-300 hover:bg-white/5 hover:text-white",

    danger:
      "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20",

    light:
      "bg-white text-brand-dark hover:bg-gray-100 shadow-lg shadow-black/20",

    accent:
      "bg-brand-blue text-white hover:brightness-110 shadow-lg shadow-brand-blue/20",
  };

  const sizes = {
    sm: "px-3 py-2 text-sm rounded-lg",
    md: "px-5 py-2.5 text-sm rounded-xl",
    lg: "px-6 py-3.5 text-base rounded-xl",
    pill: "px-7 py-3.5 text-sm rounded-full",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center
        font-medium
        transition-all duration-200
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;