import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import MealCard from '../components/MealCard';

function Home() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Beef');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const location = useLocation();

  useEffect(() => {
    fetchCategories();
    fetchMealsByCategory('Beef'); // Default to Beef category
  }, []);

  // Respond to sidebar "All Meals" action by checking the query string
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has('all')) {
      fetchMealsByCategory('Beef');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const fetchCategories = async () => {
    try {
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
      const data = await response.json();
      if (data.categories) {
        // Get the main categories that match the screenshot
        const mainCategories = ['Beef', 'Breakfast', 'Chicken', 'Dessert', 'Goat', 'Lamb', 'Miscellaneous', 'Pasta', 'Pork', 'Seafood', 'Side', 'Starter', 'Vegan', 'Vegetarian'];
        setCategories(mainCategories);
      }
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const fetchMealsByCategory = async (category) => {
    try {
      setLoading(true);
      setError(null);
      setSelectedCategory(category);
      
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch meals');
      }
      
      const data = await response.json();
      setMeals(data.meals || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-white">
      {/* Header (no background color) */}
      <div className="py-6 px-8 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Learn, Cook, Eat Your Food</h1>
      </div>

      {/* Category Filter Buttons */}
      <div className="bg-gray-100 py-4 px-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => fetchMealsByCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-[var(--brand)] text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-8">
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--brand)]"></div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-700">Error: {error}</p>
            <button
              onClick={() => fetchMealsByCategory(selectedCategory)}
              className="mt-2 bg-red-100 px-3 py-1 rounded text-red-800 hover:bg-red-200"
            >
              Try again
            </button>
          </div>
        )}

        {/* Meals Grid */}
        {!loading && meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && meals.length === 0 && !error && (
          <div className="text-center py-16">
            <p className="text-gray-500">No meals found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
