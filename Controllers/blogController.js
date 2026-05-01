import mongoose from "mongoose";
import express from 'express';
import blogModel from "../src/Models/blogSchema.js";


const createBlog = async (req, res) => {
    try {

        if (!req.body.title || !req.body.content || !req.body.topics) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            })
        }
        const blog = new blogModel({
            title: req.body.title,
            content: req.body.content,
            topics: req.body.topics
        })

        await blog.save()

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            blog
        })

    } catch (error) {

        console.log('error in creating a blog', error.message);
        res.status(500).json({
            success: false,
            message: 'Error creating blog',
            error: error.message
        })

    }
}



const getBlogs = async (req, res) => {
    try {
        const blogs = await blogModel.find()
        res.status(200).json({
            success: true,
            message: 'Blogs fetched successfully',
            blogs
        })
    } catch (error) {
        console.log('error in fetching blogs', error.message);
        res.status(500).json({
            success: false,
            message: 'Error fetching blogs',
            error: error.message
        })
    }
}


const getBlog = async (req, res) => {
    try {
        const blog = await blogModel.findOne({ topics: req.params.topics })
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Blog fetched successfully',
            blog
        })
    } catch (error) {
        console.log('error in fetching blog', error.message);
        res.status(500).json({
            success: false,
            message: 'Error fetching blog',
            error: error.message
        })
    }
}


const updateBlog = async (req, res) => {
    try {
        const blog = await blogModel.findOneAndUpdate({ topics: req.params.topics }, req.body)
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Blog updated successfully',
            blog
        })
    } catch (error) {
        console.log('error in updating blog', error.message);
        res.status(500).json({
            success: false,
            message: 'Error updating blog',
            error: error.message
        })
    }
}

const deleteBlog = async (req, res) => {
    try {
        const blog = await blogModel.findOneAndDelete({ topics: req.params.topics })
        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully',
            blog
        })
    } catch (error) {
        console.log('error in deleting blog', error.message);
        res.status(500).json({
            success: false,
            message: 'Error deleting blog',
            error: error.message
        })
    }
}


export { createBlog, getBlogs , getBlog, updateBlog , deleteBlog }