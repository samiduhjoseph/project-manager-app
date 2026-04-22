import { useState } from "react"
import ProjectTask from "./ProjectTask"

export default function Project({form, selectedProject, setForm}){
    const filteredProject = form.filter(formItem => formItem.title == selectedProject)

    return(
        <>
        {filteredProject.map((formItem)=>{
            return(
            <section className="self-baseline w-3xl" key={formItem.title} >
            
            <h2 className="text-4xl font-bold text-stone-700 mb-4 uppercase">{formItem.title}</h2>
            <p className="text-stone-400 mb-4">{formItem.date}</p>
            <span >{formItem.description}</span>
            <hr className="border-stone-800 my-6  "/>


            <ProjectTask form={form} setForm={setForm} selectedProject={selectedProject}/>
        </section>
            )
        })}
        </>
    )
}