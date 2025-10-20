/**
 * useBudgetForm Hook
 *
 * Handles ALL form logic for budget forms.
 * Separated from UI - pure business logic.
 */

import { useState, useEffect, useCallback } from "react";
import { BudgetValidator } from "@/domain/validators";

export const useBudgetForm = (initialData = null, onSubmit) => {
  // Form state
  const [formData, setFormData] = useState({
    category: "",
    limit: "",
  });

  // Validation state
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form with data (for edit mode)
  useEffect(() => {
    if (initialData) {
      setFormData({
        category: initialData.category || "",
        limit: initialData.limit?.toString() || "",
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

  // Validate single field
  const validateField = useCallback((field, value) => {
    let error = null;

    switch (field) {
      case "category":
        error = BudgetValidator.validateCategory(value);
        break;
      case "limit":
        error = BudgetValidator.validateLimit(value);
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
    const validation = BudgetValidator.validateForm(formData);

    setErrors(validation.errors);
    setTouched({
      category: true,
      limit: true,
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
        await onSubmit(formData.category, parseFloat(formData.limit));

        // Reset form after successful submission
        setFormData({
          category: "",
          limit: "",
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
      category: "",
      limit: "",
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
    handleBlur,
    handleSubmit,
    resetForm,
    validateField,
  };
};
