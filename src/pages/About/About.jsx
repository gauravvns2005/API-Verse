import "./About.css";

const About = () => {
  return (
    <div className="about">

      <div className="about-top">
        <div className="about-left">
          <h1>About ApiVerse</h1>
          <hr />

          <p className="about-sub">A multi-API platform built with React.</p>

          <p className="abouot-para">
            ApiVerse is a modern web application created to demonstrate how
            multiple real world APIs can live together inside a single clean
            interface.
          </p>

          <p className="abouot-para">
            This project focuses heavily on frontend fundamentals including
            routing, component architecture, API fetching, filtering logic and
            responsive layouts.
          </p>

          <p className="abouot-para">
            Users can explore live weather data, browse movies, search food
            recipes, and view store products — all powered by public APIs.
          </p>
        </div>

        <div className="about-right">
          <div className="about-block">
            <h3>Features</h3>
            <hr />
            <p>Weather • Movies • Food • Store</p>
          </div>

          <div className="about-block">
            <h3>Built With</h3>
            <hr />
            <p>React JS, REST APIs, CSS</p>
          </div>

          <div className="about-block">
            <h3>Design</h3>
            <hr />
            <p>Minimal UI focused on usability</p>
          </div>

        </div>
      </div>


    </div>
  );
};

export default About;
