// Importation de React et des hooks nécessaires
import React, { useState, useEffect } from 'react';
import './App.css';

// Importation de nos composants personnalisés
import JokeCard from './components/JokeCard';
import JokeList from './components/JokeList';

// Importation des fonctions du service API
import { getRandomJoke, getRandomJokes } from './services/JokeService';
/**
 * Composant principal de l'application
 * Gère l'état global et orchestre l'affichage des blagues
 */
function App() {
  // ============ ÉTATS (STATE) ============
  
  // État pour stocker la blague actuelle (mode carte unique)
  // null au départ car aucune blague n'est chargée
  const [currentJoke, setCurrentJoke] = useState(null);
  
  // État pour stocker la liste de blagues (mode liste)
  // Tableau vide au départ
  const [jokesList, setJokesList] = useState([]);
  
  // État pour gérer l'indicateur de chargement
  // false = pas de chargement, true = chargement en cours
  const [loading, setLoading] = useState(false);
  
  // État pour stocker les messages d'erreur
  // null = pas d'erreur, sinon contient le message d'erreur
  const [error, setError] = useState(null);
  
  // État pour gérer la vue active ('single' ou 'list')
  // 'single' = affichage d'une seule blague
  // 'list' = affichage d'une liste de blagues
  const [view, setView] = useState('single');

  // ============ EFFET AU MONTAGE DU COMPOSANT ============
  
  /**
   * useEffect avec un tableau de dépendances vide []
   * S'exécute UNE SEULE FOIS au montage du composant
   * Permet de charger une blague dès le démarrage de l'app
   */
  useEffect(() => {
    fetchRandomJoke();
  }, []); // [] = pas de dépendances = exécution unique

  // ============ FONCTIONS ============
  
  /**
   * Fonction asynchrone pour récupérer une blague aléatoire
   * Met à jour l'état currentJoke avec la nouvelle blague
   */
  const fetchRandomJoke = async () => {
    // On active l'indicateur de chargement
    setLoading(true);
    
    // On réinitialise les erreurs précédentes
    setError(null);
    
    try {
      // Appel de notre service API pour obtenir une blague
      const joke = await getRandomJoke();
      
      // Mise à jour de l'état avec la nouvelle blague
      setCurrentJoke(joke);
    } catch (err) {
      // En cas d'erreur, on met à jour l'état d'erreur
      setError('Impossible de charger la blague. Réessayez !');
    } finally {
      // finally s'exécute dans tous les cas (succès ou erreur)
      // On désactive l'indicateur de chargement
      setLoading(false);
    }
  };

  /**
   * Fonction asynchrone pour récupérer plusieurs blagues
   * Met à jour l'état jokesList et change la vue en 'list'
   */
  const fetchMultipleJokes = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Appel du service pour obtenir 10 blagues
      const jokes = await getRandomJokes(10);
      
      // Mise à jour de la liste de blagues
      setJokesList(jokes);
      
      // Changement de vue vers le mode liste
      setView('list');
    } catch (err) {
      setError('Impossible de charger les blagues. Réessayez !');
    } finally {
      setLoading(false);
    }
  };

  // ============ RENDU JSX ============
  
  return (
    <div className="App">
      {/* En-tête de l'application */}
      <header className="App-header">
        <h1>🎪 Joke API - Générateur de Blagues</h1>
        <p>Amusez-vous avec des blagues aléatoires !</p>
      </header>

      {/* Barre de navigation avec boutons pour changer de vue */}
      <nav className="nav-buttons">
        {/* 
          Bouton "Une blague"
          - Classe 'active' conditionnelle si view === 'single'
          - Au clic, change la vue en 'single'
        */}
        <button 
          className={`nav-button ${view === 'single' ? 'active' : ''}`}
          onClick={() => setView('single')}
        >
          Une blague
        </button>
        
        {/* 
          Bouton "Plusieurs blagues"
          - Classe 'active' conditionnelle si view === 'list'
          - Au clic, charge plusieurs blagues et change la vue
        */}
        <button 
          className={`nav-button ${view === 'list' ? 'active' : ''}`}
          onClick={fetchMultipleJokes}
        >
          Plusieurs blagues
        </button>
      </nav>

      {/* Contenu principal de l'application */}
      <main className="App-main">
        {/* 
          Affichage conditionnel du message d'erreur
          && est un opérateur logique : si error est truthy, affiche le div
        */}
        {error && <div className="error-message">{error}</div>}
        
        {/* Affichage de l'indicateur de chargement si loading === true */}
        {loading && <div className="loader">Chargement... 🔄</div>}

        {/* 
          Affichage de JokeCard si :
          - pas de chargement (!loading)
          - vue === 'single'
          - currentJoke existe (pas null)
        */}
        {!loading && view === 'single' && currentJoke && (
          <JokeCard 
            joke={currentJoke} 
            onNewJoke={fetchRandomJoke} 
          />
        )}

        {/* 
          Affichage de JokeList si :
          - pas de chargement (!loading)
          - vue === 'list'
          - jokesList contient au moins une blague
        */}
        {!loading && view === 'list' && jokesList.length > 0 && (
          <JokeList jokes={jokesList} />
        )}
      </main>

      {/* Pied de page */}
      <footer className="App-footer">
        <p>Powered by Official Joke API 🚀</p>
      </footer>
    </div>
  );
}

// Export par défaut du composant App
export default App;