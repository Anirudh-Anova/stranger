import "./Banner.css";

function Banner() {
  return (
    <header className="banner">
      <div className="banner-content">
        <h1>Unlimited movies, TV shows and more</h1>
        <p>Watch anywhere. Cancel anytime.</p>

        <div className="banner-buttons">
          <button>Play</button>
          <button>My List</button>
        </div>
      </div>
      <div className="banner-fade" />
    </header>
  );
}

export default Banner;
