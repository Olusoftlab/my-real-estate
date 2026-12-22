import bcrypt from "bcryptjs";
import ListingModel from "../models/listingModel.js";
import User from "../models/user.model.js";
import { errorHandler } from "../utils/errorHandler.js";


export const testApi=(req,res)=>{

   res.json({message:"Api routes is working"});

}

export const updateUserController=async (req,res,next)=>{
   

    if (req.user.id !== req.params.id)return next(errorHandler(401,"cannot update another person info"))
 
    try {
 
        const updates={}
        
        const assignAll=req.body.password || req.body.email || req.body.avatar || req.body.username

       if (assignAll){
           const newPass=bcrypt.hashSync(req.body.password, 10)
           updates.password=newPass
           updates.email=req.body.email
           updates.username=req.body.username
           updates.avatar=req.body.avatar  
       }
 
   

       const updateUser=await User.findByIdAndUpdate(req.user.id, {

             $set:updates

       },{new:true}) 


       const {password, ...rest}=updateUser._doc

        return res.status(200).json({
 
            success:true,
            message:"updated successfully",
            rest
        })

    } catch (error) {
        next(error)
    }



}


export const deleteUserController=async (req,res,next)=>{

    if (req.user.id !== req.params.id)return next(errorHandler(401, "not authorised to delete user"))

     try {

         await User.findByIdAndDelete(req.params.id)

          res.clearCookie("access_token");               

          return res.status(200).json({message:"Successfully deleted user account"});

        
     } catch (error) {
        next(error)
     } 

}


export const userListingController=async (req,res,next)=>{
   
     if (req.user.id !== req.params.id )return next(errorHandler(401, "unauthorised: cannot access other user listings"))

    try{

        const getListings=await ListingModel.find({userRef:req.params.id})
       
         return res.status(200).json(getListings);

    }catch(error){

       next(error)

    }

}


export const getUserController=async (req,res,next)=>{

    try{
     
         const getUser=await User.findById(req.params.id)
       
         if (!getUser)return errorHandler(404, "user not found");
         
         const {password, ...rest}=getUser._doc

         res.status(200).json(rest)


    }catch(error){

        next(error)

    }


}