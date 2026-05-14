import { useState } from "react";

export default function Form({ addingProject, query, setQuery, searchProject }) {
    const [formData, setFormData] = useState({ title: '', description: '' })

    function handleChange() {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    function handleSubmit(event) {
        event.preventDefault()

        fetch('http://localhost:3000/projects',
            {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(formData)
            }
        )
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Error occurred')
                } else {
                    return response.json()
                }
            })
            .then((newData) => {
                addingProject(formData)
                setFormData({title : '', description : ''})
            })
            .catch((error) => console.log(error))
    }


    return (
        <>
            <div>
                <h2><a href="Projects">Projects</a></h2>
                <div>
                    <h4>Search projects</h4>
                    <input
                        type="text"
                        placeholder="Search project"
                        name="query"
                        value={query || ''}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                </div>
                <h3>Add project</h3>
                <form onSubmit={handleSubmit} className="frm">

                    <label>Title</label>
                    <input
                        type="text"
                        name='title'
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Title"
                    />


                    <br />
                    <label>Description</label>
                    <textarea
                        type="text"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Description"
                    />


                    <br />
                    <button type="submit" className="btn">Submit</button>
                </form>


            </div>


        </>
    )
}