# 🔍 GitHub Profile Finder

A modern, responsive web app that fetches and displays real GitHub user profiles using the **GitHub REST API** and the **JavaScript Fetch API**. Built with plain **HTML, CSS, and JavaScript** — no frameworks or libraries required.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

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

---

## 🚀 Getting Started

### 1. Clone or download the project

```bash
git clone https://github.com/<your-username>/github-profile-finder.git
cd github-profile-finder
```

### 2. Open it in VS Code

```bash
code .
```

### 3. Run it

You don't need a server or build tools — this is plain HTML/CSS/JS.

- **Easiest:** Right-click `index.html` → **"Open with Live Server"** (requires the [Live Server VS Code extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer))
- **Alternative:** Simply double-click `index.html` to open it in your browser

---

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

## 🔮 Possible Future Improvements

- Display the user's top public repositories
- Add a dark/light theme toggle
- Add a recent search history
- Cache results to reduce API calls

---

## 👤 Author

**Mahi Surani** — Aspiring Web Developer & Cybersecurity Enthusiast

- GitHub: [your-github-link]
- LinkedIn: [your-linkedin-link]

---

## 📄 License

This project is open source and available for learning and personal use.
