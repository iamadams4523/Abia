'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const Page = () => {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState('');

  const roles = [
    {
      id: 'resident',
      title: 'Resident',
      desc: 'I live in Abia State',
      color: 'bg-green-500',
      icon: (
        <>
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </>
      ),
    },
    {
      id: 'returnee',
      title: 'Returnee',
      desc: "I'm returning to Abia",
      color: 'bg-orange-400',
      icon: (
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </>
      ),
    },
    {
      id: 'tourist',
      title: 'Tourist',
      desc: "I'm visiting Abia",
      color: 'bg-blue-400',
      icon: (
        <>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </>
      ),
    },
    {
      id: 'business',
      title: 'Business',
      desc: "I'm here for business",
      color: 'bg-green-500',
      icon: (
        <>
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </>
      ),
    },
    {
      id: 'government',
      title: 'Government',
      desc: 'Government official',
      color: 'bg-orange-400',
      icon: (
        <>
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </>
      ),
    },
  ];

  return (
    <>
      <div className="w-full flex flex-col items-center">
        <h1 className="text-3xl font-bold text-foreground mt-12 mb-2">
          Welcome to My ABIA
        </h1>
        <p className="text-muted-foreground text-lg text-gray-500">
          Let&apos;s personalize your experience
        </p>
      </div>

      <div className="space-y-4 mb-8 w-[90%] mx-auto mt-4">
        <p className="text-sm font-medium text-foreground mb-6">I am a...</p>

        {roles.map((role) => (
          <div
            key={role.id}
            onClick={() => setSelectedRole(role.id)}
            className={`rounded-lg shadow-sm p-4 cursor-pointer transition-all duration-300 border-2 ${
              selectedRole === role.id
                ? 'border-green-500 shadow-md'
                : 'border-gray-300 hover:border-primary/50 hover:shadow-soft'
            } bg-card`}
          >
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${role.color}`}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-white"
                >
                  {role.icon}
                </svg>
              </div>

              <div className="flex-1">
                <h3 className="font-semibold">{role.title}</h3>
                <p className="text-sm text-gray-500">{role.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Continue Button */}
      <div className="w-[90%] mx-auto mb-10">
        <button
          disabled={!selectedRole}
          onClick={() => {
            const selected = roles.find((r) => r.id === selectedRole);
            if (selected) {
              localStorage.setItem('userRole', selected.title);
            }
            router.push('/Dashboard');
          }}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 h-12 text-lg font-semibold text-white transition-all duration-300
          ${
            selectedRole
              ? 'bg-green-500 hover:bg-green-600 shadow-medium hover:shadow-strong'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Continue
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5 ml-2"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </>
  );
};

export default Page;
