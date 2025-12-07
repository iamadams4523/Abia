const Footer = () => {
  return (
    <>
      <div className="w-full h-[30vh] mb-4 ">
        <div className="w-[85%] flex justify-between items-center mx-auto mt-6">
          <div className="flex flex-col ">
            <div className="flex gap-2 items-center w-[50%]">
              <div className="w-8 h-8 bg-blue-600 rounded-sm"></div>
              <h1 className="font-bold font-konkhmer">StartUp Abia</h1>
            </div>
            <p className="font-konkhmer text-gray-400 text-sm mt-4">
              A dedicated platform connecting founders, talent,
              <br /> capital, and community to grow Abia’s next <br />
              generation of high-impact startups.
            </p>
            <p className="font-konkhmer text-gray-400 text-sm mt-5">
              © 2025 Startup Abia. All right reserved.
            </p>
          </div>
          <div className="flex flex-col ">
            <p className="font-konkhmer text-gray-400 text-sm mt-4">contact</p>
            <p className="font-konkhmer text-gray-400 text-sm mt-5">
              42 Innovation Drive, Umuahia, Abia State <br />{' '}
              hello@startupabia.com <br /> +234 (0) 800 000 0000
            </p>
          </div>
          <div className="flex flex-col ">
            <ul className="flex flex-col justify-between font-konkhmer text-gray-400 text-sm">
              <li>Privacy policy</li>
              <li>Terms of use</li>
              <li>Programs</li>
              <li>Support</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
export default Footer;
