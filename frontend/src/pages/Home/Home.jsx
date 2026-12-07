import './Home.css';
import Categories from '../../components/Categories/Categories';
import FeatureProducts from '../../components/FeatureProducts/FeatureProducts';

function Home({
  searchTerm,
  location,
  showProductListing,
  onExploreProducts,
  minPrice,
  maxPrice,
  sortBy
}) {
  const hasActiveSearch =
    searchTerm.trim() !== '' || location.trim() !== '';

  const shouldShowProductListing =
    showProductListing || hasActiveSearch;

  return (
    <>
      {!shouldShowProductListing && (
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
                  <button
                    className="hero-primary-btn"
                    onClick={onExploreProducts}
                  >
                    Explore Products
                  </button>

                  <button className="hero-secondary-btn">
                    Start Selling
                  </button>
                </div>
              </div>
            </div>
          </section>

          <Categories />
        </>
      )}

      <FeatureProducts
        searchTerm={searchTerm}
        location={location}
        minPrice={minPrice}
        maxPrice={maxPrice}
        sortBy={sortBy}
     />
    </>
  );
}

export default Home;
