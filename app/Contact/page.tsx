'use client';
import NavBar from '@/components/NavBar';
// import { GoDotFill } from 'react-icons/go';
import Footer from '@/components/Footer';
import { FaFacebook } from 'react-icons/fa';
import { BsInstagram } from 'react-icons/bs';
import { FaLinkedin } from 'react-icons/fa6';
import { BsTwitterX } from 'react-icons/bs';
import Image from 'next/image';
const Page = () => {
  return (
    <>
      <NavBar />
      <div className="w-full h-[40vh] bg-blue-50 mt-5">
        <div className="w-[85%] mx-auto pt-7">
          <h4 className="text-gray-400 text-sm font-semibold font-konkhmer">
            Contact
          </h4>
          <div className="w-full flex justify-between">
            <div className="w-[55%] flex flex-col">
              <h1 className="text-3xl font-konkhmer font-semibold mt-5">
                Let’s connect about Abia ecosystem
              </h1>
              <p className="font-konkhmer text-gray-400 text-sm mt-6">
                Let’s connect and explore the Abia ecosystem together, fostering
                <br />
                partnerships and collaboration. Join us to engage with
                innovators <br /> and drive impactful growth across the state.
              </p>
            </div>
            <div className="w-[40%] flex flex-col">
              <h4 className="text-black text-[16px] font-konkhmer font-semibold">
                We aim to respond to all messages within 2-3 business days.
              </h4>
              <p className="flex flex-col gap-5 text-gray-400 text-[13px] font-konkhmer mt-3">
                We aim to respond to all messages within 2–3 business <br />
                days. Our goal is to provide timely and helpful support <br />
                for every inquiry.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[90vh] bg-white mt-6">
        <div className="w-[85%] mx-auto">
          <h2 className="text-2xl text-black font-konkhmer font-semibold">
            Send us a Message
          </h2>
          <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
            Fill out the form and we will follow up with a mail.
          </p>
          <div className="w-full flex justify-between">
            <div className="w-[55%] flex flex-col ml-4">
              <div className="flex flex-col">
                <form action="" className="w-[90%] flex flex-col">
                  <div className="flex flex-col mt-3 gap-1">
                    <label
                      htmlFor=""
                      className="text-black text-[14px] font-konkhmer font-semibold"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                    />
                  </div>

                  <div className="flex justify-between mt-2">
                    <div className="flex flex-col w-[45%]">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Email Address
                      </label>
                      <input
                        type="text"
                        placeholder="name@startup.com"
                        className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 mt-2">
                    <label
                      htmlFor=""
                      className="text-black text-[14px] font-konkhmer font-semibold"
                    >
                      Message
                    </label>
                    <textarea
                      placeholder="Type in your message here..."
                      className="flex-1 px-4 py-8 text-sm bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                    />
                  </div>

                  <div className="flex items-center gap-4 w-full">
                    <label className="text-gray-400 text-xs">
                      We will send in a mail in response
                    </label>

                    {/* Submit Button */}
                    <button className="bg-blue-600 text-white mt-6 ml-20 px-8 py-2 rounded-md hover:bg-blue-700">
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="w-[40%] flex flex-col">
              <h2 className="text-[16px] text-black font-konkhmer font-semibold">
                Visit or call our team
              </h2>
              <div className="flex flex-col mt-5">
                <p className="text-xs text-gray-400 font-konkhmer font-semibold">
                  Office Address
                </p>
                <h4 className="text-sm text-black font-konkhmer font-semibold">
                  42 Innovation Drive, Umuahia, Abia State
                </h4>
              </div>
              <div className="flex flex-col ">
                <p className="text-xs text-gray-400 font-konkhmer font-semibold">
                  Phone
                </p>
                <h4 className="text-sm text-black font-konkhmer font-semibold">
                  +234 (0) 800 000 0000
                </h4>
              </div>
              <div className="flex flex-col ">
                <p className="text-xs text-gray-400 font-konkhmer font-semibold">
                  Email
                </p>
                <h4 className="text-sm text-black font-konkhmer font-semibold">
                  hello@startupabia.com
                </h4>
              </div>
              <div className="flex flex-col  mt-4">
                <p className="text-xs text-gray-400 font-konkhmer font-semibold">
                  Connect on social
                </p>
                <div className="flex gap-3 items-center mt-2">
                  <FaFacebook className="text-3xl text-blue-600" />
                  <BsInstagram className="text-3xl" />
                  <FaLinkedin className="text-3xl text-blue-700" />
                  <BsTwitterX className="text-3xl" />
                </div>
              </div>
              <Image
                src="/Gemini_Generated_Image_jq51zyjq51zyjq51 1.png"
                height={60}
                width={900}
                alt="location map"
                className="mt-4"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default Page;
