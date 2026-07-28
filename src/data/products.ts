export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  stock: number;
  badge?: string;
  description: string;
  image: string;
  featured?: boolean;
};

export const categories = [
  { name: "Silk", icon: "🥻", count: 18 },
  { name: "Cotton", icon: "🧵", count: 24 },
  { name: "Jamdani", icon: "🌸", count: 12 },
  { name: "Banarasi", icon: "✨", count: 15 },
  { name: "Georgette", icon: "💫", count: 20 },
  { name: "Designer", icon: "👑", count: 16 },
];

// Saree model photos — verified working URLs (Unsplash + gstatic)
const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Unsplash photo IDs (all return HTTP 200)
const SAREE_PINK_PORCH    = "photo-1732709470611-670308da8c5e"; // woman in pink sari standing on a porch
const SAREE_HIJAB_BROWN   = "photo-1610030468706-9a6dbad49b0a"; // person in brown and white hijab
const SAREE_RED_WHITE     = "photo-1619516388835-2b60acc4049e"; // woman in red and white sari near green trees
const SAREE_YELLOW_RED    = "photo-1610189337543-1c5d8e64f574"; // woman in yellow and red sari dress
const SAREE_GREEN_FLORAL  = "photo-1610030469825-fe474466db75"; // woman in green and white floral dress
const SAREE_BLUE_FLORAL   = "photo-1610189335437-3cbce21d9d5f"; // woman in blue and white floral dress holding textile
const SAREE_RED_BEACH     = "photo-1785155964371-1917d882efde"; // woman in red sari walking on the beach
const SAREE_COLORFUL      = "photo-1692992193981-d3d92fabd9cb"; // beautiful woman in a colorful sari
const SAREE_RED_BENCH     = "photo-1774434923581-91ed9d8ee79b"; // woman in red dress sitting on a bench

// gstatic image URLs (all return HTTP 200, image/jpeg)
const G1 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGs4sYi4lC4W6-iSCz88LZOWvvsuuosrCAWdaP6ZaUhg&s=10";
const G2 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX5lmLsgCCyLJib-RGBsCR2VHjg2SD2LR7XJCSd2Ovyw&s=10";
const G3 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDHO22da3rcPQDLLVkfHc49zkFcwsOAAjInPr1Lzwe4Q&s=10";
const G4 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5vDXdNq66vHRW4XAHnCy6WC94etVHowDe4zrgqScR-Q&s=10";
const G5 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtVPowbdjv6zPHIisJWQRDeWom7Yxdl_DbWsMWgbfjLw&s=10";
const G6 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnriBtVaRYMkFin_2OBWQErptokpQ3bEp68dxu9ZmLKA&s=10";
const G7 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAbdQfqIZ9s10qrC1RNdw3oFQng_uaLMXIXkmHbFmpTg&s=10";
const G8 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt3y8zTGoU5_fOeIk3UoRMLMxswEqOKkHkcnrFy_VxjQ&s=10";
const G9 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGtzsy0CYEYl8eU0wTDT_VwrVl0G-c5hAMPS6vewI29Q&s=10";

export const products: Product[] = [
  {
    id: "p001",
    name: "Pure Kanjivaram Silk Saree - Red & Gold",
    slug: "kanjivaram-silk-red-gold",
    category: "Silk",
    price: 12500,
    oldPrice: 15500,
    rating: 4.9,
    reviews: 124,
    stock: 8,
    badge: "Sale",
    description: "Handwoven Kanjivaram silk saree in rich red with gold zari border. Traditional South Indian craftsmanship, perfect for weddings and festive occasions. Comes with matching blouse piece.",
    image: img(SAREE_RED_WHITE),
    featured: true,
  },
  {
    id: "p002",
    name: "Banarasi Brocade Saree - Royal Blue",
    slug: "banarasi-brocade-royal-blue",
    category: "Banarasi",
    price: 9800,
    rating: 4.8,
    reviews: 86,
    stock: 12,
    description: "Authentic Banarasi brocade saree in royal blue with intricate gold motifs. Woven in Varanasi by master craftsmen. Ideal for bridal wear and special celebrations.",
    image: img(SAREE_BLUE_FLORAL),
    featured: true,
  },
  {
    id: "p003",
    name: "Dhakai Jamdani Saree - White & Red",
    slug: "dhakai-jamdani-white-red",
    category: "Jamdani",
    price: 7500,
    oldPrice: 9000,
    rating: 5.0,
    reviews: 210,
    stock: 5,
    badge: "Best seller",
    description: "Traditional Dhakai Jamdani handwoven in Bangladesh. Geometric motifs in deep red and indigo on off-white cotton. A centuries-old heritage craft, prized for its natural dyes and intricate handloom weaving.",
    image: img(SAREE_HIJAB_BROWN),
    featured: true,
  },
  {
    id: "p004",
    name: "Tussar Silk Saree - Olive Green",
    slug: "tussar-silk-olive-green",
    category: "Silk",
    price: 6200,
    oldPrice: 7800,
    rating: 4.7,
    reviews: 54,
    stock: 15,
    badge: "Sale",
    description: "Natural tussar silk saree in elegant olive green with hand-painted tribal motifs. Earthy texture, perfect for both casual and semi-formal wear. Includes blouse piece.",
    image: img(SAREE_GREEN_FLORAL),
    featured: true,
  },
  {
    id: "p005",
    name: "Soft Cotton Saree - Pastel Pink",
    slug: "soft-cotton-pastel-pink",
    category: "Cotton",
    price: 1850,
    rating: 4.6,
    reviews: 142,
    stock: 30,
    description: "Breathable soft cotton saree in pastel pink with block-printed floral border. Comfortable for daily wear and summer. Easy to drape and maintain. Machine washable.",
    image: img(SAREE_PINK_PORCH),
    featured: true,
  },
  {
    id: "p006",
    name: "Georgette Designer Saree - Black",
    slug: "georgette-designer-black",
    category: "Georgette",
    price: 4500,
    rating: 4.8,
    reviews: 98,
    stock: 20,
    description: "Flowing georgette saree in classic black with sequin embellishments and velvet border. Party-ready, drapes beautifully. Includes unstitched blouse piece.",
    image: img(SAREE_COLORFUL),
    featured: true,
  },
  {
    id: "p007",
    name: "Chanderi Cotton Saree - Sky Blue",
    slug: "chanderi-cotton-sky-blue",
    category: "Cotton",
    price: 2800,
    rating: 4.7,
    reviews: 67,
    stock: 25,
    description: "Sheer Chanderi cotton saree in sky blue with silver zari butis. Lightweight and elegant from Madhya Pradesh. Perfect for office and daytime events.",
    image: G1,
  },
  {
    id: "p008",
    name: "Designer Embroidered Saree - Maroon",
    slug: "designer-embroidered-maroon",
    category: "Designer",
    price: 11200,
    rating: 4.9,
    reviews: 41,
    stock: 3,
    badge: "Low stock",
    description: "Heavy embroidered designer saree in maroon with stone work and resham embroidery. Statement piece for weddings and receptions. Includes designer blouse piece.",
    image: img(SAREE_RED_BENCH),
  },
  {
    id: "p009",
    name: "Mysore Silk Saree - Purple",
    slug: "mysore-silk-purple",
    category: "Silk",
    price: 8900,
    oldPrice: 11000,
    rating: 4.9,
    reviews: 156,
    stock: 10,
    badge: "Sale",
    description: "Pure Mysore silk saree in regal purple with gold border and peacock motifs. KSIC-certified authentic silk. Lustrous finish, perfect for festive occasions.",
    image: G2,
  },
  {
    id: "p010",
    name: "Organza Designer Saree - Blush",
    slug: "organza-designer-blush",
    category: "Designer",
    price: 6800,
    rating: 4.8,
    reviews: 89,
    stock: 14,
    badge: "New",
    description: "Sheer organza designer saree in blush pink with hand-embroidered floral vines and sequin accents. Modern, lightweight, and elegant. Includes satin petticoat.",
    image: G3,
  },
  {
    id: "p011",
    name: "Linen Cotton Saree - Mustard",
    slug: "linen-cotton-mustard",
    category: "Cotton",
    price: 2200,
    rating: 4.5,
    reviews: 73,
    stock: 28,
    description: "Crisp linen-cotton blend saree in mustard yellow with woven ikat border. Breathable, structured drape. Ideal for summer and everyday wear.",
    image: img(SAREE_YELLOW_RED),
  },
  {
    id: "p012",
    name: "Half & Half Georgette Saree - Teal/Pink",
    slug: "half-half-georgette-teal-pink",
    category: "Georgette",
    price: 5200,
    rating: 4.6,
    reviews: 112,
    stock: 18,
    description: "Trendy half-and-half georgette saree in teal and pink with mirror work. Contemporary dual-tone design for parties and celebrations. Includes blouse piece.",
    image: img(SAREE_RED_BEACH),
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id || p.slug === id);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured);
}

export function getByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}
