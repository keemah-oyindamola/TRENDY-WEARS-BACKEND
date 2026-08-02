require('dotenv').config()
const mongoose = require('mongoose')
const connectDB = require('./config/db')
const Product = require('./model/Product')

const BASE = 'https://res.cloudinary.com/de7zf09m8/image/upload'

const womenImg = `${BASE}/v1785616631/womenImg_vdab2n.jpg`
const accessoriesImg1 = `${BASE}/v1785616599/accessories_a8ff1z.jpg`
const womenaccessoriesImg = `${BASE}/v1785616625/womenaccessories_j6bnwu.jpg`
const womenJewelryImg = `${BASE}/v1785616628/womenJewelry_kkd0m6.jpg`
const ringImg = `${BASE}/v1785616626/ring_lo0tuq.jpg`
const formalImg = `${BASE}/v1785616599/formalImg_npxkeg.jpg`
const jewelryImg = `${BASE}/v1785616613/jewelryImg_snihls.jpg`
const accessoriesImg2 = `${BASE}/v1785616630/accessoriesImg_rrurln.jpg`

const products = [
  {
    name: 'Silk Evening Gown',
    category: 'women',
    price: 189,
    badge: null,
    image: womenImg,
    images: [womenImg, accessoriesImg1],
    description: 'A stunning silk evening gown crafted for the modern luxury woman. Designed with precision and elegance, this piece commands attention at every occasion.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    name: 'Women Accessories',
    category: 'accessories',
    price: 99,
    badge: 'NEW',
    image: womenaccessoriesImg,
    images: [womenaccessoriesImg, accessoriesImg2],
    description: 'Elevate any outfit with our curated women accessories collection. Each piece is handpicked for quality and style.',
    sizes: ['ONE SIZE'],
  },
  {
    name: 'Women Jewelry',
    category: 'jewelry',
    price: 129,
    badge: null,
    image: womenJewelryImg,
    images: [womenJewelryImg, jewelryImg],
    description: 'Exquisite jewelry pieces designed to complement your luxury wardrobe. Crafted from premium materials for lasting elegance.',
    sizes: ['ONE SIZE'],
  },
  {
    name: 'Luxury Ring',
    category: 'jewelry',
    price: 159,
    badge: 'NEW',
    image: ringImg,
    images: [ringImg, jewelryImg],
    description: 'A statement luxury ring that speaks volumes. Perfect for special occasions or as an everyday symbol of refined taste.',
    sizes: ['6', '7', '8', '9'],
  },
  {
    name: 'Formal Dress',
    category: 'formal',
    price: 219,
    badge: null,
    image: formalImg,
    images: [formalImg, womenImg],
    description: 'The ultimate formal dress for the woman who commands every room. Tailored to perfection with premium fabrics.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    name: 'Gold Necklace',
    category: 'jewelry',
    price: 89,
    badge: 'NEW',
    image: jewelryImg,
    images: [jewelryImg, womenJewelryImg],
    description: 'A delicate gold necklace that adds a touch of luxury to any look. Timeless design meets modern elegance.',
    sizes: ['ONE SIZE'],
  },
  {
    name: 'Classic Accessories',
    category: 'accessories',
    price: 59,
    badge: null,
    image: accessoriesImg2,
    images: [accessoriesImg2, womenaccessoriesImg],
    description: 'Classic accessories for the discerning fashion lover. Versatile pieces that elevate every outfit effortlessly.',
    sizes: ['ONE SIZE'],
  },
  {
    name: 'Designer Bag',
    category: 'accessories',
    price: 299,
    badge: null,
    image: accessoriesImg1,
    images: [accessoriesImg1, accessoriesImg2],
    description: 'A premium designer bag crafted from the finest materials. The perfect companion for the luxury lifestyle.',
    sizes: ['ONE SIZE'],
  },
]

const seedDB = async () => {
  await connectDB()
  await Product.deleteMany({})
  await Product.insertMany(products)
  console.log('Products seeded successfully')
  mongoose.connection.close()
}

seedDB()