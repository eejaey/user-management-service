import asyncHandler from '../utils/asyncHandler';
import generateTokenAndSetCookie from '../utils/generateToken';
import UserService from '../services/user.service';

const register = asyncHandler(async(req ,res)=>{
 try{
     const created_user=await UserService.createUser(req.body);
     
     generateTokenAndSetCookie(res ,created_user._id); 

     res.status(201).json({
       id :created_user._id ,
       name :created_user.name ,
       email })
 }catch(error){
     res.status(409);
     throw error;}
});

const getUserProfile=asyncHandler(async(req ,res)=>{
 try{
     const found=await UserService.getUserById(req.user.id); 

     res.json(found); 

 }catch(error){
     res.status(404);
     throw error;}
});

const updateProfile=asyncHandler(async(req ,res)=>{
 try{
     const updated_data=await UserService.updateProfile(
          req.user.id,
          req.body );

     res.json(updated_data);

 }catch(error){
     res.status(400);
     throw error;}
});

const deleteAccount=asyncHandler(async(req ,res)=>{
 try{
    
await verifyPasswordMatch(req.user.id ,req.body.password)

await Userservice.deleteAccount(req.user.id)

clearAuthCookie(res); 

res.json({message:"Account deleted successfully"})

 }catch(error){throw error}
})

// Export all handlers  
export default {
 register,
 getProfile :getter,
 modify :update,
 remove :deleteAccount,

 login // Existing method remains same   
}