/**
 * Card component for consistent styling
 */
export const Card = ({ children, className = "", ...props }) => {
  return (
    <div className={`neo-card bg-white p-6 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "" }) => {
  return <div className={`mb-4 ${className}`}>{children}</div>;
};

export const CardTitle = ({ children, className = "" }) => {
  return (
    <h3
      className={`text-xl font-bold text-[#222222] uppercase tracking-tight ${className}`}
    >
      {children}
    </h3>
  );
};

export const CardContent = ({ children, className = "" }) => {
  return <div className={className}>{children}</div>;
};
