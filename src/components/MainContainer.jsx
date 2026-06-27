import CardOne from "./CardOne";
import CardTwo from "./CardTwo";
import CardThree from "./CardThree";

const MainContainer = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black">

      {/* BACKGROUND */}
      <img
        src="/img-bg.png"
        className="absolute inset-0 w-full h-full object-cover"
        alt="bg"
      />

      {/* BLUR */}
      <div className="absolute inset-0 backdrop-blur-2xl"></div>

      {/* CARDS */}
      <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <CardOne />
        <CardTwo />
        <CardThree />
      </div>

    </div>
  );
};

export default MainContainer;