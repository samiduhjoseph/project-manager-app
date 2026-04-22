import { useState, useRef } from "react"

export default function ProjectTask({form, setForm, selectedProject}){
  // when you get here priscilla, i know you'll be wondering why i didn't use useContext for this prop drilling i did 🤣🤣🤣🤣🤣
const [inputValue, setInputValue] = useState('')

function setTask(e){
    setInputValue(e.target.value)
}

function addTask(projectTitle){
    setForm((prevForm)=> prevForm.map((item) => projectTitle == item.title ? {
        ...item, todoTasks:[...item.todoTasks,{todo:inputValue}]
    }: item ))
}
    return(
        <section>
            <h2 className="text-2xl font-bold text-stone-700 mb-4 uppercase">tasks</h2>
            { /*here, you'll find a way to make a mini to-do list*/} 
            <div>
                <input className="w-64 px-2 py-1 rounded-sm bg-stone-200" onChange={setTask} />
                <span className="text-stone-800 mx-4 uppercase font-semibold hover:bg-stone-400 p-1.5 rounded " onClick={()=>addTask(selectedProject)}>Add task</span>
            </div>
            <ul>
                {form.map(todoItem=>{
                    return (
                        <>
                        {todoItem.todoTasks.map(task=>{
                            return(<div key={task.todo} className="flex flex-row gap-6 justify-between bg-stone-300 my-3">
                            <li className="text-stone-800 mx-4 capitalize p-1.5 rounded ">{task.todo}</li> 
                            <button className="bg-stone-600 hover:bg-stone-900 text-stone-100 px-3 uppercase">clear</button>
                        </div>)
                        })}
                        </>
 
                    )
                } )}

            </ul>

        </section>
    )
}