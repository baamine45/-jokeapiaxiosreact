// Importation de la bibliothèque axios pour effectuer des requêtes HTTP
import axios from 'axios';

// URL de base de l'API de blagues que nous allons utiliser
const JOKE_API_URL = 'https://v2.jokeapi.dev/joke/Any';

/**
 * Fonction asynchrone pour récupérer une blague aléatoire
 * @returns {Promise} - Retourne une promesse avec les données de la blague
 */
export const getRandomJoke = async () => {
  try {
    // Effectue une requête GET vers l'endpoint /random_joke
    const response = await axios.get(`${JOKE_API_URL}/random_joke`);
    
    // Retourne uniquement les données de la réponse (pas les headers, status, etc.)
    return response.data;
  } catch (error) {
    // En cas d'erreur (ex: problème réseau), on affiche l'erreur dans la console
    console.error('Erreur lors de la récupération de la blague:', error);
    
    // On relance l'erreur pour que le composant puisse la gérer
    throw error;
  }
};

/**
 * Fonction asynchrone pour récupérer plusieurs blagues aléatoires
 * @param {number} count - Nombre de blagues à récupérer (par défaut 10)
 * @returns {Promise} - Retourne une promesse avec un tableau de blagues
 */
export const getRandomJokes = async (count = 10) => {
  try {
    // L'API retourne toujours 10 blagues avec cet endpoint
    const response = await axios.get(`${JOKE_API_URL}/random_ten`);
    
    // On utilise slice() pour ne retourner que le nombre demandé de blagues
    // slice(0, count) retourne les éléments de l'index 0 jusqu'à count (non inclus)
    return response.data.slice(0, count);
  } catch (error) {
    console.error('Erreur lors de la récupération des blagues:', error);
    throw error;
  }
};

/**
 * Fonction asynchrone pour récupérer des blagues par catégorie/type
 * @param {string} type - Le type de blague (ex: "general", "programming", etc.)
 * @returns {Promise} - Retourne une promesse avec un tableau de blagues du type spécifié
 */
export const getJokesByType = async (type) => {
  try {
    // Effectue une requête GET en incluant le type dans l'URL
    const response = await axios.get(`${JOKE_API_URL}/jokes/${type}/ten`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des blagues par type:', error);
    throw error;
  }
};