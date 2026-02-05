import Hero from "./components/Hero";
import FulfillingLife from "./components/About";
import Specialities from "./components/Specialities";
import WorkWithMe from "./components/WorkWithMe";
import AboutLilac from "./components/AboutLilac";
import FAQSection from "./components/FAQSection";
import Certifications from "./components/Certifications";
import GetStarted from "./components/GetStarted";
import Footer from "./components/Footer";
import FooterLegal from "./components/FooterLegal";
import Navbar from "./components/Navbar";

import OurOffice from "./components/OurOffice";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FulfillingLife />
      <Specialities />
      <WorkWithMe />
      <AboutLilac />
      <FAQSection />
      <Certifications />
      <OurOffice />
      <GetStarted />
      <Footer />
      <FooterLegal />
    </>
  );
}
