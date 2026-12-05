import './Home.css';
import SearchBar from '../../components/SearchBar/SearchBar';
import Categories from '../../components/Categories/Categories';
import FeatureProducts from '../../components/FeatureProducts/FeatureProducts';

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-container">

          <div className="hero-content">
            <span className="hero-tag">
              Discover Local Deals
            </span>

            <h1>
              Buy and Sell
              <span> Anything Near You.</span>
            </h1>

            <p>
              Find great deals on products around you.
              Buy smarter, sell faster, and connect with
              your local community.
            </p>

            <div className="hero-actions">
              <button className="hero-primary-btn">
                Explore Products
              </button>

              <button className="hero-secondary-btn">
                Start Selling
              </button>
            </div>

            <SearchBar />

          </div>
        </div>
      </section>

      <Categories />
      <FeatureProducts />
    </>
  );
}

export default Home;
