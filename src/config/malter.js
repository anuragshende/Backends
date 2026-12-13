import multer from "multer";


const stroage = multer.diskStorage({
      destination:(req,file,cb)=>{
        cb(null,"uploads/")
      },
      filename:(req,file,cb)=>{
          cb(null, Date.now + "-" + file.originalname);
      }
})

const uploads = multer({storage:stroage})

export default uploads;