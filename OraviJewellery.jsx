import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  blush:     "#f7e8e4",
  lavender:  "#ede8f5",
  champagne: "#f8f2e6",
  mint:      "#e6f4ef",
  ivory:     "#fdfaf4",
  gold:      "#c9954a",
  goldLight: "#e8d5a3",
  goldDark:  "#9e7235",
  rose:      "#c97a72",
  dark:      "#211510",
  muted:     "#8a6f5e",
  mutedLight:"#bba898",
  white:     "#ffffff",
};

const fonts = {
  display: `'Cormorant Garamond', 'Playfair Display', Georgia, serif`,
  body:    `'Jost', 'Gill Sans', sans-serif`,
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
    *{margin:0;padding:0;box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{font-family:${fonts.body};background:${C.ivory};color:${C.dark};overflow-x:hidden}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-track{background:${C.champagne}}
    ::-webkit-scrollbar-thumb{background:${C.goldLight};border-radius:4px}
    button{cursor:pointer;font-family:${fonts.body}}
    input,textarea,select{font-family:${fonts.body}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
    @keyframes floatGem{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-12px) rotate(3deg)}}
    @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.7;transform:scale(0.97)}}
    .fade-up{animation:fadeUp 0.7s ease both}
    .delay-1{animation-delay:0.1s}
    .delay-2{animation-delay:0.2s}
    .delay-3{animation-delay:0.3s}
    .delay-4{animation-delay:0.4s}
  `}</style>
);

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const fmt = n => "₹" + n.toLocaleString("en-IN");

const PRODUCTS = [
  // RINGS
  { id:1, name:"Rose Solitaire Ring",      cat:"rings",     price:24500, orig:28000, image:"/images/solitaire_ring.png", new:true,  best:true,  desc:"18K rose gold, brilliant-cut diamond solitaire with milgrain band detailing." },
  { id:6, name:"Lotus Stackable Set",      cat:"rings",     price:12400, orig:null,  image:"/images/solitaire_ring.png", new:true,  best:false, desc:"Set of three 18K gold lotus motif stackable rings." },
  { id:9, name:"Champagne Diamond Ring",   cat:"rings",     price:36000, orig:42000, image:"/images/solitaire_ring.png", new:false, best:true,  desc:"Fancy champagne diamond in 18K rose gold pavé halo setting." },
  { id:12,name:"Midnight Sapphire Ring",   cat:"rings",     price:42000, orig:null,  image:"/images/solitaire_ring.png", new:true,  best:false, desc:"Deep blue Ceylon sapphire set in white gold with diamond accents." },
  { id:13,name:"Golden Knot Ring",         cat:"rings",     price:8500,  orig:11000, image:"/images/solitaire_ring.png", new:false, best:false, desc:"Hand-twisted 22K gold knot ring, a symbol of eternal connection." },

  // EARRINGS
  { id:2, name:"Emerald Drop Earrings",    cat:"earrings",  price:18200, orig:null,  image:"/images/emerald_earrings.png", new:true,  best:true,  desc:"Colombian emerald drops set in 22K gold with handcrafted filigree accents." },
  { id:8, name:"Gold Jhumka Earrings",     cat:"earrings",  price:9800,  orig:null,  image:"/images/emerald_earrings.png", new:true,  best:false, desc:"Temple-inspired jhumkas in 22K gold with ruby bead accents." },
  { id:14,name:"Diamond Studs",            cat:"earrings",  price:55000, orig:60000, image:"/images/emerald_earrings.png", new:false, best:true,  desc:"Classic v-prong setting diamond studs in 18K white gold." },
  { id:15,name:"Pearl Drop Earrings",      cat:"earrings",  price:12000, orig:null,  image:"/images/emerald_earrings.png", new:true,  best:false, desc:"Baroque pearl drops suspended from delicate gold chains." },
  { id:16,name:"Rose Gold Hoops",          cat:"earrings",  price:15500, orig:18000, image:"/images/emerald_earrings.png", new:false, best:false, desc:"Diamond-cut rose gold hoop earrings for everyday elegance." },

  // NECKLACES
  { id:3, name:"Pearl Strand Necklace",    cat:"necklaces", price:32000, orig:38000, image:"/images/pearl_necklace.png", new:false, best:true,  desc:"South Sea pearl strand with 18K gold toggle clasp." },
  { id:7, name:"Sapphire Halo Pendant",    cat:"necklaces", price:28600, orig:32000, image:"/images/pearl_necklace.png", new:false, best:true,  desc:"Ceylon sapphire with diamond halo on 18K gold chain." },
  { id:17,name:"Celestial Gold Chain",     cat:"necklaces", price:19500, orig:null,  image:"/images/pearl_necklace.png", new:true,  best:false, desc:"Intricately linked 18K gold chain with a starry texture." },
  { id:18,name:"Ruby Heart Pendant",       cat:"necklaces", price:24000, orig:27500, image:"/images/pearl_necklace.png", new:false, best:false, desc:"Heart-cut Burmese ruby set in a rose gold minimalist frame." },
  { id:19,name:"Diamond Bar Necklace",     cat:"necklaces", price:38000, orig:null,  image:"/images/pearl_necklace.png", new:true,  best:true,  desc:"Linear diamond pavé bar on a delicate platinum chain." },

  // BRACELETS
  { id:4, name:"Diamond Tennis Bracelet",  cat:"bracelets", price:45000, orig:null,  image:"/images/diamond_bracelet.png", new:true,  best:false, desc:"Brilliant-cut diamond line bracelet in platinum setting." },
  { id:10,name:"Aquamarine Cuff",          cat:"bracelets", price:22000, orig:null,  image:"/images/diamond_bracelet.png", new:true,  best:true,  desc:"AAA aquamarine cabochon set in hand-hammered 18K gold cuff." },
  { id:11,name:"Segmented Gold Bangle",     cat:"bracelets", price:28000, orig:null,  image:"/images/diamond_bracelet.png", new:true,  best:false, desc:"Modern segmented bangle in 18K gold and silver alloy." },
  { id:20,name:"Rose Gold Link Bracelet",  cat:"bracelets", price:18500, orig:22000, image:"/images/diamond_bracelet.png", new:false, best:false, desc:"Elegantly intertwined rose gold links with a high-polish finish." },
  { id:21,name:"Checkered Gold Band",      cat:"bracelets", price:31000, orig:null,  image:"/images/diamond_bracelet.png", new:true,  best:true,  desc:"Bold checkered pattern bracelet in dual-tone 18K gold." },

  // BRIDAL
  { id:5, name:"Ruby Bridal Set",          cat:"bridal",    price:85000, orig:95000, image:"/images/ruby_set.png", new:false, best:true,  desc:"Burmese ruby mangalsutra with matching maang tikka in 22K gold." },
];

const BG_MAP = {
  rings:    C.blush,
  earrings: C.lavender,
  necklaces:C.champagne,
  bracelets:C.mint,
  bridal:   "#fbe8ed",
};

// ─── SVG LOGO MARK ────────────────────────────────────────────────────────────
const LogoMark = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="18" stroke={C.gold} strokeWidth="0.8"/>
    <path d="M20 6L23.5 14H32L25.5 18.5L28 27L20 22L12 27L14.5 18.5L8 14H16.5Z"
      fill={C.rose} fillOpacity="0.75"/>
    <circle cx="20" cy="20" r="5" fill={C.gold}/>
    <circle cx="20" cy="20" r="2.5" fill={C.white}/>
  </svg>
);

// ─── BTN ──────────────────────────────────────────────────────────────────────
const Btn = ({ children, variant = "gold", onClick, style = {}, small }) => {
  const [hov, setHov] = useState(false);
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 8, border: "none", borderRadius: 40, cursor: "pointer",
    fontFamily: fonts.body, fontWeight: 400,
    fontSize: small ? 11 : 12, letterSpacing: "2.5px", textTransform: "uppercase",
    padding: small ? "10px 22px" : "14px 36px",
    transition: "all 0.3s", ...style,
  };
  const styles = {
    gold: { background: hov ? C.goldDark : C.gold, color: C.white, transform: hov ? "translateY(-2px)" : "none" },
    outline: { background: "transparent", color: hov ? C.white : C.gold, border: `1.5px solid ${C.gold}`, background: hov ? C.gold : "transparent" },
    dark: { background: hov ? "#3a2012" : C.dark, color: C.white, transform: hov ? "translateY(-2px)" : "none" },
    ghost: { background: "transparent", color: hov ? C.gold : C.muted, border: `1px solid ${hov ? C.gold : C.mutedLight}` },
  };
  return (
    <button style={{ ...base, ...styles[variant] }} onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {children}
    </button>
  );
};

// ─── TOAST ────────────────────────────────────────────────────────────────────
const Toast = ({ msg, visible }) => (
  <div style={{
    position:"fixed", bottom:32, right:32, zIndex:9999,
    background: C.dark, color: C.white,
    padding: "12px 28px", borderRadius: 40,
    fontFamily: fonts.body, fontSize: 13, letterSpacing: "1px",
    transition: "all 0.35s", pointerEvents: "none",
    opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
    borderLeft: `3px solid ${C.gold}`,
  }}>
    {msg}
  </div>
);

// ─── NAV ──────────────────────────────────────────────────────────────────────
const Nav = ({ page, setPage, cartCount, wishCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["home","collections","about","contact"];
  return (
    <nav style={{
      position:"sticky", top:0, zIndex:200,
      background: scrolled ? "rgba(253,250,244,0.97)" : "rgba(253,250,244,0.85)",
      backdropFilter:"blur(12px)",
      borderBottom: `1px solid ${scrolled ? C.goldLight + "60" : "transparent"}`,
      transition:"all 0.4s",
    }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 2rem", height:68,
        display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        {/* Logo */}
        <button onClick={() => setPage("home")} style={{
          background:"none", border:"none", display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
          <LogoMark/>
          <div style={{ textAlign:"left" }}>
            <div style={{ fontFamily:fonts.display, fontSize:22, color:C.dark, letterSpacing:3 }}>Oravi</div>
            <div style={{ fontFamily:fonts.body, fontSize:8, letterSpacing:5, color:C.gold, textTransform:"uppercase", marginTop:-2 }}>Fine Jewellery</div>
          </div>
        </button>
        {/* Desktop links */}
        <ul style={{ display:"flex", gap:"2.5rem", listStyle:"none", alignItems:"center" }}>
          {links.map(l => (
            <li key={l}>
              <button onClick={() => setPage(l)} style={{
                background:"none", border:"none", cursor:"pointer",
                fontFamily:fonts.body, fontSize:11, letterSpacing:"2.5px",
                textTransform:"uppercase", color: page===l ? C.gold : C.muted,
                transition:"color 0.2s", paddingBottom:2,
                borderBottom: page===l ? `1px solid ${C.gold}` : "1px solid transparent",
              }}>{l}</button>
            </li>
          ))}
        </ul>
        {/* Icons */}
        <div style={{ display:"flex", gap:6, alignItems:"center" }}>
          <IconBtn onClick={() => setPage("wishlist")} title="Wishlist">
            <HeartIcon/>{wishCount > 0 && <Badge>{wishCount}</Badge>}
          </IconBtn>
          <IconBtn onClick={() => setPage("login")} title="Account"><UserIcon/></IconBtn>
          <IconBtn onClick={() => setPage("cart")} title="Cart">
            <BagIcon/>{cartCount > 0 && <Badge>{cartCount}</Badge>}
          </IconBtn>
        </div>
      </div>
    </nav>
  );
};

const Badge = ({ children }) => (
  <span style={{
    position:"absolute", top:3, right:3,
    background:C.gold, color:C.white,
    width:15, height:15, borderRadius:"50%",
    fontSize:8, display:"flex", alignItems:"center", justifyContent:"center",
    fontFamily:fonts.body, fontWeight:500,
  }}>{children}</span>
);
const IconBtn = ({ children, onClick, title }) => {
  const [h, setH] = useState(false);
  return (
    <button title={title} onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ background:"none", border:"none", cursor:"pointer", color: h ? C.gold : C.muted,
        transition:"color 0.2s", padding:8, position:"relative", display:"flex" }}>
      {children}
    </button>
  );
};

// ─── SVG ICONS ────────────────────────────────────────────────────────────────
const HeartIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const UserIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const BagIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;
const SearchIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const StarIcon = ({ filled }) => <svg width="12" height="12" viewBox="0 0 24 24" fill={filled ? C.gold : "none"} stroke={C.gold} strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const ChevronRight = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="9 18 15 12 9 6"/></svg>;
const TrashIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>;

// ─── SECTION HEADER ───────────────────────────────────────────────────────────
const SectionHeader = ({ label, title, center = true, light = false }) => (
  <div style={{ textAlign: center ? "center" : "left", marginBottom:"3rem" }}>
    <div style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"4px", textTransform:"uppercase",
      color:C.gold, marginBottom:"0.75rem" }}>{label}</div>
    <h2 style={{ fontFamily:fonts.display, fontSize:"clamp(1.8rem,3vw,2.8rem)",
      fontWeight:300, color: light ? C.white : C.dark, lineHeight:1.2 }}>{title}</h2>
    <div style={{ width:48, height:1, background:`linear-gradient(90deg,${C.goldLight},${C.gold},${C.goldLight})`,
      margin: center ? "1.25rem auto 0" : "1.25rem 0 0" }}/>
  </div>
);

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
const ProductCard = ({ product, onView, onCart, onWish, wishlisted }) => {
  const [hov, setHov] = useState(false);
  const bg = BG_MAP[product.cat] || C.blush;
  const discount = product.orig ? Math.round((1 - product.price/product.orig)*100) : null;
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background:C.white, borderRadius:20, overflow:"hidden",
        border:`1px solid ${hov ? C.goldLight : "#f0e8df"}`,
        transition:"all 0.4s", cursor:"pointer",
        transform: hov ? "translateY(-8px)" : "none",
        boxShadow: hov ? `0 24px 48px rgba(201,149,74,0.14)` : "0 2px 12px rgba(0,0,0,0.04)",
      }}
    >
      {/* Image area */}
      <div onClick={() => onView(product)} style={{
        height:240, background:bg, display:"flex", alignItems:"center",
        justifyContent:"center", position:"relative", overflow:"hidden",
      }}>
        {product.image ? (
          <img src={product.image} alt={product.name} style={{
            width:"100%", height:"100%", objectFit:"cover",
            transition:"transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)",
            transform: hov ? "scale(1.1)" : "scale(1)",
          }}/>
        ) : (
          <div style={{
            fontSize:80, transition:"transform 0.5s",
            transform: hov ? "scale(1.12) rotate(-4deg)" : "scale(1)",
            animation: hov ? "floatGem 3s ease-in-out infinite" : "none",
          }}>{product.emoji}</div>
        )}
        {/* Badges */}
        <div style={{ position:"absolute", top:14, left:14, display:"flex", flexDirection:"column", gap:6 }}>
          {product.new && <span style={{ background:C.rose, color:C.white, fontFamily:fonts.body,
            fontSize:9, letterSpacing:"2px", textTransform:"uppercase", padding:"4px 10px", borderRadius:20 }}>New</span>}
          {product.best && <span style={{ background:C.gold, color:C.white, fontFamily:fonts.body,
            fontSize:9, letterSpacing:"2px", textTransform:"uppercase", padding:"4px 10px", borderRadius:20 }}>Best Seller</span>}
          {discount && <span style={{ background:C.dark, color:C.white, fontFamily:fonts.body,
            fontSize:9, letterSpacing:"1px", padding:"4px 10px", borderRadius:20 }}>-{discount}%</span>}
        </div>
        {/* Wishlist */}
        <button onClick={e => { e.stopPropagation(); onWish(product); }} style={{
          position:"absolute", top:12, right:12,
          background:"rgba(255,255,255,0.9)", border:`1px solid ${wishlisted ? C.rose : "#eee"}`,
          width:34, height:34, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
          color: wishlisted ? C.rose : C.muted, cursor:"pointer", transition:"all 0.2s",
          backdropFilter:"blur(4px)",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24"
            fill={wishlisted ? C.rose : "none"} stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        {/* Quick add */}
        {hov && (
          <button onClick={e => { e.stopPropagation(); onCart(product); }} style={{
            position:"absolute", bottom:14, left:"50%", transform:"translateX(-50%)",
            background:C.dark, color:C.white, border:"none", borderRadius:30,
            padding:"8px 22px", fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
            textTransform:"uppercase", cursor:"pointer", whiteSpace:"nowrap",
            animation:"fadeIn 0.2s ease",
          }}>Quick Add</button>
        )}
      </div>
      {/* Info */}
      <div onClick={() => onView(product)} style={{ padding:"1.25rem 1.4rem" }}>
        <div style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"2px", textTransform:"uppercase",
          color:C.mutedLight, marginBottom:6 }}>{product.cat}</div>
        <h4 style={{ fontFamily:fonts.display, fontSize:17, fontWeight:400, color:C.dark, marginBottom:8 }}>
          {product.name}
        </h4>
        <div style={{ display:"flex", gap:1, marginBottom:10 }}>
          {[1,2,3,4,5].map(s => <StarIcon key={s} filled={s <= 5}/>)}
          <span style={{ fontFamily:fonts.body, fontSize:11, color:C.mutedLight, marginLeft:6 }}>(48)</span>
        </div>
        <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
          <span style={{ fontFamily:fonts.display, fontSize:20, color:C.gold }}>{fmt(product.price)}</span>
          {product.orig && <span style={{ fontFamily:fonts.body, fontSize:12, color:C.mutedLight,
            textDecoration:"line-through" }}>{fmt(product.orig)}</span>}
        </div>
      </div>
    </div>
  );
};

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
const HomePage = ({ setPage, setViewProduct, onCart, onWish, wishlist, toast }) => {
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight:"92vh", position:"relative", overflow:"hidden",
        background:`linear-gradient(135deg, ${C.blush} 0%, ${C.champagne} 45%, ${C.lavender} 100%)`,
        display:"flex", alignItems:"center", justifyContent:"center",
      }}>
        {/* Decorative circles */}
        {[...Array(3)].map((_, i) => (
          <div key={i} style={{
            position:"absolute", borderRadius:"50%",
            border:`1px solid ${C.goldLight}`,
            width: 300 + i*200, height: 300 + i*200,
            top:"50%", left:"50%",
            transform:"translate(-50%,-50%)",
            opacity: 0.3 - i*0.08,
          }}/>
        ))}
        <div style={{ textAlign:"center", position:"relative", zIndex:2, padding:"2rem", maxWidth:800 }}>
          <div className="fade-up delay-1" style={{
            display:"inline-block", fontFamily:fonts.body, fontSize:10,
            letterSpacing:"5px", textTransform:"uppercase", color:C.gold,
            border:`1px solid ${C.goldLight}`, padding:"7px 24px", borderRadius:30, marginBottom:"2rem",
          }}>New Collection · 2025</div>
          <h1 className="fade-up delay-2" style={{
            fontFamily:fonts.display, fontSize:"clamp(3rem,7vw,6rem)",
            fontWeight:300, color:C.dark, lineHeight:1.1, marginBottom:"1.5rem",
          }}>
            Timeless Elegance,<br/><em style={{ color:C.gold }}>Crafted for You</em>
          </h1>
          <p className="fade-up delay-3" style={{
            fontFamily:fonts.body, color:C.muted, fontSize:15, lineHeight:1.9,
            maxWidth:520, margin:"0 auto 2.5rem",
          }}>
            Where love meets craft — each piece a story of artistry, heritage, and eternal beauty.
          </p>
          <div className="fade-up delay-4" style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            <Btn onClick={() => setPage("collections")}>Shop Now</Btn>
            <Btn variant="outline" onClick={() => setPage("collections")}>Explore Collection</Btn>
          </div>
          {/* Category pills */}
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginTop:"3rem" }}>
            {["rings","necklaces","earrings","bracelets","bridal"].map(cat => (
              <button key={cat} onClick={() => setPage("collections")} style={{
                background:"rgba(255,255,255,0.6)", backdropFilter:"blur(8px)",
                border:`1px solid ${C.goldLight}`, borderRadius:30, padding:"8px 20px",
                fontFamily:fonts.body, fontSize:10, letterSpacing:"2px", textTransform:"uppercase",
                color:C.muted, cursor:"pointer", transition:"all 0.25s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.color = C.white; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.6)"; e.currentTarget.style.color = C.muted; }}
              >{cat}</button>
            ))}
          </div>
        </div>
        {/* Floating gem */}
        <div style={{
          position:"absolute", right:"8%", top:"20%",
          animation:"floatGem 5s ease-in-out infinite",
          fontSize:56, opacity:0.85,
        }}>💍</div>
        <div style={{
          position:"absolute", left:"6%", bottom:"25%",
          animation:"floatGem 6s ease-in-out infinite 1s",
          fontSize:42, opacity:0.7,
        }}>✨</div>
      </section>

      {/* Features strip */}
      <div style={{
        display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
        background:C.dark,
      }}>
        {[
          { icon:"✦", title:"Hallmarked Gold", sub:"BIS certified 18K & 22K" },
          { icon:"◈", title:"Free Shipping", sub:"Complimentary across India" },
          { icon:"↺", title:"30-Day Returns", sub:"Hassle-free return policy" },
          { icon:"◇", title:"Lifetime Polish", sub:"Free cleaning forever" },
        ].map(f => (
          <div key={f.title} style={{ padding:"2rem", textAlign:"center",
            borderRight:`1px solid rgba(255,255,255,0.07)` }}>
            <div style={{ fontFamily:fonts.display, fontSize:22, color:C.gold, marginBottom:8 }}>{f.icon}</div>
            <div style={{ fontFamily:fonts.body, fontSize:12, letterSpacing:"1px", color:C.white, marginBottom:4 }}>{f.title}</div>
            <div style={{ fontFamily:fonts.body, fontSize:11, color:"rgba(255,255,255,0.4)" }}>{f.sub}</div>
          </div>
        ))}
      </div>

      {/* New Arrivals */}
      <section style={{ padding:"6rem 2rem", maxWidth:1280, margin:"0 auto" }}>
        <SectionHeader label="Just In" title="New Arrivals"/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"2rem" }}>
          {PRODUCTS.filter(p => p.new).slice(0,4).map(p => (
            <ProductCard key={p.id} product={p}
              onView={prod => { setViewProduct(prod); setPage("product"); }}
              onCart={prod => onCart(prod)}
              onWish={prod => onWish(prod)}
              wishlisted={wishlist.includes(p.id)}
            />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section style={{ padding:"5rem 2rem 6rem", background:C.champagne }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <SectionHeader label="Fan Favourites" title="Best Sellers"/>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"2rem" }}>
            {PRODUCTS.filter(p => p.best).slice(0,4).map(p => (
              <ProductCard key={p.id} product={p}
                onView={prod => { setViewProduct(prod); setPage("product"); }}
                onCart={prod => onCart(prod)}
                onWish={prod => onWish(prod)}
                wishlisted={wishlist.includes(p.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding:"6rem 2rem", background:C.blush }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <SectionHeader label="Love Stories" title="What Our Customers Say"/>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"2rem" }}>
            {[
              { q:"The ring is breathtaking — the craftsmanship exceeded every expectation. It arrived in the most beautiful box I have ever seen.", name:"Priya M.", city:"Mumbai" },
              { q:"I ordered the bridal set and couldn't be happier. The diamonds sparkle brilliantly and the gold is extraordinarily lustrous.", name:"Ananya R.", city:"Delhi" },
              { q:"Gifted the emerald earrings to my mother — she cried happy tears. The quality is exceptional, truly heirloom-worthy.", name:"Kavya S.", city:"Bangalore" },
            ].map((t, i) => (
              <div key={i} style={{
                background:C.white, borderRadius:20, padding:"2.5rem",
                border:`1px solid ${C.goldLight}40`,
              }}>
                <div style={{ display:"flex", gap:2, marginBottom:"1.25rem" }}>
                  {[1,2,3,4,5].map(s => <StarIcon key={s} filled/>)}
                </div>
                <p style={{ fontFamily:fonts.display, fontSize:16, fontStyle:"italic", color:C.muted,
                  lineHeight:1.8, marginBottom:"1.5rem" }}>"{t.q}"</p>
                <div style={{ fontFamily:fonts.body, fontSize:12, letterSpacing:"1px", color:C.dark }}>
                  — {t.name}, {t.city}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{
        padding:"5rem 2rem", textAlign:"center",
        background:`linear-gradient(135deg,${C.lavender},${C.mint})`,
      }}>
        <SectionHeader label="Join Us" title="The Oravi Circle"/>
        <p style={{ fontFamily:fonts.body, color:C.muted, marginBottom:"2rem", fontSize:14 }}>
          Early access to collections, exclusive offers & styling inspiration
        </p>
        <div style={{ display:"flex", maxWidth:420, margin:"0 auto",
          border:`1.5px solid ${C.goldLight}`, borderRadius:40, overflow:"hidden",
          background:C.white }}>
          <input type="email" placeholder="Your email address" style={{
            flex:1, border:"none", padding:"14px 20px", fontFamily:fonts.body,
            fontSize:13, color:C.dark, outline:"none", background:"transparent",
          }}/>
          <button onClick={() => toast("Subscribed! Welcome to the Oravi Circle.")} style={{
            background:C.gold, color:C.white, border:"none",
            padding:"14px 24px", fontFamily:fonts.body, fontSize:10,
            letterSpacing:"2px", textTransform:"uppercase", cursor:"pointer",
            whiteSpace:"nowrap", transition:"background 0.2s",
          }}>Subscribe</button>
        </div>
      </section>
    </div>
  );
};

// ─── COLLECTIONS PAGE ─────────────────────────────────────────────────────────
const CollectionsPage = ({ setPage, setViewProduct, onCart, onWish, wishlist }) => {
  const [activeCat, setActiveCat] = useState("all");
  const [sort, setSort] = useState("default");
  const cats = ["all","rings","necklaces","earrings","bracelets","bridal"];

  let displayed = activeCat === "all" ? [...PRODUCTS] : PRODUCTS.filter(p => p.cat === activeCat);
  if (sort === "low")  displayed.sort((a,b) => a.price - b.price);
  if (sort === "high") displayed.sort((a,b) => b.price - a.price);
  if (sort === "new")  displayed = displayed.filter(p => p.new);

  return (
    <div>
      {/* Header */}
      <div style={{ background:`linear-gradient(135deg,${C.champagne},${C.blush})`,
        padding:"4rem 2rem 3rem", textAlign:"center" }}>
        <SectionHeader label="Discover" title="Our Collections"/>
        {/* Category filters */}
        <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap", marginBottom:"1.5rem" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setActiveCat(c)} style={{
              background: activeCat===c ? C.gold : "transparent",
              color: activeCat===c ? C.white : C.muted,
              border:`1px solid ${activeCat===c ? C.gold : C.goldLight}`,
              borderRadius:30, padding:"9px 22px",
              fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
              textTransform:"uppercase", cursor:"pointer", transition:"all 0.25s",
            }}>{c === "all" ? "All Pieces" : c}</button>
          ))}
        </div>
        {/* Sort */}
        <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
          {[["default","Featured"],["low","Price ↑"],["high","Price ↓"],["new","New Arrivals"]].map(([v,l]) => (
            <button key={v} onClick={() => setSort(v)} style={{
              background: sort===v ? C.dark : "transparent",
              color: sort===v ? C.white : C.muted,
              border:`1px solid ${sort===v ? C.dark : "#ddd"}`,
              borderRadius:30, padding:"7px 18px",
              fontFamily:fonts.body, fontSize:10, letterSpacing:"1.5px",
              textTransform:"uppercase", cursor:"pointer", transition:"all 0.2s",
            }}>{l}</button>
          ))}
        </div>
      </div>
      {/* Grid */}
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"4rem 2rem" }}>
        <div style={{ fontFamily:fonts.body, fontSize:12, color:C.mutedLight, marginBottom:"2rem",
          letterSpacing:"1px" }}>{displayed.length} pieces</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"2rem" }}>
          {displayed.map(p => (
            <ProductCard key={p.id} product={p}
              onView={prod => { setViewProduct(prod); setPage("product"); }}
              onCart={onCart}
              onWish={onWish}
              wishlisted={wishlist.includes(p.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────────────────────
const ProductPage = ({ product, setPage, onCart, onWish, wishlisted, setViewProduct }) => {
  const [qty, setQty] = useState(1);
  const [selSize, setSelSize] = useState("7");
  const [activeThumb, setActiveThumb] = useState(0);
  if (!product) return null;
  const bg = BG_MAP[product.cat] || C.blush;
  const related = PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 3);
  const thumbEmojis = [product.emoji, "✨", "💛"];

  return (
    <div style={{ minHeight:"100vh" }}>
      {/* Breadcrumb */}
      <div style={{ padding:"1rem 2rem", maxWidth:1280, margin:"0 auto",
        display:"flex", gap:8, alignItems:"center",
        fontFamily:fonts.body, fontSize:11, color:C.mutedLight, letterSpacing:"1px" }}>
        <button onClick={() => setPage("home")} style={{ background:"none", border:"none", cursor:"pointer",
          color:C.mutedLight, fontFamily:fonts.body, fontSize:11 }}>Home</button>
        <ChevronRight/>
        <button onClick={() => setPage("collections")} style={{ background:"none", border:"none", cursor:"pointer",
          color:C.mutedLight, fontFamily:fonts.body, fontSize:11 }}>Collections</button>
        <ChevronRight/>
        <span style={{ color:C.gold }}>{product.name}</span>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4rem",
        padding:"2rem 2rem 4rem", maxWidth:1280, margin:"0 auto",
        '@media(max-width:768px)': { gridTemplateColumns:"1fr" } }}>
        {/* Images */}
        <div>
          <div style={{ background:bg, borderRadius:24, height:480,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:120, cursor:"zoom-in", overflow:"hidden", boxShadow:"inset 0 0 40px rgba(0,0,0,0.02)" }}>
            {product.image ? (
              <img src={product.image} alt={product.name} style={{
                width:"100%", height:"100%", objectFit:"contain", padding:30,
                animation: "fadeIn 1s ease"
              }}/>
            ) : (
              <div style={{ animation:"floatGem 4s ease-in-out infinite" }}>{product.emoji}</div>
            )}
          </div>
          <div style={{ display:"flex", gap:12, marginTop:14 }}>
            {thumbEmojis.map((e,i) => (
              <div key={i} onClick={() => setActiveThumb(i)} style={{
                width:76, height:76, borderRadius:12, background:bg,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:30, cursor:"pointer",
                border:`2px solid ${activeThumb===i ? C.gold : "transparent"}`,
                transition:"border-color 0.2s",
              }}>{e}</div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div style={{ display:"flex", gap:8, marginBottom:"1rem" }}>
            {product.new && <span style={{ background:C.blush, color:C.rose,
              fontFamily:fonts.body, fontSize:9, letterSpacing:"2px", textTransform:"uppercase",
              padding:"4px 12px", borderRadius:20 }}>New Arrival</span>}
            <span style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"3px",
              textTransform:"uppercase", color:C.mutedLight }}>{product.cat}</span>
          </div>
          <h1 style={{ fontFamily:fonts.display, fontSize:"clamp(1.8rem,3vw,2.8rem)",
            fontWeight:300, color:C.dark, marginBottom:"0.75rem" }}>{product.name}</h1>
          <div style={{ display:"flex", gap:4, marginBottom:"1rem", alignItems:"center" }}>
            {[1,2,3,4,5].map(s => <StarIcon key={s} filled/>)}
            <span style={{ fontFamily:fonts.body, fontSize:12, color:C.mutedLight, marginLeft:8 }}>
              4.9 · 48 reviews</span>
          </div>
          <div style={{ fontFamily:fonts.display, fontSize:"2.2rem", color:C.gold, marginBottom:"1.5rem" }}>
            {fmt(product.price)}
            {product.orig && <span style={{ fontFamily:fonts.body, fontSize:14, color:C.mutedLight,
              textDecoration:"line-through", marginLeft:12 }}>{fmt(product.orig)}</span>}
          </div>
          <p style={{ fontFamily:fonts.body, fontSize:14, color:C.muted,
            lineHeight:1.9, marginBottom:"1.75rem" }}>{product.desc}</p>

          {/* Size */}
          {product.cat === "rings" && (
            <div style={{ marginBottom:"1.5rem" }}>
              <div style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
                textTransform:"uppercase", color:C.muted, marginBottom:10 }}>Ring Size</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {["5","6","7","8","9","10","11"].map(s => (
                  <button key={s} onClick={() => setSelSize(s)} style={{
                    width:40, height:40, borderRadius:"50%",
                    border:`1.5px solid ${selSize===s ? C.gold : C.goldLight}`,
                    background: selSize===s ? C.gold : "transparent",
                    color: selSize===s ? C.white : C.muted,
                    fontFamily:fonts.body, fontSize:12, cursor:"pointer", transition:"all 0.2s",
                  }}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Qty */}
          <div style={{ display:"flex", alignItems:"center", gap:"1.5rem", marginBottom:"1.75rem" }}>
            <div style={{ display:"flex", alignItems:"center",
              border:`1px solid ${C.goldLight}`, borderRadius:30, overflow:"hidden" }}>
              <button onClick={() => setQty(q => Math.max(1,q-1))} style={{
                width:38, height:38, background:"none", border:"none", cursor:"pointer",
                color:C.gold, fontSize:20, display:"flex", alignItems:"center", justifyContent:"center",
              }}>−</button>
              <span style={{ width:36, textAlign:"center", fontFamily:fonts.body, fontSize:14,
                color:C.dark }}>{qty}</span>
              <button onClick={() => setQty(q => q+1)} style={{
                width:38, height:38, background:"none", border:"none", cursor:"pointer",
                color:C.gold, fontSize:20, display:"flex", alignItems:"center", justifyContent:"center",
              }}>+</button>
            </div>
            <span style={{ fontFamily:fonts.body, fontSize:11, color:"#7a9a7a", letterSpacing:"1px" }}>
              ✓ In Stock</span>
          </div>

          <div style={{ display:"flex", gap:12, marginBottom:"1.5rem", flexWrap:"wrap" }}>
            <Btn onClick={() => onCart(product)} style={{ flex:1 }}>Add to Cart</Btn>
            <Btn variant="dark" onClick={() => setPage("checkout")} style={{ flex:1 }}>Buy Now</Btn>
            <button onClick={() => onWish(product)} style={{
              width:48, height:48, background:"none",
              border:`1.5px solid ${wishlisted ? C.rose : C.goldLight}`,
              borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
              cursor:"pointer", color: wishlisted ? C.rose : C.muted, transition:"all 0.2s",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24"
                fill={wishlisted ? C.rose : "none"} stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          {/* Trust badges */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {[["◈","Free Delivery"],["✦","Certified"],["↺","30-Day Return"]].map(([ic,lb]) => (
              <div key={lb} style={{ textAlign:"center", padding:"1rem 0.5rem",
                background:C.champagne, borderRadius:14,
                border:`1px solid ${C.goldLight}40` }}>
                <div style={{ fontFamily:fonts.display, fontSize:20, color:C.gold, marginBottom:6 }}>{ic}</div>
                <div style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"1px",
                  color:C.muted, textTransform:"uppercase" }}>{lb}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div style={{ background:C.champagne, padding:"4rem 2rem" }}>
          <div style={{ maxWidth:1280, margin:"0 auto" }}>
            <SectionHeader label="You May Also Like" title="Related Pieces"/>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"2rem" }}>
              {related.map(p => (
                <ProductCard key={p.id} product={p}
                  onView={prod => { setViewProduct(prod); setPage("product"); }}
                  onCart={onCart} onWish={onWish} wishlisted={false}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
const AboutPage = () => (
  <div>
    <div style={{ background:`linear-gradient(135deg,${C.mint},${C.lavender})`,
      padding:"5rem 2rem", textAlign:"center" }}>
      <SectionHeader label="Our Story" title="Where Love Meets Craft"/>
      <p style={{ fontFamily:fonts.body, color:C.muted, maxWidth:580, margin:"0 auto",
        lineHeight:1.9, fontSize:15 }}>
        Since 2015, Oravi has been creating heirloom-quality jewellery that bridges tradition and modernity.
      </p>
    </div>

    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"5rem",
      padding:"5rem 2rem", maxWidth:1100, margin:"0 auto", alignItems:"center" }}>
      <div style={{ background:C.champagne, borderRadius:24, height:400,
        display:"flex", alignItems:"center", justifyContent:"center" }}>
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="100" fill="none" stroke={C.goldLight} strokeWidth="1" strokeDasharray="5 5"/>
          <circle cx="110" cy="110" r="70" fill={C.blush}/>
          <path d="M110 55L124 85L158 90L134 114L140 148L110 132L80 148L86 114L62 90L96 85Z"
            fill={C.rose} fillOpacity="0.75"/>
          <circle cx="110" cy="110" r="22" fill={C.gold}/>
          <circle cx="110" cy="110" r="11" fill={C.white}/>
          <text x="110" y="186" textAnchor="middle" fontFamily={fonts.body} fontSize="12" fill={C.gold}>Est. 2015 · Mumbai</text>
        </svg>
      </div>
      <div>
        <h2 style={{ fontFamily:fonts.display, fontSize:"2rem", fontWeight:300,
          color:C.dark, marginBottom:"1.25rem", lineHeight:1.3 }}>
          Crafted with Intention,<br/>Worn with Pride
        </h2>
        {[
          "Oravi was born from a simple belief: that every woman deserves jewellery that tells her story. Founded in the heart of Mumbai, our atelier brings together master craftsmen with generations of expertise in goldsmithing and stone-setting.",
          "Each Oravi piece begins as a sketch — a vision of elegance translated through skilled hands. We source only ethically mined diamonds, rubies, and emeralds, ensuring our beauty never comes at another's cost.",
          "From the first cut to the final polish, every detail is attended to with reverence. For us, jewellery isn't merely an accessory — it is a memoir, a milestone, a gift of love.",
        ].map((p, i) => (
          <p key={i} style={{ fontFamily:fonts.body, color:C.muted, lineHeight:1.9,
            fontSize:14, marginBottom:"1rem" }}>{p}</p>
        ))}
      </div>
    </div>

    {/* Values */}
    <div style={{ background:C.blush, padding:"4rem 2rem" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <SectionHeader label="Our Pillars" title="What We Stand For"/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"1.5rem" }}>
          {[
            { icon:"◎", title:"Ethical Sourcing", desc:"100% conflict-free stones from certified mines worldwide" },
            { icon:"✦", title:"Master Craftsmanship", desc:"Artisans with 20+ years of goldsmithing heritage" },
            { icon:"◇", title:"Timeless Design", desc:"Pieces that transcend trends and become family heirlooms" },
          ].map(v => (
            <div key={v.title} style={{ background:C.white, borderRadius:20, padding:"2.5rem 2rem",
              textAlign:"center", border:`1px solid ${C.goldLight}40` }}>
              <div style={{ fontFamily:fonts.display, fontSize:36, color:C.gold, marginBottom:"1rem" }}>{v.icon}</div>
              <h4 style={{ fontFamily:fonts.body, fontSize:13, letterSpacing:"1.5px",
                textTransform:"uppercase", color:C.dark, marginBottom:"0.75rem" }}>{v.title}</h4>
              <p style={{ fontFamily:fonts.body, fontSize:13, color:C.muted, lineHeight:1.7 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Awards */}
    <section style={{ padding:"5rem 2rem" }}>
      <div style={{ maxWidth:1000, margin:"0 auto" }}>
        <SectionHeader label="Recognition" title="Awards & Features"/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"2rem" }}>
          {[
            { icon:"◈", title:"Vogue India", body:"One of India's most exciting fine jewellery labels, combining heritage craft with modern minimalism." },
            { icon:"★", title:"Best Bridal Brand 2024", body:"Awarded by the Indian Jewellery Association for outstanding bridal collection design." },
            { icon:"✦", title:"BIS Gold Standard", body:"All Oravi gold jewellery carries the Bureau of Indian Standards hallmark for purity." },
          ].map(a => (
            <div key={a.title} style={{ padding:"2rem", borderRadius:20, border:`1px solid ${C.goldLight}` }}>
              <div style={{ fontFamily:fonts.display, fontSize:32, color:C.gold, marginBottom:"1rem" }}>{a.icon}</div>
              <h4 style={{ fontFamily:fonts.body, fontWeight:500, color:C.dark, marginBottom:"0.75rem" }}>{a.title}</h4>
              <p style={{ fontFamily:fonts.body, fontSize:13, color:C.muted, lineHeight:1.7 }}>{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

// ─── CART PAGE ────────────────────────────────────────────────────────────────
const CartPage = ({ cart, setCart, setPage, updateBadge }) => {
  const subtotal = cart.reduce((s,c) => s + PRODUCTS.find(p=>p.id===c.id).price * c.qty, 0);
  const gst = Math.round(subtotal * 0.03);
  const total = subtotal + gst;

  const changeQty = (id, d) => {
    setCart(c => c.map(item => item.id===id ? {...item, qty:Math.max(1,item.qty+d)} : item));
  };
  const remove = id => setCart(c => c.filter(item => item.id !== id));

  return (
    <div style={{ minHeight:"80vh" }}>
      <div style={{ padding:"3rem 2rem 1rem", maxWidth:1200, margin:"0 auto" }}>
        <SectionHeader label="Your Selections" title="Shopping Cart" center={false}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:"2.5rem",
        padding:"0 2rem 5rem", maxWidth:1200, margin:"0 auto" }}>
        {/* Items */}
        <div>
          {cart.length === 0 ? (
            <div style={{ textAlign:"center", padding:"5rem 0" }}>
              <div style={{ fontFamily:fonts.display, fontSize:48, marginBottom:"1rem" }}>🛍️</div>
              <p style={{ fontFamily:fonts.body, color:C.muted, marginBottom:"2rem" }}>Your cart is empty</p>
              <Btn onClick={() => setPage("collections")}>Explore Collection</Btn>
            </div>
          ) : cart.map(c => {
            const p = PRODUCTS.find(pr => pr.id === c.id);
            const bg = BG_MAP[p.cat] || C.blush;
            return (
              <div key={c.id} style={{ display:"flex", gap:"1.5rem", padding:"1.5rem 0",
                borderBottom:`1px solid ${C.goldLight}30`, alignItems:"center" }}>
                <div style={{ width:90, height:90, background:bg, borderRadius:14,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:38, flexShrink:0, overflow:"hidden" }}>
                  {p.image ? (
                    <img src={p.image} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                  ) : p.emoji}
                </div>
                <div style={{ flex:1 }}>
                  <h4 style={{ fontFamily:fonts.display, fontSize:18, fontWeight:400,
                    color:C.dark, marginBottom:4 }}>{p.name}</h4>
                  <p style={{ fontFamily:fonts.body, fontSize:11, color:C.mutedLight,
                    letterSpacing:"1px", textTransform:"uppercase", marginBottom:10 }}>{p.cat}</p>
                  <div style={{ display:"inline-flex", alignItems:"center",
                    border:`1px solid ${C.goldLight}`, borderRadius:24, overflow:"hidden" }}>
                    <button onClick={() => changeQty(c.id,-1)} style={{ width:32, height:32,
                      background:"none", border:"none", cursor:"pointer", color:C.gold, fontSize:18,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>−</button>
                    <span style={{ width:28, textAlign:"center", fontFamily:fonts.body,
                      fontSize:13 }}>{c.qty}</span>
                    <button onClick={() => changeQty(c.id,1)} style={{ width:32, height:32,
                      background:"none", border:"none", cursor:"pointer", color:C.gold, fontSize:18,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>+</button>
                  </div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontFamily:fonts.display, fontSize:20, color:C.gold,
                    marginBottom:8 }}>{fmt(p.price * c.qty)}</div>
                  <button onClick={() => remove(c.id)} style={{ background:"none", border:"none",
                    cursor:"pointer", color:C.mutedLight, display:"flex", alignItems:"center",
                    gap:4, fontFamily:fonts.body, fontSize:11, marginLeft:"auto" }}>
                    <TrashIcon/> Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div style={{ background:C.champagne, borderRadius:24, padding:"2rem",
          height:"fit-content", border:`1px solid ${C.goldLight}40` }}>
          <h3 style={{ fontFamily:fonts.body, fontSize:12, letterSpacing:"2px",
            textTransform:"uppercase", color:C.dark, marginBottom:"1.5rem" }}>Order Summary</h3>
          {[["Subtotal", fmt(subtotal)],["Shipping","Free"],["GST (3%)", fmt(gst)]].map(([l,v]) => (
            <div key={l} style={{ display:"flex", justifyContent:"space-between",
              fontFamily:fonts.body, fontSize:13, color:C.muted, marginBottom:"0.75rem" }}>
              <span>{l}</span>
              <span style={{ color: v==="Free" ? "#7a9a7a" : undefined }}>{v}</span>
            </div>
          ))}
          <div style={{ borderTop:`1px solid ${C.goldLight}`, paddingTop:"1rem", marginTop:"0.5rem",
            display:"flex", justifyContent:"space-between",
            fontFamily:fonts.display, fontSize:22, color:C.dark }}>
            <span>Total</span><span style={{ color:C.gold }}>{fmt(total)}</span>
          </div>
          <Btn onClick={() => setPage("checkout")} style={{ width:"100%", marginTop:"1.5rem" }}>
            Proceed to Checkout
          </Btn>
          <Btn variant="ghost" onClick={() => setPage("collections")} style={{ width:"100%", marginTop:10 }}>
            Continue Shopping
          </Btn>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:"1.5rem",
            padding:"1rem", background:C.mint, borderRadius:12 }}>
            <span style={{ fontSize:14 }}>◈</span>
            <span style={{ fontFamily:fonts.body, fontSize:11, color:C.muted }}>
              Complimentary gift wrapping on all orders
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── WISHLIST PAGE ────────────────────────────────────────────────────────────
const WishlistPage = ({ wishlist, setPage, setViewProduct, onCart, onWish }) => (
  <div style={{ minHeight:"80vh", padding:"3rem 2rem 5rem", maxWidth:1280, margin:"0 auto" }}>
    <SectionHeader label="Saved Pieces" title="Your Wishlist" center={false}/>
    {wishlist.length === 0 ? (
      <div style={{ textAlign:"center", padding:"5rem 0" }}>
        <div style={{ fontFamily:fonts.display, fontSize:48, marginBottom:"1rem" }}>🤍</div>
        <p style={{ fontFamily:fonts.body, color:C.muted, marginBottom:"2rem" }}>No items in your wishlist</p>
        <Btn onClick={() => setPage("collections")}>Explore Collection</Btn>
      </div>
    ) : (
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"2rem" }}>
        {PRODUCTS.filter(p => wishlist.includes(p.id)).map(p => (
          <ProductCard key={p.id} product={p}
            onView={prod => { setViewProduct(prod); setPage("product"); }}
            onCart={onCart} onWish={onWish} wishlisted={true}
          />
        ))}
      </div>
    )}
  </div>
);

// ─── AUTH PAGES ───────────────────────────────────────────────────────────────
const AuthPage = ({ mode = "login", setPage, toast }) => {
  const isLogin = mode === "login";
  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(135deg,${C.blush},${C.lavender})`,
      display:"flex", alignItems:"center", justifyContent:"center", padding:"2rem" }}>
      <div style={{ background:C.white, borderRadius:28, padding:"3.5rem 3rem",
        width:"100%", maxWidth:460, border:`1px solid ${C.goldLight}40` }}>
        {/* Logo */}
        <div style={{ textAlign:"center", marginBottom:"2rem" }}>
          <LogoMark size={44}/>
        </div>
        <h2 style={{ fontFamily:fonts.display, fontSize:"2rem", fontWeight:300,
          color:C.dark, textAlign:"center", marginBottom:6 }}>
          {isLogin ? "Welcome Back" : "Join Oravi"}
        </h2>
        <p style={{ fontFamily:fonts.body, fontSize:13, color:C.mutedLight,
          textAlign:"center", marginBottom:"2rem" }}>
          {isLogin ? "Sign in to your account" : "Create your account for exclusive access"}
        </p>
        {/* Social */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:"1.5rem" }}>
          {["G  Google","  Apple"].map(s => (
            <button key={s} style={{ border:`1px solid ${C.goldLight}`, background:"transparent",
              borderRadius:12, padding:"11px", fontFamily:fonts.body, fontSize:12, cursor:"pointer",
              color:C.muted, transition:"all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.goldLight; e.currentTarget.style.color = C.muted; }}
            >{s}</button>
          ))}
        </div>
        {/* Divider */}
        <div style={{ display:"flex", alignItems:"center", gap:"1rem", marginBottom:"1.5rem" }}>
          <div style={{ flex:1, height:1, background:C.goldLight }}/>
          <span style={{ fontFamily:fonts.body, fontSize:11, color:C.mutedLight }}>or continue with email</span>
          <div style={{ flex:1, height:1, background:C.goldLight }}/>
        </div>
        {/* Fields */}
        {!isLogin && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
            {["First Name","Last Name"].map(l => (
              <div key={l}>
                <label style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
                  textTransform:"uppercase", color:C.muted, display:"block", marginBottom:6 }}>{l}</label>
                <input type="text" placeholder={l==="First Name"?"Priya":"Sharma"} style={{
                  width:"100%", border:`1px solid ${C.goldLight}`, borderRadius:10,
                  padding:"11px 14px", fontFamily:fonts.body, fontSize:13,
                  color:C.dark, outline:"none", background:C.ivory,
                }}/>
              </div>
            ))}
          </div>
        )}
        {[["Email","email","you@example.com"],["Password","password","••••••••"]].map(([l,t,ph]) => (
          <div key={l} style={{ marginBottom:16 }}>
            <label style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
              textTransform:"uppercase", color:C.muted, display:"block", marginBottom:6 }}>{l}</label>
            <input type={t} placeholder={ph} style={{
              width:"100%", border:`1px solid ${C.goldLight}`, borderRadius:10,
              padding:"11px 14px", fontFamily:fonts.body, fontSize:13,
              color:C.dark, outline:"none", background:C.ivory,
            }}/>
          </div>
        ))}
        {isLogin && (
          <div style={{ textAlign:"right", marginBottom:"1.5rem" }}>
            <button style={{ background:"none", border:"none", fontFamily:fonts.body,
              fontSize:12, color:C.gold, cursor:"pointer" }}>Forgot password?</button>
          </div>
        )}
        <Btn onClick={() => toast(isLogin ? "Welcome back to Oravi!" : "Welcome to the Oravi family!")}
          style={{ width:"100%", marginBottom:"1.25rem" }}>
          {isLogin ? "Sign In" : "Create Account"}
        </Btn>
        <p style={{ textAlign:"center", fontFamily:fonts.body, fontSize:13, color:C.mutedLight }}>
          {isLogin ? "New to Oravi? " : "Already have an account? "}
          <button onClick={() => setPage(isLogin?"signup":"login")} style={{
            background:"none", border:"none", color:C.gold, cursor:"pointer",
            fontFamily:fonts.body, fontSize:13,
          }}>{isLogin ? "Create account" : "Sign in"}</button>
        </p>
      </div>
    </div>
  );
};

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
const CheckoutPage = ({ cart, toast, setPage }) => {
  const [payMethod, setPayMethod] = useState("card");
  const subtotal = cart.reduce((s,c) => s + PRODUCTS.find(p=>p.id===c.id).price * c.qty, 0);
  const gst = Math.round(subtotal * 0.03);
  const total = subtotal + gst;

  const Field = ({ label, placeholder, half }) => (
    <div style={{ flex: half ? "0 0 calc(50% - 6px)" : "1 1 100%" }}>
      <label style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
        textTransform:"uppercase", color:C.muted, display:"block", marginBottom:6 }}>{label}</label>
      <input type="text" placeholder={placeholder} style={{
        width:"100%", border:`1px solid ${C.goldLight}`, borderRadius:10,
        padding:"11px 14px", fontFamily:fonts.body, fontSize:13,
        color:C.dark, outline:"none", background:C.ivory,
      }}/>
    </div>
  );

  return (
    <div style={{ minHeight:"90vh" }}>
      <div style={{ padding:"3rem 2rem 1rem", maxWidth:1200, margin:"0 auto" }}>
        <SectionHeader label="Almost There" title="Secure Checkout" center={false}/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:"3rem",
        padding:"0 2rem 5rem", maxWidth:1200, margin:"0 auto" }}>
        <div>
          {/* Shipping */}
          <div style={{ marginBottom:"2.5rem" }}>
            <h3 style={{ fontFamily:fonts.body, fontSize:11, letterSpacing:"2.5px",
              textTransform:"uppercase", color:C.dark, marginBottom:"1.5rem" }}>Shipping Details</h3>
            <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
              <Field label="First Name" placeholder="Priya" half/>
              <Field label="Last Name" placeholder="Sharma" half/>
              <Field label="Email Address" placeholder="you@example.com"/>
              <Field label="Phone Number" placeholder="+91 98765 43210"/>
              <Field label="Address Line 1" placeholder="House / Flat no., Street"/>
              <Field label="City" placeholder="Mumbai" half/>
              <Field label="PIN Code" placeholder="400001" half/>
              <Field label="State" placeholder="Maharashtra"/>
            </div>
          </div>
          {/* Payment */}
          <div style={{ marginBottom:"2.5rem" }}>
            <h3 style={{ fontFamily:fonts.body, fontSize:11, letterSpacing:"2.5px",
              textTransform:"uppercase", color:C.dark, marginBottom:"1.5rem" }}>Payment Method</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:"1.5rem" }}>
              {[["card","Credit / Debit Card","◈"],["upi","UPI / Net Banking","◇"],["cod","Pay on Delivery","◎"]].map(([v,l,ic]) => (
                <div key={v} onClick={() => setPayMethod(v)} style={{
                  border:`1.5px solid ${payMethod===v ? C.gold : C.goldLight}`,
                  background: payMethod===v ? `${C.gold}08` : "transparent",
                  borderRadius:14, padding:"1rem 1.25rem",
                  display:"flex", alignItems:"center", gap:"1rem", cursor:"pointer", transition:"all 0.2s",
                }}>
                  <input type="radio" readOnly checked={payMethod===v}
                    style={{ accentColor:C.gold }}/>
                  <span style={{ fontFamily:fonts.body, fontSize:13, color:C.dark, flex:1 }}>{l}</span>
                  <span style={{ fontFamily:fonts.display, fontSize:18, color:C.gold }}>{ic}</span>
                </div>
              ))}
            </div>
            {payMethod === "card" && (
              <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
                <Field label="Card Number" placeholder="4242 4242 4242 4242"/>
                <Field label="Expiry" placeholder="MM / YY" half/>
                <Field label="CVV" placeholder="•••" half/>
              </div>
            )}
          </div>
          <Btn style={{ width:"100%", padding:"18px" }}
            onClick={() => { toast("Order placed! Thank you for choosing Oravi."); setPage("home"); }}>
            Place Order ✦
          </Btn>
        </div>

        {/* Summary */}
        <div style={{ background:C.champagne, borderRadius:24, padding:"2rem",
          height:"fit-content", border:`1px solid ${C.goldLight}40` }}>
          <h3 style={{ fontFamily:fonts.body, fontSize:12, letterSpacing:"2px",
            textTransform:"uppercase", color:C.dark, marginBottom:"1.5rem" }}>Order Summary</h3>
          {cart.map(c => {
            const p = PRODUCTS.find(pr => pr.id===c.id);
            return (
              <div key={c.id} style={{ display:"flex", justifyContent:"space-between",
                fontFamily:fonts.body, fontSize:13, color:C.muted,
                marginBottom:10, paddingBottom:10,
                borderBottom:`1px solid ${C.goldLight}30` }}>
                <span>{p.name} ×{c.qty}</span>
                <span style={{ color:C.dark }}>{fmt(p.price*c.qty)}</span>
              </div>
            );
          })}
          {[["Subtotal",fmt(subtotal)],["Shipping","Free"],["GST (3%)",fmt(gst)]].map(([l,v]) => (
            <div key={l} style={{ display:"flex", justifyContent:"space-between",
              fontFamily:fonts.body, fontSize:13, color:C.muted, marginBottom:"0.75rem" }}>
              <span>{l}</span><span style={{ color:v==="Free"?"#7a9a7a":undefined }}>{v}</span>
            </div>
          ))}
          <div style={{ borderTop:`1px solid ${C.goldLight}`, paddingTop:"1rem", marginTop:4,
            display:"flex", justifyContent:"space-between",
            fontFamily:fonts.display, fontSize:22, color:C.dark }}>
            <span>Total</span><span style={{ color:C.gold }}>{fmt(total)}</span>
          </div>
          <div style={{ marginTop:"1.5rem", padding:"1rem", background:C.mint,
            borderRadius:12, textAlign:"center",
            fontFamily:fonts.body, fontSize:11, color:C.muted }}>
            ◈ Secured by 256-bit SSL encryption
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
const ContactPage = ({ toast }) => (
  <div>
    <div style={{ background:`linear-gradient(135deg,${C.lavender},${C.blush})`,
      padding:"4rem 2rem", textAlign:"center" }}>
      <SectionHeader label="Get in Touch" title="We'd Love to Hear from You"/>
    </div>
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"5rem",
      padding:"4rem 2rem 5rem", maxWidth:1060, margin:"0 auto" }}>
      <div>
        <h2 style={{ fontFamily:fonts.display, fontSize:"1.8rem", fontWeight:300,
          color:C.dark, marginBottom:"1rem" }}>Visit Our Atelier</h2>
        <p style={{ fontFamily:fonts.body, fontSize:14, color:C.muted, lineHeight:1.9,
          marginBottom:"2rem" }}>
          Our showroom is open Tuesday through Sunday. For custom commissions or private viewings, appointments are warmly welcome.
        </p>
        {[
          { icon:"◈", title:"Mumbai Atelier", detail:"Level 3, Linking Road, Bandra West, Mumbai 400050" },
          { icon:"◇", title:"Email Us", detail:"hello@oravi.in" },
          { icon:"◎", title:"Call Us", detail:"+91 98765 43210 (Tue–Sun, 11am–8pm)" },
        ].map(c => (
          <div key={c.title} style={{ display:"flex", gap:"1rem", marginBottom:"1.5rem", alignItems:"flex-start" }}>
            <div style={{ width:40, height:40, background:C.blush, borderRadius:"50%",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontFamily:fonts.display, fontSize:18, color:C.gold, flexShrink:0 }}>{c.icon}</div>
            <div>
              <div style={{ fontFamily:fonts.body, fontSize:11, letterSpacing:"1.5px",
                textTransform:"uppercase", color:C.dark, marginBottom:4 }}>{c.title}</div>
              <div style={{ fontFamily:fonts.body, fontSize:13, color:C.muted, lineHeight:1.6 }}>{c.detail}</div>
            </div>
          </div>
        ))}
        <div style={{ display:"flex", gap:10, marginTop:"2rem" }}>
          {["◈","◇","◎","★"].map(s => (
            <div key={s} style={{ width:40, height:40, background:C.champagne, borderRadius:"50%",
              border:`1px solid ${C.goldLight}`, display:"flex", alignItems:"center",
              justifyContent:"center", cursor:"pointer", fontFamily:fonts.display,
              fontSize:14, color:C.gold, transition:"all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = C.gold; e.currentTarget.style.color = C.white; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.champagne; e.currentTarget.style.color = C.gold; }}
            >{s}</div>
          ))}
        </div>
      </div>
      <div>
        {[["Your Name","text","Priya Sharma"],["Email Address","email","you@example.com"],["Subject","text","Custom ring enquiry"]].map(([l,t,ph]) => (
          <div key={l} style={{ marginBottom:16 }}>
            <label style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
              textTransform:"uppercase", color:C.muted, display:"block", marginBottom:6 }}>{l}</label>
            <input type={t} placeholder={ph} style={{
              width:"100%", border:`1px solid ${C.goldLight}`, borderRadius:10,
              padding:"11px 14px", fontFamily:fonts.body, fontSize:13,
              color:C.dark, outline:"none", background:C.ivory,
            }}/>
          </div>
        ))}
        <div style={{ marginBottom:20 }}>
          <label style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"2px",
            textTransform:"uppercase", color:C.muted, display:"block", marginBottom:6 }}>Message</label>
          <textarea placeholder="Tell us how we can help..." rows={5} style={{
            width:"100%", border:`1px solid ${C.goldLight}`, borderRadius:10,
            padding:"11px 14px", fontFamily:fonts.body, fontSize:13,
            color:C.dark, outline:"none", background:C.ivory, resize:"vertical",
          }}/>
        </div>
        <Btn onClick={() => toast("Message sent! We'll reply within 24 hours.")} style={{ width:"100%" }}>
          Send Message
        </Btn>
      </div>
    </div>
    <div style={{ background:C.champagne, padding:"2rem", textAlign:"center" }}>
      <p style={{ fontFamily:fonts.body, fontSize:11, color:C.mutedLight, letterSpacing:"2px",
        textTransform:"uppercase" }}>Also available in Delhi · Pune · Bangalore</p>
    </div>
  </div>
);

// ─── FOOTER ───────────────────────────────────────────────────────────────────
const Footer = ({ setPage }) => (
  <footer style={{ background:C.dark, padding:"4rem 2rem 2rem" }}>
    <div style={{ maxWidth:1280, margin:"0 auto" }}>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:"3rem", marginBottom:"3rem" }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:"1rem" }}>
            <LogoMark/>
            <div>
              <div style={{ fontFamily:fonts.display, fontSize:22, color:C.white, letterSpacing:3 }}>Oravi</div>
              <div style={{ fontFamily:fonts.body, fontSize:8, letterSpacing:5, color:C.gold,
                textTransform:"uppercase" }}>Fine Jewellery</div>
            </div>
          </div>
          <p style={{ fontFamily:fonts.body, fontSize:13, color:"rgba(255,255,255,0.4)", lineHeight:1.8 }}>
            Where love meets craft. Handcrafted heirloom jewellery from the heart of Mumbai since 2015.
          </p>
        </div>
        {[
          { title:"Collections", links:["Rings","Necklaces","Earrings","Bracelets","Bridal Sets"] },
          { title:"Company", links:["About Us","Contact","Careers","Press"] },
          { title:"Help", links:["Sizing Guide","Care Tips","Returns","Track Order"] },
        ].map(col => (
          <div key={col.title}>
            <h4 style={{ fontFamily:fonts.body, fontSize:10, letterSpacing:"3px",
              textTransform:"uppercase", color:C.gold, marginBottom:"1.25rem" }}>{col.title}</h4>
            {col.links.map(l => (
              <button key={l} onClick={() => setPage("collections")} style={{
                display:"block", background:"none", border:"none", cursor:"pointer",
                fontFamily:fonts.body, fontSize:13, color:"rgba(255,255,255,0.45)",
                marginBottom:"0.6rem", textAlign:"left", transition:"color 0.2s", padding:0,
              }}
              onMouseEnter={e => e.currentTarget.style.color = C.gold}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.45)"}
              >{l}</button>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:"1.5rem",
        display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <span style={{ fontFamily:fonts.body, fontSize:12, color:"rgba(255,255,255,0.3)" }}>
          © 2025 Oravi Fine Jewellery. All rights reserved.
        </span>
        <span style={{ fontFamily:fonts.body, fontSize:12, color:C.gold }}>
          ◈ Made with love in Mumbai
        </span>
      </div>
    </div>
  </footer>
);

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [viewProduct, setViewProduct] = useState(null);
  const [cart, setCart] = useState([{ id:1, qty:1 }, { id:3, qty:1 }]);
  const [wishlist, setWishlist] = useState([]);
  const [toastMsg, setToastMsg] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef(null);

  const toast = msg => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2600);
  };

  const onCart = product => {
    setCart(c => {
      const ex = c.find(i => i.id === product.id);
      if (ex) return c.map(i => i.id===product.id ? {...i, qty:i.qty+1} : i);
      return [...c, { id:product.id, qty:1 }];
    });
    toast(`${product.name} added to cart`);
  };

  const onWish = product => {
    setWishlist(w => {
      if (w.includes(product.id)) {
        toast("Removed from wishlist");
        return w.filter(id => id !== product.id);
      }
      toast(`${product.name} saved to wishlist`);
      return [...w, product.id];
    });
  };

  const cartCount = cart.reduce((s,c) => s+c.qty, 0);

  useEffect(() => { window.scrollTo(0,0); }, [page]);

  const noFooter = ["login","signup"].includes(page);

  return (
    <>
      <GlobalStyle/>
      <Nav page={page} setPage={setPage} cartCount={cartCount} wishCount={wishlist.length}/>
      {page === "home" && (
        <HomePage setPage={setPage} setViewProduct={setViewProduct}
          onCart={onCart} onWish={onWish} wishlist={wishlist} toast={toast}/>
      )}
      {page === "collections" && (
        <CollectionsPage setPage={setPage} setViewProduct={setViewProduct}
          onCart={onCart} onWish={onWish} wishlist={wishlist}/>
      )}
      {page === "product" && (
        <ProductPage product={viewProduct} setPage={setPage}
          onCart={onCart} onWish={onWish} wishlisted={wishlist.includes(viewProduct?.id)}
          setViewProduct={setViewProduct}/>
      )}
      {page === "about" && <AboutPage/>}
      {page === "cart" && <CartPage cart={cart} setCart={setCart} setPage={setPage}/>}
      {page === "wishlist" && (
        <WishlistPage wishlist={wishlist} setPage={setPage}
          setViewProduct={setViewProduct} onCart={onCart} onWish={onWish}/>
      )}
      {page === "login" && <AuthPage mode="login" setPage={setPage} toast={toast}/>}
      {page === "signup" && <AuthPage mode="signup" setPage={setPage} toast={toast}/>}
      {page === "checkout" && <CheckoutPage cart={cart} toast={toast} setPage={setPage}/>}
      {page === "contact" && <ContactPage toast={toast}/>}
      {!noFooter && <Footer setPage={setPage}/>}
      <Toast msg={toastMsg} visible={toastVisible}/>
    </>
  );
}
