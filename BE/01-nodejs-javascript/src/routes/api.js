const express = require('express');
const { getAllPosts, getPostBySlug, createPost, updatePost, deletePost } = require('../controllers/postController');
const { registerUser, loginUser, getAllUsers } = require('../controllers/userController');

const routerAPI = express.Router();

// User routes (Auth)
routerAPI.post('/register', registerUser);
routerAPI.post('/login', loginUser);
routerAPI.get('/users', getAllUsers);

// Post routes
routerAPI.get('/posts', getAllPosts);
routerAPI.post('/posts', createPost);
routerAPI.get('/posts/:slug', getPostBySlug);
routerAPI.put('/posts/:id', updatePost);
routerAPI.delete('/posts/:id', deletePost);

module.exports = routerAPI; //export default