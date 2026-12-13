import express, { json } from "express"
import uploads from "../config/malter.js";

const router = express.Router();

  router.post("/", uploads.single("image"),(req,res)=>{
      
    try 
    {
           
         const body = req.body;
         const file = req.file;

         console.log("Body:", body);
        console.log("File:", file);

        if(!file)
        {
            return res.status(400).json({
                message:"image is requried",
            })
        }

        return res.status(200).json({
             message:{
                ...body,
                image:file.path
             }
        })

    }  
    catch(error)
    {
        return res.status(500).json({
            message:"internal server error"
        })
    }
  })

  export default router


