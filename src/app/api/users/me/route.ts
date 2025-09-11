import { getDataFromToken } from "@/helper/getDataFromToken";

import User from "@/models/userModel";

import { NextResponse, NextRequest } from "next/server";

import {connect} from "@/dbConfig/dbConfig"


connect()

export async function GET(request:NextRequest){
    try {

        const userName= await getDataFromToken(request)
        const user = await User.findOne({username: userName}).select('-password')

        return NextResponse.json({
            message: "User Found",
            data: user
        })
    } catch (error:any) {
        return NextResponse.json({error:error.message}, {status:400})
    }
}


 