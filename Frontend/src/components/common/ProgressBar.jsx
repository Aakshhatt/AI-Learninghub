const ProgressBar = ({
  value = 0,
  showLabel = false,
  size = "md",
  className = "",
}) => {
  const sizes = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3",
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            Progress
          </span>

          <span className="text-xs font-medium text-white">
            {value}%
          </span>
        </div>
      )}

      <div
        className={`
          w-full overflow-hidden
          rounded-full
          bg-white/10
          ${sizes[size]}
        `}
      >
        <div
          className={`
            h-full
            rounded-full
            bg-gradient-to-r
            from-violet-600
            to-blue-500
            transition-all duration-700
          `}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;