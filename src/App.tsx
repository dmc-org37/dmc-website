import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { MedicalSupport } from './components/sections/MedicalSupport'
import { PracticeJourney } from './components/sections/PracticeJourney'
import { Recruitment } from './components/sections/Recruitment'
import { Industries } from './components/sections/Industries'
import { RecruitmentProcess } from './components/sections/RecruitmentProcess'
import { WhyChoose } from './components/sections/WhyChoose'
import { Leadership } from './components/sections/Leadership'
import { CTA } from './components/sections/CTA'
import { Contact } from './components/sections/Contact'

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:h-auto focus:w-auto focus:items-center focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-900 focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <MedicalSupport />
        <PracticeJourney />
        <Recruitment />
        <Industries />
        <RecruitmentProcess />
        <WhyChoose />
        <Leadership />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
