import { useState, useEffect } from "react";
import { Modal } from "./PremiumModal";
import { EXPENSE_CATEGORIES } from "@/constants";

/**
 * Premium Budget Modal with Enhanced UX
 */
export const AddBudgetModal = ({ isOpen, onClose, onSave, existingBudget }) => {
  const [formData, setFormData] = useState({
    category: existingBudget?.category || "",
    limit: existingBudget?.limit || "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      if (existingBudget) {
        setFormData({
          category: existingBudget.category,
          limit: existingBudget.limit,
        });
      } else {
        setFormData({
          category: "",
          limit: "",
        });
      }
      setErrors({});
      setTouched({});
    }
  }, [isOpen, existingBudget]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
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
      case "category":
        if (!value) {
          error = "Please select a category";
        }
        break;

      case "limit":
        if (!value) {
          error = "Budget limit is required";
        } else if (parseFloat(value) <= 0) {
          error = "Budget must be greater than 0";
        } else if (parseFloat(value) > 999999) {
          error = "Budget seems too large";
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
    const fields = ["category", "limit"];
    const newErrors = {};

    fields.forEach((field) => {
      if (!validateField(field, formData[field])) {
        newErrors[field] = errors[field];
      }
    });

    setTouched({ category: true, limit: true });
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      const form = e.target;
      form.classList.add("animate-shake");
      setTimeout(() => form.classList.remove("animate-shake"), 400);
      return;
    }

    onSave(formData.category, parseFloat(formData.limit));
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={existingBudget ? "Edit Budget" : "Add Budget"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Category */}
        <div className="space-y-2">
          <label
            htmlFor="budget-category"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Category <span className="text-[#e63946]">*</span>
          </label>
          <select
            id="budget-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            onBlur={() => handleBlur("category")}
            disabled={!!existingBudget}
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
              ${
                existingBudget
                  ? "bg-[#D9D9D9] cursor-not-allowed opacity-70"
                  : ""
              }
              focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
            `}
            aria-invalid={
              touched.category && errors.category ? "true" : "false"
            }
          >
            <option value="">-- Select a category --</option>
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
          {touched.category && errors.category && (
            <p className="mt-2 text-sm text-[#e63946] font-bold flex items-center gap-2">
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
          {existingBudget && (
            <p className="text-xs text-[#8c8c8c] font-medium flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              Category cannot be changed when editing
            </p>
          )}
        </div>

        {/* Budget Limit */}
        <div className="space-y-2">
          <label
            htmlFor="budget-limit"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Monthly Limit <span className="text-[#e63946]">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#222222] font-bold text-xl pointer-events-none">
              $
            </span>
            <input
              type="number"
              id="budget-limit"
              name="limit"
              value={formData.limit}
              onChange={handleChange}
              onBlur={() => handleBlur("limit")}
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`
                neo-input w-full pl-12 text-lg font-semibold
                transition-all duration-200
                ${
                  touched.limit && errors.limit
                    ? "border-[#e63946] bg-red-50"
                    : ""
                }
                ${
                  touched.limit && !errors.limit && formData.limit
                    ? "border-[#00a859] bg-green-50"
                    : ""
                }
                focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
              `}
              aria-invalid={touched.limit && errors.limit ? "true" : "false"}
            />
          </div>
          {touched.limit && errors.limit && (
            <p className="mt-2 text-sm text-[#e63946] font-bold flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.limit}
            </p>
          )}
        </div>

        {/* Info Box */}
        <div className="bg-[#E2C5FF] border-[3px] border-[#6404E0] p-4">
          <p className="text-sm text-[#222222] font-medium flex items-start gap-2">
            <svg
              className="w-5 h-5 text-[#6404E0] flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <span>
              Set a monthly spending limit for this category. You'll be notified
              when you approach or exceed your budget.
            </span>
          </p>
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
            className="
              flex-1 px-6 py-4 font-bold tracking-wide uppercase text-sm
              bg-[#6404E0] hover:bg-[#7B25D3] text-white border-[#222222]
              border-[3px] transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-[#6404E0] focus:ring-opacity-30
              neo-shadow-md hover:neo-shadow-lg hover:scale-105
            "
          >
            {existingBudget ? "Update Budget" : "Create Budget"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
