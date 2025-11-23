'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, CheckCircle, Mail, Lock, User, Github } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SIGNUP = {
  title: 'Join TaskFlow Today',
  subtitle: 'Start streamlining your workflow in minutes',
  emailLabel: 'Email address',
  emailPlaceholder: 'Enter your email',
  passwordLabel: 'Password',
  passwordPlaceholder: 'Create a password',
  nameLabel: 'Full name',
  namePlaceholder: 'Enter your full name',
  signupButtonText: 'Create Account',
  loginText: 'Already have an account?',
  loginLinkText: 'Sign in',
  loginHref: '/login',
  googleButtonText: 'Continue with Google',
  githubButtonText: 'Continue with GitHub',
  orText: 'or',
  benefits: ['Free 14-day trial', 'No credit card required', 'Cancel anytime'],
  privacyText: 'By signing up, you agree to our Terms of Service and Privacy Policy',
} as const;

type SignupProps = Partial<typeof DEFAULT_SIGNUP>;

export default function Signup(props: SignupProps) {
  const config = { ...DEFAULT_SIGNUP, ...props };
  const navigate = useSmartNavigation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsLoading(false);
    // Handle successful signup
  };

  const handleSocialSignup = (provider: string) => {
    setIsLoading(true);
    // Handle social signup
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleLoginClick = () => {
    navigate(config.loginHref);
  };

  return (
    <section
      id="signup"
      className="bg-background text-foreground min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Benefits */}
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          {config.benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-1 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-primary" />
              <span data-editable={`benefits[${idx}]`}>{benefit}</span>
            </div>
          ))}
        </div>

        <Card className="bg-card text-card-foreground border-border">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl text-center">Create account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Social Signup */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => handleSocialSignup('google')}
                disabled={isLoading}
                className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
              >
                <Mail className="h-4 w-4 mr-2" />
                <span data-editable="googleButtonText">{config.googleButtonText}</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => handleSocialSignup('github')}
                disabled={isLoading}
                className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
              >
                <Github className="h-4 w-4 mr-2" />
                <span data-editable="githubButtonText">{config.githubButtonText}</span>
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full bg-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  <span data-editable="orText">{config.orText}</span>
                </span>
              </div>
            </div>

            {/* Signup Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              data-form-id="6922d79122ff72413ad6d46c"
            >
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                  <User className="h-4 w-4 inline mr-1" />
                  <span data-editable="nameLabel">{config.nameLabel}</span>
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={config.namePlaceholder}
                  value={formData.name}
                  onChange={e => handleInputChange('name', e.target.value)}
                  required
                  disabled={isLoading}
                  className="bg-background text-foreground border-border focus:ring-ring"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  <Mail className="h-4 w-4 inline mr-1" />
                  <span data-editable="emailLabel">{config.emailLabel}</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={config.emailPlaceholder}
                  value={formData.email}
                  onChange={e => handleInputChange('email', e.target.value)}
                  required
                  disabled={isLoading}
                  className="bg-background text-foreground border-border focus:ring-ring"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                  <Lock className="h-4 w-4 inline mr-1" />
                  <span data-editable="passwordLabel">{config.passwordLabel}</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={config.passwordPlaceholder}
                  value={formData.password}
                  onChange={e => handleInputChange('password', e.target.value)}
                  required
                  disabled={isLoading}
                  className="bg-background text-foreground border-border focus:ring-ring"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                    Creating account...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <span data-editable="signupButtonText">{config.signupButtonText}</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </div>
                )}
              </Button>
            </form>

            {/* Privacy Text */}
            <p className="text-xs text-muted-foreground text-center">
              <span data-editable="privacyText">{config.privacyText}</span>
            </p>

            {/* Login Link */}
            <div className="text-center">
              <span className="text-sm text-muted-foreground">
                <span data-editable="loginText">{config.loginText}</span>
              </span>{' '}
              <Button
                variant="link"
                onClick={handleLoginClick}
                data-editable-href="loginHref"
                data-href={config.loginHref}
                className="text-primary hover:text-primary/80 p-0 h-auto font-medium"
              >
                <span data-editable="loginLinkText">{config.loginLinkText}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
