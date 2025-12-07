'use client';
import NavBar from '@/components/NavBar';
import { GoDotFill } from 'react-icons/go';
import Footer from '@/components/Footer';
const Page = () => {
  return (
    <>
      <NavBar />
      <div className="w-full h-[75vh] bg-blue-50 mt-5">
        <div className="w-[85%] mx-auto pt-7">
          <h4 className="text-gray-400 text-sm font-semibold font-konkhmer">
            About StartUp Abia
          </h4>
          <div className="w-full flex justify-between items-center">
            <div className="w-[55%] flex flex-col">
              <div className="w-full flex flex-col">
                <h1 className="text-3xl font-konkhmer font-semibold mt-5">
                  A home for builders shaping Abia’s <br />
                  next generation of startups.
                </h1>
                <p className="font-konkhmer text-gray-400 text-sm mt-6">
                  We exist to unlock the potential of founders, creatives and
                  operators across Abia by <br /> providing the structure,
                  community and capital access needed to build globally <br />
                  competitive companies from home.
                </p>
              </div>
              <div className="w-[80%] h-47 bg-white rounded-2xl flex flex-col p-3 mt-7">
                <p className="font-konkhmer text-gray-400 text-xs font-semibold mb-2">
                  Mission
                </p>
                <h4 className="font-konkhmer text-black text-lg ">
                  Empower local founders to <br /> build from Abia for the
                  world.
                </h4>
                <ul className="ml-4 flex flex-col justify-between font-konkhmer text-gray-400 text-sm list-disc">
                  <li>Empowering Abia founders to create globally.</li>
                  <li>Building global solutions proudly from Abia.</li>
                  <li> Supporting local innovators to reach worldwide.</li>
                  <li>Transforming Abia ideas into global impact.</li>
                </ul>
              </div>
            </div>
            <div className="w-[45%] flex flex-col">
              <div className="w-full h-45 bg-white rounded-2xl flex flex-col p-3 mt-7">
                <p className="font-konkhmer text-gray-400 text-xs font-semibold mb-2">
                  Who we serve
                </p>
                <h4 className="font-konkhmer text-black text-lg ">
                  Founders, operators & ecosystem <br /> partners
                </h4>
                <p className="font-konkhmer text-gray-400 text-sm ">
                  Founders, operators, and ecosystem partners collaborate <br />
                  drive innovation and sustainable growth by combining strategic
                  <br />
                  vision, hands-on execution, and a supportive network of <br />
                  resources that strengthen and scale emerging ventures.
                  <br />
                </p>
              </div>
              <div className="w-full h-42 bg-white rounded-2xl flex flex-col p-3 mt-7">
                <p className="font-konkhmer text-gray-400 text-xs font-semibold mb-2">
                  What we offer:
                </p>

                <ul className="ml-4 flex flex-col justify-between font-konkhmer text-gray-400 text-sm list-disc">
                  <li>
                    Strategic guidance and support for founders and operators.
                  </li>
                  <li>
                    Access to a network of ecosystem partners and industry
                    experts.
                  </li>
                  <li>
                    Funding pathways, investor support, and partnership
                    facilitation.
                  </li>
                  <li>
                    Collaborative workspaces, events, and knowledge-sharing
                    platforms.
                  </li>
                  <li>
                    Tailored solutions to accelerate growth and long-term
                    sustainability.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[92vh] bg-white">
        <div className="w-[85%] mx-auto pt-10">
          <h3 className="text-2xl text-black font-konkhmer font-semibold">
            Meet the team
          </h3>
          <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
            Meet the team of passionate innovators committed to bringing our
            <br />
            vision to life and empowering founders to succeed.
          </p>
          <div className="w-full flex flex-col gap-8 mt-6">
            <div className="flex justify-between items-center">
              <div className="flex flex-col justify-start">
                <div className="w-8 h-8 rounded-[10px] bg-gray-400"></div>
                <h4 className='"text-black text-[16px] font-konkhmer font-semibold mt-3'>
                  Chinedu Okafor
                </h4>
                <h3 className=" font-konkhmer text-sm">Program director</h3>
                <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-2">
                  The Program Director leads and coordinates key <br />
                  initiatives, ensuring they run effectively and <br /> achieve
                  meaningful impact.
                </p>
                <p className="flex items-center gap-3 mt-2 text-gray-400 text-[12px] font-bold font-konkhmer">
                  Based in Umuahia
                  <GoDotFill className="text-gray-300" />
                  <span>Focus: Early stage founders</span>
                </p>
              </div>
              <div className="flex flex-col justify-start">
                <div className="w-8 h-8 rounded-[10px] bg-gray-400"></div>
                <h4 className='"text-black text-[16px] font-konkhmer font-semibold mt-3'>
                  Tunde Alabi
                </h4>
                <h3 className=" font-konkhmer text-sm">Community Lead</h3>
                <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-2">
                  The Program Director leads and coordinates key <br />
                  initiatives, ensuring they run effectively and <br /> achieve
                  meaningful impact.
                </p>
                <p className="flex items-center gap-3 mt-2 text-gray-400 text-[12px] font-bold font-konkhmer">
                  Based in Umuahia
                  <GoDotFill className="text-gray-300" />
                  <span>Focus: Early stage founders</span>
                </p>
              </div>
              <div className="flex flex-col justify-start">
                <div className="w-8 h-8 rounded-[10px] bg-gray-400"></div>
                <h4 className='"text-black text-[16px] font-konkhmer font-semibold mt-3'>
                  Fatima Lawal
                </h4>
                <h3 className=" font-konkhmer text-sm">
                  Venture & Partnership
                </h3>
                <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-2">
                  The Program Director leads and coordinates key <br />
                  initiatives, ensuring they run effectively and <br /> achieve
                  meaningful impact.
                </p>
                <p className="flex items-center gap-3 mt-2 text-gray-400 text-[12px] font-bold font-konkhmer">
                  Based in Umuahia
                  <GoDotFill className="text-gray-300" />
                  <span>Focus: Early stage founders</span>
                </p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex flex-col justify-start">
                <div className="w-8 h-8 rounded-[10px] bg-gray-400"></div>
                <h4 className='"text-black text-[16px] font-konkhmer font-semibold mt-3'>
                  Chinedu Okafor
                </h4>
                <h3 className=" font-konkhmer text-sm">Program director</h3>
                <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-2">
                  The Program Director leads and coordinates key <br />
                  initiatives, ensuring they run effectively and <br /> achieve
                  meaningful impact.
                </p>
                <p className="flex items-center gap-3 mt-2 text-gray-400 text-[12px] font-bold font-konkhmer">
                  Based in Umuahia
                  <GoDotFill className="text-gray-300" />
                  <span>Focus: Early stage founders</span>
                </p>
              </div>
              <div className="flex flex-col justify-start">
                <div className="w-8 h-8 rounded-[10px] bg-gray-400"></div>
                <h4 className='"text-black text-[16px] font-konkhmer font-semibold mt-3'>
                  Tunde Alabi
                </h4>
                <h3 className=" font-konkhmer text-sm">Community Lead</h3>
                <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-2">
                  The Program Director leads and coordinates key <br />
                  initiatives, ensuring they run effectively and <br /> achieve
                  meaningful impact.
                </p>
                <p className="flex items-center gap-3 mt-2 text-gray-400 text-[12px] font-bold font-konkhmer">
                  Based in Umuahia
                  <GoDotFill className="text-gray-300" />
                  <span>Focus: Early stage founders</span>
                </p>
              </div>
              <div className="flex flex-col justify-start">
                <div className="w-8 h-8 rounded-[10px] bg-gray-400"></div>
                <h4 className='"text-black text-[16px] font-konkhmer font-semibold mt-3'>
                  Fatima Lawal
                </h4>
                <h3 className=" font-konkhmer text-sm">
                  Venture & Partnership
                </h3>
                <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-2">
                  The Program Director leads and coordinates key <br />
                  initiatives, ensuring they run effectively and <br /> achieve
                  meaningful impact.
                </p>
                <p className="flex items-center gap-3 mt-2 text-gray-400 text-[12px] font-bold font-konkhmer">
                  Based in Umuahia
                  <GoDotFill className="text-gray-300" />
                  <span>Focus: Early stage founders</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[75vh] bg-blue-50 mt-5">
        <div className="w-[85%] mx-auto pt-7">
          <h3 className="text-2xl text-black font-konkhmer font-semibold">
            Our story & legal information
          </h3>
          <p className="text-gray-400 text-[13px] font-konkhmer font-semibold mt-3">
            How we started, how we operate, and the impact we are building
            together
          </p>
          <div className="flex justify-between items-center w-[85%] mx-auto mt-5">
            <div className="w-[50%] h-80 bg-white rounded-2xl p-5">
              <h4 className="text-black text-[16px] font-konkhmer font-semibold mt-3">
                From grassroots meetups to a state-wide platform
              </h4>
              <p className="flex flex-col gap-5 text-gray-400 text-[13px] font-konkhmer mt-3">
                <span>
                  What began as small grassroots meetups grew into a community
                  where local founders shared ideas, learned, and built
                  meaningful connections. These gatherings laid the foundation
                  for collaboration, mentorship, and purpose.
                </span>
                <span>
                  As interest grew, we formalized programs, workshops, and
                  events to reach a wider audience across the state. This gave
                  entrepreneurs access to resources, guidance, and networks to
                  scale their ventures.
                </span>
                <span>
                  Today, the platform spans Abia, connecting innovators from
                  every corner and amplifying local talent. It showcases success
                  stories and creates systemic support that drives sustainable
                  growth and impact.
                </span>
              </p>
            </div>
            <div className="w-[45%] h-80 bg-white rounded-2xl p-5">
              <p className="flex flex-col text-gray-400 text-[13px] font-konkhmer mt-3">
                <span className="flex justify-between items-center">
                  <span>Registered Entity:</span>
                  <span>StartUp Abia Ltd.</span>
                </span>
                <span className="flex justify-between items-center">
                  <span>CAC Registration Number:</span>
                  <span>RC12345678.</span>
                </span>
                <span className="flex justify-between items-center">
                  <span>Type:</span>
                  <span>Private Limited Company (Ltd)</span>
                </span>
                <span className="flex justify-between items-center">
                  <span>Location:</span>
                  <span>Umuahia, Abia State, Nigeria</span>
                </span>
              </p>
              <h4 className="text-black text-[16px] font-konkhmer font-semibold mt-3">
                Vision
              </h4>
              <p className="flex flex-col gap-5 text-gray-400 text-[13px] font-konkhmer mt-3">
                <span>Abia as a leading innovation hub in West Africa.</span>
                <span>
                  Our vision is to position Abia as West Africa’s leading
                  innovation hub by nurturing startups, attracting global talent
                  and investment, and promoting research-driven, homegrown
                  solutions. We aim to create sustainable economic impact,
                  showcase local innovations worldwide, and build strong
                  partnerships that strengthen the state’s entrepreneurial
                  ecosystem.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[30vh] bg-white">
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
