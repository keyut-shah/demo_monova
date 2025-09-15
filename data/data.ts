export interface Item {
  id: string;
  name: string;
  category: string;
  color: string;
  style: string;
  mood: string;
  imageUrl: string;
}

export interface Outfit {
  id: string;
  name: string;
  tags: string[];
  items: {
    top: Item;
    bottom: Item;
    footwear: Item;
    outerwear?: Item;
  };
}

export const items: Item[] = [
  {
    id: '1',
    name: 'Knot Detail Knit Top',
    category: 'Top',
    color: 'Black',
    style: 'Crop',
    mood: 'Party',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '2',
    name: 'Motif-front T-shirt',
    category: 'Top',
    color: 'White',
    style: 'Crop',
    mood: 'Leisure',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '3',
    name: 'Rib-knit top',
    category: 'Top',
    color: 'Blue',
    style: 'Crop',
    mood: 'Workout',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '4',
    name: 'Cropped T-shirt',
    category: 'Top',
    color: 'Green',
    style: 'Crop',
    mood: 'Leisure',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '5',
    name: 'Flared trousers',
    category: 'Bottom',
    color: 'Black',
    style: 'Flared',
    mood: 'Work',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '6',
    name: 'Loose-fit jeans',
    category: 'Bottom',
    color: 'Blue',
    style: 'Loose',
    mood: 'Leisure',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '7',
    name: 'Platform slides',
    category: 'Footwear',
    color: 'Beige',
    style: 'Slides',
    mood: 'Leisure',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '8',
    name: 'Chunky-soled loafers',
    category: 'Footwear',
    color: 'Black',
    style: 'Loafers',
    mood: 'Work',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '9',
    name: 'Polo shirt',
    category: 'Top',
    color: 'White',
    style: 'Classic',
    mood: 'Work',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '10',
    name: 'Running shorts',
    category: 'Bottom',
    color: 'Gray',
    style: 'Sporty',
    mood: 'Workout',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
  {
    id: '11',
    name: 'Cocktail dress',
    category: 'Dress',
    color: 'Red',
    style: 'Elegant',
    mood: 'Party',
    imageUrl: 'https://i.imgur.com/s7f0g4g.png',
  },
];

export const collections = [
  {
    id: '1',
    name: 'Work',
    items: [items[4], items[8], items[7]],
  },
  {
    id: '2',
    name: 'Leisure',
    items: [items[1], items[5], items[6]],
  },
  {
    id: '3',
    name: 'Workout',
    items: [items[2], items[9]],
  },
  {
    id: '4',
    name: 'Party',
    items: [items[0], items[10]],
  },
];

export const outfits: Outfit[] = [
  {
    id: '1',
    name: 'Work Outfit',
    tags: ['Work', 'Office'],
    items: {
      top: items[0],
      bottom: items[4],
      footwear: items[7],
    },
  },
  {
    id: '2',
    name: 'Casual Outfit',
    tags: ['Casual', 'Weekend'],
    items: {
      top: items[1],
      bottom: items[5],
      footwear: items[6],
    },
  },
];