import './Browse.css'

export function Browse () {
  return (
    <>
      <main className="page" id="view">
      <h1 className="section-title">Explore</h1>
      <div className="search-row">
        <input id="explore-q" type="search" placeholder="Search products or vendors…"  aria-label="Search" data-wired="1"/>
      </div>
    <div className="chip-bar" id="explore-chips" data-wired="1">
      
        <button className="chip " data-explore-cat="Fashion">Fashion</button>
      
        <button className="chip " data-explore-cat="Food &amp; Groceries">Food &amp; Groceries</button>
      
        <button className="chip " data-explore-cat="Beauty &amp; Personal Care">Beauty &amp; Personal Care</button>
      
        <button className="chip " data-explore-cat="Phones &amp; Accessories">Phones &amp; Accessories</button>
      
        <button className="chip " data-explore-cat="Home &amp; Living">Home &amp; Living</button>
      
        <button className="chip " data-explore-cat="Services">Services</button>
      
    </div>
    <div className="product-grid" id="explore-grid">
    <a className=" product-card" href="#/product/ab343853-ea5d-4aa9-9cb5-87646f6afb91"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/a8c39aba-ea4a-4726-be0a-f518f9818183/ab343853-ea5d-4aa9-9cb5-87646f6afb91/1793349789346-d9ln53.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Kamrah lattafa 50ml</p>
        <p className=" vendor">My Store</p>
        <p className=" card-price">₦8,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/76de4074-23b1-412d-8e23-96768a1a5e73"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/a8c39aba-ea4a-4726-be0a-f518f9818183/76de4074-23b1-412d-8e23-96768a1a5e73/1793349658539-c5ghom.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Masculine combo</p>
        <p className=" vendor">My Store</p>
        <p className=" card-price">₦20,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/6e0a15a2-292a-44e2-a391-7da69563081e"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/a8c39aba-ea4a-4726-be0a-f518f9818183/6e0a15a2-292a-44e2-a391-7da69563081e/1793349583099-4huy7t.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Gift set</p>
        <p className=" vendor">My Store</p>
        <p className=" card-price">₦12,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/ecf48525-23b7-4afa-a57f-68488109620f"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/a8c39aba-ea4a-4726-be0a-f518f9818183/ecf48525-23b7-4afa-a57f-68488109620f/1793349275693-hdj8mo.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Vanilla voyage 50ml</p>
        <p className=" vendor">My Store</p>
        <p className=" card-price">₦12,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/ab8fc8b2-aae5-48bf-b13a-90254cfc2251"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/a8c39aba-ea4a-4726-be0a-f518f9818183/ab8fc8b2-aae5-48bf-b13a-90254cfc2251/1793349112336-gyndcr.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Matelot pink</p>
        <p className=" vendor">My Store</p>
        <p className=" card-price">₦7,500</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/31fba209-3e04-4131-b32a-1643a448cf91"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/31fba209-3e04-4131-b32a-1643a448cf91/1793216381449-aecix5.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Three in one bottle</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦10,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/b90805da-493d-4cd3-b52d-40f2d84418a5"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/b90805da-493d-4cd3-b52d-40f2d84418a5/1793216340182-g7wfjo.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Double Deck bottle</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦4,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/7b198234-243b-4b2b-85d2-896c052bdbda"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/7b198234-243b-4b2b-85d2-896c052bdbda/1793216313487-vh74aq.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Manson Jar</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦3,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/18541487-a3a2-48e2-9c00-dd2c766913f9"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/18541487-a3a2-48e2-9c00-dd2c766913f9/1793216278549-p98u0i.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Temperature bottle</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦3,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/6a12dca5-8316-4e8f-b999-cf8237bdb279"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/6a12dca5-8316-4e8f-b999-cf8237bdb279/1793216232666-adrd1c.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Sport bottle</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦8,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/84d87eb1-adb8-4799-977c-8fd2fe00b337"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/84d87eb1-adb8-4799-977c-8fd2fe00b337/1793216197633-v5euuv.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Stanley cup</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦15,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/ceeb7b66-64ba-4758-898e-0effe39bff21"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/ceeb7b66-64ba-4758-898e-0effe39bff21/1793216131872-mxn6nk.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Wrist watch and bracelet</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦25,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/fbbf71a0-0ac7-41b6-8cde-48cb5964222b"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/fbbf71a0-0ac7-41b6-8cde-48cb5964222b/1793216069290-fdploj.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Wrist watch and bracelet</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦11,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/ee5e7bda-6b4c-4bc7-9852-b82893c9965e"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/ee5e7bda-6b4c-4bc7-9852-b82893c9965e/1793216021335-zhccrn.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Hand Chain and ring combo</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦5,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/5e12f9f8-f92e-4611-852d-73da3e4e9264"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/5e12f9f8-f92e-4611-852d-73da3e4e9264/1793215986074-wp3gpu.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Wrist watch and bracelet</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦10,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/92c6ed50-8af5-4a52-9cdc-de4d2bafcd33"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/92c6ed50-8af5-4a52-9cdc-de4d2bafcd33/1793215946771-kgna9d.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Jean Chain</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦8,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/68cc0a62-8940-437f-9dbc-c48d658c4793"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/68cc0a62-8940-437f-9dbc-c48d658c4793/1793215906707-kkema0.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Lady's wrist watch</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦5,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/d28b99fb-1802-4c86-bf40-bf7e6d2c6cb1"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/d28b99fb-1802-4c86-bf40-bf7e6d2c6cb1/1793215509458-5b5wzd.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Casual slippers</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦13,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/1c2017df-c990-4707-8f71-edf90690e552"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/1c2017df-c990-4707-8f71-edf90690e552/1793215443591-462m9y.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Outing slippers</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦15,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/40e5e578-2a5d-494b-9a36-15c9e7378e66"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/40e5e578-2a5d-494b-9a36-15c9e7378e66/1793215399815-oqfqxm.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Outing slippers</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦17,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/16b4f51f-fa01-4e96-9aca-cb1dab480cf1"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/16b4f51f-fa01-4e96-9aca-cb1dab480cf1/1793215330830-clfdk1.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Stone Crogs</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦10,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/f3805793-96da-4ba3-b7fb-f29033e5fdaf"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/f3805793-96da-4ba3-b7fb-f29033e5fdaf/1793215072023-i4btro.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Coach Bag</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦20,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/6b004d04-be2a-4f1b-885d-77b41f5ce14e"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/6b004d04-be2a-4f1b-885d-77b41f5ce14e/1793215009176-iyxbrz.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Coach Bag</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦17,000</p>
      </div>
    </a>
  
    <a className=" product-card" href="#/product/2bca45f7-0519-4a8e-92b0-fc3b234f51bb"  >
      <div className=" product-card__img">
        <img src="https://wlynuvbzetuhclqbtdiy.supabase.co/storage/v1/object/public/product-images/307fa985-06be-4696-8266-b5139a640308/2bca45f7-0519-4a8e-92b0-fc3b234f51bb/1793214958420-x5fyat.webp" alt="" loading="lazy"/>
      </div>
      <div className="  card-info">
        <p className="  card-title">Hermes bag</p>
        <p className=" vendor">Oshoriame's Collection</p>
        <p className=" card-price">₦20,000</p>
      </div>
    </a>
  </div>
    <div className="center">
      <button className="btn btn--ghost" id="explore-more" data-wired="1">Load more</button>
    </div>
  </main>
    </>
  )
}