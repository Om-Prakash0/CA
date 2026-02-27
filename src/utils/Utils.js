export const sum = (transactions) => {
  return transactions.reduce((total, transaction) => total + transaction.amount, 0);
};

export const totalIncome = (transactions) => {
  return sum(transactions.filter(transaction => transaction.type === 'income'));
};

export const totalExpense = (transactions) => {
  return sum(transactions.filter(transaction => transaction.type === 'expense'));
};

export const getBalance = (transactions) => {
  return totalIncome(transactions) - totalExpense(transactions);
};
