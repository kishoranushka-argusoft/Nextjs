"use client"
import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import axios from "axios"
import { useState } from "react"



export default function LoginPage () {
    const [user, setUser] = useState({
        email : "",
        password :"",
        username :""
    })

    const onSignup = async ()=>{

    }
    return(
        <div>
            <h1 className="text-2xl  flex flex-col ">Login</h1>
            
      
<br />
            <label className="mr-5" htmlFor="email">email:</label>
            <input type="text" id="email" value={user.email} onChange={(e)=>setUser({...user, email:e.target.value})}
            placeholder="email" className="border-1 rounded-sm p-2 mt-4" />
<br />
            <label className="mr-5" htmlFor="password">password:</label>
            <input type="password" id="password" value={user.password} onChange={(e)=>setUser({...user, password:e.target.value})}
            placeholder="password" className="border-1 rounded-sm p-2 mt-4" />
            <br />
            <button className="border-1 mt-4 p-2 rounded-sm ml-2" onClick={onSignup} >Login Here</button>
            <br />
            <Link href="/signup" className="  p-2 mt-4 ml-2">Donot have an account? Signup Here</Link>
        </div>
    )
}