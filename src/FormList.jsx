export default function FormList({projects, searchProject}) {
   
    return (
        <div>
            <h3>Form List</h3>
            <ul>
                {projects.map((project, index) => (
                    <li key={index}>
                        <h4>{project.title}</h4>
                        <p>{project.description}</p>
                    </li>
                )
                )}
            </ul>
        </div>
    )
}