import { useState } from "react";
import { Button, Modal } from "./index";

/**
 * AddBudgetModal - Modal for creating or editing budgets
 */
export const AddBudgetModal = ({ isOpen, onClose, onSave, existingBudget }) => {
  const [formData, setFormData] = useState({
    category: existingBudget?.category || "",
    limit: existingBudget?.limit || "",
  });

  const [errors, setErrors] = useState({});

  // Available budget categories
  const categories = [
    "Food",
    "Transportation",
    "Housing",
    "Entertainment",
    "Utilities",
    "Healthcare",
    "Shopping",
    "Gifts",
    "Other",
  ];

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

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    if (!formData.limit || parseFloat(formData.limit) <= 0) {
      newErrors.limit = "Budget limit must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSave(formData.category, parseFloat(formData.limit));

    // Reset form
    setFormData({
      category: "",
      limit: "",
    });
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    setFormData({
      category: "",
      limit: "",
    });
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={existingBudget ? "Edit Budget" : "Add Budget"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Category Selection */}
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
            disabled={!!existingBudget}
            className={`neo-select w-full ${
              errors.category ? "border-[#FB4B4B]" : ""
            } ${
              existingBudget ? "bg-[#D9D9D9] cursor-not-allowed opacity-60" : ""
            }`}
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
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

        {/* Budget Limit */}
        <div>
          <label
            htmlFor="limit"
            className="block text-sm font-bold text-[#222222] mb-2 uppercase tracking-wide"
          >
            Budget Limit
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#222222] font-bold text-lg">
              $
            </span>
            <input
              type="number"
              id="limit"
              name="limit"
              value={formData.limit}
              onChange={handleChange}
              step="0.01"
              min="0"
              placeholder="0.00"
              className={`neo-input w-full pl-10 ${
                errors.limit ? "border-[#FB4B4B]" : ""
              }`}
            />
          </div>
          {errors.limit && (
            <p className="mt-2 text-sm text-[#FB4B4B] font-bold">
              {errors.limit}
            </p>
          )}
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
            Save Budget
          </Button>
        </div>
      </form>
    </Modal>
  );
};
