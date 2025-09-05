import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import MealCard from '../components/MealCard';

function Category() {
  const { categoryName } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (categoryName) {
      fetchMealsByCategory(categoryName);
    }
  }, [categoryName]);

  const fetchMealsByCategory = async (category) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch meals by category');
      }
      
      const data = await response.json();
      
      if (!data.meals || data.meals.length === 0) {
        throw new Error(`No meals found in category "${category}"`);
      }
      
      setMeals(data.meals);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 bg-white">
        {/* Header (no background color) */
        }
        <div className="py-6 px-8 border-b border-gray-200">
          <Link 
            to="/" 
            className="inline-flex items-center text-gray-900 hover:opacity-70 mb-4 font-medium"
          >
            <HiArrowLeft className="mr-2" />
            Back to Home
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{categoryName} Recipes</h1>
        </div>

        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[var(--brand)]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 bg-white">
        {/* Header (no background color) */}
        <div className="py-6 px-8 border-b border-gray-200">
          <Link 
            to="/" 
            className="inline-flex items-center text-gray-900 hover:opacity-70 mb-4 font-medium"
          >
            <HiArrowLeft className="mr-2" />
            Back to Home
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{categoryName} Recipes</h1>
        </div>

        <div className="p-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-700">Error: {error}</p>
            <button
              onClick={() => fetchMealsByCategory(categoryName)}
              className="mt-2 bg-red-100 px-3 py-2 rounded text-red-800 hover:bg-red-200"
            >
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white">
      {/* Header (no background color) */}
      <div className="py-6 px-8 border-b border-gray-200">
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-900 hover:opacity-70 mb-4 font-medium"
        >
          <HiArrowLeft className="mr-2" />
          Back to Home
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">{categoryName} Recipes</h1>
        <p className="text-gray-600 mt-2">
          Discover {meals.length} delicious {categoryName.toLowerCase()} recipes
        </p>
      </div>

      {/* Main Content Area */}
      <div className="p-8">
        {/* Meals Grid */}
        {meals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}

        {/* No Results */}
        {meals.length === 0 && !loading && !error && (
          <div className="text-center py-16">
            <p className="text-gray-500">No meals found in this category.</p>
            <Link to="/">
              <button className="mt-4 bg-[var(--brand)] text-white px-6 py-2 rounded-lg hover:opacity-90 transition-colors">
                Browse All Categories
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Category;
