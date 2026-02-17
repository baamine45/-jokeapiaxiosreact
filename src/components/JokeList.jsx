// Importation de React
import React from 'react';
import './JokeList.css';

/**
 * Composant JokeList - Affiche une liste de plusieurs blagues
 * @param {Object} props - Les propriétés du composant
 * @param {Array} props.jokes - Tableau d'objets blagues à afficher
 */
const JokeList = ({ jokes }) => {
  return (
    <div className="joke-list">
      {/* Titre de la section */}
      <h2>📜 Liste de blagues</h2>
      
      {/* 
        Utilisation de map() pour itérer sur le tableau de blagues
        Pour chaque blague, on crée un élément div avec ses informations
      */}
      {jokes.map((joke, index) => (
        // Chaque élément de liste doit avoir une clé unique (key)
        // On utilise joke.id s'il existe, sinon l'index du tableau
        <div key={joke.id || index} className="joke-item">
          
          {/* En-tête de chaque blague avec son numéro et son type */}
          <div className="joke-item-header">
            {/* Numéro de la blague (index + 1 car les index commencent à 0) */}
            <span className="joke-number">{index + 1}</span>
            
            {/* Badge du type de blague */}
            <span className="joke-type-badge">{joke.type}</span>
          </div>
          
          {/* Question de la blague */}
          <p className="joke-item-setup">{joke.setup}</p>
          
          {/* Réponse de la blague (directement visible dans la liste) */}
          <p className="joke-item-punchline">{joke.punchline}</p>
        </div>
      ))}
    </div>
  );
};

// Export par défaut du composant
export default JokeList;