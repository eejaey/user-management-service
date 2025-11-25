import express from 'express'
import protectRoute from '../middlewares/auth.middleware'
import Controller from '../controllers/user.controller'

const router=express.Router()

router.post('/register',Controller.register)
router.post('/login',Controller.login)

// Protected Routes  
router.route('/profile')
 .get(protectRoute.Controller.getProfile)
 .put(protectRoute.Controller.modify)

router.delete('/account',protectRoute.Controller.remove)

export default router;   