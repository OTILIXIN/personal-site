// year
document.getElementById("yr").textContent = new Date().getFullYear();

// mobile menu
const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");

menuBtn.addEventListener("click", () => {
  const open = navList.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

navList.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navList.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  }
});

// tabs
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => {
      item.setAttribute("aria-selected", item === tab);
    });

    document.querySelectorAll(".panel").forEach((panel) => {
      panel.hidden = panel.id !== tab.dataset.target;
    });
  });
});

// lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");

document.querySelectorAll(".gal button").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("open");
  });
});

lightbox.addEventListener("click", () => {
  lightbox.classList.remove("open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    lightbox.classList.remove("open");
  }
});

// Contact form: validates, then opens the visitor's email app.
const OWNER_EMAIL = "otilixin123@gmail.com";

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("msg").value.trim();
  const output = document.getElementById("formMsg");

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    output.style.color = "#b3261e";
    output.textContent = "Fill in your name, a valid email, and a message.";
    return;
  }

  output.style.color = "";
  output.textContent = "Opening your email app...";

  location.href =
    "mailto:" +
    OWNER_EMAIL +
    "?subject=" +
    encodeURIComponent("Message from " + name) +
    "&body=" +
    encodeURIComponent(message + "\n\nReply to: " + email);
});
