function Buttons({ filteredProjects }) {
  return (
    <div className="btn">
      <button className="item" onClick={() => filteredProjects("HTML")}>HTML</button>
      <button className="item" onClick={() => filteredProjects("JavaScript")}>JavaScript</button>
      <button className="item" onClick={() => filteredProjects("React")}>React</button>
      <button className="item" onClick={() => filteredProjects("Pithon")}>Pithon</button>
      <button className="item" onClick={() => filteredProjects("All")}>All</button>
    </div>
  );
}

export default Buttons;