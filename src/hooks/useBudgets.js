import { useState, useEffect } from "react";

/**
 * Custom hook to manage budgets in localStorage
 */
export const useBudgets = () => {
  const STORAGE_KEY = "expense_tracker_budgets";

  // Initialize state from localStorage
  const [budgets, setBudgets] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error("Error loading budgets:", error);
    }

    // Start with empty array - users add budgets manually
    return [];
  });

  // Save to localStorage whenever budgets change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
    } catch (error) {
      console.error("Error saving budgets:", error);
    }
  }, [budgets]);

  // Add or update a budget
  const setBudget = (category, limit) => {
    setBudgets((prev) => {
      const existing = prev.find((b) => b.category === category);
      if (existing) {
        // Update existing budget
        return prev.map((b) => (b.category === category ? { ...b, limit } : b));
      } else {
        // Add new budget
        return [
          ...prev,
          {
            id: Date.now().toString(),
            category,
            limit,
          },
        ];
      }
    });
  };

  // Delete a budget
  const deleteBudget = (id) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));
  };

  // Clear all budgets
  const clearBudgets = () => {
    setBudgets([]);
  };

  return {
    budgets,
    setBudget,
    deleteBudget,
    clearBudgets,
  };
};
