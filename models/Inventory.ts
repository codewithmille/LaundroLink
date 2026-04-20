import mongoose, { Schema, model, models } from 'mongoose';

const InventorySchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
  },
  unit: {
    type: String,
    required: true,
    default: 'pcs',
  },
  minStock: {
    type: Number,
    required: true,
    default: 5,
  },
  category: {
    type: String,
    required: true,
    default: 'Supplies',
  },
  lastRestocked: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

const Inventory = models.Inventory || model('Inventory', InventorySchema);

export default Inventory;
