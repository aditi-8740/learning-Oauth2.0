import { createOAuth2Client } from "../utils/googleConfig.js";
import User from "../models/User.js";
import axios from 'axios'
import jwt from 'jsonwebtoken';

export const googleLogin = async  (req,res)=>{
    try {
        //receive the auth code from client
        const {code} = req.query; console.log(code);
        const oAuthClient2 = createOAuth2Client();
        const googleRes = await oAuthClient2.getToken(code); //again have to call google, to get google response
        oAuthClient2.setCredentials(googleRes.tokens); //we got access token in exchange of auth code

        //have to call google api to get user profile
        const userRes = await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`);

        const {id,email,name,picture} = userRes.data;

        //check if user already exists in our db, if not create new user
        let user = await User.findOne({email});
        if(!user){
            user = User.create({name,email,picture});
        }

        const token = jwt.sign({
            userId: user._id,
            name: user.name,
            email: user.email,
            picture: user.picture
        },process.env.JWT_SECRET,{expiresIn: process.env.JWT_TIMEOUT});

        return  res.status(200).json({user, token})

        
    } catch (error) {
        console.log("error in google login: ", error);
        return res.status(500).json({message: "internal server error"}); 
    }
}

// amit