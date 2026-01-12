
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [mode, setMode] = useState<'signin' | 'signup_email' | 'signup_verify'>('signin');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Signed in successfully!');
    }
    setLoading(false);
  };

  const handleSignUpSendOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
      },
    });

    if (error) {
      toast.error(error.message);
    } else {
      toast.success('A verification code has been sent to your email.');
      setMode('signup_verify');
    }
    setLoading(false);
  };

  const handleSignUpVerifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const { data: verifyData, error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: 'email',
    });

    if (verifyError) {
      toast.error(verifyError.message);
      setLoading(false);
      return;
    }

    if (verifyData.session) {
      const { error: updateError } = await supabase.auth.updateUser({
        password: password,
      });

      if (updateError) {
        toast.error(`Password setup failed: ${updateError.message}`);
      } else {
        toast.success('Account created successfully! You are now signed in.');
      }
    } else {
        toast.error('Could not verify OTP. Please try again.');
    }

    setLoading(false);
  };
  
  const renderContent = () => {
    switch (mode) {
      case 'signin':
        return (
          <>
            <div>
              <h1 className="text-4xl font-bold text-center text-primary-foreground drop-shadow-md">
                Sign In
              </h1>
              <p className="mt-2 text-center text-primary-foreground/90">
                Welcome back! Please enter your credentials.
              </p>
            </div>
            <form className="space-y-6" onSubmit={handleSignIn}>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full p-4 text-lg bg-white/10 rounded-lg border border-white/30 text-primary-foreground placeholder-primary-foreground/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  required
                  className="w-full p-4 text-lg bg-white/10 rounded-lg border border-white/30 text-primary-foreground placeholder-primary-foreground/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full p-4 text-lg font-bold text-primary-foreground bg-white/20 rounded-lg hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50 transition-all duration-300"
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>
              </div>
            </form>
            <div className="text-center">
              <button
                onClick={() => setMode('signup_email')}
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground hover:underline focus:outline-none"
              >
                Don't have an account? Sign Up
              </button>
            </div>
          </>
        );
      case 'signup_email':
        return (
          <>
            <div>
              <h1 className="text-4xl font-bold text-center text-primary-foreground drop-shadow-md">
                Create an Account
              </h1>
              <p className="mt-2 text-center text-primary-foreground/90">
                Enter your email to receive a verification code.
              </p>
            </div>
            <form className="space-y-6" onSubmit={handleSignUpSendOtp}>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full p-4 text-lg bg-white/10 rounded-lg border border-white/30 text-primary-foreground placeholder-primary-foreground/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full p-4 text-lg font-bold text-primary-foreground bg-white/20 rounded-lg hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50 transition-all duration-300"
                >
                  {loading ? 'Sending Code...' : 'Send Verification Code'}
                </button>
              </div>
            </form>
             <div className="text-center">
              <button
                onClick={() => setMode('signin')}
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground hover:underline focus:outline-none"
              >
                Already have an account? Sign In
              </button>
            </div>
          </>
        );
      case 'signup_verify':
        return (
          <>
            <div>
              <h1 className="text-4xl font-bold text-center text-primary-foreground drop-shadow-md">
                Verify & Set Password
              </h1>
              <p className="mt-2 text-center text-primary-foreground/90">
                Enter the code from your email and set your password.
              </p>
            </div>
            <form className="space-y-6" onSubmit={handleSignUpVerifyOtp}>
                <input
                  id="email"
                  type="email"
                  required
                  disabled
                  className="w-full p-4 text-lg bg-black/20 rounded-lg border border-white/30 text-primary-foreground/70 placeholder-primary-foreground/70 focus:outline-none"
                  value={email}
                />
               <div className="relative">
                <input
                  id="otp"
                  type="text"
                  required
                  className="w-full p-4 text-lg bg-white/10 rounded-lg border border-white/30 text-primary-foreground placeholder-primary-foreground/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  placeholder="Verification Code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  required
                  className="w-full p-4 text-lg bg-white/10 rounded-lg border border-white/30 text-primary-foreground placeholder-primary-foreground/70 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  placeholder="Create a Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full p-4 text-lg font-bold text-primary-foreground bg-white/20 rounded-lg hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-50 transition-all duration-300"
                >
                  {loading ? 'Creating Account...' : 'Create Account & Sign In'}
                </button>
              </div>
            </form>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md p-8 space-y-8 gradient-hero rounded-2xl shadow-lg border border-white/20">
        {renderContent()}
      </div>
    </div>
  );
};
