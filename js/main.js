
document.addEventListener("DOMContentLoaded", () => {

  const nav = document.getElementById("site-nav");

  const pages = [
    ["Home", "index.html"],
    ["Features", "features.html"],
    ["About", "about.html"],
    ["Changelog", "changelog.html"],
    ["Support", "support.html"]
  ];

  const currentPage =
    location.pathname.split("/").pop() || "index.html";

  if (nav) {
    nav.innerHTML = `
      <a class="brand" href="index.html"
         style="text-decoration:none;color:white;">
        <div class="logo">V</div>
        VELORA
      </a>

      <button class="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded="false">
        ☰
      </button>

      <div class="nav-menu">
        ${pages.map(([name, file]) => `
          <a href="${file}"
             class="${currentPage === file ? "active" : ""}">
             ${name}
          </a>
        `).join("")}

        <a href="download.html"
           class="download-link">
          Download
        </a>
      </div>
    `;

    const toggle = nav.querySelector(".menu-toggle");
    const menu = nav.querySelector(".nav-menu");

    toggle.addEventListener("click", () => {
      const opened = menu.classList.toggle("show");

      toggle.setAttribute("aria-expanded", opened);
      toggle.textContent = opened ? "✕" : "☰";
    });

    // Close menu after selecting a page
    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("show");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target)) {
        menu.classList.remove("show");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });
  }

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      const target = document.querySelector(
        this.getAttribute("href")
      );

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  console.log("VELORA Website is ready.");
});
