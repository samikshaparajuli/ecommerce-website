const products = [
  {
    id: 1,
    name: "Classic Oversized T-Shirt",
    category: "Men",
    price: 29,
    originalPrice: 39,
    discount: 25,
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68",
    ],
    description:
      "A relaxed oversized t-shirt made for everyday comfort and effortless style.",
    rating: 4.8,
  },

  {
    id: 2,
    name: "Minimal Cotton Shirt",
    category: "Men",
    price: 45,
    originalPrice: 55,
    discount: 18,
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157",
    ],
    description:
      "A clean and versatile cotton shirt that works for both casual and smart looks.",
    rating: 4.6,
  },

  {
    id: 3,
    name: "Relaxed Linen Dress",
    category: "Women",
    price: 59,
    originalPrice: 75,
    discount: 21,
    sizes: ["XS", "S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3",
    ],
    description:
      "A lightweight linen dress with a relaxed silhouette for effortless summer style.",
    rating: 4.9,
  },

  {
    id: 4,
    name: "Everyday Denim Jacket",
    category: "Women",
    price: 69,
    originalPrice: 85,
    discount: 19,
    sizes: ["S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923",
    images: [
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923",
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
    ],
    description:
      "A timeless denim jacket designed to layer effortlessly over your everyday outfits.",
    rating: 4.7,
  },

  {
    id: 5,
    name: "Essential Hoodie",
    category: "Men",
    price: 49,
    originalPrice: 65,
    discount: 25,
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
      "https://images.unsplash.com/photo-1578681994506-b8f463449011",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633",
    ],
    description:
      "A soft everyday hoodie with a comfortable fit and clean minimalist design.",
    rating: 4.8,
  },

  {
    id: 6,
    name: "Classic Sneakers",
    category: "Shoes",
    price: 79,
    originalPrice: 99,
    discount: 20,
    sizes: ["38", "39", "40", "41", "42", "43"],
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3",
    ],
    description:
      "Clean everyday sneakers combining comfort, versatility, and modern design.",
    rating: 4.9,
  },

  {
    id: 7,
    name: "Leather Crossbody Bag",
    category: "Accessories",
    price: 55,
    originalPrice: 70,
    discount: 21,
    sizes: ["One Size"],
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
    ],
    description:
      "A compact crossbody bag designed to complement everyday outfits.",
    rating: 4.5,
  },

  {
    id: 8,
    name: "Premium Knit Sweater",
    category: "Women",
    price: 64,
    originalPrice: 80,
    discount: 20,
    sizes: ["S", "M", "L"],
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27",
    ],
    description:
      "A soft knit sweater with a premium feel and timeless silhouette.",
    rating: 4.7,
  },

  {
    id: 9,
    name: "V Neck lantern Long Sleeve Dress",
    category: "Women",
    price: 66,
    originalPrice: 78,
    discount: 10,
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://m.media-amazon.com/images/I/41zH9kVBdYS._AC_SY1000_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/41zH9kVBdYS._AC_SY1000_.jpg",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    ],
    description:
      "Summer Solid V Neck Lantern Long Sleeve Flowy Swing Dress For Women",
    rating: 4.8,
  },
]

export default products