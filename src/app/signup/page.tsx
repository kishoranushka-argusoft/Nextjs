"use client"
import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import { useState } from "react"



export default function SignupPage () {
    const [user, setUser] = useState({
        email : "",
        password :"",
        username :""
    })

    const onSignup = async ()=>{

    }
    return(
        <div>
            <h1 className="  text-2xl flex flex-col ">Signup</h1>
            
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
            <button className="border-1 mt-4 p-2 rounded-sm ml-2" onClick={onSignup} >Signup Here</button>
            <br />
            <Link href="/login" className="  p-2 mt-4 ml-2">Already have an account? Login Here</Link>
        </div>
    )
}