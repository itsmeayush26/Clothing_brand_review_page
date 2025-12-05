import React, { useState } from "react";
import {
  Star,
  ThumbsUp,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  RotateCcw,
  Shield,
  ChevronDown,
  Check,
} from "lucide-react";

const ProductPage = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("32");
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedReview, setExpandedReview] = useState(null);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  const productImages = [
    "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&q=80",
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=1200&q=80",
    "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=1200&q=80",
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&q=80",
  ];

  const filters = [
    { id: "all", label: "All Reviews", count: 124 },
    { id: "quality", label: "Quality", count: 89 },
    { id: "fit", label: "Fit & Sizing", count: 67 },
    { id: "value", label: "Value", count: 45 },
    { id: "style", label: "Style", count: 92 },
  ];

  const reviews = [
    {
      id: 1,
      author: "Rajesh Kumar",
      location: "Mumbai, India",
      date: "2 weeks ago",
      rating: 5,
      title: "Perfect Fit and Premium Quality",
      content:
        "These trousers exceeded my expectations! The tailored fit waistband is genius - it actually stays in place without being uncomfortable. The fabric feels premium and the functional cross pockets are incredibly practical. Wore them to a client meeting and received multiple compliments.",
      tags: ["quality", "fit", "style"],
      verified: true,
      helpful: 34,
      images: 3,
    },
    {
      id: 2,
      author: "Amit Patel",
      location: "Bangalore, India",
      date: "1 month ago",
      rating: 5,
      title: "Worth Every Rupee",
      content:
        "I was hesitant about the price initially, but these are hands down the best formal trousers I've owned. The charcoal black color is sophisticated, the material doesn't wrinkle easily, and the fit is impeccable. The cross pockets are deep enough for phone and keys. Professional tailoring quality.",
      tags: ["value", "quality", "style"],
      verified: true,
      helpful: 28,
      images: 2,
    },
    {
      id: 3,
      author: "Sanjay Reddy",
      location: "Hyderabad, India",
      date: "3 weeks ago",
      rating: 4,
      title: "Great Trousers, True to Size",
      content:
        "Ordered my usual size 32 and they fit perfectly. The length is spot on and the waistband adjustment feature is very useful after lunch meetings! Material quality is excellent - feels breathable even in warm weather. Only minor issue is they need dry cleaning, but that's expected for this quality.",
      tags: ["fit", "quality"],
      verified: true,
      helpful: 19,
      images: 1,
    },
    {
      id: 4,
      author: "Vikram Singh",
      location: "Delhi, India",
      date: "5 days ago",
      rating: 5,
      title: "Office Wardrobe Essential",
      content:
        "These have become my go-to work trousers. The functional cross pockets are surprisingly useful - I can actually carry my essentials without bulging. Pairs perfectly with blazers and the charcoal color matches everything. DMD quality is consistently good!",
      tags: ["style", "quality", "value"],
      verified: true,
      helpful: 12,
      images: 2,
    },
    {
      id: 5,
      author: "Arjun Mehta",
      location: "Chennai, India",
      date: "1 week ago",
      rating: 5,
      title: "Excellent Build Quality",
      content:
        "The stitching is impeccable and the fabric weight is just right - not too heavy, not too light. The tailored fit gives a polished look without being restrictive. Great for all-day wear in the office.",
      tags: ["quality", "fit"],
      verified: true,
      helpful: 15,
      images: 1,
    },
    {
      id: 6,
      author: "Karan Sharma",
      location: "Pune, India",
      date: "3 days ago",
      rating: 4,
      title: "Stylish and Comfortable",
      content:
        "Love the modern cut and the way these trousers drape. The cross pockets are functional and the waistband adjustment is a game changer. Would definitely recommend for professionals looking for quality formal wear.",
      tags: ["style", "fit", "value"],
      verified: true,
      helpful: 8,
      images: 2,
    },
  ];

  const filteredReviews =
    activeFilter === "all"
      ? reviews
      : reviews.filter((review) => review.tags.includes(activeFilter));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Premium Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-12">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                DMD CLOTHING
              </h1>
              <nav className="hidden md:flex gap-8 text-sm font-medium">
                <a
                  href="#"
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Men
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Women
                </a>
                <a
                  href="#"
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  New Arrivals
                </a>
                <a href="#" className="text-red-600 font-semibold">
                  Sale
                </a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-all">
                <Heart className="w-6 h-6 text-gray-700" />
              </button>
              <button className="relative p-2 hover:bg-gray-100 rounded-full transition-all">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  2
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Product Section - Amazon Style Layout */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Images */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex gap-4">
              {/* Thumbnail Column */}
              <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden transition-all duration-300 flex-shrink-0 ${
                      selectedImage === idx
                        ? "ring-2 ring-gray-900 shadow-lg scale-105"
                        : "ring-1 ring-gray-200 hover:ring-gray-400 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="flex-1 bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl overflow-hidden shadow-xl border border-gray-200 h-[600px]">
                <img
                  src={productImages[selectedImage]}
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="space-y-6">
            {/* Brand & Title */}
            <div>
              <p className="text-sm text-gray-600 mb-1">DMD Clothing</p>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                Premium Tailored Formal Trousers - Charcoal Black
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center gap-1">
                  <span className="text-xl font-bold text-gray-900">4.8</span>
                  <div className="flex ml-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
                <a
                  href="#reviews"
                  className="text-sm text-blue-600 hover:underline"
                >
                  124 ratings
                </a>
              </div>

              <div className="h-px bg-gray-200 my-4"></div>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-5">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-sm text-gray-600">Deal Price:</span>
                <span className="text-4xl font-bold text-red-600">₹2,499</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg text-gray-500 line-through">
                  M.R.P.: ₹4,999
                </span>
                <span className="bg-red-600 text-white px-3 py-1 rounded-md text-sm font-semibold">
                  Save 50%
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Inclusive of all taxes
              </p>
            </div>

            {/* Key Features */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Product Highlights
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Tailored Fit Waistband</strong> - Adjustable comfort
                    all day
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Functional Cross Pockets</strong> - Deep & secure
                    storage
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Premium Poly-Viscose</strong> - Wrinkle-resistant
                    fabric
                  </span>
                </li>
                {showAllFeatures && (
                  <>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>
                        <strong>Professional Tailoring</strong> - Impeccable
                        stitching quality
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>
                        <strong>Versatile Style</strong> - Perfect for office &
                        formal events
                      </span>
                    </li>
                  </>
                )}
              </ul>
              <button
                onClick={() => setShowAllFeatures(!showAllFeatures)}
                className="text-blue-600 text-sm font-medium mt-3 hover:underline flex items-center gap-1"
              >
                {showAllFeatures ? "Show less" : "Show more"}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    showAllFeatures ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Size:{" "}
                <span className="font-normal text-gray-600">
                  Select {selectedSize}
                </span>
              </label>
              <div className="grid grid-cols-5 gap-3">
                {["28", "30", "32", "34", "36"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg font-medium transition-all duration-200 ${
                      selectedSize === size
                        ? "bg-gray-900 text-white shadow-lg scale-105"
                        : "bg-white border-2 border-gray-300 hover:border-gray-900 text-gray-900"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <a
                href="#"
                className="text-sm text-blue-600 hover:underline mt-2 inline-block"
              >
                Size Chart
              </a>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                Quantity:
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border-2 border-gray-300 hover:bg-gray-100 font-bold transition-all"
                >
                  −
                </button>
                <input
                  type="text"
                  value={quantity}
                  readOnly
                  className="w-16 h-10 text-center border-2 border-gray-300 rounded-lg font-semibold"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border-2 border-gray-300 hover:bg-gray-100 font-bold transition-all"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]">
                Add to Cart
              </button>
              <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02]">
                Buy Now
              </button>
              <div className="flex gap-3">
                <button className="flex-1 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 font-medium">
                  <Heart className="w-5 h-5" />
                  Wishlist
                </button>
                <button className="flex-1 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 font-medium">
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>

            {/* Delivery & Returns */}
            <div className="bg-gray-50 rounded-xl p-5 space-y-3 border border-gray-200">
              <div className="flex items-start gap-3">
                <Truck className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Free Delivery</p>
                  <p className="text-sm text-gray-600">
                    Order within 2 hrs for delivery by tomorrow
                  </p>
                </div>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">Easy Returns</p>
                  <p className="text-sm text-gray-600">
                    30-day return policy. No questions asked.
                  </p>
                </div>
              </div>
              <div className="h-px bg-gray-200"></div>
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-gray-900">2 Year Warranty</p>
                  <p className="text-sm text-gray-600">
                    Extended warranty on all DMD products
                  </p>
                </div>
              </div>
            </div>

            {/* Product Details Table */}
            <div className="border border-gray-200 rounded-xl overflow-hidden">
              <h3 className="bg-gray-100 px-5 py-3 font-bold text-gray-900">
                Product Details
              </h3>
              <div className="divide-y divide-gray-200">
                <div className="grid grid-cols-3 px-5 py-3">
                  <span className="text-sm font-semibold text-gray-700">
                    Fabric
                  </span>
                  <span className="col-span-2 text-sm text-gray-600">
                    Premium Poly-Viscose Blend
                  </span>
                </div>
                <div className="grid grid-cols-3 px-5 py-3 bg-gray-50">
                  <span className="text-sm font-semibold text-gray-700">
                    Color
                  </span>
                  <span className="col-span-2 text-sm text-gray-600">
                    Charcoal Black
                  </span>
                </div>
                <div className="grid grid-cols-3 px-5 py-3">
                  <span className="text-sm font-semibold text-gray-700">
                    Fit Type
                  </span>
                  <span className="col-span-2 text-sm text-gray-600">
                    Tailored Slim Fit
                  </span>
                </div>
                <div className="grid grid-cols-3 px-5 py-3 bg-gray-50">
                  <span className="text-sm font-semibold text-gray-700">
                    Care
                  </span>
                  <span className="col-span-2 text-sm text-gray-600">
                    Dry Clean Only
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section - Full Width at Bottom */}
        <div id="reviews" className="mt-16">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Reviews Header */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-700 px-8 py-6">
              <h2 className="text-3xl font-bold text-white mb-2">
                Customer Reviews
              </h2>
              <p className="text-gray-300">
                Real feedback from verified buyers
              </p>
            </div>

            {/* Rating Overview */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 px-8 py-8 border-b border-gray-200">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-6xl font-bold text-gray-900 mb-2">
                    4.8
                  </div>
                  <div className="flex justify-center mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-6 h-6 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    124 global ratings
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center gap-3">
                      <button className="text-sm font-medium text-blue-600 hover:underline w-12 text-left">
                        {rating} star
                      </button>
                      <div className="flex-1 h-5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 transition-all duration-700"
                          style={{
                            width:
                              rating === 5
                                ? "75%"
                                : rating === 4
                                ? "18%"
                                : "7%",
                          }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-12 text-right font-medium">
                        {rating === 5 ? "75%" : rating === 4 ? "18%" : "7%"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="px-8 py-6 bg-gray-50 border-b border-gray-200">
              <div className="flex flex-wrap gap-3">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                      activeFilter === filter.id
                        ? "bg-gray-900 text-white shadow-lg scale-105"
                        : "bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-900 hover:scale-105"
                    }`}
                  >
                    {filter.label}
                    <span
                      className={`ml-2 text-xs ${
                        activeFilter === filter.id
                          ? "text-gray-300"
                          : "text-gray-500"
                      }`}
                    >
                      ({filter.count})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reviews List */}
            <div className="px-8 py-8">
              <div className="space-y-6">
                {filteredReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white rounded-xl border-2 border-gray-200 p-6 hover:border-gray-400 hover:shadow-xl transition-all duration-300"
                    onMouseEnter={() => setExpandedReview(review.id)}
                    onMouseLeave={() => setExpandedReview(null)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                          {review.author.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 flex items-center gap-2">
                            {review.author}
                            {review.verified && (
                              <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full font-semibold">
                                ✓ Verified Purchase
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">
                            {review.location}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">{review.date}</div>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {review.title}
                      </span>
                    </div>

                    <p
                      className={`text-gray-700 leading-relaxed mb-4 ${
                        expandedReview === review.id ? "" : "line-clamp-3"
                      }`}
                    >
                      {review.content}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {review.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full capitalize font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                      <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors font-medium">
                        <ThumbsUp className="w-4 h-4" />
                        Helpful ({review.helpful})
                      </button>
                      {review.images > 0 && (
                        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                          📸 {review.images} photos
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <button className="px-8 py-3 bg-white border-2 border-gray-900 text-gray-900 rounded-xl font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300">
                  See All Reviews
                </button>
              </div>
            </div>

            {/* Write Review CTA */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-3">
                Share Your Experience
              </h3>
              <p className="text-blue-100 mb-6">
                Help fellow shoppers make informed decisions
              </p>
              <button className="px-8 py-3 bg-white text-gray-900 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 shadow-lg transform hover:scale-105">
                Write a Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
