import axios from "axios";
import { oauth2client } from "../config/googleconfig.js";
import TryCatch from "../middlewares/TryCatch.js";
import User from "../model/user.js";
import jwt from "jsonwebtoken"
import { AuthenticatedRequest } from "../middlewares/isAuth.js";

export const loginUser = TryCatch(async(req, res) => {
    const {code} = req.body

    if(!code){
        res.status(400).json({
            message: "authorization code is required"
        })
        return
    }

    const googleRes = await oauth2client.getToken(code)
    oauth2client.setCredentials(googleRes.tokens)

    const userRes = await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`)

    const {email, name, picture} = userRes.data

    let user = await User.findOne({email})

    if(!user){
        user = await User.create({
            name,
            email,
            image: picture
        })
    }

    const token = jwt.sign({_id: user._id}, process.env.JWT_SECRET as string,{
        expiresIn: "15d"
    })

    res.json({
        message: "User logged in",
        user,
        token
    })
})

export const myProfile = TryCatch(async (req: AuthenticatedRequest, res) => {
    const user = req.user
    
})