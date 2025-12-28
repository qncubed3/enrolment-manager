"use client"
import { FormEvent, useState } from "react"
import { signIn, signUp } from "./actions"

export default function LoginPage() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [signingUp, setSigningUp] = useState(false)

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(email, password)
        signingUp? signUp(email, password) : signIn(email, password)
    }

    return (
    <div className="flex items-center justify-center min-h-[80vh]">
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
            <div className="text-center">
                <h2 className="mt-6 text-3xl font-bold text-gray-900">
                    {signingUp? "Sign up" : "Sign in"}
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                    View your enrolments and track their status
                </p>
            </div>
            
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#007FFF] focus:border-[#007FFF]"
                            placeholder="Enter your email address"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                        
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#007FFF] focus:border-[#007FFF]"
                            placeholder="Enter your password"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </div>
                
                <div className="flex items-center justify-end">
                    <div className="text-sm">
                    </div>
                </div>
                
                <div className="flex flex-col space-y-3">
                    <button
                        // type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#007FFF] hover:bg-[#0066CC] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#007FFF]"
                    >
                        {signingUp? "Sign up" : "Sign in"}
                    </button>
                    <div className="text-center">
                        <span className="text-sm text-gray-500">
                            {signingUp? "Don't have an account? " : "Already have an account? "}
                        </span>
                        <span 
                            className="text-sm text-blue-500 cursor-pointer hover:underline" 
                            onClick={() => setSigningUp(!signingUp)}
                        >
                            {signingUp? "Sign in" : "Sign up"}
                        </span>
                    </div>
                </div>
            </form>
        </div>
    </div>
    )
}