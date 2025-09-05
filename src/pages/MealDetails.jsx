import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';

function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchMealDetails(id);
    }
  }, [id]);

  const fetchMealDetails = async (mealId) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch meal details');
      }
      
      const data = await response.json();
      
      if (!data.meals || data.meals.length === 0) {
        throw new Error('Meal not found');
      }
      
      setMeal(data.meals[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getIngredients = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };

  if (loading) {
    return (
      <div className="flex-1 bg-white flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[var(--brand)]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 bg-white">
        <div className="p-8">
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-700">Error: {error}</p>
            <button
              onClick={() => fetchMealDetails(id)}
              className="mt-2 bg-red-100 px-3 py-2 rounded text-red-800 hover:bg-red-200"
            >
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!meal) {
    return (
      <div className="flex-1 bg-white">
        <div className="p-8">
          
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold text-gray-600 mb-4">Meal not found</h2>
            <p className="text-gray-500">The recipe you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }

  const ingredients = getIngredients(meal);

  return (
    <div className="flex-1 bg-white">
      {/* Header (no background color) */}
      <div className="py-6 px-8 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">{meal.strMeal}</h1>
      </div>

      <div className="p-8">
        {/* Image (left) + Ingredients (right) */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Image (left) - no surrounding box */}
          <div>
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-80 object-cover"
            />
          </div>

          {/* Ingredients (right) */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* Removed category and country tags as requested */}
            <h2 className="text-xl font-bold text-gray-900 mb-4">Ingredients</h2>
            <ul className="space-y-3">
              {ingredients.map((item, index) => (
                <li key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                  <span className="font-medium text-gray-900">{item.ingredient}</span>
                  <span className="text-[var(--brand)] font-medium">{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Instructions full width */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Instructions</h2>
          <div className="prose max-w-none">
            {meal.strInstructions.split('\n').map((paragraph, index) => (
              paragraph.trim() && (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph.trim()}
                </p>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MealDetails;
