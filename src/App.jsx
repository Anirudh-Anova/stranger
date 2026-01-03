import Navbar from "./components/Navbar.jsx";
import Banner from "./components/Banner.jsx";
import Row from "./components/Row.jsx";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      <Row title="Trending Now" />
      <Row title="Top Rated" />
      <Row title="Netflix Originals" />
    </div>
  );
}

export default App;
