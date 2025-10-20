/**
 * Form Field Components
 *
 * Pure presentational components - NO logic!
 * Only responsible for rendering UI.
 */

/**
 * FormField - Container for form inputs with label and error
 */
export const FormField = ({
  label,
  required,
  error,
  touched,
  children,
  htmlFor,
}) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
      >
        {label} {required && <span className="text-[#e63946]">*</span>}
      </label>
      {children}
      {touched && error && (
        <p className="mt-2 text-sm text-[#e63946] font-bold flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
};

/**
 * TextInput - Styled text input field
 */
export const TextInput = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  maxLength,
  error,
  touched,
  showCounter,
  ...props
}) => {
  const hasError = touched && error;
  const isValid = touched && !error && value;

  return (
    <>
      <input
        type="text"
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`
          neo-input w-full transition-all duration-200
          ${hasError ? "border-[#e63946] bg-red-50" : ""}
          ${isValid ? "border-[#00a859] bg-green-50" : ""}
          focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
        `}
        aria-invalid={hasError ? "true" : "false"}
        {...props}
      />
      {showCounter && maxLength && (
        <div className="flex justify-end mt-1">
          <span className="text-xs text-[#8c8c8c] font-medium">
            {value.length}/{maxLength}
          </span>
        </div>
      )}
    </>
  );
};

/**
 * NumberInput - Styled number input field with currency symbol
 */
export const NumberInput = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  symbol = "$",
  ...props
}) => {
  const hasError = touched && error;
  const isValid = touched && !error && value;

  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#222222] font-bold text-xl pointer-events-none">
        {symbol}
      </span>
      <input
        type="number"
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`
          neo-input w-full pl-12 text-lg font-semibold transition-all duration-200
          ${hasError ? "border-[#e63946] bg-red-50" : ""}
          ${isValid ? "border-[#00a859] bg-green-50" : ""}
          focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
        `}
        aria-invalid={hasError ? "true" : "false"}
        {...props}
      />
    </div>
  );
};

/**
 * SelectInput - Styled select dropdown
 */
export const SelectInput = ({
  id,
  name,
  value,
  onChange,
  onBlur,
  options,
  placeholder = "-- Select an option --",
  error,
  touched,
  disabled,
  ...props
}) => {
  const hasError = touched && error;
  const isValid = touched && !error && value;

  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      onBlur={onBlur}
      disabled={disabled}
      className={`
        neo-select w-full transition-all duration-200
        ${hasError ? "border-[#e63946] bg-red-50" : ""}
        ${isValid ? "border-[#00a859] bg-green-50" : ""}
        ${disabled ? "bg-[#D9D9D9] cursor-not-allowed opacity-70" : ""}
        focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
      `}
      aria-invalid={hasError ? "true" : "false"}
      {...props}
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option
          key={option.id || option.value}
          value={option.value || option.name}
        >
          {option.icon && `${option.icon} `}
          {option.label || option.name}
        </option>
      ))}
    </select>
  );
};

/**
 * DateInput - Styled date input field
 */
export const DateInput = ({ id, name, value, onChange, onBlur, ...props }) => {
  return (
    <input
      type="date"
      id={id}
      name={name}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      onBlur={onBlur}
      className="neo-input w-full focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30"
      {...props}
    />
  );
};

/**
 * TypeToggle - Transaction type selector
 */
export const TypeToggle = ({ value, onChange, disabled }) => {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={() => onChange("expense")}
        disabled={disabled}
        className={`
          flex-1 px-6 py-4 font-bold tracking-wide transition-all duration-200
          border-[3px] border-[#222222] uppercase text-sm
          focus:outline-none focus:ring-4 focus:ring-opacity-50
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}
          ${
            value === "expense"
              ? "bg-[#e63946] text-white neo-shadow-md scale-105 focus:ring-[#e63946]"
              : "bg-white text-[#222222] hover:bg-[#f5f5f5] focus:ring-[#222222]"
          }
        `}
      >
        <span className="block text-2xl mb-1">💸</span>
        Expense
      </button>
      <button
        type="button"
        onClick={() => onChange("income")}
        disabled={disabled}
        className={`
          flex-1 px-6 py-4 font-bold tracking-wide transition-all duration-200
          border-[3px] border-[#222222] uppercase text-sm
          focus:outline-none focus:ring-4 focus:ring-opacity-50
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}
          ${
            value === "income"
              ? "bg-[#00a859] text-white neo-shadow-md scale-105 focus:ring-[#00a859]"
              : "bg-white text-[#222222] hover:bg-[#f5f5f5] focus:ring-[#222222]"
          }
        `}
      >
        <span className="block text-2xl mb-1">💰</span>
        Income
      </button>
    </div>
  );
};

/**
 * FormActions - Submit and cancel buttons
 */
export const FormActions = ({
  onCancel,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  isSubmitting,
  submitColor = "#6404E0",
}) => {
  return (
    <div className="flex gap-4 pt-6 border-t-[3px] border-[#d9d9d9]">
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="
          flex-1 px-6 py-4 font-bold tracking-wide uppercase text-sm
          bg-white text-[#222222] border-[3px] border-[#222222]
          hover:bg-[#f5f5f5] transition-all duration-200
          focus:outline-none focus:ring-4 focus:ring-[#222222] focus:ring-opacity-30
          neo-shadow-sm hover:neo-shadow-md
          disabled:opacity-50 disabled:cursor-not-allowed
        "
      >
        {cancelLabel}
      </button>
      <button
        type="submit"
        disabled={isSubmitting}
        style={{ backgroundColor: submitColor }}
        className="
          flex-1 px-6 py-4 font-bold tracking-wide uppercase text-sm
          text-white border-[3px] border-[#222222]
          transition-all duration-200
          focus:outline-none focus:ring-4 focus:ring-opacity-30
          neo-shadow-md hover:neo-shadow-lg hover:scale-105
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        "
      >
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </div>
  );
};
