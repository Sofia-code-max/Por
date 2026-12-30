import React from 'react';
import Buttons from "./Buttons"; // 1. Imported the Buttons component

function MyProjects({ projectsForView, filteredProjects }) { // 2. Added filteredProjects prop here
  return (
    <div className="portfolio-page-wrapper">
      
      {/* 1. This displays your title banner at the top */}
      <div className="o">
        <h1>My Projects</h1>
      </div>

      {/* 3. Placed the buttons right here under the title banner */}
      <Buttons filteredProjects={filteredProjects} />

      {/* 2. This creates the dynamic horizontal row layout for your cards */}
      <div className="projects-container">
        {projectsForView?.map((element) => {
          const { id, name, description, image } = element;
          return (
            <div key={id} className="project-card">
              <img src={image} alt={name} className="pictureOfProject" />
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default MyProjects;






