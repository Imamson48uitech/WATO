/**
 * WATO OFFICIAL WEBSITE — MASTER JAVASCRIPT CONTROLLER (main.js)
 * Handles Dynamic Component Loading (Header/Footer), Navigation Drawers,
 * Active Menu State, PDF Viewer Hooks, & Pitch Deck Controls.
 */

document.addEventListener("DOMContentLoaded", function () {

    // 1. DYNAMIC COMPONENT LOADER (Header & Footer)
    loadComponent("wato-header-placeholder", "header.html", initNavigationEvents);
    loadComponent("wato-footer-placeholder", "footer.html");

    // Helper function to fetch and inject HTML components
    function loadComponent(placeholderId, filePath, callback) {
        const container = document.getElementById(placeholderId);
        if (!container) return;

        fetch(filePath)
            .then(response => {
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                return response.text();
            })
            .then(htmlData => {
                container.innerHTML = htmlData;
                if (typeof callback === "function") callback();
            })
            .catch(err => {
                console.warn(`WATO Component Loader: Unable to load ${filePath}.`, err);
            });
    }

    // 2. MOBILE NAVIGATION DRAWER & ACTIVE LINK HIGHLIGHTER
    function initNavigationEvents() {
        const menuBtn = document.getElementById("wato-mobile-menu-btn");
        const mobileDrawer = document.getElementById("wato-mobile-drawer");

        if (menuBtn && mobileDrawer) {
            menuBtn.addEventListener("click", function () {
                mobileDrawer.classList.toggle("hidden");
            });
        }

        // Highlight Active Link based on URL pathname
        const currentPath = window.location.pathname.split("/").pop() || "index.html";
        const navLinks = document.querySelectorAll("nav a, #wato-mobile-drawer a");

        navLinks.forEach(link => {
            const href = link.getAttribute("href");
            if (href === currentPath) {
                link.classList.add("text-gold-400", "font-bold");
            }
        });
    }

    // 3. INTERACTIVE PITCH DECK CONTROLLER (if present on page)
    const pitchDeckContainer = document.getElementById("wato-pitch-deck");
    if (pitchDeckContainer) {
        let currentSlide = 0;
        const slides = document.querySelectorAll(".pitch-slide");
        const prevBtn = document.getElementById("deck-prev-btn");
        const nextBtn = document.getElementById("deck-next-btn");
        const slideCounter = document.getElementById("deck-slide-counter");

        function updateDeckDisplay() {
            slides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.classList.remove("slide-hidden");
                    slide.classList.add("slide-active");
                } else {
                    slide.classList.add("slide-hidden");
                    slide.classList.remove("slide-active");
                }
            });

            if (slideCounter) {
                slideCounter.textContent = `Slide ${currentSlide + 1} of ${slides.length}`;
            }
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                if (currentSlide > 0) {
                    currentSlide--;
                    updateDeckDisplay();
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                if (currentSlide < slides.length - 1) {
                    currentSlide++;
                    updateDeckDisplay();
                }
            });
        }

        // Keyboard navigation for Pitch Deck (Left / Right Arrow Keys)
        document.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft" && currentSlide > 0) {
                currentSlide--;
                updateDeckDisplay();
            } else if (e.key === "ArrowRight" && currentSlide < slides.length - 1) {
                currentSlide++;
                updateDeckDisplay();
            }
        });

        updateDeckDisplay();
    }

});
