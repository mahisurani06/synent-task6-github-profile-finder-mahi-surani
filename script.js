/* =========================================================
   GitHub Profile Finder — Script
   Handles: form submission, fetch requests to the GitHub
   REST API, loading state, error handling, and rendering
   the profile data into the page.
   ========================================================= */

// ---------------------------------------------------------
// 1. GRAB REFERENCES TO ALL THE ELEMENTS WE NEED
// ---------------------------------------------------------
const form = document.getElementById("search-form");
const usernameInput = document.getElementById("username");

const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error-message");
const cardEl = document.getElementById("profile-card");

// Profile card fields
const avatarEl = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const usernameLinkEl = document.getElementById("username-link");
const bioEl = document.getElementById("bio");
const locationWrapperEl = document.getElementById("location");
const locationTextEl = document.getElementById("location-text");
const followersEl = document.getElementById("followers");
const followingEl = document.getElementById("following");
const reposEl = document.getElementById("repos");
const profileLinkEl = document.getElementById("profile-link");
const cardFilenameEl = document.getElementById("card-filename");

// ---------------------------------------------------------
// 2. HELPER FUNCTIONS — show/hide each UI state
// ---------------------------------------------------------

/**
 * Hide every state (error, loading, card) so we always
 * start from a clean slate before showing a new one.
 */
function resetStates() {
  errorEl.hidden = true;
  loadingEl.hidden = true;
  cardEl.hidden = true;
}

/**
 * Display an error message and hide everything else.
 * @param {string} message - The text to show the user.
 */
function showError(message) {
  resetStates();
  errorEl.textContent = message;
  errorEl.hidden = false;
}

/**
 * Show the loading spinner and hide everything else.
 */
function showLoading() {
  resetStates();
  loadingEl.hidden = false;
}

// ---------------------------------------------------------
// 3. FORMAT LARGE NUMBERS (e.g. 1200 -> 1.2k)
// ---------------------------------------------------------
function formatCount(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "m";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

// ---------------------------------------------------------
// 4. RENDER THE PROFILE CARD WITH DATA FROM THE API
// ---------------------------------------------------------
function renderProfile(user) {
  resetStates();

  // Avatar
  avatarEl.src = user.avatar_url;
  avatarEl.alt = `${user.login}'s avatar`;

  // Name (falls back to username if "name" field is empty)
  nameEl.textContent = user.name || user.login;

  // Username link -> opens GitHub profile in a new tab
  usernameLinkEl.textContent = `@${user.login}`;
  usernameLinkEl.href = user.html_url;

  // Bio (falls back to a friendly placeholder if missing)
  bioEl.textContent = user.bio || "This user hasn't added a bio yet.";

  // Location (only show the row if a location is provided)
  if (user.location) {
    locationTextEl.textContent = user.location;
    locationWrapperEl.hidden = false;
  } else {
    locationWrapperEl.hidden = true;
  }

  // Stats
  followersEl.textContent = formatCount(user.followers);
  followingEl.textContent = formatCount(user.following);
  reposEl.textContent = formatCount(user.public_repos);

  // "View full profile" button
  profileLinkEl.href = user.html_url;

  // Update the fake "filename" in the card's title bar
  cardFilenameEl.textContent = `${user.login}.json`;

  // Finally, reveal the card
  cardEl.hidden = false;
}

// ---------------------------------------------------------
// 5. MAIN FUNCTION — FETCH USER DATA FROM GITHUB API
// ---------------------------------------------------------
async function fetchGitHubUser(username) {
  showLoading();

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    // GitHub returns 404 when the username doesn't exist
    if (response.status === 404) {
      showError(`No GitHub user found for "${username}". Check the spelling and try again.`);
      return;
    }

    // Any other non-OK status (rate limit, server error, etc.)
    if (!response.ok) {
      showError(`Something went wrong (status ${response.status}). Please try again later.`);
      return;
    }

    const user = await response.json();
    renderProfile(user);

  } catch (err) {
    // This catches network failures (e.g. no internet connection)
    showError("Network error. Please check your connection and try again.");
  }
}

// ---------------------------------------------------------
// 6. HANDLE FORM SUBMISSION
// ---------------------------------------------------------
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const username = usernameInput.value.trim();

  // Validation: empty input
  if (!username) {
    showError("Please enter a GitHub username before searching.");
    return;
  }

  fetchGitHubUser(username);
});
