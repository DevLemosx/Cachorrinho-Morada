/* ────────────── CONFIG ────────────── */
const WA           = '5591980791842';
const LOGO_URL     = '';
const DELIVERY_FEE = 8;

/* ────────────── ADICIONAIS ────────────── */
const ADICIONAIS = [
  {id:'ad_carne',   emoji:'🥩', name:'Carne extra',       price:6},
  {id:'ad_bacon',   emoji:'🥓', name:'Bacon',             price:4},
  {id:'ad_cal',     emoji:'🌭', name:'Calabresa',         price:4},
  {id:'ad_ched',    emoji:'🧀', name:'Cheddar',           price:4},
  {id:'ad_ovo',     emoji:'🍳', name:'Ovo',               price:3},
  {id:'ad_queijo',  emoji:'🧀', name:'Queijo',            price:3},
  {id:'ad_presunto',emoji:'🍖', name:'Presunto',          price:3},
  {id:'ad_maio',    emoji:'🫙', name:'Maionese Caseira',  price:3},
  {id:'ad_salsicha',emoji:'🌭', name:'Salsicha',          price:2},
];

/* ────────────── COMBO DRINKS ────────────── */
const COMBO_DRINKS = {
  refri: ['Coca-Cola','Guaraná Antarctica','Fanta Laranja','Sprite'],
  suco:  ['Suco de Acerola','Suco de Maracujá'],
};

/* ────────────── CARDÁPIO ────────────── */
const menu = [
  {
    id:'hamburgueres', anchorId:'sec-hamburgueres',
    icon:'🍔', title:'Hambúrgueres Artesanais',
    type:'burger',
    subtext:'Todos levam molho barbecue',
    items:[
      {id:'h1', emoji:'🍔', name:'Clássico',    price:14, desc:'Carne, queijo, presunto'},
      {id:'h2', emoji:'🥗', name:'X-Salada',    price:15, desc:'Carne, queijo, presunto, tomate, alface, milho'},
      {id:'h3', emoji:'⭐', name:'X-Clássico',  price:18, desc:'Carne, queijo, presunto, ovo, batata palha, milho, tomate, alface', hot:true},
      {id:'h4', emoji:'🌶️', name:'X-Calabresa', price:19, desc:'Carne, queijo, presunto, calabresa, tomate, alface'},
      {id:'h5', emoji:'🥓', name:'X-Bacon',     price:19, desc:'Carne, queijo, presunto, bacon, tomate, alface'},
    ]
  },
  {
    id:'bigs', anchorId:'sec-bigs',
    icon:'🔥', title:'Big Hambúrgueres',
    type:'burger',
    subtext:'Artesanais com ingredientes generosos',
    items:[
      {id:'b1', emoji:'🥚', name:'Eggs-Bacon',      price:22, desc:'Carne, queijo, presunto, bacon, ovo, batata palha, milho, tomate, alface'},
      {id:'b2', emoji:'🌭', name:'Big-Calabresa',   price:22, desc:'Carne, queijo, presunto, calabresa, ovo, batata palha, milho, tomate, alface'},
      {id:'b3', emoji:'⭐', name:'X-Tudão',         price:25, desc:'Carne, queijo, presunto, calabresa, salsicha, ovo, bacon, batata palha, milho, tomate, alface', hot:true},
      {id:'b4', emoji:'👑', name:'Big das Moradas', price:33, desc:'2 Carnes, 2 queijos, 2 presuntos, calabresa, salsicha, ovo, bacon, batata palha, milho, tomate, alface'},
    ]
  },
  {
    id:'hotdogs', anchorId:'sec-hotdogs',
    icon:'🌭', title:'Hot Dogs',
    type:'simple',
    subtext:'Todos levam: pão, molho de tomate, maionese caseira, batata palha, milho, queijo parmesão e uva passas',
    items:[
      {id:'hd1',  emoji:'⭐', name:'Morada Top',        price:14, desc:'Calabresa, frango e salsicha', hot:true},
      {id:'hd2',  emoji:'⭐', name:'Cachorrão',         price:10, desc:'Com 2 salsichas', hot:true},
      {id:'hd3',  emoji:'✨', name:'Dog Burg',          price:16, desc:'Carne artesanal de hambúrguer, calabresa fina, molho barbecue', isnew:true},
      {id:'hd4',  emoji:'🥓', name:'Hot Bacon',         price:15, desc:'Calabresa, frango e bacon'},
      {id:'hd5',  emoji:'🌭', name:'Calabresa c/ Frango',price:13, desc:'Calabresa e frango'},
      {id:'hd6',  emoji:'🌭', name:'Calabresa c/ Salsicha',price:12, desc:'Calabresa e salsicha'},
      {id:'hd7',  emoji:'🐔', name:'Galinha Mista',     price:12, desc:'Frango e salsicha'},
      {id:'hd8',  emoji:'🐔', name:'Galinhão',          price:11, desc:'Frango desfiado'},
      {id:'hd9',  emoji:'🌭', name:'Calabresa',         price:11, desc:'1 Calabresa fina'},
      {id:'hd10', emoji:'🌭', name:'Cachorrinho',       price:9,  desc:'Com 1 salsicha'},
    ]
  },
  {
    id:'caldos', anchorId:'sec-caldos',
    icon:'🥣', title:'Caldos',
    type:'simple',
    subtext:'500ml · acompanha torrada e cheiro verde',
    items:[
      {id:'ca1', emoji:'🥣', name:'Carne Simples',   price:14, desc:'Base de macaxeira e carne'},
      {id:'ca2', emoji:'🥚', name:'Carne com Ovo',   price:15, desc:'Base de macaxeira, carne e ovo'},
      {id:'ca3', emoji:'🌭', name:'Com Calabresa',   price:17, desc:'Base de macaxeira, carne, ovo, calabresa e queijo'},
      {id:'ca4', emoji:'✨', name:'Com Bacon',       price:18, desc:'Base de macaxeira, carne, ovo, bacon e queijo', isnew:true},
    ]
  },
  {
    id:'batatas', anchorId:'sec-batatas',
    icon:'🍟', title:'Batata Frita',
    type:'simple',
    subtext:'',
    items:[
      {id:'bt1', emoji:'🍟', name:'Batata P (190g)',           price:12, desc:'Batata frita crocante'},
      {id:'bt2', emoji:'🍟', name:'Batata M (300g)',           price:15, desc:'Batata frita crocante'},
      {id:'bt3', emoji:'⭐', name:'Batata Cheddar e Bacon (400g)', price:24, desc:'Batata frita, cheddar derretido e bacon crocante', hot:true},
    ]
  },
  {
    id:'chapas', anchorId:'sec-chapas',
    icon:'🍽️', title:'Chapas',
    type:'simple',
    subtext:'',
    items:[
      {id:'ch1', emoji:'🍽️', name:'Chapa Moda da Casa',    price:68, desc:'Serve 3 pessoas · Carne, batata frita, calabresa, nugget de frango, macaxeira, azeitona, alface e farofa'},
      {id:'ch2', emoji:'🍽️', name:'Chapa Promocional',     price:56, desc:'Serve 2 pessoas · Carne, batata frita, calabresa, azeitona, alface e farofa'},
    ]
  },
];

/* ────────────── STATE ────────────── */
let cart             = {};
let seq              = 0;
const addonQtys      = {};
const comboDrink     = {};
let expandedId       = null;
let selectedOrderType = null;
let selectedPayment  = null;

/* ────────────── UTILS ────────────── */
const fmt = v => 'R$ ' + v.toFixed(2).replace('.',',');
const $ = id => document.getElementById(id);

function showToast(msg){
  const t=$('toast'); t.textContent=msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2200);
}

function cartCount(){
  return Object.values(cart).reduce((a,e)=>a+e.qty,0);
}
function cartSubtotal(){
  return Object.values(cart).reduce((a,e)=>a+(e.unitPrice*e.qty),0);
}

function updateCartBar(){
  const n=cartCount(), bar=$('cart-bar');
  $('cartCount').textContent=n+' '+(n===1?'item':'itens');
  $('cartTotal').textContent=fmt(cartSubtotal());
  if(n>0) bar.classList.add('visible');
  else bar.classList.remove('visible');
}

/* ────────────── RENDER MENU ────────────── */
function renderMenu(){
  const root=$('menuRoot');
  root.innerHTML='';
  menu.forEach(sec=>{
    const div=document.createElement('section');
    div.className='menu-section';
    div.id=sec.anchorId;

    let html=`
      <div class="section-header">
        <span class="section-icon">${sec.icon}</span>
        <span class="section-title">${sec.title}</span>
      </div>`;
    if(sec.subtext) html+=`<p class="section-sub">${sec.subtext}</p>`;
    html+=`<div class="section-divider"></div><div class="items-grid">`;

    sec.items.forEach(item=>{
      if(sec.type==='drink'){
        html+=renderDrinkCard(item);
      } else if(sec.type==='burger'){
        html+=renderBurgerCard(item, sec);
      } else {
        html+=renderSimpleCard(item);
      }
    });

    html+='</div>';
    div.innerHTML=html;
    root.appendChild(div);
  });
}

function badgeHtml(item){
  if(item.hot)    return `<span class="badge-hot">⭐ Top</span>`;
  if(item.isnew)  return `<span class="badge-new">✨ Novo</span>`;
  return '';
}

function imgHtml(item,size=88){
  if(item.img){
    return `<img src="${item.img}" alt="${item.name}" width="${size}" height="${size}" loading="lazy"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
      <span style="display:none;font-size:${size>60?'2.2':'1.4'}rem">${item.emoji}</span>`;
  }
  return `<span style="font-size:${size>60?'2.2':'1.4'}rem">${item.emoji}</span>`;
}

function renderSimpleCard(item){
  return `
    <div class="item-card" id="card-${item.id}">
      <div class="card-main">
        <div class="card-img-wrap">${imgHtml(item)} ${badgeHtml(item)}</div>
        <div class="card-info">
          <div class="card-name">${item.name}</div>
          <div class="card-desc">${item.desc}</div>
          <div class="card-bottom">
            <span class="card-price">${fmt(item.price)}</span>
            <button class="btn-plus" onclick="addSimple('${item.id}')">+</button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderBurgerCard(item, sec){
  const isCombo = item.id.startsWith('c');
  return `
    <div class="item-card" id="card-${item.id}">
      <div class="card-main" onclick="toggleExpand('${item.id}')">
        <div class="card-img-wrap">${imgHtml(item)} ${badgeHtml(item)}</div>
        <div class="card-info">
          <div class="card-name">${item.name}</div>
          <div class="card-desc">${item.desc}</div>
          <div class="card-bottom">
            <span class="card-price">${fmt(item.price)}</span>
            <button class="btn-plus" onclick="event.stopPropagation();toggleExpand('${item.id}')">+</button>
          </div>
        </div>
      </div>
      <div class="expand-panel" id="ep-${item.id}">
        <div class="expand-inner">
          ${isCombo?renderComboDrink(item.id):''}
          <div class="addons-title">Adicionais</div>
          <div class="addons-grid">${ADICIONAIS.map(a=>renderAddon(item.id,a)).join('')}</div>
          <div class="obs-wrap">
            <div class="obs-label">📝 Observação <span>(opcional)</span></div>
            <textarea class="obs-textarea" id="obs-${item.id}" placeholder="Ex: sem cebola, ponto da carne, molho à parte..."></textarea>
          </div>
          <div class="expand-footer">
            <span class="item-total" id="itotal-${item.id}">${fmt(item.price)}</span>
            <button class="btn-add-cart" onclick="addBurger('${item.id}',${item.price},'${item.name}','${item.emoji}',${isCombo})">Adicionar ao pedido</button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderDrinkCard(item){
  const opts=item.variants.map(v=>`<option value="${v.id}" data-extra="${v.extra}">${v.label}${v.extra?` (+R$ ${v.extra.toFixed(2).replace('.',',')})`:''}` ).join('');
  return `
    <div class="item-card" id="card-${item.id}">
      <div class="card-main">
        <div class="card-img-wrap">${imgHtml(item)}</div>
        <div class="card-info">
          <div class="card-name">${item.name}</div>
          <div class="card-desc">${item.desc}</div>
          <div class="card-bottom">
            <span class="card-price" id="dprice-${item.id}">${fmt(item.price)}</span>
          </div>
        </div>
      </div>
      <div class="drink-variant-wrap">
        <select class="flavor-select" id="flav-${item.id}"
          onchange="updateDrinkPrice('${item.id}',${item.price})">
          <option value="">Escolha o sabor...</option>${opts}
        </select>
        <button class="btn-add-drink" onclick="addDrink('${item.id}',${item.price},'${item.name}','${item.emoji}')">Adicionar</button>
      </div>
    </div>`;
}

function renderComboDrink(itemId){
  const refriOpts=COMBO_DRINKS.refri.map(s=>`<option>${s}</option>`).join('');
  const sucoOpts=COMBO_DRINKS.suco.map(s=>`<option>${s}</option>`).join('');
  return `
    <div class="combo-drink-section">
      <div class="combo-drink-title">Bebida inclusa</div>
      <div class="drink-type-btns">
        <button class="drink-type-btn" id="cdbt-refri-${itemId}" onclick="selectComboDrinkType('${itemId}','refri')">🥤 Refrigerante</button>
        <button class="drink-type-btn" id="cdbt-suco-${itemId}"  onclick="selectComboDrinkType('${itemId}','suco')">🍹 Suco</button>
      </div>
      <select class="combo-flavor-select" id="cdf-${itemId}" style="display:none">
        <option value="">Escolha o sabor...</option>
      </select>
      <div class="combo-drink-error" id="cde-${itemId}">Escolha a bebida antes de adicionar.</div>
    </div>`;
}

function renderAddon(itemId, a){
  const key=`${itemId}-${a.id}`;
  if(!addonQtys[key]) addonQtys[key]=0;
  return `
    <div class="addon-card" id="acard-${key}">
      <div class="addon-img">${a.img?`<img src="${a.img}" alt="${a.name}" width="44" height="44" loading="lazy" onerror="this.style.display='none'">`:''}<span style="${a.img?'display:none':''}font-size:1.4rem">${a.emoji}</span></div>
      <div class="addon-info">
        <div class="addon-name">${a.name}</div>
        <div class="addon-price">+${fmt(a.price)}</div>
        <div class="addon-ctrl">
          <button class="btn-ad" onclick="changeAddon('${itemId}','${a.id}',-1)">−</button>
          <span class="addon-qty" id="aqty-${key}">0</span>
          <button class="btn-ad" onclick="changeAddon('${itemId}','${a.id}',1)">+</button>
        </div>
      </div>
    </div>`;
}

/* ────────────── INTERACTIONS ────────────── */
function toggleExpand(itemId){
  const ep=$(`ep-${itemId}`);
  const card=$(`card-${itemId}`);
  if(expandedId && expandedId!==itemId){
    $(`ep-${expandedId}`).classList.remove('open');
    $(`card-${expandedId}`).classList.remove('expanded');
  }
  if(expandedId===itemId){
    ep.classList.remove('open'); card.classList.remove('expanded');
    expandedId=null;
  } else {
    ep.classList.add('open'); card.classList.add('expanded');
    expandedId=itemId;
    // reset addons display
    ADICIONAIS.forEach(a=>{
      const key=`${itemId}-${a.id}`;
      addonQtys[key]=0;
      const q=$(`aqty-${key}`); if(q) q.textContent='0';
      const ac=$(`acard-${key}`); if(ac) ac.classList.remove('has-qty');
    });
    const obsEl=$(`obs-${itemId}`); if(obsEl) obsEl.value='';
    updateItemTotal(itemId);
  }
}

function selectComboDrinkType(itemId, type){
  comboDrink[itemId]={type,flavor:''};
  ['refri','suco'].forEach(t=>{
    const b=$(`cdbt-${t}-${itemId}`);
    if(b) b.classList.toggle('active',t===type);
  });
  const sel=$(`cdf-${itemId}`);
  if(sel){
    sel.style.display='block';
    sel.innerHTML=`<option value="">Escolha o sabor...</option>`+
      COMBO_DRINKS[type].map(s=>`<option>${s}</option>`).join('');
    sel.onchange=()=>{
      comboDrink[itemId].flavor=sel.value;
      $(`cde-${itemId}`).style.display='none';
    };
  }
}

function changeAddon(itemId, adId, delta){
  const key=`${itemId}-${adId}`;
  addonQtys[key]=Math.max(0,(addonQtys[key]||0)+delta);
  const q=$(`aqty-${key}`); if(q) q.textContent=addonQtys[key];
  const ac=$(`acard-${key}`); if(ac) ac.classList.toggle('has-qty',addonQtys[key]>0);
  updateItemTotal(itemId);
}

function getBasePrice(itemId){
  for(const sec of menu){
    const it=sec.items.find(i=>i.id===itemId);
    if(it) return it.price;
  }
  return 0;
}

function updateItemTotal(itemId){
  const base=getBasePrice(itemId);
  const adTotal=ADICIONAIS.reduce((s,a)=>s+(addonQtys[`${itemId}-${a.id}`]||0)*a.price,0);
  const el=$(`itotal-${itemId}`); if(el) el.textContent=fmt(base+adTotal);
}

function updateDrinkPrice(itemId, base){
  const sel=$(`flav-${itemId}`);
  const opt=sel.options[sel.selectedIndex];
  const extra=opt?parseFloat(opt.dataset.extra||0):0;
  const el=$(`dprice-${itemId}`); if(el) el.textContent=fmt(base+extra);
}

/* ────────────── ADD TO CART ────────────── */
function addSimple(itemId){
  for(const sec of menu){
    const item=sec.items.find(i=>i.id===itemId);
    if(item){
      const key=`s-${++seq}`;
      cart[key]={label:item.name, unitPrice:item.price, qty:1, emoji:item.emoji, extras:''};
      updateCartBar(); showToast(item.emoji+' '+item.name+' adicionado!');
      return;
    }
  }
}

function addBurger(itemId, basePrice, name, emoji, isCombo){
  // validate combo drink
  if(isCombo){
    const cd=comboDrink[itemId];
    const errEl=$(`cde-${itemId}`);
    if(!cd||!cd.type||!cd.flavor){
      if(errEl) errEl.style.display='block';
      return;
    }
    if(errEl) errEl.style.display='none';
  }

  const adExtras=[];
  let adTotal=0;
  ADICIONAIS.forEach(a=>{
    const q=addonQtys[`${itemId}-${a.id}`]||0;
    if(q>0){ adExtras.push(a.name+(q>1?' x'+q:'')); adTotal+=a.price*q; }
  });

  let extraLabel='';
  if(isCombo){
    const cd=comboDrink[itemId];
    extraLabel=cd.flavor;
    if(adExtras.length) extraLabel+=' · '+adExtras.join(' · ');
  } else {
    extraLabel=adExtras.join(' · ');
  }

  const obsEl=$(`obs-${itemId}`);
  const obs=obsEl?obsEl.value.trim():'';
  if(obs) extraLabel+=(extraLabel?' · ':'')+obs;

  const key=`b-${++seq}`;
  cart[key]={label:name, unitPrice:basePrice+adTotal, qty:1, emoji, extras:extraLabel};
  updateCartBar(); showToast(emoji+' '+name+' adicionado!');
  toggleExpand(itemId);
}

function addDrink(itemId, base, name, emoji){
  const sel=$(`flav-${itemId}`);
  if(!sel||!sel.value){ showToast('Escolha o sabor!'); return; }
  const opt=sel.options[sel.selectedIndex];
  const extra=parseFloat(opt.dataset.extra||0);
  const key=`d-${++seq}`;
  cart[key]={label:name, unitPrice:base+extra, qty:1, emoji, extras:sel.value};
  updateCartBar(); showToast(emoji+' '+name+' ('+sel.value+') adicionado!');
  sel.selectedIndex=0;
  updateDrinkPrice(itemId,base);
}

/* ────────────── MODALS ────────────── */
function openOverlay(html){
  $('modalContent').innerHTML=html;
  $('overlay').classList.add('open');
}
function closeOverlay(){
  $('overlay').classList.remove('open');
}
$('overlay').addEventListener('click',e=>{if(e.target===$('overlay')) closeOverlay();});

function openOrderModal(){
  const keys=Object.keys(cart);
  let html=`<div class="modal-header"><span class="modal-title">Seu pedido</span><button class="btn-close" onclick="closeOverlay()">✕</button></div>`;
  if(!keys.length){
    html+=`<div class="empty-cart"><span>🛒</span>Seu carrinho está vazio.</div>`;
  } else {
    keys.forEach(k=>{
      const e=cart[k];
      html+=`
        <div class="order-item">
          <span class="order-emoji">${e.emoji}</span>
          <div class="order-info">
            <div class="order-name">${e.label}</div>
            ${e.extras?`<div class="order-extras">${e.extras}</div>`:''}
          </div>
          <div class="qty-ctrl">
            <button class="btn-qty" onclick="changeQty('${k}',-1)">−</button>
            <span class="qty-num" id="oqty-${k}">${e.qty}</span>
            <button class="btn-qty" onclick="changeQty('${k}',1)">+</button>
          </div>
          <span class="order-price">${fmt(e.unitPrice*e.qty)}</span>
        </div>`;
    });
    html+=`
      <div class="order-total-row">
        <span class="order-total-label">Subtotal</span>
        <span class="order-total-val" id="oTotal">${fmt(cartSubtotal())}</span>
      </div>
      <button class="btn-to-checkout" onclick="openCheckout()">Ir para Checkout →</button>`;
  }
  openOverlay(html);
}

function changeQty(key, delta){
  if(!cart[key]) return;
  cart[key].qty=Math.max(0,cart[key].qty+delta);
  if(cart[key].qty===0) delete cart[key];
  updateCartBar();
  openOrderModal();
}

function openCheckout(){
  const sub=cartSubtotal();
  let html=`
    <div class="modal-header"><span class="modal-title">Finalizar Pedido</span><button class="btn-close" onclick="closeOverlay()">✕</button></div>
    <label class="ck-label">Seu nome</label>
    <input class="ck-input" id="ckName" placeholder="Nome completo..." />
    <div id="errName" class="err">Informe seu nome.</div>
    <label class="ck-label">Tipo de pedido</label>
    <div class="order-type-grid">
      <button class="ot-btn" id="ot-entrega"  onclick="selectOrderType('entrega')"><span class="ot-icon">🛵</span><span class="ot-name">Entrega</span><span class="ot-sub">+${fmt(DELIVERY_FEE)}</span></button>
      <button class="ot-btn" id="ot-retirada" onclick="selectOrderType('retirada')"><span class="ot-icon">🏃</span><span class="ot-name">Retirada</span><span class="ot-sub">Sem taxa</span></button>
      <button class="ot-btn" id="ot-mesa"     onclick="selectOrderType('mesa')"><span class="ot-icon">🪑</span><span class="ot-name">Mesa</span><span class="ot-sub">No restaurante</span></button>
    </div>
    <div id="errOT" class="err">Escolha o tipo de pedido.</div>
    <div id="ckEntregaFields" style="display:none">
      <label class="ck-label">Endereço completo</label>
      <input class="ck-input" id="ckAddr" placeholder="Rua, número, bairro..." />
      <div id="errAddr" class="err">Informe o endereço.</div>
      <label class="ck-label">Forma de pagamento</label>
      <div class="pay-grid">
        <button class="pay-btn" id="pay-pix"      onclick="selectPayment('pix')">Pix</button>
        <button class="pay-btn" id="pay-debito"   onclick="selectPayment('debito')">Débito</button>
        <button class="pay-btn" id="pay-credito"  onclick="selectPayment('credito')">Crédito</button>
        <button class="pay-btn" id="pay-dinheiro" onclick="selectPayment('dinheiro')">Dinheiro</button>
      </div>
      <div id="errPay" class="err">Escolha a forma de pagamento.</div>
      <div id="trocoWrap" style="display:none">
        <label class="ck-label">Troco para</label>
        <input class="ck-input" id="ckTroco" placeholder="Ex: 50" inputmode="decimal"
          oninput="this.value=this.value.replace(/[^0-9.,]/g,'')"/>
        <div id="errTroco" class="err">Troco deve ser maior que o total.</div>
      </div>
    </div>
    <div id="ckMesaFields" style="display:none">
      <label class="ck-label">Número da mesa</label>
      <input class="ck-input" id="ckMesa" placeholder="Ex: 5" inputmode="numeric" oninput="this.value=this.value.replace(/\\D/g,'')"/>
      <div id="errMesa" class="err">Informe o número da mesa.</div>
    </div>
    <div class="ck-total-row">
      <span class="ck-total-label">Total</span>
      <span class="ck-total-val" id="ckTotal">${fmt(sub)}</span>
    </div>
    <button class="btn-send-wa" onclick="sendOrder()">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      Enviar pelo WhatsApp
    </button>`;
  selectedOrderType=null; selectedPayment=null;
  openOverlay(html);
}

function selectOrderType(type){
  selectedOrderType=type;
  ['entrega','retirada','mesa'].forEach(t=>{
    const b=$(`ot-${t}`); if(b) b.classList.toggle('active',t===type);
  });
  $('ckEntregaFields').style.display=type==='entrega'?'block':'none';
  $('ckMesaFields').style.display=type==='mesa'?'block':'none';
  $('errOT').style.display='none';
  const sub=cartSubtotal();
  const total=type==='entrega'?sub+DELIVERY_FEE:sub;
  $('ckTotal').textContent=fmt(total);
}

function selectPayment(type){
  selectedPayment=type;
  ['pix','debito','credito','dinheiro'].forEach(t=>{
    const b=$(`pay-${t}`); if(b) b.classList.toggle('active',t===type);
  });
  $('trocoWrap').style.display=type==='dinheiro'?'block':'none';
  $('errPay').style.display='none';
}

function sendOrder(){
  // validations
  let ok=true;
  const name=($('ckName')||{}).value?.trim();
  if(!name){ $('errName').style.display='block'; ok=false; } else $('errName').style.display='none';
  if(!selectedOrderType){ $('errOT').style.display='block'; ok=false; } else $('errOT').style.display='none';

  const sub=cartSubtotal();
  const total=selectedOrderType==='entrega'?sub+DELIVERY_FEE:sub;

  if(selectedOrderType==='entrega'){
    const addr=($('ckAddr')||{}).value?.trim();
    if(!addr){ $('errAddr').style.display='block'; ok=false; } else $('errAddr').style.display='none';
    if(!selectedPayment){ $('errPay').style.display='block'; ok=false; } else $('errPay').style.display='none';
    if(selectedPayment==='dinheiro'){
      const troco=parseFloat((($('ckTroco')||{}).value||'').replace(',','.'));
      if(isNaN(troco)||troco<=total){ $('errTroco').style.display='block'; ok=false; } else $('errTroco').style.display='none';
    }
  }
  if(selectedOrderType==='mesa'){
    const mesa=($('ckMesa')||{}).value?.trim();
    if(!mesa){ $('errMesa').style.display='block'; ok=false; } else $('errMesa').style.display='none';
  }
  if(!ok) return;

  // build message
  let msg='*CACHORRINHO DAS MORADAS - NOVO PEDIDO*\n';
  msg+='------------------\n';
  msg+=`Cliente: ${name}\n`;
  const typeLabel={entrega:'Entrega',retirada:'Retirada',mesa:'Mesa'}[selectedOrderType];
  msg+=`Tipo: ${typeLabel}\n`;
  if(selectedOrderType==='entrega') msg+=`Endereco: ${$('ckAddr').value.trim()}\n`;
  if(selectedOrderType==='mesa')    msg+=`Mesa: ${$('ckMesa').value.trim()}\n`;
  msg+='------------------\n*ITENS:*\n';
  Object.values(cart).forEach(e=>{
    msg+=`- ${e.label} x${e.qty} - ${fmt(e.unitPrice*e.qty)}\n`;
    if(e.extras) msg+=`  + ${e.extras}\n`;
  });
  msg+='------------------\n';
  if(selectedOrderType==='entrega') msg+=`Taxa de entrega: ${fmt(DELIVERY_FEE)}\n`;
  msg+=`*TOTAL: ${fmt(total)}*\n`;
  if(selectedOrderType==='entrega'){
    const payLabel={pix:'Pix',debito:'Debito',credito:'Credito',dinheiro:'Dinheiro'}[selectedPayment];
    msg+=`Pagamento: ${payLabel}\n`;
    if(selectedPayment==='dinheiro') msg+=`Troco para: ${fmt(parseFloat($('ckTroco').value.replace(',','.')))}\n`;
  }
  msg+='\nPedido via cardapio digital';

  window.location.href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
}

/* ────────────── CATEGORY NAV ────────────── */
function renderCatNav(){
  const nav=$('catNav');
  nav.innerHTML='';
  menu.forEach(sec=>{
    const btn=document.createElement('button');
    btn.className='cat-btn';
    btn.id='catbtn-'+sec.id;
    btn.innerHTML=`${sec.icon} ${sec.title}`;
    btn.onclick=()=>{
      $( sec.anchorId).scrollIntoView({behavior:'smooth',block:'start'});
    };
    nav.appendChild(btn);
  });
}

function initObserver(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const id=en.target.id.replace('sec-','');
        document.querySelectorAll('.cat-btn').forEach(b=>b.classList.remove('active'));
        const active=$('catbtn-'+id);
        if(active){
          active.classList.add('active');
          active.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
        }
      }
    });
  },{rootMargin:'-40% 0px -55% 0px'});
  menu.forEach(sec=>{ const el=$(sec.anchorId); if(el) obs.observe(el); });
}

/* ────────────── LOGO ────────────── */
function applyLogo(){
  if(!LOGO_URL) return;
  const w=$('logoWrap');
  w.innerHTML=`<img src="${LOGO_URL}" alt="Logo" width="56" height="56"
    onerror="this.parentElement.innerHTML='🌭'">`;
}

/* ────────────── INIT ────────────── */
renderMenu();
renderCatNav();
initObserver();
applyLogo();