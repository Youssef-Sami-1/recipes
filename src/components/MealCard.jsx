import { Link } from 'react-router-dom';

function MealCard({ meal }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 text-center">
      {/* Circular Image */}
      <div className="mb-4">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-gray-100"
        />
      </div>
      
      {/* Meal Name */}
      <h3 className="text-gray-800 font-medium mb-4 text-sm leading-tight min-h-[2.5rem] flex items-center justify-center">
        {meal.strMeal}
      </h3>
      
      {/* View Details Button */}
      <Link to={`/meal/${meal.idMeal}`}>
        <button className="bg-green-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-600 transition-colors w-full">
          View Details
        </button>
      </Link>
    </div>
  );
}

export default MealCard;
