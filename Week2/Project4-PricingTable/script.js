const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");
const prices = document.querySelectorAll(".price");

monthlyBtn.onclick = () => {
  monthlyBtn.classList.add("active");
  yearlyBtn.classList.remove("active");

  prices.forEach((price) => {
    price.innerHTML = `$${price.dataset.month} <span>/month</span>`;
  });
};

yearlyBtn.onclick = () => {
  yearlyBtn.classList.add("active");
  monthlyBtn.classList.remove("active");

  prices.forEach((price) => {
    price.innerHTML = `$${price.dataset.year} <span>/year</span>`;
  });
};

// Highlight selected plan
document.querySelectorAll(".select-plan").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".pricing-card").forEach((card) => {
      card.classList.remove("featured");
    });
    btn.closest(".pricing-card").classList.add("featured");
  };
});
