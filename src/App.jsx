import { useState } from 'react'
import Form from './Form'
import FormList from './FormList'
import './App.css'

function App() {
  
  const [projects, setProjects] = useState([])

  function addProject(newProject) {
    setProjects({...projects, newProject})
  }

  return (
    <>
      

      <Form addProject = {addProject}/>
      <FormList projects = {projects}/>
    </>
  )
}

export default App
