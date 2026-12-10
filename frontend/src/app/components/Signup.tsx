import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Database, User, Mail, Lock, ArrowRight } from 'lucide-react';

import { toast } from 'sonner';
// --- SHADCN UI COMPONENTS ---
// Button: Standardized accessible button (used for the 'Sign Up' and 'Sign In' links)
import { Button } from './ui/button';
// Input: Accessible single-line text field with built-in focus styling for the forms
import { Input } from './ui/input';
// Label: Accessible label tied to input IDs for screen readers and better hit areas
import { Label } from './ui/label';
export function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const res = await fetch('http://localhost:3000/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        toast.error(data.error || 'Signup failed');
        return;
      }

      // Save the JWT token and role from the backend response
      localStorage.setItem('auth-token', data.token);
      localStorage.setItem('user-role', data.role === 'admin' ? 'Admin' : 'User');

      toast.success('Account created successfully!');
      navigate('/');
    } catch (err) {
      toast.error('Could not connect to server');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 flex items-center justify-center p-4 selection:bg-purple-500/30">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="h-16 w-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-purple-500/20">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Create Account</h1>
          <p className="text-zinc-600 dark:text-zinc-400">Join to turbo-charge your SQL workflow</p>
        </div>

        <div className="bg-white dark:bg-zinc-900/50 backdrop-blur-xl border border-slate-200 dark:border-zinc-800/80 rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name" className="mb-2 block">Full Name</Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="pl-12 h-12 rounded-xl bg-slate-50 dark:bg-zinc-950/50"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="mb-2 block">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="pl-12 h-12 rounded-xl bg-slate-50 dark:bg-zinc-950/50"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="mb-2 block">Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-12 h-12 rounded-xl bg-slate-50 dark:bg-zinc-950/50"
                  required
                />
              </div>
            </div>

            <div className="flex mt-6">
              <Button type="submit" className="w-full h-12 rounded-xl text-base shadow-lg bg-purple-500 hover:bg-purple-600 text-white">
                Sign Up
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </form>

          <div className="mt-8 text-center text-sm text-zinc-500">
            Already have an account?{' '}
            <Button variant="link" onClick={() => navigate('/login')} className="px-1 text-purple-400 hover:text-purple-300">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
