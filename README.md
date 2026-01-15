# Poultrix – Smart Poultry Farm & Marketplace (Frontend Only)

Modern React Native (Expo) frontend for the **Poultrix** mobile app, based on the provided project doc.
This project includes:
- Auth (Login/Register) with animated floating bubbles
- Dashboard + analytics cards
- Profile (view/edit/change password UI)
- Batch management (CRUD UI)
- Feed management (Inventory + Usage CRUD UI)
- Medicine management (Inventory + Usage + Search UI)
- Expense management (CRUD UI) + Revenue (sales CRUD UI)
- Local mock data store + persistence via AsyncStorage
- Modern UI using **react-native-paper** + gradients

## Run
1) Install dependencies
```bash
npm install
```

2) Start Expo
```bash
npm run start
```

Then open on Android/iOS simulator or Expo Go.

## Notes
- This is **frontend-only**: all data is stored locally (mock + persisted).
- Icons/logos are loaded from online sources (Iconify SVGs via URL).
