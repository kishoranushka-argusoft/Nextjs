"use client"
import React, { useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"




export default function SignupPage () {

    const router = useRouter()

    const [user, setUser] = useState({
        username :"",
        email : "",
        password :""
    })
    const[buttonDisabled, setButtonDisabled] = useState(false)
    const[loading, setLoading] = useState(false)

    const onSignup = async ()=>{
        try {
            setLoading(true);
            const response = await axios.post('/api/users/signup',user)
            console.log("Signup Successful",response.data);
            router.push('/login')
            
        } catch (error:any) {
            console.log("Signup failed----------", error.message);
            toast.error(error.message)
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        if (user.email.length>0 && user.password.length>0){
            setButtonDisabled(false)
        }
        else{
            setButtonDisabled(true)
        }
    },[user])
    return(
        <div>
            <p className="  text-2xl flex flex-col ">{loading?"processing":"signup"}</p>
            
            <label className="mr-5" htmlFor="username">username:</label>
            <input type="text" id="username" value={user.username} onChange={(e)=>setUser({...user, username:e.target.value})}
            placeholder="username" className="border-1 rounded-sm p-2" />
            <br />
            <label className="mr-5" htmlFor="email">email:</label>
            <input type="text" id="email" value={user.email} onChange={(e)=>setUser({...user, email:e.target.value})}
            placeholder="email" className="border-1 rounded-sm p-2 mt-4" />
            <br />
            <label className="mr-5" htmlFor="password">password:</label>
            <input type="password" id="password" value={user.password} onChange={(e)=>setUser({...user, password:e.target.value})}
            placeholder="password" className="border-1 rounded-sm p-2 mt-4" />
            <br />
            <button className="border-1 mt-4 p-2 rounded-sm ml-2" onClick={onSignup} >{buttonDisabled?"No Sign up": "Sign up"}</button>
            <br />
            <Link href="/login" className="  p-2 mt-4 ml-2">Already have an account? Login Here</Link>
        </div>
    )
}