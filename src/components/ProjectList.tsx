// ProjectList: de projectkaarten onder elkaar (gsm en tablet).
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

function ProjectList() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>
  );
}

export default ProjectList;
