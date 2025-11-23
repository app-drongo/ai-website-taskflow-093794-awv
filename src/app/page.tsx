import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Signup from '@/components/sections/home/Signup'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="signup">
        <Signup />
      </section>
    </>
  )
}