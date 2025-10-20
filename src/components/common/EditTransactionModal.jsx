import { useState, useEffect } from "react";
import { Button, Modal } from "./index";

/**
 * EditTransactionModal - Modal for editing existing transactions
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

  // Populate form when transaction changes
  useEffect(() => {
    if (transaction) {
      setFormData({
        type: transaction.type,
        amount: transaction.amount.toString(),
        description: transaction.description,
        category: transaction.category,
        date: new Date(transaction.date).toISOString().split("T")[0],
      });
    }
  }, [transaction]);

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

    const updatedTransaction = {
      ...formData,
      amount: parseFloat(formData.amount),
      date: new Date(formData.date).toISOString(),
    };

    onSave(transaction.id, updatedTransaction);
    setErrors({});
    onClose();
  };

  const handleClose = () => {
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

  if (!transaction) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Edit Transaction">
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
            htmlFor="edit-amount"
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
              id="edit-amount"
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
            htmlFor="edit-description"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Description
          </label>
          <input
            type="text"
            id="edit-description"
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
            htmlFor="edit-category"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Category
          </label>
          <select
            id="edit-category"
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
            htmlFor="edit-date"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Date
          </label>
          <input
            type="date"
            id="edit-date"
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
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
};
