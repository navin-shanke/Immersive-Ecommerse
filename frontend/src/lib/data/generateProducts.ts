import type { Product, ProductImage, ProductVariant, ProductReview } from '@/types/product';

const categories = ['Footwear', 'Outerwear', 'Accessories', 'Electronics', 'Bags', 'Apparel'];
const brandMap: Record<string, string[]> = {
  Footwear: ['Nike', 'Adidas', 'New Balance', 'Jordan', 'Puma'],
  Outerwear: ['North Face', 'Patagonia', "Levi's", 'Columbia'],
  Accessories: ['Apple', 'Ray-Ban', 'Oakley', 'Samsung'],
  Electronics: ['Apple', 'Samsung', 'Sony', 'Microsoft'],
  Bags: ['North Face', 'Patagonia', 'Samsonite'],
  Apparel: ["Levi's", 'Uniqlo'],
};

const categoryImagePools: Record<string, string[]> = {
  Footwear: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5',
    'https://images.unsplash.com/photo-1605348532760-6753d2c43329',
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
    'https://images.unsplash.com/photo-1608256246200-53e635b5b65f',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
  ],
  Outerwear: [
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef',
    'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea',
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
  ],
  Accessories: [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9',
    'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3',
    'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
  ],
  Electronics: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083',
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
    'https://images.unsplash.com/photo-1468495244123-6c6c332eeece',
  ],
  Bags: [
    'https://images.unsplash.com/photo-1597045566677-8cf032ed6634',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
    'https://images.unsplash.com/photo-1579586337278-3befd40fd17a',
    'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990',
  ],
  Apparel: [
    'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3',
    'https://images.unsplash.com/photo-1468495244123-6c6c332eeece',
    'https://images.unsplash.com/photo-1605348532760-6753d2c43329',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
  ],
};

const colors = [
  { name: 'Black', hex: '#111' },
  { name: 'White', hex: '#f8f8f8' },
  { name: 'Red', hex: '#dc2626' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Green', hex: '#10b981' },
  { name: 'Yellow', hex: '#fbbf24' },
  { name: 'Purple', hex: '#8b5cf6' },
];
const sizes = ['S', 'M', 'L', 'XL', 'One Size'];

const modelNames: Record<string, string[]> = {
  Footwear: ['Runner', 'Stride', 'Bounce', 'Flex', 'Glide', 'Dash', 'Pulse', 'Surge', 'Drift', 'Cloud'],
  Outerwear: ['Shield', 'Storm', 'Venture', 'Apex', 'Ridge', 'Summit', 'Crest', 'Alpine', 'Bolt', 'Trek'],
  Accessories: ['Pro', 'Elite', 'Prime', 'Core', 'Nova', 'Edge', 'Zen', 'Aura', 'Pulse', 'Vue'],
  Electronics: ['Ultra', 'Max', 'Studio', 'Air', 'Neo', 'Quantum', 'Vision', 'Evo', 'Spark', 'Beam'],
  Bags: ['Trekker', 'Voyager', 'Explorer', 'Commuter', 'Nomad', 'Wayfarer', 'Atlas', 'Roam', 'Trail', 'Haul'],
  Apparel: ['Classic', 'Signature', 'Essential', 'Heritage', 'Comfort', 'Relaxed', 'Slim', 'Modern', 'Vintage', 'Icon'],
};

export function generateExtendedProducts(): Product[] {
  const extra: Product[] = [];
  let nextId = 1000;
  let imgCounter = 0;
  let variantCounter = 0;

  for (const category of categories) {
    const brands = brandMap[category] ?? ['Generic'];
    const imagePool = categoryImagePools[category] ?? categoryImagePools.Footwear;
    const namePool = modelNames[category] ?? modelNames.Apparel;

    for (const brand of brands) {
      for (let i = 0; i < 5; i++) {
        const id = (nextId++).toString();
        const modelName = namePool[(i + brands.indexOf(brand) * 2) % namePool.length];
        const name = `${brand} ${modelName}`;
        const slug = `${brand.toLowerCase().replace(/['\s]+/g, '-')}-${modelName.toLowerCase()}-${id}`;
        const basePrice = 30 + (i + brands.indexOf(brand)) * 8;
        const price = category === 'Electronics' ? basePrice * 4 : category === 'Outerwear' ? basePrice * 2 : basePrice;
        const salePrice = i % 3 === 0 ? Math.round(price * 0.85) : undefined;

        const idx0 = imgCounter % imagePool.length;
        const idx1 = (imgCounter + 1) % imagePool.length;
        const idx2 = (imgCounter + 2) % imagePool.length;
        const idx3 = (imgCounter + 3) % imagePool.length;
        imgCounter++;
        const images: ProductImage[] = [
          { id: `${id}-1`, url: `${imagePool[idx0]}?w=600&h=600&fit=crop`, alt: `${name} front`, width: 600, height: 600 },
          { id: `${id}-2`, url: `${imagePool[idx1]}?w=600&h=600&fit=crop`, alt: `${name} side`, width: 600, height: 600 },
          { id: `${id}-3`, url: `${imagePool[idx2]}?w=600&h=600&fit=crop`, alt: `${name} detail`, width: 600, height: 600 },
          ...(imagePool.length > 3 ? [{ id: `${id}-4`, url: `${imagePool[idx3]}?w=600&h=600&fit=crop`, alt: `${name} back`, width: 600, height: 600 }] : []),
        ];

        const variants: ProductVariant[] = [];
        for (let v = 0; v < 3; v++) {
          const cIdx = (variantCounter + v) % colors.length;
          const sIdx = (variantCounter + v) % sizes.length;
          variantCounter++;
          const color = colors[cIdx];
          const size = sizes[sIdx];
          const vImageIdx = (imgCounter + v) % imagePool.length;
          variants.push({
            id: `v${id}-${v + 1}`,
            name: `${color.name} / ${size}`,
            sku: `${brand.slice(0, 2).toUpperCase()}-${id}-${v + 1}`,
            price,
            salePrice,
            stock: 10 + v * 5,
            size,
            color: color.name,
            colorHex: color.hex,
            images: [{ id: `${id}-v${v + 1}`, url: `${imagePool[vImageIdx]}?w=600&h=600&fit=crop`, alt: `${name} ${color.name}`, width: 600, height: 600 }],
          });
        }

        extra.push({
          id,
          name,
          slug,
          description: `${name} — premium quality and modern design by ${brand}. Crafted with high-performance materials for lasting comfort and style.`,
          shortDescription: `${brand} ${modelName} in ${category.toLowerCase()}`,
          price,
          salePrice,
          brand,
          category,
          subcategory: category,
          tags: [category.toLowerCase(), brand.toLowerCase().replace(/['\s]+/g, '-')],
          images,
          variants,
          reviews: [] as ProductReview[],
          averageRating: 4.2 + (i % 5) * 0.15,
          reviewCount: 0,
          featured: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }
    }
  }

  return extra;
}
