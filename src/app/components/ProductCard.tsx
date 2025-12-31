import { motion } from "motion/react";
import { useState, useRef } from "react";
import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  imageUrl: string;
  title: string;
  price: string;
  rating: number;
}

export function ProductCard({ imageUrl, title, price, rating }: ProductCardProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation based on mouse position
    // Center of card is 0,0 rotation
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max rotation angle (in degrees)
    const maxRotation = 15;

    // Calculate rotation (inverted for natural feel)
    const rotY = ((x - centerX) / centerX) * maxRotation;
    const rotX = -((y - centerY) / centerY) * maxRotation;

    setRotateX(rotX);
    setRotateY(rotY);

    // Calculate glare position as percentage
    setGlareX((x / rect.width) * 100);
    setGlareY((y / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareX(50);
    setGlareY(50);
  };

  return (
    <div className="perspective-1000" style={{ perspective: "1000px" }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
        className="relative w-[350px] h-[450px] rounded-2xl overflow-hidden bg-white shadow-2xl cursor-pointer"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Glare effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-10"
          animate={{
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.3) 0%, transparent 50%)`,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
        />

        {/* Product Image */}
        <div className="relative h-[280px] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Card Content */}
        <div className="p-6 space-y-4">
          {/* Rating */}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            ))}
            <span className="ml-2 text-gray-600">({rating}.0)</span>
          </div>

          {/* Title */}
          <h3 className="text-gray-900">{title}</h3>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <span className="text-gray-900">{price}</span>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Shadow layer for depth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 20px rgba(0,0,0,0.1)",
          }}
        />
      </motion.div>
    </div>
  );
}
