// const person: string = "NEO";
// const count: number = 100;
// import moment from "moment";
// const currentTime = moment().format("YYYY MM DD");
// console.log(currentTime);

//Architectural pattern: MVC, DI (Dependency Injection), MVP (EX:inson tanasidagi suyak to'liq)

//MVC = MODEL VIEW CONTROLLER

//Design pattern: MIddleware, Decotar (EX: Qo'ldagi bir bo'lak suyakchalari)

//import moment from "moment"; //const moment = require('moment);
import dotenv from "dotenv";
dotenv.config();
// console.log("PORT:", process.env.PORT);
// console.log("MONGO_URL:", process.env.MONGO_URL);
// CLUSTER => DATABASE => COLLECTION => DOCUMENT
import mongoose from "mongoose";
mongoose
  .connect(process.env.MONGO_URL as string, {})
  .then((data) => {
    console.log("MongoDB connection succeed");
    const PORT = process.env.PORT ?? 3003;
  })
  .catch((err) => console.log("ERROR on connection MongoDB", err));
