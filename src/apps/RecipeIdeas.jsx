import React, { useState } from 'react';

export default function RecipeIdeas() {
  const [ingredient, setIngredient] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchMeals = async () => {
    const trimmed = ingredient.trim();
    if (!trimmed) {
      setMeals([]);
      setError('Please enter at least one ingredient.');
      return;
    }
    setLoading(true);
    setError(null);
    setMeals([]);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(trimmed)}`
      );
      const data = await response.json();
      if (data.meals) {
        setMeals(data.meals);
      } else {
        setError('No recipes found with that ingredient.');
      }
    } catch {
      setError('Error fetching recipes. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: '0 1rem', textAlign: 'center' }}>
      <h1>Recipe Ideas</h1>
      <p>Enter ingredient(s) you have and find quick recipes!</p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: 16,
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <input
          type="text"
          placeholder="e.g. chicken, tomato"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchMeals()}
          aria-label="Ingredient input"
          style={{
            flexGrow: 1,
            minWidth: 200,
            maxWidth: 400,
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            borderRadius: 4,
            border: '1px solid #ccc',
          }}
        />
        <button
          onClick={searchMeals}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            borderRadius: 4,
            border: 'none',
            backgroundColor: '#4f46e5',
            color: 'white',
            cursor: 'pointer',
            minWidth: 100,
          }}
          aria-label="Search recipes"
        >
          Search
        </button>
      </div>

      {loading && <p>Loading recipes...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          marginTop: '1rem',
        }}
      >
        {meals.map((meal) => (
          <li
            key={meal.idMeal}
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 2px 5px rgb(0 0 0 / 0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              backgroundColor: 'white',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={() =>
              window.open(`https://www.themealdb.com/meal/${meal.idMeal}`, '_blank')
            }
            title="Click to view recipe details"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              style={{ width: '100%', display: 'block', objectFit: 'cover' }}
              loading="lazy"
            />
            <div
              style={{
                padding: '0.5rem',
                textAlign: 'center',
                fontWeight: '600',
                flexGrow: 1,
              }}
            >
              {meal.strMeal}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
