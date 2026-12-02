import './Categories.css'

export function Categories () {
  return (
    <>
    <section className="category">
    <h2 className="section-title">Categories</h2>
    <div className="chip-bar">
        <button className="chip" data-go="#/explore?category=Fashion">Fashion</button>
      
        <button className="chip" data-go="#/explore?category=Food%20%26%20Groceries">Food &amp; Groceries</button>
      
        <button className="chip" data-go="#/explore?category=Beauty%20%26%20Personal%20Care">Beauty &amp; Personal Care</button>
      
        <button className="chip" data-go="#/explore?category=Phones%20%26%20Accessories">Phones &amp; Accessories</button>
      
        <button className="chip" data-go="#/explore?category=Home%20%26%20Living">Home &amp; Living</button>
      
        <button className="chip" data-go="#/explore?category=Services">Services</button>
      
    </div>
  </section>
    </>
  )
}