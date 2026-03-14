
'use client'
import { useState } from 'react'

const menuData = {
  Starters: [
    { name:'Paneer Tikka', price:'₹240', img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300', desc:'Grilled cottage cheese with spices', rating:'4.8' },
    { name:'Chicken 65', price:'₹280', img:'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=300', desc:'Crispy spicy fried chicken', rating:'4.9' },
    { name:'Veg Samosa', price:'₹120', img:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300', desc:'Crispy pastry with potato filling', rating:'4.7' },
  ],
  'Main Course': [
    { name:'Butter Chicken', price:'₹320', img:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300', desc:'Creamy tomato curry', rating:'4.9' },
    { name:'Biryani', price:'₹280', img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', desc:'Aromatic basmati rice', rating:'4.8' },
    { name:'Dal Makhani', price:'₹200', img:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300', desc:'Slow cooked black lentils', rating:'4.7' },
  ],
  Desserts: [
    { name:'Gulab Jamun', price:'₹120', img:'https://images.unsplash.com/photo-1666365904835-9a0d7e5d1e76?w=300', desc:'Sweet milk solid balls', rating:'4.9' },
    { name:'Kulfi', price:'₹100', img:'https://images.unsplash.com/photo-1557142046-c704a3adf364?w=300', desc:'Traditional Indian ice cream', rating:'4.8' },
    { name:'Rasgulla', price:'₹110', img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300', desc:'Soft spongy sweet balls', rating:'4.7' },
  ],
  Drinks: [
    { name:'Mango Lassi', price:'₹80', img:'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=300', desc:'Fresh mango yogurt drink', rating:'4.9' },
    { name:'Masala Chai', price:'₹60', img:'https://images.unsplash.com/photo-1566454419290-57a0589c9e0a?w=300', desc:'Spiced Indian tea', rating:'4.8' },
    { name:'Fresh Juice', price:'₹90', img:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300', desc:'Seasonal fresh fruit juice', rating:'4.7' },
  ],
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Starters')
  const [cart, setCart] = useState<string[]>([])
  const [hoveredItem, setHoveredItem] = useState<string|null>(null)
  const [showMenu, setShowMenu] = useState(false)

  const addToCart = (name: string) => {
    setCart(prev => [...prev, name])
  }

  return (
    <div style={{fontFamily:'Georgia, serif', background:'#0d0d0d', color:'#fff', minHeight:'100vh', overflowX:'hidden'}}>

      {/* Floating particles */}
      <div style={{position:'fixed', inset:0, pointerEvents:'none', zIndex:0}}>
        {[...Array(6)].map((_,i)=>(
          <div key={i} style={{
            position:'absolute',
            width: 300 + i*100,
            height: 300 + i*100,
            borderRadius:'50%',
            background: i%2===0 ? 'rgba(212,168,83,0.03)' : 'rgba(255,100,50,0.03)',
            top: `${10+i*15}%`,
            left: `${-10+i*20}%`,
            animation: `float${i} ${8+i}s ease-in-out infinite`,
          }}/>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity:0; transform: translateY(30px); }
          to { opacity:1; transform: translateY(0); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .card3d {
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
          transform-style: preserve-3d;
        }
        .card3d:hover {
          transform: translateY(-12px) rotateX(5deg) scale(1.03);
          box-shadow: 0 30px 60px rgba(0,0,0,0.5), 0 0 30px rgba(212,168,83,0.2);
        }
        .btn3d {
          transition: all 0.2s ease;
        }
        .btn3d:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(212,168,83,0.3);
        }
        .btn3d:active {
          transform: translateY(0px);
        }
        .menuTab {
          transition: all 0.3s ease;
        }
        .menuTab:hover {
          transform: translateY(-2px);
        }
      `}</style>

      {/* Navbar */}
      <nav style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1.2rem 3rem', position:'fixed', width:'100%', top:0, zIndex:100, background:'rgba(13,13,13,0.85)', backdropFilter:'blur(20px)', boxSizing:'border-box', borderBottom:'1px solid rgba(212,168,83,0.1)'}}>
        <div style={{fontSize:22, fontWeight:'bold', color:'#d4a853', letterSpacing:2}}>🍽️ Spice Garden</div>
        <div style={{display:'flex', gap:32}}>
          {['Home','About','Gallery','Contact'].map(item=>(
            <a key={item} href="#" style={{color:'rgba(255,255,255,0.7)', textDecoration:'none', fontSize:14}}>{item}</a>
          ))}
          <button onClick={()=>setShowMenu(!showMenu)}
            className="menuTab"
            style={{color:'#d4a853', background:'rgba(212,168,83,0.1)', border:'1px solid rgba(212,168,83,0.3)', padding:'6px 20px', borderRadius:20, cursor:'pointer', fontSize:14, fontWeight:600}}>
            📋 Menu
          </button>
        </div>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <div style={{position:'relative'}}>
            <span style={{fontSize:20}}>🛒</span>
            {cart.length > 0 && (
              <span style={{position:'absolute', top:-8, right:-8, background:'#d4a853', color:'#000', borderRadius:'50%', width:18, height:18, fontSize:11, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700}}>{cart.length}</span>
            )}
          </div>
          <button className="btn3d" style={{background:'#d4a853', border:'none', color:'#000', padding:'10px 24px', borderRadius:25, fontWeight:700, cursor:'pointer', fontSize:13}}>
            Book Table
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{height:'100vh', background:'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%), url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2400&q=100) center/cover', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', textAlign:'center', position:'relative', zIndex:1}}>
        <div style={{animation:'fadeInUp 1s ease both'}}>
          <p style={{color:'#d4a853', fontSize:14, letterSpacing:6, marginBottom:16}}>AUTHENTIC INDIAN CUISINE</p>
          <h1 style={{fontSize:76, fontWeight:'bold', marginBottom:16, lineHeight:1.1, textShadow:'0 4px 20px rgba(0,0,0,0.5)'}}>Taste the<br/>Tradition</h1>
          <p style={{fontSize:18, opacity:0.8, marginBottom:48, maxWidth:500}}>Experience the rich flavors of authentic Indian cooking, crafted with love since 1995.</p>
          <div style={{display:'flex', gap:16, justifyContent:'center'}}>
            <button className="btn3d" onClick={()=>setShowMenu(true)}
              style={{background:'#d4a853', border:'none', color:'#000', padding:'16px 44px', borderRadius:30, fontSize:16, fontWeight:700, cursor:'pointer'}}>
              View Menu 🍛
            </button>
            <button className="btn3d"
              style={{background:'transparent', border:'2px solid rgba(255,255,255,0.6)', color:'#fff', padding:'16px 44px', borderRadius:30, fontSize:16, cursor:'pointer'}}>
              Our Story
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{position:'absolute', bottom:40, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:8, opacity:0.5}}>
          <span style={{fontSize:13, letterSpacing:2}}>SCROLL</span>
          <div style={{width:1, height:40, background:'#fff'}}/>
        </div>
      </div>

      {/* Menu Modal */}
      {showMenu && (
        <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,0.9)', zIndex:200, overflowY:'auto', backdropFilter:'blur(10px)'}}>
          <div style={{maxWidth:1100, margin:'0 auto', padding:'2rem'}}>
            
            {/* Header */}
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:40}}>
              <div>
                <p style={{color:'#d4a853', letterSpacing:4, fontSize:13, marginBottom:8}}>OUR MENU</p>
                <h2 style={{fontSize:48, fontWeight:'bold', margin:0}}>What Would You<br/>Like Today?</h2>
              </div>
              <button onClick={()=>setShowMenu(false)}
                style={{background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)', color:'#fff', width:48, height:48, borderRadius:'50%', fontSize:20, cursor:'pointer'}}>
                ✕
              </button>
            </div>

            {/* Category Tabs */}
            <div style={{display:'flex', gap:12, marginBottom:40, flexWrap:'wrap'}}>
              {Object.keys(menuData).map(cat=>(
                <button key={cat} onClick={()=>setActiveCategory(cat)}
                  className="menuTab"
                  style={{
                    background: activeCategory===cat ? '#d4a853' : 'rgba(255,255,255,0.06)',
                    border: activeCategory===cat ? 'none' : '1px solid rgba(255,255,255,0.1)',
                    color: activeCategory===cat ? '#000' : '#fff',
                    padding:'12px 28px', borderRadius:30, fontSize:14,
                    fontWeight: activeCategory===cat ? 700 : 400, cursor:'pointer',
                  }}>
                  {cat==='Starters'?'🥗':cat==='Main Course'?'🍛':cat==='Desserts'?'🍮':'🥤'} {cat}
                </button>
              ))}
            </div>

            {/* Menu Items Grid */}
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24}}>
              {menuData[activeCategory as keyof typeof menuData].map((item)=>(
                <div key={item.name}
                  className="card3d"
                  onMouseEnter={()=>setHoveredItem(item.name)}
                  onMouseLeave={()=>setHoveredItem(null)}
                  style={{background:'#1a1a1a', borderRadius:20, overflow:'hidden', border:'1px solid rgba(255,255,255,0.06)'}}>
                  <div style={{position:'relative', overflow:'hidden'}}>
                    <img src={item.img} alt={item.name}
                      style={{width:'100%', height:200, objectFit:'cover', transition:'transform 0.4s ease', transform: hoveredItem===item.name ? 'scale(1.1)' : 'scale(1)'}}/>
                    <div style={{position:'absolute', top:12, right:12, background:'rgba(0,0,0,0.7)', borderRadius:12, padding:'4px 10px', fontSize:12}}>
                      ⭐ {item.rating}
                    </div>
                    <div style={{position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.6), transparent)', opacity: hoveredItem===item.name ? 1 : 0, transition:'opacity 0.3s'}}/>
                  </div>
                  <div style={{padding:'1.2rem'}}>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
                      <h3 style={{fontSize:18, margin:0}}>{item.name}</h3>
                      <span style={{color:'#d4a853', fontWeight:700, fontSize:16}}>{item.price}</span>
                    </div>
                    <p style={{color:'rgba(255,255,255,0.5)', fontSize:13, margin:'0 0 16px'}}>{item.desc}</p>
                    <button className="btn3d"
                      onClick={()=>addToCart(item.name)}
                      style={{width:'100%', background: cart.includes(item.name) ? 'rgba(212,168,83,0.2)' : '#d4a853', border: cart.includes(item.name) ? '1px solid #d4a853' : 'none', color: cart.includes(item.name) ? '#d4a853' : '#000', padding:'10px', borderRadius:12, fontWeight:700, cursor:'pointer', fontSize:14}}>
                      {cart.includes(item.name) ? '✓ Added to Cart' : '+ Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart summary */}
            {cart.length > 0 && (
              <div style={{position:'sticky', bottom:24, marginTop:40, background:'#d4a853', borderRadius:16, padding:'1rem 2rem', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <span style={{color:'#000', fontWeight:700, fontSize:16}}>🛒 {cart.length} items in cart</span>
                <button style={{background:'#000', border:'none', color:'#d4a853', padding:'12px 32px', borderRadius:12, fontWeight:700, cursor:'pointer', fontSize:15}}>
                  Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick Menu Preview */}
      <div style={{padding:'6rem 3rem', background:'#111', position:'relative', zIndex:1}}>
        <p style={{color:'#d4a853', textAlign:'center', letterSpacing:6, fontSize:13, marginBottom:12}}>POPULAR TODAY</p>
        <h2 style={{textAlign:'center', fontSize:48, marginBottom:60}}>Chef's Specials</h2>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24, maxWidth:1000, margin:'0 auto'}}>
          {menuData['Main Course'].map(item=>(
            <div key={item.name} className="card3d"
              style={{background:'#1a1a1a', borderRadius:20, overflow:'hidden', cursor:'pointer'}}
              onClick={()=>setShowMenu(true)}>
              <img src={item.img} alt={item.name} style={{width:'100%', height:220, objectFit:'cover'}}/>
              <div style={{padding:'1rem'}}>
                <div style={{display:'flex', justifyContent:'space-between'}}>
                  <h3 style={{margin:0, fontSize:17}}>{item.name}</h3>
                  <span style={{color:'#d4a853', fontWeight:700}}>{item.price}</span>
                </div>
                <p style={{color:'rgba(255,255,255,0.5)', fontSize:13, margin:'8px 0 0'}}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center', marginTop:48}}>
          <button className="btn3d" onClick={()=>setShowMenu(true)}
            style={{background:'transparent', border:'2px solid #d4a853', color:'#d4a853', padding:'16px 48px', borderRadius:30, fontSize:16, cursor:'pointer', fontWeight:600}}>
            View Full Menu →
          </button>
        </div>
      </div>

      {/* Contact */}
      <div style={{padding:'6rem 3rem', background:'#0d0d0d', textAlign:'center', position:'relative', zIndex:1}}>
        <p style={{color:'#d4a853', letterSpacing:6, fontSize:13, marginBottom:12}}>VISIT US</p>
        <h2 style={{fontSize:48, marginBottom:48}}>Find Us Today</h2>
        <div style={{display:'flex', justifyContent:'center', gap:80}}>
          {[['📍','Address','123 MG Road, Chennai'],['📞','Phone','+91 98765 43210'],['🕐','Hours','11am - 11pm Daily']].map(([icon,title,info])=>(
            <div key={title as string}>
              <div style={{fontSize:40, marginBottom:12}}>{icon}</div>
              <h3 style={{color:'#d4a853', marginBottom:8, fontSize:16, letterSpacing:2}}>{title as string}</h3>
              <p style={{opacity:0.6}}>{info as string}</p>
            </div>
          ))}
        </div>
        <button className="btn3d" style={{marginTop:48, background:'#d4a853', border:'none', color:'#000', padding:'16px 48px', borderRadius:30, fontSize:16, fontWeight:700, cursor:'pointer'}}>
          Reserve a Table
        </button>
      </div>

      {/* Footer */}
      <div style={{padding:'2rem 3rem', background:'#050505', display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:'1px solid rgba(212,168,83,0.15)'}}>
        <div style={{color:'#d4a853', fontWeight:'bold', fontSize:18}}>🍽️ Spice Garden</div>
        <p style={{opacity:0.3, fontSize:13}}>© 2026 Spice Garden. All rights reserved.</p>
      </div>
    </div>
  )
}