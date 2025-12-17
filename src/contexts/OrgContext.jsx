import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';

// Créer le contexte
export const OrgContext = createContext({});

// Hook personnalisé pour utiliser le contexte
export const useOrg = () => useContext(OrgContext);

// Organisation par défaut (utilisée avant de charger depuis Firestore)
const defaultOrganization = {
  name: 'KAIROS GLOBAL GROUP',
  currency: 'XOF',
  timezone: 'Africa/Abidjan',
  isActive: true
};

export const OrgProvider = ({ children }) => {
  const { user } = useAuth();
  const [organization, setOrganization] = useState(defaultOrganization);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger l'organisation depuis Firestore
  useEffect(() => {
    const loadOrganization = async () => {
      if (!user) {
        setOrganization(defaultOrganization);
        setLoading(false);
        return;
      }

      try {
        // Dans un vrai scénario, nous récupérerions l'orgId depuis les claims du token
        // Pour le MVP, nous utilisons une organisation par défaut
        const orgId = 'kairos-global-group';
        const orgDoc = await getDoc(doc(db, 'organizations', orgId));

        if (orgDoc.exists()) {
          setOrganization({
            id: orgDoc.id,
            ...orgDoc.data()
          });
        } else {
          // Si l'organisation n'existe pas, utiliser les valeurs par défaut
          setOrganization({
            id: orgId,
            ...defaultOrganization,
            createdAt: new Date()
          });
        }
      } catch (err) {
        setError(err.message);
        console.error('Erreur lors du chargement de l\'organisation:', err);
      } finally {
        setLoading(false);
      }
    };

    loadOrganization();
  }, [user]);

  // Fonction pour mettre à jour l'organisation
  const updateOrganization = async (updates) => {
    try {
      setOrganization(prev => ({
        ...prev,
        ...updates
      }));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Valeur du contexte
  const value = {
    organization,
    loading,
    error,
    updateOrganization,
    orgId: organization.id || 'kairos-global-group'
  };

  return (
    <OrgContext.Provider value={value}>
      {children}
    </OrgContext.Provider>
  );
};