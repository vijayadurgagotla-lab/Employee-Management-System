// // // import express from 'express'
// // // import authMiddleware from '../middleware/authMiddleware.js'
// // // import { addDepartment } from '../controllers/departmentController.js'

// // // const router = express.Router()

// // // router.post('/add',authMiddleware,addDepartment)

// // // export default router
// // import express from 'express'
// // import { verifyToken } from '../middleware/authMiddleware.js'  // ✅ named import
// // import { addDepartment,getDepartment } from '../controllers/departmentController.js'

// // const router = express.Router()

// // router.post('/add', verifyToken, addDepartment)  // ✅ use verifyToken
// // router.get('/add', verifyToken, getDepartment)  
// // export default router
// import express from 'express'
// import { verifyToken } from '../middleware/authMiddleware.js'
// import { addDepartment, getDepartment,editDepartment,updateDepartment } from '../controllers/departmentController.js'


// const router = express.Router()

// router.post('/add', verifyToken, addDepartment)
// router.get('/:id', verifyToken, getDepartment)
// router.put('/:id', verifyToken, editDepartment)
// router.put('/:id', verifyToken, updateDepartment)  // ✅ make sure this exists

// export default router
import express from 'express'
import { verifyToken } from '../middleware/authMiddleware.js'
import {
  addDepartment,
  getDepartments,     // ✅ get all
  getDepartment,      // ✅ get single
  editDepartment,
  updateDepartment,
  deleteDepartment
} from '../controllers/departmentController.js'

const router = express.Router()

router.get('/', verifyToken, getDepartments)        // ✅ GET all — fixes your 404
router.post('/add', verifyToken, addDepartment)
router.get('/:id', verifyToken, getDepartment)      // GET single
router.get('/edit/:id', verifyToken, editDepartment) // GET for edit form
router.put('/:id', verifyToken, updateDepartment)   // PUT update
router.delete('/:id', verifyToken, deleteDepartment) 
export default router