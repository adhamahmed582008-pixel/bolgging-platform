//written by hala
document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. Configuration & DOM References
     ========================================================= */
  // Local JSON file acting as the data source for user profiles & posts
  const USERS_API_URL = "./users.json";

  // Theme toggle button (#theme_button is shared across pages)
  const themeButton = document.getElementById("theme_button");

  // Profile page containers & feedback elements
  const profilePage = document.getElementById("profile-page");
  const notFoundSection = document.getElementById("not-found-section");
  const statusMessage = document.getElementById("status-message");

  // Profile details & articles grid elements
  const nameEl = document.getElementById("profile-name");
  const usernameEl = document.getElementById("profile-username");
  const bioEl = document.getElementById("profile-bio");
  const locationEl = document.getElementById("profile-location");
  const avatarEl = document.getElementById("profile-avatar");
  const roleEl = document.getElementById("author-role");
  const postsCountEl = document.getElementById("author-posts-count");
  const postsGridEl = document.getElementById("user-posts");

  /* =========================================================
     2. Light / Dark Mode Theme Handling
     ========================================================= */
  function initThemeToggle() {
    if (!themeButton) return;

    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
    });
  }

  /* =========================================================
     3. Status Banners & Section Visibility Helpers
     ========================================================= */
  // Displays a "success" or "error" banner message above the profile view
  function showStatus(text, type = "success") {
    if (!statusMessage) return;
    statusMessage.textContent = text;
    statusMessage.className = `status-message ${type}`;
  }

  // Clears and hides the status banner
  function hideStatus() {
    if (!statusMessage) return;
    statusMessage.textContent = "";
    statusMessage.className = "status-message hidden";
  }

  // Shows the 404 section and hides the profile view
  function showNotFound(message = "Author or profile not found.") {
    if (profilePage) profilePage.classList.add("hidden");

    if (notFoundSection) {
      notFoundSection.classList.remove("hidden");
      const msgPara = notFoundSection.querySelector("p");
      if (msgPara) msgPara.textContent = message;
    }

    showStatus(message, "error");
  }

  // Shows the main profile view and hides the 404 section
  function showProfileView() {
    if (notFoundSection) notFoundSection.classList.add("hidden");
    if (profilePage) profilePage.classList.remove("hidden");
  }

  /* =========================================================
     4. Rendering User Articles (#user-posts)
     ========================================================= */
  function renderUserPosts(posts) {
    if (!postsGridEl) return;

    // Clear previous cards before rendering new user posts
    postsGridEl.innerHTML = "";

    const list = Array.isArray(posts) ? posts : [];
    if (postsCountEl) postsCountEl.textContent = String(list.length);

    if (list.length === 0) {
      postsGridEl.innerHTML = "<p>No articles published yet.</p>";
      return;
    }

    list.forEach((post) => {
      const card = document.createElement("article");
      card.className = "article-card";

      // Support common image property names; remove broken images gracefully
      const imgSrc = post.image || post.cover || post.thumbnail || "";
      if (imgSrc) {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = post.title || "Article cover";
        img.onerror = function () {
          this.remove();
        };
        card.appendChild(img);
      }

      const title = document.createElement("h3");
      title.textContent = post.title || "Untitled Article";
      card.appendChild(title);

      postsGridEl.appendChild(card);
    });
  }

  /* =========================================================
     5. Rendering User Profile Data
     ========================================================= */
  function renderUserProfile(user) {
    showProfileView();

    const cleanHandle = (user.username || "").replace(/^@/, "");

    if (nameEl) nameEl.textContent = user.name || "Unknown User";
    if (usernameEl) usernameEl.textContent = cleanHandle ? `@${cleanHandle}` : "@username";
    if (bioEl) bioEl.textContent = user.bio || "";
    if (locationEl) locationEl.textContent = user.location || "";
    if (roleEl) roleEl.textContent = user.role || "Writer";

    // Only display avatar when a valid image URL is provided
    if (avatarEl) {
      const avatarUrl = user.avatar || "";
      if (avatarUrl) {
        avatarEl.src = avatarUrl;
        avatarEl.style.display = "block";
        avatarEl.onerror = function () {
          this.style.display = "none";
        };
      } else {
        avatarEl.style.display = "none";
      }
    }

    renderUserPosts(user.posts || user.articles || []);
  }

  /* =========================================================
     6. Extracting Target Username from URL (?user= or #username)
     ========================================================= */
  function getSearchedUsername() {
    const params = new URLSearchParams(window.location.search);
    const queryUser = params.get("user") || params.get("username") || params.get("q");

    if (queryUser && queryUser.trim()) {
      return queryUser.trim().replace(/^@/, "");
    }

    const hashVal = window.location.hash.replace(/^#/, "").trim();
    const pageSections = [
      "profile-page",
      "articles-section",
      "author-details",
      "site-footer",
      "not-found-section"
    ];

    if (hashVal && !pageSections.includes(hashVal)) {
      return hashVal.replace(/^@/, "");
    }

    return "";
  }

  /* =========================================================
     7. Fetching User Data from API (./users.json) via fetch()
     ========================================================= */
  async function loadUserFromAPI() {
    // Run profile lookup only on pages that have the profile container
    if (!profilePage) return;

    const targetUser = getSearchedUsername().toLowerCase();

    if (!targetUser) {
      hideStatus();
      return;
    }

    try {
      const response = await fetch(USERS_API_URL);

      if (!response.ok) {
        throw new Error(`Failed to fetch users data (status ${response.status})`);
      }

      const users = await response.json();
      const user = Array.isArray(users)
        ? users.find((item) => (item.username || "").toLowerCase() === targetUser)
        : null;

      if (!user) {
        showNotFound(`User "@${targetUser}" was not found (404).`);
        return;
      }

      renderUserProfile(user);
      showStatus(`Loaded profile for @${user.username} successfully.`, "success");
    } catch (error) {
      showNotFound("Unable to load profile data. Please check your connection or users.json.");
    }
  }

  /* =========================================================
     8. Initialization
     ========================================================= */
  initThemeToggle();
  loadUserFromAPI();
  window.addEventListener("hashchange", loadUserFromAPI);
});
