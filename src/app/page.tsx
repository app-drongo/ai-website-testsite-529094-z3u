import Hero from '@/components/sections/home/Hero'
import Custom from '@/components/sections/home/Custom'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="custom">
        <Custom />
      </section>
    </>
  )
}