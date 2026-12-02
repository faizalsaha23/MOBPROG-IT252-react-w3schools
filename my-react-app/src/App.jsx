function App() {
  const profile = {
    name: "Faizal Saha",
    course: "BSIT Student",
    course_code: "MOBPROG-IT252",
    bio: "I am learning mobile programming and building websites with React.",
    skills: ["React", "JavaScript", "HTML", "CSS", "GitHub"],
    github: "https://github.com/faizalsaha23",
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "24px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>{profile.name}</h1>
      <h3>{profile.course}</h3>
      <p>{profile.course_code}</p>

      <h2>About Me</h2>
      <p>{profile.bio}</p>

      <h2>Skills</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {profile.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <h2>My GitHub</h2>
      <a href={profile.github}>{profile.github}</a>
    </div>
  );
}

export default App;
