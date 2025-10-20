import { useState } from "react";
import { Button } from "./Button";

/**
 * Modal Component - Reusable modal dialog
 */
export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#222222] bg-opacity-80 transition-opacity backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white border-[3px] border-[#222222] neo-shadow-xl max-w-md w-full transform transition-all">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b-[3px] border-[#222222] bg-[#0e4c92]">
            <h3 className="text-xl font-bold text-white tracking-tight">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:text-[#0e4c92] transition-all p-2 border-[2px] border-white hover:border-[#222222] neo-shadow-sm"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6 bg-white">{children}</div>
        </div>
      </div>
    </div>
  );
};

/**
 * AddTransactionModal - Modal for adding new transactions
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount),
      date: new Date(formData.date).toISOString(),
    };

    onSave(transaction);

    // Reset form
    setFormData({
      type: "expense",
      amount: "",
      description: "",
      category: "",
      date: new Date().toISOString().split("T")[0],
    });
    setErrors({});
    onClose();
  };

  const expenseCategories = [
    "Food",
    "Transportation",
    "Entertainment",
    "Utilities",
    "Shopping",
    "Healthcare",
    "Other",
  ];
  const incomeCategories = [
    "Salary",
    "Freelance",
    "Investment",
    "Gift",
    "Other",
  ];

  const availableCategories =
    formData.type === "expense" ? expenseCategories : incomeCategories;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Transaction">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type Toggle */}
        <div>
          <label className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide">
            Type
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  type: "expense",
                  category: "",
                }))
              }
              className={`flex-1 px-4 py-3 font-bold tracking-wide transition-all border-[3px] border-[#222222] ${
                formData.type === "expense"
                  ? "bg-[#e63946] text-white neo-shadow-sm"
                  : "bg-white text-[#222222] hover:bg-[#ececec]"
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  type: "income",
                  category: "",
                }))
              }
              className={`flex-1 px-4 py-3 font-bold tracking-wide transition-all border-[3px] border-[#222222] ${
                formData.type === "income"
                  ? "bg-[#00a859] text-white neo-shadow-sm"
                  : "bg-white text-[#222222] hover:bg-[#ececec]"
              }`}
            >
              Income
            </button>
          </div>
        </div>

        {/* Amount */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#222222] font-bold text-lg">
              $
            </span>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`neo-input w-full pl-10 ${
                errors.amount ? "border-[#FB4B4B]" : ""
              }`}
            />
          </div>
          {errors.amount && (
            <p className="mt-2 text-sm text-[#FB4B4B] font-bold">
              {errors.amount}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Description
          </label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="e.g., Grocery shopping"
            className={`neo-input w-full ${
              errors.description ? "border-[#FB4B4B]" : ""
            }`}
          />
          {errors.description && (
            <p className="mt-2 text-sm text-[#FB4B4B] font-bold">
              {errors.description}
            </p>
          )}
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`neo-select w-full ${
              errors.category ? "border-[#FB4B4B]" : ""
            }`}
          >
            <option value="">Select a category</option>
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-2 text-sm text-[#FB4B4B] font-bold">
              {errors.category}
            </p>
          )}
        </div>

        {/* Date */}
        <div>
          <label
            htmlFor="date"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="neo-input w-full"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            className="flex-1"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1">
            Save Transaction
          </Button>
        </div>
      </form>
    </Modal>
  );
};
