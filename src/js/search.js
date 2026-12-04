import { getParam } from "./utils.mjs";

function autoSelectOption(opts, value) {
  opts.forEach(opt => {
    if (opt.value === value) {
      opt.setAttribute("selected", "");
      }
  })
}

export function setUpSearch() {
  const category = getParam("category");
  const productName = getParam("name");
  const searchIcon = document.querySelector("#search-button");
  const closeIcon = document.querySelector("#search-dialog-close");
  const searchDialog = document.querySelector("#search-dialog");
  const productNameEl = document.querySelector("#name");
  const categoryOptions = document.querySelectorAll("#category option");

  if (productName) {
    productNameEl.value = productName;
  }

  //auto select current category
  autoSelectOption(categoryOptions, category)

  //events
  searchIcon.addEventListener("click", () => searchDialog.showModal());
  closeIcon.addEventListener("click", () => searchDialog.close());
}
