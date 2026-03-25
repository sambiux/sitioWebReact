import { useState, useEffect } from "react";

const JERSEYS = [
  { id: 1, club: "Real Madrid", league: "La Liga", country: "España", season: "2024/25", type: "Local", price: 89.99, badge: "⭐ Best Seller", colors: ["#FFFFFF", "#FFD700", "#003580"], img: "https://fenixdeportes.com.co/cdn/shop/files/Disenosintitulo-2024-08-22T095804.685.png?v=1724338716", sizes: ["S", "M", "L", "XL", "XXL"], stock: 12 },
  { id: 2, club: "FC Barcelona", league: "La Liga", country: "España", season: "2024/25", type: "Local", price: 84.99, badge: "🔥 Trending", colors: ["#A50044", "#004D98", "#EDBB00"], img: "https://futboldeprimera.com.co/wp-content/uploads/PhotoRoom-20231107_101512_1-462x821.png", sizes: ["S", "M", "L", "XL"], stock: 8 },
  { id: 3, club: "Manchester City", league: "Premier League", country: "Inglaterra", season: "2024/25", type: "Local", price: 94.99, badge: "🏆 Champion", colors: ["#6CABDD", "#1C2C5B", "#FFFFFF"], img: "https://www.sportline.com.co/media/catalog/product/7/8/780338-01_global.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:", sizes: ["S", "M", "L", "XL", "XXL"], stock: 5 },
  { id: 4, club: "PSG", league: "Ligue 1", country: "Francia", season: "2024/25", type: "Local", price: 99.99, badge: "💎 Premium", colors: ["#004170", "#DA291C", "#FFFFFF"], img: "https://www.sportline.com.co/media/catalog/product/h/j/hj4593-411_phsfh001-2000.jpeg?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:", sizes: ["M", "L", "XL"], stock: 3 },
  { id: 5, club: "Bayern München", league: "Bundesliga", country: "Alemania", season: "2024/25", type: "Local", price: 87.99, badge: null, colors: ["#DC052D", "#FFFFFF", "#0066B2"], img: "https://www.sportline.com.co/media/catalog/product/j/j/jj2137_apparel-front-center-view.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:", sizes: ["S", "M", "L", "XL", "XXL"], stock: 15 },
  { id: 6, club: "Liverpool FC", league: "Premier League", country: "Inglaterra", season: "2024/25", type: "Local", price: 91.99, badge: "🔴 New", colors: ["#C8102E", "#00B2A9", "#F6EB61"], img: "https://www.sportline.com.co/media/catalog/product/j/v/jv6423_apparel-front-center-view.jpg?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:", sizes: ["S", "M", "L", "XL"], stock: 7 },
  { id: 7, club: "Juventus", league: "Serie A", country: "Italia", season: "2024/25", type: "Local", price: 82.99, badge: null, colors: ["#000000", "#FFFFFF", "#B4975A"], img: "https://www.sportline.com.co/media/catalog/product/h/3/h38907_1_apparel_photography_front_view_transparent.png?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:&format=jpeg", sizes: ["S", "M", "L", "XL", "XXL"], stock: 20 },
  { id: 8, club: "Atlético de Madrid", league: "La Liga", country: "España", season: "2024/25", type: "Visitante", price: 79.99, badge: "🆕 New Arrival", colors: ["#CB3524", "#FFFFFF", "#272E61"], img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ8zUSAufru80UKvO39fk5t92fa8tq9w29Gg&s", sizes: ["M", "L", "XL"], stock: 9 },
];

const LEAGUES = ["Todas", "La Liga", "Premier League", "Bundesliga", "Serie A", "Ligue 1"];

const CartIcon = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>);
const SearchIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>);
const CloseIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>);
const HeartIcon = ({ filled }) => (<svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>);
const StarIcon = () => (<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>);
const TrashIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>);

function Navbar({ cartCount, onCartOpen, onSearch, searchVal }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, background: scrolled ? "rgba(5,5,8,0.95)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none", transition:"all 0.3s ease", padding:"0 2rem", display:"flex", alignItems:"center", justifyContent:"space-between", height:"68px" }}>
      <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
        <div style={{ width:36, height:36, borderRadius:"10px", background:"linear-gradient(135deg, #00E5FF, #0066FF)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"18px" }}>⚽</div>
        <span style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"1.6rem", letterSpacing:"3px", color:"#fff" }}>KITZONE</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:"10px", background:"rgba(255,255,255,0.08)", borderRadius:"40px", padding:"8px 18px", border:"1px solid rgba(255,255,255,0.1)", width:"280px" }}>
        <SearchIcon />
        <input value={searchVal} onChange={e => onSearch(e.target.value)} placeholder="Buscar club o liga..." style={{ background:"none", border:"none", outline:"none", color:"#fff", fontSize:"0.85rem", width:"100%" }} />
      </div>
      <button onClick={onCartOpen} style={{ position:"relative", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:"50%", width:44, height:44, cursor:"pointer", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }} onMouseEnter={e=>e.currentTarget.style.background="rgba(0,229,255,0.15)"} onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.08)"}>
        <CartIcon />
        {cartCount > 0 && <span style={{ position:"absolute", top:-4, right:-4, background:"linear-gradient(135deg, #00E5FF, #0066FF)", color:"#fff", borderRadius:"50%", width:20, height:20, fontSize:"0.7rem", fontWeight:"700", display:"flex", alignItems:"center", justifyContent:"center" }}>{cartCount}</span>}
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{ minHeight:"100vh", background:"radial-gradient(ellipse at 20% 50%, rgba(0,102,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(0,229,255,0.1) 0%, transparent 50%), #050508", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", textAlign:"center", padding:"0 2rem", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, zIndex:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize:"60px 60px" }} />
      <div style={{ position:"relative", zIndex:1 }}>
        <p style={{ fontFamily:"'Bebas Neue', sans-serif", letterSpacing:"6px", color:"#00E5FF", fontSize:"0.85rem", marginBottom:"1.2rem" }}>TEMPORADA 2024 / 25</p>
        <h1 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"clamp(3.5rem, 10vw, 8rem)", lineHeight:0.9, color:"#fff", margin:"0 0 1.5rem", letterSpacing:"2px" }}>
          VISTE TUS<br/><span style={{ background:"linear-gradient(90deg, #00E5FF, #0066FF)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>COLORES</span>
        </h1>
        <p style={{ color:"rgba(255,255,255,0.5)", fontSize:"1.05rem", maxWidth:"480px", margin:"0 auto 2.5rem", lineHeight:1.7, fontFamily:"'DM Sans', sans-serif" }}>Las camisetas oficiales de los mejores clubes del mundo. Autenticidad garantizada, envío express.</p>
        <a href="#catalogo" style={{ display:"inline-block", background:"linear-gradient(135deg, #00E5FF, #0066FF)", color:"#fff", padding:"14px 40px", borderRadius:"50px", fontFamily:"'Bebas Neue', sans-serif", fontSize:"1rem", letterSpacing:"3px", textDecoration:"none", boxShadow:"0 0 40px rgba(0,102,255,0.3)", transition:"transform 0.2s, box-shadow 0.2s" }} onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 0 60px rgba(0,102,255,0.5)"}} onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 0 40px rgba(0,102,255,0.3)"}}>EXPLORAR COLECCIÓN</a>
      </div>
      <div style={{ position:"absolute", bottom:"3rem", left:"50%", transform:"translateX(-50%)", display:"flex", gap:"3rem" }}>
        {[["200+","Clubes"],["48h","Envío"],["100%","Oficial"]].map(([v,l])=>(
          <div key={l} style={{ textAlign:"center" }}>
            <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"1.8rem", color:"#00E5FF", lineHeight:1 }}>{v}</div>
            <div style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.75rem", letterSpacing:"2px" }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function JerseyCard({ jersey, onAddCart, onQuickView }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const handleAdd = (e, size) => { e.stopPropagation(); onAddCart({...jersey, selectedSize: size}); setAdded(true); setTimeout(()=>setAdded(false), 1800); };
  return (
    <div onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onClick={()=>onQuickView(jersey)} style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${hovered?"rgba(0,229,255,0.3)":"rgba(255,255,255,0.07)"}`, borderRadius:"20px", overflow:"hidden", cursor:"pointer", transition:"all 0.3s ease", transform:hovered?"translateY(-6px)":"translateY(0)", boxShadow:hovered?"0 20px 60px rgba(0,102,255,0.15)":"none" }}>
      <div style={{ position:"relative", height:"260px", overflow:"hidden", background:"rgba(255,255,255,0.02)" }}>
        <img src={jersey.img} alt={jersey.club} style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.5s ease", transform:hovered?"scale(1.06)":"scale(1)" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(5,5,8,0.7) 0%, transparent 50%)" }} />
        {jersey.badge && <div style={{ position:"absolute", top:"12px", left:"12px", background:"rgba(0,0,0,0.7)", backdropFilter:"blur(10px)", color:"#fff", padding:"4px 10px", borderRadius:"20px", fontSize:"0.7rem", fontWeight:"600", border:"1px solid rgba(255,255,255,0.15)" }}>{jersey.badge}</div>}
        {jersey.stock<=5 && <div style={{ position:"absolute", top:"12px", right:"48px", background:"rgba(220,5,45,0.85)", color:"#fff", padding:"4px 8px", borderRadius:"20px", fontSize:"0.65rem", fontWeight:"700" }}>Solo {jersey.stock}</div>}
        <button onClick={e=>{e.stopPropagation();setLiked(!liked)}} style={{ position:"absolute", top:"10px", right:"10px", background:"rgba(0,0,0,0.5)", backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"50%", width:34, height:34, cursor:"pointer", color:liked?"#FF4D6D":"rgba(255,255,255,0.6)", display:"flex", alignItems:"center", justifyContent:"center" }}><HeartIcon filled={liked}/></button>
        <div style={{ position:"absolute", bottom:"12px", left:"12px", display:"flex", gap:"5px" }}>{jersey.colors.map(c=><div key={c} style={{ width:12, height:12, borderRadius:"50%", background:c, border:"1.5px solid rgba(255,255,255,0.3)" }}/>)}</div>
      </div>
      <div style={{ padding:"1.2rem" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"4px" }}>
          <h3 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"1.2rem", color:"#fff", margin:0, letterSpacing:"1px" }}>{jersey.club}</h3>
          <span style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"1.3rem", color:"#00E5FF" }}>${jersey.price}</span>
        </div>
        <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.78rem", margin:"0 0 1rem", fontFamily:"'DM Sans', sans-serif" }}>{jersey.league} · {jersey.type} · {jersey.season}</p>
        <div style={{ display:"flex", gap:"2px", marginBottom:"1rem", color:"#FFB800" }}>{[...Array(5)].map((_,i)=><StarIcon key={i}/>)}<span style={{ color:"rgba(255,255,255,0.3)", fontSize:"0.7rem", marginLeft:"4px" }}>(128)</span></div>
        <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
          {jersey.sizes.slice(0,4).map(size=>(
            <button key={size} onClick={e=>handleAdd(e,size)} style={{ background:added?"rgba(0,229,255,0.15)":"rgba(255,255,255,0.06)", border:`1px solid ${added?"rgba(0,229,255,0.4)":"rgba(255,255,255,0.1)"}`, color:added?"#00E5FF":"rgba(255,255,255,0.7)", borderRadius:"8px", padding:"5px 10px", fontSize:"0.72rem", fontWeight:"600", cursor:"pointer", transition:"all 0.2s", fontFamily:"'DM Sans', sans-serif" }} onMouseEnter={e=>!added&&(e.currentTarget.style.borderColor="rgba(0,229,255,0.5)")} onMouseLeave={e=>!added&&(e.currentTarget.style.borderColor="rgba(255,255,255,0.1)")}>{added?"✓":size}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuickView({ jersey, onClose, onAddCart }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  if (!jersey) return null;
  const handleAdd = () => { if (!selectedSize) return; for(let i=0;i<qty;i++) onAddCart({...jersey, selectedSize}); onClose(); };
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:200, background:"rgba(0,0,0,0.85)", backdropFilter:"blur(10px)", display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem", animation:"fadeIn 0.2s ease" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#0C0C12", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"24px", overflow:"hidden", width:"min(900px, 100%)", display:"grid", gridTemplateColumns:"1fr 1fr", animation:"slideUp 0.3s ease" }}>
        <div style={{ position:"relative", minHeight:"420px", background:"rgba(0,102,255,0.05)" }}>
          <img src={jersey.img} alt={jersey.club} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          <button onClick={onClose} style={{ position:"absolute", top:14, right:14, background:"rgba(0,0,0,0.6)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:"50%", width:34, height:34, cursor:"pointer", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}><CloseIcon/></button>
        </div>
        <div style={{ padding:"2.5rem" }}>
          <p style={{ fontFamily:"'Bebas Neue', sans-serif", letterSpacing:"3px", color:"#00E5FF", fontSize:"0.75rem", marginBottom:"8px" }}>{jersey.league} · {jersey.country}</p>
          <h2 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"2.2rem", color:"#fff", margin:"0 0 4px", letterSpacing:"2px" }}>{jersey.club}</h2>
          <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.85rem", marginBottom:"1.5rem", fontFamily:"'DM Sans', sans-serif" }}>{jersey.type} · Temporada {jersey.season}</p>
          <div style={{ display:"flex", gap:"3px", marginBottom:"1.5rem", color:"#FFB800" }}>{[...Array(5)].map((_,i)=><StarIcon key={i}/>)}<span style={{ color:"rgba(255,255,255,0.35)", fontSize:"0.75rem", marginLeft:"6px" }}>4.9 (128 reseñas)</span></div>
          <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"2.5rem", color:"#00E5FF", marginBottom:"2rem" }}>${jersey.price}<span style={{ fontSize:"0.9rem", color:"rgba(255,255,255,0.3)", marginLeft:"8px" }}>USD</span></div>
          <p style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.75rem", letterSpacing:"2px", marginBottom:"10px" }}>TALLA</p>
          <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"1.8rem" }}>
            {jersey.sizes.map(s=><button key={s} onClick={()=>setSelectedSize(s)} style={{ background:selectedSize===s?"linear-gradient(135deg, #00E5FF, #0066FF)":"rgba(255,255,255,0.05)", border:`1px solid ${selectedSize===s?"transparent":"rgba(255,255,255,0.12)"}`, color:selectedSize===s?"#fff":"rgba(255,255,255,0.6)", borderRadius:"10px", padding:"8px 16px", fontWeight:"600", fontSize:"0.85rem", cursor:"pointer", transition:"all 0.2s" }}>{s}</button>)}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"1.8rem" }}>
            <span style={{ color:"rgba(255,255,255,0.5)", fontSize:"0.75rem", letterSpacing:"2px" }}>CANTIDAD</span>
            <div style={{ display:"flex", alignItems:"center", background:"rgba(255,255,255,0.05)", borderRadius:"10px", border:"1px solid rgba(255,255,255,0.1)", overflow:"hidden" }}>
              {["-",qty,"+"].map((v,i)=><button key={i} onClick={()=>{if(v==="-"&&qty>1)setQty(q=>q-1);if(v==="+")setQty(q=>q+1)}} style={{ background:"none", border:"none", color:"#fff", padding:"8px 16px", cursor:typeof v==="string"?"pointer":"default", fontSize:"1rem", fontWeight:"600", borderLeft:i>0?"1px solid rgba(255,255,255,0.08)":"none" }}>{v}</button>)}
            </div>
          </div>
          <button onClick={handleAdd} disabled={!selectedSize} style={{ width:"100%", padding:"14px", background:selectedSize?"linear-gradient(135deg, #00E5FF, #0066FF)":"rgba(255,255,255,0.08)", border:"none", borderRadius:"12px", color:selectedSize?"#fff":"rgba(255,255,255,0.3)", fontFamily:"'Bebas Neue', sans-serif", fontSize:"1rem", letterSpacing:"3px", cursor:selectedSize?"pointer":"not-allowed", transition:"all 0.2s", boxShadow:selectedSize?"0 0 30px rgba(0,102,255,0.3)":"none" }}>{selectedSize?"AGREGAR AL CARRITO":"SELECCIONA UNA TALLA"}</button>
          <p style={{ textAlign:"center", color:"rgba(255,255,255,0.25)", fontSize:"0.75rem", marginTop:"1rem" }}>🚚 Envío gratis en pedidos +$100 · Devolución 30 días</p>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, items, onRemove }) {
  const total = items.reduce((s,i)=>s+i.price, 0);
  return (
    <>
      {open && <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:150, background:"rgba(0,0,0,0.5)", backdropFilter:"blur(4px)" }}/>}
      <div style={{ position:"fixed", top:0, right:0, bottom:0, zIndex:151, width:"min(420px, 100vw)", background:"#0A0A10", borderLeft:"1px solid rgba(255,255,255,0.08)", transform:open?"translateX(0)":"translateX(100%)", transition:"transform 0.35s cubic-bezier(0.4,0,0.2,1)", display:"flex", flexDirection:"column" }}>
        <div style={{ padding:"1.5rem 1.5rem 1rem", borderBottom:"1px solid rgba(255,255,255,0.07)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div><h2 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"1.5rem", color:"#fff", margin:0, letterSpacing:"2px" }}>TU CARRITO</h2><p style={{ color:"rgba(255,255,255,0.35)", fontSize:"0.8rem", margin:0 }}>{items.length} artículo{items.length!==1?"s":""}</p></div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"50%", width:36, height:36, cursor:"pointer", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}><CloseIcon/></button>
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:"1rem 1.5rem" }}>
          {items.length===0 ? (
            <div style={{ textAlign:"center", paddingTop:"4rem", color:"rgba(255,255,255,0.25)" }}>
              <div style={{ fontSize:"3rem", marginBottom:"1rem" }}>🛒</div>
              <p style={{ fontFamily:"'DM Sans', sans-serif" }}>Tu carrito está vacío</p>
            </div>
          ) : items.map((item,idx)=>(
            <div key={idx} style={{ display:"flex", gap:"12px", alignItems:"center", padding:"12px 0", borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
              <img src={item.img} alt={item.club} style={{ width:70, height:70, borderRadius:"12px", objectFit:"cover" }}/>
              <div style={{ flex:1 }}>
                <p style={{ color:"#fff", fontFamily:"'Bebas Neue', sans-serif", fontSize:"1rem", margin:"0 0 2px", letterSpacing:"1px" }}>{item.club}</p>
                <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.75rem", margin:"0 0 4px" }}>Talla {item.selectedSize} · {item.type}</p>
                <p style={{ color:"#00E5FF", fontWeight:"700", margin:0, fontSize:"0.95rem" }}>${item.price}</p>
              </div>
              <button onClick={()=>onRemove(idx)} style={{ background:"none", border:"none", cursor:"pointer", color:"rgba(255,255,255,0.25)", padding:"6px", transition:"color 0.2s" }} onMouseEnter={e=>e.currentTarget.style.color="#FF4D6D"} onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.25)"}><TrashIcon/></button>
            </div>
          ))}
        </div>
        {items.length>0 && (
          <div style={{ padding:"1.5rem", borderTop:"1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"1.5rem" }}>
              <span style={{ color:"rgba(255,255,255,0.5)", fontFamily:"'DM Sans', sans-serif" }}>Total</span>
              <span style={{ color:"#fff", fontFamily:"'Bebas Neue', sans-serif", fontSize:"1.6rem" }}>${total.toFixed(2)}</span>
            </div>
            <button style={{ width:"100%", padding:"15px", background:"linear-gradient(135deg, #00E5FF, #0066FF)", border:"none", borderRadius:"12px", color:"#fff", fontFamily:"'Bebas Neue', sans-serif", fontSize:"1rem", letterSpacing:"3px", cursor:"pointer", boxShadow:"0 0 30px rgba(0,102,255,0.4)" }}>FINALIZAR COMPRA</button>
          </div>
        )}
      </div>
    </>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [search, setSearch] = useState("");
  const [activeLeague, setActiveLeague] = useState("Todas");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    const style = document.createElement("style");
    style.textContent = `@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}*{box-sizing:border-box}body{margin:0;background:#050508}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(0,229,255,0.2);border-radius:4px}`;
    document.head.appendChild(style);
  }, []);

  const addToCart = (item) => setCart(prev => [...prev, item]);
  const removeFromCart = (idx) => setCart(prev => prev.filter((_,i)=>i!==idx));

  const filtered = JERSEYS
    .filter(j => (activeLeague==="Todas"||j.league===activeLeague) && (!search||j.club.toLowerCase().includes(search.toLowerCase())||j.league.toLowerCase().includes(search.toLowerCase())))
    .sort((a,b)=>sort==="price-asc"?a.price-b.price:sort==="price-desc"?b.price-a.price:0);

  return (
    <div style={{ background:"#050508", minHeight:"100vh", color:"#fff" }}>
      <Navbar cartCount={cart.length} onCartOpen={()=>setCartOpen(true)} onSearch={setSearch} searchVal={search}/>
      <Hero/>
      <section id="catalogo" style={{ padding:"5rem 2rem", maxWidth:"1280px", margin:"0 auto" }}>
        <div style={{ marginBottom:"2.5rem", display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:"1rem" }}>
          <div>
            <p style={{ fontFamily:"'Bebas Neue', sans-serif", letterSpacing:"5px", color:"#00E5FF", fontSize:"0.8rem", marginBottom:"6px" }}>COLECCIÓN 2024/25</p>
            <h2 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"2.5rem", color:"#fff", margin:0, letterSpacing:"2px" }}>CAMISETAS OFICIALES</h2>
          </div>
          <select value={sort} onChange={e=>setSort(e.target.value)} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", color:"#fff", padding:"8px 14px", fontSize:"0.82rem", cursor:"pointer", outline:"none", fontFamily:"'DM Sans', sans-serif" }}>
            <option value="default" style={{background:"#0C0C12"}}>Ordenar por: Relevancia</option>
            <option value="price-asc" style={{background:"#0C0C12"}}>Precio: Menor a mayor</option>
            <option value="price-desc" style={{background:"#0C0C12"}}>Precio: Mayor a menor</option>
          </select>
        </div>
        <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"2.5rem" }}>
          {LEAGUES.map(l=><button key={l} onClick={()=>setActiveLeague(l)} style={{ padding:"8px 18px", background:activeLeague===l?"linear-gradient(135deg, #00E5FF, #0066FF)":"rgba(255,255,255,0.05)", border:`1px solid ${activeLeague===l?"transparent":"rgba(255,255,255,0.1)"}`, borderRadius:"30px", color:activeLeague===l?"#fff":"rgba(255,255,255,0.5)", cursor:"pointer", fontSize:"0.82rem", fontWeight:"600", fontFamily:"'DM Sans', sans-serif", transition:"all 0.2s" }}>{l}</button>)}
        </div>
        {filtered.length===0 ? (
          <div style={{ textAlign:"center", padding:"5rem 0", color:"rgba(255,255,255,0.3)" }}>
            <div style={{ fontSize:"3rem", marginBottom:"1rem" }}>🔍</div>
            <p style={{ fontFamily:"'DM Sans', sans-serif" }}>No encontramos resultados</p>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:"1.5rem" }}>
            {filtered.map(jersey=><JerseyCard key={jersey.id} jersey={jersey} onAddCart={addToCart} onQuickView={setQuickViewItem}/>)}
          </div>
        )}
      </section>
      <footer style={{ borderTop:"1px solid rgba(255,255,255,0.06)", padding:"2rem", textAlign:"center", color:"rgba(255,255,255,0.2)", fontSize:"0.8rem", fontFamily:"'DM Sans', sans-serif" }}>© 2025 KITZONE · Todos los derechos reservados · Hecho con ⚽</footer>
      <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} items={cart} onRemove={removeFromCart}/>
      <QuickView jersey={quickViewItem} onClose={()=>setQuickViewItem(null)} onAddCart={addToCart}/>
    </div>
  );
}
