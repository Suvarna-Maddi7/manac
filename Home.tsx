import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      {/* your existing home content */}

      <Link to="/courses" className="view-all-link">
        View More Courses →
      </Link>

    </div>
  );
};

export default Home;
