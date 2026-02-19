import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ServicesBento } from "@/components/services-bento";
import { Process } from "@/components/process";
import { ContactFooter } from "@/components/contact-footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesBento />
        <Process />
        <ContactFooter />
      </main>
    </>
  );
}
