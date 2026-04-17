import mongoose, { Schema, model, models } from 'mongoose';

const BookingSchema = new Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false, // Optional for guest bookings
  },
  service: {
    type: String,
    required: true,
    enum: ['Wash & Fold', 'Dry Clean', 'Ironing', 'Premium Wash'],
  },
  weight: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  pickupDate: {
    type: Date,
    required: true,
  },
  pickupTime: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: [
      'Pending', 
      'Confirmed', 
      'Pickup Scheduled', 
      'Washing', 
      'Drying', 
      'Out for Delivery', 
      'Completed', 
      'Cancelled'
    ],
    default: 'Pending',
  },
  deliveryFee: {
    type: Number,
    default: 0,
  },
  discount: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['Cash on Delivery', 'GCash'],
    default: 'Cash on Delivery',
  },
  receiptImage: {
    type: String, // Base64 or URL
  },
  promoCode: {
    type: String,
  },
  notes: {
    type: String,
  },
}, {
  timestamps: true,
});

const Booking = models.Booking || model('Booking', BookingSchema);

export default Booking;
