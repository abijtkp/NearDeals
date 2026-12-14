import './Home.css';
import Categories from '../../components/Categories/Categories';
import FeatureProducts from '../../components/FeatureProducts/FeatureProducts';
import { useNavigate } from 'react-router-dom';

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
  
  const navigate = useNavigate();

  return (
    <>
      {!shouldShowProductListing && (
        <>
          <section className="hero">
            <div className="container hero-container">
              <div className="hero-content">
                <span className="hero-tag">
                  <span className="hero-tag-dot"></span>
                  Your local marketplace
                </span>

                <h1>
                  Find great deals.
                  <span> Right around you.</span>
                </h1>

                <p>
                  Discover amazing products in your neighbourhood.
                  Buy what you love, sell what you no longer need,
                  and make local connections.
                </p>

                <div className="hero-actions">
                  <button
                    className="hero-primary-btn"
                    onClick={onExploreProducts}
                  >
                    Explore Products
                    <span aria-hidden="true"> →</span>
                  </button>

                  <button
                    className="hero-secondary-btn"
                    onClick={() => navigate('/add-product')}
                  >
                    Start Selling
                  </button>
                  
                </div>

                <div className="hero-trust">
                  <span>Buy locally</span>
                  <span className="hero-trust-divider"></span>
                  <span>Sell easily</span>
                  <span className="hero-trust-divider"></span>
                  <span>Discover more</span>
                </div>
              </div>

              <div className="hero-visual" aria-hidden="true">
                <div className="hero-visual-glow"></div>

                <div className="hero-orbit hero-orbit-one"></div>
                <div className="hero-orbit hero-orbit-two"></div>

                <div className="hero-showcase">
                  <div className="showcase-top">
                    <span className="showcase-indicator"></span>
                    <span>NEARBY FINDS</span>
                    <span className="showcase-menu">•••</span>
                  </div>

                  <div className="showcase-art">
                    <div className="showcase-art-circle">
                      <div className="showcase-art-inner">
                        <span>✦</span>
                      </div>
                    </div>
                    <div className="showcase-art-sparkle sparkle-one">✦</div>
                    <div className="showcase-art-sparkle sparkle-two">✧</div>
                  </div>

                  <div className="showcase-bottom">
                    <div>
                      <span className="showcase-caption">
                        GOOD FINDS, CLOSE BY
                      </span>
                      <h3>Something great is nearby.</h3>
                    </div>
                    <div className="showcase-arrow">↗</div>
                  </div>
                </div>

                <div className="hero-floating-card floating-card-top">
                  <span className="floating-icon">⌖</span>
                  <div>
                    <strong>Near you</strong>
                    <span>Discover local finds</span>
                  </div>
                </div>

                <div className="hero-floating-card floating-card-bottom">
                  <span className="floating-icon floating-icon-blue">✦</span>
                  <div>
                    <strong>Buy. Sell. Connect.</strong>
                    <span>All in one place</span>
                  </div>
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
