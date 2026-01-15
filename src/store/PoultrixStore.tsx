import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppState, Batch, Expense, FeedItem, FeedUsage, MedicineItem, MedicineUsage, Sale, UserProfile } from "../types";
import { uid } from "../utils/id";

const STORAGE_KEY = "POULTRIX_STATE_V2"; // bumped after removing marketplace

type Action =
  | { type: "RESTORE"; payload: AppState }
  | { type: "LOGIN"; token: string; user: UserProfile }
  | { type: "LOGOUT" }
  | { type: "UPDATE_PROFILE"; payload: Partial<UserProfile> }
  | { type: "UPSERT_BATCH"; payload: Batch }
  | { type: "DELETE_BATCH"; id: string }
  | { type: "UPSERT_FEED"; payload: FeedItem }
  | { type: "DELETE_FEED"; id: string }
  | { type: "UPSERT_FEED_USAGE"; payload: FeedUsage }
  | { type: "DELETE_FEED_USAGE"; id: string }
  | { type: "UPSERT_MEDICINE"; payload: MedicineItem }
  | { type: "DELETE_MEDICINE"; id: string }
  | { type: "UPSERT_MEDICINE_USAGE"; payload: MedicineUsage }
  | { type: "DELETE_MEDICINE_USAGE"; id: string }
  | { type: "UPSERT_EXPENSE"; payload: Expense }
  | { type: "DELETE_EXPENSE"; id: string }
  | { type: "UPSERT_SALE"; payload: Sale }
  | { type: "DELETE_SALE"; id: string };

const initialState: AppState = {
  authToken: undefined,
  user: undefined,
  batches: [],
  feeds: [],
  feedUsage: [],
  medicines: [],
  medicineUsage: [],
  expenses: [],
  sales: [],
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "RESTORE":
      return { ...state, ...action.payload };
    case "LOGIN":
      return { ...state, authToken: action.token, user: action.user };
    case "LOGOUT":
      return { ...initialState };
    case "UPDATE_PROFILE":
      return state.user ? { ...state, user: { ...state.user, ...action.payload } } : state;

    case "UPSERT_BATCH": {
      const exists = state.batches.find(b => b.id === action.payload.id);
      return { ...state, batches: exists ? state.batches.map(b => (b.id === action.payload.id ? action.payload : b)) : [action.payload, ...state.batches] };
    }
    case "DELETE_BATCH":
      return { ...state, batches: state.batches.filter(b => b.id !== action.id) };

    case "UPSERT_FEED": {
      const exists = state.feeds.find(f => f.id === action.payload.id);
      return { ...state, feeds: exists ? state.feeds.map(f => (f.id === action.payload.id ? action.payload : f)) : [action.payload, ...state.feeds] };
    }
    case "DELETE_FEED":
      return { ...state, feeds: state.feeds.filter(f => f.id !== action.id) };

    case "UPSERT_FEED_USAGE": {
      const exists = state.feedUsage.find(u => u.id === action.payload.id);
      const next = exists ? state.feedUsage.map(u => (u.id === action.payload.id ? action.payload : u)) : [action.payload, ...state.feedUsage];

      // auto reduce feed stock on NEW usage only (demo logic)
      if (!exists) {
        const feed = state.feeds.find(f => f.id === action.payload.feedId);
        if (feed) {
          const updated: FeedItem = { ...feed, qtyKg: Math.max(0, feed.qtyKg - action.payload.qtyKg) };
          return { ...state, feedUsage: next, feeds: state.feeds.map(f => (f.id === feed.id ? updated : f)) };
        }
      }
      return { ...state, feedUsage: next };
    }
    case "DELETE_FEED_USAGE":
      return { ...state, feedUsage: state.feedUsage.filter(u => u.id !== action.id) };

    case "UPSERT_MEDICINE": {
      const exists = state.medicines.find(m => m.id === action.payload.id);
      return { ...state, medicines: exists ? state.medicines.map(m => (m.id === action.payload.id ? action.payload : m)) : [action.payload, ...state.medicines] };
    }
    case "DELETE_MEDICINE":
      return { ...state, medicines: state.medicines.filter(m => m.id !== action.id) };

    case "UPSERT_MEDICINE_USAGE": {
  const exists = state.medicineUsage.find(u => u.id === action.payload.id);
  const next = exists
    ? state.medicineUsage.map(u => (u.id === action.payload.id ? action.payload : u))
    : [action.payload, ...state.medicineUsage];

  // auto reduce medicine stock on NEW usage only (simple demo logic)
  if (!exists) {
    const med = state.medicines.find(mm => mm.id === action.payload.medicineId);
    if (med) {
      const updated: MedicineItem = {
        ...med,
        stock: Math.max(0, med.stock - (Number(action.payload.qtyUsed) || 0)),
      };
      return {
        ...state,
        medicineUsage: next,
        medicines: state.medicines.map(mm => (mm.id === med.id ? updated : mm)),
      };
    }
  }
  return { ...state, medicineUsage: next };
}

    case "DELETE_MEDICINE_USAGE":
      return { ...state, medicineUsage: state.medicineUsage.filter(u => u.id !== action.id) };

    case "UPSERT_EXPENSE": {
      const exists = state.expenses.find(e => e.id === action.payload.id);
      return { ...state, expenses: exists ? state.expenses.map(e => (e.id === action.payload.id ? action.payload : e)) : [action.payload, ...state.expenses] };
    }
    case "DELETE_EXPENSE":
      return { ...state, expenses: state.expenses.filter(e => e.id !== action.id) };

    case "UPSERT_SALE": {
      const exists = state.sales.find(s => s.id === action.payload.id);
      return { ...state, sales: exists ? state.sales.map(s => (s.id === action.payload.id ? action.payload : s)) : [action.payload, ...state.sales] };
    }
    case "DELETE_SALE":
      return { ...state, sales: state.sales.filter(s => s.id !== action.id) };

    default:
      return state;
  }
}

type Ctx = { state: AppState; dispatch: React.Dispatch<Action>; seedDemoData: () => void; };

const PoultrixContext = createContext<Ctx | null>(null);

export function PoultrixProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        try { dispatch({ type: "RESTORE", payload: JSON.parse(raw) as AppState }); } catch {}
      }
    })();
  }, []);

  useEffect(() => {
    (async () => { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)); })();
  }, [state]);

  const seedDemoData = () => {
    if (!state.user) return;
    if (state.batches.length || state.feeds.length || state.medicines.length || state.expenses.length || state.sales.length) return;

    const batchId = uid();
    dispatch({
      type: "UPSERT_BATCH",
      payload: {
        id: batchId,
        name: "Broiler Batch – Jan 2026",
        breed: "Broiler",
        startDate: new Date().toISOString(),
        initialQty: 500,
        status: "Active",
        dailyWeight: [{ date: new Date().toISOString(), avgWeightKg: 0.7 }],
        dailyMortality: [{ date: new Date().toISOString(), count: 2 }],
      },
    });

    const feed1: FeedItem = { id: uid(), name: "Starter Feed", qtyKg: 120, lowStockThresholdKg: 25 };
    const feed2: FeedItem = { id: uid(), name: "Grower Feed", qtyKg: 70, lowStockThresholdKg: 20 };
    dispatch({ type: "UPSERT_FEED", payload: feed1 });
    dispatch({ type: "UPSERT_FEED", payload: feed2 });

    const med1: MedicineItem = { id: uid(), name: "Vaccine A", purpose: "Disease prevention", stock: 20, unit: "vials" };
    const med2: MedicineItem = { id: uid(), name: "Vitamin Mix", purpose: "Growth support", stock: 15, unit: "bottles" };
    dispatch({ type: "UPSERT_MEDICINE", payload: med1 });
    dispatch({ type: "UPSERT_MEDICINE", payload: med2 });

    dispatch({ type: "UPSERT_EXPENSE", payload: { id: uid(), type: "Feed", amount: 12000, date: new Date().toISOString(), notes: "Bulk starter feed" } });
    dispatch({ type: "UPSERT_EXPENSE", payload: { id: uid(), type: "Medicine", amount: 4500, date: new Date().toISOString(), notes: "Vaccine purchase" } });
    dispatch({ type: "UPSERT_SALE", payload: { id: uid(), product: "Eggs", quantity: 180, price: 12, buyer: "Local shop", date: new Date().toISOString() } });
  };

  const value = useMemo(() => ({ state, dispatch, seedDemoData }), [state]);

  return <PoultrixContext.Provider value={value}>{children}</PoultrixContext.Provider>;
}

export function usePoultrix() {
  const ctx = useContext(PoultrixContext);
  if (!ctx) throw new Error("usePoultrix must be used inside PoultrixProvider");
  return ctx;
}
