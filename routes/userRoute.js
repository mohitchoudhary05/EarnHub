const express = require('express');
const { signUp } = require('../controllers/userController');
const useRouter = express.Router();


useRouter.post('/signup' , signUp);

module.exports = useRouter