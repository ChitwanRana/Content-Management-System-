// src/pages/auth/Register.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { Box, Paper, Typography, TextField, Button, Alert, Divider } from '@mui/material';
import { Google as GoogleIcon } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/auth.service';
import type { ApiErrorResponse } from '../../types/api.types';

interface RegisterProps {
  onNavigateLogin: () => void;
}

export function Register({ onNavigateLogin }: RegisterProps) {
  const { registerUser } = useAuth();

  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Synchronized token submission handler
  const handleGoogleRegisterResponse = useCallback(async (idTokenStr: string) => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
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
  }, []);

  /**
   * 🚀 Resilient Direct Google OAuth Pipeline:
   * Maps straight to Google's identity cluster using proper path templates
   * to eliminate any proxy loop or home-page redirect bugs.
   */
 function handleDirectGoogleOAuthTrigger() {
  setErrorMessage(null);

  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  if (!googleClientId) {
    setErrorMessage('Missing frontend environment configuration parameter (VITE_GOOGLE_CLIENT_ID).');
    return;
  }

  const redirectUri =
    window.location.origin +
    (window.location.pathname.includes('login') ? '/login' : '/register');

  const oauthUrl =
    'https://accounts.google.com/o/oauth2/v2/auth?' +
    'client_id=' + encodeURIComponent(googleClientId) +
    '&redirect_uri=' + encodeURIComponent(redirectUri) +
    '&response_type=id_token' +
    '&scope=' + encodeURIComponent('openid email profile') +
    '&nonce=secure_nonce_123' +
    '&prompt=select_account';

  window.location.href = oauthUrl;
}


  // Intercept the returning credential token from the URL hash fraction on callback redirect
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.includes('id_token=')) {
      const params = new URLSearchParams(hash.replace('#', '?'));
      const idToken = params.get('id_token');
      if (idToken) {
        handleGoogleRegisterResponse(idToken);
        // Clear url bar hashes cleanly to preserve aesthetic parameters
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }, [handleGoogleRegisterResponse]);

  function validateLocalPassword(pass: string): boolean {
    if (pass.length < 8 || pass.length > 24) return false;
    if (!/\d/.test(pass)) return false;
    if (!/[A-Z]/.test(pass)) return false;
    return true;
  }

  async function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (!validateLocalPassword(password)) {
      setErrorMessage('Password must be 8-24 characters long, contain at least 1 number, and 1 uppercase letter.');
      return;
    }

    setIsSubmitting(true);
    try {
      await registerUser({ email, password, name, role: 'author' });
      setSuccessMessage('Account provisioned successfully! Enter the 6-digit verification code routed to your email.');
      setStep('otp');
    } catch (error) {
      const apiError = error as ApiErrorResponse;
      setErrorMessage(apiError.error?.message || 'Registration failure. Please verify inputs.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (otp.length !== 6) {
      setErrorMessage('Verification token requires exactly 6 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authService.verifyOtp({ email, otp });
      if (response.success) {
        setSuccessMessage('Identity confirmed successfully! Redirecting...');
        setTimeout(() => {
          onNavigateLogin();
        }, 2000);
      }
    } catch (error) {
      const apiError = error as ApiErrorResponse;
      setErrorMessage(apiError.error?.message || 'Invalid or expired OTP token.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResendOtpCode() {
    setErrorMessage(null);
    setSuccessMessage(null);
    try {
      const response = await authService.resendOtp({ email });
      if (response.success) {
        setSuccessMessage('A fresh verification token has been routed to your mailbox.');
      }
    } catch (error) {
      const apiError = error as ApiErrorResponse;
      setErrorMessage(apiError.error?.message || 'Resend request blocked by active rate-limits.');
    }
  }

  return (
    <Box sx={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper elevation={0} sx={{ p: 5, maxWidth: 440, width: '100%', border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>

        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 800, letterSpacing: '-1px' }}>
            {step === 'form' ? 'Get Started' : 'Confirm Email'}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {step === 'form' ? 'Register an account to create and manage custom layouts.' : 'Enter the code to verify your profile credentials.'}
          </Typography>
        </Box>

        {errorMessage && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{errorMessage}</Alert>}
        {successMessage && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>{successMessage}</Alert>}

        {step === 'form' && (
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
                  borderRadius: 2
                }}
              >
                Sign Up with Google
              </Button>
            </Box>

            <Divider sx={{ mb: 3, fontSize: 12, color: 'text.disabled' }}>OR EMAIL</Divider>

            <Box component="form" onSubmit={handleRegisterSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <TextField label="Full Name" type="text" fullWidth required value={name} onChange={(e) => setName(e.target.value)} />
              <TextField label="Email Address" type="email" fullWidth required value={email} onChange={(e) => setEmail(e.target.value)} />
              <TextField
                label="Password"
                type="password"
                fullWidth
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                helperText="Must be 8-24 characters with 1 uppercase letter and 1 number."
              />
              <Button type="submit" variant="contained" fullWidth disabled={isSubmitting} sx={{ py: 1.5, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}>
                {isSubmitting ? 'Registering...' : 'Create Account'}
              </Button>
            </Box>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Already have an account?{' '}
                <Button onClick={onNavigateLogin} sx={{ fontWeight: 700, textTransform: 'none', p: 0, minWidth: 0, verticalAlign: 'baseline' }}>
                  Sign In
                </Button>
              </Typography>
            </Box>
          </>
        )}

        {step === 'otp' && (
          <Box component="form" onSubmit={handleOtpSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField label="6-Digit Verification Code" type="text" fullWidth required slotProps={{ htmlInput: { maxLength: 6 } }} value={otp} onChange={(e) => setOtp(e.target.value)} />
            <Button type="submit" variant="contained" fullWidth disabled={isSubmitting} sx={{ py: 1.5, fontWeight: 700, borderRadius: 2, textTransform: 'none' }}>
              {isSubmitting ? 'Verifying...' : 'Verify Code'}
            </Button>
            <Button onClick={handleResendOtpCode} color="secondary" fullWidth sx={{ fontWeight: 600, textTransform: 'none' }}>
              Resend Code
            </Button>
          </Box>
        )}

      </Paper>
    </Box>
  );
}
