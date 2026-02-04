
import React, { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Home,
  Users,
  MapPin,
  Activity,
  UserCheck,
  Handshake,
  Smartphone,
  MessageSquare,
  TrendingUp,
  Layout,
  ShieldCheck,
  CheckCircle2,
  PlayCircle
} from 'lucide-react';
import {
  Capa,
  QuemSomos,
  Atuacao,
  Ecossistema,
  Publico,
  ProgramaConvenio,
  Aplicativo,
  WhatsappIntegration,
  ExperienciaAssociado,
  BeneficiosEmpresa,
  DivulgacaoDigital,
  Diferencial,
  ModelosParceria,
  Governanca,
  ProximosPassos,
  Encerramento
} from './components/Slides';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slides = [
    <Capa />,
    <QuemSomos />,
    <Atuacao />,
    <Ecossistema />,
    <Publico />,
    <ProgramaConvenio />,
    <Aplicativo />,
    <WhatsappIntegration />,
    <ExperienciaAssociado />,
    <BeneficiosEmpresa />,
    <DivulgacaoDigital />,
    <Diferencial />,
    <ModelosParceria />,
    <Governanca />,
    <ProximosPassos />,
    <Encerramento />
  ];

  const totalSlides = slides.length;

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1 < totalSlides ? prev + 1 : prev));
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'f') toggleFullscreen();
    };

    // Tentativa de fullscreen automático (pode ser bloqueado pelo navegador sem interação do usuário)
    const tryFullscreen = async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
          setIsFullscreen(true);
        }
      } catch (err) {
        console.log("Fullscreen automático bloqueado pelo navegador. Necessária interação do usuário.");
      }
    };

    // Pequeno delay para garantir renderização
    setTimeout(tryFullscreen, 1000);

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  return (
    <div className="relative w-full h-screen bg-[#051e3e] text-white overflow-hidden flex flex-col font-sans">
      {/* Header / Brand */}
      <header className="absolute top-0 left-0 w-full p-6 z-50 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <img src="/logo.png" alt="Bahia Prev Logo" className="h-16 w-auto object-contain drop-shadow-md" />
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          <button
            onClick={toggleFullscreen}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"
          >
            {isFullscreen ? <Minimize2 size={24} /> : <Maximize2 size={24} />}
          </button>
        </div>
      </header>

      {/* Main Slide Area - Tela Estendida (Removido max-w-7xl) */}
      <main className="flex-1 relative flex items-center justify-center">
        <div className="w-full h-full relative">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${index === currentSlide
                ? 'opacity-100 translate-x-0 scale-100 z-10'
                : index < currentSlide
                  ? 'opacity-0 -translate-x-12 scale-95 pointer-events-none z-0'
                  : 'opacity-0 translate-x-12 scale-95 pointer-events-none z-0'
                }`}
            >
              {slide}
            </div>
          ))}
        </div>
      </main>

      {/* Navigation Controls */}
      <footer className="absolute bottom-0 left-0 w-full p-6 flex flex-col items-center gap-4 z-50 pointer-events-none">
        <div className="flex items-center gap-6 pointer-events-auto">
          <button
            onClick={goToPrev}
            disabled={currentSlide === 0}
            className={`p-3 rounded-full bg-[#0a2a55] border border-[#1e4070] transition-all hover:scale-110 active:scale-95 ${currentSlide === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#e62429] hover:border-[#e62429] hover:shadow-lg hover:shadow-red-500/30'
              }`}
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex flex-col items-center gap-1">
            <span className="text-xs font-medium text-white/60 uppercase tracking-widest">
              Slide {currentSlide + 1} de {totalSlides}
            </span>
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-[#e62429] shadow-lg shadow-red-500/40' : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={goToNext}
            disabled={currentSlide === totalSlides - 1}
            className={`p-3 rounded-full bg-[#e62429] border border-[#e62429] transition-all hover:scale-110 active:scale-95 shadow-lg shadow-red-900/30 ${currentSlide === totalSlides - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-red-600'
              }`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </footer>

      {/* Background Decor */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#e62429]/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#0044cc]/10 blur-[150px] rounded-full -z-10" />
    </div>
  );
};

export default App;
