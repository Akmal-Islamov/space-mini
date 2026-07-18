import "./index.css";

const planets = [
  {
    name: "Mars",
    image:
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80",
    text: "The Red Planet is cold, rocky and full of mysteries.",
  },
  {
    name: "Earth",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
    text: "Our beautiful home and the only known planet with life.",
  },
  {
    name: "Saturn",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80",
    text: "Saturn is famous for its spectacular rings.",
  },
];

function App() {
  return (
    <div className="app">
      <section className="hero">
        <div className="overlay">
          <h1>Explore Space</h1>
          <p>Discover incredible planets and travel across the universe.</p>
          <button>Start Journey</button>
        </div>
      </section>

      <section className="cards">
        {planets.map((planet) => (
          <div className="card" key={planet.name}>
            <img src={planet.image} alt={planet.name} />
            <div className="content">
              <h2>{planet.name}</h2>
              <p>{planet.text}</p>
            </div>
          </div>
        ))}
      </section>

      <footer>
        <h3>Space Explorer</h3>
        <p>Made with React • 2026</p>
      </footer>
    </div>
  );
}

export default App;