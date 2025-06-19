import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import bannerImg from '../../assets/banner.png';
import { FaSearch } from 'react-icons/fa';
import { ThemeContext } from '../../context/ThemeContext';
import { BsMoon, BsSun } from 'react-icons/bs';
import TooltipButton from '../../components/TooltipButton';
const words = [
  { text: 'Make', color: 'hover:text-red-500' },
  { text: 'your', color: 'hover:text-blue-500' },
  { text: 'interior', color: 'hover:text-green-500' },
  { text: 'more', color: 'hover:text-purple-500' },
  { text: 'minimalistic', color: 'hover:text-yellow-500' },
  { text: '&', color: 'hover:text-pink-500' },
  { text: 'modern', color: 'hover:text-indigo-500' },
];

const wordVariant = {
  hidden: { y: -50, opacity: 0, scale: 0.8 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};
const Hero = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.section
      className={`min-h-[1000px] h-[100vh] md:h-[120vh] lg:h-[130vh] bg-cover bg-center text-white`}
      style={{ backgroundImage: `url(${bannerImg})` }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <motion.div
        className="relative md:pt-44 pt-28 px-4 text-center md:w-1/2 mx-auto space-y-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.h1
          className="text-4xl lg:text-5xl lg:leading-tight leading-snug font-medium flex flex-wrap gap-2 justify-center text-center"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={wordVariant}
              className={`transition-colors duration-300 cursor-pointer ${word.color}`}
            >
              {word.text}
            </motion.span>
          ))}
        </motion.h1>
        <p className='text-xl lg:w-full mx-auto'>
          Turn your room with panto into a lot more minimalist <br /> and modern with ease and speed
        </p>


        <div className="relative inline-block z-30 w-full md:w-80 group">

          <div className="absolute inset-0 rounded-full p-[2px] group-focus-within:bg-gradient-to-r group-focus-within:from-gray-800 group-focus-within:via-gray-400 group-focus-within:to-primary transition-all duration-500">
            <div className="w-full h-full rounded-full bg-white/25"></div>
          </div>
          <input
            type="text"
            placeholder="Search furniture"
            className="relative w-full px-6 py-2 rounded-full border border-gray-300 text-white bg-transparent focus:outline-none z-10"
          />

          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-primary rounded-full cursor-pointer z-20 transition-transform duration-300 hover:-translate-y-3">
            <FaSearch className="text-white" />
          </div>

        </div>

      </motion.div>
      <div className='hidden xl:block absolute bottom-40 left-24'>
        <TooltipButton position="bottom" />
      </div>
      <div className='hidden xl:block absolute bottom-52 left-96'>
        <TooltipButton position="bottom" />
      </div>
      <div className='hidden xl:block absolute bottom-24 right-[820px]'>
        <TooltipButton position="bottom" />
      </div>
      <div className="absolute bottom-16 right-16 z-40">
        <button
          onClick={toggleTheme}
          className="focus:outline-none font-bold text-lg bg-black text-white p-5 rounded-full"
        >
          {isDarkMode ? <BsSun className="text-yellow-300" /> : <BsMoon />}
        </button>
      </div>
    </motion.section>
  );
};

export default Hero;
