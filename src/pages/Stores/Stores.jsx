import './Stores.css'

export function Stores () {
  return (
    <>
      <section className="stores">
      <h2 className="section-title">Featured stores</h2>
        <div className="store-grid" id="home-stores">
          <a className="store-card" href="#/store/store-5df4f4742e">
            <div className="store-logo"><span>M</span></div>
            <div className="store-about">
              <p className="store-name">My Store</p>
              <p className="store-loc">/store-5df4f4742e</p>
            </div>
          </a>
        
          <a className="store-card" href="#/store/store-a8c39abaea">
            <div className="store-logo"><span>M</span></div>
            <div className="store-about">
              <p className="store-name">My Store</p>
              <p className="store-loc">/store-a8c39abaea</p>
            </div>
          </a>
        
          <a className="store-card" href="#/store/store-307fa98506">
            <div className="store-logo"><span>M</span></div>
            <div className="store-about">
              <p className="store-name">Oshoriame's Collection</p>
              <p className="store-loc">Lagos</p>
            </div>
          </a>
        
          <a className="store-card" href="#/store/store-88a8f62f72">
            <div className="store-logo"><span>M</span></div>
            <div className="store-about">
              <p className="store-name">My Store</p>
              <p className="store-loc">/store-88a8f62f72</p>
            </div>
          </a>
        
          <a className="store-card" href="#/store/store-b8505c7f27">
            <div className="store-logo"><span>M</span></div>
            <div className="store-about">
              <p className="store-name">My Store</p>
              <p className="store-loc">/store-b8505c7f27</p>
            </div>
          </a>
        
          <a className="store-card" href="#/store/store-6bbce5e95d">
            <div className="store-logo"><span>M</span></div>
            <div className="store-about">
              <p className="store-name">My Store</p>
              <p className="store-loc">/store-6bbce5e95d</p>
            </div>
          </a>
        </div>
      </section>
    </>
  )
}