import express from "express";
import { register } from "../controller/user";



const router = express.Router(register);

router.route("/")



export default router;