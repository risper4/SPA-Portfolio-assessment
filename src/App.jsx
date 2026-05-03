import { useState } from 'react'
import Form from './Form'
import FormList from './FormList'
import Header from './Header'
import Footer from './Footer'
import Hero from './Hero'
import Contact from './Contact'


function App() {
  
  const [projects, setProjects] = useState([])

  function addProject(newProject) {
    setProjects([...projects, newProject])
  }

  return (
    <>
      <div id='all'>
        <Header/>
        <Hero/>
        <Form addingProject = {addProject} />
        <FormList projects = {projects}/>
        <Contact/>
        <Footer/>
      </div>
    </>
  )
}

export default App
