const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const themeToggle = document.getElementById("themeToggle");

// Theme
function loadTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) {
      themeToggle.textContent = "☀️";
    }
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}

loadTheme();

// Contact Form
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "Thank you! Your message has been received.";
    contactForm.reset();
  });
}

// Animated Counters
const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  const target = Number(counter.getAttribute("data-target"));
  let count = 0;
  const speed = Math.ceil(target / 90);

  function updateCounter() {
    count += speed;

    if (count < target) {
      counter.textContent = count;
      requestAnimationFrame(updateCounter);
    } else {
      if (counter.classList.contains("percent-counter")) {
        counter.textContent = target + "%";
      } else {
        counter.textContent = target + "+";
      }
    }
  }

  updateCounter();
});