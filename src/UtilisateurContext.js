import { createContext } from 'react';

// Valeur par défaut : aucun utilisateur connecté
export const UtilisateurContext = createContext({
  nom: '',
  email: '',
  connecte: false,
});