/**
 * Button component with Tailwind styling
 */
export const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {
  const baseStyles =
    "neo-button inline-flex items-center justify-center font-bold transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-[#6404E0] text-white hover:bg-[#7B25D3]",
    secondary: "bg-[#F9FB7D] text-[#222222] hover:bg-[#FBFDC7]",
    outline: "bg-white text-[#222222] hover:bg-[#F5F5F5]",
    danger: "bg-[#FB4B4B] text-white hover:bg-[#E03939]",
    success: "bg-[#186640] text-white hover:bg-[#124D30]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
