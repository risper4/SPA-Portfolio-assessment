import { useState } from "react";

export default function Form({addingProject, query, setQuery}) {
    const [formData, setFormData] = useState({title : '', description : ''})

    function handleChange(){
        setFormData({...formData, [event.target.name]:event.target.value})
    }

    function handleSubmit(event){
        event.preventDefault()
        addingProject(formData)
        setFormData({title : '', description : ''})
    }

    function handleQuery(event) {
        setQuery(event.target.value)
    }


    return (
        <>
        <div>
            <h2><a href="Projects">Projects</a></h2>
            <h3>Add project</h3>
            <div>
                <input 
                   type="text" 
                   placeholder="Search project"
                   name="query"
                   value={query}
                   onChange={handleChange}
                />
            </div>
            <form onSubmit={handleSubmit} className="frm">
                 <label>Title:
                    <input 
                       type = "text" 
                       name = 'title'
                       value = {formData.title}
                       onChange = {handleChange}
                 />
                 </label>
                 
                 <br/>
                 <label>Description:
                    <textarea
                       type = "text"
                       name = "description"
                       value = {formData.description}
                       onChange = {handleChange}
                       rows={5}
                 />
                 </label>
                 
                 <br/>
                <button type="submit" className="btn">Submit</button>
            </form>
           

        </div>
            
            
        </>
    )
}