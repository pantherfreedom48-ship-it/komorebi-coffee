import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Concept } from "@/components/Concept";
import { MenuSection } from "@/components/MenuSection";
import { Gallery } from "@/components/Gallery";
import { Access } from "@/components/Access";
import { Contact } from "@/components/Contact";
import { ReserveCta } from "@/components/ReserveCta";
import { Footer } from "@/components/Footer";
import { Chatbot } from "@/components/Chatbot";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Concept />
        <MenuSection />
        <Gallery />
        <Access />
        <Contact />
        <ReserveCta />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
