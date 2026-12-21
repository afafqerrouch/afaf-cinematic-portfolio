// ProjectStack: de projectkaarten als stapel (laptop en desktop).
// Elke kaart blijft plakken terwijl de volgende erover schuift.
import ScrollStack from './ScrollStack';
import ScrollStackItem from './ScrollStackItem';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

function ProjectStack() {
  return (
    <ScrollStack
      itemDistance={20}
      itemScale={0.035}
      itemStackDistance={28}
      stackPosition="15%"
      scaleEndPosition="6%"
      baseScale={0.88}
      useWindowScroll={true}
    >
      {projects.map((project) => (
        <ScrollStackItem key={project.title}>
          <ProjectCard project={project} />
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}

export default ProjectStack;
