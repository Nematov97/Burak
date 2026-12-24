// const person: string = "NEO";
// const count: number = 100;
// import moment from "moment";
// const currentTime = moment().format("YYYY MM DD");
// console.log(currentTime);

//Architectural pattern: MVC, DI (Dependency Injection), MVP (EX:inson tanasidagi suyak to'liq)

//MVC = MODEL VIEW CONTROLLER

//Design pattern: MIddleware, Decorator (EX: Qo'ldagi bir bo'lak suyakchalari)

//import moment from "moment"; //const moment = require('moment);
// console.log("PORT:", process.env.PORT);
// console.log("MONGO_URL:", process.env.MONGO_URL);
// CLUSTER => DATABASE => COLLECTION => DOCUMENT
//START

import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./app";

mongoose
  .connect(process.env.MONGO_URL as string, {})
  .then((data) => {
    console.log("MongoDB connection succeed");
    const PORT = process.env.PORT ?? 3003;
    app.listen(PORT, function () {
      console.log(`The server is running successfully on port: ${PORT}`);
    });
  })
  .catch((err) => console.log("ERROR on connection MongoDB", err));
