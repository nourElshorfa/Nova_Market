import  { connect } from "mongoose";

export const dbConnection = connect("mongodb://127.0.0.1:27017/freshcart")
.then(() => console.log("Database connected"))
.catch((err) => console.log(err));