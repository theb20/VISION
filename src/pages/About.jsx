const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">À propos de VISION+</h1>
      <p className="text-gray-700 leading-relaxed mb-4">
        Cette application a été configurée pour être à la fois performante et scalable.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        <li>Tailwind CSS pour le styling atomique</li>
        <li>React Router pour la navigation</li>
        <li>Structure de dossiers modulaire</li>
        <li>Layouts réutilisables</li>
      </ul>
    </div>
  );
};

export default About;
