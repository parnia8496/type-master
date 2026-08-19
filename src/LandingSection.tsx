function LandingSection() {
  return (
    <>
      <div className="flex justify-between">
        <section className="flex flex-col mt-50">
          <h1 className=" text-[56px] font-extrabold uppercase max-w-50 leading-12 text-gray-800">
            Typemaster keyboard
          </h1>
          <p className="mt-5 text-gray-600 w-130">
            Improve your productivity and gaming without breaking the bank.
            Upgrade to a high quality mechanical typing experience.
          </p>
          <button className="bg-orange-600 px-5 py-3 rounded-md font-bold uppercase hover:bg-orange-300 text-white transition-all duration-300 w-50 mt-10">
            Pre-order now
          </button>
        </section>
        <img
          src="/image-keyboard.jpg"
          alt="image-keyboard"
          className="w-150 h-120 rounded-2xl shadow-2xl mt-10"
        />
      </div>
      <div className="flex justify-around mt-20">
        <div className="relative">
          <img
            src="/image-phone-and-keyboard.jpg"
            alt="image-phone-and-keyboard"
            className="w-70 h-150 rounded-2xl"
          />
          <div className="absolute inset-0 bg-orange-500/70 rounded-2xl"></div>
        </div>
        <img
          src="/image-glass-and-keyboard.jpg"
          alt="image-glass-and-keyboard"
          className="w-140 h-150 rounded-2xl"
        />
        <div className="max-w-80 ml-20 flex flex-col items-center justify-center">
          <h2 className=" text-[36px] leading-10  font-extrabold uppercase">
            Mechanical wireless keyboard
          </h2>
          <p className="mt-5 text-gray-600">
            The Typemaster keyboard boasts top-notch build and practical design.
            It offers a wide variety of switches and keycaps, along with
            reliable wireless connectivity.
          </p>
        </div>
      </div>
    </>
  );
}

export default LandingSection;
