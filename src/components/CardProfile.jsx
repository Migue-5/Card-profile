import { useState } from "react";

const CardProfile = () => {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };
  return (
    <div className={`card-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <button onClick={toggleTheme}>
        {darkMode ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
      </button>

      <img src="https://static.posters.cz/image/hp/106230.jpg" alt="profile" />

      <h2>Miguel Cardenas</h2>

      <p>desarrollador fullstack junior</p>

      <ul>
        habilidades
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>Git</li>
        <li>Python</li>
        <li>SQL</li>
      </ul>

      <div className="redes">
        <h3>redes sociales</h3>
        <a
          href="https://github.com/Migue-5"
          target="_blank"
          rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </div>
  );
};

export default CardProfile;
