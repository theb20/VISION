const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
        Bienvenue sur <span className="text-indigo-600">VISION+</span>
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Ceci est votre nouvelle structure scalable avec React, Tailwind et React Router.
      </p>
      <div className="mt-8">
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
          Commencer
        </button>
      </div>
    </div>
  );
};

export default Home;
