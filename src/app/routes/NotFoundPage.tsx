import { Link } from 'react-router-dom';
import { useSEO } from '@/app/hooks/useSEO';

export const NotFoundPage = () => {
  useSEO({
    title: 'Pagina nu a fost găsită | First Concept',
    description: 'Pagina căutată nu există sau a fost mutată.',
    noindex: true,
  });

  return (
    <section className="py-40 bg-[#FCFAF7]">
      <div className="container mx-auto px-6 text-center max-w-xl">
        <span className="text-accent font-sans text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
          Eroare 404
        </span>
        <h1 className="mb-6 leading-tight">Pagina nu a fost găsită.</h1>
        <p className="text-muted-foreground text-lg font-light leading-relaxed mb-12">
          Ne pare rău, pagina pe care o cauți nu (mai) există. S-ar putea să fi fost mutată.
        </p>
        <Link
          to="/"
          className="inline-block px-10 py-4 bg-primary text-primary-foreground font-sans uppercase tracking-[0.2em] text-[11px] font-semibold hover:bg-accent transition-all duration-500 rounded-full"
        >
          Înapoi acasă
        </Link>
      </div>
    </section>
  );
};
