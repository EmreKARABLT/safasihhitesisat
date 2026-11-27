const variantTabs = Array.from(document.querySelectorAll('[role="tab"]'));
const variantPanel = document.getElementById("preview");
const variantTitle = document.getElementById("variant-title");
const variantCaption = document.getElementById("variant-caption");
const variantNav = document.querySelector('[role="tablist"]');

function selectVariant(tab, moveFocus) {
  variantTabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });

  variantPanel.dataset.variant = tab.dataset.variant;
  variantPanel.dataset.layout = tab.dataset.layout;
  variantPanel.setAttribute("aria-labelledby", tab.id);
  variantTitle.textContent = tab.textContent.trim();
  variantCaption.textContent = tab.dataset.caption;
  document.title = `${tab.textContent.trim()} · BagTesisat tasarım laboratuvarı`;

  if (moveFocus) {
    tab.focus();
    variantNav.scrollLeft = tab.offsetLeft - variantNav.offsetLeft - (variantNav.clientWidth - tab.clientWidth) / 2;
  }
}

variantTabs.forEach((tab) => {
  tab.addEventListener("click", () => selectVariant(tab, false));
});

variantNav.addEventListener("keydown", (event) => {
  const activeIndex = variantTabs.indexOf(document.activeElement);
  let nextIndex = activeIndex;

  if (event.key === "ArrowRight") nextIndex = (activeIndex + 1) % variantTabs.length;
  else if (event.key === "ArrowLeft") nextIndex = (activeIndex - 1 + variantTabs.length) % variantTabs.length;
  else if (event.key === "Home") nextIndex = 0;
  else if (event.key === "End") nextIndex = variantTabs.length - 1;
  else return;

  event.preventDefault();
  selectVariant(variantTabs[nextIndex], true);
});
