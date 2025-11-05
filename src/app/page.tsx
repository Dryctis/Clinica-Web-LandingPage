import AboutMe from './Components/sections/AboutMe';
import Hero from './Components/sections/Hero';
import Treatments from './Components/sections/Treatments';
import SecondChild from './Components/sections/SecondChild';
import Accessibility from './Components/sections/Accessibility';
import Media from './Components/sections/Media';
import Results from './Components/sections/Results';
import FinalCTA from './Components/sections/FinalCTA';
import Footer from './Components/sections/Footer';
import Navbar from './Components/ui/NavBar';
import SocialButtons from './Components/ui/SocialButtons';

export default function Home() {
  return (
    <main className="min-h-screen bg-white"> 
      <Navbar />
      <Hero />
      <AboutMe />
      <Treatments /> 
      <SecondChild />
      <Accessibility/>
      <Results />
      <Media />
      <FinalCTA />
      <Footer />
      <SocialButtons />
    </main>
  );
}