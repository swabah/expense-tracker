import { useState, useEffect, useRef } from "react";
import { Modal } from "./PremiumModal";
import { getCategoriesByType } from "@/constants";

/**
 * Premium Transaction Modal with Enhanced UX
 *
 * Features:
 * - Real-time validation with helpful messages
 * - Visual feedback for errors
 * - Smart category filtering
 * - Auto-calculation support
 * - Keyboard shortcuts
 * - Smooth transitions
 * - Clear visual hierarchy
 */
export const AddTransactionModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    type: "expense",
    amount: "",
    description: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const amountInputRef = useRef(null);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        type: "expense",
        amount: "",
        description: "",
        category: "",
        date: new Date().toISOString().split("T")[0],
      });
      setErrors({});
      setTouched({});
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Mark field as touched
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleTypeChange = (type) => {
    setFormData((prev) => ({
      ...prev,
      type,
      category: "", // Reset category when type changes
    }));
    setTouched((prev) => ({ ...prev, category: false }));
    if (errors.category) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.category;
        return newErrors;
      });
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field, value) => {
    let error = "";

    switch (field) {
      case "amount":
        if (!value) {
          error = "Amount is required";
        } else if (parseFloat(value) <= 0) {
          error = "Amount must be greater than 0";
        } else if (parseFloat(value) > 999999) {
          error = "Amount seems too large";
        }
        break;

      case "description":
        if (!value.trim()) {
          error = "Description is required";
        } else if (value.trim().length < 2) {
          error = "Description is too short";
        } else if (value.length > 200) {
          error = "Description is too long";
        }
        break;

      case "category":
        if (!value) {
          error = "Please select a category";
        }
        break;

      default:
        break;
    }

    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }));
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }

    return !error;
  };

  const validate = () => {
    const fields = ["amount", "description", "category"];
    const newErrors = {};

    fields.forEach((field) => {
      if (!validateField(field, formData[field])) {
        newErrors[field] = errors[field];
      }
    });

    // Mark all fields as touched
    setTouched({
      amount: true,
      description: true,
      category: true,
      date: true,
    });

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      // Shake animation for visual feedback
      const form = e.target;
      form.classList.add("animate-shake");
      setTimeout(() => form.classList.remove("animate-shake"), 400);
      return;
    }

    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount),
      date: new Date(formData.date).toISOString(),
    };

    onSave(transaction);
    onClose();
  };

  const availableCategories = getCategoriesByType(formData.type);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Transaction" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type Toggle */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-[#222222] uppercase tracking-wide">
            Transaction Type
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleTypeChange("expense")}
              className={`
                flex-1 px-6 py-4 font-bold tracking-wide transition-all duration-200
                border-[3px] border-[#222222] uppercase text-sm
                focus:outline-none focus:ring-4 focus:ring-opacity-50
                ${
                  formData.type === "expense"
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
              onClick={() => handleTypeChange("income")}
              className={`
                flex-1 px-6 py-4 font-bold tracking-wide transition-all duration-200
                border-[3px] border-[#222222] uppercase text-sm
                focus:outline-none focus:ring-4 focus:ring-opacity-50
                ${
                  formData.type === "income"
                    ? "bg-[#00a859] text-white neo-shadow-md scale-105 focus:ring-[#00a859]"
                    : "bg-white text-[#222222] hover:bg-[#f5f5f5] focus:ring-[#222222]"
                }
              `}
            >
              <span className="block text-2xl mb-1">💰</span>
              Income
            </button>
          </div>
        </div>

        {/* Amount */}
        <div className="space-y-2">
          <label
            htmlFor="amount"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Amount <span className="text-[#e63946]">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#222222] font-bold text-xl pointer-events-none">
              $
            </span>
            <input
              ref={amountInputRef}
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              onBlur={() => handleBlur("amount")}
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`
                neo-input w-full pl-12 text-lg font-semibold
                transition-all duration-200
                ${
                  touched.amount && errors.amount
                    ? "border-[#e63946] bg-red-50"
                    : ""
                }
                ${
                  touched.amount && !errors.amount && formData.amount
                    ? "border-[#00a859] bg-green-50"
                    : ""
                }
                focus:ring-4 focus:ring-opacity-30
                ${
                  formData.type === "expense"
                    ? "focus:ring-[#e63946]"
                    : "focus:ring-[#00a859]"
                }
              `}
              aria-invalid={touched.amount && errors.amount ? "true" : "false"}
              aria-describedby={
                touched.amount && errors.amount ? "amount-error" : undefined
              }
            />
          </div>
          {touched.amount && errors.amount && (
            <p
              id="amount-error"
              className="mt-2 text-sm text-[#e63946] font-bold flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.amount}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label
            htmlFor="description"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Description <span className="text-[#e63946]">*</span>
          </label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            onBlur={() => handleBlur("description")}
            placeholder="e.g., Grocery shopping at Whole Foods"
            maxLength={200}
            className={`
              neo-input w-full transition-all duration-200
              ${
                touched.description && errors.description
                  ? "border-[#e63946] bg-red-50"
                  : ""
              }
              ${
                touched.description &&
                !errors.description &&
                formData.description
                  ? "border-[#00a859] bg-green-50"
                  : ""
              }
              focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
            `}
            aria-invalid={
              touched.description && errors.description ? "true" : "false"
            }
            aria-describedby={
              touched.description && errors.description
                ? "description-error"
                : undefined
            }
          />
          <div className="flex justify-between items-center">
            {touched.description && errors.description ? (
              <p
                id="description-error"
                className="text-sm text-[#e63946] font-bold flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.description}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-[#8c8c8c] font-medium">
              {formData.description.length}/200
            </span>
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label
            htmlFor="category"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Category <span className="text-[#e63946]">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            onBlur={() => handleBlur("category")}
            className={`
              neo-select w-full transition-all duration-200
              ${
                touched.category && errors.category
                  ? "border-[#e63946] bg-red-50"
                  : ""
              }
              ${
                touched.category && !errors.category && formData.category
                  ? "border-[#00a859] bg-green-50"
                  : ""
              }
              focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
            `}
            aria-invalid={
              touched.category && errors.category ? "true" : "false"
            }
            aria-describedby={
              touched.category && errors.category ? "category-error" : undefined
            }
          >
            <option value="">-- Select a category --</option>
            {availableCategories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
          {touched.category && errors.category && (
            <p
              id="category-error"
              className="mt-2 text-sm text-[#e63946] font-bold flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.category}
            </p>
          )}
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label
            htmlFor="date"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
            className="neo-input w-full focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-6 border-t-[3px] border-[#d9d9d9]">
          <button
            type="button"
            onClick={onClose}
            className="
              flex-1 px-6 py-4 font-bold tracking-wide uppercase text-sm
              bg-white text-[#222222] border-[3px] border-[#222222]
              hover:bg-[#f5f5f5] transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-[#222222] focus:ring-opacity-30
              neo-shadow-sm hover:neo-shadow-md
            "
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`
              flex-1 px-6 py-4 font-bold tracking-wide uppercase text-sm
              text-white border-[3px] border-[#222222]
              transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-opacity-30
              neo-shadow-md hover:neo-shadow-lg hover:scale-105
              ${
                formData.type === "expense"
                  ? "bg-[#e63946] hover:bg-[#c5303c] focus:ring-[#e63946]"
                  : "bg-[#00a859] hover:bg-[#008044] focus:ring-[#00a859]"
              }
            `}
          >
            Save {formData.type === "expense" ? "Expense" : "Income"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
