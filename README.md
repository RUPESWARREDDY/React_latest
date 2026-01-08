# React Complete Guide

## 1. What is React?

React is a JavaScript library for building user interfaces with a component-based architecture. It efficiently updates the UI using the Virtual DOM.

- **Created by:** Facebook (Meta)
- **Architecture:** Component-based
- **Performance:** Uses Virtual DOM for optimized rendering

## 2. Why Use React?

- ⚡ Fast rendering with Virtual DOM
- 🔄 Reusable components
- 📦 Large ecosystem
- 🛠️ Great developer tools
- 🌍 Large community support

## 3. How React Works

### Virtual DOM
- Lightweight representation of actual DOM
- React compares changes (diffing)
- Updates only changed nodes

**Flow:** State Change → Virtual DOM → Diffing Algorithm → Update Real DOM

## What is Reconciliation in React?
Reconciliation is the process by which React updates the DOM efficiently by comparing the new Virtual DOM with the previous Virtual DOM and applying the minimum required changes to the real DOM.
## 4. React Setup

### Using Vite (Recommended)
```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

### Using Create React App
```bash
npx create-react-app my-app
cd my-app
npm start
```

## 5. JSX (JavaScript XML)

JSX is a syntax extension allowing HTML-like code in JavaScript.

### Rules
- Single parent element wrapper
- Use `className` instead of `class`
- JavaScript expressions in `{}`
- Self-closing tags: `<br />`

### Example
```jsx
const name = "Alice";
const element = <h1>Hello {name}!</h1>;

const isActive = true;
const status = <p className={isActive ? "active" : "inactive"}>Status</p>;
```

## 6. Components

### Functional Components
```jsx
function Greeting() {
  return <h1>Welcome to React</h1>;
}
```

### Arrow Function Components
```jsx
const Greeting = () => <h1>Welcome to React</h1>;
```

### Default Export
```jsx
export default Greeting;
```

## 7. Props (Component Data)

Props are read-only data passed from parent to child components.

### Basic Props
```jsx
// Child Component
function Card({ title, description }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

// Parent Component
function App() {
  return <Card title="React" description="A JavaScript library" />;
}
```

### Props with Default Values
```jsx
function Button({ text = "Click Me", color = "blue" }) {
  return <button style={{ color }}>{text}</button>;
}
```

### Children Props
```jsx
function Container({ children }) {
  return <div className="container">{children}</div>;
}

// Usage
<Container>
  <p>Content here</p>
</Container>
```

## 8. State Management

### useState Hook
State stores mutable component data.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}
```

### Multiple State Variables
```jsx
function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
    </div>
  );
}
```

## 9. Event Handling

### Event Basics
- Use **camelCase** (`onClick`, `onChange`, `onSubmit`)
- Pass function reference, not function call
- Access event object as parameter

```jsx
function Button() {
  const handleClick = (e) => {
    console.log("Button clicked", e);
  };

  return <button onClick={handleClick}>Click Me</button>;
}
```

### Form Events
```jsx
function Form() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return <form onSubmit={handleSubmit}><button type="submit">Submit</button></form>;
}
```

## 10. Conditional Rendering

### Logical AND (&&)
```jsx
{isLoggedIn && <Dashboard />}
```

### Ternary Operator
```jsx
{isLoggedIn ? <Dashboard /> : <Login />}
```

### if-else in Functions
```jsx
function Component({ status }) {
  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p>Error occurred</p>;
  return <p>Success!</p>;
}
```

## 11. Lists & Keys

Rendering arrays of elements with unique keys.

```jsx
function UserList() {
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
  ];

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

⚠️ **Never use array index as key** – use unique identifiers instead.

## 12. Forms & Controlled Components

Control form inputs with state.

```jsx
function LoginForm() {
  const [formData, setFormData] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" value={formData.username} onChange={handleChange} placeholder="Username" />
      <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}
```

## 13. useEffect Hook

Handles side effects like data fetching, subscriptions, and timers.

### Dependency Array Cases

| Dependency | Behavior |
|-----------|----------|
| `[]` | Runs once after mount |
| `[state]` | Runs when state changes |
| None | Runs after every render |

```jsx
import { useEffect, useState } from "react";

function Component() {
  const [data, setData] = useState(null);

  // Runs once on mount
  useEffect(() => {
    console.log("Component mounted");
    return () => console.log("Component unmounted"); // Cleanup
  }, []);

  // Runs when 'data' changes
  useEffect(() => {
    console.log("Data updated:", data);
  }, [data]);

  return <div>{data}</div>;
}
```

## 14. Fetching Data

```jsx
function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```

## 15. Lifting State Up

Share state between sibling components through a common parent.

```jsx
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Counter count={count} setCount={setCount} />
      <Display count={count} />
    </>
  );
}

function Counter({ count, setCount }) {
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}

function Display({ count }) {
  return <p>Current count: {count}</p>;
}
```

## 16. useContext (Global State)

Avoid prop drilling by sharing state globally.

```jsx
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Header />
      <Content />
    </ThemeContext.Provider>
  );
}

function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      Toggle Theme ({theme})
    </button>
  );
}

function Content() {
  const { theme } = useContext(ThemeContext);
  return <div style={{ background: theme === "dark" ? "#333" : "#fff" }}>Content</div>;
}
```

## 17. Custom Hooks

Reusable stateful logic.

```jsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

// Usage
function App() {
  const { count, increment, decrement } = useCounter(0);
  return (
    <>
      <p>{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </>
  );
}
```

### Custom Hook: useFetch
```jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => { setData(data); setLoading(false); })
      .catch(err => { setError(err); setLoading(false); });
  }, [url]);

  return { data, loading, error };
}

// Usage
function App() {
  const { data, loading, error } = useFetch("https://api.example.com/data");
  if (loading) return <p>Loading...</p>;
  return <div>{JSON.stringify(data)}</div>;
}
```

## 18. useRef Hook

Access DOM elements directly or store mutable values.

```jsx
function Form() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} placeholder="Type here" />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}
```

### Storing Mutable Values
```jsx
function Stopwatch() {
  const timerRef = useRef(null);
  const [time, setTime] = useState(0);

  const start = () => {
    timerRef.current = setInterval(() => setTime(t => t + 1), 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
  };

  return (
    <>
      <p>Time: {time}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}
```

## 19. Performance Optimization

### React.memo (Memoization)
Prevents re-renders if props haven't changed.

```jsx
const Button = React.memo(({ label, onClick }) => {
  console.log("Button rendered");
  return <button onClick={onClick}>{label}</button>;
});

export default Button;
```

### useCallback Hook
Memoize functions to prevent unnecessary re-renders.

```jsx
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return <Child onClick={handleClick} />;
}
```

### useMemo Hook
Memoize expensive computations.

```jsx
function Component({ numbers }) {
  const sum = useMemo(() => {
    return numbers.reduce((a, b) => a + b, 0);
  }, [numbers]);

  return <p>Sum: {sum}</p>;
}
```

## 20. React 18+ Features

### useTransition
For non-urgent state updates.

```jsx
function Search() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleSearch = (value) => {
    setInput(value);
    startTransition(() => {
      setResults(/* expensive search */);
    });
  };

  return (
    <>
      <input onChange={(e) => handleSearch(e.target.value)} />
      {isPending && <p>Searching...</p>}
      <ul>{results.map(r => <li key={r}>{r}</li>)}</ul>
    </>
  );
}
```

### useDeferredValue
Defer updating a value.

```jsx
function App() {
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);

  return (
    <>
      <input onChange={(e) => setSearch(e.target.value)} />
      <SearchResults query={deferredSearch} />
    </>
  );
}
```

## 21. Error Boundaries

Handle errors in component tree.

```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <p>Something went wrong: {this.state.error?.message}</p>;
    }
    return this.props.children;
  }
}

// Usage
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

## 22. Code Splitting & Lazy Loading

Load components only when needed.

```jsx
import { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Dashboard />
    </Suspense>
  );
}
```

## 23. React Router (Routing)

### Installation
```bash
npm install react-router-dom
```

### Basic Setup
```jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/user/123">User</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Route Parameters
```jsx
import { useParams } from "react-router-dom";

function User() {
  const { id } = useParams();
  return <h1>User ID: {id}</h1>;
}
```

### Query Parameters
```jsx
import { useSearchParams } from "react-router-dom";

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q");

  return (
    <>
      <input onChange={(e) => setSearchParams({ q: e.target.value })} />
      <p>Searching for: {query}</p>
    </>
  );
}
```

### Navigation
```jsx
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return <button onClick={handleLogin}>Login</button>;
}
```

## 24. Form Libraries

### React Hook Form + Zod Validation
```jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} placeholder="Email" />
      {errors.email && <p>{errors.email.message}</p>}
      
      <input {...register("password")} type="password" placeholder="Password" />
      {errors.password && <p>{errors.password.message}</p>}
      
      <button type="submit">Login</button>
    </form>
  );
}
```

## 25. State Management (Redux)

```jsx
import { createSlice, configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";

// Slice
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; }
  }
});

// Store
const store = configureStore({
  reducer: { counter: counterSlice.reducer }
});

// Usage
function App() {
  const dispatch = useDispatch();
  const count = useSelector(state => state.counter.value);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>+</button>
      <button onClick={() => dispatch(counterSlice.actions.decrement())}>-</button>
    </>
  );
}
```
## 26.Concurrent Rendering
  React can interrupt, pause, resume rendering to keep the UI responsive.
  ### index.jsx
  ```jsx
  import { createRoot } from "react-dom/client";
  
  const root = createRoot(document.getElementById("root"));
  root.render(<App />);
  ```
  definition:-
  Enabled automatically
  Allows React to prioritize updates
## 27.Automatic Batching
  Multiple state updates are batched into a single re-render, even in async code.
  ```jsx
  setCount(c => c + 1);
  setFlag(f => !f);
  // One render only
  ```
## 28.useTransition() 

Marks updates as non-urgent (low priority).

```jsx
import { useState, useTransition } from "react";

function SearchList() {
  const [query, setQuery] = useState("");
  const [list, setList] = useState([]);
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    setQuery(e.target.value);

    startTransition(() => {
      setList(Array(5000).fill(e.target.value));
    });
  }

  return (
    <>
      <input onChange={handleChange} />
      {isPending && <p>Loading...</p>}
      {list.map((item, i) => <p key={i}>{item}</p>)}
    </>
  );
}
```
## 29.useDeferredValue() 
  Defers updating a value until higher priority updates finish.
  ```jsx
  import { useDeferredValue, useState } from "react";
  
  function DeferredSearch() {
    const [text, setText] = useState("");
    const deferredText = useDeferredValue(text);
  
    return (
      <>
        <input onChange={e => setText(e.target.value)} />
        <p>Deferred Value: {deferredText}</p>
      </>
    );
  }
  ```
## 30.Suspense for Data (Improved)
  Allows components to wait for async data.
  ```jsx
  const Data = React.lazy(() => import("./Data"));
  
  <Suspense fallback={<Loader />}>
    <Data />
  </Suspense>
  ```
## 31.use()
  Reads Promise or Context directly in components.
  ```jsx
  import { use } from "react";
  
  function fetchUser() {
    return fetch("https://jsonplaceholder.typicode.com/users/1")
      .then(res => res.json());
  }
  
  function User() {
    const user = use(fetchUser());
    return <h2>{user.name}</h2>;
  }
  ```
## 32.Server Actions ⭐⭐
  Run server-side functions directly from UI.
  ```jsx
  "use server";
  
  export async function createUser(data) {
    return { success: true };
  }
  
  <form action={createUser}>
    <button>Create</button>
  </form>
  ```
## 33.useActionState() 
Manages async action state (loading, error, success).
  
  ```jsx
  import { useActionState } from "react";
  
  async function submit(prev, formData) {
    return { message: "Saved!" };
  }
  
  function Form() {
    const [state, action, pending] = useActionState(
      submit,
      { message: "" }
    );
  
    return (
      <form action={action}>
        <button disabled={pending}>Submit</button>
        <p>{state.message}</p>
      </form>
    );
  }
  ```
## 34.useOptimistic() ⭐
  Updates UI optimistically before server response.
  ```jsx
  import { useOptimistic } from "react";
  
  function Comments() {
    const [comments, addComment] = useOptimistic(
      [],
      (state, newComment) => [...state, newComment]
    );
  
    return (
      <>
        <button onClick={() => addComment("Nice post!")}>
          Add
        </button>
        {comments.map((c, i) => <p key={i}>{c}</p>)}
      </>
    );
  }
  ```
## 35.useId() (Accessibility focused)
  Generates unique, stable IDs for SSR & hydration.
  ```jsx
  import { useId } from "react";
  
  function Input() {
    const id = useId();
    return (
      <>
        <label htmlFor={id}>Email</label>
        <input id={id} />
      </>
    );
  }
  ```
## final. Complete Full-Stack Example

### App.jsx
```jsx
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  // Fetch todos from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const newTodo = {
      id: Date.now(),
      title: input,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>Todo App</h1>

      <form onSubmit={addTodo}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo..."
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {["all", "active", "completed"].map(f => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul className="todos">
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.title}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <p>Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}</p>
    </div>
  );
}

export default App;
```
## Basic & Scalable Structure
src/
│
├── app/                # App-level setup
│   ├── App.jsx
│   ├── routes.jsx
│
├── components/         # Reusable UI components
│   ├── Button/
│   │   ├── Button.jsx
│   │   ├── Button.test.jsx
│   │   └── index.js
│   └── Modal/
│
├── pages/              # Page-level components
│   ├── Home/
│   │   └── Home.jsx
│   ├── Login/
│
├── hooks/              # Custom hooks
│   └── useAuth.js
│
├── services/           # API calls
│   └── user.service.js
│
├── store/              # Global state (Redux/Zustand)
│   └── auth.store.js
│
├── utils/              # Helper functions
│   └── formatDate.js
│
├── constants/          # Static values
│   └── routes.js
│
├── assets/             # Images, icons
│
├── styles/             # Global styles
│   └── index.css
│
├── tests/              # Global test setup
│
└── main.jsx
## File Naming Conventions (VERY IMPORTANT)
🔹 Components
PascalCase:-
Button.jsx
UserCard.jsx
LoginForm.jsx
## Hooks
Must start with use
useAuth.js
useFetch.js
useDebounce.js
## Pages
Home.jsx
Dashboard.jsx
Profile.jsx
## Services (API)
auth.service.js
user.service.js
order.service.js

## One Component = One Folder (Best Practice)
Button/
├── Button.jsx
├── Button.module.css
├── Button.test.jsx
└── index.js
index.js
export { default } from "./Button";
✔ Clean imports:
import Button from "@/components/Button";
## Absolute Imports (Avoid ../../)
Setup alias (Vite)
// vite.config.js
resolve: {
  alias: {
    "@": "/src"
  }
}
Usage:
import Button from "@/components/Button";