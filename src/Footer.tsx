function Features() {
  const features = [
    {
      image: "/icon-compatible.svg",
      title: "Highly compatible",
      description:
        "Easy to use and works well with all major computer brands, gaming consoles and mobile devices. Plug & play, no installation or driver needed.",
    },
    {
      image: "/icon-bluetooth.svg",
      title: "Wireless with bluetooth",
      description:
        "Powerful 2.4G RF technology allows you to connect the cordless keyboard from up to 30ft away. Simply plug the unifying receiver into your computer.",
    },
    {
      image: "/icon-battery.svg",
      title: "High capacity battery",
      description:
        "Equipped with a long-lasting built-in battery, you’ll never have to spend a dime on replaceable ones. Enjoy 40 hours of usage time between charges.",
    },
    {
      image: "/icon-light.svg",
      title: "RGB backlit modes",
      description:
        "Choose from 4 backlight brightness levels and adjustable breathing speed. Each key glows intensely in the dark and helps you type in low light conditions.",
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-32">
      {features.map((feature) => (
        <div key={feature.title}>
          <div className="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center">
            <img src={feature.image} alt="" className="w-8" />
          </div>

          <h3 className="mt-12 text-2xl font-extrabold uppercase leading-none text-gray-900">
            {feature.title}
          </h3>

          <p className="mt-6 text-gray-500 leading-relaxed">
            {feature.description}
          </p>
        </div>
      ))}
    </section>
  );
}

export default Features;
