import { supabase } from "@/src/utils/client"
import { FormEvent } from "react"
import { redirect } from "next/navigation"


export async function signIn(email: string, password: string) {
    const {error: signInError} = await supabase.auth.signInWithPassword({email, password})

    if (signInError) {
        console.log("Error signing in: ", signInError.message)
        redirect("/error")
    }
    redirect("/dashboard")
}

export async function signUp(email: string, password: string) {
    const {error: signUpError} = await supabase.auth.signUp({email, password})

    if (signUpError) {
        console.log("Error signing up: ", signUpError.message)
        redirect("/error")
    }
    redirect("/dashboard")
}