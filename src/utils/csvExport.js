/**
 * CSV Export Utility Functions
 */

/**
 * Escape CSV field - handles special characters, quotes, commas, and newlines
 * @param {string} field - The field value to escape
 * @returns {string} - Properly escaped CSV field
 */
const escapeCSVField = (field) => {
  if (field === null || field === undefined) {
    return "";
  }

  const stringField = String(field);

  // Check if field needs escaping (contains comma, quote, or newline)
  if (
    stringField.includes(",") ||
    stringField.includes('"') ||
    stringField.includes("\n") ||
    stringField.includes("\r")
  ) {
    // Escape double quotes by doubling them and wrap in quotes
    return `"${stringField.replace(/"/g, '""')}"`;
  }

  return stringField;
};

/**
 * Convert transactions to CSV format
 * @param {Array} transactions - Array of transaction objects
 * @returns {string} - CSV formatted string
 */
export const convertTransactionsToCSV = (transactions) => {
  if (!transactions || transactions.length === 0) {
    return "Date,Description,Category,Type,Amount,Signed Amount\n";
  }

  // CSV Headers
  const headers = [
    "Date",
    "Description",
    "Category",
    "Type",
    "Amount",
    "Signed Amount",
  ];

  // Create CSV rows
  const rows = transactions.map((transaction) => {
    // Format date as YYYY-MM-DD
    const date = new Date(transaction.date).toISOString().split("T")[0];

    // Format amount with 2 decimal places
    const amount = transaction.amount.toFixed(2);

    // Create signed amount (+ for income, - for expense)
    const signedAmount =
      transaction.type === "income" ? `+${amount}` : `-${amount}`;

    return [
      escapeCSVField(date),
      escapeCSVField(transaction.description),
      escapeCSVField(transaction.category),
      escapeCSVField(transaction.type),
      escapeCSVField(amount),
      escapeCSVField(signedAmount),
    ].join(",");
  });

  // Combine headers and rows
  return [headers.join(","), ...rows].join("\n");
};

/**
 * Download CSV file
 * @param {string} csvContent - CSV formatted string
 * @param {string} filename - Name of the file to download
 */
export const downloadCSV = (csvContent, filename = "transactions.csv") => {
  // Create a Blob with UTF-8 BOM for Excel compatibility
  const BOM = "\uFEFF";
  const blob = new Blob([BOM + csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  // Create download link
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";

  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Clean up
  URL.revokeObjectURL(url);
};

/**
 * Export transactions to CSV file
 * @param {Array} transactions - Array of transaction objects
 * @param {string} filename - Optional custom filename
 */
export const exportTransactionsToCSV = (transactions, filename) => {
  const csvContent = convertTransactionsToCSV(transactions);
  const defaultFilename = `transactions_${
    new Date().toISOString().split("T")[0]
  }.csv`;
  downloadCSV(csvContent, filename || defaultFilename);
};
