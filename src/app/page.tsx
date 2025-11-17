import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { Services } from "@/components/Services/Services";
import { About } from "@/components/About/About";
import { Locations } from "@/components/Locations/Locations";
import { Footer } from "@/components/Footer/Footer";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page} id="top">
      <Header />
      <main className={styles.main}>
        <Hero />
        <Services />
        <About />
        <Locations />
      </main>
      <Footer />
    </div>
  );
}
