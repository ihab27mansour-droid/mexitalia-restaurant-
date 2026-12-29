'use client';
import { useMemo, useState } from 'react';

type Item = { id: string; name: string; category: string; description: string; price: number; emoji: string; };
const menu: Item[] = [
  {id:'MEX-001',name:'Mexican Beef Tacos',category:'Tacos',description:'Seasoned beef, fresh salsa, lime and coriander.',price:18,emoji:'🌮'},
  {id:'MEX-002',name:'Chicken Tacos',category:'Tacos',description:'Grilled chicken, creamy sauce and crisp vegetables.',price:17,emoji:'🌮'},
  {id:'ITA-001',name:'Alfredo Pasta',category:'Pasta',description:'Creamy parmesan sauce with herbs.',price:25,emoji:'🍝'},
  {id:'ITA-002',name:'Beef Bolognese',category:'Pasta',description:'Slow-simmered tomato and beef sauce.',price:26,emoji:'🍝'},
  {id:'PIZ-001',name:'Margherita Pizza',category:'Pizza',description:'Tomato, mozzarella and fresh basil.',price:28,emoji:'🍕'},
  {id:'PIZ-002',name:'Pepperoni Pizza',category:'Pizza',description:'Mozzarella, tomato and pepperoni.',price:32,emoji:'🍕'},
  {id:'SNK-001',name:'Loaded Nachos',category:'Snacks',description:'Crispy nachos, cheese, salsa and jalapeños.',price:19,emoji:'🧀'},
  {id:'SID-001',name:'Seasoned Fries',category:'Sides',description:'Golden fries with house seasoning.',price:10,emoji:'🍟'},
  {id:'DRK-001',name:'Fresh Lime Soda',category:'Drinks',description:'Fresh lime, soda and a little sweetness.',price:8,emoji:'🥤'},
];
const money = (n:number) => `RM ${n.toFixed(2)}`;
export default function Home() {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const table = params?.get('table') || '';
  const [category,setCategory] = useState('All');
  const [cart,setCart] = useState<Record<string,number>>({});
  const [notice,setNotice] = useState('');
  const [customerNote,setCustomerNote] = useState('');
  const [showCart,setShowCart] = useState(false);
  const categories = ['All',...Array.from(new Set(menu.map(x=>x.category)))];
  const filtered = category === 'All' ? menu : menu.filter(x=>x.category===category);
  const count = Object.values(cart).reduce((a,b)=>a+b,0);
  const total = useMemo(()=>menu.reduce((sum,item)=>sum+item.price*(cart[item.id]||0),0),[cart]);
  const add = (id:string) => setCart(old=>({...old,[id]:(old[id]||0)+1}));
  const change = (id:string,delta:number) => setCart(old=>({...old,[id]:Math.max(0,(old[id]||0)+delta)}));
  function submitOrder(){
    if(!table){setNotice('This QR link has no table number. Please ask staff for the correct table QR.');return;}
    if(!count){setNotice('Please add at least one item.');return;}
    const order={orderNo:`MX-${Date.now().toString().slice(-6)}`,table,items:menu.filter(i=>cart[i.id]).map(i=>({id:i.id,name:i.name,qty:cart[i.id],price:i.price})),total,note:customerNote,payment:'Pay at cashier',createdAt:new Date().toISOString()};
    const old=JSON.parse(localStorage.getItem('mexitalia_demo_orders')||'[]');
    localStorage.setItem('mexitalia_demo_orders',JSON.stringify([order,...old]));
    setNotice(`Demo order ${order.orderNo} saved on this device. Payment: pay at cashier.`);
    setCart({});setCustomerNote('');setShowCart(false);
  }
  return <main>
    <header className="top"><a className="brand" href="#home"><span className="brand-mark">M</span><span>MEXITALIA<small>MEXICAN × ITALIAN KITCHEN</small></span></a><div className="top-right">{table ? <span className="table-pill">TABLE {table}</span> : <span className="table-pill">WELCOME</span>}<button className="cart-button" onClick={()=>setShowCart(true)}>Your order <b>{count}</b></button></div></header>
    <section className="hero" id="home"><div className="hero-shade"/><div className="hero-content"><p className="eyebrow">A LITTLE MEXICO. A LITTLE ITALY.</p><h1>BIG FLAVOUR.<br/><em>ONE TABLE.</em></h1><p>Bold Mexican favourites meet Italian comfort classics.</p><a className="hero-cta" href="#menu">EXPLORE THE MENU <span>↓</span></a></div><div className="hero-stamp">FRESH<br/>MADE<br/><b>DAILY</b></div></section>
    <section className="menu-section" id="menu"><div className="section-heading"><div><p className="eyebrow dark">MADE TO BE SHARED</p><h2>THE MENU<span>.</span></h2></div><p className="section-copy">Choose your favourites and add them to your order. <strong>Payment is made at the cashier.</strong></p></div>
      <nav className="filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</nav>
      <div className="menu-grid">{filtered.map(item=><article className="food-card" key={item.id}><div className="food-art"><span>{item.emoji}</span><small>{item.category.toUpperCase()}</small></div><div className="food-info"><div className="food-title"><h3>{item.name}</h3><b>{money(item.price)}</b></div><p>{item.description}</p><button className="add-button" onClick={()=>add(item.id)}>＋ ADD TO ORDER</button></div></article>)}</div>
    </section>
    <footer><div className="footer-brand">MEXITALIA</div><p>Mexican × Italian Kitchen</p><small>Thank you for dining with us.</small></footer>
    {showCart&&<div className="modal-backdrop" onClick={()=>setShowCart(false)}><section className="cart-panel" onClick={e=>e.stopPropagation()}><div className="cart-head"><div><p className="eyebrow dark">YOUR SELECTION</p><h2>YOUR ORDER<span>.</span></h2></div><button className="close" onClick={()=>setShowCart(false)}>×</button></div>{table?<p className="table-note">Ordering for <b>Table {table}</b> · Pay at cashier</p>:<p className="warning">No table number detected. Use your table's QR code.</p>}
      <div className="cart-items">{menu.filter(i=>cart[i.id]).map(i=><div className="cart-row" key={i.id}><div><b>{i.name}</b><small>{money(i.price)} each</small></div><div className="qty"><button onClick={()=>change(i.id,-1)}>−</button><b>{cart[i.id]}</b><button onClick={()=>change(i.id,1)}>＋</button></div><strong>{money(i.price*cart[i.id])}</strong></div>)}{!count&&<p className="empty">Your order is empty. Add something delicious from the menu.</p>}</div>
      <label className="note-label">Special request (optional)<textarea value={customerNote} onChange={e=>setCustomerNote(e.target.value)} placeholder="Allergies or preparation notes…"/></label><div className="total-row"><span>ORDER TOTAL</span><b>{money(total)}</b></div><button className="submit-order" disabled={!count} onClick={submitOrder}>PLACE ORDER · PAY AT CASHIER</button><small className="demo-disclaimer">Prototype mode: orders are saved only in this browser, not sent to restaurant staff.</small></section></div>}
    {notice&&<div className="toast" onClick={()=>setNotice('')}>{notice}<button>×</button></div>}
  </main>;
}
