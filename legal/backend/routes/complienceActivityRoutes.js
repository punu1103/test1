import express from 'express';
import multer from 'multer';
import path from 'path';
const router = express.Router();
import { createCompliencActivity,getMyComplienceActivities,updateComplienceActivity,deleteComplienceActivity, getCountWithStatus, getAllComplienceActivity, excelImport } from '../controller/complienceActivityController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const storage = multer.memoryStorage();
const upload = multer({storage})

const evidenceStorage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null, path.join("./uploads"))
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname)
    }
})

const evidenceUpload = multer({storage:evidenceStorage})

router.post("/create",authMiddleware,evidenceUpload.array("files"),createCompliencActivity)
router.get("/get",authMiddleware, getMyComplienceActivities)
router.put("/update/:id",evidenceUpload.array("files"), updateComplienceActivity),
router.put("/delete/:id",authMiddleware,deleteComplienceActivity)
router.get("/getCount",authMiddleware,getCountWithStatus)
router.get("/getAll",getAllComplienceActivity)
router.post("/importExcel",authMiddleware,upload.single("file"),excelImport)

export default router
