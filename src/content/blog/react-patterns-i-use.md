---
title: 5 React Patterns I Use in Every Project
slug: react-patterns-i-use
date: 2025-01-10
excerpt: Practical React patterns that have saved me time and made my code more maintainable across multiple production projects.
category: Frontend
readTime: 6 min
---

# 5 React Patterns I Use in Every Project

After building several production React applications, I've settled on a set of patterns that I reach for every time. Here they are.

## 1. Custom Hooks for Data Fetching

Instead of repeating `useState` + `useEffect` everywhere:

```tsx
function useApi<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}
```

## 2. Compound Components

For complex UI elements like tabs, accordions, or dropdowns — let the parent manage state while children render:

```tsx
<Tabs defaultValue="overview">
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="details">Details</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">...</Tabs.Content>
  <Tabs.Content value="details">...</Tabs.Content>
</Tabs>
```

## 3. Early Returns for Loading/Error States

Always handle loading and error states before the main render:

```tsx
if (loading) return <Skeleton />;
if (error) return <ErrorMessage error={error} />;
if (!data) return null;

return <MainContent data={data} />;
```

## 4. Context + Reducer for Complex State

When state has multiple related values, `useReducer` with Context beats `useState`:

```tsx
const AuthContext = createContext(null);

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN': return { ...state, user: action.payload, isAuth: true };
    case 'LOGOUT': return { ...state, user: null, isAuth: false };
    default: return state;
  }
}
```

## 5. Layout Components

Wrap page structure in reusable layouts:

```tsx
const MainLayout = ({ children }) => (
  <>
    <Navigation />
    <main>{children}</main>
    <Footer />
  </>
);
```

---

These patterns have consistently made my projects more maintainable and my code easier to reason about. Try them on your next project!
