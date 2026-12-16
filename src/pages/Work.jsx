import ProjectCard from '../components/ProjectCard'
import projects from '../data/project'

function Work() {
return (
         <div class="bg-[#90D5FF]">
    <div className="p-8">
        <h2 className="text-3xl font-bold">Work</h2>
        <div className="grid grid-cols-2 gap-6">
        {projects.map(project => (
          <ProjectCard
            key={project.title}
            title={project.title}
            date={project.date}
            description={project.description}
            image={project.image}
            repo={project.repo}
          />
        ))}
      </div>

    </div>
    </div>
  )
}

export default Work
