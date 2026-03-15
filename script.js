// =========================================
// Dynamic Theme Switcher & Animations
// =========================================

const themes = [
    { id: 1, name: "Black Luxury", bg: "#0B0B0B", accent: "#D4AF37", secondary: "#2B2B2B", text: "#F5F5F5" },
    { id: 2, name: "Burgundy Wine", bg: "#4B0F19", accent: "#C9A227", secondary: "#7B1E3D", text: "#FFF8E7" },
    { id: 3, name: "Navy Premium", bg: "#0A1F44", accent: "#B87333", secondary: "#1E3A5F", text: "#FFFFFF" },
    { id: 4, name: "Whiskey Amber", bg: "#1C1C1C", accent: "#FFBF00", secondary: "#5C4033", text: "#EAEAEA" },
    { id: 5, name: "Dark Green Distillery", bg: "#0F3D2E", accent: "#C9A227", secondary: "#2E7D32", text: "#F5F5DC" },
    { id: 6, name: "Matte Black & Bronze", bg: "#121212", accent: "#CD7F32", secondary: "#333333", text: "#FAF9F6" },
    { id: 7, name: "Purple Luxury Vodka", bg: "#2B0A3D", accent: "#B76E79", secondary: "#4A148C", text: "#FFFFFF" },
    { id: 8, name: "Coffee Barrel Theme", bg: "#3B2F2F", accent: "#D4AF37", secondary: "#6F4E37", text: "#F4E1C1" },
    { id: 9, name: "Midnight Club", bg: "#191970", accent: "#FFB300", secondary: "#0D47A1", text: "#E3F2FD" },
    { id: 10, name: "Crimson Bar", bg: "#000000", accent: "#990000", secondary: "#C0C0C0", text: "#FFFFFF" },
    { id: 11, name: "Champagne Gold", bg: "#2D2D2D", accent: "#F7E7CE", secondary: "#C0C0C0", text: "#FFFFFF" },
    { id: 12, name: "Teal Cocktail", bg: "#0F172A", accent: "#14B8A6", secondary: "#0EA5E9", text: "#F8FAFC" },
    { id: 13, name: "Neon Night Bar", bg: "#0F0F0F", accent: "#FF2E63", secondary: "#08D9D6", text: "#EAEAEA" },
    { id: 14, name: "Vintage Distillery", bg: "#2C1810", accent: "#C6A664", secondary: "#8B7355", text: "#F5F5DC" },
    { id: 15, name: "Royal Blue Premium", bg: "#0D1B2A", accent: "#E0A800", secondary: "#415A77", text: "#FFFFFF" },
    { id: 16, name: "Emerald Luxury", bg: "#022F2F", accent: "#D4AF37", secondary: "#006D5B", text: "#F0FDF4" },
    { id: 17, name: "Sunset Rum", bg: "#1F2937", accent: "#F97316", secondary: "#B45309", text: "#F9FAFB" },
    { id: 18, name: "Arctic Vodka", bg: "#0F172A", accent: "#38BDF8", secondary: "#94A3B8", text: "#FFFFFF" },
    { id: 19, name: "Luxury Black Red", bg: "#111111", accent: "#E11D48", secondary: "#6B7280", text: "#F9FAFB" },
    { id: 20, name: "Golden Barrel", bg: "#1A1A1A", accent: "#FFD700", secondary: "#8B6F47", text: "#FAF9F6" },
    { id: 21, name: "Rose Gold Quartz", bg: "#1A1115", accent: "#B76E79", secondary: "#4A2A35", text: "#FDF5F6" },
    { id: 22, name: "Midnight Aurora", bg: "#051025", accent: "#00D2D3", secondary: "#0A2E5C", text: "#E0F7FA" },
    { id: 23, name: "Platinum Ice", bg: "#0D1117", accent: "#E2E8F0", secondary: "#1F2937", text: "#F8FAFC" },
    { id: 24, name: "Dark Chocolate Truffle", bg: "#1C1310", accent: "#D4AF37", secondary: "#4E342E", text: "#FFF5EC" },
    { id: 25, name: "Emerald Jade", bg: "#002B1B", accent: "#50C878", secondary: "#004B32", text: "#EAFDEF" },
    { id: 26, name: "Vintage Leather", bg: "#241812", accent: "#B87333", secondary: "#5D4037", text: "#FBE9E7" },
    { id: 27, name: "Sapphire Star", bg: "#08132A", accent: "#4488FF", secondary: "#12264F", text: "#E6F0FF" },
    { id: 28, name: "Golden Olive", bg: "#181C14", accent: "#9BA859", secondary: "#2C3322", text: "#F2F5E8" },
    { id: 29, name: "Black Ruby", bg: "#0C0204", accent: "#9B111E", secondary: "#2A040A", text: "#FFE6E6" },
    { id: 30, name: "Crystal Silver", bg: "#1A1D20", accent: "#BAC4C8", secondary: "#343A40", text: "#F8F9FA" }
];

document.addEventListener("DOMContentLoaded", () => {
    setupThemeSwitcher();
    setupMobileMenu();
    setupAnimations();
    setupCart();
    setupStickyHeader();
});

function setupThemeSwitcher() {
    const themeBtn = document.getElementById("theme-btn");
    const sidebar = document.getElementById("theme-sidebar");
    const closeBtn = document.getElementById("close-sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    const themeList = document.querySelector(".theme-list");

    // Toggle Sidebar
    themeBtn.addEventListener("click", () => {
        sidebar.classList.add("active");
        overlay.classList.add("active");
    });

    const closeSidebar = () => {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
    };

    closeBtn.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);

    // Populate List
    themes.forEach(theme => {
        const li = document.createElement("li");
        li.className = "theme-item";
        li.innerHTML = `
            <div class="theme-color-dots">
                <div class="dot" style="background-color: ${theme.bg}" title="Background"></div>
                <div class="dot" style="background-color: ${theme.accent}" title="Primary"></div>
                ${theme.secondary ? `<div class="dot" style="background-color: ${theme.secondary}" title="Secondary"></div>` : ''}
                <div class="dot" style="background-color: ${theme.text}" title="Text"></div>
            </div>
            <div class="theme-name">${theme.name}</div>
        `;
        li.addEventListener("click", () => {
            applyTheme(theme.id);
            closeSidebar();
        });
        themeList.appendChild(li);
    });

    // Load saved theme
    const savedTheme = localStorage.getItem("selectedTheme") || 1;
    applyTheme(parseInt(savedTheme));
}

function applyTheme(id) {
    const body = document.body;
    // Remove all theme classes
    body.className = body.className.split(" ").filter(c => !c.startsWith("theme-")).join(" ");
    // Add new
    body.classList.add(`theme-${id}`);
    localStorage.setItem("selectedTheme", id);

    // Optional: Flash overlay for transition effect
    const overlay = document.querySelector(".theme-transition-overlay");
    overlay.style.opacity = "1";
    setTimeout(() => { overlay.style.opacity = "0"; }, 300);
}

/* Intersection Observer for reveal animations */
function setupAnimations() {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
}

/* --- Mobile Menu Overlay Toggle --- */
function setupMobileMenu() {
    const burgerBtn = document.getElementById("burger-btn");
    const closeMenu = document.getElementById("close-menu");
    const mobileMenu = document.getElementById("mobile-menu");
    const menuLinks = document.querySelectorAll(".mobile-nav a");

    if (burgerBtn && mobileMenu) {
        burgerBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("active");
            burgerBtn.classList.toggle("active");
        });

        const closeMobileMenu = () => {
            mobileMenu.classList.remove("active");
            burgerBtn.classList.remove("active");
        };

        // Close menu when a link is clicked
        menuLinks.forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });
    }
}
/* --- Shopping Cart Counter --- */
let cartCount = 0;
function setupCart() {
    const addBtns = document.querySelectorAll(".add-btn");
    const badge = document.querySelector(".cart-badge");

    addBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            cartCount++;
            if (badge) {
                badge.innerText = cartCount;
                badge.classList.add("bump");
                setTimeout(() => badge.classList.remove("bump"), 300);
            }
        });
    });
}

/* --- Sticky Header Animation --- */
function setupStickyHeader() {
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}
