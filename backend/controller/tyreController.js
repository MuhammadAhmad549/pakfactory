

// const Tyre = require('../models/Tyre');

// // 🟢 1. Create Tyre
// exports.createTyre = async (req, res) => {
//   try {
//     const {
//       customerName,
//       mobileNumber,
//       city,
//       tyreBrand,
//       tyreSize,
//       tyrePattern,
//       tyrePly,
//       remarks
//     } = req.body;

//     const imagePaths = req.files.map(file => file.path);

//     const newTyre = new Tyre({
//       customerName,
//       mobileNumber,
//       city,
//       tyreBrand,
//       tyreSize,
//       tyrePattern,
//       tyrePly,
//       remarks,
//       images: imagePaths,
//       status: 'data_collected'
//     });

//     await newTyre.save();
//     res.status(201).json({ success: true, data: newTyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to collect tyre data' });
//   }
// };

// // 🟡 2. Get tyres for Delivery Queue
// exports.getDeliveryQueue = async (req, res) => {
//   try {
//     const tyres = await Tyre.find({ status: 'data_collected' }); // Ensure this status is correct
//     console.log('Fetched tyres:', tyres); // Log the result for debugging
//     res.status(200).json({ success: true, data: tyres });
//   } catch (err) {
//     console.error('Error fetching tyres:', err); // Log the actual error
//     res.status(500).json({ success: false, message: 'Could not load pending tyres' });
//   }
// };


// // 🟡 3. Update delivery data
// exports.updateDeliveryData = async (req, res) => {
//   try {
//     const { deliveredBy, remarks } = req.body;
//     const tyre = await Tyre.findByIdAndUpdate(
//       req.params.id,
//       {
//         deliveredBy,
//         remarks,
//         status: 'delivered'
//       },
//       { new: true }
//     );
//     res.status(200).json({ success: true, data: tyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to update delivery info' });
//   }
// };

// // ❌ 4. Refuse Tyre from Delivery
// exports.refuseTyre = async (req, res) => {
//   try {
//     const {
//       refusedBy,
//       refusalReason,
//       informCustomer,
//       tyreDisposal,
//       bilty,
//       contactNumber,
//       city
//     } = req.body;

//     const tyre = await Tyre.findByIdAndUpdate(
//       req.params.id,
//       {
//         status: 'refused',
//         refusedBy,
//         refusalReason,
//         informCustomer,
//         tyreDisposal,
//         bilty,
//         contactNumber,
//         city
//       },
//       { new: true }
//     );
//     res.status(200).json({ success: true, data: tyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to refuse tyre' });
//   }
// };

// // 🟠 5. Get tyres for Receiving
// exports.getReceivingQueue = async (req, res) => {
//   try {
//     const tyres = await Tyre.find({ status: 'delivered' });
//     res.status(200).json({ success: true, data: tyres });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to fetch receiving tyres' });
//   }
// };

// // 🟠 6. Update Receiving data
// exports.updateReceivingData = async (req, res) => {
//   try {
//     const { receivedBy, receivedDate, remarks } = req.body;
//     const tyre = await Tyre.findByIdAndUpdate(
//       req.params.id,
//       {
//         receivedBy,
//         receivedDate,
//         remarks,
//         status: 'received'
//       },
//       { new: true }
//     );
//     res.status(200).json({ success: true, data: tyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to update receiving info' });
//   }
// };

// // 🟣 7. Get Tyres by Any Status
// exports.getTyresByStatus = async (req, res) => {
//   try {
//     const tyres = await Tyre.find({ status: req.params.status });
//     res.status(200).json({ success: true, data: tyres });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to fetch tyres by status' });
//   }
// };




// exports.getPendingTyres = async (req, res) => {
//   try {
//     const tyres = await Tyre.find({ status: 'pending' }); // or whatever your pending logic is
//     res.status(200).json(tyres);
//   } catch (error) {
//     console.error('Error fetching pending tyres:', error);
//     res.status(500).json({ message: 'Server error' });
//   }
// };


// exports.getAllTyres = async (req, res) => {
//   try {
//     const { status } = req.query;
//     let tyres;

//     if (status) {
//       tyres = await Tyre.find({ status });
//     } else {
//       tyres = await Tyre.find();
//     }

//     res.status(200).json(tyres);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch tyre data' });
//   }
// };



// exports.getPendingDeliveries = async (req, res) => {
//   try {
//     const tyres = await Tyre.find({ status: 'pending' }); // Adjust your condition
//     res.json(tyres);
//   } catch (err) {
//     res.status(500).json({ error: 'Server error while fetching pending deliveries' });
//   }
// };





// exports.handleDeliveryOrRefusal = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status, deliveryInspection, refusalInfo } = req.body;

//     const tyre = await Tyre.findById(id);
//     if (!tyre) return res.status(404).json({ message: 'Tyre not found' });

//     if (status === 'refused') {
//       tyre.status = 'refused';
//       tyre.refusalInfo = refusalInfo;
//     } else if (status === 'delivered') {
//       tyre.status = 'delivered';
//       tyre.deliveryInspection = deliveryInspection;
//     } else {
//       return res.status(400).json({ message: 'Invalid status' });
//     }

//     await tyre.save();
//     res.status(200).json({ message: `Tyre marked as ${status} successfully.` });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };





// // exports.submitDelivery = async (req, res) => {
// //   try {
// //     const { id } = req.params;

// //     const {
// //       netWeight,
// //       detailsMatch,
// //       diff,
// //       tyreCuts,
// //       sidewallOk,
// //       structureOk,
// //       beadsOk,
// //       okForRemold,
// //       name,
// //       city,
// //       mobile,
// //       informCustomer,
// //       tyreDisposed,
// //       bilty,
// //     } = req.body;

// //     const deliveryImages = [];
// //     const refusalImages = [];

// //     if (req.files) {
// //       if (req.files.deliveryImages) {
// //         req.files.deliveryImages.forEach((file) => {
// //           deliveryImages.push(file.path);
// //         });
// //       }
// //       if (req.files.refusalImages) {
// //         req.files.refusalImages.forEach((file) => {
// //           refusalImages.push(file.path);
// //         });
// //       }
// //     }

// //     // 🔁 Fetch original tyre
// //     const originalTyre = await Tyre.findById(id);
// //     if (!originalTyre) return res.status(404).json({ message: 'Original tyre not found' });

// //     // 🎯 Create a new tyre entry based on form type
// //     let newTyre;

// //     if (okForRemold === 'No') {
// //       // ❌ Refused Tyre
// //       newTyre = new Tyre({
// //         ...originalTyre.toObject(), // Clone all fields from original
// //         _id: undefined, // Force Mongo to generate a new _id
// //         status: 'refused',
// //         refusalInfo: {
// //           name,
// //           city,
// //           mobile,
// //           informCustomer,
// //           tyreDisposed,
// //           bilty,
// //           refusalImages,
// //         },
// //       });
// //     } else {
// //       // ✅ Delivered Tyre
// //       newTyre = new Tyre({
// //         ...originalTyre.toObject(),
// //         _id: undefined,
// //         status: 'delivered',
// //         deliveryInspection: {
// //           netWeight,
// //           detailsMatch,
// //           diff,
// //           tyreCuts,
// //           sidewallOk,
// //           structureOk,
// //           beadsOk,
// //           okForRemold,
// //           deliveryImages,
// //         },
// //       });
// //     }

// //     await newTyre.save();

// //     res.status(201).json({ message: `Tyre ${okForRemold === 'No' ? 'refused' : 'delivered'} and saved as new entry`, tyre: newTyre });
// //   } catch (error) {
// //     console.error('Error in submitDelivery:', error);
// //     res.status(500).json({ message: 'Server error' });
// //   }
// // };

// exports.submitDelivery = async (req, res) => {
//   const tyreId = req.params.id;
//   const { status } = req.body;

//   try {
//     const tyre = await Tyre.findById(tyreId);
//     if (!tyre) return res.status(404).json({ message: 'Tyre not found' });

//     if (status === 'refused') {
//       tyre.status = 'refused';
//       tyre.refusalInfo = {
//         name: req.body.name,
//         city: req.body.city,
//         number: req.body.number,
//         informCustomer: req.body.informCustomer,
//         tyreDisposal: req.body.tyreDisposal,
//         bilty: req.body.bilty,
//         refusedReason: req.body.refusedReason,
//         images: req.files['refusalImages']?.map((file) => file.path) || [],
//       };
//     } else {
//       tyre.status = 'delivered';
//       tyre.deliveryInspection = {
//         netWeight: req.body.netWeight,
//         detailsMatch: req.body.detailsMatch,
//         diff: req.body.diff,
//         tyreCuts: req.body.tyreCuts,
//         sidewallOk: req.body.sidewallOk,
//         structureOk: req.body.structureOk,
//         beadsOk: req.body.beadsOk,
//         okForRemold: req.body.okForRemold,
//         images: req.files['deliveryImages']?.map((file) => file.path) || [],
//       };
//     }

//     await tyre.save();

//     res.json({ success: true, message: 'Tyre delivery updated successfully.' });
//   } catch (err) {
//     console.error('submitDelivery error:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// };













const Tyre = require('../models/Tyre');

// 🔧 Define allowed statuses
const STATUS = {
  DATA_COLLECTED: 'data_collected',
  DELIVERED: 'delivered',
  REFUSED: 'refused',
  RECEIVED: 'received'
};

// 🟢 1. Create Tyre
exports.createTyre = async (req, res) => {
  try {
    const {
      customerName,
      mobileNumber,
      city,
      tyreBrand,
      tyreSize,
      tyrePattern,
      tyrePly,
      remarks
    } = req.body;

    // 🔹 Validation
    if (!customerName || !mobileNumber) {
      return res.status(400).json({
        success: false,
        message: 'Customer name and mobile number are required'
      });
    }

    const imagePaths = req.files?.map(file => file.path) || [];

    const newTyre = new Tyre({
      customerName,
      mobileNumber,
      city,
      tyreBrand,
      tyreSize,
      tyrePattern,
      tyrePly,
      remarks,
      images: imagePaths,
      status: STATUS.DATA_COLLECTED
    });

    await newTyre.save();
    res.status(201).json({
      success: true,
      message: 'Tyre data collected successfully',
      data: newTyre
    });
  } catch (err) {
    console.error('Error in createTyre:', err.message, err.stack);
    res.status(500).json({
      success: false,
      message: 'Failed to collect tyre data'
    });
  }
};

// 🟡 2. Get tyres by status
exports.getTyresByStatus = async (req, res) => {
  try {
    const { status } = req.params;

    // Validate status
    if (!Object.values(STATUS).includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed: ${Object.keys(STATUS).join(', ')}`
      });
    }

    const tyres = await Tyre.find({ status }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: tyres.length,
      data: tyres
    });
  } catch (err) {
    console.error('Error fetching tyres by status:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tyres'
    });
  }
};

// 🟡 3. Get all tyres (with optional status filter)
exports.getAllTyres = async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};
    if (status) {
      if (!Object.values(STATUS).includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status filter'
        });
      }
      filter.status = status;
    }

    const tyres = await Tyre.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: tyres.length,
      data: tyres
    });
  } catch (err) {
    console.error('Error in getAllTyres:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tyres'
    });
  }
};

// 🟠 4. Submit Delivery or Refusal (Update existing tyre)
exports.submitDelivery = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // 🔹 Validate status
    if (!['delivered', 'refused'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be "delivered" or "refused"'
      });
    }

    const tyre = await Tyre.findById(id);
    if (!tyre) {
      return res.status(404).json({
        success: false,
        message: 'Tyre not found'
      });
    }

    // 🔹 Prevent re-processing
    if (tyre.status !== STATUS.DATA_COLLECTED) {
      return res.status(400).json({
        success: false,
        message: `Tyre already ${tyre.status}. Cannot update.`
      });
    }

    // 🔹 Handle refusal
    if (status === 'refused') {
      tyre.status = STATUS.REFUSED;
      tyre.refusalInfo = {
        name: req.body.name,
        city: req.body.city,
        number: req.body.number,
        informCustomer: req.body.informCustomer,
        tyreDisposal: req.body.tyreDisposal,
        bilty: req.body.bilty,
        refusedReason: req.body.refusedReason,
        images: req.files?.['refusalImages']?.map(f => f.path) || []
      };
    }

    // 🔹 Handle delivery
    else {
      tyre.status = STATUS.DELIVERED;
      tyre.deliveryInspection = {
        netWeight: req.body.netWeight,
        detailsMatch: req.body.detailsMatch === 'true' || req.body.detailsMatch === true,
        diff: req.body.diff,
        tyreCuts: req.body.tyreCuts,
        sidewallOk: req.body.sidewallOk === 'true' || req.body.sidewallOk === true,
        structureOk: req.body.structureOk === 'true' || req.body.structureOk === true,
        beadsOk: req.body.beadsOk === 'true' || req.body.beadsOk === true,
        okForRemold: req.body.okForRemold,
        images: req.files?.['deliveryImages']?.map(f => f.path) || []
      };
    }

    await tyre.save();

    res.status(200).json({
      success: true,
      message: `Tyre successfully ${status}.`,
      data: tyre
    });
  } catch (err) {
    console.error('submitDelivery error:', err);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again.'
    });
  }
};

// 🟠 5. Update Receiving Data
exports.updateReceivingData = async (req, res) => {
  try {
    const { id } = req.params;
    const { receivedBy, receivedDate, remarks } = req.body;

    const tyre = await Tyre.findById(id);
    if (!tyre) {
      return res.status(404).json({ success: false, message: 'Tyre not found' });
    }

    if (tyre.status !== STATUS.DELIVERED) {
      return res.status(400).json({
        success: false,
        message: 'Only delivered tyres can be marked as received'
      });
    }

    tyre.receivedBy = receivedBy;
    tyre.receivedDate = receivedDate;
    tyre.remarks = remarks;
    tyre.status = STATUS.RECEIVED;

    await tyre.save();

    res.status(200).json({
      success: true,
      message: 'Tyre received successfully',
      data: tyre
    });
  } catch (err) {
    console.error('updateReceivingData error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to update receiving info'
    });
  }
};






































































































































































































// // 🟢 Create Tyre
// exports.createTyre = async (req, res) => {
//   try {
//     const {
//       customerName,
//       mobileNumber,
//       city,
//       tyreBrand,
//       tyreSize,
//       tyrePattern,
//       tyrePly,
//       remarks,
//     } = req.body;

//     const imagePaths = req.files.map((file) => file.path);

//     const newTyre = new Tyre({
//       customerName,
//       mobileNumber,
//       city,
//       tyreBrand,
//       tyreSize,
//       tyrePattern,
//       tyrePly,
//       remarks,
//       images: imagePaths,
//       status: 'data_collected',
//     });

//     await newTyre.save();
//     res.status(201).json({ success: true, data: newTyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to collect tyre data' });
//   }
// };

// // 🟡 Get Tyres by Status
// // exports.getTyresByStatus = async (req, res) => {
// //   try {
// //     const tyres = await Tyre.find({ status: req.params.status });
// //     res.status(200).json({ success: true, data: tyres });
// //   } catch (err) {
// //     res.status(500).json({ success: false, message: 'Failed to fetch tyres by status' });
// //   }
// // };

// // 🔁 Update Delivery Data
// exports.updateDeliveryData = async (req, res) => {
//   try {
//     const { deliveredBy, remarks } = req.body;
//     const tyre = await Tyre.findByIdAndUpdate(
//       req.params.id,
//       { deliveredBy, remarks, status: 'delivered' },
//       { new: true }
//     );
//     res.status(200).json({ success: true, data: tyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to update delivery info' });
//   }
// };

// // ❌ Refuse Tyre
// exports.refuseTyre = async (req, res) => {
//   try {
//     const {
//       refusedBy,
//       refusalReason,
//       informCustomer,
//       tyreDisposal,
//       bilty,
//       contactNumber,
//       city,
//     } = req.body;

//     const tyre = await Tyre.findByIdAndUpdate(
//       req.params.id,
//       {
//         status: 'refused',
//         refusedBy,
//         refusalReason,
//         informCustomer,
//         tyreDisposal,
//         bilty,
//         contactNumber,
//         city,
//       },
//       { new: true }
//     );
//     res.status(200).json({ success: true, data: tyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to refuse tyre' });
//   }
// };

// // 📥 Submit Delivery/Refusal Combined
// exports.submitDelivery = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;
//     const tyre = await Tyre.findById(id);

//     if (!tyre) return res.status(404).json({ message: 'Tyre not found' });

//     if (status === 'refused') {
//       tyre.status = 'refused';
//       tyre.refusalInfo = {
//         name: req.body.name,
//         city: req.body.city,
//         number: req.body.number,
//         informCustomer: req.body.informCustomer,
//         tyreDisposal: req.body.tyreDisposal,
//         bilty: req.body.bilty,
//         refusedReason: req.body.refusedReason,
//         refusalImages: req.files['refusalImages']?.map((file) => file.path) || [],
//       };
//     } else if (status === 'delivered') {
//       tyre.status = 'delivered';
//       tyre.deliveryInspection = {
//         netWeight: req.body.netWeight,
//         detailsMatch: req.body.detailsMatch,
//         diff: req.body.diff,
//         tyreCuts: req.body.tyreCuts,
//         sidewallOk: req.body.sidewallOk,
//         structureOk: req.body.structureOk,
//         beadsOk: req.body.beadsOk,
//         okForRemold: req.body.okForRemold,
//         images: req.files['deliveryImages']?.map((file) => file.path) || [],
//       };
//     } else {
//       return res.status(400).json({ message: 'Invalid status' });
//     }

//     await tyre.save();
//     res.json({ success: true, message: 'Tyre delivery updated successfully.' });
//   } catch (err) {
//     console.error('submitDelivery error:', err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// };

// // 🟠 Receiving Logic
// exports.getReceivingQueue = async (req, res) => {
//   try {
//     const tyres = await Tyre.find({ status: 'delivered' });
//     res.status(200).json({ success: true, data: tyres });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to fetch receiving tyres' });
//   }
// };

// exports.updateReceivingData = async (req, res) => {
//   try {
//     const { receivedBy, receivedDate, remarks } = req.body;
//     const tyre = await Tyre.findByIdAndUpdate(
//       req.params.id,
//       { receivedBy, receivedDate, remarks, status: 'received' },
//       { new: true }
//     );
//     res.status(200).json({ success: true, data: tyre });
//   } catch (err) {
//     res.status(500).json({ success: false, message: 'Failed to update receiving info' });
//   }
// };

// // 🧠 Misc
// exports.getAllTyres = async (req, res) => {
//   try {
//     const tyres = req.query.status
//       ? await Tyre.find({ status: req.query.status })
//       : await Tyre.find();
//     res.status(200).json(tyres);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch tyre data' });
//   }
// };
