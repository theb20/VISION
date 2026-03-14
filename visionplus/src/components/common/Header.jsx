import { Link } from 'react-router-dom';

const Header = () => {
  const navItems = [
    { to: '/', label: 'Accueil' },
    { to: '/projects', label: 'Projets' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
    { to: '/about', label: 'À propos' },
  ];
  return (

    <header className="bg-white shadow-md flex justify-between items-center p-4 px-33">
      <div className="logo">
        <h1 className="text-2xl font-bold text-indigo-600">Vision+ Studio</h1>
      </div>
      <nav aria-label="Navigation principale">
        <ul className="flex space-x-6 text-gray-600 font-medium list-none m-0 p-0">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="hover:text-indigo-600 uppercase transition">
                {item.label.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
