const express = require('express')
const router = express.Router()
const { createOrder, getMyOrders, getOrderById } = require('../controller/orderController')
const { protect } = require('../middleware/auth')

router.post('/', protect, createOrder)
router.get('/my-orders', protect, getMyOrders)
router.get('/:id', protect, getOrderById)

module.exports = router