import React from 'react';
import { usePermission } from '../../contexts/PermissionContext';

const RoleBasedAccess = ({
  children,
  requiredRole,
  requiredPermission,
  fallback = null,
  showIfHasAny = false
}) => {
  const { userRole, hasPermission, hasAnyRole } = usePermission();

  // Si aucun contrôle n'est requis, afficher les enfants
  if (!requiredRole && !requiredPermission) {
    return <>{children}</>;
  }

  let hasAccess = false;

  // Vérifier le rôle
  if (requiredRole) {
    if (Array.isArray(requiredRole)) {
      hasAccess = hasAnyRole(...requiredRole);
    } else {
      hasAccess = userRole === requiredRole;
    }
  }

  // Vérifier la permission
  if (requiredPermission) {
    if (Array.isArray(requiredPermission)) {
      hasAccess = requiredPermission.some(perm => hasPermission(perm));
    } else {
      hasAccess = hasPermission(requiredPermission);
    }
  }

  // Logique pour showIfHasAny
  if (showIfHasAny && requiredRole && Array.isArray(requiredRole)) {
    hasAccess = hasAnyRole(...requiredRole);
  }

  // Afficher les enfants si l'accès est autorisé, sinon le fallback
  return hasAccess ? <>{children}</> : <>{fallback}</>;
};

export default RoleBasedAccess;