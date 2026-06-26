const favoritesContainer = document.getElementById("favoritesContainer");

function displayFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  favoritesContainer.innerHTML = "";

  if (favorites.length === 0) {
    favoritesContainer.innerHTML = `
      <div class="empty-box">
        <h2>No favorites yet</h2>
        <p>Go to the catalog and save resources you like.</p>
        <a href="catalog.html" class="btn">Explore Catalog</a>
      </div>
    `;
    return;
  }

  favorites.forEach((title) => {
    const card = document.createElement("div");
    card.className = "resource-card";

    card.innerHTML = `
      <span class="badge">Saved</span>
      <h3>${title}</h3>
      <p>This resource has been added to your learning favorites.</p>
      <button class="btn" onclick="removeFavorite('${title}')">Remove</button>
    `;

    favoritesContainer.appendChild(card);
  });
}

function removeFavorite(title) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites = favorites.filter((item) => item !== title);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  displayFavorites();
}

function clearFavorites() {
  localStorage.removeItem("favorites");
  displayFavorites();
}

displayFavorites();