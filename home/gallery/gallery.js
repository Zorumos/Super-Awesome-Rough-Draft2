function goHome() {
  window.location.href = "../home.html";
}

/* Fade-in on scroll */
const chapters = document.querySelectorAll(".chapter");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 },
);

chapters.forEach((ch) => {
  observer.observe(ch);

  ch.onclick = () => {
    document.body.style.opacity = "0";
    setTimeout(() => {
      window.location.href = ch.getAttribute("data-target");
    }, 300);
  };
});
