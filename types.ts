export interface TimelineEvent {
  id: number;
  time: string;
  title: string;
  description: string;
  icon: 'ring' | 'glass' | 'camera' | 'music' | 'cake' | 'heart';
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: 'ceremony' | 'party' | 'pre-wedding';
}

export interface NavItem {
  label: string;
  href: string;
}

export enum RSVPStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
}