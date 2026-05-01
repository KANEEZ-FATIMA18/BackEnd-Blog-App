import express, { Router } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { config } from 'dotenv';
import blogrouter from '../Routes/blogRoute.js';


const app =express()
config()
app.use(express.json())

app.use('/api/v1/blogs',blogrouter)


export default app;