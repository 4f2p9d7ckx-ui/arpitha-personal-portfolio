// BOTANICAL EDITORIAL — WEBSITE EFFECTS
function welcomeMessage() {
    if (document.querySelector(".welcome-toast")) return;
    const toast = document.createElement("div");
    toast.className = "welcome-toast";
    toast.innerHTML = `
        <div class="toast-icon">✦</div>
        <div class="toast-content"><strong>Welcome!</strong><p>Thank you for visiting my personal website.</p></div>
        <button class="toast-close" aria-label="Close notification">&times;</button>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 200);
    function closeToast() {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 500);
    }
    toast.querySelector(".toast-close").addEventListener("click", closeToast);
    setTimeout(() => { if (toast.isConnected) closeToast(); }, 5000);
}

document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("page-loaded");
    const mainContent = document.querySelector(".resume-container, .bio-container, .home-hero");
    if (mainContent) mainContent.classList.add("content-loaded");
    welcomeMessage();

    const sections = document.querySelectorAll(".resume-section, .bio-section, .project-card, .detail-card");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        sections.forEach(section => {
            section.classList.add("reveal");
            observer.observe(section);
        });
    } else {
        sections.forEach(section => section.classList.add("visible"));
    }

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav a").forEach(link => {
        if (link.getAttribute("href") === currentPage) link.classList.add("active");
    });
});
