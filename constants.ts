import { Category, MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Tomahawk Ribeye (32oz)',
    description: 'Dry-aged for 45 days, finished over hickory embers. Served with bone marrow butter.',
    price: 145,
    category: Category.STEAKS,
    image: 'https://picsum.photos/600/400?random=1',
    featured: true
  },
  {
    id: '2',
    name: 'Wagyu A5 Strip',
    description: 'Imported Miyazaki beef, seared on volcanic stone. Melt-in-your-mouth texture.',
    price: 180,
    category: Category.STEAKS,
    image: 'https://picsum.photos/600/400?random=2'
  },
  {
    id: '3',
    name: 'Cherrywood Smoked Brisket',
    description: 'Slow-smoked for 16 hours. Coffee & ancho chili rub.',
    price: 42,
    category: Category.SMOKED,
    image: 'https://picsum.photos/600/400?random=3'
  },
  {
    id: '4',
    name: 'Cedar Plank Salmon',
    description: 'Wild-caught King Salmon, maple glaze, charred lemon.',
    price: 38,
    category: Category.SMOKED,
    image: 'https://picsum.photos/600/400?random=4'
  },
  {
    id: '5',
    name: 'Truffle Mac & Cheese',
    description: 'Gruyère, sharp cheddar, black truffle oil, herb crust.',
    price: 18,
    category: Category.SIDES,
    image: 'https://picsum.photos/600/400?random=5'
  },
  {
    id: '6',
    name: 'Smoked Old Fashioned',
    description: 'Rye whiskey, maple syrup, angostura bitters, smoked with oak chips table-side.',
    price: 22,
    category: Category.DRINKS,
    image: 'https://picsum.photos/600/400?random=6'
  }
];
