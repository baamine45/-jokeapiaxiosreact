// Importation de React et du hook useState pour gérer l'état local
import React, { useState } from 'react';
import './JokeCard.css';

/**
 * Composant JokeCard - Affiche une seule blague avec animation de révélation
 * @param {Object} props - Les propriétés du composant
 * @param {Object} props.joke - L'objet blague contenant setup, punchline, type, id
 * @param {Function} props.onNewJoke - Fonction callback pour charger une nouvelle blague
 */
const JokeCard = ({ joke, onNewJoke }) => {
  // État local pour gérer l'affichage de la chute (punchline)
  // false = cachée, true = visible
  const [showPunchline, setShowPunchline] = useState(false);

  return (
    <div className="joke-card">
      {/* En-tête de la carte avec le type et l'ID de la blague */}
      <div className="joke-header">
        {/* Badge affichant le type de blague (ex: "general", "programming") */}
        <span className="joke-type">#{joke.type}</span>
        
        {/* Affichage de l'ID unique de la blague */}
        <span className="joke-id">ID: {joke.id}</span>
      </div>
      
      {/* Contenu principal de la blague */}
      <div className="joke-content">
        {/* Question/Setup de la blague avec un emoji */}
        <h3 className="joke-setup">🎭 {joke.setup}</h3>
        
        {/* Affichage conditionnel : si showPunchline est true, on affiche la réponse */}
        {showPunchline ? (
          // La chute (punchline) est affichée
          <p className="joke-punchline">😄 {joke.punchline}</p>
        ) : (
          // Sinon, on affiche un bouton pour révéler la réponse
          <button 
            className="reveal-button"
            // Au clic, on change l'état à true pour afficher la punchline
            onClick={() => setShowPunchline(true)}
          >
            Voir la réponse 👀
          </button>
        )}
      </div>

      {/* Section des actions (boutons) */}
      <div className="joke-actions">
        <button 
          className="new-joke-button"
          onClick={() => {
            // D'abord, on cache la punchline pour la prochaine blague
            setShowPunchline(false);
            
            // Ensuite, on appelle la fonction passée en props pour charger une nouvelle blague
            onNewJoke();
          }}
        >
          Nouvelle blague 🔄
        </button>
      </div>
    </div>
  );
};

// Export par défaut pour pouvoir importer le composant ailleurs
export default JokeCard;