import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../firebase/config';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';

// Créer le contexte
export const AuthContext = createContext({});

// Hook personnalisé pour utiliser le contexte
export const useAuth = () => useContext(AuthContext);

// Mode développement - permet la connexion sans Firebase pour le développement
export const DEV_MODE = true; // Mettre à false en production
export const DEV_USER = {
  uid: 'dev-user-123',
  email: 'admin@kairos.com',
  displayName: 'Administrateur Démo',
  emailVerified: true
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [devMode] = useState(DEV_MODE);

  // Inscription d'un nouvel utilisateur
  const signup = async (email, password, userData) => {
    try {
      setError(null);
      
      if (devMode) {
        // Mode développement
        const devUser = { ...DEV_USER, email };
        setUser(devUser);
        return devUser;
      }
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      // Ici, nous pourrions ajouter des données utilisateur supplémentaires dans Firestore
      return userCredential.user;
    } catch (err) {
      setError(getFirebaseError(err.code));
      throw err;
    }
  };

  // Connexion
  const login = async (email, password) => {
    try {
      setError(null);
      
      if (devMode) {
        // Mode développement - accepte n'importe quel email/mot de passe
        console.log('Mode développement: Connexion simulée');
        const devUser = { ...DEV_USER, email };
        setUser(devUser);
        return devUser;
      }
      
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (err) {
      const errorMsg = getFirebaseError(err.code);
      setError(errorMsg);
      throw new Error(errorMsg);
    }
  };

  // Déconnexion
  const logout = async () => {
    try {
      if (devMode) {
        setUser(null);
        return;
      }
      await signOut(auth);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Traduire les erreurs Firebase en français
  const getFirebaseError = (errorCode) => {
    const errors = {
      'auth/invalid-email': 'Adresse email invalide',
      'auth/user-disabled': 'Ce compte utilisateur a été désactivé',
      'auth/user-not-found': 'Aucun utilisateur trouvé avec cet email',
      'auth/wrong-password': 'Mot de passe incorrect',
      'auth/email-already-in-use': 'Cet email est déjà utilisé',
      'auth/operation-not-allowed': 'La connexion par email/mot de passe n\'est pas activée',
      'auth/weak-password': 'Le mot de passe est trop faible',
      'auth/network-request-failed': 'Erreur réseau. Vérifiez votre connexion internet',
      'auth/too-many-requests': 'Trop de tentatives. Réessayez plus tard',
    };
    
    return errors[errorCode] || `Erreur: ${errorCode}`;
  };

  // Écouter les changements d'état d'authentification
  useEffect(() => {
    if (devMode) {
      // Mode développement - simuler un chargement puis définir l'utilisateur dev
      setTimeout(() => {
        setUser(DEV_USER);
        setLoading(false);
      }, 1000);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, [devMode]);

  // Valeur du contexte
  const value = {
    user,
    loading,
    error,
    signup,
    login,
    logout,
    isAuthenticated: !!user,
    devMode
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};