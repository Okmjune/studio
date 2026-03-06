"use client";

import { useState } from 'react';
import Link from 'next/link';
import { AtSign, Lock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="space-y-6">
      <h1 className="text-center font-headline text-3xl font-bold uppercase tracking-tighter">
        {isLogin ? 'Log In' : 'Sign Up'}
      </h1>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            {isLogin ? 'Enter your credentials' : 'Create a new account'}
          </span>
        </div>
      </div>
      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="email" type="email" placeholder="user@velocity.notes" required className="pl-9" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="password" type="password" required className="pl-9" />
          </div>
        </div>
        <Button asChild type="submit" className="w-full font-bold uppercase tracking-wider" variant="outline">
           <Link href="/dashboard">{isLogin ? 'Log In' : 'Sign Up'}</Link>
        </Button>
      </form>
      <div className="text-center text-sm text-muted-foreground">
        {isLogin ? "Don't have an account?" : 'Already have an account?'}
        <Button variant="link" className="px-2 text-accent" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Sign up' : 'Log in'}
        </Button>
      </div>
    </div>
  );
}
