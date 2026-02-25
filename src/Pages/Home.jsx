import React from 'react';

const Home = () => {
  return (
    <section className="relative h-screen bg-[url(/back.jpg)] bg-cover bg-no-repeat bg-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-7xl font-bold mb-4 text-white">
          Welcome to <span className="text-[#FDF6E3] stroke-black stroke-2">Organic Connect</span>
        </h1>
        <p className="text-3xl max-w-3xl mb-6 uppercase text-[#FDF6E3]">
          Bridging the gap between <span className="text-[#4CAF50] font-semibold">genuine organic</span> farmers and health-conscious consumers.
        </p>
        <a
          href="/marketplace"
          className="px-6 font-bold py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Explore Marketplace
        </a>
      </div>
    </section>
  );
};



export default Home;
