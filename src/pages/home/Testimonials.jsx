import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion, useInView } from 'framer-motion';

import testimonialBG1 from '../../assets/testimonial1.png';
import testimonialBG2 from '../../assets/testimonial2.png';
import testimonialBG3 from '../../assets/testimonial3.png';

import reviewer1 from '../../assets/reviewer1.png';
import reviewer2 from '../../assets/reviewer2.png';
import reviewer3 from '../../assets/reviewer3.png';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import Rating from '../../components/Rating';

const Testimonials = () => {
  const reviews = [
    {
      name: 'John Doe',
      review: 'Panto made my room feel more alive and minimalist. Highly recommend!',
      image: reviewer1,
      coverImg: testimonialBG1,
      rating: 4,
    },
    {
      name: 'Jane Smith',
      review: 'Great designs and superb service! I love my new living space.',
      image: reviewer2,
      coverImg: testimonialBG2,
      rating: 5,
    },
    {
      name: 'Michael Brown',
      review: 'Very easy to work with. Turned my home into a cozy, modern sanctuary!',
      image: reviewer3,
      coverImg: testimonialBG3,
      rating: 4,
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="section-container px-8"
    >
      <div className="text-center mb-12">
        <motion.h3
          className="text-lg font-semibold text-primary mb-4 inline-block"
          whileHover={{ scale: 1.1, y: -4 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          Testimonials
        </motion.h3>

        <h2 className="text-4xl font-bold flex flex-wrap justify-center gap-2">
          {'What Our Clients Say'.split(' ').map((word, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="inline-block cursor-pointer"
            >
              {word}
            </motion.span>
          ))}
        </h2>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 40 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
        }}
        navigation={true}
        modules={[Pagination, Autoplay, Navigation]}
        className="md:max-w-7xl mx-auto relative rounded"
      >
        {reviews.map((review, index) => (
          <SwiperSlide
            key={index}
            className="bg-no-repeat bg-cover rounded-lg"
            style={{ backgroundImage: `url(${review.coverImg})` }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="w-full h-full"
            >
              <div className="md:h-[547px] flex justify-center items-center mb-4">
                <div className="mt-16 mb-5 bg-white border rounded-xl md:w-4/5 w-full p-4 relative">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="size-20 absolute -top-5 left-1/2 -translate-x-1/2 rounded-full ring-8 ring-white object-cover"
                  />
                  <div className="mt-16 text-center">
                    <h3 className="text-lg font-semibold dark:text-black">{review.name}</h3>
                    <p className="mb-3 dark:text-black">Verified Customer</p>
                    <p className="text-gray-500 dark:text-black mb-4">"{review.review}"</p>
                    <div className="w-full mx-auto mb-2 flex items-center justify-center text-center">
                      <Rating rating={review.rating} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.div>
  );
};
export default Testimonials;
