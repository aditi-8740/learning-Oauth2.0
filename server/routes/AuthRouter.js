import express from "express";
import { googleLogin } from "../controllers/authController.js";
const router = express.Router();

router.get('/test',(req,res)=>{
    res.send("hello");
})

router.get('/google-login', googleLogin)

export default router;


//      request comes to http://localhost:8080/auth/google-login?code={code-got} from client