import { useEffect, useState } from 'react'
import Form from './Form'
import FormList from './FormList'
import Header from './Header'
import Footer from './Footer'
import Hero from './Hero'
import Contact from './Contact'


function App() {
  
  const [projects, setProjects] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch ('http://localhost:3000/projects')
    .then((response) => {
      if(!response.ok){
        throw new Error('Error occurred')
      }else{
        return response.json()
      }
    })
    .then((data) => setProjects(data))
    .catch((error) => console.log(error))
  })


  function addProject(newProject) {
    setProjects([...projects, newProject])
  }

  const filteredProjects = projects.filter((project) => {
    return project.title.toLowerCase().includes(query.toLowerCase())
  })

  return (
    <>
      <div id='all'>
        <Header/>
        <Hero/>
        <Form addingProject = {addProject} query = {query} setQuery = {setQuery}/>
        <FormList projects = {filteredProjects} />
        <Contact/>
        <Footer/>
      </div>
    </>
  )
}

export default App
