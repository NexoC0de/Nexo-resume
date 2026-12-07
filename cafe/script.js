const buttons = document.querySelectorAll(".seg");
const sliders = document.querySelectorAll(".slider");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    buttons.forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    sliders.forEach(function (s) {
      s.hidden = true;
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById(btn.dataset.target).hidden = false;
  });
});

document.querySelectorAll(".arrow").forEach(function (arrow) {
  arrow.addEventListener("click", function () {
    const slider = document.querySelector(".slider:not([hidden])");
    const step = 240;
    slider.scrollBy({
      left: arrow.dataset.dir === "next" ? -step : step,
      behavior: "smooth"
    });
  });
});

/* ---------- صفحه رزرو ---------- */
const form = document.getElementById("rf");

if (form) {
  const nf = new Intl.NumberFormat("fa-IR");

  function fill(id, items) {
    const select = document.getElementById(id);
    items.forEach(function (text) {
      const option = document.createElement("option");
      option.textContent = text;
      select.appendChild(option);
    });
  }

  const days = [];
  const dayFormat = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const prefix = i === 0 ? "امروز، " : i === 1 ? "فردا، " : "";
    days.push(prefix + dayFormat.format(d));
  }

  const times = [];
  for (let h = 8; h <= 22; h++) {
    times.push(nf.format(h) + ":" + nf.format(0) + nf.format(0));
  }

  const guests = [];
  for (let g = 1; g <= 8; g++) {
    guests.push(nf.format(g) + " نفر");
  }

  fill("day", days);
  fill("time", times);
  fill("guests", guests);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const day = document.getElementById("day").value;
    const time = document.getElementById("time").value;
    const people = document.getElementById("guests").value;
    const ok = document.getElementById("ok");
    ok.textContent =
      "ثبت شد، " + name + "! " + day + "، ساعت " + time + "، برای " + people + ". منتظرتونیم. (نسخه نمایشی؛ در پروژه واقعی این پیام به تلگرام یا واتساپ کافه می‌رسد.)";
    ok.hidden = false;
  });
}/* ---------- صفحه تماس ---------- */
const copyBtn = document.getElementById("copy");

if (copyBtn) {
  copyBtn.addEventListener("click", function () {
    const text = document.getElementById("address").textContent.trim();
    const hint = document.getElementById("copied");
    if (!navigator.clipboard) {
      hint.textContent = "نشد، آدرس رو دستی کپی کن.";
      return;
    }
    navigator.clipboard.writeText(text).then(
      function () {
        hint.textContent = "آدرس کپی شد ✓";
      },
      function () {
        hint.textContent = "نشد، آدرس رو دستی کپی کن.";
      }
    );
  });
}