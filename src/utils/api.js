import { accounts, transactions } from "./mockData";

export const fetchAccounts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(accounts), 500);
  });
};

export const fetchTransactions = (accountId) => {
  return new Promise((resolve) => {
    setTimeout(
      () => resolve(transactions.filter((t) => t.accountId === accountId)),
      500
    );
  });
};
