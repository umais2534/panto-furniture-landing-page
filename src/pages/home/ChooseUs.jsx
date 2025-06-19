import React from 'react'
import Button from '../../components/Button'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ChooseUs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <style>
        {`
          .gradient-text {
            background: linear-gradient(270deg, #ff0080, #7928ca, #007cf0, #00dfd8, #ff0080);
            background-size: 400% 400%;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: rainbow 6s ease infinite;
          }

          @keyframes rainbow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <motion.section
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="section-container my-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center md:gap-12 gap-8 text-left"
      >
        <motion.div className="text-4xl font-bold gradient-text" variants={item}>
          Why <br /> Choosing Us
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <h3 className="text-2xl font-semibold mb-3">Luxury facilities</h3>
          <p className="text-base mb-2">
            The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.
          </p>
          <Button text="More Info" />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <h3 className="text-2xl font-semibold mb-3">Affordable Price</h3>
          <p className="text-base mb-2">
            You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are only here.
          </p>
          <Button text="More Info" />
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -10 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <h3 className="text-2xl font-semibold mb-3">Many Choices</h3>
          <p className="text-base mb-2">
            We provide many unique work space choices so that you can choose the workspace to your liking.
          </p>
          <Button text="More Info" />
        </motion.div>
      </motion.section>
    </>
  );
};

export default ChooseUs;
