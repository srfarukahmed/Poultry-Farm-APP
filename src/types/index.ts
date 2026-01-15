export type UserProfile = {
  id: string;
  name: string;
  emailOrPhone: string;
  gender: "Male" | "Female" | "Other";
  farmName: string;
  address: string;
  avatarUrl?: string;
};

export type Batch = {
  id: string;
  name: string;
  breed: string;
  startDate: string; // ISO
  initialQty: number;
  status: "Active" | "Sold";
  dailyWeight: { date: string; avgWeightKg: number }[];
  dailyMortality: { date: string; count: number }[];
};

export type FeedItem = {
  id: string;
  name: string;
  qtyKg: number;
  lowStockThresholdKg: number;
};

export type FeedUsage = {
  id: string;
  batchId: string;
  feedId: string;
  qtyKg: number;
  date: string; // ISO
};

export type MedicineItem = {
  id: string;
  name: string;
  purpose: string;
  stock: number;
  unit: string; // "ml" / "tabs" etc
};

export type MedicineUsage = {
  id: string;
  batchId: string;
  medicineId: string;
  dosage: string;
  qtyUsed: number; // numeric amount deducted from stock
  date: string;
};

export type Expense = {
  id: string;
  type: "Feed" | "Medicine" | "Labor" | "Chicks" | "Other";
  amount: number;
  date: string;
  notes?: string;
};

export type Sale = {
  id: string;
  product: string;
  quantity: number;
  price: number;
  buyer: string;
  date: string;
};

export type AppState = {
  authToken?: string;
  user?: UserProfile;
  batches: Batch[];
  feeds: FeedItem[];
  feedUsage: FeedUsage[];
  medicines: MedicineItem[];
  medicineUsage: MedicineUsage[];
  expenses: Expense[];
  sales: Sale[];
};
