# 🔍 GitHub Profile Finder

A modern, responsive web app that fetches and displays real GitHub user profiles using the **GitHub REST API** and the **JavaScript Fetch API**. Built with plain **HTML, CSS, and JavaScript** — no frameworks or libraries required.

---

## ✨ Features

- 🔎 Search any public GitHub user by username
- ⏳ Animated loading spinner while data is being fetched
- ⚠️ Friendly error messages for:
  - Empty search input
  - Username not found (404)
  - Network / API errors
- 🪪 Clean profile card showing:
  - Avatar
  - Name & username
  - Bio
  - Location (if available)
  - Followers, following & public repo counts
  - Direct link to the full GitHub profile
- 🎨 Dark, developer-terminal-inspired UI with glassmorphism, gradients and hover effects
- 📱 Fully responsive — works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, flexbox, grid, glassmorphism, animations
- **Vanilla JavaScript (ES6+)** — `fetch`, `async/await`, DOM manipulation
- **API** — [GitHub REST API](https://docs.github.com/en/rest/users/users) (`/users/{username}` endpoint)

---

## 📁 Folder Structure

```
github-profile-finder/
├── index.html      # Page structure & markup
├── style.css        # Styling, layout, theme, responsiveness
├── script.js        # Fetch logic, validation, error handling, rendering
└── README.md        # Project documentation
```

## 🧠 How It Works

1. The user types a GitHub username and clicks **Run**.
2. JavaScript validates the input — if it's empty, an error is shown immediately.
3. A `fetch()` request is sent to `https://api.github.com/users/<username>`.
4. While waiting for a response, a loading spinner is displayed.
5. Based on the response:
   - **200 OK** → the profile card is populated and shown.
   - **404 Not Found** → an error message tells the user the account doesn't exist.
   - **Network failure** → a generic connection error is shown.
6. The profile card displays the user's avatar, name, bio, location, stats, and a link to their GitHub profile.

---

## Screenshots

### Search Interface

![Search Interface](screenshort/search.png)

### Profile Result

![Profile Result](screenshort/result.png)

### Error Handling

![Error Handling](screenshort/error.png)

## Project Outcome

Successfully integrated a public API into a web application and gained hands-on experience with asynchronous JavaScript, Fetch API, and dynamic content rendering.



## 🔮 Possible Future Improvements

- Display the user's top public repositories
- Add a dark/light theme toggle
- Add a recent search history
- Cache results to reduce API calls

---

## 👤 Author
Mahi Surani

GitHub: https://github.com/mahisurani06

LinkedIn: https://www.linkedin.com/in/mahi-surani-9bab5333b/
