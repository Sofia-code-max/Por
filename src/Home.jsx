import { useState } from "react";
import Contacts from "./Contact";
import Buttons from "./Buttons";
import './index.css'
import MyExperience from "./MyExperience";
import MyProjects from "./MyProjects";
import myPhoto from "./assets/my.png"; 
import { data } from './data'
 
function Home(){

  const [projects , setProjects] = useState(data);

  const chosenProjects = (category) => {
    if (category === "All") {
      setProjects(data);
    } else {
      const newProjects = data.filter(element => element.searchTerm.includes(category));
      setProjects(newProjects);
    }
  };
  
  return (
    <div>
      <div className="header">
        <img src={myPhoto} alt="logo" width="400px" className="img" />
        <div className="text-container">
          <p className="intro-text">
            I'm Sofia Katseli, a software developer <br /> 
            focused on crafting clean & user-friendly experiences
          </p>
        </div>
      </div>

      <MyExperience />
      <MyProjects projectsForView={projects} filteredProjects={chosenProjects} />
      
      <Contacts />
    </div>
  )
}

export default Home;
