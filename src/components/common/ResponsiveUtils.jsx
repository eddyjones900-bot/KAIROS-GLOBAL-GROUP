import React from 'react';
import { Box, Button, Typography, useTheme, useMediaQuery } from '@mui/material';

/**
 * Composant Button responsive qui ajuste automatiquement sa taille et son texte
 * selon la taille de l'écran
 */
export const ResponsiveButton = ({ 
  children, 
  mobileText, 
  fullWidthMobile = true,
  ...props 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  return (
    <Button
      {...props}
      sx={{
        ...props.sx,
        width: fullWidthMobile && isMobile ? '100%' : 'auto',
      }}
    >
      {isMobile && mobileText ? mobileText : children}
    </Button>
  );
};

/**
 * Container responsive avec des paddings adaptatifs
 */
export const ResponsiveContainer = ({ children, ...props }) => {
  return (
    <Box
      {...props}
      sx={{
        width: '100%',
        px: { xs: 2, sm: 3, md: 4 },
        mx: 'auto',
        maxWidth: { xs: '100%', sm: '100%', md: '1200px', lg: '1400px' },
        ...props.sx,
      }}
    >
      {children}
    </Box>
  );
};

/**
 * Typography responsive avec des tailles de police adaptatives
 */
export const ResponsiveTypography = ({ variant = 'body1', mobileVariant, children, ...props }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  return (
    <Typography
      variant={isMobile && mobileVariant ? mobileVariant : variant}
      {...props}
    >
      {children}
    </Typography>
  );
};

/**
 * Grid container responsive avec des espacements adaptatifs
 */
export const ResponsiveGrid = ({ children, spacing = 2, ...props }) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: { xs: spacing * 0.5, sm: spacing, md: spacing * 1.5 },
        gridTemplateColumns: { 
          xs: 'repeat(1, 1fr)',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)'
        },
        ...props.sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

/**
 * Table responsive wrapper avec scroll horizontal sur mobile
 */
export const ResponsiveTableWrapper = ({ children, minWidth = 600, ...props }) => {
  return (
    <Box
      sx={{
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        '&::-webkit-scrollbar': {
          height: 6,
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f1f1',
          borderRadius: 3,
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#888',
          borderRadius: 3,
        },
        '&::-webkit-scrollbar-thumb:hover': {
          background: '#555',
        },
        ...props.sx,
      }}
      {...props}
    >
      <Box sx={{ minWidth: minWidth }}>
        {children}
      </Box>
    </Box>
  );
};

/**
 * Card responsive avec des styles adaptatifs
 */
export const ResponsiveCard = ({ children, ...props }) => {
  return (
    <Box
      sx={{
        borderRadius: { xs: 2, sm: 3 },
        boxShadow: { 
          xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        },
        p: { xs: 2, sm: 3 },
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: { xs: 'none', sm: 'translateY(-2px)' },
          boxShadow: { 
            xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            sm: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
          },
        },
        ...props.sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default {
  ResponsiveButton,
  ResponsiveContainer,
  ResponsiveTypography,
  ResponsiveGrid,
  ResponsiveTableWrapper,
  ResponsiveCard,
};