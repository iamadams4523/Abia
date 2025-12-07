'use client';
import NavBar from '@/components/NavBar';
import { GoDotFill } from 'react-icons/go';
import Footer from '@/components/Footer';
const Page = () => {
  return (
    <>
      <NavBar />
      <div className="w-full h-[60vh] bg-blue-50 mt-6">
        <div className="w-[85%] flex justify-center items-center mx-auto">
          <div className="w-[70%]">
            <p className="text-sm text-gray-400 font-semibold font-konkhmer mt-9">
              Abia&apos;s Innovation LaunchPad
            </p>
            <h1 className="text-4xl font-semibold font-konkhmer mt-4">
              Empowering Abia&apos;s Startup <br /> ecosystem
            </h1>
            <p className="text-sm text-gray-500 font-semibold mt-3 flex flex-col gap-2">
              Connect with mentors, investors and peers. Access structured
              <br />
              <span>
                programs that turn bold ideas from Abia into scalable ventures.
              </span>
            </p>
            <div className="mt-4 flex gap-10">
              <div className="bg-blue-500 text-white h-8 w-24 p-1 rounded-lg flex justify-center items-center text-center text-sm font-konkhmer">
                Apply Now
              </div>
              <div className=" text-black text-sm font-konkhmer flex items-center font-semibold ">
                Explore programs
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <div className="bg-white text-gray-400 font-semibold px-2 py-1 rounded-[9px] text-sm">
                50+ startups supported
              </div>
              <div className="bg-white text-gray-400 font-semibold px-2 py-1 rounded-[9px] text-sm">
                Quaterly cohorts
              </div>
              <div className="bg-white text-gray-400 font-semibold px-2 py-1 rounded-[9px] text-sm">
                Based in Umuahia and Abia
              </div>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <div className="h-55 w-100 bg-white mt-5 rounded-[10px]">
              <div className="flex w-full justify-between font-konkhmer text-gray-400 text-sm px-2 mt-2">
                <h3 className="font-semibold">Abia ecosystem snapshot</h3>
                <h3 className="bg-blue-50 py-0.5 px-2 rounded-lg text-gray-500 font-bold">
                  Live
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4 p-2">
                <div className="bg-blue-50 p-4 rounded-lg flex flex-col justify-start items-start">
                  <h4 className="text-xs text-gray-400 font-semibold">
                    Total funding raised
                  </h4>
                  <p className="font-bold text-xl">$ 2.4M</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg flex flex-col justify-start items-start">
                  <h4 className="text-xs text-gray-400 font-semibold">
                    Active founders
                  </h4>
                  <p className="font-bold text-xl">120+</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg flex flex-col justify-start items-start">
                  <h4 className="text-xs text-gray-400 font-semibold">
                    Programs this year
                  </h4>
                  <p className="font-bold text-xl">8</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg flex flex-col justify-start items-start">
                  <h4 className="text-xs text-gray-400 font-semibold">
                    Mentor Network
                  </h4>
                  <p className="font-bold text-xl">40+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        6
      </div>
      <div className="w-full h-[60vh] bg-white mt-6">
        <div className="w-[85%] mx-auto">
          <h2 className="text-2xl text-black font-konkhmer font-semibold">
            Featured Programs
          </h2>
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
              Choose the track that fits your stage, from idea to scale.
            </p>
            <p className="text-blue-500 text-[13px] font-konkhmer font-semibold mt-3">
              View all programs
            </p>
          </div>

          <div className="flex justify-between items-center mt-5 ml-5">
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
        </div>
      </div>
      <div className="w-full h-[60vh] bg-blue-50">
        <div className="w-[85%] mx-auto">
          <h2 className="text-2xl text-black font-konkhmer font-semibold pt-6">
            Startup success stories
          </h2>
          <div className="flex justify-between items-center">
            <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
              Local founders building category-defining companies from Abia.
            </p>
            <p className="text-blue-500 text-[13px] font-konkhmer font-semibold mt-3">
              see all stories
            </p>
          </div>
          <div className="w-full flex justify-center items-center mt-5 ">
            <div className="bg-white h-60 w-full rounded-xl">
              <p className="text-sm text-gray-400 pl-4 pt-5 font-semibold font-konkhmer">
                Featured alumini
              </p>
              <div className="flex justify-center items-center gap-5 mt-7">
                <div className="w-60 h-30 bg-blue-50 rounded-2xl p-4">
                  <div className="w-8 h-8 rounded-[10px] bg-white"></div>
                  <h5 className="text-sm text-black font-semibold font-konkhmer mt-2">
                    AbaCommerce
                  </h5>
                  <p className="mt-1 text-[10px] text-gray-400  font-semibold font-konkhmer">
                    Digitising Aba’s markets and helping over 500 merchants sell
                    online.
                  </p>
                </div>
                <div className="w-60 h-30 bg-blue-50 rounded-2xl p-4">
                  <div className="w-8 h-8 rounded-[10px] bg-white"></div>
                  <h5 className="text-sm text-black font-semibold font-konkhmer mt-2">
                    AbaCommerce
                  </h5>
                  <p className="mt-1 text-[10px] text-gray-400  font-semibold font-konkhmer">
                    Digitising Aba’s markets and helping over 500 merchants sell
                    online.
                  </p>
                </div>
                <div className="w-60 h-30 bg-blue-50 rounded-2xl p-4">
                  <div className="w-8 h-8 rounded-[10px] bg-white"></div>
                  <h5 className="text-sm text-black font-semibold font-konkhmer mt-2">
                    AbaCommerce
                  </h5>
                  <p className="mt-1 text-[10px] text-gray-400  font-semibold font-konkhmer">
                    Digitising Aba’s markets and helping over 500 merchants sell
                    online.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[80vh] bg-white">
        <div className="w-[85%] mx-auto">
          <h2 className="text-2xl text-black font-konkhmer font-semibold pt-6">
            Upcoming events
          </h2>
          <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
            Workshops, demo days, and community meetups happening across Abia
          </p>
          <div className="grid grid-cols-2 grid-rows-2 gap-7 mt-7 ml-7">
            <div className="flex flex-col">
              <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                Feb 12
                <GoDotFill className="text-gray-300" />
                <span>Umuahia</span>
              </p>
              <h4 className="text-lg mt-3 font-semibold">
                Founders breakfast: Building from Umuahia
              </h4>
              <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                An intimate conversation with local founders on building
                resilient <br /> startups in emerging markets.
              </p>
              <div className="flex items-center gap-16 mt-3">
                <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                  View details
                </p>
                <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                  Limited seats
                </p>
              </div>
            </div>
            <div className="flex flex-col">
              <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                Feb 12
                <GoDotFill className="text-gray-300" />
                <span>Umuahia</span>
              </p>
              <h4 className="text-lg mt-3 font-semibold">
                MVP Bootcamp for Makers
              </h4>
              <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                A hands-on weekend sprint to validate your product idea and ship
                a <br /> working prototype.
              </p>
              <div className="flex items-center gap-16 mt-3">
                <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                  View details
                </p>
                <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                  Weekend
                </p>
              </div>
            </div>
            <div className="flex flex-col mt-5">
              <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                Feb 12
                <GoDotFill className="text-gray-300" />
                <span>Umuahia</span>
              </p>
              <h4 className="text-lg mt-3 font-semibold">
                Founders breakfast: Building from Umuahia
              </h4>
              <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                An intimate conversation with local founders on building
                resilient <br /> startups in emerging markets.
              </p>
              <div className="flex items-center gap-16 mt-3">
                <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                  View details
                </p>
                <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                  Limited seats
                </p>
              </div>
            </div>
            <div className="flex flex-col mt-5">
              <p className="flex items-center gap-3 text-gray-400 text-sm font-bold font-konkhmer">
                Feb 12
                <GoDotFill className="text-gray-300" />
                <span>Umuahia</span>
              </p>
              <h4 className="text-lg mt-3 font-semibold">
                MVP Bootcamp for Makers
              </h4>
              <p className="text-sm text-gray-500 font-konkhmer font-semibold mt-4">
                A hands-on weekend sprint to validate your product idea and ship
                a <br />
                working prototype.
              </p>
              <div className="flex items-center gap-16 mt-3">
                <p className="text-blue-600 text-xs font-semibold font-konkhmer">
                  View details
                </p>
                <p className="text-gray-400 bg-gray-300 text-xs font-semibold p-1 rounded-[7px]">
                  Weekend
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[30vh] bg-blue-50">
        <div className="w-[75%] mx-auto flex justify-between items-center pt-10">
          <div>
            <h2 className="text-black text-lg font-konkhmer font-semibold">
              Stay ahead of Abia’s startup news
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
