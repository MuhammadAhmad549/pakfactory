// const mongoose = require('mongoose');

// const tyreSchema = new mongoose.Schema({
//   customerName: String,
//   mobile: String,
//   serialNumber: String,
//   tyreSize: String,
//   tyreBrand: String,
//   tyrePly: String,
//   tyrePattern: String,
//   city: String,
//   images: [String],
//   status: { type: String, default: 'data_collected' }, // ← new
//   deliveryDetails: {
//     bilty: String,
//     refused: Boolean,
//     reason: String,
//     informCustomer: Boolean,
//     disposal: Boolean,
//     refusedBy: String
//   },
//   receivingDetails: {
//     receivedBy: String,
//     receivedAt: Date
//   },
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model('Tyre', tyreSchema);






const mongoose = require('mongoose');

const tyreSchema = new mongoose.Schema({
  customerName: String,
  mobileNumber: String,
  city: String,
  tyreBrand: String,
  tyreSize: String,
  tyrePattern: String,
  tyrePly: String,
  images: [String],
  remarks: String,

  status: {
    type: String,
    enum: ['pending', 'delivered', 'refused', 'received', 'other stages'],
    default: 'pending',
  },

  deliveryInspection: {
    netWeight: String,
    detailsMatch: String,
    diff: String,
    tyreCuts: String,
    sidewallOk: String,
    structureOk: String,
    beadsOk: String,
    okForRemold: String,
    deliveryExpenses: {
      type: [String],
      default: [],
    },
    deliveryImages: {
      type: [String],
      default: [],
    },
    images: [String],
  },

  refusalInfo: {
    name: String,
    city: String,
    number: String,
    informCustomer: String,
    tyreDisposal: String,
    bilty: String,
    refusedReason: String,
    refusalImages: {
      type: [String],
      default: [],
    },
  },
});

module.exports = mongoose.model('Tyre', tyreSchema);
