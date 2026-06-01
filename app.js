const menuImages = {
  'espresso': 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80',
  'long black': 'https://images.unsplash.com/photo-1499744937866-d7e566a20a61?w=400&q=80',
  'pour over': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
  'espresso on the rock': 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
  '4 oz piccolo': 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=400&q=80',
  '6 oz cappuccino': 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80',
  '8 oz latte': 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&q=80',
  'magic': 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
  'classic white': 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&q=80',
  'dirty latte': 'https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=400&q=80',
  'mocha': 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&q=80',
  'dark chocolate': 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80',
  'matchaine': 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80',
  'earl grey milk tea': 'https://images.unsplash.com/photo-1587236317459-7b78af4c4174?w=400&q=80',
  'black caffeine': 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&q=80',
  'florida beauty': 'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=400&q=80',
  'ruby sunrise': 'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?w=400&q=80',
  'citrine paradise': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  'white hoya': 'https://images.unsplash.com/photo-1564890369478-c89ca3d9cde0?w=400&q=80',
  'red oat berries': 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80',
  'blue oat berries': 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80',
  'black pearl jam': 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=400&q=80',
  'nut peace': 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&q=80',
  'mony blanc': 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
  'tropical sunrise': 'https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=400&q=80',
  "berg berry's": 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80',
  'read roar': 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80',
  'black berries': 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=400&q=80',
  'purple haze': 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&q=80',
  'sweet oat rahayu': 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=400&q=80',
  'sweet rahayu': 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&q=80',
  'pinned green': 'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=400&q=80',
  'cardinal': 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=400&q=80',
  'croissant': 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
  'club sandwich': 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80',
  'pasta carbonara': 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80',
  'nasi goreng': 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80',
  'avocado toast': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&q=80',
  'french fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
  'tiramisu': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80',
  'cheesecake': 'https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=400&q=80',
  'lava cake': 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80',
  'panna cotta': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
  'waffle': 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80',
};

function getMenuImg(name) {
  const key = name.toLowerCase();
  for (const k in menuImages) {
    if (key.includes(k) || k.includes(key)) return menuImages[k];
  }
  return null;
}

const menuData = {
  black: [
    { id: 1, name: 'Espresso', desc: 'Single / double shot', hot: 30, cold: null },
    { id: 2, name: 'Long Black', desc: 'Bold black espresso with water', hot: 35, cold: 35 },
    { id: 3, name: 'Pour Over', desc: 'Hand-drip pour over coffee', hot: 35, cold: 35 },
    { id: 4, name: 'Espresso on the Rock', desc: 'Espresso over ice', hot: null, cold: 35 },
  ],
  white: [
    { id: 5, name: '4 oz Piccolo', desc: 'Small strong ristretto latte', hot: 35, cold: null },
    { id: 6, name: '6 oz Cappuccino', desc: 'Espresso, steam milk & foam', hot: 38, cold: null },
    { id: 7, name: '8 oz Latte', desc: 'Smooth creamy espresso latte', hot: 38, cold: null },
    { id: 8, name: 'Magic', desc: 'Double ristretto with cold milk', hot: 40, cold: 40 },
    { id: 9, name: 'Classic White', desc: 'Signature white coffee', hot: null, cold: 42 },
    { id: 10, name: 'Dirty Latte', desc: 'Matcha or taro with espresso shot', hot: null, cold: 42 },
    { id: 11, name: 'Mocha', desc: 'Chocolate espresso with steamed milk', hot: 45, cold: 48 },
  ],
  nonkopi: [
    { id: 12, name: 'Dark Chocolate', desc: 'Rich dark chocolate drink', hot: 40, cold: 45 },
    { id: 13, name: 'Matchaine', desc: 'Premium matcha blend', hot: 40, cold: 45 },
    { id: 14, name: 'Earl Grey Milk Tea', desc: 'Classic earl grey with milk', hot: null, cold: 45 },
  ],
  tapbar: [
    { id: 15, name: 'Black Caffeine', desc: 'Nitro cold brew on tap', hot: null, cold: 40 },
    { id: 16, name: 'Florida Beauty', desc: 'Tropical nitro blend', hot: null, cold: 40 },
  ],
  artisan: [
    { id: 17, name: 'Ruby Sunrise', desc: 'Green tea, hibiscus, blueberry', hot: 40, cold: null },
    { id: 18, name: 'Citrine Paradise', desc: 'Green tea, hibiscus, blueberry', hot: 40, cold: null },
    { id: 19, name: 'White Hoya', desc: 'White tea, dried fruit', hot: 40, cold: null },
  ],
  signature: [
    { id: 20, name: 'Red Oat Berries', desc: 'House signature berry blend', hot: null, cold: 42 },
    { id: 21, name: 'Blue Oat Berries', desc: 'Blue butterfly pea creation', hot: null, cold: 42 },
    { id: 22, name: 'Black Pearl Jam', desc: 'Dark & mysterious signature', hot: null, cold: 45 },
    { id: 23, name: 'Nut Peace', desc: 'Nutty smooth house blend', hot: null, cold: 45 },
    { id: 24, name: 'Mony Blanc', desc: 'Creamy white signature drink', hot: null, cold: 45 },
  ],
  smoothies: [
    { id: 25, name: 'Tropical Sunrise', desc: 'Strawberry, banana, yoghurt', hot: null, cold: 45 },
    { id: 26, name: "Berg Berry's", desc: 'Apple, strawberry, dragon fruit', hot: null, cold: 45 },
    { id: 27, name: 'Read Roar', desc: 'Blueberry, peanut butter', hot: null, cold: 45 },
  ],
  canned: [
    { id: 28, name: 'Black Berries', desc: 'Cold canned blackberry drink', hot: null, cold: 45 },
    { id: 29, name: 'Purple Haze', desc: 'Canned purple berry blend', hot: null, cold: 45 },
    { id: 30, name: 'Sweet Oat Rahayu', desc: 'Canned oat milk sweet tea', hot: null, cold: 45 },
    { id: 31, name: 'Sweet Rahayu', desc: 'Classic canned sweet drink', hot: null, cold: 45 },
  ],
  juiced: [
    { id: 32, name: 'Pinned Green', desc: 'Pineapple, pakcoy, honey', hot: null, cold: 45 },
    { id: 33, name: 'Cardinal', desc: 'Mix berries, molasses, mint leaf', hot: null, cold: 45 },
  ],
  makanan: [
    { id: 34, name: 'Croissant', desc: 'Flaky buttery croissant', hot: 35, cold: null },
    { id: 35, name: 'Club Sandwich', desc: 'Chicken, tomato, lettuce on wheat', hot: 55, cold: null },
    { id: 36, name: 'Pasta Carbonara', desc: 'Creamy bacon & parmesan spaghetti', hot: 65, cold: null },
    { id: 37, name: 'Nasi Goreng', desc: 'Wok fried rice, egg & chicken', hot: 48, cold: null },
    { id: 38, name: 'Avocado Toast', desc: 'Sourdough, avocado & poached egg', hot: 52, cold: null },
    { id: 39, name: 'French Fries', desc: 'Crispy fries with dipping sauce', hot: 30, cold: null },
  ],
  dessert: [
    { id: 40, name: 'Tiramisu', desc: 'Classic Italian coffee dessert', hot: 45, cold: null },
    { id: 41, name: 'Cheesecake', desc: 'New York style creamy cheesecake', hot: 42, cold: null },
    { id: 42, name: 'Lava Cake', desc: 'Warm molten chocolate cake', hot: 40, cold: null },
    { id: 43, name: 'Panna Cotta', desc: 'Vanilla panna cotta, berry coulis', hot: 38, cold: null },
    { id: 44, name: 'Waffle', desc: 'Crispy waffle, ice cream & maple', hot: 45, cold: null },
  ],
};

const eventPackages = [
  {
    name: 'Paket 1',
    price: 'Rp 150.000/pax',
    featured: false,
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    items: ['Nasi × 1', 'Main course × 1', 'Appetizer × 1', 'Sayur × 1', 'Sup × 1', 'Noodles × 1', 'Sambal × 1', 'Kerupuk udang × 1', 'Drink × 1']
  },
  {
    name: 'Paket 2',
    price: 'Rp 250.000/pax',
    featured: true,
    img: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&q=80',
    items: ['Nasi × 2', 'Main course × 2', 'Appetizer × 1', 'Sayur × 2', 'Sup × 1', 'Noodles × 1', 'Sambal × 1', 'Kerupuk udang × 1', 'Drink × 1']
  },
];

let cart = {};
let guestCount = 2;
let selectedTable = null;
let currentTab = 'black';
const occupiedTables = [3, 7, 11];

function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  window.scrollTo(0, 0);
  if (page === 'menu') renderMenu(currentTab);
  if (page === 'cart') renderCart();
  if (page === 'reservasi') renderTables();
  if (page === 'event') renderEventPackages();
}

function formatRp(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function getPrice(item) {
  if (item.hot && item.cold) return Math.min(item.hot, item.cold) * 1000;
  return (item.hot || item.cold) * 1000;
}

function renderMenu(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });

  const items = menuData[tab] || [];
  const grid = document.getElementById('menu-grid');
  grid.innerHTML = '';

  items.forEach(item => {
    const qty = cart[item.id] ? cart[item.id].qty : 0;
    const imgUrl = getMenuImg(item.name);
    const price = getPrice(item);
    const displayPrice = item.hot && item.cold
      ? `${formatRp(item.hot * 1000)} / ${formatRp(item.cold * 1000)}`
      : formatRp(price);

    const card = document.createElement('div');
    card.className = 'menu-card';

    let imgHtml = '';
    if (imgUrl) {
      imgHtml = `
        <div class="menu-card-img-wrap">
          <img class="menu-card-img" src="${imgUrl}" alt="${item.name}" loading="lazy"
            onerror="this.parentElement.innerHTML='<div class=\\'menu-card-img-placeholder\\'><i class=\\'fa-solid fa-mug-hot\\'></i></div>'" />
        </div>`;
    } else {
      imgHtml = `
        <div class="menu-card-img-wrap">
          <div class="menu-card-img-placeholder">
            <i class="fa-solid fa-mug-hot"></i>
          </div>
        </div>`;
    }

    const hotBadge = item.hot ? '<span class="menu-badge hot"><i class="fa-solid fa-fire"></i> Hot</span>' : '';
    const coldBadge = item.cold ? '<span class="menu-badge cold"><i class="fa-solid fa-snowflake"></i> Cold</span>' : '';

    card.innerHTML = `
      ${imgHtml}
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-meta">${hotBadge}${coldBadge}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-price">${displayPrice}</div>
      </div>
      <div class="menu-card-actions">
        <div class="qty-row">
          <button onclick="changeQty(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
          <span id="qty-${item.id}">${qty}</span>
          <button onclick="changeQty(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  updateCartUI();
}

function changeQty(id, delta) {
  const allItems = Object.values(menuData).flat();
  const item = allItems.find(i => i.id === id);
  if (!item) return;
  const price = getPrice(item);
  if (!cart[id]) cart[id] = { ...item, qty: 0, price };
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  const qtyEl = document.getElementById('qty-' + id);
  if (qtyEl) qtyEl.textContent = cart[id] ? cart[id].qty : 0;
  updateCartUI();
}

function updateCartUI() {
  const totalItems = Object.values(cart).reduce((s, i) => s + i.qty, 0);
  const totalPrice = Object.values(cart).reduce((s, i) => s + i.qty * i.price, 0);
  document.getElementById('cart-count').textContent = totalItems;
  const floatCart = document.getElementById('float-cart');
  const floatTotal = document.getElementById('float-total');
  if (totalItems > 0) {
    floatCart.style.display = 'flex';
    floatTotal.textContent = formatRp(totalPrice);
  } else {
    floatCart.style.display = 'none';
  }
}

function renderCart() {
  const list = document.getElementById('cart-list');
  const summary = document.getElementById('cart-summary');
  const items = Object.values(cart);

  if (items.length === 0) {
    list.innerHTML = `
      <div class="empty-cart">
        <i class="fa-solid fa-mug-hot" style="font-size:2rem;opacity:0.3;display:block;margin-bottom:0.75rem"></i>
        Keranjang masih kosong
      </div>`;
    summary.innerHTML = '';
    return;
  }

  list.innerHTML = '';
  items.forEach(item => {
    const imgUrl = getMenuImg(item.name);
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      ${imgUrl
        ? `<img class="cart-item-img" src="${imgUrl}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'" />`
        : `<div class="cart-item-icon"><i class="fa-solid fa-mug-hot"></i></div>`}
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatRp(item.price)} × ${item.qty} = ${formatRp(item.price * item.qty)}</div>
      </div>
      <div class="cart-item-actions">
        <button onclick="cartChangeQty(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
        <span>${item.qty}</span>
        <button onclick="cartChangeQty(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
        <button class="cart-remove" onclick="cartChangeQty(${item.id}, -99)"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    list.appendChild(div);
  });

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;
  summary.innerHTML = `
    <div style="display:flex;justify-content:space-between"><span>Subtotal</span><span>${formatRp(subtotal)}</span></div>
    <div style="display:flex;justify-content:space-between"><span>Pajak (10%)</span><span>${formatRp(tax)}</span></div>
    <div class="total-row"><span>TOTAL</span><span>${formatRp(total)}</span></div>
  `;
}

function cartChangeQty(id, delta) {
  if (!cart[id]) return;
  if (delta === -99) {
    delete cart[id];
  } else {
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
  }
  updateCartUI();
  renderCart();
}

function placeOrder() {
  if (Object.keys(cart).length === 0) {
    showModal('Keranjang Kosong', 'Silakan tambahkan menu terlebih dahulu.');
    return;
  }
  showNamePrompt();
}

function showNamePrompt() {
  const overlay = document.getElementById('modal');
  const box = overlay.querySelector('.modal-box');

  const items = Object.values(cart);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  box.innerHTML = `
    <div class="modal-icon"><i class="fa-solid fa-user"></i></div>
    <h3 class="modal-title" style="font-size:1.25rem">Siapa namamu?</h3>
    <p class="modal-msg">Masukkan nama untuk pesanan senilai <strong style="color:var(--gold)">${formatRp(total)}</strong> Anda akan di panggil ke counter kasir untuk mengambil pesanan Anda!</p>
    <input
      class="name-modal-input"
      id="order-name-input"
      type="text"
      placeholder="Nama kamu..."
      autocomplete="given-name"
      maxlength="40"
    />
    <div class="modal-btn-row">
      <button class="nav-btn secondary" onclick="closeNamePrompt()">Batal</button>
      <button class="nav-btn" onclick="confirmOrder()">
        <i class="fa-solid fa-paper-plane"></i> Pesan
      </button>
    </div>
  `;

  overlay.classList.add('show');

  setTimeout(() => {
    const inp = document.getElementById('order-name-input');
    if (inp) inp.focus();
  }, 150);

  setTimeout(() => {
    const inp = document.getElementById('order-name-input');
    if (inp) inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') confirmOrder();
    });
  }, 160);
}

function closeNamePrompt() {
  closeModal();
  restoreModalBox();
}

function restoreModalBox() {
  const box = document.querySelector('.modal-box');
  box.innerHTML = `
    <div class="modal-icon"><i class="fa-solid fa-circle-check"></i></div>
    <h3 class="modal-title" id="modal-title">Berhasil!</h3>
    <p class="modal-msg" id="modal-msg"></p>
    <button class="nav-btn" onclick="closeModal()">OK</button>
  `;
}

function confirmOrder() {
  const nameInput = document.getElementById('order-name-input');
  const name = nameInput ? nameInput.value.trim() : '';

  if (!name) {
    nameInput.style.borderColor = 'rgba(232,100,100,0.7)';
    nameInput.style.boxShadow = '0 0 0 3px rgba(200,50,50,0.15)';
    nameInput.placeholder = 'Nama wajib diisi!';
    nameInput.focus();
    return;
  }

  const items = Object.values(cart);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  cart = {};
  updateCartUI();

  restoreModalBox();
  showModal(
    `Pesanan Berhasil!`,
    `Terima kasih, ${name}! Pesanan senilai ${formatRp(total)} sedang diproses. Estimasi siap: 10–15 menit.`
  );

  setTimeout(() => {
    closeModal();
    navigate('home');
  }, 3500);
}

function renderTables() {
  const grid = document.getElementById('table-grid');
  grid.innerHTML = '';
  for (let i = 1; i <= 16; i++) {
    const isOccupied = occupiedTables.includes(i);
    const isSelected = selectedTable === i;
    const cell = document.createElement('div');
    cell.className = 'table-cell' +
      (isOccupied ? ' occupied' : '') +
      (isSelected ? ' selected' : '');
    cell.innerHTML = `
      <i class="fa-solid fa-${isOccupied ? 'ban' : 'chair'}"></i>
      <span>Meja ${i}</span>
    `;
    if (!isOccupied) cell.onclick = () => selectTable(i);
    grid.appendChild(cell);
  }
}

function selectTable(n) {
  selectedTable = n;
  renderTables();
}

function changeGuest(delta) {
  guestCount = Math.max(1, Math.min(20, guestCount + delta));
  document.getElementById('guest-count').textContent = guestCount;
}

function submitReservasi() {
  const nama = document.getElementById('res-nama').value.trim();
  const hp = document.getElementById('res-hp').value.trim();
  const tanggal = document.getElementById('res-tanggal').value;
  const jam = document.getElementById('res-jam').value;
  if (!nama || !hp || !tanggal || !jam) {
    showModal('Data Belum Lengkap', 'Mohon isi semua field yang diperlukan.');
    return;
  }
  if (!selectedTable) {
    showModal('Pilih Meja', 'Silakan pilih meja yang diinginkan.');
    return;
  }
  const tgl = new Date(tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  showModal('Reservasi Terkonfirmasi!',
    `Halo ${nama}, reservasi untuk ${guestCount} tamu di Meja ${selectedTable} pada ${tgl} pukul ${jam} telah diterima. Kami akan menghubungi Anda di ${hp}.`);
  ['res-nama', 'res-hp', 'res-tanggal', 'res-jam', 'res-catatan'].forEach(id => {
    document.getElementById(id).value = '';
  });
  selectedTable = null;
  guestCount = 2;
  document.getElementById('guest-count').textContent = '2';
  renderTables();
}

function renderEventPackages() {
  const container = document.getElementById('event-packages');
  container.innerHTML = '';
  eventPackages.forEach(pkg => {
    const div = document.createElement('div');
    div.className = 'event-package' + (pkg.featured ? ' featured' : '');
    div.innerHTML = `
      <img class="pkg-img" src="${pkg.img}" alt="${pkg.name}" loading="lazy" />
      ${pkg.featured
        ? '<div class="pkg-badge"><i class="fa-solid fa-star"></i> PALING POPULER</div>'
        : '<div class="pkg-badge">&nbsp;</div>'}
      <div class="pkg-name">${pkg.name}</div>
      <div class="pkg-price">${pkg.price}</div>
      <ul class="pkg-items">
        ${pkg.items.map(item => `<li><i class="fa-solid fa-check"></i>${item}</li>`).join('')}
      </ul>
    `;
    container.appendChild(div);
  });
}

function submitEvent() {
  const nama = document.getElementById('ev-nama').value.trim();
  const hp = document.getElementById('ev-hp').value.trim();
  const tanggal = document.getElementById('ev-tanggal').value;
  const tamu = document.getElementById('ev-tamu').value.trim();
  const paket = document.getElementById('ev-paket').value;
  if (!nama || !hp || !tanggal || !tamu || !paket) {
    showModal('Data Belum Lengkap', 'Mohon isi semua field yang diperlukan.');
    return;
  }
  showModal('Permintaan Diterima!',
    `Terima kasih ${nama}! Tim kami akan segera menghubungi Anda di ${hp} untuk konfirmasi ${paket}.`);
  ['ev-nama', 'ev-hp', 'ev-tanggal', 'ev-tamu', 'ev-deskripsi'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('ev-paket').value = '';
}

function showModal(title, msg) {
  const box = document.querySelector('.modal-box');
  if (!document.getElementById('modal-title')) {
    restoreModalBox();
  }
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-msg').textContent = msg;
  document.getElementById('modal').classList.add('show');
}

function closeModal() {
  document.getElementById('modal').classList.remove('show');
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => renderMenu(btn.dataset.tab));
});

const today = new Date().toISOString().split('T')[0];
document.getElementById('res-tanggal').min = today;
document.getElementById('ev-tanggal').min = today;