
document.addEventListener("DOMContentLoaded", async function () {
    try {
        // Load Navbar
        const navbarResponse = await fetch("components/navbar.html");

        if (!navbarResponse.ok) {
            throw new Error("Navbar could not be loaded.");
        }

        const navbarHTML = await navbarResponse.text();

        document.getElementById("navbar-placeholder").innerHTML = navbarHTML;

        // Load Footer
        const footerResponse = await fetch("components/footer.html");

        if (!footerResponse.ok) {
            throw new Error("Footer could not be loaded.");
        }

        const footerHTML = await footerResponse.text();

        document.getElementById("footer-placeholder").innerHTML = footerHTML;

        // Set active navigation link
        const currentPage =
            window.location.pathname.split("/").pop() || "index.html";

        document.querySelectorAll(".nav-links a, .mobile-nav a").forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === currentPage
            );
        });

        // Set current year
        const year = document.getElementById("year");

        if (year) {
            year.textContent = new Date().getFullYear();
        }

        // Notify script.js that components are loaded
        document.dispatchEvent(new Event("componentsLoaded"));

    } catch (error) {
        console.error("Component loading error:", error);
    }
});
