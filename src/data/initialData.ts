export const initialTransactions = [
  // JAN
  {
    id: "t1",
    date: "2026-01-05",
    amount: 5000,
    type: "income",
    category: "Salary",
    description: "Monthly salary",
  },
  {
    id: "t2",
    date: "2026-01-10",
    amount: 1200,
    type: "expense",
    category: "Food",
    description: "Dining out",
  },
  {
    id: "t3",
    date: "2026-01-15",
    amount: 600,
    type: "expense",
    category: "Subscription",
    description: "Netflix + Spotify",
  },

  // FEB
  {
    id: "t4",
    date: "2026-02-03",
    amount: 3000,
    type: "income",
    category: "Freelance",
    description: "Client project",
  },
  {
    id: "t5",
    date: "2026-02-12",
    amount: 800,
    type: "expense",
    category: "Travel",
    description: "Cab rides",
  },
  {
    id: "t7",
    date: "2026-02-01",
    amount: 5000,
    type: "income",
    category: "Salary",
    description: "Monthly salary",
  },
  {
    id: "t6",
    date: "2026-03-20",
    amount: 700,
    type: "expense",
    category: "Food",
    description: "Groceries",
  },

  // MAR
  {
    id: "t8",
    date: "2026-03-10",
    amount: 1500,
    type: "expense",
    category: "Shopping",
    description: "Clothes",
  },
  {
    id: "t9",
    date: "2026-03-18",
    amount: 500,
    type: "expense",
    category: "Food",
    description: "Restaurants",
  },

  // APR
  {
    id: "t10",
    date: "2026-04-05",
    amount: 4000,
    type: "income",
    category: "Salary",
    description: "Monthly salary",
  },
  {
    id: "t11",
    date: "2026-04-11",
    amount: 900,
    type: "expense",
    category: "Subscription",
    description: "Apps + services",
  },
  {
    id: "t12",
    date: "2026-04-19",
    amount: 1100,
    type: "expense",
    category: "Travel",
    description: "Weekend trip",
  },

  // MAY
  {
    id: "t13",
    date: "2026-05-04",
    amount: 2000,
    type: "income",
    category: "Freelance",
    description: "Side project",
  },
  {
    id: "t14",
    date: "2026-05-10",
    amount: 900,
    type: "expense",
    category: "Subscription",
    description: "Subscriptions",
  },
  {
    id: "t15",
    date: "2026-05-20",
    amount: 1300,
    type: "expense",
    category: "Food",
    description: "Dining",
  },

  // JUN
  {
    id: "t16",
    date: "2026-06-03",
    amount: 5000,
    type: "income",
    category: "Salary",
    description: "Monthly salary",
  },
  {
    id: "t17",
    date: "2026-06-14",
    amount: 1400,
    type: "expense",
    category: "Shopping",
    description: "Electronics",
  },
  {
    id: "t18",
    date: "2026-06-25",
    amount: 700,
    type: "expense",
    category: "Food",
    description: "Groceries",
  },

  // JUL
  {
    id: "t19",
    date: "2026-07-05",
    amount: 6000,
    type: "income",
    category: "Salary",
    description: "Monthly salary",
  },
  {
    id: "t20",
    date: "2026-07-12",
    amount: 1400,
    type: "expense",
    category: "Food",
    description: "Restaurants",
  },
  {
    id: "t21",
    date: "2026-07-22",
    amount: 800,
    type: "expense",
    category: "Travel",
    description: "Outing",
  },

  // AUG
  {
    id: "t23",
    date: "2026-08-09",
    amount: 1200,
    type: "expense",
    category: "Travel",
    description: "Trip",
  },
  {
    id: "t24",
    date: "2026-08-18",
    amount: 1000,
    type: "expense",
    category: "Shopping",
    description: "Clothes",
  },
  {
    id: "t22",
    date: "2026-08-03",
    amount: 6000,
    type: "income",
    category: "Salary",
    description: "Monthly salary",
  },

  // SEP
  {
    id: "t25",
    date: "2026-09-02",
    amount: 7000,
    type: "income",
    category: "Salary",
    description: "Monthly salary",
  },
  {
    id: "t26",
    date: "2026-09-09",
    amount: 1200,
    type: "expense",
    category: "Travel",
    description: "Trip",
  },
  {
    id: "t27",
    date: "2026-09-15",
    amount: 900,
    type: "expense",
    category: "Food",
    description: "Dining",
  },
  {
    id: "t28",
    date: "2026-09-03",
    amount: 8000,
    type: "income",
    category: "Freelance",
    description: "Remote Work",
  },
];

export const categories = [
  "Salary",
  "Freelance",
  "Food",
  "Travel",
  "Shopping",
  "Subscription",
];

export const categoryLimits = {
  Food: 2000,
  Freelance: 5000,
  Salary: 10000,
  Shopping: 2500,
  Travel: 1500,
  Subscription: 1000,
};
