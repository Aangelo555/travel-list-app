export default function Stats({ items }) {
  const numItems = items.length;
  const numsPacked = items.filter((item) => item.packed).length;
  const percentage =
    numItems === 0 ? 0 : Math.round((numsPacked / numItems) * 100);

  return (
    <footer className="stats">
      <p className="stats-label">Packed</p>
      <p className="stats-number">{percentage}%</p>

      {/* progress bar fills up as you pack */}
      <div className="progress">
        <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
      </div>

      <em>
        {percentage === 100
          ? "You got everything! Ready to go ✈️"
          : `You have ${numItems} items in the list. You already packed ${numsPacked} (${percentage}%).`}
      </em>
    </footer>
  );
}