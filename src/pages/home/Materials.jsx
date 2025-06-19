import React, { useEffect } from 'react';
import material3 from "../../assets/material3.png";
import material1 from "../../assets/material1.png";
import material2 from "../../assets/material2.png";
import Button from '../../components/Button';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
const Materials = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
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

  return (
    <motion.section
      ref={ref}
      variants={fadeInUp}
      initial="hidden"
      animate={controls}
      className='my-24 section-container flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8'
    >
      {/* Text Content */}
      <div className='md:w-1/2 mx-auto'>
        <motion.h3
          className="text-lg font-semibold text-primary mb-4 inline-block"
          whileHover={{ scale: 1.1, y: -4 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          Mayerials
        </motion.h3>

        <h2 className='text-3xl font-bold mb-4 capitalize lg:w-1/2'>
          Very serious materials for making furniture
        </h2>
        <p className='text-secondary dark:text-white mb-5 lg:w-2/3'>
          Because panto was very serious about designing furniture for our environment,
          using a very expensive and famous capital but at a relatively low price
        </p>
        <Button text="More Info" />
      </div>

      {/* Images */}
      <div className='md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center '>
        <div>
          <motion.img
            src={material1}
            alt="material1"
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          />
          <motion.img
            src={material2}
            alt="material2"
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          />

        </div>
        <div className='md:col-span-2 col-span-1'>
          <motion.img
            src={material3}
            alt="material3"
            className='w-full md:h-[547px]'
            whileHover={{ rotateY: 180 }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </div>
    </motion.section>
  );
};

export default Materials;
