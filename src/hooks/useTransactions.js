import { useState, useEffect } from "react";

/**
 * Custom hook to manage transactions in localStorage
 */
export const useTransactions = () => {
  const STORAGE_KEY = "expense_tracker_transactions";

  // Initialize state from localStorage
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error("Error loading transactions:", error);
    }

    // Start with empty array - users add data manually
    return [];
  });

  // Save to localStorage whenever transactions change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.error("Error saving transactions:", error);
    }
  }, [transactions]);

  // Add a new transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
      date: transaction.date || new Date().toISOString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  // Delete a transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Update a transaction
  const updateTransaction = (id, updates) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  // Clear all transactions
  const clearTransactions = () => {
    setTransactions([]);
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    clearTransactions,
  };
};
