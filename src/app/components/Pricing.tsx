import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Briefcase, Layout } from "lucide-react";

const detailedServices = [
  {
    category: "Servicii de Bază",
    items: [
      {
        name: "Design Interior - O Cameră",
        detail:
          "Ideal pentru living sau dormitor. Include concept, plan de mobilare și moodboard.",
      },
      {
        name: "Apartament Complet (2-3 Camere)",
        detail:
          "Proiect unitar pentru întregul spațiu. Include randări 3D și planuri tehnice.",
      },
      {
        name: "Casă / Vilă Completă",
        detail:
          "Design premium pentru spații mari. Include tur virtual 360° și coordonare materiale.",
      },
    ],
  },
  {
    category: "Servicii Adiționale",
    items: [
      {
        name: "Consultanță 1-on-1 (60 min)",
        detail:
          "Discuție detaliată despre soluții rapide, culori sau piese de mobilier.",
      },
      {
        name: "Shopping Assistant",
        detail:
          "Însoțire în magazine pentru alegerea finisajelor și mobilierului.",
      },
      {
        name: "Proiect Tehnic Fațadă",
        detail:
          "Direcție de design exterior și selecție de materiale pentru fațadă.",
      },
    ],
  },
];

type PricingProps = {
  /**
   * When true, only the two summary cards are shown, with a link to the
   * full /servicii page — used on the homepage so the full service list
   * lives in one place instead of being duplicated on both pages.
   */
  teaser?: boolean;
};

export const Pricing = ({ teaser = false }: PricingProps) => {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-32 bg-[#F3EFE9]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto mb-20 text-center">
          <span className="text-accent font-sans text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
            Servicii & Colaborare
          </span>
          <h2 className="mb-6 leading-tight">
            Claritate în <span className="italic font-normal">proces</span>.
          </h2>
          <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Fiecare proiect e diferit, așa că lucrăm pe baza unei discuții
            inițiale și a nevoilor spațiului tău. Mai jos găsești o privire de
            ansamblu asupra serviciilor First Concept și ce include fiecare
            etapă.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Featured Service Cards */}
          <div className="md:col-span-2 grid md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-[3rem] shadow-sm border border-black/5 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8">
                  <Layout size={24} />
                </div>
                <h4 className="text-2xl font-serif mb-4">Design Interior</h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                  Proiecte complete de design interior pentru spații
                  rezidențiale și comerciale, de la concept la planuri tehnice
                  detaliate — adaptate identității brandului sau stilului tău de
                  viață.
                </p>
              </div>

              <div className="pt-8 border-t border-border flex items-center justify-between">
                <p className="font-sans text-[10px] uppercase tracking-widest font-bold opacity-60">
                  De la
                </p>
                <p className="font-serif text-base text-accent">
                  600€
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-[3rem] shadow-sm border border-black/5 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8">
                  <Briefcase size={24} />
                </div>
                <h4 className="text-2xl font-serif mb-4">Servicii On-Site</h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                  Suport în execuție: vizite pe șantier, coordonare echipe și
                  asistență la selecția materialelor, pentru ca rezultatul final
                  să rămână fidel proiectului.
                </p>
              </div>

              <div className="pt-8 border-t border-border flex items-center justify-between">
                <p className="font-sans text-[10px] uppercase tracking-widest font-bold opacity-60">
                  Ideal pentru
                </p>
                <p className="font-serif text-base text-accent">
                  Implementare fără stres
                </p>
              </div>
            </motion.div>
          </div>

          {/* CTA Card */}
          <div className="bg-primary text-primary-foreground p-12 rounded-[3rem] shadow-xl flex flex-col justify-center items-center text-center">
            {teaser ? (
              <>
                <h4 className="text-2xl font-serif mb-6 leading-tight">
                  Vrei să vezi lista completă de servicii?
                </h4>
                <p className="text-white/70 text-sm mb-12 font-light leading-relaxed">
                  Descoperă opțiunile disponibile și ce include fiecare serviciu.
                  Pentru o estimare personalizată, discutăm pe scurt despre spațiul
                  tău și obiective.
                </p>
                <button
                  onClick={() => navigate("/servicii")}
                  className="px-10 py-5 bg-accent text-white font-sans uppercase tracking-[0.2em] text-[10px] font-bold rounded-full hover:bg-white hover:text-primary transition-all duration-300"
                >
                  Vezi Lista de Servicii
                </button>
              </>
            ) : (
              <>
                <h4 className="text-2xl font-serif mb-6 leading-tight">
                  Pregătit să începem?
                </h4>
                <p className="text-white/70 text-sm mb-12 font-light leading-relaxed">
                  Prima sesiune de consultanță (discovery call) de 15 minute
                  este întotdeauna gratuită. Hai să vorbim despre spațiul tău.
                </p>
                <button
                  onClick={() => navigate("/contact")}
                  className="px-10 py-5 bg-accent text-white font-sans uppercase tracking-[0.2em] text-[10px] font-bold rounded-full hover:bg-white hover:text-primary transition-all duration-300"
                >
                  Hai Să Discutăm
                </button>
              </>
            )}
          </div>
        </div>

        {/* Detailed service list — only on the dedicated /servicii page, so
            it's not duplicated content sitting on the homepage as well. */}
        {!teaser && (
          <div className="mt-32">
            <div className="max-w-3xl mx-auto mb-20 text-center">
              <span className="text-accent font-sans text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
                Listă Servicii
              </span>
              <h2 className="mb-6 leading-tight">
                Servicii pentru <br className="hidden sm:block" />
                <span className="italic font-normal">spațiul tău</span>.
              </h2>
              <p className="text-muted-foreground font-light text-lg max-w-2xl mx-auto">
                Mai jos găsești structura serviciilor noastre și ce include
                fiecare opțiune. Pentru o estimare personalizată, te invităm
                la o primă discuție gratuită.
              </p>
            </div>

            <div className="max-w-3xl mx-auto bg-white rounded-[3rem] shadow-sm border border-black/5 p-10 md:p-16">
              <div className="space-y-24">
                {detailedServices.map((cat, i) => (
                  <div key={i} className="space-y-10">
                    <h4 className="font-serif text-2xl border-b border-border pb-6 flex items-center justify-between italic">
                      {cat.category}
                      <ArrowRight size={18} className="text-accent" />
                    </h4>

                    <div className="space-y-12">
                      {cat.items.map((item, j) => (
                        <div key={j} className="group">
                          <div className="flex justify-between items-end mb-4">
                            <h5 className="font-serif text-xl group-hover:text-accent transition-colors">
                              {item.name}
                            </h5>
                          </div>
                          <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-md">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-24 pt-12 border-t border-border">
                <div className="bg-[#F3EFE9] p-10 rounded-[2.5rem]">
                  <h5 className="font-serif text-xl mb-4 italic">
                    Notă importantă
                  </h5>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">
                    Livrabilele pot varia în funcție de complexitatea tehnică
                    a spațiului și de nivelul de detaliere (randări, planuri,
                    număr de iterații). Prima sesiune de consultanță
                    (discovery call) de 15 minute este întotdeauna gratuită.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
