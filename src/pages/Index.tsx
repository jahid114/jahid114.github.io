import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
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
        <title>MD Zanea Alam Jahid | Software Engineer</title>
        <meta
          name="description"
          content="Software Engineer specializing in Java Spring Boot, React, and System Design. Building scalable enterprise solutions with expertise in DevOps and cloud-native architectures."
        />
        <meta
          name="keywords"
          content="Software Engineer, Java Developer, Spring Boot, React, System Design, DevOps, Full Stack Developer, Backend Engineer"
        />
        <meta name="author" content="MD Zanea Alam Jahid" />
        <meta property="og:title" content="MD Zanea Alam Jahid | Software Engineer" />
        <meta
          property="og:description"
          content="Software Engineer specializing in Java Spring Boot, React, and System Design. Building scalable enterprise solutions."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://jahid.dev" />
      </Helmet>

      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;
