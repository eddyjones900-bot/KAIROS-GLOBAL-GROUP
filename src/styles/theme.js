import { createTheme } from '@mui/material/styles';

// Palette de couleurs professionnelle KAIROS GLOBAL GROUP
const kairosColors = {
  // Couleurs de base - Neutres élégants
  background: '#ffffff',
  foreground: '#0f172a',
  
  // Couleurs primaires - Identité KAIROS
  primary: {
    main: '#2563eb', // Bleu KAIROS
    light: '#3b82f6',
    dark: '#1d4ed8',
    contrastText: '#ffffff',
  },
  
  // Couleurs secondaires - Accents métier
  secondary: {
    main: '#334155', // Bleu ardoise pour VTC
    light: '#475569',
    dark: '#1e293b',
    contrastText: '#ffffff',
  },
  
  // Couleurs tertiaires - Construction
  tertiary: {
    main: '#ea580c', // Orange chantier
    light: '#f97316',
    dark: '#c2410c',
    contrastText: '#ffffff',
  },
  
  // Couleurs fonctionnelles
  success: {
    main: '#16a34a', // Vert validation
    light: '#22c55e',
    dark: '#15803d',
  },
  warning: {
    main: '#f59e0b', // Orange avertissement
    light: '#fbbf24',
    dark: '#d97706',
  },
  error: {
    main: '#dc2626', // Rouge erreur
    light: '#ef4444',
    dark: '#b91c1c',
  },
  
  // Couleurs data-visualisation
  chart: {
    blue: '#2563eb',
    green: '#16a34a',
    orange: '#ea580c',
    purple: '#7c3aed',
    teal: '#0d9488',
  },
  
  // Couleurs neutres
  grey: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
};

// Typographie hiérarchisée
const typography = {
  fontFamily: [
    'Inter',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'Helvetica Neue',
    'Arial',
    'sans-serif',
  ].join(','),
  
  // Échelle typographique
  h1: {
    fontSize: '2.25rem', // 36px
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
  },
  h2: {
    fontSize: '1.875rem', // 30px
    fontWeight: 700,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
  },
  h3: {
    fontSize: '1.5rem', // 24px
    fontWeight: 600,
    lineHeight: 1.4,
  },
  h4: {
    fontSize: '1.25rem', // 20px
    fontWeight: 600,
    lineHeight: 1.5,
  },
  h5: {
    fontSize: '1.125rem', // 18px
    fontWeight: 600,
    lineHeight: 1.6,
  },
  h6: {
    fontSize: '1rem', // 16px
    fontWeight: 600,
    lineHeight: 1.6,
  },
  body1: {
    fontSize: '0.875rem', // 14px
    lineHeight: 1.7,
  },
  body2: {
    fontSize: '0.75rem', // 12px
    lineHeight: 1.7,
  },
  caption: {
    fontSize: '0.75rem', // 12px
    lineHeight: 1.5,
  },
  button: {
    fontSize: '0.875rem', // 14px
    fontWeight: 500,
    textTransform: 'none',
  },
};

// Système d'espacement (8px grid)
const spacing = (factor) => `${factor * 8}px`;

// Élévation (ombres)
const shadows = [
  'none',
  '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  ...Array(19).fill('none'),
];

// Thème principal KAIROS
export const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: kairosColors.background,
      paper: kairosColors.background,
    },
    primary: kairosColors.primary,
    secondary: kairosColors.secondary,
    success: kairosColors.success,
    warning: kairosColors.warning,
    error: kairosColors.error,
    text: {
      primary: kairosColors.foreground,
      secondary: kairosColors.grey[600],
      disabled: kairosColors.grey[400],
    },
    grey: kairosColors.grey,
    divider: kairosColors.grey[200],
  },
  
  typography,
  
  shadows,
  
  shape: {
    borderRadius: 12, // Bords arrondis modernes
  },
  
  spacing: 8, // Base de 8px
  
  components: {
    // Boutons
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          textTransform: 'none',
          padding: '8px 16px',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: shadows[3],
          },
        },
        containedPrimary: {
          background: `linear-gradient(135deg, ${kairosColors.primary.main}, ${kairosColors.primary.light})`,
          '&:hover': {
            background: `linear-gradient(135deg, ${kairosColors.primary.dark}, ${kairosColors.primary.main})`,
          },
        },
        sizeLarge: {
          padding: '12px 24px',
          fontSize: '1rem',
        },
        sizeSmall: {
          padding: '6px 12px',
          fontSize: '0.75rem',
        },
      },
    },
    
    // Cartes
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: shadows[2],
          border: `1px solid ${kairosColors.grey[200]}`,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            boxShadow: shadows[4],
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    
    // Inputs
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: kairosColors.primary.light,
            },
          },
        },
      },
    },
    
    // AppBar
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: kairosColors.background,
          color: kairosColors.foreground,
          boxShadow: shadows[1],
          borderBottom: `1px solid ${kairosColors.grey[200]}`,
        },
      },
    },
    
    // Drawer (Sidebar)
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: `1px solid ${kairosColors.grey[200]}`,
          background: kairosColors.background,
        },
      },
    },
    
    // Tables
    MuiTable: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-root': {
            borderBottom: `1px solid ${kairosColors.grey[200]}`,
          },
          '& .MuiTableHead-root': {
            background: `linear-gradient(90deg, ${kairosColors.grey[50]}, ${kairosColors.background})`,
            '& .MuiTableCell-root': {
              fontWeight: 600,
              color: kairosColors.grey[700],
            },
          },
          '& .MuiTableRow-root': {
            '&:hover': {
              backgroundColor: `${kairosColors.primary.main}08`,
            },
            '&:nth-of-type(even)': {
              backgroundColor: kairosColors.grey[50],
            },
          },
        },
      },
    },
    
    // Chips
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 500,
        },
      },
    },
    
    // Alertes
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          alignItems: 'center',
        },
      },
    },
    
    // Progress
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          height: 6,
        },
      },
    },
  },
});

// Variants de cartes métier
const cardVariants = {
  financial: {
    background: `linear-gradient(135deg, ${kairosColors.grey[50]}, #e0f2fe)`,
    borderLeft: `4px solid ${kairosColors.primary.main}`,
  },
  construction: {
    background: `linear-gradient(135deg, #fffbeb, #fed7aa)`,
    borderLeft: `4px solid ${kairosColors.tertiary.main}`,
  },
  vtc: {
    background: `linear-gradient(135deg, ${kairosColors.grey[50]}, #e0e7ff)`,
    borderLeft: `4px solid ${kairosColors.secondary.main}`,
  },
};

// Export des utilitaires
export { kairosColors, cardVariants, spacing as kairosSpacing };
