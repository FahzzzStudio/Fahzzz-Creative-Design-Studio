// Template pesan WhatsApp per layanan
const waTemplate = (service) =>
  `Halo Fahzzz Studio, saya tertarik dengan layanan ${service}. Saya ingin berdiskusi terkait kebutuhan desain saya.`;

// Nomor WhatsApp tujuan (ganti dengan nomor asli saat produksi)
const waNumber = "6281234567890";

// Handler tombol WhatsApp
document.querySelectorAll("[data-service]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const service = btn.getAttribute("data-service") || "Diskusi";
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(waTemplate(service))}`;
    window.open(url, "_blank");
  });
});

// Animasi masuk saat scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
