const Post = require('../models/post');

// Get all posts
const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        return res.status(200).json({
            status: 'success',
            data: posts,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};

// Get post by slug
const getPostBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const post = await Post.findOne({ slug });
        
        if (!post) {
            return res.status(404).json({
                status: 'error',
                message: 'Post not found',
            });
        }

        return res.status(200).json({
            status: 'success',
            data: post,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};

// Create new post
const createPost = async (req, res) => {
    try {
        console.log('CREATE POST - Received request body:', req.body);
        const { title, slug, description, content, image, author } = req.body;

        // Check if slug already exists
        const existingPost = await Post.findOne({ slug });
        if (existingPost) {
            console.log('Slug already exists:', slug);
            return res.status(400).json({
                status: 'error',
                message: 'Slug already exists',
            });
        }

        const newPost = new Post({
            title,
            slug,
            description,
            content,
            image,
            author,
        });

        const savedPost = await newPost.save();
        console.log('Post saved successfully:', savedPost);

        return res.status(201).json({
            status: 'success',
            message: 'Post created successfully',
            data: savedPost,
        });
    } catch (error) {
        console.error('CREATE POST ERROR:', error);
        return res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};

// Update post
const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, slug, description, content, image, author } = req.body;

        // Check if new slug conflicts with other posts
        if (slug) {
            const existingPost = await Post.findOne({ slug, _id: { $ne: id } });
            if (existingPost) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Slug already exists',
                });
            }
        }

        const updatedPost = await Post.findByIdAndUpdate(
            id,
            {
                title,
                slug,
                description,
                content,
                image,
                author,
                updatedAt: Date.now(),
            },
            { new: true }
        );

        if (!updatedPost) {
            return res.status(404).json({
                status: 'error',
                message: 'Post not found',
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Post updated successfully',
            data: updatedPost,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};

// Delete post
const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedPost = await Post.findByIdAndDelete(id);

        if (!deletedPost) {
            return res.status(404).json({
                status: 'error',
                message: 'Post not found',
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Post deleted successfully',
            data: deletedPost,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};

module.exports = {
    getAllPosts,
    getPostBySlug,
    createPost,
    updatePost,
    deletePost,
};
