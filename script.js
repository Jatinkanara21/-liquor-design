// =========================================
// Dynamic Theme Switcher & Animations
// =========================================

const themes = [
    { id: 1, name: "Gold Premium", bg: "#FFFFFF", darkBg: "#0A0A0A", accent: "#D4AF37", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 2, name: "Midnight Obsidian", bg: "#0C0C0C", darkBg: "#050505", accent: "#D4AF37", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 3, name: "Navy Elegance", bg: "#0A192F", darkBg: "#020C1B", accent: "#64FFDA", secondary: "#D4AF37", text: "#FFFFFF", isDark: true },
    { id: 4, name: "Champagne Pearl", bg: "#FDFBF7", darkBg: "#2D2D2D", accent: "#A67B5B", secondary: "#332219", text: "#1A1A1A", isDark: false },
    { id: 5, name: "Emerald Sage", bg: "#061A14", darkBg: "#020A08", accent: "#52B788", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 6, name: "Rose Blush", bg: "#FDF3F5", darkBg: "#1A1115", accent: "#ECA1AC", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 7, name: "Neon Cypher", bg: "#05050A", darkBg: "#000000", accent: "#00E5FF", secondary: "#FF007F", text: "#FFFFFF", isDark: true },
    { id: 8, name: "Slate Blue", bg: "#FFFFFF", darkBg: "#101620", accent: "#708090", secondary: "#D4AF37", text: "#1A1A1A", isDark: false },
    { id: 9, name: "Lavender Silk", bg: "#F9F5FF", darkBg: "#1A0826", accent: "#9370DB", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 10, name: "Deep Ruby", bg: "#1A0507", darkBg: "#0A0203", accent: "#DC143C", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 11, name: "Teal Breeze", bg: "#041F1E", darkBg: "#02100F", accent: "#00E5E5", secondary: "#D4AF37", text: "#FFFFFF", isDark: true },
    { id: 12, name: "Plum Satin", bg: "#140114", darkBg: "#0A000A", accent: "#DDA0DD", secondary: "#D4AF37", text: "#FFFFFF", isDark: true },
    { id: 13, name: "Mint Frost", bg: "#F5FFF9", darkBg: "#0B1A12", accent: "#2E8B57", secondary: "#333333", text: "#1A1A1A", isDark: false },
    { id: 14, name: "Charcoal Mist", bg: "#1A1B1E", darkBg: "#0F1012", accent: "#007BFF", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 15, name: "Amber Whiskey", bg: "#140B02", darkBg: "#0A0501", accent: "#FF8C00", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 16, name: "Sky Azure", bg: "#F0F8FF", darkBg: "#051624", accent: "#007FFF", secondary: "#D4AF37", text: "#1A1A1A", isDark: false },
    { id: 17, name: "Lilac Whisper", bg: "#F8F0FA", darkBg: "#140F1A", accent: "#C8A2C8", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 18, name: "Olive Grove", bg: "#FFFFFF", darkBg: "#12140D", accent: "#808000", secondary: "#D4AF37", text: "#1A1A1A", isDark: false },
    { id: 19, name: "Tuscan Sun", bg: "#FFFBF2", darkBg: "#1C1507", accent: "#FFA500", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 20, name: "Silver Frost", bg: "#F5F5F5", darkBg: "#171B1C", accent: "#696969", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 21, name: "Peacock Velvet", bg: "#011214", darkBg: "#000A0B", accent: "#00BCD4", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 22, name: "Burgundy Silk", bg: "#110004", darkBg: "#070002", accent: "#FF1493", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 23, name: "Pearl Oyster", bg: "#FFFEE0", darkBg: "#1E1A17", accent: "#D4AF37", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 24, name: "Forest Fern", bg: "#040D04", darkBg: "#010501", accent: "#7FFF00", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 25, name: "Ocean Spray", bg: "#011012", darkBg: "#000809", accent: "#00FFFF", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 26, name: "Marigold Glow", bg: "#FFFBF0", darkBg: "#1C1103", accent: "#FF8C00", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 27, name: "Vibes Pink", bg: "#0D0106", darkBg: "#050002", accent: "#FF1493", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 28, name: "Mocha Swirl", bg: "#FDF5E6", darkBg: "#1C1107", accent: "#8B4513", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false },
    { id: 29, name: "Midnight Blue", bg: "#02020D", darkBg: "#010106", accent: "#4169E1", secondary: "#FFFFFF", text: "#FFFFFF", isDark: true },
    { id: 30, name: "Platinum Ice", bg: "#EAEFF2", darkBg: "#0D1117", accent: "#2F353A", secondary: "#1A1A1A", text: "#1A1A1A", isDark: false }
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
    const theme = themes.find(t => t.id === id) || themes[0];
    const root = document.documentElement;
    const body = document.body;

    root.style.setProperty('--bg-color', theme.bg);
    root.style.setProperty('--text-color', theme.text);
    root.style.setProperty('--accent-color', theme.accent);
    root.style.setProperty('--secondary-color', theme.secondary || theme.accent);
    root.style.setProperty('--dark-bg', theme.darkBg || '#000000');

    // Dynamic surfaces based on theme type (Dark/Light)
    if (theme.isDark) {
        root.style.setProperty('--glass-bg', 'rgba(0, 0, 0, 0.7)');
        root.style.setProperty('--surface-bg', 'rgba(255, 255, 255, 0.05)');
        root.style.setProperty('--surface-accent', 'rgba(255, 255, 255, 0.08)');
        root.style.setProperty('--border-color', 'rgba(255, 255, 255, 0.08)');
        body.classList.add('theme-dark');
    } else {
        root.style.setProperty('--glass-bg', 'rgba(255, 255, 255, 0.85)');
        root.style.setProperty('--surface-bg', 'rgba(0, 0, 0, 0.03)');
        root.style.setProperty('--surface-accent', 'rgba(0, 0, 0, 0.05)');
        root.style.setProperty('--border-color', 'rgba(0, 0, 0, 0.08)');
        body.classList.remove('theme-dark');
    }

    root.style.setProperty('--accent-rgb', hexToRgb(theme.accent));

    localStorage.setItem("selectedTheme", id);

    // Optional: Flash overlay for transition effect
    const overlay = document.querySelector(".theme-transition-overlay");
    if (overlay) {
        overlay.style.opacity = "1";
        setTimeout(() => { overlay.style.opacity = "0"; }, 300);
    }
}

function hexToRgb(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : "212, 175, 55";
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
