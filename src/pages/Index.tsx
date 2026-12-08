import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CaseStudies from "@/components/CaseStudies";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>MD Zanea Alam Jahid | Senior Software Engineer</title>
        <meta
          name="description"
          content="Senior Software Engineer and solution architect specializing in Java Spring Boot, React and Next.js. I design and lead the delivery of investment, ERP and e-commerce platforms."
        />
        <meta
          name="keywords"
          content="Senior Software Engineer, Solution Architect, Java, Spring Boot, React, Next.js, React Native, PostgreSQL, Docker, Technical Lead, Backend Engineer"
        />
        <meta name="author" content="MD Zanea Alam Jahid" />
        <meta property="og:title" content="MD Zanea Alam Jahid | Senior Software Engineer" />
        <meta
          property="og:description"
          content="Senior Software Engineer and solution architect specializing in Java Spring Boot, React and Next.js. I design and lead the delivery of investment, ERP and e-commerce platforms."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://jahid.dev" />
      </Helmet>

      <div className="lg:grid lg:grid-cols-[17rem_1fr] min-h-screen">
        <Navbar />
        <main className="min-w-0">
          <div className="max-w-3xl px-6 lg:px-14">
            <Hero />
            <CaseStudies />
            <Experience />
            <Skills />
            <Projects />
            <Certifications />
            <About />
            <Contact />
            <Footer />
          </div>
        </main>
      </div>

    </>
  );
};

export default Index;
