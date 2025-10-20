import { useState, useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  AddTransactionModal,
} from "@/components/common";
import { useTransactions } from "@hooks";

// Category colors configuration - High Contrast Neo Brutalism
const CATEGORY_COLORS = {
  Food: "#ff4f00",
  Transportation: "#0e4c92",
  Entertainment: "#ff9500",
  Utilities: "#2d6db5",
  Shopping: "#e63946",
  Healthcare: "#00a859",
  Other: "#8c8c8c",
};

/**
 * Dashboard Page - Interactive expense tracker with charts and real-time data
 */
export const Dashboard = () => {
  const { transactions, addTransaction, deleteTransaction } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  // Calculate totals for current month
  const monthlyStats = useMemo(() => {
    const income = currentMonthTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = currentMonthTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const savings = income - expenses;

    return { income, expenses, savings };
  }, [currentMonthTransactions]);

  // Calculate spending by category for current month
  const categoryData = useMemo(() => {
    const categoryTotals = {};

    currentMonthTransactions
      .filter((t) => t.type === "expense")
      .forEach((transaction) => {
        const category = transaction.category;
        categoryTotals[category] =
          (categoryTotals[category] || 0) + transaction.amount;
      });

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({
        name,
        value: parseFloat(value.toFixed(2)),
        color: CATEGORY_COLORS[name] || CATEGORY_COLORS.Other,
      }))
      .sort((a, b) => b.value - a.value);
  }, [currentMonthTransactions]);

  // Get 5 most recent transactions
  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [transactions]);

  // Custom tooltip for pie chart
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#FBFDC7] px-4 py-3 border-4 border-[#222222] shadow-[4px_4px_0px_0px_#222222]">
          <p className="font-bold text-[#222222] uppercase">
            {payload[0].name}
          </p>
          <p className="text-sm text-[#222222] font-medium">
            ${payload[0].value.toFixed(2)}
          </p>
          <p className="text-xs text-[#222222]">
            {((payload[0].value / monthlyStats.expenses) * 100).toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="bg-[#0e4c92] border-[3px] border-[#222222] p-4 sm:p-6 md:p-8 neo-shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white uppercase tracking-tight drop-shadow-lg">
            Dashboard
          </h1>
          <p className="text-white mt-2 sm:mt-3 font-semibold text-base sm:text-lg tracking-wide">
            {format(new Date(), "MMMM yyyy")} Overview
          </p>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-[#ff4f00] opacity-15 blur-3xl"></div>
      </div>

      {/* Primary Overview Section - Current Month Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card
          className="bg-[#00a859] border-[#222222] neo-card-elevated overflow-hidden"
          style={{ color: "#ffffff" }}
        >
          <CardContent
            className="py-6 sm:py-8 relative"
            style={{ color: "#ffffff" }}
          >
            <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white opacity-15 -mr-8 -mt-8"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
              <div className="flex-1">
                <p
                  className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider"
                  style={{ color: "#ffffff" }}
                >
                  Total Income
                </p>
                <p
                  className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 drop-shadow-md"
                  style={{ color: "#ffffff" }}
                >
                  $
                  {monthlyStats.income.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p
                  className="text-white text-xs mt-2 sm:mt-3 font-bold uppercase tracking-wide"
                  style={{ color: "#ffffff" }}
                >
                  This month
                </p>
              </div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white flex items-center justify-center border-[3px] border-[#222222] neo-shadow-sm transform rotate-3">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-[#00a859]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className="bg-[#e63946] border-[#222222] neo-card-elevated overflow-hidden"
          style={{ color: "#ffffff" }}
        >
          <CardContent
            className="py-6 sm:py-8 relative"
            style={{ color: "#ffffff" }}
          >
            <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-white opacity-15 -ml-8 -mb-8"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
              <div className="flex-1">
                <p
                  className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider"
                  style={{ color: "#ffffff" }}
                >
                  Total Expenses
                </p>
                <p
                  className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 drop-shadow-md"
                  style={{ color: "#ffffff" }}
                >
                  $
                  {monthlyStats.expenses.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p
                  className="text-white text-xs mt-2 sm:mt-3 font-bold uppercase tracking-wide"
                  style={{ color: "#ffffff" }}
                >
                  This month
                </p>
              </div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white flex items-center justify-center border-[3px] border-[#222222] neo-shadow-sm transform -rotate-3">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-[#e63946]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className={`${
            monthlyStats.savings >= 0 ? "bg-[#0e4c92]" : "bg-[#ff9500]"
          } border-[#222222] neo-card-elevated`}
          style={{ color: "#ffffff" }}
        >
          <CardContent className="py-6 sm:py-8" style={{ color: "#ffffff" }}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex-1">
                <p
                  className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider"
                  style={{ color: "#ffffff" }}
                >
                  Savings
                </p>
                <p
                  className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 drop-shadow-md"
                  style={{ color: "#ffffff" }}
                >
                  $
                  {Math.abs(monthlyStats.savings).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
                <p
                  className="text-white text-xs mt-2 sm:mt-3 font-bold uppercase tracking-wide"
                  style={{ color: "#ffffff" }}
                >
                  {monthlyStats.income > 0
                    ? `${(
                        (monthlyStats.savings / monthlyStats.income) *
                        100
                      ).toFixed(1)}% saved`
                    : "No income yet"}
                </p>
              </div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white flex items-center justify-center border-[3px] border-[#222222] neo-shadow-sm">
                <svg
                  className={`w-8 h-8 sm:w-10 sm:h-10 ${
                    monthlyStats.savings >= 0
                      ? "text-[#0e4c92]"
                      : "text-[#ff9500]"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Spending by Category Chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Spending by Category</CardTitle>
              <p className="text-sm text-[#222222] mt-2 font-medium uppercase tracking-wide">
                Current month breakdown
              </p>
            </CardHeader>
            <CardContent>
              {categoryData.length > 0 ? (
                <div className="space-y-4">
                  {/* Pie Chart */}
                  <ResponsiveContainer
                    width="100%"
                    height={250}
                    className="sm:h-[300px]"
                  >
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={100}
                        innerRadius={60}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Category Legend with Totals */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {categoryData.map((category) => (
                      <div
                        key={category.name}
                        className="flex items-center justify-between p-3 bg-[#F5F5F5] border-3 border-[#222222]"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-[#222222] flex-shrink-0"
                            style={{ backgroundColor: category.color }}
                          />
                          <span className="text-xs sm:text-sm font-bold text-[#222222] uppercase truncate">
                            {category.name}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#222222] whitespace-nowrap">
                          ${category.value.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <svg
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-[#222222] mb-3 sm:mb-4"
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
                  <p className="text-[#222222] font-bold uppercase text-sm sm:text-base">
                    No expenses this month
                  </p>
                  <p className="text-xs sm:text-sm text-[#222222] mt-2 font-medium px-4">
                    Add a transaction to see category breakdown
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <p className="text-sm text-[#222222] mt-2 font-medium uppercase tracking-wide">
                Latest 5 entries
              </p>
            </CardHeader>
            <CardContent>
              {recentTransactions.length > 0 ? (
                <div className="space-y-2 sm:space-y-3">
                  {recentTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-start justify-between p-2 sm:p-3 bg-[#F5F5F5] border-3 border-[#222222] hover:bg-[#FBFDC7] transition-colors group"
                    >
                      <div className="flex-1 min-w-0 mr-2">
                        <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
                          <div
                            className="w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-[#222222] flex-shrink-0"
                            style={{
                              backgroundColor:
                                transaction.type === "income"
                                  ? "#186640"
                                  : CATEGORY_COLORS[transaction.category] ||
                                    CATEGORY_COLORS.Other,
                            }}
                          />
                          <p className="text-xs sm:text-sm font-bold text-[#222222] truncate uppercase">
                            {transaction.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#222222] font-medium flex-wrap">
                          <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white border-2 border-[#222222] uppercase font-bold text-[10px] sm:text-xs">
                            {transaction.category}
                          </span>
                          <span className="uppercase text-[10px] sm:text-xs">
                            {format(new Date(transaction.date), "MMM d")}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                        <span
                          className={`text-xs sm:text-sm font-bold whitespace-nowrap ${
                            transaction.type === "income"
                              ? "text-[#186640]"
                              : "text-[#FB4B4B]"
                          }`}
                        >
                          {transaction.type === "income" ? "+" : "-"}$
                          {transaction.amount.toFixed(2)}
                        </span>
                        <button
                          onClick={() => deleteTransaction(transaction.id)}
                          className="opacity-0 group-hover:opacity-100 text-[#222222] hover:text-[#FB4B4B] transition-all p-0.5 sm:p-1 border-2 border-transparent hover:border-[#222222] bg-white"
                          title="Delete transaction"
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
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <svg
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-[#222222] mb-3 sm:mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <p className="text-[#222222] font-bold uppercase text-sm sm:text-base">
                    No transactions yet
                  </p>
                  <p className="text-xs sm:text-sm text-[#222222] mt-2 font-medium px-4">
                    Click the + button to add your first transaction
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-14 h-14 sm:w-16 sm:h-16 bg-[#ff4f00] hover:bg-[#cc3f00] text-white border-[3px] border-[#222222] neo-shadow-lg hover:neo-shadow-xl transition-all flex items-center justify-center group z-40 hover:-translate-x-1 hover:-translate-y-1 transform hover:rotate-12"
        title="Add transaction"
        aria-label="Add new transaction"
      >
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8 transition-transform group-hover:rotate-90 group-hover:scale-110"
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
        <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-white border-[2px] border-[#222222] rounded-full animate-pulse"></span>
      </button>

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={addTransaction}
      />
    </div>
  );
};
