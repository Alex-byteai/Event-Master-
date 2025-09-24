
'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle, XCircle, Mail } from 'lucide-react';
import React, { Suspense } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

function ConfirmContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get('status');
  const { toast } = useToast();

  const isSuccess = status !== 'expired';

  const handleResend = () => {
    toast({
      title: 'Confirmation Resent',
      description: 'A new confirmation email has been sent to your address.',
    });
  };

  return (
    <>
      {isSuccess ? (
        <>
          <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
          <CardTitle className="text-2xl mb-2">Account Confirmed!</CardTitle>
          <CardDescription className="mb-6">
            Your account has been successfully verified. You can now log in and explore events.
          </CardDescription>
          <Button asChild className="w-full">
            <Link href="/login">Go to Login</Link>
          </Button>
        </>
      ) : (
        <>
          <XCircle className="mx-auto h-16 w-16 text-destructive mb-4" />
          <CardTitle className="text-2xl mb-2">Link Expired</CardTitle>
          <CardDescription className="mb-6">
            This confirmation link has expired. Please request a new one.
          </CardDescription>
          <Button variant="outline" className="w-full" onClick={handleResend}>
            <Mail className="mr-2 h-4 w-4" />
            Resend Confirmation Email
          </Button>
        </>
      )}
    </>
  );
}

function ConfirmPageSkeleton() {
    return (
        <div className="flex flex-col items-center text-center">
            <Skeleton className="h-16 w-16 rounded-full mb-4" />
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64 mb-6" />
            <Skeleton className="h-10 w-full" />
        </div>
    )
}

export default function ConfirmPage() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <Logo />
        </div>
      </CardHeader>
      <CardContent className="text-center">
        <Suspense fallback={<ConfirmPageSkeleton />}>
          <ConfirmContent />
        </Suspense>
      </CardContent>
    </Card>
  );
}
