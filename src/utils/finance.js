const numberFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}

export function formatCurrency(amount) {
  return `${numberFormatter.format(amount)} RON`;
}

export function formatSignedAmount(transaction) {
  const sign = transaction.type === 'income' ? '+' : '-';
  return `${sign} ${formatCurrency(transaction.amount)}`;
}

export function getMonthKey(date) {
  return date.slice(0, 7);
}

export function formatMonth(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

export function getAvailableMonths(transactions) {
  const months = transactions.map((transaction) => getMonthKey(transaction.date));
  return [...new Set(months)].sort().reverse();
}

export function getCategoryName(categories, categoryId) {
  const category = categories.find((item) => item.id === categoryId);
  return category ? category.name : 'Unknown';
}

export function sortByDateDesc(transactions) {
  return [...transactions].reverse().sort((a, b) => b.date.localeCompare(a.date));
}

export function calculateTotals(transactions) {
  const totals = transactions.reduce(
    (sum, transaction) => {
      if (transaction.type === 'income') {
        return { ...sum, income: sum.income + transaction.amount };
      }
      return { ...sum, expenses: sum.expenses + transaction.amount };
    },
    { income: 0, expenses: 0 },
  );

  return {
    income: roundMoney(totals.income),
    expenses: roundMoney(totals.expenses),
    balance: roundMoney(totals.income - totals.expenses),
  };
}

export function getCategoryTotals(transactions, categories) {
  const totalsById = {};

  transactions
    .filter((transaction) => transaction.type === 'expense')
    .forEach((transaction) => {
      const current = totalsById[transaction.category] ?? 0;
      totalsById[transaction.category] = current + transaction.amount;
    });

  return Object.entries(totalsById)
    .map(([categoryId, total]) => ({
      categoryId,
      name: getCategoryName(categories, categoryId),
      total: roundMoney(total),
    }))
    .sort((a, b) => b.total - a.total);
}

export function filterTransactions(transactions, filters) {
  const search = filters.search.trim().toLowerCase();

  return transactions.filter((transaction) => {
    if (filters.month && getMonthKey(transaction.date) !== filters.month) {
      return false;
    }
    if (filters.category && transaction.category !== filters.category) {
      return false;
    }
    if (filters.type && transaction.type !== filters.type) {
      return false;
    }
    if (search) {
      const text = `${transaction.description} ${transaction.note}`.toLowerCase();
      return text.includes(search);
    }
    return true;
  });
}