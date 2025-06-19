import React, { useEffect, useState } from 'react';
import expriencesImg from "../../assets/expricences.png";
import Button from '../../components/Button';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Expricences = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };
  const words = ["we", "provide", "you", "the", "best", "experience"];
  const colors = ["#e63946", "#f4a261", "#2a9d8f", "#264653", "#8ecae6", "#ffb703"];
  const [visibleWords, setVisibleWords] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const typingInterval = setInterval(() => {
      if (index < words.length) {
        setVisibleWords((prev) => [...prev, words[index]]);
        setIndex((prev) => prev + 1);
      } else {
        setTimeout(() => {
          setVisibleWords([]);
          setIndex(0);
        }, 500);
      }
    }, 300);

    return () => clearInterval(typingInterval);
  }, [index]);

  return (
    <motion.section
      ref={ref}
      variants={fadeInUp}
      initial="hidden"
      animate={controls}
      className='my-24 section-container flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8'
    >
      <motion.div
        className='md:w-1/2 md:h-[547px]'
        whileHover={{ rotateY: 180 }}
        transition={{ duration: 0.6 }}
      >
        <motion.img
          src={expriencesImg}
          alt="Experiences"
          className='h-full w-full object-cover rounded'
          animate={{
            y: [0, -5, 0, 5, 0],
            x: [0, 3, 0, -3, 0],
          }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 6,
            ease: "easeInOut",
          }}
        />
      </motion.div>
      <div className='md:w-1/2 mx-auto'>
        <motion.h3
          className="text-lg font-semibold text-primary mb-4 inline-block"
          whileHover={{ scale: 1.1, y: -4 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Experiences
        </motion.h3>

        <h2 className='text-3xl font-bold mb-4 capitalize lg:w-1/2 flex flex-wrap gap-2'>
          {visibleWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{ color: colors[i % colors.length] }}
            >
              {word}
            </motion.span>
          ))}
        </h2>
        <p className='text-secondary dark:text-white mb-5 lg:w-2/3'>
          You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and luxurious style and with premium quality materials.
        </p>
        <Button text="More Info" />
      </div>
    </motion.section>
  );
};

export default Expricences;
