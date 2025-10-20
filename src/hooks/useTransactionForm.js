/**
 * useTransactionForm Hook
 *
 * Handles ALL form logic for transaction forms.
 * Separated from UI - pure business logic.
 *
 * Responsibilities:
 * - Form state management
 * - Validation orchestration
 * - Field change handlers
 * - Form submission logic
 *
 * NO UI rendering - just logic!
 */

import { useState, useEffect, useCallback } from "react";
import { TransactionValidator } from "@/domain/validators";

export const useTransactionForm = (initialData = null, onSubmit) => {
  // Form state
  const [formData, setFormData] = useState({
    type: "expense",
    amount: "",
    description: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  // Validation state
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form with data (for edit mode)
  useEffect(() => {
    if (initialData) {
      setFormData({
        type: initialData.type,
        amount: initialData.amount?.toString() || "",
        description: initialData.description || "",
        category: initialData.category || "",
        date: initialData.date
          ? new Date(initialData.date).toISOString().split("T")[0]
          : new Date().toISOString().split("T")[0],
      });
    }
  }, [initialData]);

  // Handle field change
  const handleChange = useCallback((name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Clear error when user starts typing
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  }, []);

  // Handle type change (expense/income)
  const handleTypeChange = useCallback((type) => {
    setFormData((prev) => ({
      ...prev,
      type,
      category: "", // Reset category when type changes
    }));
    setTouched((prev) => ({ ...prev, category: false }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors.category;
      return newErrors;
    });
  }, []);

  // Validate single field
  const validateField = useCallback((field, value) => {
    let error = null;

    switch (field) {
      case "amount":
        error = TransactionValidator.validateAmount(value);
        break;
      case "description":
        error = TransactionValidator.validateDescription(value);
        break;
      case "category":
        error = TransactionValidator.validateCategory(value);
        break;
      case "date":
        error = TransactionValidator.validateDate(value);
        break;
      default:
        break;
    }

    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }));
      return false;
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
      return true;
    }
  }, []);

  // Handle field blur
  const handleBlur = useCallback(
    (field) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      validateField(field, formData[field]);
    },
    [formData, validateField]
  );

  // Validate entire form
  const validateForm = useCallback(() => {
    const validation = TransactionValidator.validateForm(formData);

    setErrors(validation.errors);
    setTouched({
      amount: true,
      description: true,
      category: true,
      date: true,
    });

    return validation.isValid;
  }, [formData]);

  // Handle form submission
  const handleSubmit = useCallback(
    async (e) => {
      if (e) e.preventDefault();

      if (isSubmitting) return;

      const isValid = validateForm();

      if (!isValid) {
        return { success: false, error: "Validation failed" };
      }

      setIsSubmitting(true);

      try {
        // Transform data for submission
        const transactionData = {
          ...formData,
          amount: parseFloat(formData.amount),
          date: new Date(formData.date).toISOString(),
        };

        await onSubmit(transactionData);

        // Reset form after successful submission
        setFormData({
          type: "expense",
          amount: "",
          description: "",
          category: "",
          date: new Date().toISOString().split("T")[0],
        });
        setErrors({});
        setTouched({});

        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, isSubmitting, onSubmit, validateForm]
  );

  // Reset form
  const resetForm = useCallback(() => {
    setFormData({
      type: "expense",
      amount: "",
      description: "",
      category: "",
      date: new Date().toISOString().split("T")[0],
    });
    setErrors({});
    setTouched({});
  }, []);

  // Check if form is valid
  const isValid = Object.keys(errors).length === 0;

  // Check if form has changes
  const isDirty = Object.values(touched).some((t) => t);

  return {
    // State
    formData,
    errors,
    touched,
    isSubmitting,
    isValid,
    isDirty,

    // Handlers
    handleChange,
    handleTypeChange,
    handleBlur,
    handleSubmit,
    resetForm,
    validateField,
  };
};
