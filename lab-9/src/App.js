import React, { useState } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = '2b4c40a4e5cb4e8098c010841e2f925f';

  const searchRecipes = async () => {
    if (!query.trim()) {
      setError('Please enter a search term');
      return;
    }

    setLoading(true);
    setError('');
    setSelectedRecipe(null);

    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}`
      );
      const data = await response.json();
      setRecipes(data.results || []);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch recipes. Please check your API key.');
      setLoading(false);
    }
  };

  const getRecipeDetails = async (id) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
      );
      const data = await response.json();
      setSelectedRecipe(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch recipe details');
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchRecipes();
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#2c3e50', color: 'white', padding: '20px', textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '32px' }}>Recipe Finder</h1>
        <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>Search for delicious recipes</p>
      </div>

      {/* Search Section */}
      <div style={{ maxWidth: '800px', margin: '30px auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search for recipes (e.g., pasta, chicken, salad)"
            style={{
              flex: 1,
              padding: '12px 16px',
              fontSize: '16px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              outline: 'none'
            }}
          />
          <button
            onClick={searchRecipes}
            style={{
              padding: '12px 30px',
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Search
          </button>
        </div>

        {error && (
          <div style={{ padding: '15px', backgroundColor: '#e74c3c', color: 'white', borderRadius: '8px', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px', fontSize: '18px', color: '#666' }}>
            Loading...
          </div>
        )}

        {/* Recipe Details View */}
        {selectedRecipe && !loading && (
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <button
              onClick={() => setSelectedRecipe(null)}
              style={{
                padding: '8px 16px',
                backgroundColor: '#95a5a6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                marginBottom: '20px'
              }}
            >
              ← Back to Results
            </button>

            <h2 style={{ fontSize: '28px', marginBottom: '20px', color: '#2c3e50' }}>{selectedRecipe.title}</h2>

            {selectedRecipe.image && (
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                style={{ width: '100%', maxWidth: '500px', borderRadius: '12px', marginBottom: '20px' }}
              />
            )}

            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '22px', marginBottom: '10px', color: '#34495e' }}>Ingredients:</h3>
              <ul style={{ lineHeight: '1.8', paddingLeft: '20px' }}>
                {selectedRecipe.extendedIngredients?.map((ing, index) => (
                  <li key={index}>{ing.original}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '22px', marginBottom: '10px', color: '#34495e' }}>Instructions:</h3>
              <div
                style={{ lineHeight: '1.8' }}
                dangerouslySetInnerHTML={{ __html: selectedRecipe.instructions || 'No instructions available' }}
              />
            </div>

            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#ecf0f1', borderRadius: '8px' }}>
              <p><strong>Ready in:</strong> {selectedRecipe.readyInMinutes} minutes</p>
              <p><strong>Servings:</strong> {selectedRecipe.servings}</p>
            </div>
          </div>
        )}

        {/* Recipe Cards Grid */}
        {!selectedRecipe && recipes.length > 0 && !loading && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => getRecipeDetails(recipe.id)}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  transition: 'transform 0.2s',
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {recipe.image && (
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  />
                )}
                <div style={{ padding: '15px' }}>
                  <h3 style={{ fontSize: '18px', margin: 0, color: '#2c3e50' }}>{recipe.title}</h3>
                </div>
              </div>
            ))}
          </div>
        )}

        {!selectedRecipe && recipes.length === 0 && !loading && query && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            No recipes found. Try a different search term.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;