process.on("uncaughtException" , (err)=> {
    console.log(err);
})

import express from 'express';
import { dbConnection } from './db/dbConnection.js';
import { bootstrap } from "./src/bootstrap.js";
import { globalError } from './src/middleware/globalError.js';
import { AppError } from './src/utils/appError.js';
import 'dotenv/config'
const app = express();
const port = 3000;



app.use(express.json());
app.use(express.static("uploads"))
// app.use(express.urlencoded({ extended: true }));
bootstrap(app);






app.get(/(.*)/, (req, res, next) => {
  next(new AppError(`route not found ${req.originalUrl}` , 404));
});


app.use(globalError);


app.listen(port, () => console.log(`Server running on port ${port}`));




