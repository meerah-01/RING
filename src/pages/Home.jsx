import { Hero } from '../pages/Hero/Hero'
import { Categories } from '../pages/Categories/Categories'
import { Stores } from '../pages/Stores/Stores'
import { Arrivals } from '../pages/Arrivals/Arrivals'
import { Explore } from '../pages/Explore/Explore'

export function Home () {
  return(
    <>
      <Hero/>
      <Categories/>
      <Stores/>
      <Arrivals/>
      <Explore/>
    </>
  )
}