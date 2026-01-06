const Navbar = () => {
  return (
    <nav className="relative z-20 w-full px-10 py-6 flex justify-between items-center">

      {/* BRAND */}
      <div className="text-sm font-medium tracking-wide text-white/90">
        Not Your College
      </div>

      {/* LINKS */}
      <div className="hidden md:flex gap-8 text-sm text-gray-400">
        <span className="cursor-pointer transition hover:text-[#C7F000]">
          Home
        </span>
        <span className="cursor-pointer transition hover:text-[#C7F000]">
          Videos
        </span>
        <span className="cursor-pointer transition hover:text-[#C7F000]">
          Why This Exists
        </span>
        <span className="cursor-pointer transition hover:text-[#C7F000]">
          About
        </span>
      </div>

    </nav>
  );
};

export default Navbar;
