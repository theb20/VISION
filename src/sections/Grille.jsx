export default function Realisations() {
  const projects = [
    {
      id: 1,
      image: "https://cdn.moviefone.com/image-assets/83533/bRBeSHfGHwkEpImlhxPmOcUsaeg.jpg?d=360x540&q=80",
    },
    {
      id: 2,
      image: "https://static0.srcdn.com/wordpress/wp-content/uploads/2020/11/Greatest-Movies-Of-All-Time-for-4K-TV.jpg",
    },
    {
      id: 3,
      image: "https://4kwallpapers.com/images/walls/thumbs_2t/11684.jpg",
    },
    {
      id: 4,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwuHqRLG_8PQtZ4v8qy8Asw7BCVX5g05xgqq4EIoxwTX69Ko-9ViSYAOM&s=10",
    },
  ];

  return (
    <section className="relative bg-[#e9e9e9] rounded-t-3xl mb-24 px-6">
      {/* Ligne du haut */}
      <div className="max-w-6xl mx-auto">
        <div className="relative w-full -top-1 h-2.5 bg-gradient-to-r from-[#0a0a5e] to-[#2f45ff] rounded-full mb-12" />

        {/* Titre */}
        <h2 className="text-center text-4xl md:text-5xl font-black uppercase tracking-tight bg-gradient-to-r from-[#05052e] to-[#3d4fff] bg-clip-text text-transparent mb-20">
          Nos Réalisations
        </h2>

        {/* Grille */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {projects.map((project) => (
            <div
              key={project.id}
              className="overflow-hidden rounded-3xl shadow-lg"
            >
              <img
                src={project.image}
                alt="Projet"
                className="w-full h-[260px] object-cover hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>

        {/* Bouton + ligne du bas */}
        <div className="relative mt-20 -bottom-8 flex justify-center">
          <div className="absolute top-1/2 left-0 w-full h-2.5 bg-gradient-to-r from-[#0a0a5e] to-[#2f45ff] -translate-y-1/2 rounded-full" />

          <button className="relative z-10 px-10 py-4 rounded-full bg-gradient-to-b from-[#1f2dff] to-[#06064f] text-white font-extrabold uppercase text-lg shadow-[0_8px_20px_rgba(0,0,255,0.4)] hover:scale-105 transition">
            Voir Plus
          </button>
        </div>
      </div>
    </section>
  );
}