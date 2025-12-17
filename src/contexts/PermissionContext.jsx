import React, { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

// Créer le contexte
export const PermissionContext = createContext({});

// Hook personnalisé pour utiliser le contexte
export const usePermission = () => useContext(PermissionContext);

// Rôles disponibles
export const ROLES = {
  ADMIN: 'ADMIN',
  ASSISTANT: 'ASSISTANT',
  VIEWER: 'VIEWER'
};

// Permissions par rôle
const rolePermissions = {
  [ROLES.ADMIN]: {
    canView: true,
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canManageUsers: true,
    canManageSettings: true,
    canViewReports: true,
    canExport: true
  },
  [ROLES.ASSISTANT]: {
    canView: true,
    canCreate: true,
    canEdit: true,
    canDelete: false,
    canManageUsers: false,
    canManageSettings: false,
    canViewReports: true,
    canExport: false
  },
  [ROLES.VIEWER]: {
    canView: true,
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canManageUsers: false,
    canManageSettings: false,
    canViewReports: true,
    canExport: false
  }
};

// Rôle par défaut (pour le développement)
const DEFAULT_ROLE = ROLES.ADMIN;

export const PermissionProvider = ({ children }) => {
  const { user } = useAuth();

  // Dans un vrai scénario, nous récupérerions le rôle depuis Firestore
  // Pour le MVP, nous utilisons un rôle par défaut
  const getUserRole = () => {
    if (!user) return null;
    
    // Ici, nous pourrions récupérer le rôle depuis les claims du token
    // ou depuis le document utilisateur dans Firestore
    // Pour le moment, retourner le rôle par défaut
    return DEFAULT_ROLE;
  };

  const userRole = getUserRole();
  const permissions = userRole ? rolePermissions[userRole] : {};

  // Fonction utilitaire pour vérifier les permissions
  const hasPermission = (permission) => {
    if (!userRole) return false;
    return permissions[permission] || false;
  };

  // Vérifier si l'utilisateur a au moins un des rôles spécifiés
  const hasAnyRole = (...roles) => {
    if (!userRole) return false;
    return roles.includes(userRole);
  };

  // Valeur du contexte
  const value = {
    userRole,
    permissions,
    hasPermission,
    hasAnyRole,
    ROLES
  };

  return (
    <PermissionContext.Provider value={value}>
      {children}
    </PermissionContext.Provider>
  );
};