import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/app/components/Navbar';
import { Hero } from '@/app/components/Hero';
import { Gallery } from '@/app/components/Gallery';
import { About } from '@/app/components/About';
import { Pricing } from '@/app/components/Pricing';
import { FAQ } from '@/app/components/FAQ';
import { Contact } from '@/app/components/Contact';
import { Footer } from '@/app/components/Footer';
import { Toaster } from 'sonner';
import { useSEO } from '@/app/hooks/useSEO';
import { ScrollToTop } from '@/app/routes/ScrollToTop';
import { NotFoundPage } from '@/app/routes/NotFoundPage';

// Each section's full content lives in exactly one place: the homepage
// shows a short preview of Portofoliu/Despre/Servicii/FAQ (via `teaser`)
// linking to that section's own route, which holds the complete version.
// Contact stays full in both places since a form isn't duplicated content.
// Same components/styling throughout — only how much of each renders here.

const HomePage = () => {
  useSEO({
    title: 'First Concept — Design Interior București | Amenajări Rezidențiale & Comerciale',
    description:
      'First Concept oferă servicii de design interior în București: amenajări rezidențiale, spații comerciale, consultanță și randări 3D. Transformăm spațiul tău într-un loc cu identitate clară.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <Gallery teaser />
      <Pricing teaser />
      <Contact />
    </>
  );
};

const DesprePage = () => {
  useSEO({
    title: 'Despre Noi — First Concept | Studio Design Interior București',
    description:
      'Filozofia First Concept: naturalețe, atenție la detaliu și colaborare reală. Descoperă cum transformăm spații în povești locuite.',
    path: '/despre',
  });
  return <About />;
};

// Portofoliu and Portofoliu/:slug render the same component: Gallery reads
// the optional :slug itself (via routed) to open the matching project.
const PortofoliuPage = () => <Gallery routed />;

const ServiciiPage = () => {
  useSEO({
    title: 'Servicii Design Interior — Prețuri și Pachete | First Concept București',
    description:
      'Design interior rezidențial și comercial de la 600€, servicii on-site, consultanță 1-on-1 și shopping assistant. Vezi ce include fiecare pachet.',
    path: '/servicii',
  });
  return <Pricing />;
};

const FaqPage = () => {
  useSEO({
    title: 'Întrebări Frecvente despre Design Interior | First Concept',
    description:
      'Cum decurge un proiect First Concept, cât de implicat trebuie să fii și ce se întâmplă cu un buget limitat — răspunsuri directe.',
    path: '/faq',
  });
  return <FAQ />;
};

const ContactPage = () => {
  useSEO({
    title: 'Contact — First Concept, Studio Design Interior București',
    description:
      'Sună, scrie sau trimite-ne un mesaj despre proiectul tău. First Concept, București — telefon, email și program de discuții.',
    path: '/contact',
  });
  return <Contact />;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen bg-[#FCFAF7] selection:bg-accent/20 selection:text-accent">
        <Toaster position="top-center" expand={true} richColors />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/despre" element={<DesprePage />} />
            <Route path="/portofoliu" element={<PortofoliuPage />} />
            <Route path="/portofoliu/:slug" element={<PortofoliuPage />} />
            <Route path="/servicii" element={<ServiciiPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
