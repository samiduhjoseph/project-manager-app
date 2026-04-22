 import { useState, useRef } from "react";
 
 const inPutClass= "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";
    const labelClass= "text-sm font-bold uppercase text-stone-500";
    const btn1Class= "w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800";
    const btn2Class= "w-full text-left px-2 py-1 rounded-sm my-1 bg-stone-800 text-stone-200 hover:text-stone-200 hover:bg-stone-800";





export default function InputForm({titleRef, descRef, dateRef, onSave}){

    return(
        <dialog open className="w-4xl flex-col gap-5 absolute open items-center justify-center inset-48 bg-none p-12">
            
            <div className=" w-48 flex self-end
             ">
                <button className={btn1Class}>Cancel</button>
                <button className={btn2Class} onClick={onSave}>Save</button>
            </div>
            <form action="">
                <div>
                    <label htmlFor="" className={labelClass}>Title</label>
                <input type="text" ref={titleRef} className={inPutClass}  />
                </div>
                <div>
                    <label htmlFor="" className={labelClass}>Description</label>
                <textarea type="text" ref={descRef} className={inPutClass} />
                </div>
                <div>
                    <label htmlFor="" className={labelClass}>Due Date</label>
                <input type="date" ref={dateRef} className={inPutClass}/>
                </div>
            </form>
        </dialog>
    )
}