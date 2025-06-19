import { useContext, useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { products } from "../../utils/products";
import btnIcon from "../../assets/button-icon.png";
import ProductCard from "./ProductCard";
import { ThemeContext } from "../../context/ThemeContext";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const Products = ({ headline }) => {
  const { isDarkMode } = useContext(ThemeContext);
  const [showAll, setShowAll] = useState(false);
  const categories = ["Chair", "Beds", "Sofa", "Lamp"];
  const [selectedCategory, setSelectedCategory] = useState("Chair");
  const secondSliderRef = useRef(null);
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

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
  const headingControls = useAnimation();
  const [headingRef, headingInView] = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  useEffect(() => {
    if (headingInView) {
      headingControls.start("visible");
    } else {
      headingControls.start("hidden");
    }
  }, [headingInView, headingControls]);

  const headingVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory
  );

  const firstSet = filteredProducts.slice(0, 4);
  const remainingSet = filteredProducts.slice(4);

  useEffect(() => {
    if (showAll && secondSliderRef.current) {
      setTimeout(() => {
        secondSliderRef.current.slickGoTo(0);
      }, 100);
    }
  }, [showAll]);

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };
  return (
    <div className={`${isDarkMode ? "bg-gray-900 text-white" : "bg-secondary-bg"}`}>
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="section-container"
      >
        <h2 className="text-4xl font-bold text-center my-8 flex flex-wrap justify-center gap-2">
          {headline.split(" ").map((word, index) => (
            <motion.span
              key={index}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="inline-block cursor-pointer"
            >
              {word}
            </motion.span>
          ))}
        </h2>
        <div className="bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-16">
          <div className="flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAll(false);
                }}
                className={`py-1.5 sm:px-5 px-8 rounded-full ${selectedCategory === category
                    ? "bg-white text-[#808080]"
                    : "text-secondary"
                  } hover:bg-primary hover:text-white transition-colors`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <Slider {...sliderSettings} className="px-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="px-2"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </Slider>

        {!showAll && remainingSet.length > 0 && (
          <div className="flex justify-center items-center mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="text-primary font-bold flex items-center px-4 py-2 rounded-full hover:text-white gap-1 hover:bg-secondary transition-colors"
            >
              View All
              <img src={btnIcon} alt="" />
            </button>
          </div>
        )}
        {showAll && remainingSet.length > 0 && (
          <motion.div
            className="mt-16"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <Slider ref={secondSliderRef} {...sliderSettings} className="px-6">
              {remainingSet.map((product, index) => (
                <motion.div key={index} variants={cardVariants} className="px-2">
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </Slider>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
const SampleNextArrow = (props) => {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/3 -right-4 transform -translate-y-1/2 z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md cursor-pointer"
      onClick={onClick}
    >
      <FaArrowRight className="text-black" />
    </div>
  );
};

const SamplePrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/3 -left-4 transform -translate-y-1/2 z-10 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md cursor-pointer"
      onClick={onClick}
    >
      <FaArrowLeft className="text-black" />
    </div>
  );
};

export default Products;
