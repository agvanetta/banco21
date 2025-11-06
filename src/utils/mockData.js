export const accounts = [
  { id: 1, name: "Cuenta Corriente", balance: 5000 },
  { id: 2, name: "Cuenta Ahorro", balance: 12000 },
];

export const transactions = [
  {
    id: 1,
    accountId: 1,
    date: "2025-10-01",
    amount: -500,
    description: "Pago tarjeta",
  },
  {
    id: 2,
    accountId: 1,
    date: "2025-10-05",
    amount: 2000,
    description: "Depósito",
  },
  {
    id: 3,
    accountId: 2,
    date: "2025-10-10",
    amount: -1500,
    description: "Transferencia",
  },
];
