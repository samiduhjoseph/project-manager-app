export default function SideBar({setForm, form, onAddProject, setSelectedProject}){
const btnClass = 'px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-100';
function selectProject(item){
    setSelectedProject(item)
}
    return(
        <aside className=" h-screen
         px-8 py-16 bg-stone-900 text-stone-50 md:w-72">
            <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">Your project</h2>
            <button className={btnClass} onClick={onAddProject} >+ Add project</button>

            <ul>
                {form?.map((formItem)=>{
                    return(
                        <li onClick={()=>selectProject(formItem.title) } className="w-full text-left px-2 py-1 rounded-sm my-5 hover:text-stone-200 hover:bg-stone-800">{formItem.title}</li>
                    )
                })}
            </ul>
        </aside>
    )
}