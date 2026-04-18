const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  produits: [{
    produit: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantite: { type: Number, required: true }
  }],
  montantTotal: { type: Number, required: true }
});

module.exports = mongoose.model('Order', orderSchema);