//Products and Categories
const products = [
    { name: "NVIDIA RTX 4070", cat: "Grafikkort", info: "12 GB GDDR6X", price: 4999, stock: true },
    { name: "AMD Radeon RX 7800 XT", cat: "Grafikkort", info: "16 GB GDDR6", price: 4399, stock: false },
    { name: "Intel Core i7 13700K", cat: "Processorer", info: "16 kerner, 5,4 GHz", price: 3299, old: 3699, stock: true },
    { name: "AMD Ryzen 7 7800X3D", cat: "Processorer", info: "8 kerner, 3D V-Cache", price: 3399, stock: true },
    { name: "Corsair Vengeance 32 GB", cat: "RAM", info: "DDR5 6000 MHz", price: 899, stock: true },
    { name: "Kingston Fury 16 GB", cat: "RAM", info: "DDR4 3200 MHz", price: 329, old: 399, stock: true },
    { name: "Samsung 980 PRO 1 TB", cat: "SSD", info: "NVMe PCIe 4.0", price: 849, old: 1049, stock: true },
    { name: "Logitech G Pro mus", cat: "Tilbehør", info: "Trådløs gamingmus", price: 799, stock: true },
    { name: "Gaming-headset", cat: "Tilbehør", info: "7.1 surround, mikrofon", price: 299, old: 499, stock: true },
];
const cats = ["Alle", ...new Set(products.map(p => p.cat))];
const $ = id => document.getElementById(id);
const kr = n => n.toLocaleString("da-DK") + " kr.";
let cat = "Alle", count = 0;
// Render Filters and Product Grid
function render() {
    const q = $("q").value.trim().toLowerCase();
    const list = products.filter(p => (cat === "Alle" || p.cat === cat) && (p.name + " " + p.cat + " " + p.info).toLowerCase().includes(q));
    $("tabs").innerHTML = cats.map(c => `<button aria-pressed="${c === cat}" data-cat="${c}">${c}</button>`).join("");
    $("grid").innerHTML = list.length ? list.map(p => `
    <article class="card">
      <small>${p.cat}</small><h2>${p.name}</h2><small>${p.info}</small>
      <div class="price ${p.old ? "sale" : ""}">${kr(p.price)}${p.old ? `<s>${kr(p.old)}</s>` : ""}</div>
      <button data-name="${p.name}" ${p.stock ? "" : "disabled"}>${p.stock ? "Læg i kurv" : "Udsolgt"}</button>
    </article>`).join("") : '<p class="empty">Ingen produkter fundet. Prøv en anden søgning.</p>';
}
//Button and Input Event Listeners
$("tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { cat = b.dataset.cat; render() } });
$("q").addEventListener("input", render);
$("grid").addEventListener("click", e => { if (e.target.dataset.name) { count++; $("count").textContent = count } });
$("news").addEventListener("submit", e => {
    e.preventDefault();
    const ok = /^\S+@\S+\.\S{2,}$/.test($("email").value.trim());
    $("msg").textContent = ok ? "Tak! Du er tilmeldt." : "Skriv en gyldig e-mailadresse.";
    if (ok) $("email").value = "";
});
render();