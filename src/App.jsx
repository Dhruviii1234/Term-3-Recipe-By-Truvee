import { useEffect, useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [isVeg, setIsVeg] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [showFavs, setShowFavs] = useState(false);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.meals || []);
      });
  }, [search]);

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.idMeal === recipe.idMeal);

      if (exists) {
        return prev.filter((item) => item.idMeal !== recipe.idMeal);
      } else {
        return [...prev, recipe];
      }
    });
  };

  return (
    <>
      <SearchBar
        setSearch={setSearch}
        setIsVeg={setIsVeg}
        showFavs={showFavs}
        setShowFavs={setShowFavs}
      />
      <div className="flex flex-wrap gap-5 p-6">
        {(showFavs ? favorites : recipes)
          .filter((recipe) => {
            if (!isVeg) return true;
            return recipe.strCategory === "Vegetarian";
          })
          .map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              title={recipe.strMeal}
              image={recipe.strMealThumb}
              details={recipe.strInstructions}
              toggleFavorite={toggleFavorite}
              favorite={favorites.some((item) => item.idMeal === recipe.idMeal)}
            />
          ))}
      </div>
    </>
  );
}

export default App;
