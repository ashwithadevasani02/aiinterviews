import multer from "multer";

const storage = multer.diskStorage({

  destination: function(req, file, cb){
      cb(null, "public");
  },

  filename: function(req, file, cb){
      cb(null, Date.now() + "-" + file.originalname);
  }

});

const upload = multer({
    storage,
    limits: { fileSize : 5*1024*1024} //5mb limit
});

export default upload;