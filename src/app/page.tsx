'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('hr_token');
    if (token) {
      router.replace('/employees');
    } else {
      router.replace('/login');
    }
  }, [router]);

  return null;
}