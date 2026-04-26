const services = [
  { id: 's1', name: '服務 A', price: 50 },
  { id: 's2', name: '服務 B', price: 80 }
];

const cart = [];

function formatRM(n){ return 'RM ' + n.toFixed(2); }

function renderServices(){
  // buttons already in DOM; attach handlers
  document.querySelectorAll('.service').forEach(el=>{
    const id = el.dataset.id;
    const btn = el.querySelector('.add');
    btn.addEventListener('click', ()=>{
      const svc = services.find(s=>s.id===id);
      addToCart(svc);
    });
  });
}

function addToCart(svc){
  const existing = cart.find(i=>i.id===svc.id);
  if(existing) existing.qty++;
  else cart.push({ id: svc.id, name: svc.name, price: svc.price, qty: 1 });
  renderCart();
}

function renderCart(){
  const list = document.getElementById('cartList');
  list.innerHTML = '';
  let total = 0;
  cart.forEach(item=>{
    total += item.price * item.qty;
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.qty} - ${formatRM(item.price * item.qty)}`;
    list.appendChild(li);
  });
  document.getElementById('total').textContent = formatRM(total);
}

document.getElementById('payBtn').addEventListener('click', ()=>{
  const modal = document.getElementById('paymentModal');
  const summary = document.getElementById('summary');
  summary.innerHTML = cart.length ? cart.map(i=>`<div>${i.name} x${i.qty} - ${formatRM(i.price*i.qty)}</div>`).join('') : '<div>購物車為空</div>';
  modal.classList.remove('hidden');
});

document.getElementById('closeModal').addEventListener('click', ()=>{
  document.getElementById('paymentModal').classList.add('hidden');
});

renderServices();
renderCart();
