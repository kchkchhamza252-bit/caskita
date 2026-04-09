export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
  colors?: string[];
}

export const products: Product[] = [
  {
    id: "cap-1",
    name: "Classic Urban Cap",
    description: "Premium quality cap with a sleek design.",
    price: 100,
    image: "https://img.kwcdn.com/product/fancy/2945d860-db46-4191-8ad1-c6c3d0d753e2.jpg?imageView2/2/w/800/q/70/format/avif",
    category: "Streetwear",
    featured: true,
    colors: ["#000000", "#4B5563"],
  },
  {
    id: "cap-2",
    name: "Signature Snapback",
    description: "Adjustable snapback with embroidered details.",
    price: 100,
    image: "https://img.kwcdn.com/product/fancy/15600fd8-a33e-494f-97c7-90e9df232fce.jpg?imageView2/2/w/800/q/70/format/avif",
    category: "Snapback",
    featured: true,
    colors: ["#1F2937", "#9CA3AF"],
  },
  {
    id: "cap-3",
    name: "Vintage Washed Hat",
    description: "Comfortable everyday hat with a vintage fade.",
    price: 100,
    image: "https://img.kwcdn.com/product/fancy/e9f2b8df-0b2b-45e5-a8e6-fc8b5ea3a016.jpg?imageView2/2/w/800/q/70/format/avif",
    category: "Dad Hat",
    featured: true,
    colors: ["#4B5563", "#D1D5DB"],
  },
  {
    id: "cap-4",
    name: "Performance Active Cap",
    description: "Breathable material perfect for sports and outdoors.",
    price: 100,
    image: "https://img.kwcdn.com/product/fancy/279fe63e-b643-4922-9bcf-dd9a4d91f191.jpg?imageView2/2/w/800/q/70/format/avif",
    category: "Performance",
    featured: true,
    colors: ["#111827", "#374151", "#E5E7EB"],
  },
  {
    id: "cap-5",
    name: "Vintage Arizona Edition 76",
    description: "Cap Outdoor Casual men and women",
    price: 100,
    image: "https://img.kwcdn.com/product/fancy/5c50857a-1065-46ca-9e3f-dfd17a24d89d.jpg?imageView2/2/w/800/q/70/format/avif",
    category: "Casual",
    featured: true,
    colors: ["#991B1B"],
  },
  {
    id: "cap-6",
    name: "Vintage Embroidery Letter Cap",
    description: "Duckbill Cap for Men and Women, Versatile, Makes the Face Look Smaller, Baseball Cap",
    price: 100,
    image: "https://img.kwcdn.com/product/open/2023-08-07/1691385346603-aef22b8db76c49e990fa8fcdbf739567-goods.jpeg?imageView2/2/w/800/q/70/format/avif",
    category: "Vintage",
    featured: true,
    colors: ["#1F2937", "#F3F4F6"],
  }
];
