// Mobile navigation toggle and footer year. No other scripts on the site.
(function () {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.textContent = open ? "Close" : "Menu";
        });
    }
    // Products dropdown: click to open/close, Escape or outside click closes.
    document.querySelectorAll(".has-menu").forEach(function (item) {
        var button = item.querySelector(".menu-button");
        if (!button) return;
        button.addEventListener("click", function (event) {
            event.stopPropagation();
            var open = item.classList.toggle("is-open");
            button.setAttribute("aria-expanded", open ? "true" : "false");
        });
        document.addEventListener("click", function (event) {
            if (!item.contains(event.target)) {
                item.classList.remove("is-open");
                button.setAttribute("aria-expanded", "false");
            }
        });
        item.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                item.classList.remove("is-open");
                button.setAttribute("aria-expanded", "false");
                button.focus();
            }
        });
    });
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
})();
