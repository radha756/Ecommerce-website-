import React, { useState, useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const NewArrivals = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);


  const newArrivals = [
    {
      _id: "1",
      name: "Vintage Leather Jacket",
      price: 120,
      images: [
        {
          url: "https://picsum.photos/500/500?random=1",
          altText: "Vintage Leather Jacket",
        },
      ],
    },
    {
      _id: "2",
      name: "Floral Summer Dress",
      price: 85,
      images: [
        {
          url: "https://picsum.photos/500/500?random=2",
          altText: "Floral Summer Dress",
        },
      ],
    },
    {
      _id: "3",
      name: "Classic Denim Jeans",
      price: 99,
      images: [
        {
          url: "https://picsum.photos/500/500?random=3",
          altText: "Classic Denim Jeans",
        },
      ],
    },
    {
      _id: "4",
      name: "Casual Hoodie",
      price: 75,
      images: [
        {
          url: "https://picsum.photos/500/500?random=4",
          altText: "Casual Hoodie",
        },
      ],
    },
    {
      _id: "5",
      name: "Boho Maxi Dress",
      price: 110,
      images: [
        {
          url: "https://picsum.photos/500/500?random=5",
          altText: "Boho Maxi Dress",
        },
      ],
    },
    {
      _id: "6",
      name: "Trendy Sneakers",
      price: 150,
      images: [
        {
          url: "https://picsum.photos/500/500?random=6",
          altText: "Trendy Sneakers",
        },
      ],
    },
    {
      _id: "7",
      name: "Denim Skirt",
      price: 60,
      images: [
        {
          url: "https://picsum.photos/500/500?random=7",
          altText: "Denim Skirt",
        },
      ],
    },
    {
      _id: "8",
      name: "Smart Casual Shirt",
      price: 95,
      images: [
        {
          url: "https://picsum.photos/500/500?random=8",
          altText: "Smart Casual Shirt",
        },
      ],
    },
  ];

  const handleMouseDown = (e) => {
  setIsDragging(true);
  setStartX(e.pageX - scrollRef.current.offsetLeft);
  setCanScrollLeft(scrollRef.current.scrollLeft);
  };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const x = e.pageX - scrollRef.current.offsetLeft;
      const walk = x - startX;
      scrollRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUpOrLeave = () => {
      setIsDragging(false);
    };

  // Scroll function
  const scroll = (direction) => {
    const scrollAmount = direction === "left" ? -300 : 300;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  // Update scroll buttons visibility
  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (container) {
      const scrollLeft = container.scrollLeft;
      const clientWidth = container.clientWidth;
      const scrollWidth = container.scrollWidth;
  
      const epsilon = 5; // small margin for error
  
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - epsilon);
    }
    
    console.log({
      scrollLeft: container.scrollLeft,
      clientWidth: container.clientWidth,
      containerScrollWidth: container.scrollWidth,
      offSetLeft: scrollRef.current.offsetLeft,
    })
  };  

  // Attach event listeners to update scroll buttons
  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollButtons);
      updateScrollButtons(); // Initial check
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", updateScrollButtons);
      }
    };
  }, []);

  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto text-center mb-10 relative">
        <h2 className="text-3xl font-bold mb-4">Explore New Arrivals</h2>
        <p className="text-lg text-gray-600 mb-8">
          Discover the latest styles straight off the runway, freshly added to keep your wardrobe on the cutting edge of fashion.
        </p>

        {/* Scroll Buttons */}
        <div className="absolute right-0 bottom-[-30px] flex space-x-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`p-2 rounded ${
              canScrollLeft ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`p-2 rounded ${
              canScrollRight ? "bg-white text-black" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <FiChevronRight className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        ref={scrollRef}
        className={`container mx-auto overflow-x-scroll flex space-x-6 relative ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
    
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {newArrivals.map((product) => (
          <div key={product._id} className="min-w-[100%] sm:min-w-[50%] lg:min-w-[30%] relative">
            <img
              src={product.images[0]?.url}
              alt={product.images[0]?.altText || product.name}
              className="w-full h-[500px] object-cover rounded-lg"
              draggable="false"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 backdrop-blur-md text-white p-4 rounded-b-lg">
              <Link to={`/product/${product._id}`} className="block">
                <h4 className="font-medium">{product.name}</h4>
                <p className="mt-1">${product.price}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
