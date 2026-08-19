function Header() {
  return (
    <header className="flex justify-between items-center p-6">
      <img src="/logo.svg" alt="Typemaster logo" />

      <button className="bg-gray-200 px-5 py-3 rounded-md  font-bold uppercase hover:bg-blue-950 hover:text-white transition-all duration-300">
        Pre-order now
      </button>
    </header>
  );
}

export default Header;
