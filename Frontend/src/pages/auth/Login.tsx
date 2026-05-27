// src/pages/auth/Login.tsx
import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, TextField, Button, Alert, Divider } from '@mui/material';
import { Google } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/auth.service';
import type { ApiErrorResponse } from '../../types/api.types';

interface LoginProps {
  isAdminRoute?: boolean;
  onNavigateRegister?: () => void;
}

export function Login({ isAdminRoute = false, onNavigateRegister }: LoginProps) {
  const { loginUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);

  useEffect(() => {
    if (isAdminRoute) return;

    function initGoogleButton() {
      if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
        setIsGoogleLoaded(true);
        const googleAccounts = (window as any).google.accounts.id;
        
        googleAccounts.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_://googleusercontent.com',
          callback: handleGoogleCredentialResponse,
        });

        // Safe check to ensure target element exists before mounting
        const targetBtn = document.getElementById('google-login-button');
        if (targetBtn) {
          googleAccounts.renderButton(targetBtn, {
            theme: 'outline',
            size: 'large',
            width: 340,
          });
        }
      }
    }

    // Try initializing immediately
    initGoogleButton();

    // Fallback polling loop in case script loads slowly over the network
    const interval = setInterval(() => {
      if ((window as any).google?.accounts?.id) {
        initGoogleButton();
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isAdminRoute]);

  async function handleGoogleCredentialResponse(response: any) {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      const idTokenStr = response.credential;
      const loginResult = await authService.authenticateGoogle(idTokenStr);
      if (loginResult.success) {
        setSuccessMessage('Google verification approved! Synchronizing session...');
        window.location.href = '/dashboard';
      }
    } catch (error) {
      const apiError = error as ApiErrorResponse;
      setErrorMessage(apiError.error?.message || 'Google account synchronization failed.');
    } finally {
      setIsSubmitting(false);
    }
  }

  // Fail-safe handler for the native MUI fallback button
  function handleGoogleFallbackTrigger() {
    if ((window as any).google?.accounts?.id) {
      (window as any).google.accounts.id.prompt();
    } else {
      setErrorMessage('The Google Identity service is currently unreachable. Please refresh or use email.');
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      await loginUser({ email, password });
    } catch (error) {
      const apiError = error as ApiErrorResponse;
      setErrorMessage(apiError.error?.message || 'Authentication processing rejected.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Box sx={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper elevation={0} sx={{ p: 5, maxWidth: 440, width: '100%', border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
        
        <Box sx={{ mb: 3, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, letterSpacing: '-1px' }}>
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
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3, minHeight: 44 }}>
              {/* If Google has not loaded natively yet, show a beautiful brand-accurate MUI Button */}
              {!isGoogleLoaded ? (
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Google />}
                  onClick={handleGoogleFallbackTrigger}
                  sx={{ color: 'text.primary', borderColor: 'divider', py: 1.2, fontWeight: 600, width: 340 }}
                >
                  Continue with Google
                </Button>
              ) : (
                <div id="google-login-button" style={{ width: 340 }}></div>
              )}
            </Box>
            <Divider sx={{ mb: 3, fontSize: 12, color: 'text.disabled' }}>OR EMAIL</Divider>
          </>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField label="Email Address" type="email" fullWidth required value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextField label="Password" type="password" fullWidth required value={password} onChange={(e) => setPassword(e.target.value)} />

          <Button type="submit" variant="contained" fullWidth size="large" disableElevation disabled={isSubmitting} sx={{ py: 1.5, fontWeight: 600 }}>
            {isSubmitting ? 'Authenticating...' : isAdminRoute ? 'Verify System Access' : 'Sign In'}
          </Button>
        </Box>

        {!isAdminRoute && onNavigateRegister && (
          <Box sx={{ mt: 3, display: 'flex', gap: 0.5, justifyContent: 'center' }}>
            <Typography variant="body2" color="text.secondary">New author?</Typography>
            <Button variant="text" size="small" onClick={onNavigateRegister} sx={{ p: 0, fontWeight: 700, minWidth: 'auto' }}>Create account</Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
