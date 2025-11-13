# Cargadoor Admin Frontend

Admin frontend application built with React, TypeScript, Vite, and shadcn/ui.

## Tech Stack

- **Vite** - Fast build tool and dev server
- **React 19** - UI library with latest features
- **TypeScript** - Type safety
- **shadcn/ui** - Beautiful, accessible UI components
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Icon library
- **ESLint** - Code linting

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Your app will be running at [http://localhost:5173](http://localhost:5173)

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Next Steps for Your Admin Panel

1. **Add Routing** - Install React Router for multi-page navigation

   ```bash
   npm install react-router-dom
   ```

2. **Choose a UI Framework**

   - Material-UI: `npm install @mui/material @emotion/react @emotion/styled`
   - Ant Design: `npm install antd`
   - Tailwind CSS: `npm install -D tailwindcss postcss autoprefixer`

3. **State Management** - Add Redux Toolkit or Zustand for app state

4. **API Integration** - Set up axios for backend communication

   ```bash
   npm install axios
   ```

5. **Build Admin Features**
   - Dashboard with metrics/charts
   - Data tables with CRUD operations
   - User authentication
   - Forms with validation

## Project Structure

```
src/
├── App.tsx          # Main component
├── main.tsx         # Entry point
├── assets/          # Images, icons, etc.
└── index.css        # Global styles
```

---

## Features

### ✅ Implemented

- **Authentication** - Login page with protected routes
- **Dashboard** - Overview with key metrics (Drivers, Active Deliveries, Revenue, Growth)
- **Responsive Layout** - Sidebar navigation with mobile drawer
- **shadcn/ui** - Beautiful, accessible UI components
- **Routing** - React Router with nested routes
- **API Service** - Axios instance with interceptors for auth
- **User Management** - Users page with table view
- **Delivery Services** - Document Delivery & Normal Delivery service management
- **TypeScript** - Full type safety

### 📁 Project Structure

```
src/
├── layouts/
│   └── MainLayout.tsx       # Main layout with sidebar & header
├── pages/
│   ├── Dashboard.tsx        # Dashboard with delivery stats
│   ├── Login.tsx            # Login page
│   ├── Users.tsx            # User management
│   ├── Services.tsx         # Delivery services (Document & Normal)
│   └── Settings.tsx         # Settings (placeholder)
├── services/
│   └── api.ts               # Axios instance & interceptors
├── App.tsx                  # Router configuration
└── main.tsx                 # Entry point
```

## Usage

### Login

1. Navigate to `/login`
2. Enter any email and password (mock authentication)
3. Click "Sign In" to access the admin panel

### Navigation

- **Dashboard** - View key delivery metrics and stats
- **Users** - Manage drivers and customers
- **Services** - Manage delivery services (Document & Normal Delivery)
- **Settings** - Application settings (coming soon)
- **Logout** - Sign out and return to login

### Delivery Services

The Services page shows two main delivery types:

1. **Document Delivery** - Fast and secure delivery of important documents, contracts, and legal papers
2. **Normal Delivery** - Standard parcel and package delivery service

Each service displays:

- Active deliveries count
- Completed deliveries total
- Average delivery time
- Quick action buttons for management

### API Configuration

Update the API URL in `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

The API service (`src/services/api.ts`) includes:

- Auto token injection for authenticated requests
- Response interceptor for 401 handling
- Configurable base URL and timeout

## Customization

### Theme

Edit theme in `src/App.tsx`:

```typescript
const theme = createTheme({
  palette: {
    primary: { main: "#1976d2" },
    secondary: { main: "#dc004e" },
  },
});
```

### Add New Pages

1. Create component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add menu item in `src/layouts/MainLayout.tsx`

### Connect to Backend

Replace mock login in `src/pages/Login.tsx`:

```typescript
const response = await api.post("/auth/login", { email, password });
localStorage.setItem("authToken", response.data.token);
```

## Development

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
