import dotenv from 'dotenv';
import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import path from 'path';
import userRoutes from './routes/userRoutes.js'
import complienceActivityRoutes from './routes/complienceActivityRoutes.js'
dotenv.config()
const app = express();

app.use(express.json())
app.use(cors())

app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));

app.use('/api/user',userRoutes)
app.use('/api/complienceactivity',complienceActivityRoutes)

connectDB()
const PORT = process.env.PORT || 3000

app.listen(PORT,"0.0.0.0",()=>{
    console.log("Server listening on " ,PORT)
})
