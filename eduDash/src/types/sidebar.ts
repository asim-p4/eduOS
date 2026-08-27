export interface UserProfile {
  name: string;
  role: string;
  avatarUrl?: string;
  email?: string;
}

export interface SidebarPromoData {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink?: string;
  imageUrl?: string;
}
