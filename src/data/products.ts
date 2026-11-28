import jamdaniImg from '../assets/images/product_jamdani_scarf_1795867570044.jpg';
import brassKettleImg from '../assets/images/product_brass_kettle_1795867569954.jpg';
import honeyImg from '../assets/images/product_sundarban_honey_1795867571372.jpg';
import terracottaImg from '../assets/images/product_terracotta_cups_1795867570504.jpg';
import teaImg from '../assets/images/product_sylhet_tea_1795867571553.jpg';
import heroImg from '../assets/images/hero_apon_bazar_1795867569581.jpg';

export type Category = 'All' | 'Textiles' | 'Tableware' | 'Pantry';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  origin: string;
  price: number;
  statusText: string;
  image?: string;
  svgVariant?: 'cane-tray';
  description: string;
  craftNote: string;
  dimensionsOrWeight: string;
  variants: ProductVariant[];
}

export const HERO_IMAGE = heroImg;

export const PRODUCTS: Product[] = [
  {
    id: 'jamdani-muslin-shawl',
    name: 'Indigo Jamdani Muslin Shawl',
    category: 'Textiles',
    origin: 'Sonargaon Loom Guild',
    price: 3850,
    statusText: 'Limited Run',
    image: jamdaniImg,
    description:
      'Hand-loomed 80-count cotton muslin patterned on the warp with natural indigo motifs. Breathable across humid afternoons and warm enough for winter evenings.',
    craftNote: 'Woven over 11 days on a traditional pit loom in Narayanganj.',
    dimensionsOrWeight: '220 cm × 85 cm · 100% Unbleached Cotton',
    variants: [
      { id: 'jamdani-indigo', label: 'Natural Indigo / Ivory', price: 3850 },
      { id: 'jamdani-charcoal', label: 'Deep Charcoal / Ivory', price: 3950 },
    ],
  },
  {
    id: 'dhamrai-brass-kettle',
    name: 'Hammered Brass Chai Kettle',
    category: 'Tableware',
    origin: 'Dhamrai Metalcraft',
    price: 4200,
    statusText: 'In Stock',
    image: brassKettleImg,
    description:
      'Heavy-gauge solid brass kettle shaped by hand-hammering, finished with a woven rattan-wrapped handle and precision-poured gooseneck spout.',
    craftNote: 'Tin-lined interior for daily stovetop brewing and lasting heat retention.',
    dimensionsOrWeight: '1.1 Litre · Stovetop Safe',
    variants: [
      { id: 'kettle-1100', label: '1.1 L Standard', price: 4200 },
      { id: 'kettle-1500', label: '1.5 L Family', price: 4950 },
    ],
  },
  {
    id: 'sundarban-wildflower-honey',
    name: 'Sundarban Raw Mangrove Honey',
    category: 'Pantry',
    origin: 'Satkhira Forest Harvest',
    price: 980,
    statusText: 'Fresh Harvest',
    image: honeyImg,
    description:
      'Unfiltered, cold-strained wildflower honey collected from mangrove blossoms along the western Sundarbans. Floral amber notes with a clean mineral finish.',
    craftNote: 'Single-batch spring extraction tested for zero added syrups.',
    dimensionsOrWeight: '450 g Glass Jar · Includes Wooden Dipper',
    variants: [
      { id: 'honey-450', label: '450 g Jar', price: 980 },
      { id: 'honey-900', label: '900 g Family Jar', price: 1820 },
    ],
  },
  {
    id: 'rajshahi-terracotta-cups',
    name: 'Unglazed Terracotta Chai Set',
    category: 'Tableware',
    origin: 'Puthia Clay Studio',
    price: 1150,
    statusText: 'In Stock',
    image: terracottaImg,
    description:
      'Wheel-thrown red river-clay kulhad cups paired with a matching serving platter. Porous unglazed stoneware imparts a subtle earthy warmth to spiced tea.',
    craftNote: 'Wood-kiln fired at low temperature for natural thermal insulation.',
    dimensionsOrWeight: 'Set of 2 Cups (180 ml each) + 22 cm Tray',
    variants: [
      { id: 'cups-pair', label: '2 Cups + Tray', price: 1150 },
      { id: 'cups-quartet', label: '4 Cups + Tray', price: 1750 },
    ],
  },
  {
    id: 'sylhet-estate-black-tea',
    name: 'Srimangal Single-Estate Black Tea',
    category: 'Pantry',
    origin: 'Moulvibazar Gardens',
    price: 760,
    statusText: 'In Stock',
    image: teaImg,
    description:
      'First-flush orthodox whole-leaf black tea rolled in small batches from high-elevation hill slopes in Sylhet. Malty aroma with bright citrus undertones.',
    craftNote: 'Packed in an airtight matte-steel caddy to preserve essential oils.',
    dimensionsOrWeight: '150 g Loose Leaf · ~60 Servings',
    variants: [
      { id: 'tea-150', label: '150 g Tin', price: 760 },
      { id: 'tea-300', label: '300 g Refill Pouch', price: 1290 },
    ],
  },
  {
    id: 'shital-pati-cane-tray',
    name: 'Sylheti Woven Cane Serving Tray',
    category: 'Tableware',
    origin: 'Balaganj Weavers',
    price: 1650,
    statusText: 'Small Batch',
    svgVariant: 'cane-tray',
    description:
      'Finely split murta cane and wild betel-nut fiber hand-plaited over a seasoned mahogany rim. Lightweight, moisture-resistant, and woven tight for daily hosting.',
    craftNote: 'Sun-cured cane strips dyed exclusively with roasted betel bark.',
    dimensionsOrWeight: '38 cm Diameter × 5 cm Rim',
    variants: [
      { id: 'cane-round', label: '38 cm Round', price: 1650 },
      { id: 'cane-oval', label: '44 cm Oval Platter', price: 1980 },
    ],
  },
];

export const FREE_SHIPPING_THRESHOLD = 2500;
export const STANDARD_SHIPPING_FEE = 120;

export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}
