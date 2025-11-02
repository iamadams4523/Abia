'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/Onboarding');
    }, 2000); // 4 seconds

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col justify-center items-center w-full h-screen bg-linear-to-br from-green-600 to-yellow-500">
      <Image src="/Logo.png" width={150} height={150} alt="Logo" />

      <h2 className="text-2xl text-white mt-3">My Abia</h2>
      <p className="text-xl text-white">Simplify life in Abia</p>

      {/* Roller Loader */}
      <div className="mt-6 animate-spin rounded-full h-10 w-10 border-4 border-white border-t-transparent"></div>
    </div>
  );
}
