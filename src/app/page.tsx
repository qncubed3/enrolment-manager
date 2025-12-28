"use client"

import { stringify } from "querystring";
import { supabase } from "../utils/client";
import { useState } from "react";

export default function Home() {

	interface NewTask {
		title: string
		description: string
	}

	const [newTask, setNewTask] = useState({title: "", description: ""})
	const [submitSuccess, setSubmitSuccess] = useState(false)
	const [submitError, setSubmitError] = useState(false)

	const resetStatus = () => {
		setSubmitSuccess(false)
		setSubmitError(false)
	}

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		const {error} = await supabase.from("tasks").insert(newTask).single()

		if (error) {
			console.log("Error adding task: ", error.message)
			setSubmitError(true)
			return
		}

		setNewTask({title: "", description: ""})
		setSubmitSuccess(true)
		resetStatus()
	}

	const handleChange = (field: keyof NewTask) =>
		(e: React.ChangeEvent<HTMLInputElement>) => {
			setNewTask((prev) => ({
				...prev,
				[field]: e.target.value
			}))
		}

	return (
		<form onSubmit={handleSubmit} className="flex items-center justify-center min-h-[80vh] px-4">
			<div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
				<h1>Enrolment Form</h1>
				<input 
					type="text" 
					placeholder="Title"
					className={`
						w-full 
						p-2 
						border 
						border-gray-300
						${submitSuccess ? "border-green-500" : ""} 
						${submitError ? "border-red-500" : ""} 
						rounded-md 
						shadow-sm 
						placeholder-gray-400
					`}
					onChange={handleChange("title")}
				/>
				<input 
					type="text" 
					placeholder="Description"
					className={`
						w-full 
						p-2 
						border 
						border-gray-300
						${submitSuccess ? "border-green-500" : ""} 
						${submitError ? "border-red-500" : ""} 
						rounded-md 
						shadow-sm 
						placeholder-gray-400
					`}
					onChange={handleChange("description")}
				/>
				<button
					type="submit"
					className="bg-blue-500 p-2 w-full text-white rounded-md hover:bg-blue-400 shadow-md"
				>
					Add Task
				</button>
			</div>
		</form>
	);
}
