import { useState, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useParams } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { slugify } from "@/app/lib/slug";
import { useSEO } from "@/app/hooks/useSEO";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
} from "lucide-react";

type Project = {
  id: number;
  img: string;
  title: string;
  category: "Rezidențial" | "Comercial" | string;
  location?: string;
  collaboration?: string;
  description: string;
  gallery: string[];
};

type ApiResponse = {
  projects: Project[];
};

type GalleryProps = {
  /**
   * When true, Gallery drives (and reads from) the URL: opening a project
   * pushes /portofoliu/:slug and the page can be deep-linked directly.
   * Left false (default) on the homepage, where the gallery keeps its
   * original in-page-only modal behavior, unchanged.
   */
  routed?: boolean;
  /**
   * When true, only a short preview of the portfolio is shown (a couple of
   * suggestive project photos in a collage, with a count badge and a
   * prominent button to the full /portofoliu page) — used on the homepage
   * so the full project list lives in one place instead of being
   * duplicated on both the homepage and the dedicated portfolio page.
   */
  teaser?: boolean;
};

export const Gallery = ({ routed = false, teaser = false }: GalleryProps) => {
  const navigate = useNavigate();
  const params = useParams<{ slug?: string }>();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false },
    [Autoplay({ delay: 4000, stopOnInteraction: true })],
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Fetch projects
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        setError(null);

        // IMPORTANT:
        // - local dev: set VITE_API_BASE or use full URL to your server
        // Example: const API = import.meta.env.VITE_API_BASE ?? "";
        const API = import.meta.env.VITE_API_BASE ?? "";

        const res = await fetch(
          "/api/projects.php",
          { cache: "no-store" },
        );
        if (!res.ok)
          throw new Error(`Failed to fetch projects (HTTP ${res.status})`);

        const data: ApiResponse = await res.json();
        const list = Array.isArray(data?.projects) ? data.projects : [];

        if (!mounted) return;
        setProjects(list);
      } catch (e: any) {
        if (!mounted) return;
        setProjects([]);
        setError(e?.message || "Could not load projects.");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Re-init Embla when projects load
  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
  }, [emblaApi, projects.length]);

  // Modal keyboard controls
  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeProject();
        return;
      }

      if (e.key === "ArrowLeft") {
        setActiveImage((prev) => Math.max(prev - 1, 0));
        return;
      }

      if (e.key === "ArrowRight") {
        setActiveImage((prev) =>
          Math.min(prev + 1, (selectedProject.gallery?.length || 1) - 1),
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject]);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setActiveImage(0);
    document.body.style.overflow = "hidden";
    if (routed) navigate(`/portofoliu/${slugify(project.title)}`);
  };

  const resetModalState = () => {
    setSelectedProject(null);
    document.body.style.overflow = "auto";
  };

  const closeProject = () => {
    resetModalState();
    if (routed) navigate("/portofoliu");
  };

  // When routed, let the URL be the source of truth: opening
  // /portofoliu/:slug directly (a shared link, or a search result) should
  // open the matching project exactly as if it had been clicked.
  useEffect(() => {
    if (!routed || loading) return;

    const slug = params.slug;
    if (!slug) {
      setSelectedProject(null);
      document.body.style.overflow = "auto";
      return;
    }

    const match = projects.find((p) => slugify(p.title) === slug);
    if (match) {
      setSelectedProject(match);
      setActiveImage(0);
      document.body.style.overflow = "hidden";
    }
  }, [routed, loading, params.slug, projects]);

  useSEO(
    routed
      ? selectedProject
        ? {
            title: `${selectedProject.title} — Portofoliu First Concept`,
            description: selectedProject.description,
            path: `/portofoliu/${slugify(selectedProject.title)}`,
          }
        : {
            title: "Portofoliu — Proiecte Design Interior Rezidențial & Comercial | First Concept",
            description:
              "Vezi proiecte finalizate de First Concept: apartamente, case, spații comerciale și birouri, cu concept, randări și execuție.",
            path: "/portofoliu",
          }
      : null,
  );

  const modalGallery = useMemo(
    () => selectedProject?.gallery ?? [],
    [selectedProject],
  );

  const displayProjects = useMemo(
    () => (teaser ? projects.slice(0, 2) : projects),
    [teaser, projects],
  );

  const remainingCount = projects.length - displayProjects.length;

  // Shared project modal — identical whether reached from the teaser collage
  // on the homepage or from a card in the full /portofoliu carousel.
  const modal = (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-white flex flex-col xl:flex-row h-screen"
        >
          {/* Close (mobile) */}
          <button
            onClick={closeProject}
            className="absolute top-6 right-6 p-4 bg-white/80 backdrop-blur-md border border-border rounded-full hover:bg-muted transition-colors z-20 xl:hidden"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          {/* Left: images */}
          <div className="w-full xl:w-2/3 h-[50vh] xl:h-full relative bg-[#F3EFE9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full"
              >
                <ImageWithFallback
                  src={modalGallery[activeImage]}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Thumbnails */}
            <div className="absolute bottom-4 xl:bottom-8 left-4 xl:left-8 right-4 xl:right-8">
              <div className="flex gap-4 overflow-x-auto overflow-y-visible pt-4 pb-8 no-scrollbar">
                {modalGallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    onClick={() => setActiveImage(idx)}
                    className={`shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                      activeImage === idx
                        ? "border-accent scale-110 shadow-xl"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                    aria-label={`Open image ${idx + 1}`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${selectedProject.title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: details */}
          <div className="w-full xl:w-1/3 h-[50vh] xl:h-full p-8 sm:p-10 xl:p-20 overflow-y-auto bg-white flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-10 xl:mb-16">
                <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-accent font-bold">
                  Concept Detaliat
                </span>
                <button
                  onClick={closeProject}
                  className="p-3 hover:bg-muted rounded-full transition-colors hidden xl:block"
                  aria-label="Close"
                >
                  <X size={24} />
                </button>
              </div>

              <h2 className="text-3xl sm:text-4xl xl:text-5xl mb-6 xl:mb-8 leading-tight">
                {selectedProject.title}
              </h2>

              <p className="text-lg sm:text-xl text-muted-foreground font-light leading-relaxed mb-8 xl:mb-12">
                {selectedProject.description}
              </p>

              <div className="space-y-6 xl:space-y-8 py-6 xl:py-8 border-y border-border">
                <div className="flex justify-between items-center gap-6">
                  <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    Tip proiect
                  </p>
                  <p className="font-medium text-right">
                    {selectedProject.category}
                  </p>
                </div>

                {selectedProject.location && (
                  <div className="flex justify-between items-center gap-6">
                    <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      Locație
                    </p>
                    <p className="font-medium text-right">
                      {selectedProject.location}
                    </p>
                  </div>
                )}

                {selectedProject.collaboration && (
                  <div className="flex justify-between items-center gap-6">
                    <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      Colaborare
                    </p>
                    <p className="font-medium text-right">
                      {selectedProject.collaboration}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-10 xl:pt-12">
              <button
                className="w-full py-6 bg-primary text-white font-sans uppercase tracking-[0.2em] text-[11px] font-bold rounded-full hover:bg-accent transition-all flex items-center justify-center gap-4 group"
                onClick={() => {
                  try {
                    localStorage.setItem(
                      "fc_contact_message_prefill",
                      `Buna ziua, \nDoresc un proiect similar cu ${selectedProject.title}`,
                    );

                    // notify Contact (same tab) to apply the prefill
                    window.dispatchEvent(new Event("fc_contact_prefill"));
                  } catch {
                    // ignore storage errors
                  }
                  resetModalState();
                  const contactSection = document.getElementById("contact");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                  } else {
                    navigate("/contact");
                  }
                }}
              >
                Vreau un proiect similar
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Homepage teaser: a couple of suggestive project photos in a collage,
  // a badge making the remaining count obvious, and one prominent button —
  // instead of a scaled-down version of the full carousel, which read as
  // "that's the whole portfolio" rather than "there's more to see".
  if (teaser) {
    return (
      <section id="gallery" className="py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="max-w-xl">
              <span className="text-accent font-sans text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
                Portofoliu
              </span>
              <h2 className="mb-6">
                O selecție de spații cu{" "}
                <span className="italic font-normal">semnătură </span>
                distinctă.
              </h2>
              <p className="text-muted-foreground text-lg font-light leading-relaxed mb-10">
                Fiecare proiect explorează echilibrul dintre textură, lumină
                și volum, cu accent pe crearea unor experiențe autentice și
                memorabile.
                {!loading && !error && remainingCount > 0 && (
                  <>
                    {" "}
                    Acestea sunt doar două — vezi restul de {remainingCount}{" "}
                    proiecte finalizate în portofoliul complet.
                  </>
                )}
              </p>
              <button
                onClick={() => navigate("/portofoliu")}
                className="group inline-flex items-center gap-4 px-10 py-5 bg-primary text-primary-foreground font-sans uppercase tracking-[0.2em] text-[11px] font-bold rounded-full hover:bg-accent transition-all duration-300 shadow-lg hover:shadow-accent/20"
              >
                {!loading && !error && projects.length > 0
                  ? `Vezi toate cele ${projects.length} proiecte`
                  : "Vezi tot portofoliul"}
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>

            <div className="relative pb-10 pl-10">
              {loading && (
                <div className="aspect-[4/5] rounded-[3rem] bg-muted animate-pulse" />
              )}

              {!loading && error && (
                <div className="aspect-[4/5] rounded-[3rem] bg-muted flex items-center justify-center text-muted-foreground text-sm px-8 text-center">
                  Nu am putut încărca proiectele. ({error})
                </div>
              )}

              {!loading && !error && displayProjects[0] && (
                <>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-xl cursor-pointer group"
                    onClick={() => openProject(displayProjects[0])}
                  >
                    <ImageWithFallback
                      src={displayProjects[0].img}
                      alt={displayProjects[0].title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-xl">
                        <Maximize2 size={24} />
                      </div>
                    </div>
                  </motion.div>

                  {displayProjects[1] && (
                    <motion.div
                      whileHover={{ y: -8 }}
                      className="absolute -bottom-2 -left-10 w-3/5 aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] border-white cursor-pointer group"
                      onClick={() => openProject(displayProjects[1])}
                    >
                      <ImageWithFallback
                        src={displayProjects[1].img}
                        alt={displayProjects[1].title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500" />
                    </motion.div>
                  )}

                  {remainingCount > 0 && (
                    <button
                      onClick={() => navigate("/portofoliu")}
                      className="absolute top-6 right-6 bg-white/95 backdrop-blur px-5 py-3 rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors"
                    >
                      <span className="font-sans text-[10px] uppercase tracking-widest font-bold">
                        +{remainingCount} proiecte
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {modal}
      </section>
    );
  }

  return (
    <section id="gallery" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-2xl">
            <span className="text-accent font-sans text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
              Portofoliu
            </span>
            <h2 className="mb-6">
              O selecție de spații cu{" "}
              <span className="italic font-normal">semnătură </span>distinctă.
            </h2>
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              Fiecare proiect explorează echilibrul dintre textură, lumină și
              volum, cu accent pe crearea unor experiențe autentice și
              memorabile.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={scrollPrev}
              className="p-5 border border-border rounded-full hover:bg-primary hover:text-white transition-all duration-300 group"
              aria-label="Previous projects"
            >
              <ChevronLeft
                size={20}
                className="group-hover:-translate-x-1 transition-transform"
              />
            </button>
            <button
              onClick={scrollNext}
              className="p-5 border border-border rounded-full hover:bg-primary hover:text-white transition-all duration-300 group"
              aria-label="Next projects"
            >
              <ChevronRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Embla Carousel */}
      <div className="embla overflow-hidden px-6 py-6" ref={emblaRef}>
        <div className="embla__container flex gap-8">
          {loading && (
            <>
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="embla__slide flex-[0_0_85%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] min-w-0"
                >
                  <div className="animate-pulse">
                    <div className="aspect-[3/4] rounded-[3rem] bg-muted shadow-lg" />
                    <div className="mt-8 space-y-3">
                      <div className="h-3 w-24 bg-muted rounded" />
                      <div className="h-6 w-40 bg-muted rounded" />
                      <div className="h-4 w-56 bg-muted rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}

          {!loading && error && (
            <div className="px-6 text-muted-foreground">
              Nu am putut încărca proiectele. ({error})
            </div>
          )}

          {!loading && !error && projects.length === 0 && (
            <div className="px-6 text-muted-foreground">
              Momentan nu există proiecte disponibile.
            </div>
          )}

          {!loading &&
            !error &&
            displayProjects.map((project) => (
              <div
                key={project.id}
                className="embla__slide flex-[0_0_85%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] min-w-0"
              >
                <motion.div
                  whileHover={{ y: -10 }}
                  className="relative group cursor-pointer"
                  onClick={() => openProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      openProject(project);
                  }}
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-[3rem] bg-muted relative shadow-lg">
                    <ImageWithFallback
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-xl">
                        <Maximize2 size={24} />
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-2">
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">
                      {project.category}
                    </p>
                    <h3 className="text-2xl font-serif">{project.title}</h3>

                    {project.description && (
                      <p className="text-muted-foreground text-sm font-light leading-relaxed line-clamp-2 max-w-md">
                        {project.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              </div>
            ))}
        </div>
      </div>

      {modal}
    </section>
  );
};
