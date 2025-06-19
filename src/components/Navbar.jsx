import React, { useState, useEffect, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaShoppingBag, FaTimes } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';
const MotionNavLink = motion(NavLink);
const navItems = [
  { path: '/', label: 'Furniture' },
  { path: '/shop', label: 'Shop' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' },
];

const style = `
@keyframes vibrate {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-2px); }
  40% { transform: translateX(2px); }
  60% { transform: translateX(-2px); }
  80% { transform: translateX(2px); }
}
.vibrate-hover:hover {
  animation: vibrate 0.3s ease-in-out;
}
`;
const navVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 }
  }),
};

const NavItems = ({ toggleMenu }) => (
  <>
    <style>{style}</style>
    <ul className="flex flex-col md:flex-row items-center md:space-x-8 gap-8">
      {navItems.map((item, index) => (
        <motion.li
          key={index}
          custom={index}
          initial="hidden"
          animate="visible"
          variants={navVariants}
          onClick={toggleMenu}
        >
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              `${isActive ? 'text-primary font-bold' : 'hover:text-primary'} vibrate-hover transition`
            }
          >
            {item.label}
          </NavLink>
        </motion.li>
      ))}
    </ul>
  </>
);

const Navbar = () => {
  const { cartCount } = useContext(CartContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition duration-300 ease-in-out ${isScrolled ? 'bg-white shadow-md text-black' : 'bg-transparent text-white'
        }`}
    >
      <motion.nav
        className="max-w-screen-2xl container mx-auto py-6 px-4 flex justify-between items-center"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <MotionNavLink
          to="/"
          className="font-bold text-2xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          whileHover={{
            rotateY: 180,
            transition: { duration: 0.6, ease: "easeInOut" },
          }}
          style={{
            display: "inline-block",
            perspective: "1000px",
          }}
        >
          Panto
        </MotionNavLink>
        <div className="md:hidden text-xl cursor-pointer" onClick={toggleMenu}>
          {!isMenuOpen && <FaBars />}
        </div>
        <div className="hidden md:flex">
          <NavItems />
        </div>
        <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 flex flex-col items-center justify-center space-y-8 text-white transition-transform transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          } md:hidden`}>
          <div className="absolute top-4 right-4 text-xl cursor-pointer" onClick={toggleMenu}>
            <FaTimes />
          </div>
          <NavItems toggleMenu={toggleMenu} />
        </div>
        <div className="hidden md:block relative cursor-pointer">
          <FaShoppingBag className="text-xl" />
          <sup className="absolute top-0 -right-3 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {cartCount}
          </sup>
        </div>
      </motion.nav>
    </header>
  );
};
export default Navbar;
