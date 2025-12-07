const NavBar = () => {
  return (
    <div className="w-[85%] mx-auto flex justify-between items-center mt-4">
      <div className="flex gap-2 items-center w-[50%]">
        <div className="w-8 h-8 bg-blue-600 rounded-sm"></div>
        <h1 className="font-bold font-konkhmer">StartUp Abia</h1>
      </div>
      <div className="w-[35%]">
        <ul className="flex justify-between font-konkhmer text-gray-400 text-sm">
          <li>About</li>
          <li>Programs</li>
          <li>Apply</li>
          <li>Events</li>
          <li>Blog</li>
          <li>Contact</li>
        </ul>
      </div>
      <div className="bg-blue-500 text-white h-8 w-24 p-1 rounded-lg flex justify-center items-center text-center text-sm font-konkhmer">
        Apply Now
      </div>
    </div>
  );
};
export default NavBar;
