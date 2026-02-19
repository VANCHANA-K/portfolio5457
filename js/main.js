// ทำให้ลิงก์ navbar active ตามหน้าปัจจุบัน + เมนูมือถือ
(function () {
  const path = (
    location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();

  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.classList.add("active");
  });

  const btn = document.querySelector("#hamburger");
  const links = document.querySelector("#navLinks");
  if (btn && links) {
    btn.addEventListener("click", () => links.classList.toggle("open"));
    document.addEventListener("click", (e) => {
      const inside = links.contains(e.target) || btn.contains(e.target);
      if (!inside) links.classList.remove("open");
    });
  }
})();
