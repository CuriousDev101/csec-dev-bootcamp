# GitHub User Finder

**Community Bootcamp: JavaScript 2 — DOM, Events, Async & Fetch**.

Students build a small app that searches the GitHub REST API for a username and renders a profile card with the user's 

- A light/dark theme toggle is also included as a bonus exercise in persistence with `localStorage`.
- avatar, 
- name, 
- bio, 
- public repository count, and 
- a link to their GitHub profile. 

## Learning Objectives

By the end of this project, students should be able to:

- Select and manipulate DOM elements (`querySelector`, `textContent`, `innerHTML`, `createElement`, `append`, `classList`)
- Handle user events with `addEventListener` (`submit` and `click`)
- Stop the browser's default form submission with `event.preventDefault()`
- Make HTTP requests with `fetch` and read JSON using `response.json()`
- Use `async` / `await` for asynchronous code
- Handle errors with `try` / `catch` and check `response.ok`
- Build DOM elements safely with DOM APIs instead of injecting untrusted HTML
- Persist simple state in the browser with `localStorage`

## Project Structure

```text
github-user-finder/
├── index.html   # Page markup: header, search form, status, result container
├── style.css    # GitHub-inspired dark/light theme and profile card styling
├── script.js    # DOM selection, events, theme toggle, fetch and rendering
└── README.md
```

## Getting Started

1. Download or clone this folder.
2. Open `index.html` in a browser, or serve it with a live server (for example, the VS Code Live Server extension or `npx serve .`).
3. Type a GitHub username into the search box and press **Search**.

## How It Works

### 1. DOM Selection

At the top of `script.js`, the app grabs the elements it needs:

```js
const form = document.querySelector("#searchForm");
const usernameInput = document.querySelector("#username");
const result = document.querySelector("#result");
const status = document.querySelector("#status");
const themeToggle = document.querySelector("#themeToggle");
```

### 2. Search Form & Submit Event

The form listens for a `submit` event:

```js
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  if (!username) return;
  // ...
});
```

Key points:

- `event.preventDefault()` stops the page from reloading.
- The input is trimmed and ignored if empty.
- The `#status` element shows loading and error messages.
- The `#result` element is cleared before each new search.

### 3. Fetching the User (Async / Await)

```js
const response = await fetch(
  `https://api.github.com/users/${encodeURIComponent(username)}`,
);

if (!response.ok) {
  throw new Error("GitHub user not found!");
}

const user = await response.json();
```

- `encodeURIComponent` keeps special characters in the username safe inside the URL.
- `response.ok` is checked before treating the response as a success.
- The fetch and JSON parsing are wrapped in `try` / `catch` so failures show a friendly message in `#status`.

### 4. Rendering the Profile Card

The card is built with DOM APIs rather than `innerHTML`:

```js
const card = document.createElement("div");
card.className = "user-card";

const avatar = document.createElement("img");
avatar.src = user.avatar_url;
avatar.alt = `${user.login}'s avatar`;

// name, username, bio, repositories, profile link ...

card.append(avatar, name, usernameText, bio, repos, profileLink);
result.appendChild(card);
```

- `user.name || user.login` falls back to the login when a user has no display name.
- `user.bio || "No bio available"` provides a friendly placeholder.
- The profile link uses `target="_blank"` with `rel="noopener noreferrer"` for safety.

### 5. Theme Toggle (Bonus)

- The button toggles the `light-theme` class on `document.body`.
- The chosen theme is stored with `localStorage.setItem("theme", ...)`.
- On page load, the saved theme is read and applied.
- `updateThemeButton()` updates the label and `aria-label` to keep the button accessible.

## Key Concepts Cheat Sheet

| Concept | Where it appears |
| --- | --- |
| DOM selection | `document.querySelector(...)` |
| Creating elements | `document.createElement`, `append`, `appendChild` |
| Events | `addEventListener("submit", ...)`, `addEventListener("click", ...)` |
| Default behavior | `event.preventDefault()` |
| Async request | `fetch(...)`, `await`, `async` |
| Error handling | `if (!response.ok) throw ...`, `try` / `catch` |
| Safe text updates | `textContent` |
| Persistence | `localStorage.getItem` / `setItem` |

## Extension Challenges

- Add loading state styling (e.g., disable the search button while fetching).
- Display more profile fields: followers, following, location, company, or blog.
- Fetch and list the user's top repositories sorted by stars.
- Remember the last searched username in `localStorage`.
- Add a "clear search" button.
- Debounce or cancel stale requests when the user searches quickly.

## Resources

- [MDN: DOM scripting](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Manipulating_documents)
- [MDN: Introduction to events](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events)
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN: async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [GitHub REST API: Users](https://docs.github.com/en/rest/users/users)
