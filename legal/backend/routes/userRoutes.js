import express from 'express';
import { createUser, loginUser } from '../controller/userController.js';

const router = express.Router();

 router.post('/create',createUser)
 router.post('/login',loginUser)

 export default router