"use client"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

export default function ProfilePage(){
    const router = useRouter()
    const[loading, setLoading] = useState(false)
    const[data, setData] = useState("nothing")

    const Logout =async()=>{
        try {
            setLoading(true)
            await axios.get('/api/users/logout')
            console.log("Logout successful")
            router.push('/login')
            
        } catch (error:any) {
            console.log("&&&&&&&Logout Failed&&&&&&&", error.message);
        }finally{
            setLoading(false)
        }
    }

    const getUserDetails = async()=>{
        const res = await axios.get('/api/users/me')
        console.log(res.data.data.username);
        setData(res.data.data.username)
    }

    return(
        <div>
            <h1 className="text-2xl ">{loading?"processing":"Profile"}</h1>
            <h2>{data==='nothing'?"Nothing": <Link href={`/profile/${data}`}>{data}</Link>}</h2>
            <button onClick={Logout} className="bg-blue-400 mt-4 p-3 rounded-sm text-white">Logout</button>
            <button onClick={getUserDetails} className="bg-green-500 ml-4 text-white p-3 mt-4 rounded-sm">Get user Details</button>
            
        </div>
    )
}