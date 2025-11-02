'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import BottomNav from '@/components/BottomNav';
import { IoIosNotificationsOutline } from 'react-icons/io';
import { GoPerson } from 'react-icons/go';
const Page = () => {
  const [role, setRole] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('userRole') || 'Resident';
    }
    return 'Resident';
  });

  return (
    <>
      {/* Header */}
      <div className="w-full h-[23vh] lg:h-[29vh] bg-linear-to-r from-green-600 to-yellow-500 relative">
        <div className="w-[97%] flex justify-between items-center mx-auto pt-6">
          <div className="flex justify-center items-center gap-3 max-md:pl-5">
            <Image src="/Logo.png" alt="logo" width={42} height={42}></Image>
            <div className="flex flex-col justify-center items-start">
              <h1 className="text-xl text-white font-bold">My ABIA</h1>
              <h5 className="text-[14px] text-gray-200">{role} Dashboard</h5>
            </div>
          </div>
          <div className="flex justify-center items-center pr-6 gap-5">
            <IoIosNotificationsOutline className="text-xl text-white" />
            <GoPerson className="text-xl text-white" />
          </div>
        </div>
        <div className="text-white flex flex-col pl-5 mt-7">
          <h2 className="font-bold text-2xl">Good Afternoon!</h2>
          <p className="text-[16px] font-light text-gray-200">
            What can we help you with today?
          </p>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="w-[95%] h-[140px] mx-auto bg-white rounded-xl shadow-lg -mt-4 relative z-20">
        <h3 className="font-semibold font-serif text-foreground pt-4 pl-3">
          Quick actions
        </h3>
        <div className="w-[80%] mx-auto flex justify-between items-center">
          <div className="flex flex-col justify-center items-center mt-4 gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-utensils-crossed w-4 h-4 text-red-500"
              data-lov-id="src/components/HomeDashboard.tsx:167:16"
              data-lov-name="action.icon"
              data-component-path="src/components/HomeDashboard.tsx"
              data-component-line="167"
              data-component-file="HomeDashboard.tsx"
              data-component-name="action.icon"
              data-component-content="%7B%7D"
            >
              <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"></path>
              <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"></path>
              <path d="m2.1 21.8 6.4-6.3"></path>
              <path d="m19 5-7 7"></path>
            </svg>
            <p className="text-[12px]">Order Food</p>
          </div>
          <div className="flex flex-col justify-center items-center mt-4 gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-car w-4 h-4 text-blue-500"
              data-lov-id="src/components/HomeDashboard.tsx:167:16"
              data-lov-name="action.icon"
              data-component-path="src/components/HomeDashboard.tsx"
              data-component-line="167"
              data-component-file="HomeDashboard.tsx"
              data-component-name="action.icon"
              data-component-content="%7B%7D"
            >
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
              <circle cx="7" cy="17" r="2"></circle>
              <path d="M9 17h6"></path>
              <circle cx="17" cy="17" r="2"></circle>
            </svg>
            <p className="text-[12px]">Book Ride</p>
          </div>
          <div className="flex flex-col justify-center items-center mt-4 gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-cross w-4 h-4 text-red-600"
              data-lov-id="src/components/HomeDashboard.tsx:167:16"
              data-lov-name="action.icon"
              data-component-path="src/components/HomeDashboard.tsx"
              data-component-line="167"
              data-component-file="HomeDashboard.tsx"
              data-component-name="action.icon"
              data-component-content="%7B%7D"
            >
              <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"></path>
            </svg>
            <p className="text-[12px]">Emergency</p>
          </div>
          <div className="flex flex-col justify-center items-center mt-4 gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-map-pin w-4 h-4 text-teal-500"
              data-lov-id="src/components/HomeDashboard.tsx:167:16"
              data-lov-name="action.icon"
              data-component-path="src/components/HomeDashboard.tsx"
              data-component-line="167"
              data-component-file="HomeDashboard.tsx"
              data-component-name="action.icon"
              data-component-content="%7B%7D"
            >
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <p className="text-[12px]">Explore</p>
          </div>
        </div>
      </div>
      {/* Food&Transport */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Food & Transport
        </h3>
        <div className="flex justify-between items-center">
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-red-500"
              >
                <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"></path>
                <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"></path>
                <path d="m2.1 21.8 6.4-6.3"></path>
                <path d="m19 5-7 7"></path>
              </svg>
            </div>
            <span className="font-medium text-sm text-gray-700">
              Food Delivery
            </span>
          </div>
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-blue-500"
              >
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
                <circle cx="7" cy="17" r="2"></circle>
                <path d="M9 17h6"></path>
                <circle cx="17" cy="17" r="2"></circle>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Transport</span>
          </div>
        </div>
      </div>
      {/* Health & Emergency */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Health & Emergency
        </h3>
        <div className="flex justify-between items-center">
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-red-500"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">
              Health Services
            </span>
          </div>
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-red-600"
              >
                <path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"></path>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Ambulance</span>
          </div>
        </div>
      </div>
      {/* Events & Entertainment */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Events & Entertainment
        </h3>
        <div className="flex justify-between items-center">
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-purple-500"
              >
                <path d="M8 2v4"></path>
                <path d="M16 2v4"></path>
                <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                <path d="M3 10h18"></path>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Events</span>
          </div>
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-amber-500"
              >
                <path d="M10 2v2"></path>
                <path d="M14 2v2"></path>
                <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"></path>
                <path d="M6 2v2"></path>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Hangouts</span>
          </div>
        </div>
      </div>
      {/* Shopping & bussiness */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Shopping & Business
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-green-500"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                  <path d="M3 6h18"></path>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </div>

              <span className="font-medium text-sm text-gray-700">
                Marketplace
              </span>
            </div>
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-blue-600"
                >
                  <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  <rect width="20" height="14" x="2" y="6" rx="2"></rect>
                </svg>
              </div>

              <span className="font-medium text-sm text-gray-700">Jobs</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-gray-600"
                >
                  <rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect>
                  <path d="M9 22v-4h6v4"></path>
                  <path d="M8 6h.01"></path>
                  <path d="M16 6h.01"></path>
                  <path d="M12 6h.01"></path>
                  <path d="M12 10h.01"></path>
                  <path d="M12 14h.01"></path>
                  <path d="M16 10h.01"></path>
                  <path d="M16 14h.01"></path>
                  <path d="M8 10h.01"></path>
                  <path d="M8 14h.01"></path>
                </svg>
              </div>

              <span className="font-medium text-sm text-gray-700">Malls</span>
            </div>
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-orange-500"
                >
                  <circle cx="8" cy="21" r="1"></circle>
                  <circle cx="19" cy="21" r="1"></circle>
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                </svg>
              </div>

              <span className="font-medium text-sm text-gray-700">Markets</span>
            </div>
          </div>
        </div>
      </div>
      {/* Tourism & Culture */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Tourism & Culture
        </h3>
        <div className="flex justify-between items-center">
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-teal-500"
              >
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Tourism</span>
          </div>
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-pink-500"
              >
                <path d="M5.8 11.3 2 22l10.7-3.79"></path>
                <path d="M4 3h.01"></path>
                <path d="M22 8h.01"></path>
                <path d="M15 2h.01"></path>
                <path d="M22 20h.01"></path>
                <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"></path>
                <path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"></path>
                <path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"></path>
                <path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"></path>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Culture</span>
          </div>
        </div>
      </div>
      {/* Government & Legal */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Government & Legal
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-indigo-600"
                >
                  <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
                  <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
                  <path d="M7 21h10"></path>
                  <path d="M12 3v18"></path>
                  <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path>
                </svg>
              </div>

              <span className="font-medium text-sm text-gray-700">
                Legal Firms
              </span>
            </div>
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-blue-700"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                </svg>
              </div>

              <span className="font-medium text-sm text-gray-700">
                Police Stations
              </span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-gray-700"
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                  <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                  <path d="M10 9H8"></path>
                  <path d="M16 13H8"></path>
                  <path d="M16 17H8"></path>
                </svg>
              </div>

              <span className="font-medium text-sm text-gray-700">
                Report Issues
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Banking & Finance */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Banking & Finance
        </h3>
        <div className="flex justify-between items-center">
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-green-600"
              >
                <rect width="20" height="14" x="2" y="5" rx="2"></rect>
                <line x1="2" x2="22" y1="10" y2="10"></line>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Wallet</span>
          </div>
        </div>
      </div>
      {/* Accommodation */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Accommodation
        </h3>
        <div className="flex justify-between items-center">
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-purple-600"
              >
                <rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect>
                <path d="M9 22v-4h6v4"></path>
                <path d="M8 6h.01"></path>
                <path d="M16 6h.01"></path>
                <path d="M12 6h.01"></path>
                <path d="M12 10h.01"></path>
                <path d="M12 14h.01"></path>
                <path d="M16 10h.01"></path>
                <path d="M16 14h.01"></path>
                <path d="M8 10h.01"></path>
                <path d="M8 14h.01"></path>
              </svg>
            </div>

            <span className="font-medium text-sm text-gray-700">Hotels</span>
          </div>
          <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-blue-400"
              >
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              </svg>
            </div>

            <span className="font-medium text-sm">Shortlets</span>
          </div>
        </div>
      </div>
      {/* Education */}
      <div className="w-[95%] mx-auto mt-7">
        <h3 className="font-semibold font-serif text-foreground mb-3">
          Education
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-yellow-600"
                >
                  <path d="M14 22v-4a2 2 0 1 0-4 0v4"></path>
                  <path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10"></path>
                  <path d="M18 5v17"></path>
                  <path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6"></path>
                  <path d="M6 5v17"></path>
                  <circle cx="12" cy="9" r="2"></circle>
                </svg>
              </div>

              <span className="font-medium text-sm">Primary Schools</span>
            </div>
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-green-600"
                >
                  <path d="M12 7v14"></path>
                  <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>
                </svg>
              </div>

              <span className="font-medium text-sm">Secondary Schools</span>
            </div>
          </div>
          <div className="flex justify-between items-center mb-6">
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-blue-600"
                >
                  <circle cx="12" cy="10" r="1"></circle>
                  <path d="M22 20V8h-4l-6-4-6 4H2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2"></path>
                  <path d="M6 17v.01"></path>
                  <path d="M6 13v.01"></path>
                  <path d="M18 17v.01"></path>
                  <path d="M18 13v.01"></path>
                  <path d="M14 22v-5a2 2 0 0 0-2-2 2 2 0 0 0-2 2v5"></path>
                </svg>
              </div>

              <span className="font-medium text-sm">Universities</span>
            </div>
            <div className="w-[48%] flex items-center space-x-3 rounded-lg bg-white shadow-sm p-4 hover:shadow-md transition-all duration-300 cursor-pointer hover:scale-105">
              <div className="p-2 bg-gray-100 rounded-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-purple-600"
                >
                  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path>
                  <path d="M22 10v6"></path>
                  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
                </svg>
              </div>

              <span className="font-medium text-sm">Polytechnics</span>
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </>
  );
};
export default Page;
