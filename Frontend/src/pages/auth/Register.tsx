// src/pages/auth/Register.tsx
import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, TextField, Button, Alert, Divider } from '@mui/material';
import { Google } from '@mui/icons-material';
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
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);

  useEffect(() => {
    if (step !== 'form') return;

    function initGoogleButton() {
      if (typeof window !== 'undefined' && (window as any).google?.accounts?.id) {
        setIsGoogleLoaded(true);
        const googleAccounts = (window as any).google.accounts.id;
        
        googleAccounts.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_://googleusercontent.com',
          callback: handleGoogleCredentialResponse,
        });

        const targetBtn = document.getElementById('google-signup-button');
        if (targetBtn) {
          googleAccounts.renderButton(targetBtn, {
            theme: 'outline',
            size: 'large',
            width: 340,
          });
        }
      }
    }

    initGoogleButton();

    const interval = setInterval(() => {
      if ((window as any).google?.accounts?.id) {
        initGoogleButton();
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [step]);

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

  function handleGoogleFallbackTrigger() {
    if ((window as any).google?.accounts?.id) {
      (window as any).google.accounts.id.prompt();
    } else {
      setErrorMessage('The Google Identity service is currently unreachable. Please refresh or use email.');
    }
  }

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
      await registerUser({ email, password, name, role: 'author' as any });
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
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3, minHeight: 44 }}>
              {!isGoogleLoaded ? (
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<Google />}
                  onClick={handleGoogleFallbackTrigger}
                  sx={{ color: 'text.primary', borderColor: 'divider', py: 1.2, fontWeight: 600, width: 340 }}
                >
                  Sign Up with Google
                </Button>
              ) : (
                <div id="google-signup-button" style={{ width: 340 }}></div>
              )}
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
                helperText="Must be 8-24 characters with 1 uppercase letter and 1 number."
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
              />

              <Button type="submit" variant="contained" fullWidth size="large" disableElevation disabled={isSubmitting} sx={{ py: 1.5, fontWeight: 600, mt: 1 }}>
                Create Author Account
              </Button>
            </Box>
          </>
        )}

        {step === 'otp' && (
          <Box component="form" onSubmit={handleOtpSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              label="6-Digit OTP"
              type="text"
              fullWidth
              required
              inputProps={{ maxLength: 6, style: { textAlign: 'center', letterSpacing: '6px', fontWeight: 800, fontSize: '20px' } }}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <Button type="submit" variant="contained" color="success" fullWidth size="large" disableElevation disabled={isSubmitting} sx={{ py: 1.5, fontWeight: 600 }}>
              Submit Verification Token
            </Button>

            <Button variant="text" size="small" onClick={handleResendOtpCode} sx={{ fontWeight: 700 }}>
              Resend OTP Code
            </Button>
          </Box>
        )}

        <Box sx={{ mt: 3, display: 'flex', gap: 0.5, justifyContent: 'center' }}>
          <Typography variant="body2" color="text.secondary">Already have an account?</Typography>
          <Button variant="text" size="small" onClick={onNavigateLogin} sx={{ p: 0, fontWeight: 700, minWidth: 'auto' }}>Sign in</Button>
        </Box>

      </Paper>
    </Box>
  );
}
