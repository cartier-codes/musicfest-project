const group = document.getElementById("button-group");
const buttons = Array.from(group.querySelectorAll(".pay-button"));

group.addEventListener("click", (event) => {
  const clickedBtn = event.target.closest(".pay-button");
  if (!clickedBtn || !group.contains(clickedBtn)) return;

  buttons.forEach((btn) => {
    const isSelected = btn === clickedBtn;
    btn.classList.toggle("is-selected", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  const selectedTier = clickedBtn.dataset.tier;
  console.log("Selected tier:", selectedTier);
});