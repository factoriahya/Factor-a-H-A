
import { ContactInfo, ServiceItem, NavItem } from './types';

export const CONTACT_INFO: ContactInfo = {
  phone: "+51 958 423 888",
  whatsapp: "51958423888", // Format for API
  address: "Barrio Licenciados, Calle Soldado Desconocido N° 322",
  city: "Espinar, Cusco, Perú",
  coordinates: {
    lat: -14.78715780552859,
    lng: -71.40329781081425
  },
  plusCode: "6H7W+4M Espinar",
  hours: "Lunes a Domingo 7:00 AM - 7:00 PM"
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

export const SERVICES: ServiceItem[] = [
  { id: 1, title: "Fabricación y Construcción Metálica", image: "https://i.postimg.cc/zXVGzzk7/Whats-App-Image-2025-12-02-at-7-44-19-PM.jpg" },
  { id: 2, title: "Carrocerías vehículos carga", image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=500" },
  { id: 3, title: "Semirremolques plataformas", image: "https://i.postimg.cc/bY1K1KNR/Whats-App-Image-2025-12-02-at-6-36-16-PM.jpg" },
  { id: 4, title: "Implementos agrícolas", image: "https://i.postimg.cc/ZnfPrb9d/Whats-App-Image-2025-12-02-at-6-41-21-PM.jpg" },
  { id: 5, title: "Estructuras minería/industrial", image: "https://i.postimg.cc/ZKBvfFXt/Whats-App-Image-2025-12-02-at-6-48-07-PM.jpg" },
  { id: 6, title: "Mantenimiento Transporte Pesado", image: "https://i.postimg.cc/qMN0y1S6/Whats-App-Image-2025-12-02-at-8-30-44-PM.jpg" },
  { id: 7, title: "Reparación chasis", image: "https://i.postimg.cc/GhXrsZqK/Whats-App-Image-2025-12-02-at-6-52-27-PM.jpg" },
  { id: 8, title: "Sistemas Suspensión", image: "https://i.postimg.cc/9f3k4bHH/Whats-App-Image-2025-12-02-at-6-53-01-PM.jpg" },
  { id: 9, title: "Servicio Ejes y Muelles", image: "https://i.postimg.cc/SK2zPLn0/Whats-App-Image-2025-12-02-at-8-22-40-PM.jpg" },
];

export const PROJECT_IMAGES = [
  "https://i.postimg.cc/Y2NcKJgK/Whats-App-Image-2025-12-02-at-6-30-48-PM.jpg",
  "https://i.postimg.cc/zXVGzzk7/Whats-App-Image-2025-12-02-at-7-44-19-PM.jpg",
  "https://i.postimg.cc/ZKBvfFXt/Whats-App-Image-2025-12-02-at-6-48-07-PM.jpg",
  "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1567954970774-58d3a2dc6e44?auto=format&fit=crop&q=80&w=800",
];
