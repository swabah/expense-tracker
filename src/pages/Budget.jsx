import { useState, useMemo } from "react";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  AddBudgetModal,
} from "@/components/common";
import { useTransactions, useBudgets } from "@hooks";

// Category icons mapping
const categoryIcons = {
  Food: "🍔",
  Transportation: "🚗",
  Housing: "🏠",
  Entertainment: "🎬",
  Utilities: "⚡",
  Healthcare: "🏥",
  Shopping: "🛍️",
  Gifts: "🎁",
  Other: "📦",
};

/**
 * Budget Page - Manage budgets with real-time spending tracking
 */
export const Budget = () => {
  const { transactions } = useTransactions();
  const { budgets, setBudget, deleteBudget } = useBudgets();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);

  // Get current month date range
  const currentMonthStart = startOfMonth(new Date());
  const currentMonthEnd = endOfMonth(new Date());

  // Filter transactions for current month
  const currentMonthTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return isWithinInterval(transactionDate, {
        start: currentMonthStart,
        end: currentMonthEnd,
      });
    });
  }, [transactions, currentMonthStart, currentMonthEnd]);

  // Calculate spending by category for current month
  const categorySpending = useMemo(() => {
    const spending = {};

    currentMonthTransactions
      .filter((t) => t.type === "expense")
      .forEach((transaction) => {
        const category = transaction.category;
        spending[category] = (spending[category] || 0) + transaction.amount;
      });

    return spending;
  }, [currentMonthTransactions]);

  // Calculate total budget and spending
  const totals = useMemo(() => {
    const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
    const totalSpent = Object.values(categorySpending).reduce(
      (sum, amount) => sum + amount,
      0
    );

    return { totalBudget, totalSpent };
  }, [budgets, categorySpending]);

  // Get progress color based on percentage - Neo Brutalism colors
  const getProgressColor = (percentage) => {
    if (percentage >= 100) return "bg-[#FB4B4B]";
    if (percentage >= 90) return "bg-[#F9FB7D]";
    if (percentage >= 70) return "bg-[#E2C5FF]";
    return "bg-[#186640]";
  };

  // Get text color based on percentage
  const getTextColor = (percentage) => {
    if (percentage >= 100) return "text-[#FB4B4B]";
    if (percentage >= 90) return "text-[#222222]";
    return "text-[#222222]";
  };

  const handleAddBudget = () => {
    setEditingBudget(null);
    setIsModalOpen(true);
  };

  const handleEditBudget = (budget) => {
    setEditingBudget(budget);
    setIsModalOpen(true);
  };

  const handleSaveBudget = (category, limit) => {
    setBudget(category, limit);
    setIsModalOpen(false);
    setEditingBudget(null);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div className="bg-[#B369FE] border-3 sm:border-4 border-[#222222] p-4 sm:p-6 neo-shadow-md sm:shadow-[8px_8px_0px_0px_#222222] flex-1">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#222222] uppercase tracking-tight">
            Budget Management
          </h1>
          <p className="text-[#222222] mt-2 font-medium uppercase text-xs sm:text-sm tracking-wide">
            {format(new Date(), "MMMM yyyy")} - Track and manage your spending
            limits
          </p>
        </div>
      </div>

      {/* Summary Card */}
      <Card
        className="bg-[#6404E0] border-[#222222]"
        style={{ color: "#ffffff" }}
      >
        <CardContent className="py-4 sm:py-6" style={{ color: "#ffffff" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div>
              <p
                className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider"
                style={{ color: "#ffffff" }}
              >
                Total Budget
              </p>
              <p
                className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mt-2"
                style={{ color: "#ffffff" }}
              >
                $
                {totals.totalBudget.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <p
                className="text-white text-xs mt-2 font-medium uppercase"
                style={{ color: "#ffffff" }}
              >
                {budgets.length}{" "}
                {budgets.length === 1 ? "category" : "categories"}
              </p>
            </div>
            <div>
              <p
                className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider"
                style={{ color: "#ffffff" }}
              >
                Total Spent
              </p>
              <p
                className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mt-2"
                style={{ color: "#ffffff" }}
              >
                $
                {totals.totalSpent.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <p
                className="text-white text-xs mt-2 font-medium uppercase"
                style={{ color: "#ffffff" }}
              >
                This month
              </p>
            </div>
            <div>
              <p
                className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider"
                style={{ color: "#ffffff" }}
              >
                Remaining
              </p>
              <p
                className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mt-2"
                style={{ color: "#ffffff" }}
              >
                $
                {(totals.totalBudget - totals.totalSpent).toLocaleString(
                  "en-US",
                  { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                )}
              </p>
              <p
                className="text-white text-xs mt-2 font-medium uppercase"
                style={{ color: "#ffffff" }}
              >
                {totals.totalBudget > 0
                  ? `${(
                      ((totals.totalBudget - totals.totalSpent) /
                        totals.totalBudget) *
                      100
                    ).toFixed(1)}% available`
                  : "No budgets set"}
              </p>
            </div>
          </div>

          {/* Overall Progress Bar */}
          {totals.totalBudget > 0 && (
            <div className="mt-4 sm:mt-6">
              <div
                className="flex justify-between text-xs sm:text-sm mb-2 font-bold uppercase tracking-wide"
                style={{ color: "#ffffff" }}
              >
                <span>Overall Budget Usage</span>
                <span>
                  {Math.min(
                    ((totals.totalSpent / totals.totalBudget) * 100).toFixed(1),
                    100
                  )}
                  %
                </span>
              </div>
              <div className="neo-progress-bar h-5 sm:h-6">
                <div
                  className="neo-progress-fill bg-[#F9FB7D]"
                  style={{
                    width: `${Math.min(
                      (totals.totalSpent / totals.totalBudget) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Budget Category Cards */}
      {budgets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {budgets.map((budget) => {
            const spent = categorySpending[budget.category] || 0;
            const remaining = budget.limit - spent;
            const percentage = (spent / budget.limit) * 100;
            const progressColor = getProgressColor(percentage);
            const textColor = getTextColor(percentage);

            return (
              <Card
                key={budget.id}
                className="hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_#222222] transition-all group"
              >
                <CardHeader>
                  <div className="flex items-start sm:items-center justify-between flex-col sm:flex-row gap-3 sm:gap-0">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="text-3xl sm:text-4xl md:text-5xl">
                        {categoryIcons[budget.category] || categoryIcons.Other}
                      </span>
                      <div>
                        <CardTitle className="text-base sm:text-lg uppercase">
                          {budget.category}
                        </CardTitle>
                        <p className="text-[10px] sm:text-xs text-[#222222] mt-1 font-medium uppercase">
                          {
                            currentMonthTransactions.filter(
                              (t) =>
                                t.type === "expense" &&
                                t.category === budget.category
                            ).length
                          }{" "}
                          transactions
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                      <button
                        onClick={() => handleEditBudget(budget)}
                        className="p-1.5 sm:p-2 text-[#222222] hover:text-[#6404E0] transition-colors border-2 border-transparent hover:border-[#222222] bg-white"
                        title="Edit budget"
                      >
                        <svg
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => deleteBudget(budget.id)}
                        className="p-1.5 sm:p-2 text-[#222222] hover:text-[#FB4B4B] transition-colors border-2 border-transparent hover:border-[#222222] bg-white"
                        title="Delete budget"
                      >
                        <svg
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 sm:space-y-4">
                    {/* Spending Progress */}
                    <div>
                      <div className="flex justify-between items-baseline mb-2 flex-wrap gap-2">
                        <span
                          className={`text-2xl sm:text-3xl font-bold ${textColor}`}
                        >
                          ${spent.toFixed(2)}
                        </span>
                        <span className="text-xs sm:text-sm text-[#222222] font-medium uppercase">
                          of ${budget.limit.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-[10px] sm:text-xs text-[#222222] font-medium uppercase">
                        Spent {Math.min(percentage, 100).toFixed(1)}% of budget
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div>
                      <div className="neo-progress-bar h-5 sm:h-6">
                        <div
                          className={`neo-progress-fill ${progressColor}`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Amount Remaining */}
                    <div
                      className={`p-3 sm:p-4 border-3 sm:border-4 border-[#222222] ${
                        remaining < 0
                          ? "bg-[#FB4B4B] text-white"
                          : remaining < budget.limit * 0.1
                          ? "bg-[#F9FB7D] text-[#222222]"
                          : "bg-[#186640] text-white"
                      }`}
                    >
                      {remaining >= 0 ? (
                        <div>
                          <p className="text-xs sm:text-sm font-bold uppercase tracking-wide">
                            ${remaining.toFixed(2)} remaining
                          </p>
                          <p className="text-[10px] sm:text-xs mt-1 font-medium">
                            {((remaining / budget.limit) * 100).toFixed(1)}% of
                            budget left
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xs sm:text-sm font-bold uppercase tracking-wide">
                            ${Math.abs(remaining).toFixed(2)} over budget
                          </p>
                          <p className="text-[10px] sm:text-xs mt-1 font-medium">
                            ⚠️ Budget exceeded by{" "}
                            {Math.abs((remaining / budget.limit) * 100).toFixed(
                              1
                            )}
                            %
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Warning Messages */}
                    {percentage >= 90 && percentage < 100 && (
                      <div className="text-[10px] sm:text-xs font-bold uppercase bg-[#F9FB7D] text-[#222222] px-3 sm:px-4 py-2 sm:py-3 border-3 border-[#222222]">
                        ⚠️ Approaching budget limit -{" "}
                        {(budget.limit - spent).toFixed(2)} left
                      </div>
                    )}
                    {percentage >= 100 && (
                      <div className="text-[10px] sm:text-xs font-bold uppercase bg-[#FB4B4B] text-white px-3 sm:px-4 py-2 sm:py-3 border-3 border-[#222222]">
                        🚫 Budget limit reached! Consider reducing spending.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="py-8 sm:py-12">
            <div className="text-center px-4">
              <svg
                className="w-16 h-16 sm:w-20 sm:h-20 mx-auto text-[#222222] mb-3 sm:mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <h3 className="text-base sm:text-lg font-bold text-[#222222] mb-2 uppercase">
                No Budgets Yet
              </h3>
              <p className="text-[#222222] mb-4 font-medium text-sm sm:text-base">
                Start managing your finances by creating your first budget
              </p>
              <button
                onClick={handleAddBudget}
                className="neo-button bg-[#6404E0] text-white hover:bg-[#7B25D3]"
              >
                <svg
                  className="w-5 h-5 inline-block mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Create Budget
              </button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Floating Add Button (only show if budgets exist) */}
      {budgets.length > 0 && (
        <button
          onClick={handleAddBudget}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-14 h-14 sm:w-16 sm:h-16 bg-[#6404E0] hover:bg-[#7B25D3] text-white border-3 sm:border-4 border-[#222222] neo-shadow-lg hover:neo-shadow-xl transition-all flex items-center justify-center group z-40 hover:-translate-x-1 hover:-translate-y-1"
          title="Add budget"
          aria-label="Add new budget"
        >
          <svg
            className="w-7 h-7 sm:w-8 sm:h-8 transition-transform group-hover:rotate-90"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      )}

      {/* Add/Edit Budget Modal */}
      <AddBudgetModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBudget(null);
        }}
        onSave={handleSaveBudget}
        existingBudget={editingBudget}
      />
    </div>
  );
};
