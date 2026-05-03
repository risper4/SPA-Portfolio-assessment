import { useState } from "react";

export default function Form({addingProject}) {
    const [formData, setFormData] = useState({title : '', description : ''})

    function handleChange(){
        setFormData({...formData, [event.target.name]:event.target.value})
    }

    function handleSubmit(event){
        event.preventDefault()
        addingProject(formData)
        setFormData({title : '', description : ''})
    }


    return (
        <>
        <div>
            <h3>Add project</h3>
            <form onSubmit={handleSubmit}>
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
                    <input
                       type = "text"
                       name = "description"
                       value = {formData.description}
                       onChange = {handleChange}
                 />
                 </label>
                 
                 <br/>
                <button type="submit">Submit</button>
            </form>
        </div>
            
            
        </>
    )
}