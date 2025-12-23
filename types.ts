
export interface Registration {
  id: string;
  name: string;
  phone: string;
  timestamp: string;
}

export interface AdminSettings {
  qrCodeUrl: string;
  stats: {
    views: number;
    registrations: number;
  };
}

export enum PageType {
  LANDING = 'landing',
  ADMIN = 'admin',
  LOGIN = 'login'
}
