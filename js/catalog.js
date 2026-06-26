const resources = [
  {
    title: "Frontend Mastery",
    category: "Frontend",
    level: "Beginner",
    duration: "4 Weeks",
    rating: "4.8",
    instructor: "Aarav Mehta",
    students: "1,250",
    description: "Learn HTML, CSS, JavaScript, responsive design, and frontend basics."
  },
  {
    title: "JavaScript Projects",
    category: "Frontend",
    level: "Intermediate",
    duration: "5 Weeks",
    rating: "4.7",
    instructor: "Neha Sharma",
    students: "980",
    description: "Build interactive projects using DOM manipulation and browser storage."
  },
  {
    title: "Backend API Basics",
    category: "Backend",
    level: "Intermediate",
    duration: "5 Weeks",
    rating: "4.6",
    instructor: "Rohit Menon",
    students: "860",
    description: "Understand APIs, server logic, routes, and database connection concepts."
  },
  {
    title: "UI/UX Design Sprint",
    category: "Design",
    level: "Beginner",
    duration: "3 Weeks",
    rating: "4.9",
    instructor: "Ishita Rao",
    students: "1,540",
    description: "Learn wireframes, color systems, typography, and clean interface design."
  },
  {
    title: "DevOps Starter",
    category: "DevOps",
    level: "Beginner",
    duration: "4 Weeks",
    rating: "4.5",
    instructor: "Kavin Raj",
    students: "730",
    description: "Learn Git, GitHub, deployment, hosting, and basic CI/CD workflow."
  },
  {
    title: "Data Analytics Basics",
    category: "Data",
    level: "Beginner",
    duration: "6 Weeks",
    rating: "4.8",
    instructor: "Maya Iyer",
    students: "1,320",
    description: "Explore Excel, charts, dashboards, and basic data storytelling."
  },
  {
    title: "Full Stack Capstone",
    category: "Full Stack",
    level: "Advanced",
    duration: "8 Weeks",
    rating: "5.0",
    instructor: "Aditya Nair",
    students: "2,100",
    description: "Build a complete project with frontend, backend planning, and deployment."
  },
  {
    title: "Cloud Deployment Guide",
    category: "DevOps",
    level: "Intermediate",
    duration: "3 Weeks",
    rating: "4.6",
    instructor: "Priya Krishnan",
    students: "910",
    description: "Learn Netlify, Vercel, Render, deployment builds, and hosting workflow."
  },
  {
    title: "Product Design Basics",
    category: "Design",
    level: "Beginner",
    duration: "4 Weeks",
    rating: "4.7",
    instructor: "Meera Das",
    students: "1,050",
    description: "Understand product thinking, user journey, layout planning, and UX flows."
  }
];

const container = document.getElementById("resourceContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

function getDurationNumber(duration) {
  return Number(duration.split(" ")[0]);
}

function renderResources(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No resources found.</p>";
    return;
  }

  list.forEach((resource, index) => {
    const card = document.createElement("div");
    card.className = "resource-card";

    card.innerHTML = `
      <span class="badge">${resource.category}</span>
      <h3>${resource.title}</h3>
      <p>${resource.description}</p>

      <div class="card-meta">
        <span>${resource.level}</span>
        <span>${resource.duration}</span>
        <span>⭐ ${resource.rating}</span>
      </div>

      <p class="small-text">Instructor: ${resource.instructor}</p>
      <p class="small-text">${resource.students} learners enrolled</p>

      <div class="card-actions">
        <button class="btn" onclick="openModal(${index})">View Details</button>
        <button class="btn secondary" onclick="saveFavorite('${resource.title}')">❤️</button>
      </div>
    `;

    container.appendChild(card);
  });
}

function filterResources() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortFilter ? sortFilter.value : "default";

  let filtered = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(searchText) ||
      resource.description.toLowerCase().includes(searchText) ||
      resource.category.toLowerCase().includes(searchText) ||
      resource.instructor.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" || resource.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (selectedSort === "rating") {
    filtered.sort((a, b) => Number(b.rating) - Number(a.rating));
  }

  if (selectedSort === "duration") {
    filtered.sort((a, b) => getDurationNumber(a.duration) - getDurationNumber(b.duration));
  }

  renderResources(filtered);
}

function openModal(index) {
  const resource = resources[index];

  saveRecentlyViewed(resource.title);

  document.getElementById("modalTitle").textContent = resource.title;
  document.getElementById("modalCategory").textContent = resource.category;
  document.getElementById("modalDescription").textContent = resource.description;
  document.getElementById("modalInstructor").textContent = resource.instructor;
  document.getElementById("modalDuration").textContent = resource.duration;
  document.getElementById("modalLevel").textContent = resource.level;
  document.getElementById("modalRating").textContent = "⭐ " + resource.rating;
  document.getElementById("modalStudents").textContent = resource.students + " learners";

  document.getElementById("courseModal").classList.add("show-modal");
}

function closeModal() {
  document.getElementById("courseModal").classList.remove("show-modal");
}

function saveRecentlyViewed(title) {
  let viewed = JSON.parse(localStorage.getItem("recentlyViewed")) || [];

  viewed = viewed.filter((item) => item !== title);
  viewed.unshift(title);
  viewed = viewed.slice(0, 3);

  localStorage.setItem("recentlyViewed", JSON.stringify(viewed));
}

function saveFavorite(title) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (!favorites.includes(title)) {
    favorites.push(title);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert(title + " saved to favorites!");
  } else {
    alert(title + " is already saved.");
  }
}

searchInput.addEventListener("input", filterResources);
categoryFilter.addEventListener("change", filterResources);

if (sortFilter) {
  sortFilter.addEventListener("change", filterResources);
}

renderResources(resources);