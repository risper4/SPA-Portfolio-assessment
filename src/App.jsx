import { useState } from 'react'
import Form from './Form'
import FormList from './FormList'
import Header from './Header'
import Footer from './Footer'
import Hero from './Hero'
import Contact from './Contact'


function App() {
  
  const [projects, setProjects] = useState([])
  const [query, setQuery] = useState('')

  function addProject(newProject) {
    setProjects([...projects, newProject])
  }

  const filteredProjects = projects.filter((project) => {
    project.title.toLowerCase().includes(query.toLowerCase())
  })

  return (
    <>
      <div id='all'>
        <Header/>
        <Hero/>
        <Form addingProject = {addProject} query = {query} setQuery = {setQuery}/>
        <FormList projects = {projects} searchProject = {filteredProjects}/>
        <Contact/>
        <Footer/>
      </div>
    </>
  )
}

export default App
