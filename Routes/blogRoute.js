import mongoose from "mongoose";
import express from "express";
import { createBlog,getBlogs, getBlog, updateBlog ,deleteBlog } from "../Controllers/blogController.js";


const blogrouter= express.Router()


blogrouter.post('/blog',createBlog)
blogrouter.get('/',getBlogs)
blogrouter.get('/blog/:topics',getBlog)
blogrouter.put('/blog/:topics',updateBlog)
blogrouter.delete('/blog/:topics',deleteBlog)



export default blogrouter