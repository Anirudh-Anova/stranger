import "./Row.css";

function Row({ title }) {
  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="row-posters">
        <div className="poster"></div>
        <div className="poster"></div>
        <div className="poster"></div>
        <div className="poster"></div>
        <div className="poster"></div>
      </div>
    </div>
  );
}

export default Row;
