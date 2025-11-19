export enum Category {
  STEAKS = 'Steaks',
  SMOKED = 'Smoked Classics',
  SIDES = 'Accompaniments',
  DRINKS = 'Signature Cocktails'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  featured?: boolean;
}

export interface PairingResult {
  wine: string;
  whiskey: string;
  notes: string;
}
