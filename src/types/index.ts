export type Transaction = {
  id: string;
  date: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  description: string;
};

export type Filters = {
  search: string;
  category: string;
  type: "all" | "income" | "expense";
  sortBy: "date" | "amount";
};
