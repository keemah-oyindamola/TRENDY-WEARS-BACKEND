const Order = require('../models/Order')
const Product = require('../models/Product')

exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' })
    }

    const { fullName, phone, address, city, state } = shippingAddress || {}
    if (!fullName || !phone || !address || !city || !state) {
      return res.status(400).json({ message: 'Please complete all shipping details' })
    }

    const products = await Product.find({ _id: { $in: items.map(i => i._id) } })

    const orderItems = []
    for (const item of items) {
      const product = products.find(p => p._id.toString() === item._id)
      if (!product) {
        return res.status(400).json({ message: 'A product in your cart is no longer available' })
      }

      const quantity = Number(item.quantity)
      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: 'Invalid item quantity' })
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        size: item.size || null,
        quantity,
      })
    }

    const itemsTotal = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const shippingPrice = itemsTotal > 150 ? 0 : 15
    const totalPrice = itemsTotal + shippingPrice

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress: { fullName, phone, address, city, state },
      itemsTotal,
      shippingPrice,
      totalPrice,
    })

    res.status(201).json(order)
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid product in cart' })
    }
    res.status(500).json({ message: err.message })
  }
}

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid order ID' })
    }
    res.status(500).json({ message: err.message })
  }
}