import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Quote, Leaf, Sparkles, Users, ArrowUpRight } from 'lucide-react';

const principles = [
  {
    icon: Leaf,
    title: 'Naturalețe',
    description: 'Materiale calde, texturi autentice și palete alese cu grijă, care îmbătrânesc frumos.',
  },
  {
    icon: Sparkles,
    title: 'Atenție la detaliu',
    description: 'Fiecare element are un rol în poveste — nimic nu este lăsat la întâmplare.',
  },
  {
    icon: Users,
    title: 'Colaborare reală',
    description: 'Proiectul tău prinde contur alături de tine, pas cu pas, de la concept la finisaj.',
  },
];

type AboutProps = {
  /**
   * When true, shows a shorter intro (one paragraph instead of two) with a
   * link to the full /despre page — used on the homepage so the full story
   * lives in one place instead of being duplicated on both pages.
   */
  teaser?: boolean;
};

export const About = ({ teaser = false }: AboutProps) => {
  const navigate = useNavigate();

  return (
    <section id="about" className="py-32 bg-[#FCFAF7] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="relative z-10 bg-white rounded-[3rem] shadow-2xl border border-black/5 p-10 md:p-14 space-y-10 overflow-hidden"
            >
              <Quote size={40} className="text-accent/25" />
              <p className="font-serif italic text-2xl md:text-3xl text-primary leading-snug">
                Fiecare detaliu contează. Împreună transformăm o idee într-un loc care spune povestea ta.
              </p>
              <div className="w-16 h-px bg-border" />
              <div className="space-y-8">
                {principles.map((item, index) => (
                  <div key={index} className="flex items-start gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-accent/5 border border-border flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-serif text-lg text-primary mb-1">{item.title}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            {/* Background elements */}
            <div className="absolute -top-12 -right-12 w-1/2 h-1/2 bg-accent/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 border border-accent/20 rounded-full -z-0" />
          </div>

          <div className="space-y-12 order-1 lg:order-2">
            <div>
              <span className="text-accent font-sans text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">Designerul tău</span>
              <h2 className="mb-8">Viziunea din spatele <span className="italic font-normal underline decoration-accent/30 underline-offset-8">fiecărui</span> spațiu.</h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Cred că designul interior nu este doar despre estetică, ci despre modul în care un spațiu te face să te simți în fiecare zi.
              </p>
            </div>
            
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Cu o experiență de peste 8 ani și 150 de proiecte finalizate cu succes, am învățat că un design reușit nu este cel care urmează orbește tendințele, ci cel care reflectă personalitatea celor care îl locuiesc.
              </p>
              {!teaser && (
                <p className="text-muted-foreground leading-relaxed">
                  Fiecare proiect "First Concept" este o colaborare strânsă, unde ideile tale prind contur tehnic și estetic, transformând o simplă locuință în "acasă".
                </p>
              )}
              {teaser && (
                <button
                  onClick={() => navigate('/despre')}
                  className="inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-widest font-bold text-primary hover:text-accent transition-colors group"
                >
                  Citește povestea completă
                  <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-12 pt-8">
              <div className="space-y-1">
                <p className="font-serif text-4xl text-primary">8</p>
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-accent font-bold">Ani de Expertiză</p>
              </div>
              <div className="space-y-1">
                <p className="font-serif text-4xl text-primary">150+</p>
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-accent font-bold">Viziuni Realizate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
