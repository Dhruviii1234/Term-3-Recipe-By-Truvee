import { useState } from "react";

function RecipeCard({ recipe, image, title, details, toggleFavorite, favorite }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 w-72">
        {/* image */}
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-lg"
      />
      <h2 className="text-xl font-semibold mt-3">{title}</h2>
      <div className="flex justify-between items-center mt-3">

        {/* for showing details */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-green-600 font-medium"
        >
          {showDetails ? "Hide Details" : "Show Details"}
        </button>

        {/* for favs */}
        <button onClick={() => toggleFavorite(recipe)} className="text-xl">
          {favorite ? "❤️" : "🤍"}
        </button>
      </div>
      {/* Shows the details */}
      {showDetails && <p className="text-sm text-gray-600 mt-3">{details}</p>}
    </div>
  );
}

export default RecipeCard;
