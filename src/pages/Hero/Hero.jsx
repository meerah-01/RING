import './Hero.css'

export function Hero () {
  return (
   <>
    <section className="hero">
      <h1 className="hero-title">Discover. Connect. Buy Local.</h1>
      <p className="hero-sub">Shop from local Nigerian vendors. Reach them directly on WhatsApp.</p>
      <form className="hero-search" data-form="hero-search">
      <input id="hero-q" type="search" placeholder="Search products or vendors…" aria-label="Search"/>
      <button type="submit" className="btn btn--primary">Search</button>
      </form>
    </section>
   </>
  )
}