import React, { useContext } from 'react';
import { FiPlus } from "react-icons/fi";
import { motion } from 'framer-motion';
import Rating from '../../components/Rating';
import { CartContext } from '../../context/CartContext';
import { getImgUrl } from '../../utils/getImgUrl';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="rounded overflow-hidden cursor-pointer"
    >
      <motion.div
        whileHover={{ rotateY: 180 }}
        transition={{ duration: 0.6 }}
        className="bg-[#FAFAFA] perspective"
        style={{ backfaceVisibility: 'hidden' }}
      >
        <img
          src={getImgUrl(`${product.imageUrl}`)}
          alt={product.name}
          className="w-full h-full object-cover px-8 py-2 rounded"
        />
      </motion.div>

      <div className={`p-6 dark:bg-black bg-white shadow-sm`}>
        <h4 className="text-base mb-1">{product.category}</h4>
        <h3 className="font-semibold text-xl mb-2">{product.name}</h3>
        <Rating rating={product.rating} />
        <div className="mt-5 flex justify-between items-center">
          <p className="text-secondary dark:text-white font-bold text-lg">
            <sup>$</sup> <span>{product.price}</span>
          </p>
          <button
  className="bg-secondary hover:bg-primary transition-colors p-2 rounded-full text-white"
  onClick={() => addToCart(product)}
>
  <FiPlus />
</button>

        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
