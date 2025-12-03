import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Clock, 
  Wrench, 
  ChevronRight, 
  PhoneCall, 
  Navigation,
  MessageCircle
} from 'lucide-react';
import { CONTACT_INFO, SERVICES, NAV_ITEMS, PROJECT_IMAGES } from './constants';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Helper links
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=Hola,%20quisiera%20más%20información%20sobre%20sus%20servicios.`;
  const callLink = `tel:${CONTACT_INFO.whatsapp}`; // Using same number for call
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${CONTACT_INFO.coordinates.lat},${CONTACT_INFO.coordinates.lng}`;

  return (
    <div className="min-h-screen flex flex-col relative">
      
      {/* NAVIGATION */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary shadow-lg py-2' : 'bg-primary py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Wrench className="text-cta w-8 h-8" />
            <h1 className="text-white font-heading font-bold text-xl md:text-2xl tracking-wide">
              FACTORÍA H&A
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label}
                href={item.href} 
                className="text-white hover:text-cta font-medium transition-colors text-sm uppercase tracking-wider"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-primary border-t border-blue-800 shadow-xl md:hidden flex flex-col animate-fadeIn">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label}
                href={item.href} 
                className="text-white py-4 px-6 border-b border-blue-800 hover:bg-blue-800 transition-colors"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="inicio" className="relative h-screen min-h-[600px] flex items-center justify-center text-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.postimg.cc/Y2NcKJgK/Whats-App-Image-2025-12-02-at-6-30-48-PM.jpg" 
            alt="Soldadura industrial" 
            className="w-full h-full object-cover"
          />
          {/* Reduced opacity to make the background image more visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#014391]/80 to-[#014391]/70"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
          <span className="text-cta font-bold tracking-widest uppercase mb-4 animate-fade-in-up">Espinar, Cusco</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white mb-6 leading-tight max-w-4xl drop-shadow-lg">
            SOLUCIONES METAL MECÁNICAS DE <span className="text-cta">ALTA PRECISIÓN</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mb-10 font-light">
            Especialistas en fabricación de carrocerías, estructuras para minería y mantenimiento de transporte pesado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="bg-cta hover:bg-ctaHover text-white px-8 py-4 rounded font-bold uppercase tracking-wide transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Cotizar Ahora
            </a>
            <a 
              href="#servicios" 
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded font-bold uppercase tracking-wide transition-all flex items-center justify-center gap-2"
            >
              Ver Servicios
            </a>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <div className="bg-accent text-white py-6 relative z-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="bg-cta p-2 rounded-full"><Clock size={20} /></div>
            <div>
              <p className="text-xs text-gray-400 uppercase">Horario de Atención</p>
              <p className="font-bold">{CONTACT_INFO.hours}</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="bg-cta p-2 rounded-full"><MapPin size={20} /></div>
            <div>
              <p className="text-xs text-gray-400 uppercase">Ubicación</p>
              <p className="font-bold">Barrio Licenciados, Espinar</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="bg-cta p-2 rounded-full"><Phone size={20} /></div>
            <div>
              <p className="text-xs text-gray-400 uppercase">Llámanos</p>
              <p className="font-bold text-lg">{CONTACT_INFO.phone}</p>
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES SECTION */}
      <section id="servicios" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-cta font-bold uppercase tracking-wider text-sm mb-2">Nuestros Servicios</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-primary">Soluciones Integrales para la Industria</h3>
            <div className="w-24 h-1 bg-cta mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div 
                key={service.id} 
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:shadow-cta/20 transition-all duration-300 border-t-4 border-primary"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="font-heading font-bold text-xl text-primary group-hover:text-cta transition-colors">
                      {service.title}
                    </h4>
                    <Wrench className="text-gray-300 group-hover:text-cta transition-colors" size={24} />
                  </div>
                  <p className="text-secondary text-sm">
                    Servicio especializado con garantía y materiales de alta calidad.
                  </p>
                  <a href={whatsappLink} className="inline-flex items-center text-cta font-bold text-sm mt-4 hover:underline">
                    Consultar <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS CAROUSEL (Simplified as horizontal scroll) */}
      <section id="proyectos" className="py-20 bg-accent text-white overflow-hidden">
        <div className="container mx-auto px-4 mb-10">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Proyectos Recientes</h2>
          <p className="text-gray-400 max-w-2xl">
            Galería de trabajos realizados en Espinar y alrededores. Calidad que habla por sí misma.
          </p>
        </div>
        
        {/* Horizontal Scroll Container */}
        <div className="flex overflow-x-auto pb-8 scrollbar-hide gap-4 px-4 md:px-[max(1rem,calc((100vw-1280px)/2))]">
          {PROJECT_IMAGES.map((img, idx) => (
            <div key={idx} className="flex-none w-80 md:w-96 aspect-video rounded-lg overflow-hidden relative shadow-lg group">
              <img 
                src={img} 
                alt={`Proyecto ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="font-bold text-white">Ver detalle</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MAP & CTA SECTION */}
      <section id="contacto" className="bg-secondary relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
          
          {/* Text Content */}
          <div className="p-10 md:p-16 flex flex-col justify-center bg-gray-100 order-2 lg:order-1">
            <h2 className="text-3xl font-heading font-bold text-primary mb-6">Visítanos en el Taller</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-cta/10 p-3 rounded-full text-cta">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Dirección</h4>
                  <p className="text-secondary">{CONTACT_INFO.address}</p>
                  <p className="text-sm text-secondary mt-1 font-mono bg-white px-2 py-1 inline-block border rounded">
                    Plus Code: {CONTACT_INFO.plusCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-cta/10 p-3 rounded-full text-cta">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Contacto Directo</h4>
                  <p className="text-secondary">{CONTACT_INFO.phone}</p>
                  <p className="text-sm text-green-600 font-semibold flex items-center gap-1">
                    <MessageCircle size={14} /> WhatsApp Disponible
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-cta/10 p-3 rounded-full text-cta">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Horario</h4>
                  <p className="text-secondary">{CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a 
                href={callLink} 
                className="flex-1 bg-primary text-white py-3 px-6 rounded text-center font-bold hover:bg-blue-900 transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall size={20} /> Llamar
              </a>
              <a 
                href={mapsLink} 
                target="_blank" 
                rel="noreferrer" 
                className="flex-1 bg-cta text-white py-3 px-6 rounded text-center font-bold hover:bg-ctaHover transition-colors flex items-center justify-center gap-2"
              >
                <Navigation size={20} /> Cómo llegar
              </a>
            </div>
          </div>

          {/* Static Map Representation / Image with Link */}
          <div className="relative order-1 lg:order-2 h-[300px] lg:h-auto bg-gray-300 overflow-hidden group">
            <a href={mapsLink} target="_blank" rel="noreferrer" className="block w-full h-full relative">
               {/* Using a placeholder map image or styling to look like a map */}
               <div className="absolute inset-0 bg-[#e5e3df] flex items-center justify-center">
                  <div className="text-center p-6">
                    <MapPin size={48} className="text-cta mx-auto mb-2 animate-bounce" />
                    <p className="text-primary font-bold text-xl">Ver Mapa en Google Maps</p>
                    <p className="text-secondary text-sm">Clic para navegar con GPS</p>
                  </div>
               </div>
               {/* Overlay for hover effect */}
               <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary text-white py-10 border-t border-blue-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-heading font-bold mb-4">FACTORÍA H&A</h2>
          <p className="text-blue-200 mb-6">Expertos en soldadura y mecánica industrial en Espinar, Cusco.</p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="#inicio" className="hover:text-cta transition-colors">Inicio</a>
            <a href="#servicios" className="hover:text-cta transition-colors">Servicios</a>
            <a href="#proyectos" className="hover:text-cta transition-colors">Proyectos</a>
          </div>
          <p className="text-sm text-blue-400">
            &copy; {new Date().getFullYear()} Factoría H&A. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* STICKY MOBILE ACTIONS */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-2 md:hidden z-40 flex gap-2">
        <a 
          href={callLink} 
          className="flex-1 bg-primary text-white py-3 rounded flex items-center justify-center gap-2 font-bold shadow-sm"
        >
          <PhoneCall size={20} /> Llamar
        </a>
        <a 
          href={whatsappLink} 
          className="flex-1 bg-green-500 text-white py-3 rounded flex items-center justify-center gap-2 font-bold shadow-sm"
        >
          <MessageCircle size={20} /> WhatsApp
        </a>
      </div>

      {/* DESKTOP FLOATING WHATSAPP */}
      <a 
        href={whatsappLink} 
        target="_blank" 
        rel="noreferrer"
        className="hidden md:flex fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl z-50 hover:scale-110 transition-transform hover:bg-[#20bd5a]"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle size={32} />
      </a>

    </div>
  );
};

export default App;