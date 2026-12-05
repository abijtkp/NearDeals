
import {
  Smartphone,
  Shirt,
  Armchair,
  Car,
  Bike,
  BookOpen
} from 'lucide-react';

import './Categories.css';

const categories = [
  { id: 1, name: 'Electronics', icon: Smartphone },
  { id: 2, name: 'Fashion', icon: Shirt },
  { id: 3, name: 'Furniture', icon: Armchair },
  { id: 4, name: 'Vehicles', icon: Car },
  { id: 5, name: 'Bikes', icon: Bike },
  { id: 6, name: 'Books', icon: BookOpen }
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="container">

        <div className="section-heading">
          <div>
            <span className="section-tag">Explore</span>
            <h2>Browse Categories</h2>
            <p>Find exactly what you're looking for.</p>
          </div>
        </div>

        <div className="categories-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div className="category-card" key={category.id}>
                <div className="category-icon">
                  <Icon size={28} />
                </div>

                <h3>{category.name}</h3>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Categories;
