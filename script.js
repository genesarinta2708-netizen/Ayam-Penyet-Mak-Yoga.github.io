// Nomor WA Mak Yoga (format internasional tanpa 0 di depan)
const WHATSAPP_NUMBER = "6282277950804";

// Daftar Menu (sesuai harga dan gambar yang kamu masukkan)
const menus = [
  {
    id: 1,
    name: "Ayam Penyet Sambal Hijau",
    price: 13000,
    category: "Ayam Penyet",
    badgeColor: "bg-emerald-600",
    desc: "Ayam penyet gurih disajikan dengan sambal cabai hijau segar yang pedas nikmat.",
    img: "https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/69ba8272-a7b1-4e4d-b7af-2d3b6669faf0_Go-Food-Merchant_20250528_182515.jpeg"
  },
  {
    id: 2,
    name: "Ayam Penyet Sambal Terasi",
    price: 13000,
    category: "Ayam Penyet",
    badgeColor: "bg-orange-600",
    desc: "Ayam penyet renyah gurih dipadukan sambal terasi khas yang harum dan nampol.",
    img: "https://buckets.sasa.co.id/v1/AUTH_Assets/Assets/p/website/medias/page_medias/Resep_Ayam_Penyet.jpeg"
  },
  {
    id: 3,
    name: "Ifumie",
    price: 10000,
    category: "Mie",
    badgeColor: "bg-orange-600",
    desc: "Mi goreng dengan kuah kental gurih hangat dengan isian sedap.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr2oNGtFdqG9NKLf8X4Lwv3Q2XL7_oc40YD3ZMfnUfRfsahWRj4sZuMsxS&s=10"
  },
  {
    id: 4,
    name: "Tempe Goreng",
    price: 5000,
    category: "Lauk Goreng",
    badgeColor: "bg-emerald-600",
    desc: "Tempe pilihan digoreng hangat, gurih di luar dan lembut di dalam.",
    img: "https://media.indozone.id/crop/photo/indizone/2023/02/24/M7skNZq/wow-inilah-manfaat-dibalik-lezatnya-tempe-menurut-pakar-ahli-gizi31.jpg"
  },
  {
    id: 5,
    name: "Tahu Goreng",
    price: 5000,
    category: "Lauk Goreng",
    badgeColor: "bg-emerald-600",
    desc: "Tahu goreng hangat yang pas sebagai pelengkap aneka sambal dan penyetan.",
    img: "https://cdn.yummy.co.id/content-images/images/20230615/Vt8thodwNC8OS6t5OdV7uby9zgeUduYF-31363836383337363639d41d8cd98f00b204e9800998ecf8427e.jpg?x-oss-process=image/resize,w_388,h_388,m_fixed,x-oss-process=image/format,webp"
  },
  {
    id: 6,
    name: "Lalapan Timun, Terong & Kol",
    price: 5000,
    category: "Lalapan",
    badgeColor: "bg-emerald-700",
    desc: "Paket lalapan segar timun, terong, dan kol untuk menyeimbangkan rasa pedas sambal.",
    img: "https://cdn-jpr.jawapos.com/images/5/2023/11/04/lalapan-479918498.jpg"
  },
  {
    id: 7,
    name: "Es Teh Hijau",
    price: 5000,
    category: "Minuman",
    badgeColor: "bg-emerald-600",
    desc: "Teh hijau dingin yang ringan dan menyegarkan.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnogwHHJWd7wBsWi4WjhWh0OJLFYvTPuAF6zPS3cRcr4ZRLzWOlA9w11k&s=10"
  },
  {
    id: 8,
    name: "Es Teh Manis",
    price: 5000,
    category: "Minuman",
    badgeColor: "bg-orange-600",
    desc: "Es teh manis klasik yang pas menemani makan.",
    img: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Lemon Tea",
    price: 6000,
    category: "Minuman",
    badgeColor: "bg-emerald-600",
    desc: "Perpaduan teh dingin dan kesegaran lemon yang pas melepas dahaga.",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Es Jeruk",
    price: 5000,
    category: "Minuman",
    badgeColor: "bg-orange-600",
    desc: "Es jeruk segar dengan rasa manis asam yang menyegarkan.",
    img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

let cart = [];

function formatRupiah(angka) {
  return "Rp " + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function renderMenus() {
  const container = document.getElementById("menu-container");
  if (!container) return;

  container.innerHTML = menus
    .map(
      (item) => `
      <div class="menu-card flex flex-col">
        <div class="relative">
          <img src="${item.img}" alt="${item.name}" class="w-full h-48 object-cover">
          <span class="absolute top-3 left-3 ${item.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow">
            ${item.category}
          </span>
        </div>
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-lg font-bold text-gray-900 mb-1.5">${item.name}</h3>
            <p class="text-gray-600 text-sm mb-4">${item.desc}</p>
          </div>
          <div class="flex items-center justify-between pt-4 border-t border-orange-100">
            <span class="text-base font-extrabold text-orange-600">${formatRupiah(item.price)}</span>
            <button onclick="addToCart(${item.id})" class="bg-emerald-600 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition">
              <i class="fa-solid fa-plus mr-1"></i> Tambah
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(id) {
  const product = menus.find((m) => m.id === id);
  if (!product) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = totalQty;
  if (totalEl) totalEl.textContent = formatRupiah(totalPrice);
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="text-gray-400 text-center mt-10">Keranjang masih kosong. Yuk pilih menu dulu!</p>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="flex justify-between items-center bg-orange-50/60 p-3 rounded-xl border border-emerald-100">
        <div>
          <h4 class="font-bold text-sm text-gray-800">${item.name}</h4>
          <span class="text-emerald-700 text-xs font-semibold">${formatRupiah(item.price)}</span>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="changeQty(${item.id}, -1)" class="w-7 h-7 bg-orange-100 hover:bg-orange-200 text-gray-800 rounded-full font-bold">-</button>
          <span class="font-bold text-sm w-5 text-center">${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)" class="w-7 h-7 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-bold">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleCart() {
  const modal = document.getElementById("cart-modal");
  if (!modal) return;
  modal.classList.toggle("hidden");
  modal.classList.toggle("flex");
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Keranjang masih kosong! Silakan pilih menu terlebih dahulu.");
    return;
  }

  const name = document.getElementById("customer-name").value.trim() || "Pelanggan";
  const note = document.getElementById("customer-note").value.trim() || "-";
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  let message = "Halo Ayam Penyet Mak Yoga (0822-7795-0804), saya mau pesan:\n\n";
  cart.forEach((item) => {
    message += `- ${item.name} (${item.qty}x) = ${formatRupiah(item.price * item.qty)}\n`;
  });
  message += `\n*Total: ${formatRupiah(totalPrice)}*\n`;
  message += `Nama: ${name}\n`;
  message += `Catatan: ${note}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

document.addEventListener("DOMContentLoaded", renderMenus);