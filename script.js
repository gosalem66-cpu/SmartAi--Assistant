// script.js - متجر الصيدلية (منتجات، سلة، شات)
const PRODUCTS = [
  {id:1,name:'Panadol - باراسيتامول 500 مجم (20 قرص)',price:35,desc:'مسكن وخافض للحرارة',img:'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.facebook.com%2Fguercif77news%2Fposts%2F%25D9%2581%25D8%25B1%25D9%2586%25D8%25B3%25D8%25A7-%25D8%25AA%25D9%2585%25D9%2586%25D8%25B9-%25D8%25AF%25D9%2588%25D9%2584%25D9%258A%25D8%25A8%25D8%25B1%25D8%25A7%25D9%2586-%25D8%25A8%25D8%25B3%25D8%25A8%25D8%25A8-%25D8%25AE%25D8%25B7%25D9%2588%25D8%25B1%25D8%25AA%25D9%2587%25D8%25A7-%25D8%25B9%25D9%2584%25D9%2589-%25D8%25A7%25D9%2584%25D9%2583%25D8%25A8%25D8%25AF%25D8%25A3%25D8%25B9%25D9%2584%25D9%2586%25D8%25AA-%25D8%25A7%25D9%2584%25D9%2588%25D9%2583%25D8%25A7%25D9%2584%25D8%25A9-%25D8%25A7%25D9%2584%25D9%2581%25D8%25B1%25D9%2586%25D8%25B3%25D9%258A%25D8%25A9-%25D9%2584%25D9%2584%25D8%25A3%25D8%25AF%25D9%2588%25D9%258A%25D8%25A9-%25D8%25A3%25D9%2585%25D8%25B3-%25D8%25A7%25D9%2584%25D8%25AB%2F1411185869037590%2F&psig=AOvVaw1fNNnwMTCKpFMNB929xYPF&ust=1759509921757000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLCl8bD7hZADFQAAAAAdAAAAABAE',cat:'مضادات'},
  {id:2,name:'Ibuprofen 200mg - ايبوبروفين',price:32,desc:'مسكن وخافض للحرارة',img:'https://upload.wikimedia.org/wikipedia/commons/6/62/200mg_ibuprofen_tablets.jpg',source:'https://commons.wikimedia.org/wiki/File:200mg_ibuprofen_tablets.jpg',cat:'مضادات'},
  {id:3,name:'Amoxicillin 500mg - أموكسيسيلين (20 كبسولة)',price:65,desc:'مضاد حيوي واسع الطيف',img:'https://upload.wikimedia.org/wikipedia/commons/2/2c/Amoxicillin_500mg_capsules_on_a_plate_%28Sandoz%29.jpg',source:'https://commons.wikimedia.org/wiki/File:Amoxicillin_500mg_capsules_on_a_plate_(Sandoz).jpg',cat:'مضادات'},
  {id:4,name:'Darm Activ - دعم الهضم (Dr. Wolz)',price:175,desc:'بروبيوتيك يدعم الفلورا المعوية',img:'https://www.wolz.de/en/wp-content/uploads/sites/2/2019/02/darm-activ-400g.png',source:'https://www.wolz.de/en/products/for-a-healthy-intestinal-tract/darm-activ-dr-wolz',cat:'مستحضرات'},
  {id:5,name:'Omega-3 - أوميجا 3 (60 كبسولة)',price:120,desc:'مكمل غذائي لصحة القلب',img:'https://upload.wikimedia.org/wikipedia/commons/6/6a/Omega_3_capsules_in_a_bottle_%2852715343808%29.jpg',source:'https://commons.wikimedia.org/wiki/File:Omega_3_capsules_in_a_bottle_(52715343808).jpg',cat:'فيتامينات'},
  {id:6,name:'Vitamin D3 1000 IU - فيتامين د',price:80,desc:'يدعم صحة العظام',img:'https://upload.wikimedia.org/wikipedia/commons/0/0b/Vitamin_D3.jpg',source:'https://commons.wikimedia.org/wiki/Category:Vitamin_D',cat:'فيتامينات'},
  {id:7,name:'Cetirizine - مضاد حساسية',price:40,desc:'يخفف أعراض الحساسية',img:'https://upload.wikimedia.org/wikipedia/commons/7/7d/Cetirizine_tablets.jpg',source:'https://commons.wikimedia.org/wiki/Category:Antihistamines',cat:'مضادات'},
  {id:8,name:'Paracetamol suppositories - لبوس بانادول',price:22,desc:'مسكن للأطفال وخافض للحرارة',img:'https://upload.wikimedia.org/wikipedia/commons/2/28/Panadol_suppositories.jpg',source:'https://commons.wikimedia.org/wiki/File:Panadol_suppositories.jpg',cat:'أطفال'},
  {id:9,name:'Glucose Test Strips - شرائط سكر',price:120,desc:'شرائط لأجهزة قياس السكر',img:'https://via.placeholder.com/400x300?text=Glucose+Strips',source:'',cat:'أجهزة طبية'},
  {id:10,name:'Blood Pressure Monitor - جهاز قياس ضغط',price:450,desc:'جهاز رقمي موثوق',img:'https://via.placeholder.com/400x300?text=BP+Monitor',source:'',cat:'أجهزة طبية'},
  // ... (باقي المنتجات الأساسية من 11 إلى 100) ...
  {id:101,name:"L'Oreal Revitalift Night Cream",price:360,desc:'كريم ليلي لتجديد البشرة من لوريال',img:'https://via.placeholder.com/400x300?text=L%27Oreal+Revitalift',source:'',cat:'تجميل'},
  {id:102,name:'NIVEA Q10 Anti-Wrinkle Cream',price:155,desc:'كريم لمقاومة التجاعيد من نيفيا',img:'https://via.placeholder.com/400x300?text=Nivea+Q10',source:'',cat:'تجميل'},
  {id:103,name:'The Ordinary Hyaluronic Acid 2% + B5',price:420,desc:'سيروم مرطب بحمض الهيالورونيك',img:'https://via.placeholder.com/400x300?text=The+Ordinary+HA',source:'',cat:'تجميل'},
  {id:104,name:'Garnier Micellar Water',price:220,desc:'مزيل مكياج ومنظف للبشرة',img:'https://via.placeholder.com/400x300?text=Garnier+Micellar',source:'',cat:'تجميل'},
  {id:105,name:'Neutrogena Hydro Boost Gel Cream',price:420,desc:'مرطب مائي غني بالهيالورونيك',img:'https://via.placeholder.com/400x300?text=Neutrogena+Hydro+Boost',source:'',cat:'تجميل'},
  {id:106,name:'Bioderma Sensibio H2O 250ml',price:290,desc:'ماء ميسيلار مناسب للبشرة الحساسة',img:'https://via.placeholder.com/400x300?text=Bioderma+Sensibio',source:'',cat:'تجميل'},
  {id:107,name:'CeraVe Moisturizing Cream',price:420,desc:'مرطب غني بالسيراميدات',img:'https://via.placeholder.com/400x300?text=CeraVe+Moisturizer',source:'',cat:'تجميل'},
  {id:108,name:'La Roche-Posay Effaclar Gel',price:220,desc:'جل منظف للبشرة الدهنية',img:'https://via.placeholder.com/400x300?text=Effaclar+Gel',source:'',cat:'تجميل'},
  {id:109,name:'Maybelline Fit Me Concealer',price:180,desc:'كونسيلر لتغطية العيوب',img:'https://via.placeholder.com/400x300?text=Maybelline+Concealer',source:'',cat:'تجميل'},
  {id:110,name:'Vichy Mineral 89 50ml',price:680,desc:'سيروم مقو لحاجز البشرة',img:'https://via.placeholder.com/400x300?text=Vichy+Mineral+89',source:'',cat:'تجميل'},
  {id:111,name:'Olay Regenerist Micro-Sculpting Cream',price:470,desc:'كريم لمقاومة الشيخوخة',img:'https://via.placeholder.com/400x300?text=Olay+Regenerist',source:'',cat:'تجميل'},
  {id:112,name:'Eucerin Hyaluron-Filler Day Cream',price:520,desc:'كريم نهاري لملء التجاعيد',img:'https://via.placeholder.com/400x300?text=Eucerin+Hyaluron',source:'',cat:'تجميل'},
  {id:113,name:'Dove Beauty Bar',price:35,desc:'صابون لطيف للبشرة',img:'https://via.placeholder.com/400x300?text=Dove+Bar',source:'',cat:'تجميل'},
  {id:114,name:'Cetaphil Gentle Skin Cleanser',price:220,desc:'منظف لطيف مناسب للحساسية',img:'https://via.placeholder.com/400x300?text=Cetaphil+Cleanser',source:'',cat:'تجميل'},
  {id:115,name:'Revlon ColorStay Foundation',price:340,desc:'فاونديشن طويل الأمد',img:'https://via.placeholder.com/400x300?text=Revlon+ColorStay',source:'',cat:'تجميل'},
  {id:116,name:'Clinique Moisture Surge',price:600,desc:'مرطب مكثف من كلينيك',img:'https://via.placeholder.com/400x300?text=Clinique+Moisture+Surge',source:'',cat:'تجميل'},
  {id:117,name:'Avene Thermal Spring Water',price:260,desc:'ماء حراري لتهدئة البشرة',img:'https://via.placeholder.com/400x300?text=Avene+Thermal+Water',source:'',cat:'تجميل'},
  {id:118,name:'Simple Micellar Wipes',price:95,desc:'مناديل ميسيلار لطيفة',img:'https://via.placeholder.com/400x300?text=Simple+Wipes',source:'',cat:'تجميل'},
  {id:119,name:'Eveline Hyaluron Serum',price:210,desc:'سيروم مرطب',img:'https://via.placeholder.com/400x300?text=Eveline+Hyaluron',source:'',cat:'تجميل'},
  {id:120,name:'The Body Shop Vitamin E Cream',price:340,desc:'مرطب غني بفيتامين E',img:'https://via.placeholder.com/400x300?text=Body+Shop+Vitamin+E',source:'',cat:'تجميل'},
  {id:121,name:'Nuxe Dry Oil',price:560,desc:'زيت جاف متعدد الاستخدامات',img:'https://via.placeholder.com/400x300?text=Nuxe+Dry+Oil',source:'',cat:'تجميل'},
  {id:122,name:'Lancome Genifique Serum',price:1250,desc:'سيروم مضاد للشيخوخة',img:'https://via.placeholder.com/400x300?text=Lancome+Genifique',source:'',cat:'تجميل'},
  {id:123,name:'Bioderma Atoderm Cream',price:420,desc:'مرطب مكثف للبشرة الجافة',img:'https://via.placeholder.com/400x300?text=Bioderma+Atoderm',source:'',cat:'تجميل'},
  {id:124,name:'Kiehls Ultra Facial Cream',price:900,desc:'مرطب يومي مشهور',img:'https://via.placeholder.com/400x300?text=Kiehls+Ultra+Facial',source:'',cat:'تجميل'},
  {id:125,name:'Estee Lauder Advanced Night Repair',price:1400,desc:'سيروم تجديد ليلي',img:'https://via.placeholder.com/400x300?text=Estee+Lauder+ANR',source:'',cat:'تجميل'},
  {id:126,name:'Maybelline Lash Sensational Mascara',price:220,desc:'ماسكارا لتكثيف الرموش',img:'https://via.placeholder.com/400x300?text=Maybelline+Mascara',source:'',cat:'تجميل'},
  {id:127,name:'Hada Labo Hyaluronic Lotion',price:380,desc:'تونر مرطب عالي التركيز',img:'https://via.placeholder.com/400x300?text=Hada+Labo',source:'',cat:'تجميل'},
  {id:128,name:'Anthelios SPF50',price:240,desc:'واقي شمس عالي الحماية',img:'https://via.placeholder.com/400x300?text=Anthelios+SPF50',source:'',cat:'تجميل'},
  {id:129,name:'Neutrogena Acne Wash',price:150,desc:'غسول لحب الشباب',img:'https://via.placeholder.com/400x300?text=Neutrogena+Acne+Wash',source:'',cat:'تجميل'},
  {id:130,name:'The Ordinary AHA30 BHA2 Peeling',price:420,desc:'محلول تقشير منزلي (استخدم بحذر)',img:'https://via.placeholder.com/400x300?text=The+Ordinary+Peeling',source:'',cat:'تجميل'},
  {id:131,name:'Garnier Fructis Shampoo',price:95,desc:'شامبو لتقوية الشعر',img:'https://via.placeholder.com/400x300?text=Garnier+Shampoo',source:'',cat:'تجميل'},
  {id:132,name:'Pantene Repair Shampoo',price:120,desc:'شامبو إصلاح للشعر التالف',img:'https://via.placeholder.com/400x300?text=Pantene+Shampoo',source:'',cat:'تجميل'},
  {id:133,name:'Head & Shoulders Anti-Dandruff',price:130,desc:'شامبو ضد القشرة',img:'https://via.placeholder.com/400x300?text=Head+Shoulders',source:'',cat:'تجميل'},
  {id:134,name:'Dove Conditioner',price:95,desc:'بلسم مغذي للشعر',img:'https://via.placeholder.com/400x300?text=Dove+Conditioner',source:'',cat:'تجميل'},
  {id:135,name:'Elvive Hair Mask',price:160,desc:'قناع مغذي للشعر',img:'https://via.placeholder.com/400x300?text=Elvive+Mask',source:'',cat:'تجميل'},
  {id:136,name:'Schwarzkopf Color Shampoo',price:150,desc:'شامبو للحفاظ على لون الشعر',img:'https://via.placeholder.com/400x300?text=Schwarzkopf+Color',source:'',cat:'تجميل'},
  {id:137,name:'Batiste Dry Shampoo',price:95,desc:'شامبو جاف لتنظيف سريع',img:'https://via.placeholder.com/400x300?text=Batiste+Dry+Shampoo',source:'',cat:'تجميل'},
  {id:138,name:'Garnier Toner',price:80,desc:'تونر منعش للبشرة',img:'https://via.placeholder.com/400x300?text=Garnier+Toner',source:'',cat:'تجميل'},
  {id:139,name:'Nivea Lip Balm',price:35,desc:'مرطب للشفاه',img:'https://via.placeholder.com/400x300?text=Nivea+Lip+Balm',source:'',cat:'تجميل'},
  {id:140,name:'Balea Hand Cream',price:45,desc:'كريم يدين مغذي',img:'https://via.placeholder.com/400x300?text=Balea+Hand+Cream',source:'',cat:'تجميل'},
  {id:141,name:'Maybelline SuperStay Matte Ink',price:210,desc:'روج طويل الأمد',img:'https://via.placeholder.com/400x300?text=Maybelline+Lipstick',source:'',cat:'تجميل'},
  {id:142,name:'Revlon Lipstick',price:190,desc:'روج بتغطية مثالية',img:'https://via.placeholder.com/400x300?text=Revlon+Lipstick',source:'',cat:'تجميل'},
  {id:143,name:'Clarins Double Serum',price:980,desc:'سيروم مزدوج متعدد الفوائد',img:'https://via.placeholder.com/400x300?text=Clarins+Serum',source:'',cat:'تجميل'},
  {id:144,name:'Shiseido Sunscreen',price:760,desc:'واقي شمس فاخر',img:'https://via.placeholder.com/400x300?text=Shiseido+Sunscreen',source:'',cat:'تجميل'},
  {id:145,name:'Biotene Oral Gel',price:120,desc:'جل لترطيب الفم',img:'https://via.placeholder.com/400x300?text=Biotene+Gel',source:'',cat:'تجميل'},
  {id:146,name:'Dermalogica Microfoliant',price:950,desc:'مقشر يومي لطيف',img:'https://via.placeholder.com/400x300?text=Dermalogica+Microfoliant',source:'',cat:'تجميل'},
  {id:147,name:'Brow Kit',price:130,desc:'عدة تحديد الحواجب',img:'https://via.placeholder.com/400x300?text=Brow+Kit',source:'',cat:'تجميل'},
  {id:148,name:'Clay Face Mask',price:90,desc:'قناع طيني لتنظيف المسام',img:'https://via.placeholder.com/400x300?text=Clay+Mask',source:'',cat:'تجميل'},
  {id:149,name:'Squalane Oil',price:220,desc:'زيت سكوالان لترطيب البشرة',img:'https://via.placeholder.com/400x300?text=Squalane+Oil',source:'',cat:'تجميل'},
  {id:150,name:'Vitamin C Serum 30ml',price:320,desc:'سيروم فيتامين سي لمقاومة التصبغات',img:'https://via.placeholder.com/400x300?text=Vitamin+C+Serum',source:'',cat:'تجميل'}
    {id:1,name:'Panadol - باراسيتامول 500 مجم (20 قرص)',price:35,desc:'مسكن وخافض للحرارة',img:'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.facebook.com%2Fguercif77news%2Fposts%2F%25D9%2581%25D8%25B1%25D9%2586%25D8%25B3%25D8%25A7-%25D8%25AA%25D9%2585%25D9%2586%25D8%25B9-%25D8%25AF%25D9%2588%25D9%2584%25D9%258A%25D8%25A8%25D8%25B1%25D8%25A7%25D9%2586-%25D8%25A8%25D8%25B3%25D8%25A8%25D8%25A8-%25D8%25AE%25D8%25B7%25D9%2588%25D8%25B1%25D8%25AA%25D9%2587%25D8%25A7-%25D8%25B9%25D9%2584%25D9%2589-%25D8%25A7%25D9%2584%25D9%2583%25D8%25A8%25D8%25AF%25D8%25A3%25D8%25B9%25D9%2584%25D9%2586%25D8%25AA-%25D8%25A7%25D9%2584%25D9%2588%25D9%2583%25D8%25A7%25D9%2584%25D8%25A9-%25D8%25A7%25D9%2584%25D9%2581%25D8%25B1%25D9%2586%25D8%25B3%25D9%258A%25D8%25A9-%25D9%2584%25D9%2584%25D8%25A3%25D8%25AF%25D9%2588%25D9%258A%25D8%25A9-%25D8%25A3%25D9%2585%25D8%25B3-%25D8%25A7%25D9%2584%25D8%25AB%2F1411185869037590%2F&psig=AOvVaw1fNNnwMTCKpFMNB929xYPF&ust=1759509921757000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCLCl8bD7hZADFQAAAAAdAAAAABAE',cat:'مضادات'},
];

// UI elements
const productsEl = document.getElementById('products');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const orderNow = document.getElementById('orderNow');
const consultBtn = document.getElementById('consultBtn');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');

let cart = JSON.parse(localStorage.getItem('cart')||'[]');
function saveCart(){localStorage.setItem('cart',JSON.stringify(cart));updateCartUI();}
function updateCartUI(){cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0)}

function renderProducts(list=PRODUCTS){productsEl.innerHTML='';
  list.forEach(p=>{
    const card = document.createElement('div');card.className='card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <h3 title="${p.name}">${p.name}</h3>
      <div style="color:var(--muted);font-size:14px">${p.desc}</div>
      <div class="meta">
        <div class="price">${p.price} ج.م</div>
        <div>
          <button class="btn" onclick="addToCart(${p.id})">أضف للسلة</button>
          <button class="btn alt" style="margin-right:8px" onclick="showProduct(${p.id})">تفاصيل</button>
        </div>
      </div>
      <small style="color:#999;font-size:12px">مصدر الصورة: ${p.source?`<a href="${p.source}" target="_blank">عرض</a>`:'غير محدد'}</small>
    `;
    productsEl.appendChild(card);
  })
}

function showProduct(id){const p = PRODUCTS.find(x=>x.id===id);modalContent.innerHTML = `
  <h2 id="modalTitle">${p.name}</h2>
  <img src="${p.img}" alt="${p.name}" style="width:100%;height:260px;object-fit:contain;border-radius:8px;margin-top:8px">
  <p style="margin-top:8px;color:var(--muted)">${p.desc}</p>
  <p style="font-weight:800;color:var(--green);font-size:18px">السعر: ${p.price} ج.م</p>
  <p style="font-size:12px;color:#777">مصدر الصورة: ${p.source?`<a href="${p.source}" target="_blank">${p.source}</a>`:'غير محدد'}</p>
  <div style="display:flex;gap:8px;margin-top:12px">
    <button class="btn" onclick="addToCart(${p.id},1,true)">أطلب الآن عبر واتساب</button>
    <button class="btn alt" style="margin-right:8px" onclick="addToCart(${p.id})">أضف للسلة</button>
  </div>
`;modal.classList.add('open');}

closeModal.addEventListener('click',()=>modal.classList.remove('open'));

function addToCart(id,qty=1,direct=false){const p = PRODUCTS.find(x=>x.id===id);
  const found = cart.find(i=>i.id===id);
  if(found){found.qty += qty}else{cart.push({id:p.id,name:p.name,price:p.price,qty})}
  saveCart();
  if(direct){openWhatsAppOrder();}
}

cartBtn.addEventListener('click',()=>{renderCartModal();modal.classList.add('open');})

function renderCartModal(){if(cart.length===0){modalContent.innerHTML='<h2>السلة فارغة</h2><p>أضف منتجات ثم اعرض السلة.</p>';return}
  let html = '<h2>سلة الطلب</h2><div>';
  let total=0;
  cart.forEach(item=>{total += item.price*item.qty; html += `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #eee"><div>${item.name} × ${item.qty}</div><div>${item.price*item.qty} ج.م</div></div>`});
  html += `</div><p style="font-weight:800;margin-top:8px">الإجمالي: ${total} ج.م</p>`;
  html += `<div style="margin-top:12px;display:flex;gap:8px"><button class="btn" onclick="openWhatsAppOrder()">اطلب عبر واتساب</button><button class="btn alt" onclick="clearCart()">تفريغ السلة</button></div>`;
  modalContent.innerHTML = html;
}

function clearCart(){cart=[];saveCart();renderCartModal();}

function openWhatsAppOrder(){
  if(cart.length===0){alert('السلة فارغة');return}
  const phone = '201010277312';
  let text = `مرحبا صيدلية أحمد أبونور%0Aطلب جديد:%0A`;
  let total=0;
  cart.forEach(it=>{text += `- ${encodeURIComponent(it.name)} x ${it.qty} = ${it.price*it.qty} ج.م%0A`; total+=it.price*it.qty});
  text += `%0Aالإجمالي: ${total} ج.م%0Aالاسم:%0Aالعنوان:%0Aرقم للتواصل:%0A`;
  const url = `https://wa.me/${phone}?text=${text}`;
  window.open(url,'_blank');
}

consultBtn.addEventListener('click',()=>{
  const phone = '201010277312';
  const text = encodeURIComponent('أحتاج استشارة طبية (تفاصيل)...');
  window.open(`https://wa.me/${phone}?text=${text}`,'_blank');
});

orderNow.addEventListener('click',()=>{if(cart.length===0){window.scrollTo({top:document.querySelector('.grid').offsetTop-20,behavior:'smooth'})}else{renderCartModal();modal.classList.add('open')}})

// Search and filter
searchInput.addEventListener('input',()=>applyFilters())
categoryFilter.addEventListener('change',()=>applyFilters())
function applyFilters(){const q = searchInput.value.trim().toLowerCase();const cat = categoryFilter.value;let list = PRODUCTS.filter(p=>p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));if(cat!=='all') list = list.filter(p=>p.cat===cat);renderProducts(list)}

// Admin add
document.getElementById('adminAdd').addEventListener('click',()=>{
  const name = document.getElementById('adminName').value.trim();
  const price = parseFloat(document.getElementById('adminPrice').value)||0;
  const img = document.getElementById('adminImg').value.trim()||'https://via.placeholder.com/400x300?text=Product';
  const cat = document.getElementById('adminCat').value;
  if(!name){alert('ادخل اسم المنتج');return}
  const id = PRODUCTS.length+1;
  PRODUCTS.push({id,name,price,desc:'وصف افتراضي',img,source:img,cat});
  renderProducts();
  alert('تمت إضافة المنتج محليًا');
})

// Export CSV
document.getElementById('adminExport').addEventListener('click',()=>{
  const csvRows = [['id','name','price','desc','img','source','cat']];
  PRODUCTS.forEach(p=>csvRows.push([p.id,`"${p.name.replace(/"/g,'""')}"`,p.price,`"${(p.desc||'').replace(/"/g,'""')}"`,p.img||'',p.source||'',p.cat||'']));
  const csvContent = csvRows.map(r=>r.join(',')).join('\n');
  const blob = new Blob([csvContent],{type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');a.href = url;a.download = 'products.csv';a.click();
  URL.revokeObjectURL(url);
})

// Chat widget behavior (basic rules)
const openChat = document.getElementById('openChat');
const chatBox = document.getElementById('chatBox');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');

openChat.addEventListener('click',()=>{chatBox.classList.toggle('open');});

function appendMessage(text, from='bot'){
  const el = document.createElement('div');
  el.style.marginBottom='8px';
  el.style.fontSize='14px';
  if(from==='user'){el.style.textAlign='right';el.textContent = text}else{el.style.textAlign='left';el.innerHTML = text}
  chatMessages.appendChild(el);chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botReply(userText) {
  const q = userText.toLowerCase();
  let reply = '';

  // 🕒 تحية ذكية حسب الوقت
  const hour = new Date().getHours();
  let greeting = '';
  if (hour < 12) greeting = 'صباح الخير 🌞';
  else if (hour < 18) greeting = 'مساء الخير 🌤️';
  else greeting = 'مساء النور 🌙';

  // 🌡️ أمراض عامة
  if (/صداع|صداعي/.test(q)) reply = 'الصداع شائع وقد يكون من الإرهاق أو قلة النوم. استخدم باراسيتامول، وإن استمر أكثر من 3 أيام استشر الطبيب.';
  else if (/حمى|حرارة|خافض/.test(q)) reply = 'لعلاج الحمى استخدم باراسيتامول أو إيبوبروفين، واهتم بالترطيب. استشر الطبيب إن استمرت الحرارة.';
  else if (/سعال|كحة/.test(q)) reply = 'الكحة الجافة تحتاج مهدئ، أما المصحوبة ببلغم فتحتاج طارد بلغم. اشرب سوائل دافئة وابتعد عن التدخين.';
  else if (/برد|زكام|رشح/.test(q)) reply = 'لعلاج البرد: راحة، سوائل، بخاخ أنف ملحي، ومسكن عند الحاجة. المضادات لا تفيد نزلات البرد العادية.';
  else if (/دوخة|غثيان/.test(q)) reply = 'الدوخة والغثيان قد تكون من انخفاض الضغط أو فقر الدم. تناول وجبة خفيفة، وإن استمرت راجع الطبيب.';
  else if (/تعب|إرهاق/.test(q)) reply = 'التعب قد يكون بسبب قلة النوم أو نقص الفيتامينات. احصل على راحة كافية، وتحقق من فحص الدم.';
  else if (/إسهال/.test(q)) reply = 'الإسهال يحتاج سوائل كثيرة ومحاليل إماهة. تجنب الأطعمة الدهنية، واستشر الطبيب إن كان شديدًا.';
  else if (/إمساك/.test(q)) reply = 'اشرب ماء بكثرة وتناول أطعمة غنية بالألياف. يمكن استخدام لاكتيولوز أو ملينات خفيفة بإشراف الطبيب.';
  else if (/ألم بطن|مغص/.test(q)) reply = 'قد يكون بسبب القولون أو عسر الهضم. استخدم سباسمول أو ديسفلاتيل حسب الحالة. راجع الطبيب لو الألم شديد.';
  else if (/قولون/.test(q)) reply = 'القولون العصبي يحتاج نظام غذائي متوازن وتجنب الأطعمة المهيجة. يمكن استخدام دواء سباسكولون.';
  else if (/انتفاخ/.test(q)) reply = 'الانتفاخ غالبًا من الغازات، حاول تقليل البقوليات والمياه الغازية، واستخدم ديسفلاتيل.';
  else if (/ارتجاع|حموضة/.test(q)) reply = 'لتقليل الحموضة تجنب الأكل الدسم ووجبات الليل. استخدم دواء أوميبرازول أو فاموتيدين.';
  else if (/احتباس بول|تبول صعب/.test(q)) reply = 'الاحتباس البولي حالة طارئة، يُنصح بالتوجه للطوارئ فورًا، فقد يحتاج إلى قسطرة وعلاج السبب.';
  else if (/التهاب بول|حرقان بول/.test(q)) reply = 'اشرب ماء كثيرًا. يمكن استخدام مضاد حيوي مثل سيبروفلوكساسين، ولكن الأفضل تحليل بول قبل العلاج.';
  else if (/جرعة|متى/.test(q)) reply = 'الجرعة تختلف حسب الدواء والعمر. اذكر اسم الدواء وسأوضح لك الجرعة الشائعة.';
  else if (/دواء|علاج/.test(q)) reply = 'اذكر اسم الدواء أو الحالة ليتم تحديد العلاج المناسب.';
  // أضف التحية قبل الرد
  reply = `${greeting}\n${reply}`;

  // 🔊 تفعيل الرد الصوتي
  speak(reply);

  return reply;
}

// 🗣️ دالة تحويل النص إلى كلام
function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA'; // العربية السعودية (نطق واضح)
    utterance.rate = 1;       // سرعة طبيعية
    utterance.pitch = 1;      // نغمة طبيعية
    speechSynthesis.speak(utterance);
  } else {
    console.warn('🎤 ميزة النطق غير مدعومة في هذا المتصفح.');
  }
}


sendChat.addEventListener('click',()=>{
  const txt = chatInput.value.trim();
  if(!txt) return; appendMessage(txt,'user');
  const reply = botReply(txt); setTimeout(()=>{appendMessage(reply,'bot');},400);
  setTimeout(()=>{
    const waBtn = document.createElement('div'); waBtn.style.marginTop='8px'; waBtn.innerHTML = `<button class="btn" onclick="openWhatsAppConsult(encodeURIComponent('${txt}'))">أرسل الاستشارة عبر واتساب</button>`;
    chatMessages.appendChild(waBtn); chatMessages.scrollTop = chatMessages.scrollHeight;
  },600);
  chatInput.value='';
});

function openWhatsAppConsult(encodedText){
  const phone = '201010277312';
  const text = `استشارة من موقع الصيدلية: ${decodeURIComponent(encodedText)}%0Aالاسم:%0Aالعمر:%0Aالأعراض:`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`,'_blank');
}

// initial render
renderProducts();updateCartUI();

// close modal on Esc
window.addEventListener('keydown',e=>{if(e.key==='Escape') modal.classList.remove('open')});
