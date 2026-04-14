// import express from 'express';
// import {
//   applyLeave,
//   getLeaves,
//   getAllLeaves,
//   updateLeaveStatus,
//   deleteLeave
// } from '../controllers/leavecontroller.js';

// const router = express.Router();

// router.post('/apply', applyLeave);
// router.post('/add', applyLeave);
// router.get('/', getAllLeaves);
// router.get('/:employeeId', getLeaves);
// router.put('/update/:id', updateLeaveStatus);
// router.delete('/delete/:id', deleteLeave);


// export default router;
import express from 'express';
import {
  applyLeave,
  getLeaves,
  getAllLeaves,
  getLeavesByEmployeeId,
  updateLeaveStatus,
  deleteLeave
} from '../controllers/leavecontroller.js';

const router = express.Router();

router.post('/apply', applyLeave);
router.post('/add', applyLeave);
router.get('/', getAllLeaves);
router.get('/employee/:employeeId', getLeavesByEmployeeId);
router.get('/:employeeId', getLeaves);
router.put('/update/:id', updateLeaveStatus);
router.delete('/delete/:id', deleteLeave);

export default router;