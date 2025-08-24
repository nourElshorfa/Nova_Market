
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer'
import { AppError } from '../utils/appError.js';

const fileupload = (folderName)=> {
    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
          cb(null, `uploads/${folderName}`)
        },
        filename: function (req, file, cb) {
        
          cb(null, uuidv4()+'-'+file.originalname)
        }
      })

      function fileFilter (req, file, cb) {

       if(file.mimetype.startsWith('image') ){
           cb(null , true)
       }else{
           cb(new AppError('Please upload only images' , 400) , false)
       }
      }
    
      const upload = multer({ storage , fileFilter })
      return upload
}

export const uploadSingleFile = (fieldName , folderName) =>  fileupload(folderName).single(fieldName)


export const uploadMultipleFiles = (arrayOfFields , folderName) =>  fileupload(folderName).fields(arrayOfFields)
