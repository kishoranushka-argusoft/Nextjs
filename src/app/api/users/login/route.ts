import {connect} from "@/dbConfig/dbConfig"
import { NextResponse, NextRequest } from "next/server"
import User from "@/models/userModel"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"

connect()

export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json()
        const { email, password} = reqBody
        console.log("++++++++++++++++++++++++++++++",reqBody);

        const user = await User.findOne({email})
        console.log(user);
        if(!user){
            return NextResponse.json({error:"user does not exist"},{status:400})
        }

        const validPassword = await bcryptjs.compare(password, user.password)
        if(!validPassword){
            return NextResponse.json({error:"Invalid password"}, {status: 400})
        }


        const tokenData = {
            id : user._id,
            username: user.username,
            email : user.email
        }

        const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!,{expiresIn:'1d'})

        const response = NextResponse.json({
            message:"Login Successful",
            success:true,
        })

        response.cookies.set("token",token,{
            httpOnly:true,
        })

        return response;

    } catch (error:any) {
        return NextResponse.json({
            error:error.message},
        {
            status: error.c
        })
    }
}