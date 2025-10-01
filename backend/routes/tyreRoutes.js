// const express = require('express');
// const router = express.Router();
// const Tyre = require('../models/Tyre');

// // Create new tyre (Data Collector)
// router.post('/', async (req, res) => {
//   const tyre = new Tyre(req.body);
//   await tyre.save();
//   res.status(201).json(tyre);
// });

// // Get tyres by status (Delivery Handler & Receiving Operator)
// router.get('/', async (req, res) => {
//   const { status } = req.query;
//   const tyres = await Tyre.find({ status });
//   res.json(tyres);
// });

// // Update tyre status
// router.put('/:id/status', async (req, res) => {
//   const { status, receivedAt, inspectedAt, rejectionReason } = req.body;
//   const tyre = await Tyre.findByIdAndUpdate(
//     req.params.id,
//     { status, receivedAt, inspectedAt, rejectionReason },
//     { new: true }
//   );
//   res.json(tyre);
// });


// router.get('/pending', async (req, res) => {
//   try {
//     const tyres = await Tyre.find({ status: 'pending' });
//     res.json(tyres);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Update tyre by DeliveryHandler
// router.put('/update/:id', async (req, res) => {
//   const { handlerName, handlerRemarks, status } = req.body;

//   try {
//     const tyre = await Tyre.findById(req.params.id);
//     if (!tyre) return res.status(404).json({ message: 'Tyre not found' });

//     tyre.deliveryHandlerData = {
//       handlerName,
//       handlerRemarks,
//       updatedAt: new Date()
//     };

//     if (status) tyre.status = status;

//     await tyre.save();
//     res.json({ message: 'Tyre updated successfully' });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });


// module.exports = router;













// routes/tyreRoutes.js
// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const { 
//   createTyre,
//   getTyresByStatus,
//   updateDeliveryData,
//   updateReceivingData,
//   getDeliveryQueue,
//   getReceivingQueue
// } = require('../controller/tyreController');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'uploads/'),
//   filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
// });
// const upload = multer({ storage, limits: { files: 5 } });


// // router.get('/delivery', async (req, res) => {
// //   try {
// //     const tyres = await Tyre.find({ status: 'data_collected' });
// //     res.status(200).json(tyres);
// //   } catch (error) {
// //     res.status(500).json({ message: 'Failed to fetch tyres for delivery handler' });
// //   }
// // });


// router.patch('/:id/delivery', async (req, res) => {
//   try {
//     const { deliveredBy, remarks } = req.body;

//     const tyre = await Tyre.findByIdAndUpdate(req.params.id, {
//       deliveredBy,
//       remarks,
//       status: 'delivered'
//     }, { new: true });

//     res.status(200).json(tyre);
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to update delivery info' });
//   }
// });


// // 🟢 Data Collector – Create
// router.post('/', upload.array('images', 5), createTyre);

// // 🟡 Delivery – Queue + Update
// router.get('/delivery', getDeliveryQueue);
// router.post('/delivery/update/:id', updateDeliveryData);
// // router.get('/pending-deliveries', getPendingDeliveries);

// // 🟠 Receiving – Queue + Update
// router.get('/receiving', getReceivingQueue);
// router.post('/receiving/update/:id', updateReceivingData);

// // 🟣 Optional: Filter by any status
// router.get('/status/:status', getTyresByStatus);


// module.exports = router;





// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const {
//   createTyre,
//   getTyresByStatus,
//   updateDeliveryData,
//   updateReceivingData,
//   getDeliveryQueue,
//   getReceivingQueue,
//   getPendingTyres,
//   getAllTyres,
//   getPendingDeliveries,
//   handleDeliveryOrRefusal,
//   submitDelivery,
//   refuseTyre
// } = require('../controller/tyreController');
// const Tyre = require('../models/Tyre');

// // 🧠 Multer setup
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, 'uploads/'),
//   filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
// });
// const upload = multer({ storage, limits: { files: 5 } });

// // 🟢 Data Collection
// router.post('/', upload.array('images', 5), createTyre);


// router.get('/pending', getPendingTyres);
// router.get('/', getAllTyres);


// router.get('/pending-deliveries', getPendingDeliveries);



// // 🟡 Delivery Handler
// router.get('/delivery', getDeliveryQueue);
// router.post('/delivery/update/:id', updateDeliveryData);

// // ❌ Refuse tyre from Delivery Handler
// router.post('/delivery/refuse/:id', refuseTyre);

// // 🟠 Receiving Handler
// router.get('/receiving', getReceivingQueue);
// router.post('/receiving/update/:id', updateReceivingData);

// // 🟣 General – Get tyres by any status
// // In tyreRoutes.js or similar
// router.get('/status/:status', getTyresByStatus);




// router.patch('/:id/delivery', handleDeliveryOrRefusal);


// router.post(
//   '/delivery/submit/:id',
//   upload.fields([
//     { name: 'deliveryImages', maxCount: 5 },
//     { name: 'refusalImages', maxCount: 5 },
//   ]),
//   submitDelivery
// );


// module.exports = router;








const express = require('express');
const router = express.Router();
const multer = require('multer');

// 🔁 Import only the controller functions that actually exist
const {
  createTyre,
  getTyresByStatus,
  getAllTyres,
  submitDelivery,
  updateReceivingData
} = require('../controller/tyreController'); // ✅ Correct path: ../controllers

// 🧠 Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Ensure this folder exists: mkdir uploads
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

// Single multer instance for general uploads (e.g., tyre creation)
const upload = multer({ storage, limits: { files: 5 } });

// ———————————————————————
// 🟢 1. CREATE TYRE – Collect tyre data + images
// POST /api/tyres
// Body: FormData with fields + array of images under 'images'
router.post('/', upload.array('images', 5), createTyre);

// ———————————————————————
// 🟣 2. GET TYRES BY STATUS
// GET /api/tyres/status/data_collected
// Possible statuses: data_collected, delivered, refused, received
router.get('/status/:status', getTyresByStatus);

// ———————————————————————
// 🟩 3. GET ALL TYRES (with optional ?status=... filter)
// GET /api/tyres
// Example: GET /api/tyres?status=delivered
router.get('/', getAllTyres);

// ———————————————————————
// 🟡 4. SUBMIT DELIVERY OR REFUSAL
// POST /api/tyres/delivery/submit/:id
// Handles both delivery inspection and refusal with images
router.post(
  '/delivery/submit/:id',
  upload.fields([
    { name: 'deliveryImages', maxCount: 5 },  // sent if status = delivered
    { name: 'refusalImages', maxCount: 5 }     // sent if status = refused
  ]),
  submitDelivery
);

// ———————————————————————
// 🟠 5. UPDATE RECEIVING DATA
// POST /api/tyres/receiving/update/:id
// Called when factory receives the tyre
router.post('/receiving/update/:id', updateReceivingData);

// ———————————————————————
// 📦 Export the router
module.exports = router;