# AWDF Practical 3

## Student Details

- **Name:** Palak Donga
- **Student ID:** 24CS020
- **Course:** Computer Engineering
- **Subject:** ITUE301 - Advanced Web Development Frameworks
- **Practical:** 3
- **Week:** 3
- **Topic:** API Integration and Data Rendering in React
- **Academic Year:** 2026-27

---

## 🎯 Objective

To consume a public REST API in React and handle asynchronous data fetching with reactive loading, error, and success states using modern React hooks (`useEffect`, `useState`).

---

## 🌐 API Used

- **API Provider:** GitHub REST API v3
- **Endpoint:** `https://api.github.com/users/24CS020Palak/repos`
- **Method:** `GET`
- **Authentication:** Public (No API key required)
- **Data Returned:** JSON array of public GitHub repositories for user `24CS020Palak`

---

## 💻 Technologies

- **React 19**: Frontend UI library for functional component rendering.
- **Vite**: Next-generation frontend build tooling and local dev server.
- **React Router DOM v7**: Declarative client-side routing without full page reload.
- **JavaScript (ES6+)**: Async/await, Promises, and array transformations (`map`, `filter`).
- **Native Fetch API**: Built-in browser HTTP client for network requests.
- **React Hooks**: `useState` for state management and `useEffect` for lifecycle side effects.
- **Pure CSS**: Modern dark developer theme, responsive flex/grid layouts, animations.

---

## ✨ Features

- **GitHub REST API Integration**: Dynamically loads real repositories from GitHub.
- **Loading State**: CSS-animated spinner displayed during active network requests.
- **Error Handling & Retry**: Graceful error UI with a functional "🔄 Retry" button.
- **Real-Time Repository Search**: Instant client-side filtering by repository name.
- **Dynamic Data Rendering**: Renders repository cards using `Array.prototype.map()`.
- **Star Counter**: Displays stargazers count (`⭐ Stars: {repo.stargazers_count}`).
- **External Links**: Direct links to repositories on GitHub (`target="_blank"`).
- **Client-Side Routing**: `/` (Home), `/projects` (Repositories), `/contact` (Contact Form), and `*` (404 Page).
- **Zero Full Page Reloads**: Fast SPA navigation with `NavLink` and `Link`.
- **Responsive Design**: Mobile-friendly grid layouts for all screen sizes.

---

## 🛣️ Routes

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `<Header name="Palak Donga" />` | Hero introduction and greeting |
| `/projects` | `<Projects />` | GitHub REST API integration with search and cards |
| `/contact` | `<Contact />` | Controlled input contact form with live counter |
| `*` | `<NotFound />` | Custom 404 Not Found error page |

---

## 🔄 API Flow

```text
[ Projects Component Mounts ]
               │
               ▼
   [ useEffect Hook Triggers ] (Dependency array: [])
               │
               ▼
      [ fetchRepos() runs ]
               │
               ├──> setLoading(true), setError(null)
               │
               ▼
[ fetch("https://api.github.com/users/24CS020Palak/repos") ]
               │
      ┌────────┴────────┐
      ▼                 ▼
[ HTTP 200 OK ]   [ Network/HTTP Error ]
      │                 │
      ▼                 ▼
[ setRepos(data) ] [ setError(err.message) ]
      │                 │
      └────────┬────────┘
               ▼
      [ setLoading(false) ]
               │
      ┌────────┴───────────────────┐
      ▼                            ▼
[ Render <RepoList /> ]   [ Render <ErrorMessage onRetry /> ]
```

---

## 🧪 Testing

### 1. Happy Path Testing
1. Run `npm run dev` and navigate to `http://localhost:5173/projects`.
2. Observe the loading spinner appearing briefly.
3. Verify repository cards render with names, descriptions, star counts, and external links.
4. Type in the search box to verify instant filtering.

### 2. Error Path & Retry Testing
1. Temporarily change the URL in `Projects.jsx` to an invalid endpoint:
   ```javascript
   const response = await fetch("https://api.github.com/users/24CS020Palak/invalid-url");
   ```
2. Save and view `http://localhost:5173/projects`.
3. Verify the error card and "🔄 Retry" button appear.
4. Restore the correct URL and click "Retry".
5. Verify the repositories load successfully without page reload.

---

## 🚀 How to Run

1. **Clone/Navigate to folder:**
   ```bash
   cd AWDF_Practical_3
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📄 License & Attribution
Created for educational purposes under the AWDF Practical 3 curriculum.  
&copy; 2026 Palak Donga. All Rights Reserved.
