# 🍔 FoodDel

A polished **food-delivery app UI** built with **React Native** — inspired by Swiggy & Zomato. FoodDel ships **45+ fully designed screens** covering the complete ordering journey: onboarding, browsing, restaurant menus, cart with add-ons, checkout, live order tracking, profile, and more.

> ⚠️ This is a **front-end / UI project**. Data is mocked locally — there is no backend, authentication, or payment processing.

---

## ✨ Features

- **Complete ordering flow** — Splash → Onboarding → Login/OTP → Home → Restaurant → Cart → Checkout → Order Tracking
- **Smart cart** — single-restaurant cart (like Swiggy/Zomato), item + add-on line items, quantity merging, live totals (item total, delivery fee, taxes, grand total)
- **Swiggy-style `ADD` → `– qty +` stepper** on menu items
- **Add-on / customisation bottom sheet** for configurable dishes
- **45+ screens** — favorites, offers, coupons, wallet, addresses, payment methods, live map tracking, reviews, ratings, table booking, scheduled orders, refer & earn, chat support, settings, and more
- **Reusable design system** — central design tokens (colors, spacing, radius, layered shadows, typography) and shared UI primitives (buttons, cards, chips, inputs, headers, steppers)
- **Tactile press feedback** and soft, layered elevation throughout for a premium feel

---

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | React Native `0.74` |
| Navigation | React Navigation (native-stack + bottom-tabs) |
| State | React Context + `useReducer` (cart) |
| Styling | `StyleSheet` with centralized design tokens |
| Safe areas | `react-native-safe-area-context` |
| Screens/perf | `react-native-screens` |

---

## 📁 Project Structure

```
FoodDel/
├── App.js                  # Root: providers + navigator
├── index.js                # RN entry point
├── src/
│   ├── components/         # Shared UI primitives (ui.js, AddonSheet)
│   ├── context/            # CartContext (global cart state)
│   ├── data/               # Mock data (foodData, appData)
│   ├── navigation/         # RootNavigator (stack + tabs)
│   ├── screens/            # 45+ screens
│   └── theme.js            # Design tokens (colors, spacing, shadows, fonts)
├── android/                # Native Android project
└── ios/                    # Native iOS project
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- JDK 17
- Android Studio + an emulator or a physical device (USB debugging on)
- (iOS) Xcode + CocoaPods

### Install
```bash
npm install
# iOS only:
cd ios && pod install && cd ..
```

### Run
```bash
# Start Metro
npm start

# In a second terminal:
npm run android   # Android
npm run ios       # iOS
```

---

## 🪟 Windows build note

If a Gradle build fails with `Could not move temporary workspace` or `Failed to create MD5 hash ... does not exist`, that's **Windows Defender locking build files**, not a code issue. Fixes already applied in `android/gradle.properties`:

```properties
org.gradle.vfs.watch=false
org.gradle.configuration-cache=false
```

For a permanent fix, add a Defender exclusion (run in an **Administrator** PowerShell):

```powershell
Add-MpPreference -ExclusionPath "$PWD","$env:USERPROFILE\.gradle","$env:LOCALAPPDATA\Android\Sdk"
```

---

## 🗺 Roadmap

- [ ] Replace emoji icons with a vector icon set
- [ ] Gradient overlays on restaurant imagery
- [ ] Skeleton shimmer loaders
- [ ] Spring animations (Reanimated) on cart bar & add-to-cart
- [ ] State persistence (AsyncStorage)
- [ ] Dark mode (tokens are already centralized)

---

## 📄 License

Released for learning/demo purposes.
