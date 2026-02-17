// Importation de React
import React from 'react';

// Importation de ReactDOM pour le rendu dans le DOM
import ReactDOM from 'react-dom/client';

// Importation des styles globaux
import './index.css';

// Importation du composant principal
import App from './App';

/**
 * Création de la racine de l'application React
 * getElementById('root') cible la div#root dans index.html
 */
const root = ReactDOM.createRoot(document.getElementById('root'));

/**
 * Rendu de l'application dans la racine
 * StrictMode est un wrapper qui :
 * - Détecte les problèmes potentiels
 * - Active des avertissements supplémentaires en développement
 * - Double l'exécution de certaines fonctions pour détecter les effets de bord
 */
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);