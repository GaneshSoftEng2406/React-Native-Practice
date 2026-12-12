# React Interview Preparation

Point-wise interview answers and focused React examples. Browser examples use React function components and JSX; they are illustrative and assume the relevant React packages and build tooling are installed.

## Table of Contents

1. [React Fundamentals](#1-react-fundamentals)
2. [Components, State, and Hooks](#2-components-state-and-hooks)
3. [Data, Routing, and State Management](#3-data-routing-and-state-management)
4. [Rendering, Performance, and Accessibility](#4-rendering-performance-and-accessibility)
5. [Scenario and Senior Questions](#5-scenario-and-senior-questions)
6. [Practical Coding and Testing](#6-practical-coding-and-testing)

---

## 1. React Fundamentals

### Question 1: What is React, and what role does it play in UI development?

**Answer:**
1. JavaScript is a programming language; React is a library for building user interfaces.
2. React organizes UI into components and updates the host UI from component state and props.
3. React itself does not include every application concern, such as routing or server-state caching; projects add libraries as needed.
4. This guide focuses on React's web renderer, which updates the browser DOM through React DOM.
5. A React render describes what the UI should look like; React decides which host changes to commit.

### Question 2: What are React's core features and high-level architecture?

**Answer:**
1. React builds user interfaces from composable components.
2. Components describe UI declaratively from props and state.
3. React creates element descriptions, reconciles updates, and commits required changes through a renderer.
4. React DOM is the web renderer; routing, server-state caching, and application architecture are commonly provided by additional libraries or frameworks.
5. Keep render logic pure because React may repeat or restart render work.

### Question 3: What are JSX, elements, and components?

**Answer:**
1. JSX is syntax commonly transformed by build tooling into React element creation calls.
2. A React element is a description of UI; it is not itself a DOM node.
3. A component is usually a function that receives props and returns elements.
4. Component names begin with uppercase letters so JSX treats them as component references.
5. Components should be focused, predictable, and composed from smaller components.

**Example**

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}
// Output when rendered with name="Ada": <h1>Hello, Ada</h1>
```

### Question 4: What is the difference between props and state?

**Answer:**
1. Props are inputs passed by a parent; components should treat them as read-only.
2. State is data owned by a component or state system and updated through its supported API.
3. A state update schedules rendering; mutating an existing state object directly does not reliably notify React.
4. Keep state minimal and derive values when they can be calculated from existing props or state.
5. Lift state to the nearest common owner when multiple components need to coordinate.

### Question 5: What is the Virtual DOM and reconciliation?

**Answer:**
1. “Virtual DOM” commonly refers to React's in-memory element descriptions; it is not the browser DOM.
2. Reconciliation compares a new element tree with prior work to determine updates.
3. React uses element type, position, and keys to decide whether component state can be preserved or needs to reset.
4. The commit phase applies required host changes; a render does not imply every DOM node is recreated.
5. The real DOM is the browser's live document tree; React's element descriptions are data used to calculate updates to that host tree.
6. Reconciliation is not a guarantee that every React update is faster than hand-written DOM updates.

### Question 6: What are React Fiber and concurrent rendering?

**Answer:**
1. Fiber is React's internal architecture for representing and scheduling rendering work.
2. It allows React to divide, prioritize, pause, or restart some render work where supported.
3. Rendering can be restarted; render logic should therefore be pure and free of side effects.
4. Effects and DOM mutations belong in the commit phase, not during render.
5. Exact scheduling behavior depends on React version and APIs; avoid depending on undocumented internals.

### Question 7: How do function components differ from class components?

**Answer:**
1. Function components use Hooks for state, effects, context, and refs.
2. Class components use `this.state`, lifecycle methods, and class instances.
3. New React code generally favors function components and Hooks.
4. Class components remain in existing applications and are still used for Error Boundary implementations in common React APIs.
5. Lifecycle methods and Hooks are not interchangeable one-to-one; effects should represent synchronization with external systems.

### Question 8: What are the class component lifecycle phases?

**Answer:**
1. Mounting creates and inserts a component, with methods such as `constructor`, `render`, and `componentDidMount`.
2. Updating re-renders after relevant props or state changes; `componentDidUpdate` runs after the update commits.
3. Unmounting removes the component; `componentWillUnmount` is used to clean up subscriptions and resources.
4. Error handling lifecycle methods support Error Boundaries.
5. Avoid deprecated unsafe lifecycle methods; in function components, model external synchronization and cleanup with Effects rather than translating each method mechanically.

---

## 2. Components, State, and Hooks

### Question 9: What are the Rules of Hooks?

**Answer:**
1. Call Hooks at the top level of a function component or custom Hook.
2. Do not call Hooks conditionally, in loops, or in nested callbacks.
3. Call Hooks in the same order on every render.
4. Custom Hook names begin with `use` and may call other Hooks.
5. Use the Hooks lint rules to detect many ordering and dependency mistakes.

### Question 10: How does `useState` work?

**Answer:**
1. `useState(initialValue)` returns the current state and a setter.
2. The setter schedules a future render; reading the state variable immediately after calling it still sees the current render's value.
3. Use a functional update when the next state depends on the previous state.
4. Treat object and array state immutably; create a new object/array when updating.
5. Expensive initial state can be computed with a lazy initializer function.

**Example**

```jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((current) => current + 1)}>
      Count: {count}
    </button>
  );
}
// Output: button initially shows "Count: 0"; one click shows "Count: 1".
```

### Question 11: What happens when class-component `setState` is called?

**Answer:**
1. `setState` queues a state update and schedules React to render; updates may be batched, so code should not assume the state changed immediately.
2. For class components, an object passed to `setState` shallowly merges into the current state; `useState` setters replace that Hook's state value.
3. Use the functional updater form when the next value depends on previous state, because several queued updates may be processed together.
4. Read the updated result in a later render/lifecycle or use the class callback when appropriate, rather than reading `this.state` immediately after calling `setState`.
5. Follow the [React `Component.setState` reference](https://react.dev/reference/react/Component#setstate) for current batching and updater behavior.

### Question 12: What is `useEffect`, and how should its dependencies be chosen?

**Answer:**
1. `useEffect` synchronizes a component with an external system after commit, such as a subscription, timer, or network connection.
2. The dependency list must include reactive values used by the effect; it is not a manual scheduling hint.
3. Cleanup runs before a changed effect is set up again and when the component unmounts.
4. Do not use an effect for values that can be derived during render or for every event-handler action.
5. Handle asynchronous failures and stale responses explicitly; cleanup can abort or ignore work.
6. Development Strict Mode may perform extra setup/cleanup checks; effects should tolerate correct repeated setup and cleanup.

**Example**

```jsx
import { useEffect, useState } from "react";

function PageTitle({ title }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return <h1>{title}</h1>;
}
// Output for title="Reports": heading and browser tab title show "Reports".
```

This example uses the browser `document` API and requires a web runtime.

### Question 13: How does `useLayoutEffect` differ from `useEffect`?

**Answer:**
1. Both Hooks synchronize with external systems and require correct dependency and cleanup logic.
2. `useLayoutEffect` runs synchronously after React commits changes and before the browser paints; `useEffect` generally lets the browser paint first.
3. Use `useLayoutEffect` only when work such as measuring layout must happen before paint to avoid visible flicker. Prefer `useEffect` for ordinary subscriptions, requests, and non-visual synchronization.
4. `useLayoutEffect` can block painting and hurt performance. Its browser timing description does not imply a DOM exists in React Native; verify platform-specific behavior before relying on it there.
5. In development Strict Mode, setup/cleanup may run an extra cycle, so effects must clean up correctly.
6. See the [React `useLayoutEffect` reference](https://react.dev/reference/react/useLayoutEffect) for its API and caveats.

### Question 14: When should `useRef` be used?

**Answer:**
1. A ref stores a mutable value that does not cause a render when changed.
2. Refs can refer to DOM nodes or hold timer IDs and imperative handles.
3. Do not use refs as a substitute for state when a change must update visible UI.
4. Avoid reading or writing refs during render unless following a documented React pattern.

### Question 15: What are `useMemo` and `useCallback`?

**Answer:**
1. `useMemo` caches a computed value between renders when dependencies are unchanged.
2. `useCallback` caches a function identity; conceptually it is useful when stable identity matters.
3. These Hooks are performance optimizations, not correctness mechanisms.
4. Incorrect dependency lists create stale values or callbacks.
5. Measure performance first; memoization has complexity and comparison costs.
6. React Compiler may automate some memoization when configured; follow the project's toolchain rather than adding memoization mechanically.

### Question 16: What do `useContext` and `useReducer` do?

**Answer:**
1. `useContext` reads the nearest provider's value and subscribes the component to context changes.
2. Context is useful for cross-cutting values such as theme or locale.
3. A context value that changes frequently can rerender many consumers; split contexts or use a state library when appropriate.
4. `useReducer` manages state through a reducer function that maps current state and an action to next state.
5. Reducers should be pure; reducer state should be treated immutably.

**Example**

```jsx
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}
console.log(reducer({ count: 0 }, { type: "increment" }));
// Output: { count: 1 }
```

### Question 17: How do you provide and consume a Context value?

**Answer:**
1. Create a context with `createContext` and provide its value to a subtree.
2. Read the nearest provider value with `useContext`.
3. Keep the provider value stable when possible; a changed value can rerender consumers.
4. Define a useful fallback or throw a clear error if a required provider is missing.

**Example**

```jsx
import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function ThemeLabel() {
  const theme = useContext(ThemeContext);
  return <p>Theme: {theme}</p>;
}

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <ThemeLabel />
    </ThemeContext.Provider>
  );
}
// Output: <p>Theme: dark</p>
```

### Question 18: What is a custom Hook?

**Answer:**
1. A custom Hook extracts reusable stateful logic from components.
2. It shares behavior, not one shared state instance; each caller has its own Hook state unless backed by shared state.
3. It follows the Rules of Hooks and should expose a small, clear API.
4. It should clean up subscriptions and timers it creates.

### Question 19: What is a higher-order component (HOC), and when is it useful?

**Answer:**
1. A HOC is a function that accepts a component and returns an enhanced component, commonly for cross-cutting behavior such as access control, instrumentation, or legacy integrations.
2. It composes behavior around a component; it does not mutate the wrapped component.
3. Preserve the wrapped component's props and useful static metadata, provide a descriptive `displayName`, and forward refs when the API requires them.
4. Prefer Hooks and composition for new code when they make dependencies and data flow clearer; avoid stacking many opaque HOCs.

### Question 20: What is the render-prop pattern?

**Answer:**
1. A render prop is a function prop (often named `render` or supplied as a function child) that lets a parent choose what UI to render from data provided by a component.
2. It can share behavior while keeping rendering customizable, but deeply nested render callbacks can reduce readability.
3. Custom Hooks or ordinary component composition may be simpler for new code; use render props when the explicit rendering callback is valuable.

### Question 21: How do controlled and uncontrolled inputs differ?

**Answer:**
1. A controlled input gets its current value from React state and reports changes through an event handler.
2. An uncontrolled input stores its value in the host element and can be read through a ref or form submission.
3. Controlled inputs offer direct validation and synchronization; uncontrolled inputs can reduce state wiring for simple forms.
4. Provide labels, validation feedback, and accessible error descriptions.
5. Avoid switching an input between controlled and uncontrolled modes during its lifetime.

### Question 22: How should a React form validate and submit user input?

**Answer:**
1. Keep input values in controlled state when the UI needs immediate validation or synchronization.
2. Validate required fields and formats on the client for usability; the server remains authoritative.
3. Show field-level messages and associate them with the relevant input accessibly.
4. Track submission state, prevent duplicate submissions, and handle server errors.
5. Do not silently discard values or errors when the form rerenders.

**Example**

```jsx
import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();
    const value = name.trim();
    setMessage(value ? `Hello, ${value}` : "Name is required");
  }

  return (
    <form onSubmit={submit}>
      <label>
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <button type="submit">Submit</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
// Output after submitting an empty field: "Name is required".
```

---

## 3. Data, Routing, and State Management

### Question 23: How should lists, keys, and conditional rendering be implemented?

**Answer:**
1. Use conditional expressions or early returns for loading, error, empty, and success states.
2. Render arrays with `map` and provide stable keys that identify the underlying item.
3. Avoid array indexes as keys when items can be reordered, inserted, or removed.
4. Do not generate a new random key on every render; that forces remounting and loses local state.
5. Include accessible labels and semantics for interactive elements.

### Question 24: What is prop drilling, and when is Context appropriate?

**Answer:**
1. Prop drilling passes values through intermediate components that do not use them.
2. Composition can sometimes avoid prop drilling by passing children or render props.
3. Context provides a value to descendants without manually passing it at each level.
4. Context does not automatically provide reducers, middleware, caching, or selective subscriptions.
5. Use Context for stable cross-cutting values; consider a dedicated state solution for complex shared state.

### Question 25: Redux vs Context API: which should be used?

**Answer:**
1. Context is a React mechanism for distributing values through a subtree.
2. Redux is a state container with explicit actions, reducers, middleware, and developer tooling.
3. Context often fits theme, locale, and small app-wide dependencies.
4. Redux can help when many features share frequently updated client state, auditability, or consistent workflows.
5. Choose based on update patterns and team needs; neither is automatically required for every app.

### Question 26: What are Redux Toolkit and RTK Query?

**Answer:**
1. Redux Toolkit (RTK) is the recommended way to write Redux; it provides `configureStore`, `createSlice`, and other utilities.
2. `createSlice` uses Immer so draft-style mutation syntax produces immutable updates.
3. RTK Query manages remote data fetching, request status, cache subscriptions, and cache invalidation.
4. Use regular Redux state for client state and RTK Query for server state where it fits.
5. Keep persisted data minimal, version it, and do not persist secrets in ordinary app state.

**Example: Redux Toolkit slice and store**

```js
import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1;
    },
  },
});

export const { increment } = counterSlice.actions;
export const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});
store.dispatch(increment());
console.log(store.getState().counter.value); // Output: 1
```

### Question 27: How does RTK Query caching and invalidation work?

**Answer:**
1. Endpoint arguments contribute to a cache key; matching subscribers can share cached results.
2. Queries retrieve data and are typically cacheable; mutations change server state.
3. Tags describe relationships between query results and mutations.
4. A mutation can invalidate tags, prompting matching active queries to refetch according to endpoint configuration.
5. Optimistic updates should have rollback or reconciliation behavior for failures and overlapping writes.
6. Retries should be bounded and should not blindly repeat non-idempotent operations.

**Example**

```jsx
import { configureStore } from "@reduxjs/toolkit";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Provider } from "react-redux";

export const postsApi = createApi({
  reducerPath: "postsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/" }),
  tagTypes: ["Post"],
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => "posts",
      providesTags: (posts) =>
        posts
          ? [...posts.map(({ id }) => ({ type: "Post", id })), { type: "Post", id: "LIST" }]
          : [{ type: "Post", id: "LIST" }],
    }),
    addPost: builder.mutation({
      query: (post) => ({ url: "posts", method: "POST", body: post }),
      invalidatesTags: [{ type: "Post", id: "LIST" }],
    }),
  }),
});

export const { useGetPostsQuery, useAddPostMutation } = postsApi;
export const store = configureStore({
  reducer: { [postsApi.reducerPath]: postsApi.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postsApi.middleware),
});

function PostsList() {
  const { data: posts = [], isLoading, isError } = useGetPostsQuery();
  if (isLoading) return <p>Loading posts...</p>;
  if (isError) return <p role="alert">Could not load posts.</p>;
  return <ul>{posts.map((post) => <li key={post.id}>{post.title}</li>)}</ul>;
}

function App() {
  return <Provider store={store}><PostsList /></Provider>;
}
// Output for [{ id: 1, title: "Hello" }]: <ul><li>Hello</li></ul>.
// Adding a post invalidates the Post list; active subscribers refetch it.
```

### Question 28: How should API calls and errors be handled?

**Answer:**
1. Model loading, success, empty, and error states explicitly.
2. With `fetch`, check `response.ok`; HTTP error responses do not normally reject the promise.
3. Validate response data at the application boundary; a successful HTTP status does not guarantee a valid payload.
4. Cancel obsolete requests when possible and avoid allowing stale results to overwrite newer state.
5. Keep API concerns in a service or query layer rather than duplicating request logic across view components.
6. Never expose private server secrets in a browser bundle.

**Example**

```js
async function getPosts(signal) {
  const response = await fetch("/api/posts", { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

getPosts()
  .then((posts) => console.log(posts))
  .catch((error) => console.error("Could not load posts:", error.message));
// Output on a successful response: logs the parsed posts array.
// Output on failure: logs "Could not load posts:" and the error message.
```

### Question 29: What is React Router, and how does routing work?

**Answer:**
1. React Router is a common web routing library; it is separate from React itself.
2. Routes map URLs to UI and can include parameters, nested layouts, and navigation.
3. Validate route parameters and handle unknown routes.
4. Protect sensitive operations on the server; client-side route guards only control the UI.

**Example (React Router v6+)**

```jsx
import { BrowserRouter, Link, Route, Routes, useParams } from "react-router-dom";

function UserPage() {
  const { userId } = useParams();
  return <h1>User {userId}</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Link to="/users/42">Open user</Link>
      <Routes>
        <Route path="/users/:userId" element={<UserPage />} />
      </Routes>
    </BrowserRouter>
  );
}
// Output at /users/42: a link labeled "Open user" and heading "User 42".
```

### Question 30: What are Error Boundaries?

**Answer:**
1. Error Boundaries catch rendering errors in descendant component trees and show fallback UI.
2. Common Error Boundary APIs are implemented with class components.
3. They do not catch every event-handler error, server-rendering error, or arbitrary asynchronous error.
4. Log diagnostic context safely and provide a recovery path when possible.
5. A route or feature boundary can limit the impact of a rendering failure.

**Example**

```jsx
import React from "react";

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Child rendering failed:", error, info.componentStack);
  }

  render() {
    return this.state.hasError
      ? <p role="alert">This section could not be displayed.</p>
      : this.props.children;
  }
}
// Output when a descendant throws while rendering: the alert fallback is shown.
```

Error Boundaries do not catch event-handler errors or arbitrary asynchronous errors.

---

## 4. Rendering, Performance, and Accessibility

### Question 31: What causes React components to render?

**Answer:**
1. A component may render when its state changes, its parent renders, or a subscribed context/store value changes.
2. A render computes a new element description; it does not necessarily mean a DOM mutation occurs.
3. Keep render logic pure and avoid side effects during rendering.
4. Derived data can often be calculated during render instead of stored redundantly in state.
5. Use React DevTools Profiler to investigate actual render costs.

### Question 32: How do `React.memo`, shallow comparison, and referential equality work?

**Answer:**
1. `React.memo` can skip rendering a function component when props compare equal.
2. The default comparison is shallow: primitive values compare by value and object/function props compare by reference.
3. Recreating an object or callback during each parent render may defeat memoization.
4. A custom comparison must be correct; ignoring a meaningful prop can produce stale UI.
5. Memoization is not guaranteed to improve performance and should follow measurement.
6. Class components can extend `PureComponent` for a similar shallow comparison of props and state; immutable updates are needed for that comparison to detect changes.

**Example**

```jsx
import { memo } from "react";

const UserCard = memo(function UserCard({ name }) {
  return <p>User: {name}</p>;
});
// Output with name="Ada": <p>User: Ada</p>.
```

### Question 33: How do code splitting, lazy loading, and Suspense work?

**Answer:**
1. Code splitting separates code into chunks that can be loaded on demand.
2. `React.lazy` can load a component dynamically in supported React setups.
3. `Suspense` displays fallback UI while a supported child suspends.
4. Error handling is also needed for a failed dynamic import.
5. Support varies by React version and framework/server-rendering integration; verify the configured stack.

**Example**

```jsx
import { lazy, Suspense } from "react";

const Reports = lazy(() => import("./Reports"));
// Assumes ./Reports has a default component export.

function ReportsRoute() {
  return (
    <Suspense fallback={<p>Loading reports...</p>}>
      <Reports />
    </Suspense>
  );
}
// Output while the module loads: "Loading reports..."; then the Reports component.
```

### Question 34: What are practical React performance best practices?

**Answer:**
1. Profile before optimizing and focus on user-visible bottlenecks.
2. Keep state close to where it is used and avoid broad, unnecessary subscriptions.
3. Use stable keys and virtualize large lists with an appropriate library.
4. Avoid expensive synchronous calculations on interaction paths.
5. Use memoization only when it reduces measured work and dependencies remain correct.
6. Optimize network payloads and image sizes as well as rendering.

### Question 35: How do you improve accessibility?

**Answer:**
1. Use semantic HTML elements and native controls where possible.
2. Associate form fields with labels and expose validation errors.
3. Ensure keyboard operation, visible focus, sufficient contrast, and meaningful heading order.
4. Provide accessible names for icon-only buttons.
5. Test with keyboard navigation and assistive technologies, not just visual inspection.

### Question 36: What are React best practices for maintainable applications?

**Answer:**
1. Keep components focused and compose them instead of building deeply coupled components.
2. Keep state minimal, colocate it where it is used, and update it immutably.
3. Use stable list keys and correct Hook dependencies.
4. Separate rendering from side effects and handle loading, error, and empty states.
5. Prefer accessible semantic HTML and test user-visible behavior.
6. Add abstraction only when it clarifies repeated behavior or a meaningful domain boundary.

---

## 5. Scenario and Senior Questions

### Question 37: A search result from an older request overwrites a newer result. What do you do?

**Answer:**
1. Identify overlapping requests and reproduce with delayed responses.
2. Abort obsolete requests if the transport supports it, or attach a request ID and ignore stale results.
3. Ensure cleanup on unmount and handle aborts separately from genuine errors.
4. Test that the latest query always controls the visible result.

### Question 38: A large screen rerenders slowly. How do you investigate?

**Answer:**
1. Profile the interaction with React DevTools and browser performance tools.
2. Identify expensive components, large lists, broad context updates, and synchronous calculations.
3. Virtualize lists and narrow state subscriptions where appropriate.
4. Add memoization only after identifying avoidable repeated work.
5. Re-measure to confirm improvement and check that behavior remains correct.

### Question 39: How do you decide between local state, Context, Redux, and server-state caching?

**Answer:**
1. Keep short-lived component UI state local.
2. Use Context for suitable cross-cutting values with manageable update patterns.
3. Use a shared client-state library when coordination, workflows, middleware, or tooling justify it.
4. Use a server-state cache when remote data needs caching, refetching, invalidation, and request lifecycle management.
5. Avoid storing the same source of truth independently in multiple systems.

### Question 40: How do you make a senior-level design decision?

**Answer:**
1. Clarify requirements, constraints, risk, and measurable success criteria.
2. Compare viable options for reliability, accessibility, security, performance, and maintenance.
3. State assumptions and trade-offs; choose the smallest design that meets the need.
4. Define tests, observability, rollout, and rollback.
5. Revisit the decision using production evidence rather than defending an outdated assumption.

### Question 41: What are common React mistakes?

**Answer:**
1. Mutating state or props directly.
2. Omitting effect dependencies or using effects for derived state.
3. Using unstable list keys.
4. Treating memoization as a correctness guarantee.
5. Ignoring loading, error, empty, and accessibility states.
6. Hiding asynchronous errors or placing side effects inside render.

---

## 6. Practical Coding and Testing

### Question 42: How do you implement a debounced search component?

**Answer:**
1. Keep the input controlled.
2. Schedule the search after a quiet period and clear the timer when the query changes.
3. Handle rejected requests and stale responses in production.
4. Include all reactive dependencies and keep the search function stable when practical.

```jsx
import { useEffect, useState } from "react";

function Search({ searchItems }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      if (!query.trim()) {
        if (active) setResults([]);
        return;
      }
      try {
        const nextResults = await searchItems(query);
        if (active) {
          setResults(nextResults);
          setError(null);
        }
      } catch (caught) {
        if (active) setError(caught instanceof Error ? caught.message : "Search failed");
      }
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, searchItems]);

  return (
    <section>
      <label>
        Search
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setError(null);
          }}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <ul>{results.map((item) => <li key={item.id}>{item.label}</li>)}</ul>
    </section>
  );
}
// Output: a search field; after a quiet 300 ms, matching results or an error message.
```

### Question 43: How do you implement a todo list?

**Answer:**
1. Give each todo a stable ID.
2. Update arrays immutably using functional state updates.
3. Use stable keys; show empty and validation states.
4. Persist through an appropriate data layer if todos must survive reloads.

```jsx
import { useState } from "react";

function Todos() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  function addTodo() {
    const title = text.trim();
    if (!title) return;
    setTodos((current) => [...current, {
      id: `${Date.now()}-${Math.random()}`,
      title,
      done: false,
    }]);
    setText("");
  }

  return (
    <section>
      <label>
        New todo
        <input value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <button onClick={addTodo}>Add</button>
      <ul>{todos.map((todo) => <li key={todo.id}>{todo.title}</li>)}</ul>
    </section>
  );
}
// Output: "Add" and an empty list initially; submitting a title adds it to the list.
```

For persisted or multi-user data, generate IDs in the data layer and handle save failures.

### Question 44: How do you test React components with Jest and React Testing Library?

**Answer:**
1. Test user-observable behavior rather than internal implementation details.
2. Query by accessible roles, labels, and text.
3. Cover success, loading, empty, error, and interaction paths.
4. Mock network boundaries rather than mocking every internal helper.
5. Keep tests deterministic and clean up timers, subscriptions, and mocks.

```jsx
import { fireEvent, render, screen } from "@testing-library/react";
import Counter from "./Counter";

test("increments the displayed value", () => {
  render(<Counter />);
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByRole("button").textContent).toBe("Count: 1");
});
// Output: test passes when clicking the button changes its text to "Count: 1".
```

**Note:** The exact test setup and matchers depend on the project's Jest and Testing Library versions.

---
