// Utilitaires de formatage pour KAIROS GLOBAL GROUP

/**
 * Formate un montant en XOF (Franc CFA)
 * @param {number} amount - Montant à formater
 * @returns {string} Montant formaté
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formate une date en français
 * @param {Date|string|number} date - Date à formater
 * @param {Object} options - Options de formatage
 * @returns {string} Date formatée
 */
export const formatDate = (date, options = {}) => {
  const defaultOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  };
  
  const dateObj = date instanceof Date ? date : new Date(date);
  
  return dateObj.toLocaleDateString('fr-FR', { ...defaultOptions, ...options });
};

/**
 * Formate un numéro de téléphone
 * @param {string} phone - Numéro de téléphone
 * @returns {string} Numéro formaté
 */
export const formatPhone = (phone) => {
  if (!phone) return '';
  
  // Supprime tous les caractères non numériques
  const cleaned = phone.replace(/\D/g, '');
  
  // Format pour la Côte d'Ivoire
  if (cleaned.length === 10 && cleaned.startsWith('0')) {
    return `+225 ${cleaned.substring(1, 3)} ${cleaned.substring(3, 5)} ${cleaned.substring(5, 7)} ${cleaned.substring(7)}`;
  }
  
  // Format international
  if (cleaned.length > 10) {
    const countryCode = cleaned.substring(0, cleaned.length - 9);
    const number = cleaned.substring(cleaned.length - 9);
    return `+${countryCode} ${number.substring(0, 2)} ${number.substring(2, 4)} ${number.substring(4, 6)} ${number.substring(6)}`;
  }
  
  return phone;
};

/**
 * Formate un nom avec majuscules
 * @param {string} name - Nom à formater
 * @returns {string} Nom formaté
 */
export const formatName = (name) => {
  if (!name) return '';
  
  return name
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Génère un ID unique simple
 * @returns {string} ID unique
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Calcule le pourcentage de progression
 * @param {number} current - Valeur actuelle
 * @param {number} total - Valeur totale
 * @returns {number} Pourcentage (0-100)
 */
export const calculatePercentage = (current, total) => {
  if (total === 0) return 0;
  return Math.min(100, (current / total) * 100);
};

/**
 * Formate la durée en jours/heures
 * @param {number} hours - Nombre d'heures
 * @returns {string} Durée formatée
 */
export const formatDuration = (hours) => {
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  
  const parts = [];
  if (days > 0) parts.push(`${days} jour${days > 1 ? 's' : ''}`);
  if (remainingHours > 0) parts.push(`${remainingHours} heure${remainingHours > 1 ? 's' : ''}`);
  
  return parts.join(' ') || '0 heure';
};