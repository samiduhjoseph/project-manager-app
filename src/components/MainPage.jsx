import { useState, useRef } from "react"

import projectImg from "../assets/no-projects.png"
import InputForm from "./InputForm"
import Project from "./Project"

export default function MainPage({setForm, form, isSaved, setIsSaved, selectedProject}){
    // const [formItems, setFormItems] = useState([])
    // const [isSaved, setIsSaved] = useState(false)

    const titleRef = useRef()
    const descriptionRef = useRef()
    const dateRef = useRef()
    function saveForm(){
        setIsSaved(true)
        setForm((prevForm)=>[...prevForm, {title: titleRef.current.value,
            description: descriptionRef.current.value,
            date: dateRef.current.value,
            todoTasks:[],
        }])
    }
    return(
        <div className="my-8 flex gap-8 flex-1 items-center justify-center relative">
            {/* {!isSaved  && <NoProject></NoProject>} */}
            {isSaved? null: <InputForm titleRef={titleRef} descRef={descriptionRef} dateRef = {dateRef} onSave={saveForm}/>}
            {isSaved && <Project form={form} selectedProject={selectedProject} setForm={setForm}/>  }
        </div>
        
        // {<InputForm}
    )
}

function NoProject(){
    return(
            <div className="">
            <img src={projectImg} alt="" className="w-16 h-16 object-contain mx-auto"/>
            <h2 className="text-xl font-bold text-stone-700 my-4">No project selected</h2>
            <p className="text-stone-600 mb-4">select a project, or get started with a new one</p>
            <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" >create new project</button>
            </div>
    )
}