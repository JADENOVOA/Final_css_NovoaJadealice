const products = [
  { id: 1, name: "Laptop Pro 14\"",     cat: "Laptops",    old: 3999, price: 3499, stock: 8,  img: "img/laptop.png" },
  { id: 2, name: "Laptop Gamer X", cat: "Laptops", old: 4900, price: 4590, stock: 2, img: "img/laptop02.png" },
  { id: 3, name: "Smartphone Nova 5G",  cat: "Celulares",  old: 1999, price: 1599, stock: 15, img: "img/celular02.png" },
  { id: 4, name: "Smartphone Lite",     cat: "Celulares",  old: 899,  price: 749,  stock: 0,  img: "img/celular.png" },
  { id: 5, name: "Audífonos BT",        cat: "Accesorios", old: 220,  price: 169,  stock: 30, img: "img/accesorio.png" },
  { id: 6, name: "Mouse Inalámbrico",   cat: "Accesorios", old: 99,   price: 79,   stock: 3,  img: "img/accesorio02.png" },
];

let cart = 0;

const grid       = document.getElementById("grid");
const empty      = document.getElementById("empty");
const cartCount  = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const priceRange = document.getElementById("priceRange");
const priceLabel = document.getElementById("priceLabel");
const toastEl    = document.getElementById("cartToast");
const toastMsg   = document.getElementById("toastMsg");
const toast      = bootstrap.Toast.getOrCreateInstance(toastEl);

function stockBadge(stock) {
  if (stock === 0) return `<span class="badge text-bg-danger">Agotado</span>`;
  if (stock <= 3)  return `<span class="badge text-bg-warning">¡Quedan ${stock}!</span>`;
  return `<span class="badge text-bg-success">Stock: ${stock}</span>`;
}

function render(list) {
  grid.innerHTML = list.map(p => `
    <div class="col">
      <article class="card h-100 shadow-sm product-card">
       <div class="ratio ratio-1x1 skeleton">
  <img src="${p.img}" alt="${p.name}" loading="lazy">
</div>
        <div class="card-body d-flex flex-column">
          <div class="mb-2">${stockBadge(p.stock)}</div>
          <h3 class="h6 card-title">${p.name}</h3>
          <div class="mb-3">
            <span class="price-old">S/ ${p.old}</span>
            <span class="price-new ms-2">S/ ${p.price}</span>
          </div>
          <button class="btn btn-primary btn-add mt-auto" data-name="${p.name}" ${p.stock === 0 ? "disabled" : ""}>
            ${p.stock === 0 ? "Sin stock" : "Añadir al Carrito"}
          </button>
        </div>
      </article>
    </div>`).join("");

  empty.classList.toggle("d-none", list.length > 0);

grid.querySelectorAll(".skeleton img").forEach(img => {
  const done = () => img.parentElement.classList.add("loaded");
  if (img.complete) done();
  else { img.addEventListener("load", done); img.addEventListener("error", done); }
});
}

function applyFilters() {
  const text = searchInput.value.trim().toLowerCase();
  const cat  = document.querySelector('input[name="cat"]:checked').value;
  const max  = Number(priceRange.value);

  render(products.filter(p =>
    p.name.toLowerCase().includes(text) &&
    (cat === "all" || p.cat === cat) &&
    p.price <= max
  ));
}

document.getElementById("searchForm").addEventListener("submit", e => { e.preventDefault(); applyFilters(); });
searchInput.addEventListener("input", applyFilters);
document.querySelectorAll('input[name="cat"]').forEach(r => r.addEventListener("change", applyFilters));
priceRange.addEventListener("input", () => { priceLabel.textContent = priceRange.value; applyFilters(); });
grid.addEventListener("click", e => {
  const btn = e.target.closest(".btn-add");
  if (!btn) return;
  btn.classList.remove("pulse");
  void btn.offsetWidth;         
  btn.classList.add("pulse");
  cart++;
  cartCount.textContent = cart;
  cartCount.classList.remove("bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("bump");
  toastMsg.textContent = `"${btn.dataset.name}" se añadió al carrito.`;
  toast.show();
});

applyFilters();