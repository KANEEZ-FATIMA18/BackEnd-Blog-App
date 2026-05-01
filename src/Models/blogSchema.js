import mongoose from "mongoose";
import express from 'express'


const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 4,
        maxLength: 50,

    },
    content: {
        type: String,
        required: true,
        minLength: 4,

    },
    topics:{
    type: String,
    required: true,
    minLength:3,
    }

},
    { timestamps: true }
)


const blogModel = mongoose.model('blog', blogSchema)

export default blogModel