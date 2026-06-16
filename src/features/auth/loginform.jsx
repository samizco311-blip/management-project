import { useState } from "react"
import { Lock } from "lucide-react"
import { ArrowLeft} from "lucide-react"

export default function Loginform({onLogin, onback}){
const [username, setusername] = useState("")
const [password, setpassword] = useState("")
const [error, seterror] = useState("")

const handlesubmitforform = (e) =>{
    e.preventDefault()

    const issuccess = onLogin(username, password)
    if (!issuccess){
        seterror("invalid username or password")
    }
}
    return(
        <>
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl
             border-slate-300 overflow-hidden">
                <div className="bg-blue-500 p-8 text-center">
                    <div className="">
                        <Lock className="w-8 h-8 text-white" /> <p className="text-white text-sm">Sign in to continue</p>
                    </div>
                    <h2  className="text-2xl font-bold text-slate-900 mb-1">Welcome Back</h2>
                    
                </div>
                <form action="" onSubmit={handlesubmitforform} className="p-8 space-y-6">
                    {error && (
                        <div className="text-red-600 text-center">
                            {error}
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Username</label>
                        <input type="text" placeholder="Type your username" value={username}
                        className="w-full px-4 py-3 border-slate-300 rounded-lg focus:outline-none focus:ring-2
                        focus:ring-blue-500 placeholder:ring-blue-500 " onChange={(e)=> setusername(e.target.value)} required/>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                        <input type="password" placeholder="Type your password" value={password}
                        className="w-full px-4 py-3 border-slate-300 rounded-lg focus:outline-none focus:ring-2
                        focus:ring-blue-500 " onChange={(e)=> setpassword(e.target.value)} required/>
                    </div>
                    <button type="submit" className="w-full  bg-linear-to-r
                     from-indigo-600 to-cyan-500  hover:from-cyan-600 text-white 
                     font-semibold py-3 px-4 rounded-lg transition-colors">
                        login
                    </button>
                </form>
                <div className="border-t border-slate-300 p-4 text-center bg-slate-50">
                    <button className=" bg-linear-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent 
                     " onClick={onback}> back to homepage <ArrowLeft/></button>
                </div>
            </div>
        </div>
        </>
    )
}