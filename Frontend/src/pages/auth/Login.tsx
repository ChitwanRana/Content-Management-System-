import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { Box, Paper, Typography, TextField, Button, Alert, Divider } from '@mui/material';
import { Google as GoogleIcon } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/auth.service';
import { UserRole } from '../../types/auth.types'; 
import type { ApiErrorResponse } from '../../types/api.types';

interface LoginProps {
  isAdminRoute?: boolean;
  onNavigateRegister?: () => void;
}

export function Login({ isAdminRoute = false, onNavigateRegister }: LoginProps) {
  const navigate = useNavigate(); 
  const { loginUser, user, isLoading } = useAuth(); // 🎯 Added user and isLoading directly from context

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // 🚀 Step 1: Centralized Role Navigation Frame
  const handlePostAuthRouting = useCallback((userProfile: any) => {
    if (userProfile?.role === UserRole.ADMIN) {
      navigate('/admin/users', { replace: true });
    } else {
      navigate('/Navbar', { replace: true });    
    }
  }, [navigate]);

  // 🎯 Step 2: React to Context State Changes Naturally (Eliminates the Race Condition Refresh Loop)
  useEffect(() => {
    if (user && !isLoading) {
      setSuccessMessage('Authentication completed! Accessing structural panels...');
      handlePostAuthRouting(user);
    }
  }, [user, isLoading, handlePostAuthRouting]);

  // Handle Token Payload from Google API
  const handleGoogleCredentialResponse = useCallback(async (idTokenStr: string) => {
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const loginResult = await authService.authenticateGoogle(idTokenStr);
      if (loginResult.success) {
        setSuccessMessage('Google authentication successful! Initializing profile layers...');
        handlePostAuthRouting(loginResult.user);
      }
    } catch (error) {
      const apiError = error as ApiErrorResponse;
      setErrorMessage(apiError.error?.message || 'Google authentication failed.');
      setIsSubmitting(false);
    }
  }, [handlePostAuthRouting]);

  // ✅ Step 3: Fixed Google OAuth parameter layout using URLSearchParams
  function handleDirectGoogleOAuthTrigger() {
    setErrorMessage(null);
    const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    if (!googleClientId) {
      setErrorMessage('Missing frontend configuration asset setup: VITE_GOOGLE_CLIENT_ID');
      return;
    }

    const redirectUri = window.location.origin + '/login';
    
    const params = new URLSearchParams({
      client_id: googleClientId,
      redirect_uri: redirectUri,
      response_type: 'id_token',
      scope: 'openid email profile',
      response_mode: 'fragment',
      prompt: 'select_account',
      nonce: 'secure_login_nonce_123'
    });

    window.location.href = `https://google.com{params.toString()}`;
  }

  // Extract token from location hash markers on redirect callback
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.includes('id_token=')) {
      const params = new URLSearchParams(hash.replace('#', '?'));
      const idToken = params.get('id_token');

      if (idToken) {
        handleGoogleCredentialResponse(idToken);
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }, [handleGoogleCredentialResponse]);

  // ✅ Step 4: Cleaner Form submission handler
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return; 

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      // Fires context function. The global useEffect above will catch the updated state and redirect.
      await loginUser({ email, password });
    } catch (error) {
      const apiError = error as ApiErrorResponse;
      setErrorMessage(apiError.error?.message || 'Authentication processing rejected.');
      setIsSubmitting(false); // Only reset state if the login failed
    }
  }

  return (
    <Box sx={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper
        elevation={0}
        sx={{
          p: 5,
          maxWidth: 440,
          width: '100%',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 4,
        }}
      >
        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Typography variant="h4" fontWeight={800} gutterBottom sx={{ letterSpacing: '-1px' }}>
            {isAdminRoute ? 'Admin Gateway' : 'Welcome Back'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isAdminRoute ? 'Internal structural configuration control panel access.' : 'Access your content creation dashboard.'}
          </Typography>
        </Box>

        {errorMessage && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{errorMessage}</Alert>}
        {successMessage && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>{successMessage}</Alert>}

        {!isAdminRoute && (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<GoogleIcon />}
                onClick={handleDirectGoogleOAuthTrigger}
                disabled={isSubmitting}
                sx={{
                  color: 'text.primary',
                  borderColor: 'divider',
                  py: 1.2,
                  fontWeight: 600,
                  textTransform: 'none',
                  borderRadius: 2,
                }}
              >
                Sign In with Google
              </Button>
            </Box>
            <Divider sx={{ mb: 3, fontSize: 12, color: 'text.disabled' }}>OR EMAIL</Divider>
          </>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            label="Email Address"
            type="email"
            fullWidth
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isSubmitting}
            sx={{ py: 1.5, fontWeight: 600 }}
          >
            {isSubmitting ? 'Authenticating...' : isAdminRoute ? 'Verify System Access' : 'Sign In'}
          </Button>
        </Box>

        {!isAdminRoute && onNavigateRegister && (
          <Box sx={{ mt: 3, display: 'flex', gap: 0.5, justifyContent: 'center' }}>
            <Typography variant="body2" color="text.secondary">New author?</Typography>
            <Button
              variant="text"
              size="small"
              onClick={onNavigateRegister}
              sx={{ p: 0, fontWeight: 700, minWidth: 'auto' }}
            >
              Create account
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
