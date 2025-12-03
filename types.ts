export interface ServiceItem {
  id: number;
  title: string;
  image: string;
  icon?: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  plusCode: string;
  hours: string;
}

export interface NavItem {
  label: string;
  href: string;
}