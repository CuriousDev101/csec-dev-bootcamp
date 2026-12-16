const form = document.querySelector("#searchForm");
const usernameInput = document.querySelector("#username");
const result = document.querySelector("#result");
const status = document.querySelector("#status");

const themeToggle = document.querySelector("#themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
}

// Update button label
function updateThemeButton() {
  const isLight = document.body.classList.contains("light-theme");

  const theme = isLight ? "Ligth" : "Dark";
  const themeClass = isLight ? "moon" : "sun";

  themeToggle.innerHTML = `<i class='fa-solid fa-${themeClass}'></i> ${theme} Mode`;


  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark theme" : "Switch to light theme",
  );
}

updateThemeButton();

// Toggle theme
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  const isLight = document.body.classList.contains("light-theme");

  localStorage.setItem("theme", isLight ? "light" : "dark");

  updateThemeButton();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();

  if (!username) return;

  status.textContent = "Loading...";
  result.innerHTML = "";

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
    );

    if (!response.ok) {
      throw new Error("GitHub user not found!");
    }

    const user = await response.json();
    console.log(user);

    const card = document.createElement("div");
    card.className = "user-card";

    const avatar = document.createElement("img");
    avatar.src = user.avatar_url;
    avatar.alt = `${user.login}'s avatar`;

    const name = document.createElement("h2");
    name.textContent = user.name || user.login;

    const usernameText = document.createElement("p");
    usernameText.textContent = `@${user.login}`;

    const bio = document.createElement("p");
    bio.textContent = user.bio || "No bio available";

    const repos = document.createElement("p");
    repos.textContent = `Public repositories: ${user.public_repos}`;

    const profileLink = document.createElement("a");
    profileLink.href = user.html_url;
    profileLink.textContent = "View GitHub Profile";
    profileLink.target = "_blank";
    profileLink.rel = "noopener noreferrer";

    card.append(avatar, name, usernameText, bio, repos, profileLink);

    result.appendChild(card);
    status.textContent = "";
  } catch (error) {
    status.textContent = error.message;
  }
});
