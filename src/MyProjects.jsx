import React from 'react';
import Buttons from "./Buttons";

function MyProjects({ projectsForView, filteredProjects }) {
  return (
    <div className="portfolio-page-wrapper">

      <div className="o">
        <h1>My Projects</h1>
      </div>

      <Buttons filteredProjects={filteredProjects} />

      <div className="projects-container">

        {projectsForView?.map((element) => {

          const {
            id,
            name,
            description,
            image,
            url,
            github
          } = element;

          return (
            <div key={id} className="project-card">

              {/* Clickable project image */}
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-image-link"
              >
                <img
                  src={image}
                  alt={name}
                  className="pictureOfProject"
                />
              </a>

              <h3>{name}</h3>

              <p>{description}</p>

              {/* Project buttons */}
              <div className="project-links">

                {url && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source Code ↗
                  </a>
                )}

              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}

export default MyProjects;








