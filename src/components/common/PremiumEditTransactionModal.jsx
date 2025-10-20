import { useState, useEffect } from "react";
import { Modal } from "./PremiumModal";
import { getCategoriesByType } from "@/constants";

/**
 * Premium Edit Transaction Modal with Enhanced UX
 */
export const EditTransactionModal = ({
  isOpen,
  onClose,
  onSave,
  transaction,
}) => {
  const [formData, setFormData] = useState({
    type: "expense",
    amount: "",
    description: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Populate form when transaction changes
  useEffect(() => {
    if (transaction && isOpen) {
      setFormData({
        type: transaction.type,
        amount: transaction.amount.toString(),
        description: transaction.description,
        category: transaction.category,
        date: new Date(transaction.date).toISOString().split("T")[0],
      });
      setErrors({});
      setTouched({});
    }
  }, [transaction, isOpen]);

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

  const handleTypeChange = (type) => {
    setFormData((prev) => ({
      ...prev,
      type,
      category: "",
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
      const form = e.target;
      form.classList.add("animate-shake");
      setTimeout(() => form.classList.remove("animate-shake"), 400);
      return;
    }

    const updatedTransaction = {
      ...formData,
      amount: parseFloat(formData.amount),
      date: new Date(formData.date).toISOString(),
    };

    onSave(transaction.id, updatedTransaction);
    onClose();
  };

  const availableCategories = getCategoriesByType(formData.type);

  if (!transaction) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Transaction" size="md">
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
            htmlFor="edit-amount"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Amount <span className="text-[#e63946]">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#222222] font-bold text-xl pointer-events-none">
              $
            </span>
            <input
              type="number"
              id="edit-amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              onBlur={() => handleBlur("amount")}
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`
                neo-input w-full pl-12 text-lg font-semibold transition-all duration-200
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
            />
          </div>
          {touched.amount && errors.amount && (
            <p className="mt-2 text-sm text-[#e63946] font-bold flex items-center gap-2">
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
            htmlFor="edit-description"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Description <span className="text-[#e63946]">*</span>
          </label>
          <input
            type="text"
            id="edit-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            onBlur={() => handleBlur("description")}
            placeholder="e.g., Grocery shopping"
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
          />
          <div className="flex justify-between items-center">
            {touched.description && errors.description ? (
              <p className="text-sm text-[#e63946] font-bold flex items-center gap-2">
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
            htmlFor="edit-category"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Category <span className="text-[#e63946]">*</span>
          </label>
          <select
            id="edit-category"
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
          >
            <option value="">-- Select a category --</option>
            {availableCategories.map((cat) => (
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
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label
            htmlFor="edit-date"
            className="block text-sm font-bold text-[#222222] uppercase tracking-wide"
          >
            Date
          </label>
          <input
            type="date"
            id="edit-date"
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
            Update {formData.type === "expense" ? "Expense" : "Income"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
