'use client';
import NavBar from '@/components/NavBar';
// import { GoDotFill } from 'react-icons/go';
import Footer from '@/components/Footer';
const Page = () => {
  return (
    <>
      <NavBar />
      <div className="w-full h-[40vh] bg-blue-50 mt-5">
        <div className="w-[85%] mx-auto pt-7">
          <h4 className="text-gray-400 text-sm font-semibold font-konkhmer">
            Apply / Join
          </h4>
          <div className="w-full flex justify-between">
            <div className="w-[55%] flex flex-col">
              <h1 className="text-3xl font-konkhmer font-semibold mt-5">
                Join Abia’s startup, mentor, and <br />
                investor community.
              </h1>
              <p className="font-konkhmer text-gray-400 text-sm mt-6">
                Join Abia’s vibrant community of startups, mentors, and
                investors <br /> working together to create and scale impactful
                innovations.
              </p>
            </div>
            <div className="w-[40%] flex flex-col ">
              <h4 className="text-black text-[16px] font-konkhmer font-semibold">
                Quick guide application
              </h4>
              <p className="flex flex-col gap-5 text-gray-400 text-[13px] font-konkhmer mt-3">
                Our quick guide makes the application process simple by
                outlining each step you need to take and the documents required.
                It helps you understand what to expect so you can prepare and
                submit confidently.
                <span>
                  Follow this guide to complete your application smoothly.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[280vh] bg-white mt-6">
        <div className="w-[85%] mx-auto">
          <h2 className="text-2xl text-black font-konkhmer font-semibold">
            Apply or register
          </h2>
          <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
            Choose the best option that best describe you right now
          </p>
          <div className="w-full flex justify-between">
            <div className="w-[55%] flex flex-col ml-4">
              <div className="mt-9 flex gap-10">
                <div className="bg-blue-500 text-white h-10 w-40 p-1 rounded-lg flex justify-center items-center text-center text-sm font-konkhmer">
                  Startup application
                </div>
                <div className=" text-gray-400 text-sm font-konkhmer flex items-center font-semibold ">
                  Mentor registration
                </div>
                <div className=" text-gray-400 text-sm font-konkhmer flex items-center font-semibold ">
                  Investor / Partner
                </div>
              </div>
              <div className="flex flex-col">
                <h3 className="text-black text-[16px] font-konkhmer font-semibold mt-6">
                  Startup Application Form
                </h3>
                <p className="font-konkhmer text-gray-400 text-sm mt-1">
                  For founders and teams applying to incubation, acceletartion
                  or related programs.
                </p>
                <form action="" className="w-[90%] flex flex-col">
                  <div className="flex flex-col mt-3 gap-1">
                    <label
                      htmlFor=""
                      className="text-black text-[14px] font-konkhmer font-semibold"
                    >
                      Company / Project Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g Aba Logistics Network"
                      className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <div className="flex flex-col w-[45%]">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Founder Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter Full name"
                        className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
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
                  <div className="flex justify-between mt-2">
                    <div className="flex flex-col w-[45%]">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        placeholder="+234 810 000 0000"
                        className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
                    <div className="flex flex-col w-[45%]">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Based in
                      </label>
                      <input
                        type="text"
                        placeholder="e.g Abia, Umuahia"
                        className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 mt-2">
                    <label
                      htmlFor=""
                      className="text-black text-[14px] font-konkhmer font-semibold"
                    >
                      Idea / Product description
                    </label>
                    <textarea
                      placeholder="Describe the problem you are solving and how your solution works"
                      className="flex-1 px-4 py-8 text-sm bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <div className="flex flex-col w-[45%]">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Current stage
                      </label>
                      <input
                        type="text"
                        placeholder="Input your biz stage"
                        className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
                    <div className="flex flex-col w-[45%]">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Team size
                      </label>
                      <input
                        type="text"
                        placeholder="No. of people in your team"
                        className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 mt-2">
                    <label
                      htmlFor=""
                      className="text-black text-[14px] font-konkhmer font-semibold"
                    >
                      What are you hoping to get from the Startup
                    </label>
                    <textarea
                      placeholder="Describe the problem you are solving and how your solution works"
                      className="flex-1 px-4 py-8 text-sm bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                    />
                  </div>
                  <div className="flex items-center gap-4 w-full">
                    {/* Checkbox + Label */}
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-0"
                      />
                      <span className="text-gray-400 text-xs">
                        I agree that the information provided are tangible and
                        relevant.
                      </span>
                    </label>

                    {/* Submit Button */}
                    <button className="bg-blue-600 text-white mt-6 ml-20 px-8 py-2 rounded-md hover:bg-blue-700">
                      Submit
                    </button>
                  </div>
                </form>

                <div className="flex flex-col">
                  <h3 className="text-black text-[16px] font-konkhmer font-semibold mt-6">
                    Mentor Registration Form
                  </h3>
                  <p className="font-konkhmer text-gray-400 text-sm mt-1">
                    Share your expertise, and how you would help startup
                    founders
                  </p>
                  <form action="" className="w-[90%] flex flex-col">
                    <div className="flex justify-between mt-2">
                      <div className="flex flex-col w-[45%]">
                        <label
                          htmlFor=""
                          className="text-black text-[14px] font-konkhmer font-semibold"
                        >
                          Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="Enter Full name"
                          className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                        />
                      </div>
                      <div className="flex flex-col w-[45%]">
                        <label
                          htmlFor=""
                          className="text-black text-[14px] font-konkhmer font-semibold"
                        >
                          Email Address
                        </label>
                        <input
                          type="text"
                          placeholder="Work or personal email"
                          className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 mt-2">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Primary areas of expertise
                      </label>
                      <textarea
                        placeholder="e.g legal, HR, fundrasing, networking, product development"
                        className="flex-1 px-4 py-8 text-sm bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
                    <div className="flex justify-between mt-2">
                      <div className="flex flex-col w-[45%]">
                        <label
                          htmlFor=""
                          className="text-black text-[14px] font-konkhmer font-semibold"
                        >
                          Years of experience
                        </label>
                        <input
                          type="text"
                          placeholder="e.g 2 years"
                          className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                        />
                      </div>
                      <div className="flex flex-col w-[45%]">
                        <label
                          htmlFor=""
                          className="text-black text-[14px] font-konkhmer font-semibold"
                        >
                          Availability
                        </label>
                        <input
                          type="text"
                          placeholder="e.g 2 days per week"
                          className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1 mt-2">
                      <label
                        htmlFor=""
                        className="text-black text-[14px] font-konkhmer font-semibold"
                      >
                        Short Bio
                      </label>
                      <textarea
                        placeholder="Tell us briefly about yourself"
                        className="flex-1 px-4 py-8 text-sm bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                      />
                    </div>
                    <div className="flex items-center gap-4 w-full">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <span className="text-gray-400 text-xs">
                          We will review your details and send you and email
                          with 3-5 working days
                        </span>
                      </label>

                      {/* Submit Button */}
                      <button className="bg-blue-600 text-white mt-6 ml-20 px-8 py-2 rounded-md hover:bg-blue-700">
                        Submit
                      </button>
                    </div>
                  </form>
                  <div className="flex flex-col">
                    <h3 className="text-black text-[16px] font-konkhmer font-semibold mt-6">
                      Investor / Partner Sign Up
                    </h3>
                    <p className="font-konkhmer text-gray-400 text-sm mt-1">
                      For angel Investors, funds, corporates, and ecosystem
                      partners.
                    </p>
                    <form action="" className="w-[90%] flex flex-col">
                      <div className="flex justify-between mt-2">
                        <div className="flex flex-col w-[45%]">
                          <label
                            htmlFor=""
                            className="text-black text-[14px] font-konkhmer font-semibold"
                          >
                            Organisation / fund name
                          </label>
                          <input
                            type="text"
                            placeholder="Your Organisation"
                            className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                          />
                        </div>
                        <div className="flex flex-col w-[45%]">
                          <label
                            htmlFor=""
                            className="text-black text-[14px] font-konkhmer font-semibold"
                          >
                            Contact Person
                          </label>
                          <input
                            type="text"
                            placeholder="Primary contact name"
                            className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between mt-2">
                        <div className="flex flex-col w-[45%]">
                          <label
                            htmlFor=""
                            className="text-black text-[14px] font-konkhmer font-semibold"
                          >
                            Work email
                          </label>
                          <input
                            type="text"
                            placeholder="organisation@gmail.com"
                            className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                          />
                        </div>
                        <div className="flex flex-col w-[45%]">
                          <label
                            htmlFor=""
                            className="text-black text-[14px] font-konkhmer font-semibold"
                          >
                            Type
                          </label>
                          <input
                            type="text"
                            placeholder="Investor, donor, corporate..."
                            className="flex-1 px-4 py-2 bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-1 mt-2">
                        <label
                          htmlFor=""
                          className="text-black text-[14px] font-konkhmer font-semibold"
                        >
                          How would you like to partner with us
                        </label>
                        <textarea
                          placeholder="Program sponsorship, Deal flow, talents, pilot projects..."
                          className="flex-1 px-4 py-8 text-sm bg-blue-50 rounded-md focus:outline-none focus:ring-0 border-none placeholder:text-sm placeholder:text-gray-400 placeholder:konkhmer"
                        />
                      </div>
                      <div className="flex items-center gap-4 w-full">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <span className="text-gray-400 text-xs">
                            Our partnerships team shall follow up your mail with
                            a private call invite.
                          </span>
                        </label>

                        {/* Submit Button */}
                        <button className="bg-blue-600 text-white mt-6 ml-20 px-8 py-2 rounded-md hover:bg-blue-700">
                          Submit
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[40%] flex flex-col mt-10">
              <div className="flex flex-col justify-center items-center">
                <h4 className="text-[14px] text-black font-konkhmer font-semibold">
                  What happens after you submit
                </h4>
                <ul className="flex flex-col gap-4 list-disc text-sm text-gray-400 mt-4">
                  <li>
                    Our team reviews your application for eligibility and fit.
                  </li>
                  <li>
                    Shortlisted founders may be invited for a brief interview.
                  </li>
                  <li>
                    Successful applicants receive onboarding details and next
                    steps.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col mt-9 justify-center items-center">
                <h4 className="text-[14px] text-black font-konkhmer font-semibold">
                  Sample Confirmation message
                </h4>
                <p className="text-sm text-gray-400 mt-4">
                  Your application has been successfully <br /> submitted. Our
                  team will review it and <br /> contact you shortly with next
                  steps. Thank <br /> you for applying!
                </p>
              </div>
              <div className="flex flex-col justify-center items-center mt-10">
                <h4 className="text-[14px] text-black font-konkhmer font-semibold">
                  Need help before applying?
                </h4>
                <ul className="flex flex-col gap-4 list-disc text-sm text-gray-400 mt-4">
                  <li>Join an upcoming info session about our programs.</li>
                  <li>Our team is ready to answer your questions.</li>
                  <li>Get guidance to complete your application smoothly.</li>
                </ul>
              </div>
              <button className="w-[40%] mx-auto bg-gray-200 text-white mt-6 px-2 py-2 rounded-md hover:bg-gray-400">
                book a discovery call
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default Page;
