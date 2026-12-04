import { getDiscountPercent, renderListWithTemplate, renderWithTemplate } from "./utils.mjs";

function discountBadge(product) {
  const percent = getDiscountPercent(product);
  if(!percent) return "";
  return `<span class="discount-badge">${percent}% off</span>`;
}

function emptyProductCartTemplate (){
  return `<p>No results</p>`
}

function productCartTemplate(product) {
  return `<li class="product-card">
            ${discountBadge(product)}
            <a href="/product_pages/?product=${product.Id}">
              <img
                src="${product.Images.PrimaryMedium}"
                alt="Image of ${product.NameWithoutBrand}"
              />
              <h3 class="card__brand">${product.Brand.Name}</h3>
              <h2 class="card__name">${product.NameWithoutBrand}</h2>
              <p class="product-card__price">$${product.FinalPrice}</p>
            </a>
            <button class="quick-view-btn" data-id="${product.Id}">Quick view</button>
          </li>`;
}

function quickViewTemplate(product) {
  return `<button class="quick-view__close" aria-label="Close quick view">&times;</button>
    <img src="${product.Images.PrimaryMedium}" alt="Image of ${product.NameWithoutBrand}" />
    <h3 class="card__brand">${product.Brand.Name}</h3>
    <h2 class="card__name">${product.NameWithoutBrand}</h2>
    <p class="quick-view__color">${product.Colors[0].ColorName}</p>
    <p class="product-card__price">$${product.FinalPrice}</p>
    <div class="quick-view__description">${product.DescriptionHtmlSimple}</div>
    <a class="quick-view__details" href="product_pages/?product=${product.Id}">See full details</a>`;
}

export default class ProductList {
  constructor(category, dataSource, listElement) {
    this.category = category;
    this.dataSource = dataSource;
    this.listElement = listElement;
    this.products = [];
    this.originalList = [];
  }

  async init(searchFunc) {
    let list = await this.dataSource.getData(this.category);
    if (searchFunc) {
      list = searchFunc(list);
    }
    this.originalList = list;
    this.renderList(list);
    this.initQuickView();
    this.initSort();
  }

  renderList(list) {
    this.products = list;

    //when the list is empty the list renders a text saying "No results"
    //instead of leave the word loading...
    if (list.length === 0) {
      renderWithTemplate(emptyProductCartTemplate(), this.listElement);
      return;
    }

    renderListWithTemplate(
      productCartTemplate,
      this.listElement,
      this.products,
      "afterbegin",
      true
    );
  }

  // sort the products by the option the user picked, then show them again
  sortProducts(sortBy) {
    const sorted = [...this.originalList];

    switch (sortBy) {
      case "name-asc":
        sorted.sort((a, b) => a.Name.localeCompare(b.Name));
        break;
      case "name-desc":
        sorted.sort((a, b) => b.Name.localeCompare(a.Name));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.FinalPrice - b.FinalPrice);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.FinalPrice - a.FinalPrice);
        break;
    }

    this.renderList(sorted);
  }

  // listen for changes on the "Sort by" dropdown
  initSort() {
    const select = document.querySelector("#sort-select");
    if (!select) return;
    select.addEventListener("change", (event) => {
      this.sortProducts(event.target.value);
    });
  }

  initQuickView() {
    // One <dialog> is shared by every product card
    this.dialog = document.createElement("dialog");
    this.dialog.classList.add("quick-view");
    document.body.appendChild(this.dialog);

    // Event delegation: a single listener on the list handles every button
    this.listElement.addEventListener("click", (event) => {
      const button = event.target.closest(".quick-view-btn");
      if (button) this.showQuickView(button.dataset.id);
    });

    // Close with the × button or by clicking the dark backdrop
    this.dialog.addEventListener("click", (event) => {
      if (
        event.target === this.dialog ||
        event.target.closest(".quick-view__close")
      ) {
        this.dialog.close();
      }
    });
  }

  showQuickView(productId) {
    const product = this.products.find((item) => item.Id === productId);
    if (!product) return;
    this.dialog.innerHTML = quickViewTemplate(product);
    this.dialog.showModal();
  }
}
