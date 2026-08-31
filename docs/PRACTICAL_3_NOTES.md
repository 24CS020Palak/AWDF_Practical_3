# Practical 3 - API Integration and Data Rendering in React

**Student Name:** Palak Donga  
**Student ID:** 24CS020  
**Course:** Computer Engineering  
**Subject:** Advanced Web Development Frameworks (ITUE301)  
**Practical:** 3 (Academic Year: 2026-27)  
**Topic:** Consuming REST APIs, Asynchronous Hooks (`useEffect`), Loading/Error States & Dynamic Data Rendering in React  

---

## 1. Objective
The objective of Practical 3 is to integrate an external public REST API (GitHub REST API) into a React application, handle asynchronous network communication using JavaScript `fetch()`, manage component state transitions (loading, success, error, search filter), and dynamically render data into reactive UI components.

---

## 2. REST API
A **REST API** (Representational State Transfer Application Programming Interface) is an architectural style for web services that enables clients (like a React web app) to communicate with servers over HTTP.
- Standard HTTP methods are used: `GET` (retrieve data), `POST` (create data), `PUT`/`PATCH` (update data), `DELETE` (remove data).
- Data is usually exchanged in lightweight **JSON** (JavaScript Object Notation) format.

---

## 3. GitHub API
The **GitHub REST API** is a public, well-documented web API provided by GitHub.
- In this practical, the endpoint used is `https://api.github.com/users/24CS020Palak/repos`.
- It returns an array of public repositories belonging to user `24CS020Palak` with fields like `name`, `html_url`, `stargazers_count`, `description`, and `language`.
- It allows testing real-world asynchronous API calls without requiring private API keys or server backends.

---

## 4. Fetch API
The **Fetch API** is a modern, native browser interface for making HTTP requests. It returns a JavaScript `Promise` that resolves to the `Response` object representing the response to the request.

**Example from `Projects.jsx`:**
```javascript
const response = await fetch("https://api.github.com/users/24CS020Palak/repos");
if (!response.ok) {
  throw new Error("Failed to fetch repositories");
}
const data = await response.json();
```
- `response.ok` checks if the HTTP status code is in the 200–299 range.
- `await response.json()` parses the JSON response body into a JavaScript array/object.

---

## 5. useEffect Hook
The `useEffect` Hook in React allows functional components to perform **side effects** such as fetching data from an API, subscribing to events, or directly interacting with the DOM.

**Why `useEffect` is required for API calls:**
- Network requests are asynchronous side effects that must not run directly in the main rendering body of a component (which would cause infinite re-renders or block UI painting).
- `useEffect` schedules the API call to execute cleanly after the initial component render.

---

## 6. useState Hook (State Management)
Four key states are used in `Projects.jsx`:

1. **`repos` (`useState([])`)**:
   Stores the list of repository objects returned from the GitHub API.
2. **`loading` (`useState(true)`)**:
   A boolean flag indicating whether the API network request is actively pending.
3. **`error` (`useState(null)`)**:
   Stores error details if the network request fails or returns a non-200 status code.
4. **`search` (`useState("")`)**:
   Stores the user's current search input to filter repositories dynamically.

---

## 7. Loading State
While an API request travels across the network, there is a delay. Displaying a visual indicator (like a **spinner**):
- Assures the user that the application is actively working and has not frozen.
- Prevents rendering broken or empty layouts before data arrives.

In `Projects.jsx`:
```jsx
{loading && <Spinner />}
```

---

## 8. Error State
If the network fails, the user is offline, or the API endpoint is unavailable:
- The `catch` block intercepts the exception and updates the `error` state.
- Instead of crashing the whole application, an informative error card is rendered.

```jsx
{error && !loading && (
  <ErrorMessage message={error} onRetry={fetchRepos} />
)}
```

---

## 9. Retry Functionality
The **Retry** button provides graceful error recovery:
- Clicking "Retry" invokes `fetchRepos()` again.
- It sets `loading` to `true`, clears the previous `error`, and re-attempts the API call.
- If the network or issue is resolved, the repositories load successfully without requiring a full page refresh.

---

## 10. Dynamic Rendering with `map()`
In `RepoList.jsx`, the JavaScript `Array.prototype.map()` method transforms each repository object in the array into a structured JSX card:

```jsx
{repos.map((repo) => (
  <div key={repo.id || repo.name} className="repo-card">
    <h3>{repo.name}</h3>
    <p>{repo.description}</p>
    <a href={repo.html_url} target="_blank" rel="noreferrer">
      View Repository
    </a>
  </div>
))}
```
*Note: A unique `key` prop is provided to each element to help React's virtual DOM reconciliation.*

---

## 11. Search Filter
Real-time repository filtering is achieved by matching the repository name with the controlled `search` state:

```javascript
const filteredRepos = repos.filter((repo) =>
  repo.name.toLowerCase().includes(search.toLowerCase())
);
```
- Case-insensitive comparison (`toLowerCase()`).
- Re-computed instantly on every keystroke without making new API requests.

---

## 12. Star Count
Every GitHub repository object contains a `stargazers_count` property indicating how many stars the repository has received.
In `RepoList.jsx`:
```jsx
<span>⭐ Stars: {repo.stargazers_count}</span>
```

---

## 13. Dependency Array (`[]`)
The second argument passed to `useEffect` is the **dependency array**:

```javascript
useEffect(() => {
  fetchRepos();
}, []);
```
- **`[]` (Empty Array)**: Instructs React to execute the effect function **only once** when the component first mounts into the DOM.
- **If `[]` is omitted**: The effect would run on *every* component render, leading to an **infinite loop** of API requests.

---

## 14. Error Testing Methodology
To test the error boundary and retry mechanism:
1. Temporarily change the URL in `Projects.jsx` to an invalid endpoint (e.g. `https://api.github.com/users/24CS020Palak/invalid-repos`).
2. The fetch request fails (`404 Not Found`), triggering `throw new Error(...)`.
3. The `ErrorMessage` component and "Retry" button are displayed on screen.
4. Restore the correct URL and click "Retry".
5. The loading spinner appears and repositories render cleanly upon success.

---

## 15. Conclusion
Practical 3 successfully demonstrates professional API integration in modern React applications. By combining `fetch()`, `useEffect()`, and `useState()`, the application handles asynchronous workflows, provides immediate visual feedback with loading and error states, allows real-time search filtering, and dynamically renders repository cards with star counts.

---

## 🎓 Viva Questions & Answers

### 1. Why do we use `useEffect` for API calls?
**Answer:** API calls are asynchronous side effects. Running them inside `useEffect` ensures that data fetching occurs after the component renders, preventing UI blocking and avoiding infinite re-render loops.

### 2. What is `useState`?
**Answer:** `useState` is a React Hook that allows functional components to maintain and update local state variables. When a state variable is updated with its setter function, React automatically re-renders the component.

### 3. What is a REST API?
**Answer:** A REST API is a standard architectural style for web services that allows web clients to exchange data with servers over HTTP using standard methods like `GET`, `POST`, `PUT`, and `DELETE` (typically returning JSON).

### 4. What does `fetch()` do?
**Answer:** `fetch()` is a native browser JavaScript method used to perform HTTP network requests. It returns a `Promise` that resolves to a `Response` object.

### 5. Why do we need a loading state?
**Answer:** Because network requests take time, a loading state provides visual feedback (such as a spinner) so the user knows that data is currently being fetched and the app has not crashed.

### 6. Why do we need an error state?
**Answer:** If an API call fails (due to network failure, server down, or invalid URL), the error state gracefully informs the user what went wrong rather than showing a blank or broken screen.

### 7. What does `[]` mean in `useEffect`?
**Answer:** An empty dependency array `[]` tells React to run the effect function only once when the component initially mounts (loads).

### 8. What happens if `[]` is removed from `useEffect`?
**Answer:** If the dependency array is omitted, the effect function will run on every single render. When state is updated inside the effect, it triggers another render, causing an infinite network request loop.

### 9. How does `map()` render repositories?
**Answer:** `map()` iterates over the array of repository objects and transforms each item into a JSX component (card) with a unique `key` prop for efficient DOM rendering.

### 10. How does the Retry button work?
**Answer:** The Retry button has an `onClick` handler that calls `fetchRepos()`. This resets the error state, sets loading to `true`, and attempts the API call again.

### 11. How does the search filter work?
**Answer:** As the user types into a controlled input, `search` state updates. `repos.filter()` creates a subset of repositories whose names contain the search string (converted to lowercase for case-insensitivity).

### 12. What is `repo.html_url`?
**Answer:** `repo.html_url` is the direct web link to the GitHub repository page (e.g., `https://github.com/24CS020Palak/repo-name`).

### 13. What is `repo.stargazers_count`?
**Answer:** `repo.stargazers_count` is a numerical property returned by GitHub API representing the number of stars given to that repository by GitHub users.
