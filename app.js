// All data lives in memory: no backend, no database.
const rooms = [{ n: 'Bedroom', d: 'Sleep, store and unwind' }, { n: 'Living Room', d: 'Sit, gather and display' }, { n: 'Office', d: 'Focus and get things done' }];
let cats = ['Bed', 'Sofa', 'Desk', 'Chair', 'Wardrobe', 'Shelf'];
const P = (id, name, room, cat, price, stock, w, d, h, mat, color) => ({ id, name, room, cat, price, stock, w, d, h, mat, color, img: '', desc: `${name} in ${color.toLowerCase()} ${mat.toLowerCase()}.` });
let products = [
    P(1, 'Nodi Queen Bed', 'Bedroom', 'Bed', 32500, 8, 160, 210, 100, 'Fabric', 'Grey'),
    P(2, 'Meghna Wardrobe', 'Bedroom', 'Wardrobe', 27800, 4, 120, 60, 200, 'Wood', 'Brown'),
    P(3, 'Shapla Sofa', 'Living Room', 'Sofa', 41000, 6, 200, 90, 85, 'Fabric', 'Green'),
    P(4, 'Padma Wall Shelf', 'Living Room', 'Shelf', 8900, 3, 90, 30, 180, 'Wood', 'Oak'),
    P(5, 'Focus Work Desk', 'Office', 'Desk', 12500, 10, 140, 70, 75, 'Engineered wood', 'Oak'),
    P(6, 'Sunny Accent Chair', 'Office', 'Chair', 9800, 15, 70, 75, 90, 'Fabric', 'Yellow'),
    P(7, 'Ledger Bookshelf', 'Office', 'Shelf', 10400, 7, 80, 35, 170, 'Metal', 'Black')];
let me = { email: 'guest', phone: '' }, carts = {}, orders = [], filt = { q: '', room: '', cat: '', mat: '', color: '', min: '', max: '', sort: 'new' }, editing = null;
const U = (id, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;
const photo = { Bed: '1505693416388-ac5ce068fe85', Sofa: '1555041469-a586c61ea9bc', Desk: '1586044336930-3bfafdce711b', Chair: '1586023492125-27b2c045efd7', Wardrobe: '1558997519-83ea9252edf8', Shelf: '1457276587196-a9d53d84c58b' };
const roomPhoto = ['1615874959474-d609969a20ed', '1583847268964-b28dc8f51f92', '1586044336930-3bfafdce711b'], HERO = '1631679706909-1844bbd07221';
[
    ['Jamuna King Bed', 0, 'Bed', 39500, 5, 180, 210, 105, 'Wood', 'Brown', '1617325247661-675ab4b64ae2'],
    ['Kashful Double Bed', 0, 'Bed', 26900, 9, 140, 200, 95, 'Fabric', 'White', '1615874959474-d609969a20ed'],
    ['Nirala Single Bed', 0, 'Bed', 14800, 12, 100, 200, 85, 'Metal', 'White', '1601276174812-63280a55656e'],
    ['Shiuli Platform Bed', 0, 'Bed', 29800, 4, 160, 205, 80, 'Engineered wood', 'White', '1635594202056-9ea3b497e5c0'],
    ['Alo 3-Door Wardrobe', 0, 'Wardrobe', 36500, 6, 150, 60, 200, 'Wood', 'Oak', '1784651858840-0f077fad4e1e'],
    ['Dhaval Wardrobe', 0, 'Wardrobe', 33900, 3, 135, 58, 195, 'Engineered wood', 'White', '1769690398694-9c5d5ca4b4ea'],
    ['Simul 2-Seater Sofa', 1, 'Sofa', 29500, 7, 150, 85, 82, 'Fabric', 'Red', '1567016432779-094069958ea5'],
    ['Megh Sofa', 1, 'Sofa', 46800, 3, 210, 95, 80, 'Fabric', 'White', '1684165610413-2401399e0e59'],
    ['Godhuli Sofa', 1, 'Sofa', 38700, 5, 185, 88, 84, 'Fabric', 'Peach', '1768946131549-f03cafef7bc1'],
    ['Aram Armchair', 1, 'Chair', 15900, 10, 80, 85, 90, 'Leather', 'White', '1567538096630-e0c55bd6374c'],
    ['Nil Accent Chair', 1, 'Chair', 11200, 11, 68, 70, 88, 'Fabric', 'Blue', '1634712282287-14ed57b9cc89'],
    ['Boi Display Shelf', 1, 'Shelf', 12800, 8, 100, 35, 190, 'Wood', 'Brown', ''],
    ['Compact Study Desk', 2, 'Desk', 8900, 14, 100, 55, 75, 'Engineered wood', 'White', ''],
    ['Executive Desk', 2, 'Desk', 21500, 4, 180, 80, 76, 'Wood', 'Brown', ''],
    ['Corner Writing Desk', 2, 'Desk', 14900, 6, 120, 60, 75, 'Metal', 'Black', ''],
    ['Visitor Chair', 2, 'Chair', 5400, 20, 55, 58, 85, 'Metal', 'Black', ''],
    ['Lounge Reading Chair', 2, 'Chair', 13500, 7, 75, 80, 95, 'Leather', 'White', '1567538096630-e0c55bd6374c'],
    ['File Shelf', 2, 'Shelf', 7600, 9, 60, 32, 120, 'Metal', 'Grey', '']
].forEach(([n, r, c, price, stock, w, d, h, mat, col, img]) => { const p = P(products.length + 1, n, rooms[r].n, c, price, stock, w, d, h, mat, col); if (img) p.img = U(img); products.push(p) });
Object.entries({ 'Ledger Bookshelf': '1620388639945-990753377b58', 'Boi Display Shelf': '1604159848821-104723525eb4', 'File Shelf': '1560264262-fb13f1b9fe74', 'Compact Study Desk': '1677100091694-a09a1e468a7b', 'Executive Desk': '1641247597421-52f47b939ff8', 'Corner Writing Desk': '1608459266648-6f317872e914', 'Visitor Chair': '1771520719118-9a6fc6e04574', 'Lounge Reading Chair': '1785535573662-417e82193598' }).forEach(([n, id]) => { const p = products.find(p => p.name === n); p.img = U(id) });
cats.push('Table', 'Lamp', 'Cabinet', 'Storage');
Object.assign(photo, { Table: '1758565811033-84d1365000c6', Lamp: '1540932239986-30128078f3c5', Cabinet: '1634120830231-4d9dabb67e2d', Storage: '1718939045285-b67f9e9f9f8b' });
[['Chaya Coffee Table', 1, 'Table', 8500, 10, 100, 60, 45, 'Wood', 'Brown', '1758565811033-84d1365000c6'],
['Jonaki Pendant Lamp', 1, 'Lamp', 3200, 18, 35, 35, 40, 'Metal', 'Black', '1540932239986-30128078f3c5'],
['Tara Bedside Lamp', 0, 'Lamp', 2400, 25, 25, 25, 48, 'Metal', 'White', '1552858725-2758b5fb1286'],
['Shanti Table Lamp', 0, 'Lamp', 2900, 16, 28, 28, 52, 'Ceramic', 'White', '1771466883546-a988d001f5ba'],
['Bela Sideboard', 0, 'Cabinet', 18700, 6, 140, 45, 80, 'Wood', 'White', '1634120830231-4d9dabb67e2d'],
['Ghor Coat Stand', 0, 'Storage', 6800, 9, 90, 40, 180, 'Wood', 'Brown', '1718939045285-b67f9e9f9f8b'],
['Open Closet System', 0, 'Storage', 24500, 4, 180, 55, 210, 'Engineered wood', 'Oak', '1785395407788-71b829c98bb4']
].forEach(([n, r, c, price, stock, w, d, h, mat, col, img]) => { const p = P(products.length + 1, n, rooms[r].n, c, price, stock, w, d, h, mat, col); p.img = U(img); products.push(p) });
cats.push('Mattress', 'Bedding', 'Decor', 'Hanger');
Object.assign(photo, { Mattress: '1762199904500-266a6bd4e243', Bedding: '1564019472231-4586c552dc27', Decor: '1618220179428-22790b461013', Hanger: '1789659384906-27129ed2988a' });
[['Komol Mattress', 0, 'Mattress', 13500, 12, 150, 200, 20, 'Foam', 'White', '1762199904500-266a6bd4e243'],
['Shanto Mattress', 0, 'Mattress', 17800, 8, 180, 200, 25, 'Spring', 'White', '1777506549593-c3c5ff0e581e'],
['Megh Bedding Set', 0, 'Bedding', 4200, 30, 220, 240, 5, 'Cotton', 'White', '1564019472231-4586c552dc27'],
['Shobuj Planter', 1, 'Decor', 1900, 22, 35, 35, 60, 'Ceramic', 'White', '1618220179428-22790b461013'],
['Kath Hanger Set', 0, 'Hanger', 900, 40, 45, 2, 22, 'Wood', 'Brown', '1789659384906-27129ed2988a'],
['Rattri Bed', 0, 'Bed', 31200, 5, 165, 210, 100, 'Wood', 'Brown', '1757417983938-2c2a931d41aa'],
['Bhor Bed', 0, 'Bed', 24800, 7, 150, 200, 90, 'Wood', 'White', '1779364867798-386fb7213a2c'],
['Dorpon Open Wardrobe', 0, 'Wardrobe', 28900, 4, 160, 60, 200, 'Wood', 'Brown', '1657981190914-e7bc1cba612e'],
['Alok Walk-in Unit', 0, 'Storage', 52000, 2, 240, 60, 220, 'Engineered wood', 'Oak', '1791140842017-ff731195de5c']
].forEach(([n, r, c, price, stock, w, d, h, mat, col, img]) => { const p = P(products.length + 1, n, rooms[r].n, c, price, stock, w, d, h, mat, col); p.img = U(img); products.push(p) });
cats.push('Dresser', 'TV Unit');
Object.assign(photo, { Dresser: '1775595224305-cf7d4487123d', 'TV Unit': '1758915753451-b478b4e6f920' });
[['Nishi Low Bed', 0, 'Bed', 21500, 6, 150, 200, 70, 'Wood', 'Brown', '1536349788264-1b816db3cc13'],
['Purono Dresser', 0, 'Dresser', 19800, 5, 110, 48, 85, 'Wood', 'Brown', '1775595224305-cf7d4487123d'],
['Dristi TV Unit', 1, 'TV Unit', 16400, 7, 160, 40, 50, 'Engineered wood', 'White', '1758915753451-b478b4e6f920']
].forEach(([n, r, c, price, stock, w, d, h, mat, col, img]) => { const p = P(products.length + 1, n, rooms[r].n, c, price, stock, w, d, h, mat, col); p.img = U(img); products.push(p) });
Object.entries({ 'Queen & King': 'Nodi Queen Bed,Jamuna King Bed', 'Double & Single': 'Kashful Double Bed,Nirala Single Bed', 'Platform beds': 'Shiuli Platform Bed,Rattri Bed,Bhor Bed', 'Hinged door': 'Meghna Wardrobe,Alo 3-Door Wardrobe,Dhaval Wardrobe', 'Open wardrobes': 'Dorpon Open Wardrobe', '2-seater': 'Simul 2-Seater Sofa', '3-seater': 'Shapla Sofa,Megh Sofa,Godhuli Sofa', 'Wall shelves': 'Padma Wall Shelf', 'Bookshelves': 'Ledger Bookshelf', 'Display & file shelves': 'Boi Display Shelf,File Shelf', 'Study desks': 'Focus Work Desk,Compact Study Desk', 'Executive desks': 'Executive Desk', 'Corner desks': 'Corner Writing Desk', 'Office chairs': 'Visitor Chair', 'Accent chairs': 'Sunny Accent Chair,Nil Accent Chair', 'Lounge chairs': 'Aram Armchair,Lounge Reading Chair', 'Coffee tables': 'Chaya Coffee Table', 'Pendant lamps': 'Jonaki Pendant Lamp', 'Table lamps': 'Tara Bedside Lamp,Shanti Table Lamp', 'Sideboards': 'Bela Sideboard', 'Coat stands': 'Ghor Coat Stand', 'Closet systems': 'Open Closet System,Alok Walk-in Unit', 'Foam mattresses': 'Komol Mattress', 'Spring mattresses': 'Shanto Mattress', 'Bedding sets': 'Megh Bedding Set', 'Planters': 'Shobuj Planter', 'Hangers': 'Kath Hanger Set', 'Low beds': 'Nishi Low Bed', 'Dressers': 'Purono Dresser', 'TV cabinets': 'Dristi TV Unit' }).forEach(([s, names]) => names.split(',').forEach(n => { products.find(p => p.name === n).sub = s }));
const subsOf = (cat, room) => [...new Set(products.filter(p => p.cat === cat && p.sub && (!room || p.room === room)).map(p => p.sub))];
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tk = n => '৳' + Number(n).toLocaleString('en-IN'), find = id => products.find(p => p.id == id), cart = () => me ? (carts[me.email] ??= {}) : {};
const toast = m => { const t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(t.h); t.h = setTimeout(() => t.className = '', 2500) };
const go = h => location.hash === h ? render() : location.hash = h;
const pic = p => `<img class="ph" src="${p.img || U(photo[p.cat] || HERO)}" alt="${esc(p.name)}" loading="lazy">`;
const card = p => `<div class="card"><a href="#product-${p.id}">${pic(p)}<h3>${esc(p.name)}</h3><div class="mute">W ${p.w} × D ${p.d} × H ${p.h} cm</div><b class="big">${tk(p.price)}</b></a><button onclick="add(${p.id},1)" ${p.stock ? '' : 'disabled'}>${p.stock ? 'Add to cart' : 'Out of stock'}</button></div>`;
const grid = a => a.length ? `<div class="grid">${a.map(card).join('')}</div>` : '<p>No furniture matches. Try removing a filter.</p>';
const roomCards = () => `<div class="grid rooms">${rooms.map((r, i) => `<a class="tile" href="#rooms-${i}" style="background-image:url(${U(roomPhoto[i] || HERO)})"><span><b>${esc(r.n)}</b><br>${esc(r.d)}</span></a>`).join('')}</div>`;
const table = (head, rows) => `<div class="scroll"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const opts = (a, v, all) => (all ? `<option value="">${all}</option>` : '') + a.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('');
const receipt = o => table(['Item', 'Qty', 'Unit price', 'Total'], o.items.map(i => [esc(i.name), i.qty, tk(i.price), tk(i.qty * i.price)])) + `<p><strong>Total ${tk(o.total)}</strong>, Cash on Delivery<br>${esc(o.address)}, ${esc(o.city)}, ${esc(o.phone)}</p>`;

const slides = [['Rest easy in your bedroom.', '1505693416388-ac5ce068fe85', 0], ['Make the living room yours.', HERO, 1], ['A desk that fits your day.', '1586044336930-3bfafdce711b', 2]];
let slide = 0;
const slider = () => { const [t, img, r] = slides[slide]; return `<section id="slider" class="banner" style="background-image:linear-gradient(90deg,#000b,#0002),url(${U(img, 1600)})"><h1>${t}</h1><a class="btn sun" href="#rooms-${r}">Shop this room</a><p class="row">${slides.map((s, i) => `<button class="dot${i === slide ? ' on' : ''}" aria-label="Show slide ${i + 1}" onclick="show(${i})"></button>`).join('')}</p></section>` };
function show(i) { slide = (i + slides.length) % slides.length; const s = $('#slider'); if (s) s.outerHTML = slider() }
function tab(k) { $('#tabbed').innerHTML = grid(k === 'new' ? products.slice(-4).reverse() : products.slice(0, 4));['new', 'hot'].forEach(x => $('#t-' + x).classList.toggle('alt', x !== k)) }
if (!globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches) setInterval(() => { const s = $('#slider'); if (s && !s.matches(':hover,:focus-within')) show(slide + 1) }, 6000);
const pages = {
    home: () => `${slider()}<h2>Shop by room</h2>${roomCards()}<div class="tabs"><button id="t-new" onclick="tab('new')">New arrivals</button><button id="t-hot" class="alt" onclick="tab('hot')">Trending</button></div><div id="tabbed">${grid(products.slice(-4).reverse())}</div><div class="services">${[["Measure first", "Every item lists width, depth and height."], ["Pay on delivery", "No online payment needed."], ["Track your order", "Follow each step under My orders."]].map(([t, d]) => `<div><h3>${t}</h3>${d}</div>`).join("")}</div><h2>Room ideas</h2><div class="grid rooms">${[['Calm bedroom', 0], ['Easy living room', 1], ['Focused office', 2]].map(([t, i]) => `<a class="tile" href="#rooms-${i}" style="background-image:url(${U(['1505693416388-ac5ce068fe85', '1631679706909-1844bbd07221', '1586023492125-27b2c045efd7'][i])})"><span><b>${t}</b><br>Shop the room</span></a>`).join('')}</div>`,
    rooms: i => { const r = rooms[i]; if (!r) return `<h1>Browse by room</h1>${roomCards()}`; const a = products.filter(p => p.room === r.n); return `<h1>${esc(r.n)}</h1><p class="row">${[...new Set(a.map(p => p.cat))].map(c => `<button class="alt" onclick="filt.sub='';filt.room=rooms[${+i}].n;filt.cat='${c}';go('#products')">${c}</button>`).join('')}</p>${grid(a)}` },
    products: () => `<h1>All furniture</h1><div class="row">${[['min', 'Min price', 'number'], ['max', 'Max price', 'number']].map(([k, l, t]) => `<input type="${t}" placeholder="${l}" aria-label="${l}" value="${esc(filt[k])}" oninput="filt.${k}=this.value;list()">`).join('')}${[['room', rooms.map(r => r.n), 'All rooms'], ['cat', cats, 'All categories'], ['sub', subsOf(filt.cat, filt.room).length ? subsOf(filt.cat, filt.room) : [...new Set(products.map(p => p.sub).filter(Boolean))], 'All sub-categories'], ['mat', [...new Set(products.map(p => p.mat))], 'All materials'], ['color', [...new Set(products.map(p => p.color))], 'All colours']].map(([k, a, l]) => `<select aria-label="${l}" onchange="filt.${k}=this.value;if('${k}'==='cat'){filt.sub='';render()}else list()">${opts(a, filt[k], l)}</select>`).join('')}<select aria-label="Sort" onchange="filt.sort=this.value;list()">${[['new', 'Newest'], ['up', 'Price: low to high'], ['down', 'Price: high to low']].map(([v, l]) => `<option value="${v}" ${filt.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div><p></p><div id="list"></div>`,
    product: id => { const p = find(id); if (!p) return '<h1>Product not found</h1>'; return `<div class="hero"><div>${pic(p)}<div class="dim"><span>${p.w} cm wide</span></div></div><div><h1>${esc(p.name)}</h1><p>${esc(p.desc)}</p><b class="big">${tk(p.price)}</b><p>${p.stock ? p.stock + ' in stock' : 'Out of stock'}</p>${table(['Width', 'Depth', 'Height', 'Material', 'Colour'], [[p.w + ' cm', p.d + ' cm', p.h + ' cm', esc(p.mat), esc(p.color)]])}<p class="row"><input id="qty" type="number" min="1" value="1" aria-label="Quantity" style="flex:0 0 90px"><button onclick="add(${p.id})" ${p.stock ? '' : 'disabled'}>Add to cart</button></p></div></div><div class="card"><h2 style="margin:0">Space Fit Checker</h2><p class="mute">Measure your space in centimetres.</p><form onsubmit="fit(event,${p.id})"><div class="row"><input name="w" type="number" min="1" step="any" required placeholder="Width" aria-label="Width"><input name="d" type="number" min="1" step="any" required placeholder="Depth" aria-label="Depth"><input name="h" type="number" min="1" step="any" placeholder="Height (optional)" aria-label="Height"><button>Check fit</button></div></form><div id="fit" aria-live="polite"></div></div>` },
    cart: () => { const e = Object.entries(cart()).filter(([id]) => find(id)); return `<h1>Your cart</h1>` + (e.length ? table(['Item', 'Qty', 'Subtotal', ''], e.map(([id, q]) => [esc(find(id).name), `<input type="number" min="1" value="${q}" aria-label="Quantity" onchange="setQty(${id},+this.value)">`, tk(find(id).price * q), `<button class="alt" onclick="delete cart()[${id}];render()">Remove</button>`])) + `<b class="big">${tk(total())}</b><a class="btn" href="#checkout">Go to checkout</a>` : '<p>Your cart is empty.</p><a class="btn" href="#products">Browse furniture</a>') },
    checkout: () => !Object.keys(cart()).length ? pages.cart() : `<h1>Checkout</h1><div class="hero"><form onsubmit="place(event)"><input name="address" required placeholder="Delivery address"><input name="city" required placeholder="City"><input name="phone" type="tel" required pattern="[0-9+ -]{7,}" placeholder="Phone" value="${esc(me.phone)}"><button>Place order (Cash on Delivery)</button></form><div class="card">${Object.entries(cart()).map(([id, q]) => `<p>${esc(find(id)?.name || 'Unavailable')} × ${q}</p>`).join('')}<b class="big">${tk(total())}</b></div></div>`,
    success: id => { const o = orders.find(o => o.id == id && o.user === me.email); return o ? `<h1>Order #${o.id} placed</h1>${receipt(o)}<a class="btn" href="#orders">View my orders</a>` : pages.orders() },
    orders: () => `<h1>My orders</h1>` + (orders.filter(o => o.user === me.email).map(o => `<div class="card"><h3>Order #${o.id} <span class="tag">${o.status}</span></h3><p class="mute">${o.date}</p>${receipt(o)}</div><p></p>`).join('') || '<p>No orders yet.</p>'),
    about: () => `<h1>About RoomCraft</h1><p>We organise furniture by room and show width, depth and height on every item, so you know it fits before it arrives.</p><div class="card"><h3>Customer support</h3><p>support@roomcraft.test<br>Saturday to Thursday, 10am to 6pm</p></div><h2>Project team</h2><p>Farhan Tanvir, Sifat Ali and Junaid Mostofa</p>`,

};

function render() {
    let [page, id] = (location.hash.slice(1) || 'home').split('-'); if (!pages[page]) page = 'home';
    const n = Object.values(cart()).reduce((a, b) => a + b, 0);
    $('#nav').innerHTML = `<a class="logo" href="#home">RoomCraft</a>${rooms.map((r, i) => `<div class="dd"><button onclick="this.focus()">${esc(r.n)} ▾</button><div><a href="#rooms-${i}">All ${esc(r.n)}</a>${[...new Set(products.filter(p => p.room === r.n).map(p => p.cat))].map(c => `<a href="#products" onclick="Object.assign(filt,{q:'',sub:'',mat:'',color:'',min:'',max:'',room:rooms[${i}].n,cat:cats[${cats.indexOf(c)}]});if(location.hash==='#products')render()">${esc(c)}</a>${subsOf(c, r.n).map(s => `<a class="sub" href="#products" onclick="Object.assign(filt,{q:'',mat:'',color:'',min:'',max:'',room:rooms[${i}].n,cat:cats[${cats.indexOf(c)}],sub:'${s}'});if(location.hash==='#products')render()">${s}</a>`).join('')}`).join('')}</div></div>`).join('')}<a href="#products">Shop</a><a href="#about">About</a><a href="#orders">My orders</a><a href="#cart">Cart (${n})</a>`;
    app.innerHTML = pages[page](id); if (page === 'products') list();
}
function list() { const f = filt; let a = products.filter(p => (p.name + p.desc + p.cat).toLowerCase().includes(f.q.toLowerCase()) && ['room', 'cat', 'sub', 'mat', 'color'].every(k => !f[k] || p[k] === f[k]) && (!f.min || p.price >= +f.min) && (!f.max || p.price <= +f.max)); a.sort((x, y) => f.sort === 'up' ? x.price - y.price : f.sort === 'down' ? y.price - x.price : y.id - x.id); $('#list').innerHTML = grid(a) }
function fit(e, id) {
    e.preventDefault(); const p = find(id), v = Object.fromEntries(new FormData(e.target));
    $('#fit').innerHTML = [['As shown', p.w, p.d], ['Rotated 90°', p.d, p.w]].map(([label, w, d]) => { const gaps = [['width', v.w - w], ['depth', v.d - d]]; if (v.h) gaps.push(['height', v.h - p.h]); const ok = gaps.every(g => g[1] >= 0); return `<p class="${ok ? 'good' : 'bad'}"><strong>${label}: ${ok ? 'Fits' : 'Too large'}</strong><br>${gaps.map(([k, g]) => `${k}: ${+Math.abs(g).toFixed(1)} cm ${g < 0 ? 'over' : 'spare'}`).join(', ')}</p>` }).join(''); $('#fit').innerHTML += preview(p, v)
}
// 3D fit preview: dashed box = your space, solid box = the item, both to scale
function box(w, h, d, cls, y = 0) {
    const f = (fw, fh, t) => `<i style="width:${fw}px;height:${fh}px;margin:${-fh / 2}px 0 0 ${-fw / 2}px;transform:${t}"></i>`;
    return `<div class="${cls}" style="transform:translateY(${y}px)">${f(w, h, `translateZ(${d / 2}px)`)}${f(w, h, `rotateY(180deg) translateZ(${d / 2}px)`)}${f(d, h, `rotateY(90deg) translateZ(${w / 2}px)`)}${f(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`)}${f(w, d, `rotateX(90deg) translateZ(${h / 2}px)`)}${f(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`)}</div>`
}
function preview(p, v) {
    const W = +v.w, D = +v.d, H = +v.h || p.h * 1.25, turn = !(p.w <= W && p.d <= D) && p.d <= W && p.w <= D, w = turn ? p.d : p.w, d = turn ? p.w : p.d, k = 170 / Math.max(W, D, H, w, d, p.h), ok = w <= W && d <= D && p.h <= H;
    return `<div class="scene"><div class="spin">${box(W * k, H * k, D * k, 'room')}${box(w * k, p.h * k, d * k, ok ? 'item' : 'item no', (H - p.h) * k / 2)}</div></div><p class="mute">3D preview${turn ? ' (item rotated 90°)' : ''}: dashed lines show your space.</p>`
}
// cards tilt towards the mouse
document.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches) return; const c = e.target.closest('.card,.tile'); document.querySelectorAll('[data-tilt]').forEach(x => { if (x !== c) { x.style.transform = ''; delete x.dataset.tilt } }); if (!c || c.querySelector('input,form,table')) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.dataset.tilt = 1; c.style.transform = `perspective(700px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateY(-4px)` });
function add(id, qty) { const q = Math.floor(qty ?? +$('#qty').value), n = (cart()[id] || 0) + q; if (!(q >= 1)) return toast('Enter at least 1'); if (n > find(id).stock) return toast('Insufficient stock'); cart()[id] = n; render(); drawer(true) }
function drawer(open) { const d = $('#drawer'); d.classList.toggle('open', open); d.inert = !open; if (!open) return; const e = Object.entries(cart()).filter(([id]) => find(id)); d.innerHTML = `<button class="alt" onclick="drawer(false)">Close</button><h2>Added to your cart</h2>${e.map(([id, q]) => `<div class="line">${pic(find(id))}<div>${esc(find(id).name)}<br>${q} × ${tk(find(id).price)}</div></div>`).join('')}<b class="big">${tk(total())}</b><a class="btn" href="#checkout">Go to checkout</a> <a class="btn alt" href="#cart">View cart</a>` }
function setQty(id, q) { if (q > find(id).stock) toast('Insufficient stock'); else if (q >= 1) cart()[id] = Math.floor(q); render() }
const total = () => Object.entries(cart()).reduce((s, [id, q]) => s + (find(id)?.price || 0) * q, 0);
function place(e) {
    e.preventDefault(); const items = Object.entries(cart());
    if (items.some(([id, q]) => !find(id) || find(id).stock < q)) { toast('An item is no longer available. Update your cart.'); return go('#cart') }
    const o = { id: 1001 + orders.length, user: me.email, ...Object.fromEntries(new FormData(e.target)), total: total(), status: 'Pending', date: new Date().toLocaleDateString(), items: items.map(([id, qty]) => ({ id: +id, qty, name: find(id).name, price: find(id).price })) };
    o.items.forEach(i => find(i.id).stock -= i.qty); orders.push(o); carts[me.email] = {}; go('#success-' + o.id)
}
// run forms from the button click, so they also work where form submission is blocked
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); return go(a.getAttribute('href')) } const b = e.target.closest('button'), f = b && b.type === 'submit' && b.form; if (!f) return; e.preventDefault(); if (f.reportValidity()) f.onsubmit({ preventDefault() { }, target: f }) });
document.addEventListener('keydown', e => { const t = e.target; if (e.key !== 'Enter' || t.tagName !== 'INPUT' || !t.form) return; e.preventDefault(); t.form.querySelector('button:not([type=button])')?.click() });
onkeydown = e => e.key === 'Escape' && drawer(false);
onhashchange = () => { drawer(false); scrollTo(0, 0); render() }; render();
