import data from "./CollegeBasketballTeams.json";
import "./App.css";

// Interface for TypeScript to understand the team data structure
interface TeamProps {
  school: string;
  name: string;
  city: string;
  state: string;
}

// Requirement #1: A heading section introducing the user to the site 
function Welcome() {
  return (
    <header className="header-section">
      <h1>NCAA Basketball Teams</h1>
      <p>Welcome to the March Madness directory. Below is a list of all colleges competing in NCAA Basketball.</p>
    </header>
  );
}

// Requirement #2: A team "card" component 
// Displays School Name, Mascot Name, and Location (City, State) [cite: 9, 10, 11]
function TeamCard({ school, name, city, state }: TeamProps) {
  return (
    <div className="team-card">
      <h2>{school}</h2>
      <p><strong>Mascot:</strong> {name}</p>
      <p><strong>Location:</strong> {city}, {state}</p>
    </div>
  );
}

// Requirement #3: A list of team cards that shows all the teams 
function TeamList() {
  return (
    <div className="team-list">
      {data.teams.map((singleTeam) => (
        <TeamCard 
          key={singleTeam.tid} 
          school={singleTeam.school} 
          name={singleTeam.name} 
          city={singleTeam.city} 
          state={singleTeam.state} 
        />
      ))}
    </div>
  );
}

// The main App function 
function App() {
  return (
    <div className="App">
      <Welcome />
      <TeamList />
    </div>
  );
}

export default App;
