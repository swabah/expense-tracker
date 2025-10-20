import { useState, useMemo } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  subMonths,
  isWithinInterval,
} from "date-fns";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
} from "@/components/common";
import { useTransactions } from "@hooks";
import { exportTransactionsToCSV } from "@utils";

// Category colors for pie chart
const CATEGORY_COLORS = {
  Food: "#3b82f6",
  Transportation: "#10b981",
  Entertainment: "#f59e0b",
  Utilities: "#8b5cf6",
  Shopping: "#ec4899",
  Healthcare: "#06b6d4",
  Other: "#6b7280",
};

/**
 * Reports Page - Financial analytics and CSV export
 */
export const Reports = () => {
  const { transactions } = useTransactions();
  const [dateRange, setDateRange] = useState("6months");
  const [exportStatus, setExportStatus] = useState(null);

  // Filter transactions by date range
  const filteredTransactions = useMemo(() => {
    const today = new Date();
    let range;

    switch (dateRange) {
      case "1month":
        range = { start: startOfMonth(today), end: endOfMonth(today) };
        break;
      case "3months":
        range = {
          start: startOfMonth(subMonths(today, 2)),
          end: endOfMonth(today),
        };
        break;
      case "6months":
        range = {
          start: startOfMonth(subMonths(today, 5)),
          end: endOfMonth(today),
        };
        break;
      case "12months":
        range = {
          start: startOfMonth(subMonths(today, 11)),
          end: endOfMonth(today),
        };
        break;
      case "all":
        return transactions;
      default:
        range = {
          start: startOfMonth(subMonths(today, 5)),
          end: endOfMonth(today),
        };
    }

    return transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return isWithinInterval(transactionDate, range);
    });
  }, [transactions, dateRange]);

  // Calculate monthly data for income vs expenses chart
  const monthlyData = useMemo(() => {
    const months = {};

    filteredTransactions.forEach((transaction) => {
      const monthKey = format(new Date(transaction.date), "MMM yyyy");

      if (!months[monthKey]) {
        months[monthKey] = { month: monthKey, income: 0, expenses: 0 };
      }

      if (transaction.type === "income") {
        months[monthKey].income += transaction.amount;
      } else {
        months[monthKey].expenses += transaction.amount;
      }
    });

    return Object.values(months).sort((a, b) => {
      const dateA = new Date(a.month);
      const dateB = new Date(b.month);
      return dateA - dateB;
    });
  }, [filteredTransactions]);

  // Calculate category breakdown for expenses
  const categoryData = useMemo(() => {
    const categories = {};

    filteredTransactions
      .filter((t) => t.type === "expense")
      .forEach((transaction) => {
        const category = transaction.category;
        categories[category] = (categories[category] || 0) + transaction.amount;
      });

    return Object.entries(categories)
      .map(([name, value]) => ({
        name,
        value: parseFloat(value.toFixed(2)),
        color: CATEGORY_COLORS[name] || CATEGORY_COLORS.Other,
      }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  // Calculate key metrics
  const metrics = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = filteredTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const savings = income - expenses;
    const savingsRate = income > 0 ? (savings / income) * 100 : 0;
    const avgMonthlyIncome =
      monthlyData.length > 0 ? income / monthlyData.length : 0;
    const avgMonthlyExpenses =
      monthlyData.length > 0 ? expenses / monthlyData.length : 0;

    return {
      income,
      expenses,
      savings,
      savingsRate,
      avgMonthlyIncome,
      avgMonthlyExpenses,
      transactionCount: filteredTransactions.length,
    };
  }, [filteredTransactions, monthlyData]);

  // Handle CSV export
  const handleExportCSV = () => {
    try {
      setExportStatus("exporting");

      // Sort transactions by date (newest first) for export
      const sortedTransactions = [...transactions].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      exportTransactionsToCSV(sortedTransactions);

      setExportStatus("success");
      setTimeout(() => setExportStatus(null), 3000);
    } catch (error) {
      console.error("Error exporting CSV:", error);
      setExportStatus("error");
      setTimeout(() => setExportStatus(null), 3000);
    }
  };

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: ${entry.value.toFixed(2)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Financial Reports
          </h1>
          <p className="text-gray-600 mt-1">
            Analyze your spending patterns and export data
          </p>
        </div>

        {/* Export to CSV Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <Button
            onClick={handleExportCSV}
            variant="primary"
            size="lg"
            className="w-full sm:w-auto flex items-center justify-center gap-2"
            disabled={transactions.length === 0 || exportStatus === "exporting"}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            {exportStatus === "exporting" ? "Exporting..." : "Export to CSV"}
          </Button>
        </div>
      </div>

      {/* Export Status Message */}
      {exportStatus === "success" && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <svg
            className="w-5 h-5 text-green-600 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <div>
            <p className="text-green-800 font-medium">
              CSV exported successfully!
            </p>
            <p className="text-green-700 text-sm mt-0.5">
              File downloaded to your device. Open with Excel, Google Sheets, or
              any spreadsheet application.
            </p>
          </div>
        </div>
      )}

      {exportStatus === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <svg
            className="w-5 h-5 text-red-600 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          <div>
            <p className="text-red-800 font-medium">Export failed</p>
            <p className="text-red-700 text-sm mt-0.5">
              Please try again. If the problem persists, check your browser
              settings.
            </p>
          </div>
        </div>
      )}

      {/* CSV Export Info Card */}
      <Card className="bg-blue-50 border border-blue-200">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <svg
              className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <p className="text-blue-900 font-medium">About CSV Export</p>
              <p className="text-blue-800 text-sm mt-1">
                The exported CSV file contains all your transaction data
                including Date, Description, Category, Type, Amount, and Signed
                Amount. The file is compatible with Microsoft Excel, Google
                Sheets, Apple Numbers, and other spreadsheet applications.
                Special characters are properly escaped for reliable import.
              </p>
              <p className="text-blue-800 text-sm mt-2">
                <strong>Total transactions available:</strong>{" "}
                {transactions.length} |
                <strong className="ml-2">Showing in analysis:</strong>{" "}
                {filteredTransactions.length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Date Range Selector */}
      <div className="flex flex-wrap gap-2">
        {[
          { value: "1month", label: "Last Month" },
          { value: "3months", label: "Last 3 Months" },
          { value: "6months", label: "Last 6 Months" },
          { value: "12months", label: "Last 12 Months" },
          { value: "all", label: "All Time" },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => setDateRange(option.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              dateRange === option.value
                ? "bg-primary-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600">Average Monthly Income</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              $
              {metrics.avgMonthlyIncome.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <p className="text-xs text-green-600 mt-1">
              Total: ${metrics.income.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600">Average Monthly Expenses</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              $
              {metrics.avgMonthlyExpenses.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
            <p className="text-xs text-red-600 mt-1">
              Total: ${metrics.expenses.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600">Savings Rate</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {metrics.savingsRate.toFixed(1)}%
            </p>
            <p className="text-xs text-primary-600 mt-1">
              Saved: ${metrics.savings.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4">
            <p className="text-sm text-gray-600">Total Transactions</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {metrics.transactionCount}
            </p>
            <p className="text-xs text-gray-600 mt-1">
              {monthlyData.length} month{monthlyData.length !== 1 ? "s" : ""}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      {filteredTransactions.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Income vs Expenses Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Income vs Expenses</CardTitle>
              <p className="text-sm text-gray-500 mt-1">Monthly comparison</p>
            </CardHeader>
            <CardContent>
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="income" fill="#10b981" name="Income" />
                    <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No data available for selected period
                </div>
              )}
            </CardContent>
          </Card>

          {/* Category Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Expense Breakdown</CardTitle>
              <p className="text-sm text-gray-500 mt-1">By category</p>
            </CardHeader>
            <CardContent>
              {categoryData.length > 0 ? (
                <div className="space-y-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="space-y-2">
                    {categoryData.map((category) => (
                      <div
                        key={category.name}
                        className="flex items-center justify-between p-2 bg-gray-50 rounded"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded"
                            style={{ backgroundColor: category.color }}
                          />
                          <span className="text-sm font-medium text-gray-700">
                            {category.name}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          ${category.value.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No expense data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <svg
                className="w-16 h-16 mx-auto text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Data Available
              </h3>
              <p className="text-gray-600 mb-4">
                {transactions.length === 0
                  ? "Add some transactions to see reports and analytics"
                  : "No transactions found for the selected date range"}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
