import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { Label } from '../components/ui/label.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Alert, AlertDescription } from '../components/ui/alert.jsx';
import { ArrowLeft, Mail, CheckCircle, Users } from 'lucide-react';

import { forgotPassword } from '../../api/auth';
import { toast } from 'sonner';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await forgotPassword(email);
      setIsSubmitted(true);
      toast.success("Reset link sent!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send reset link");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await forgotPassword(email);
      toast.success("Reset link resent!");
    } catch (err) {
      toast.error("Failed to resend");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzY3NzE0MTMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
        }}
      />

      {}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900/95 via-blue-900/90 to-purple-900/95" />

      {}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <Card className="w-full max-w-md backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border-white/20 shadow-2xl relative z-10">
        <CardHeader className="space-y-1 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center shadow-lg shadow-teal-500/50">
              {isSubmitted ? (
                <CheckCircle className="w-9 h-9 text-white" />
              ) : (
                <Mail className="w-9 h-9 text-white" />
              )}
            </div>
          </div>
          <CardTitle className="text-3xl">
            {isSubmitted ? 'Check Your Email' : 'Forgot Password?'}
          </CardTitle>
          <CardDescription className="text-base">
            {isSubmitted
              ? 'We sent a password reset link to your email'
              : 'No worries, we\'ll send you reset instructions'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSubmitted ? (
            <div className="space-y-4">
              <Alert className="bg-teal-50 dark:bg-teal-900/20 border-teal-200 dark:border-teal-800">
                <CheckCircle className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <AlertDescription className="text-teal-800 dark:text-teal-300">
                  If an account exists for <strong>{email}</strong>, you will receive a password reset email shortly.
                </AlertDescription>
              </Alert>

              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <p>Didn't receive the email? Check your spam folder.</p>
                <div className="flex items-center gap-2">
                  <span>Still nothing?</span>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={handleResend}
                    disabled={isLoading}
                    className="p-0 h-auto text-teal-600 hover:text-teal-700"
                  >
                    Resend email
                  </Button>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <Link to="/login">
                  <Button variant="outline" className="w-full h-12">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@staffbase.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 text-base"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 shadow-lg shadow-teal-500/30"
                disabled={isLoading}
              >
                {isLoading ? 'Sending...' : 'Send Reset Link'}
              </Button>

              <div className="pt-2">
                <Link to="/login">
                  <Button variant="ghost" className="w-full h-12">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                  </Button>
                </Link>
              </div>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 text-center">
              For demo purposes, password reset is UI only.
              <br />
              No actual emails will be sent.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};


