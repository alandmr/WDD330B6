import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";
import { setUpSearch, useSearch } from "./search";
import {
  getParam,
  loadHeaderFooter,
  renderCartItemsCount,
  Breadcrumb,
  capitalizeFirstLetter,
} from "./utils.mjs";

document.addEventListener("DOMContentLoaded", async () => {
  //loads header and footer elements dinamically
  await loadHeaderFooter();
  setUpSearch();
  //renders the number of items in the cart
  renderCartItemsCount();

  const products = await dataSource.getData(category);
  Breadcrumb([
    {
      label: `${capitalizeFirstLetter(category)} → (${products.length} items)`,
    },
  ]);
  const productName = getParam("name");

  if (productName) {
    await productList.init((list) => useSearch(productName, list));
  } else {
    await productList.init();
  }
});

const category = getParam("category");
const categoryTitle = document.getElementById("category");
categoryTitle.textContent = category;

const element = document.querySelector(".product-list");
const dataSource = new ProductData(category);
const productList = new ProductList(category, dataSource, element);
