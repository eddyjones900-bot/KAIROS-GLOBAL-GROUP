import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Container,
  Alert,
  CircularProgress,
  FormControlLabel,
  Switch,
  Divider,
  Link
} from '@mui/material';
import { Lock as LockIcon, Info as InfoIcon } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [useTestAccount, setUseTestAccount] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { login, error, devMode } = useAuth();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      return;
    }

    setLoading(true);
    try {
      const loginEmail = useTestAccount ? 'admin@kairos.com' : email;
      const loginPassword = useTestAccount ? 'password123' : password;
      
      await login(loginEmail, loginPassword);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Erreur de connexion:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTestLogin = () => {
    setEmail('admin@kairos.com');
    setPassword('password123');
    setUseTestAccount(true);
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              backgroundColor: 'primary.main',
              borderRadius: '50%',
              p: 2,
              mb: 2,
            }}
          >
            <LockIcon sx={{ color: 'white', fontSize: 40 }} />
          </Box>
          
          <Typography component="h1" variant="h5" fontWeight={600} gutterBottom>
            KAIROS GLOBAL GROUP
          </Typography>
          
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
            Connexion à l'espace de gestion
          </Typography>

          {devMode && (
            <Alert 
              severity="info" 
              icon={<InfoIcon />}
              sx={{ width: '100%', mb: 2 }}
            >
              Mode développement activé. Utilisez le compte de test.
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Adresse email"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading || useTestAccount}
            />
            
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Mot de passe"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading || useTestAccount}
            />
            
            <FormControlLabel
              control={
                <Switch 
                  checked={useTestAccount}
                  onChange={(e) => setUseTestAccount(e.target.checked)}
                  color="primary"
                />
              }
              label="Utiliser le compte de test"
              sx={{ mt: 1 }}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, py: 1.5 }}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Se connecter'
              )}
            </Button>
          </Box>
          
          <Divider sx={{ width: '100%', my: 2 }}>
            <Typography variant="body2" color="text.secondary">
              OU
            </Typography>
          </Divider>
          
          <Button
            fullWidth
            variant="outlined"
            onClick={handleTestLogin}
            sx={{ mb: 2 }}
          >
            Remplir avec le compte de test
          </Button>
          
          <Alert severity="warning" sx={{ width: '100%', mt: 2 }}>
            <Typography variant="body2">
              <strong>Compte de test :</strong> admin@kairos.com / password123
            </Typography>
          </Alert>
        </Paper>
        
        <Paper sx={{ p: 2, mt: 3, width: '100%' }}>
          <Typography variant="body2" color="text.secondary" align="center">
            <strong>Pour utiliser Firebase réel :</strong>
          </Typography>
          <Typography variant="caption" color="text.secondary" align="center" sx={{ display: 'block', mt: 1 }}>
            1. Activez Authentication (email/password) dans Firebase Console<br />
            2. Créez un utilisateur dans Firebase Console<br />
            3. Désactivez le mode développement dans AuthContext.jsx<br />
            4. Utilisez vos vraies credentials
          </Typography>
        </Paper>
        
        <Typography variant="caption" color="text.secondary" align="center" sx={{ mt: 4 }}>
          © {new Date().getFullYear()} KAIROS GLOBAL GROUP - Version MVP
        </Typography>
      </Box>
    </Container>
  );
};

export default LoginPage;