const favoriteCount = document.getElementById("favoriteCount");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const recentBox = document.getElementById("recentlyViewedBox");

// ---------- Favorites & Progress ----------
const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
const recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) || [];

const totalResources = 9;
const count = favorites.length;
const progress = Math.min(Math.round((count / totalResources) * 100), 100);

favoriteCount.textContent = count;
progressFill.style.width = progress + "%";
progressText.textContent = progress + "% Completed";

// ---------- Recently Viewed ----------
if (recentBox) {
  if (recentlyViewed.length === 0) {
    recentBox.innerHTML = `
      <div class="recent-item">
        No courses viewed yet.
      </div>
    `;
  } else {
    recentBox.innerHTML = "";

    recentlyViewed.forEach((course) => {
      recentBox.innerHTML += `
        <div class="recent-item">
          👀 ${course}
        </div>
      `;
    });
  }
}

// ---------- Learning Progress Chart ----------
const progressCtx = document.getElementById("progressChart");

if (progressCtx) {
  new Chart(progressCtx, {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [{
        label: "Learning Hours",
        data: [1, 2, 3, 2, 4, 5, 4],
        borderColor: "#0F766E",
        backgroundColor: "rgba(15,118,110,0.2)",
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

// ---------- Category Distribution ----------
const categoryCtx = document.getElementById("categoryChart");

if (categoryCtx) {
  new Chart(categoryCtx, {
    type: "doughnut",
    data: {
      labels: [
        "Frontend",
        "Backend",
        "Design",
        "DevOps"
      ],
      datasets: [{
        data: [35, 25, 20, 20],
        backgroundColor: [
          "#0F766E",
          "#F59E0B",
          "#4F46E5",
          "#EF4444"
        ]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom"
        }
      }
    }
  });
}