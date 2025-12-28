"use client"

import { supabase } from "@/src/utils/client"
import { useEffect } from "react"
import { Inbox } from "lucide-react";
import EnrolmentRequestCard from "@/src/components/EnrolmentRequestCard";



export default function Dashboard() {

    const fetchTasks = async () => {
        const { error, data } = await supabase.from("tasks").select("*").order("created_at", {ascending: true})
        if (error) {
            console.log("Error reading tasks: ", error.message)
            return
        }
        console.log(data)
    }
    useEffect(() => {
        fetchTasks()
    }, [])
    return (
        <div className="bg-gray-50 min-h-screen p-6">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg mt-6">
                    <div className="flex items-center gap-4 p-6 pb-0">
                        <Inbox className="h-5 w-5 text-gray-600" aria-hidden />
                        <div className="flex flex-col">
                            <h5 className="text-gray-900 font-bold text-lg">Enrolment Requests</h5>
                            <p className="text-gray-500 text-sm">Awaiting review</p>
                        </div>
                    </div>
                    <div className="p-6 space-y-4">
                        <EnrolmentRequestCard title="test" description="hi"/>
                        <EnrolmentRequestCard title="test" description="hi"/>
                        <EnrolmentRequestCard title="test" description="hi"/>
                        <EnrolmentRequestCard title="test" description="hi"/>
                        <EnrolmentRequestCard title="test" description="hi"/>
                        <EnrolmentRequestCard title="test" description="hi"/>
                    </div>
                    
                </div>
            </div>
        </div>

    )
}