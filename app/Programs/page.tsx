'use client';
import NavBar from '@/components/NavBar';
import { GoDotFill } from 'react-icons/go';
import Footer from '@/components/Footer';
const Page = () => {
  return (
    <>
      <NavBar />
      <div className="w-full h-[55vh] bg-blue-50 mt-5">
        <div className="w-[85%] mx-auto pt-7">
          <h4 className="text-gray-400 text-sm font-semibold font-konkhmer">
            Programs & Services
          </h4>
          <div className="w-full flex justify-between">
            <div className="w-[55%] flex flex-col">
              <h1 className="text-3xl font-konkhmer font-semibold mt-5">
                Structured support for every stage <br />
                of your startup journey.
              </h1>
              <p className="font-konkhmer text-gray-400 text-sm mt-6">
                We provide structured guidance and resources tailored to every
                stage of your <br /> startup, from idea validation to scaling.
                Our goal is to ensure founders have <br /> the support they need
                to grow, succeed, and achieve lasting impact.
              </p>
              <div className="mt-9 flex gap-10">
                <div className="bg-blue-500 text-white h-10 w-40 p-1 rounded-lg flex justify-center items-center text-center text-sm font-konkhmer">
                  Apply to a Program
                </div>
                <div className=" text-black text-sm font-konkhmer flex items-center font-semibold ">
                  Talk to our Team
                </div>
              </div>
            </div>
            <div className="w-[40%] flex flex-col ">
              <h4 className="text-black text-[16px] font-konkhmer font-semibold">
                What track is right for you?
              </h4>
              <p className="flex flex-col gap-5 text-gray-400 text-[13px] font-konkhmer mt-3">
                What track is best for you” helps identify the program <br /> or
                pathway that aligns with your startup’s current stage, <br />
                goals, and needs. It ensures you receive the right <br />
                resources, mentorship, and support to maximize growth <br /> and
                success.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[85vh] bg-white mt-6">
        <div className="w-[85%] mx-auto">
          <h2 className="text-2xl text-black font-konkhmer font-semibold">
            Explore our Programs
          </h2>
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
              Choose the track that fits your stage, from idea to scale.
            </p>
            <p className="text-blue-500 text-[13px] font-konkhmer font-semibold mt-3">
              View all programs
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center mt-10 ml-5">
              <div className="flex flex-col">
                <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                  Early stage
                  <GoDotFill className="text-gray-300" />
                  <span>12 weeks</span>
                </p>
                <h4 className="text-lg mt-3">Incubation</h4>
                <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                  Validate your idea, build an MVP, and meet <br /> your first
                  customers with hands-on support <br /> in Abia.
                </p>
                <div className="flex items-center gap-16 mt-3">
                  <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                    Learn more
                  </p>
                  <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                    Idea & pre-MVP
                  </p>
                </div>
              </div>
              <div className="flex flex-col">
                <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                  Growth
                  <GoDotFill className="text-gray-300" />
                  <span>10 weeks</span>
                </p>
                <h4 className="text-lg mt-3">Acceleration</h4>
                <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                  Validate your idea, build an MVP, and meet <br /> your first
                  customers with hands-on support <br /> in Abia.
                </p>
                <div className="flex items-center gap-16 mt-3">
                  <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                    Learn more
                  </p>
                  <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                    Post Revenue
                  </p>
                </div>
              </div>
              <div className="flex flex-col">
                <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                  On going
                </p>
                <h4 className="text-lg mt-3">Mentorship</h4>
                <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                  Validate your idea, build an MVP, and meet <br /> your first
                  customers with hands-on support <br /> in Abia.
                </p>
                <div className="flex items-center gap-16 mt-3">
                  <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                    Meet mentors
                  </p>
                  <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                    Open to all
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-between items-center mt-10 ml-5">
              <div className="flex flex-col">
                <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                  Early stage
                  <GoDotFill className="text-gray-300" />
                  <span>12 weeks</span>
                </p>
                <h4 className="text-lg mt-3">Training & Workshop</h4>
                <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                  Validate your idea, build an MVP, and meet <br /> your first
                  customers with hands-on support <br /> in Abia.
                </p>
                <div className="flex items-center gap-16 mt-3">
                  <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                    Learn more
                  </p>
                  <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                    Idea & pre-MVP
                  </p>
                </div>
              </div>
              <div className="flex flex-col">
                <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                  Growth
                  <GoDotFill className="text-gray-300" />
                  <span>10 weeks</span>
                </p>
                <h4 className="text-lg mt-3">Consulting</h4>
                <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                  Validate your idea, build an MVP, and meet <br /> your first
                  customers with hands-on support <br /> in Abia.
                </p>
                <div className="flex items-center gap-16 mt-3">
                  <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                    Learn more
                  </p>
                  <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                    Post Revenue
                  </p>
                </div>
              </div>
              <div className="flex flex-col">
                <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                  On going
                </p>
                <h4 className="text-lg mt-3">Fellowship</h4>
                <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                  Validate your idea, build an MVP, and meet <br /> your first
                  customers with hands-on support <br /> in Abia.
                </p>
                <div className="flex items-center gap-16 mt-3">
                  <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                    Meet mentors
                  </p>
                  <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                    Open to all
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[25vh] bg-blue-50">
        <div className="w-[75%] mx-auto flex justify-between items-center pt-10">
          <div>
            <h2 className="text-black text-lg font-konkhmer font-semibold">
              Not sure where to start
            </h2>
            <p className="text-gray-400 text-[13px] font-konkhmer font-semibold">
              Get program openings, events, and founder stories in <br /> your
              inbox once a month.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 bg-white rounded-md focus:outline-none focus:ring-0 border-none"
            />

            <button className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default Page;
