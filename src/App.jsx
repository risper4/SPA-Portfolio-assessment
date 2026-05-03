import { useState } from 'react'
import Form from './Form'
import FormList from './FormList'
import Header from './Header'
import Footer from './Footer'


function App() {
  
  const [projects, setProjects] = useState([])

  function addProject(newProject) {
    setProjects({...projects, newProject})
  }

  return (
    <>
      <div id='all'>
        <Header/>
        <Form addingProject = {addProject}/>
        <FormList projects = {projects}/>
      
        <Footer/>
      </div>
    </>
  )
}

export default App
