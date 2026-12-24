import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./routerAdmin";

/** 1-ENTRANCE **/
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/** 2-SESSIONS **/

/** 3-VIEWS **/
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/** 4-ROUTERS **/
app.use("/admin", routerAdmin); // BSSR: EJS
app.use("/", router); //Middleware Design Pattern // SPA: REACT

export default app;
