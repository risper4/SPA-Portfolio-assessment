import { useState } from 'react'
import Form from './Form'
import FormList from './FormList'
import Header from './Header'
import Footer from './Footer'
import './App.css'

function App() {
  
  const [projects, setProjects] = useState([])

  function addProject(newProject) {
    setProjects({...projects, newProject})
  }

  return (
    <>
      <Header/>

      <Form addProject = {addProject}/>
      <FormList projects = {projects}/>
      <Footer/>
    </>
  )
}

export default App
