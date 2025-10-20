/**
 * Simple Transaction Modal - SoC Pattern Example
 *
 * This component demonstrates CLEAN separation of concerns:
 * - Uses hook for ALL logic (useTransactionForm)
 * - Uses validator for ALL validation (TransactionValidator)
 * - Uses presentational components for UI (FormField, NumberInput, etc.)
 * - Component is ONLY responsible for composition and rendering
 *
 * Notice: This file is SHORT (60 lines) because logic is elsewhere!
 */

import { Modal } from "./PremiumModal";
import { useTransactionForm } from "@hooks";
import { getCategoriesByType } from "@/constants";
import {
  FormField,
  TypeToggle,
  NumberInput,
  TextInput,
  SelectInput,
  DateInput,
  FormActions,
} from "./FormFields";

export const SimpleTransactionModal = ({ isOpen, onClose, onSave }) => {
  // ✅ ALL logic comes from hook - no logic in component!
  const {
    formData,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleTypeChange,
    handleBlur,
    handleSubmit,
  } = useTransactionForm(null, async (data) => {
    await onSave(data);
    onClose();
  });

  // Get categories (from constants, not hardcoded!)
  const categories = getCategoriesByType(formData.type);

  // ✅ Component ONLY renders UI - no logic!
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Transaction" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type selector */}
        <FormField label="Transaction Type">
          <TypeToggle value={formData.type} onChange={handleTypeChange} />
        </FormField>

        {/* Amount field */}
        <FormField
          label="Amount"
          required
          error={errors.amount}
          touched={touched.amount}
          htmlFor="amount"
        >
          <NumberInput
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            onBlur={() => handleBlur("amount")}
            error={errors.amount}
            touched={touched.amount}
          />
        </FormField>

        {/* Description field */}
        <FormField
          label="Description"
          required
          error={errors.description}
          touched={touched.description}
          htmlFor="description"
        >
          <TextInput
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            onBlur={() => handleBlur("description")}
            placeholder="e.g., Grocery shopping"
            maxLength={200}
            error={errors.description}
            touched={touched.description}
            showCounter
          />
        </FormField>

        {/* Category field */}
        <FormField
          label="Category"
          required
          error={errors.category}
          touched={touched.category}
          htmlFor="category"
        >
          <SelectInput
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            onBlur={() => handleBlur("category")}
            options={categories}
            error={errors.category}
            touched={touched.category}
          />
        </FormField>

        {/* Date field */}
        <FormField label="Date" htmlFor="date">
          <DateInput
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            max={new Date().toISOString().split("T")[0]}
          />
        </FormField>

        {/* Action buttons */}
        <FormActions
          onCancel={onClose}
          submitLabel={`Save ${
            formData.type === "expense" ? "Expense" : "Income"
          }`}
          isSubmitting={isSubmitting}
          submitColor={formData.type === "expense" ? "#e63946" : "#00a859"}
        />
      </form>
    </Modal>
  );
};

/**
 * ✅ BENEFITS OF THIS APPROACH:
 *
 * 1. SHORT: Component is only 100 lines (vs 400+ before)
 * 2. CLEAR: Easy to see what fields are in the form
 * 3. REUSABLE: FormField, NumberInput, etc. can be used anywhere
 * 4. TESTABLE: Can test hook and validator separately
 * 5. MAINTAINABLE: Change validation? Edit validator. Change UI? Edit component.
 *
 * 🔍 WHERE TO FIND THINGS:
 * - Validation logic: src/domain/validators/TransactionValidator.js
 * - Form logic: src/hooks/useTransactionForm.js
 * - UI components: src/components/common/FormFields.jsx
 * - This file: Just composition!
 */
