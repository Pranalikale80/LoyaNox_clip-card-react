import { Menu } from "lucide-react";


const CardOne = () => {
  return (
    <article className=" relative w-[260px] rounded-3xl overflow-hidden group cursor-pointer">

      <img
        src="/img-1.png"
        className="rounded-3xl transition duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black"></div>

      <div className="absolute bottom-6 left-6 text-white">
        <h2 className="text-xl font-bold">JINX</h2>
        <span className="text-sm">Frontend Developer</span>
      </div>

      {/* ICON */}
      <div className="absolute top-4 right-4 w-8 h-8 bg-yellow-400 shadow-lg rounded-full flex items-center justify-center group-hover:rotate-[-45deg] transition">
        <Menu size={18} />
      </div>

      {/* INFO */}
      <div className="absolute inset-0 flex flex-col justify-center text-white p-6 bg-black/60 backdrop-blur-md opacity-0 group-hover:opacity-100 transition duration-500 z-20">

        <h2 className="text-2xl font-bold mb-2">JINX</h2>

        <p className="text-sm mb-4">
        Frontend developer, I create web pages with UI/UX interface.
        </p>

        <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-yellow-400 text-black px-3 py-1 rounded-md shadow-md hover:shadow-xl w-fit     pointer-events-auto"
         onClick={() => console.log("CLICKED")}
        >
        Follow Me
        </a>

      </div>

    </article>
  );
};

export default CardOne;