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

export function useSearch(productName, list) {
  const searchTitle = document.querySelector("#search-title span");
  searchTitle.textContent = productName;
  document.querySelector("#search-title").classList.remove("hide");

  const searchResult = list.filter(product =>
    product.Name.toLowerCase().includes(productName) ||
    product.Brand.Name.toLowerCase().includes(productName)
  );

  return searchResult;
}
