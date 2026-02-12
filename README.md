# Quick Order — Buymed Vietnam

A React Native CLI application for pharmacy staff to search products and quickly add them to a cart. Built with **TypeScript**, **Feature-based Architecture**, and **Performance-first** design principles.

---

## 📱 Screenshots

The application is optimized for both iOS and Android, handling platform-specific behaviors like keyboard avoidance and safe areas.

### 🍎 iOS

|                            Product List                            |                            Search & Filter                             |                                Cart                                |
| :----------------------------------------------------------------: | :--------------------------------------------------------------------: | :----------------------------------------------------------------: |
| <img src="./screenshots/ios-home.png" alt="iOS Home" width="240"/> | <img src="./screenshots/ios-search.png" alt="iOS Search" width="240"/> | <img src="./screenshots/ios-cart.png" alt="iOS Cart" width="240"/> |

### 🤖 Android

|                                Product List                                |                                Search & Filter                                 |                                    Cart                                    |
| :------------------------------------------------------------------------: | :----------------------------------------------------------------------------: | :------------------------------------------------------------------------: |
| <img src="./screenshots/android-home.jpg" alt="Android Home" width="240"/> | <img src="./screenshots/android-search.jpg" alt="Android Search" width="240"/> | <img src="./screenshots/android-cart.jpg" alt="Android Cart" width="240"/> |

---

## 📁 Project Structure

```
src/
├── components/                    # Shared, reusable UI components
│   ├── CategoryFilter.tsx         # Horizontal scrollable category chips
│   ├── QuantityStepper.tsx        # +/- quantity control (memoized)
│   └── SearchBar.tsx              # Search input with i18n placeholder
│
├── features/
│   ├── cart/                      # 🛒 Cart Feature Module
│   │   ├── constants.ts           # Business rule constants (MAX_QTY, etc.)
│   │   ├── types.ts               # CartItem, CartState, CartContextValue
│   │   ├── context/
│   │   │   ├── CartContext.ts     # React Context definition
│   │   │   └── CartProvider.tsx   # Provider with memoized value
│   │   ├── hooks/
│   │   │   └── useCart.ts         # Consumer hook with error boundary
│   │   ├── logic/
│   │   │   └── cartOperations.ts  # ✅ Pure functions (testable, no React)
│   │   ├── storage/
│   │   │   └── cartStorage.ts     # MMKV persistence layer
│   │   └── index.ts               # Barrel export
│   │
│   └── product/                   # 📦 Product Feature Module
│       ├── constants.ts           # ALL_CATEGORY, DEBOUNCE_DELAY
│       ├── types.ts               # Product type
│       ├── components/
│       │   └── ProductItem.tsx    # Memoized product card
│       ├── data/
│       │   └── mockProducts.ts    # Mock pharmacy product data
│       ├── hooks/
│       │   └── useProductSearch.ts # Debounced search + category filter
│       ├── screens/
│       │   └── ProductListScreen.tsx # Main screen (composition layer)
│       └── index.ts               # Barrel export
│
├── hooks/
│   └── useDebounce.ts             # Generic debounce hook (300ms default)
│   └── useKeyboard.ts             # Keyboard visibility hook
│
├── i18n/                          # 🌐 Internationalization (i18next)
│   ├── index.ts                   # i18next.init() config
│   └── locales/
│       ├── vi.json                # 🇻🇳 Tiếng Việt
│       └── en.json                # 🇬🇧 English
│
├── theme/                         # 🎨 Design tokens
│   ├── colors.ts                  # Color palette
│   └── index.ts                   # Barrel export
│
├── utils/
│   └── formatCurrency.ts          # VND currency formatter
│
__tests__/
└── cartOperations.test.ts         # Unit tests for cart pure logic
```

---

## 🏗️ Architectural Decisions

### 1. Feature-based Folder Structure

**Why:** Instead of grouping files by type (`/components`, `/hooks`, `/screens`), we group by **feature** (`/cart`, `/product`). Each feature is **self-contained** with its own:

- `constants.ts` — Feature-specific magic numbers
- `types.ts` — Feature-specific TypeScript types
- `hooks/` — Feature-specific hooks
- `components/` / `screens/` — Feature UI

**Benefits:**

- **Scalability** — Adding a new feature (e.g., `orders`, `suppliers`) = adding a new folder
- **Reduced cognitive load** — Working on "cart" means looking inside `src/features/cart/` only
- **No shared `constants/` or `types/` folders** — Each feature owns its data

Shared code that is used across multiple features lives in `src/components/`, `src/hooks/`, `src/utils/`, and `src/theme/`.

### 2. Consistent `@/` Alias Imports

**All imports use the `@/` alias** (mapped to `src/`) — no relative paths (`../`). This matches IDE auto-import behavior and provides:

- **Consistency** — Every import looks the same regardless of file depth
- **Refactoring safety** — Moving a file doesn't break imports in the same feature
- **IDE-friendly** — VS Code auto-import resolves to `@/` by default

```typescript
// ✅ Always use alias
import { CART_CONSTANTS } from '@/features/cart/constants';
import type { Product } from '@/features/product/types';
import { Colors } from '@/theme/colors';

// ❌ Never use relative
import { CART_CONSTANTS } from '../constants';
```

### 3. `Record<string, CartItem>` (Object Map) over `Array<CartItem>`

**Why:** The cart requires frequent lookups by product ID. Using a `Record` gives O(1) access:

| Operation       | Array `O(n)`                   | Record `O(1)`     |
| --------------- | ------------------------------ | ----------------- |
| Find item by ID | `items.find(i => i.id === id)` | `items[id]`       |
| Check existence | `items.some(i => i.id === id)` | `id in items`     |
| Update quantity | Find + splice/map              | Direct assignment |
| Remove item     | Find index + splice            | Destructure       |

### 4. Pure Logic Separation (`cartOperations.ts`)

**Why:** Cart business logic is extracted into **pure functions** that:

- Take input → return output (no side effects)
- Have zero React dependency
- Are **trivially unit-testable** with plain Jest
- Can be reused across platforms

### 5. i18next with JSON Translation Files

**Why:** Standard i18next setup with `.json` locale files:

- **Industry standard** — JSON is the default format for i18next
- **Tool-friendly** — Translation management tools (Crowdin, Lokalise) expect JSON
- **No Provider needed** — `i18next.init()` is a side-effect import, no React Context wrapper
- **Runtime language switching** — `i18next.changeLanguage('en')` works globally

```typescript
// Usage in any component
import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
<Text>{t('product.addToCart')}</Text>;
```

### 6. Context API + Custom Hooks over Redux

**Why:** For a single-feature cart with simple state transitions:

- **Redux is overkill** — No middleware, devtools, or normalized store needed
- **Context + useMemo** prevents unnecessary re-renders
- **Smaller bundle** — No additional dependency

### 7. `react-native-mmkv` over AsyncStorage

**Why:** MMKV provides **synchronous** read/write — cart state is available instantly on launch and is significantly faster than AsyncStorage.

---

## ⚖️ Trade-offs

| Decision                | Benefit                          | Trade-off                                |
| ----------------------- | -------------------------------- | ---------------------------------------- |
| Feature-based structure | Scalability, modularity          | More files/folders for a small app       |
| `@/` alias everywhere   | Consistency, IDE-friendly        | Longer import paths for same-folder refs |
| Record over Array       | O(1) access, cleaner code        | Slightly more complex serialization      |
| Pure logic separation   | Easy testing, reusability        | Extra abstraction layer                  |
| i18next + JSON          | Standard tooling, runtime switch | Extra setup for a single-language MVP    |
| Context API over Redux  | Simplicity, smaller bundle       | Manual memoization needed                |
| MMKV                    | Sync reads, speed                | Native module (needs rebuild)            |

---

## 🔮 Future Improvements

If given more time, these are what I would prioritize:

### State Management

- **Redux Toolkit (RTK)** — As features grow beyond cart (orders, user profile, notifications), Context API will cause unnecessary re-renders across unrelated consumers. RTK with `createSlice` provides predictable state, devtools, and middleware support while eliminating the boilerplate of classic Redux.
- **Optimistic updates** — When integrating with a real API, update UI immediately and reconcile on server response.

### API Integration

- **RTK Query** — Replace mock data with real API calls using `createApi`. Since RTK is already adopted for state management, RTK Query provides automatic caching, background refetching, pagination, and error/retry handling without adding a separate dependency.
- **Error boundaries** — Add `ErrorBoundary` components per feature to gracefully handle API failures.

### Performance

- **Skeleton loading** — Show placeholder UI while data loads instead of a blank screen.
- **Image optimization** — Product images with `react-native-fast-image` for caching and progressive loading.
- **List virtualization tuning** — Fine-tune `estimatedItemSize`, `drawDistance`, and `overrideItemLayout` in FlashList for large catalogs (1000+ SKUs).

### UX / Features

- **Cart screen** — Dedicated cart view with swipe-to-delete, quantity editing, and order summary.
- **Barcode scanner** — Quick product lookup via camera scan — common workflow for pharmacy staff.

---

## 🧪 Testing Strategy

During this assignment, I focused on testing the core business logic in `src/features/cart/logic/cartOperations.ts`.

- ✅ **Fast execution** — Pure functions, no React rendering needed
- ✅ **Reliable** — No component lifecycle or complex state to mock
- ✅ **Focused** — Verifies total price and quantity calculations

```bash
# Run tests
npm test

# Run with coverage (optional config)
npx jest --coverage
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# iOS (first time)
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run tests
npm test
```

---

## 🔧 Tech Stack

| Technology                     | Purpose                      |
| ------------------------------ | ---------------------------- |
| React Native CLI 0.83          | Core framework (no Expo)     |
| TypeScript 5.8                 | Type safety                  |
| i18next + react-i18next        | Internationalization (vi/en) |
| react-native-mmkv              | Synchronous cart persistence |
| react-native-safe-area-context | Safe area handling           |
| Jest 29                        | Unit testing                 |

---

## 📝 License

Technical assessment for Buymed Vietnam — Middle Mobile Software Engineer position.
