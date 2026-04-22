import MainPage from "./components/MainPage";
import SideBar from "./components/SideBar";
import InputForm from "./components/InputForm";
import { useState } from "react";


function App() {
  const [newForm, setNewForm] = useState([])
  const [isSaved, setIsSaved] = useState(false)
  const [selectedProject, setSelectedProject] = useState('')
  function addNewProject(){
    setIsSaved(false)
  }
  return (
    <div className="flex flex-row">
      <SideBar setForm ={setNewForm} form={newForm} onAddProject={addNewProject} setSelectedProject={setSelectedProject} />
      <MainPage setForm ={setNewForm} form={newForm} isSaved={isSaved} setIsSaved={setIsSaved} selectedProject={selectedProject} />
    </div>
  );
}

export default App;
