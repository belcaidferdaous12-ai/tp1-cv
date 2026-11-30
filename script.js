
    const boutonTheme = document.getElementById("theme-toggle");

    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark-theme");
      boutonTheme.textContent = "Mode clair";
    }

    boutonTheme.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");

      if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        boutonTheme.textContent = "Mode clair";
      } else {
        localStorage.setItem("theme", "light");
        boutonTheme.textContent = "Thème sombre";
      }
    });
  