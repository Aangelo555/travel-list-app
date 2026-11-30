// places shown in the moving strip
const places = ["Tokyo", "Bali", "Paris", "Seoul", "Bangkok", "Iceland", "New York", "Sydney"];

export default function Logo() {
  return (
    <header className="hero">
      <h1>My Travel List</h1>
      <p className="subtitle">Passport, charger, that one adapter you always forget. Write it down here so you don't.</p>

      {/* list is doubled so the loop looks seamless */}
      <div className="ticker">
        <div className="ticker-track">
          {[...places, ...places].map((place, i) => (
            <span key={i}>{place}</span>
          ))}
        </div>
      </div>
    </header>
  );
}