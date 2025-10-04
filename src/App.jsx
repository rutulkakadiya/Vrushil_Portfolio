import React, { useState, useEffect } from 'react';
import { ChevronRight, Eye, ExternalLink, Mail, Phone, Download, Play, Pause, X, ChevronLeft, ArrowDown, Sparkles, Star } from 'lucide-react';

const App = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  const words = ['Social Media Post Designer', 'Creative Designer', 'UI/UX Designer', 'Graphic Designer'];
  const name = 'Vrushil Sorathiya';

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && currentIndex < currentWord.length) {
        setTypewriterText(currentWord.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      } else if (isDeleting && currentIndex > 0) {
        setTypewriterText(currentWord.slice(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      } else if (!isDeleting && currentIndex === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentIndex === 0) {
        setIsDeleting(false);
        setCurrentWordIndex((currentWordIndex + 1) % words.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, currentWordIndex, words]);

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'product-post', name: 'Product Social Media Post' },
    { id: 'festival-post', name: 'Festival Social Media Post' },
    { id: 'logo', name: 'Logo Design' },
    { id: 'visiting-card', name: 'Visiting Cards' },
    { id: 'brochure', name: 'Brochures' },
    { id: 'stationary', name: 'Stationary' },
    { id: 'packaging', name: 'Packaging' },
    { id: 'voucher', name: 'Voucher' },
    { id: 'banner', name: 'Banner' },
  ];

  const portfolioItems = [
    {
      id: 1,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/1.webp',
      type: 'Social Media',
    },
    {
      id: 2,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/2.webp',
      type: 'Social Media',
    },
    {
      id: 3,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/3.webp',
      type: 'Social Media',
    },
    {
      id: 4,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/4.webp',
      type: 'Social Media',
    },
    {
      id: 5,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/5.webp',
      type: 'Social Media',
    },
    {
      id: 6,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/6.webp',
      type: 'Social Media',
    },
    {
      id: 7,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/7.webp',
      type: 'Social Media',
    },
    {
      id: 8,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/8.webp',
      type: 'Social Media',
    },
    {
      id: 9,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/9.webp',
      type: 'Social Media',
    },
    {
      id: 10,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/10.webp',
      type: 'Social Media',
    },
    {
      id: 11,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/11.webp',
      type: 'Social Media',
    },
    {
      id: 12,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/12.webp',
      type: 'Social Media',
    },
    {
      id: 13,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/13.webp',
      type: 'Social Media',
    },
    {
      id: 14,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/14.webp',
      type: 'Social Media',
    },
    {
      id: 15,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/15.webp',
      type: 'Social Media',
    },
    {
      id: 16,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/16.webp',
      type: 'Social Media',
    },
    {
      id: 17,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/17.webp',
      type: 'Social Media',
    },
    {
      id: 18,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/18.webp',
      type: 'Social Media',
    },
    {
      id: 19,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/19.webp',
      type: 'Social Media',
    },
    {
      id: 20,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/20.webp',
      type: 'Social Media',
    },
    {
      id: 21,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/21.webp',
      type: 'Social Media',
    },
    {
      id: 22,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/22.webp',
      type: 'Social Media',
    },
    {
      id: 23,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/23.webp',
      type: 'Social Media',
    },
    {
      id: 24,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/24.webp',
      type: 'Social Media',
    },
    {
      id: 25,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/25.webp',
      type: 'Social Media',
    },
    {
      id: 26,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/26.webp',
      type: 'Social Media',
    },
    {
      id: 27,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/27.webp',
      type: 'Social Media',
    },
    {
      id: 28,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/28.webp',
      type: 'Social Media',
    },
    {
      id: 29,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/29.webp',
      type: 'Social Media',
    },
    {
      id: 30,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/30.webp',
      type: 'Social Media',
    },
    {
      id: 31,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/31.webp',
      type: 'Social Media',
    },
    {
      id: 32,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/32.webp',
      type: 'Social Media',
    },
    {
      id: 33,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/33.webp',
      type: 'Social Media',
    },
    {
      id: 34,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/34.webp',
      type: 'Social Media',
    },
    {
      id: 35,
      category: 'festival-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/35.webp',
      type: 'Social Media',
    },
    {
      id: 36,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/36.webp',
      type: 'Social Media',
    },
    {
      id: 37,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/37.webp',
      type: 'Social Media',
    },
    {
      id: 38,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/38.webp',
      type: 'Social Media',
    },
    {
      id: 39,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/39.webp',
      type: 'Social Media',
    },
    {
      id: 72,
      category: 'product-post',
      title: 'Social Media Post',
      client: 'Travel Agency',
      image: '/Social_Media_Post/40.webp',
      type: 'Social Media',
    },
    {
      id: 40,
      category: 'logo',
      title: 'Logo',
      client: 'Jitsh Hardware',
      image: '/Logo_Design/47.webp',
      type: 'Logo Design',
      year: '2024'
    },
    {
      id: 56,
      category: 'logo',
      title: 'Logo',
      client: 'Jitsh Hardware',
      image: '/Logo_Design/logo1.webp',
      type: 'Logo Design',
      year: '2024'
    },
    {
      id: 57,
      category: 'logo',
      title: 'Logo',
      client: 'Jitsh Hardware',
      image: '/Logo_Design/logo2.webp',
      type: 'Logo Design',
      year: '2024'
    },
    {
      id: 49,
      category: 'logo',
      title: 'Logo',
      client: 'Brew Masters',
      image: '/Logo_Design/36.webp',
      type: 'Logo Design',
      year: '2024'
    },
    {
      id: 73,
      category: 'logo',
      title: 'Logo',
      client: 'Brew Masters',
      image: '/Logo_Design/Renol Polychem Logo Moc.3 1.webp',
      type: 'Logo Design',
      year: '2024'
    },
    {
      id: 41,
      category: 'visiting-card',
      title: 'Business Card',
      client: 'Corporate Solutions',
      image: '/Visiting_Card/43.webp',
      type: 'Visiting Card',
      year: '2024'
    },
    {
      id: 42,
      category: 'visiting-card',
      title: 'Business Card',
      client: 'Corporate Solutions',
      image: '/Visiting_Card/royal.webp',
      type: 'Visiting Card',
      year: '2024'
    },
    {
      id: 43,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/39.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 44,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/44.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 45,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/45.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 46,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/Terracane Brochure Op1.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 47,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/Terracane Brochure Op3.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 58,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/IMG-20250805-WA0035.jpg',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 69,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/Kidlen Op8-2.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 70,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/Terracane Brochure Op1.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 71,
      category: 'brochure',
      title: 'Brochure Design',
      client: 'Fashion House',
      image: '/Brochure/Terracane Brochure Op3.webp',
      type: 'Brochure',
      year: '2024'
    },
    {
      id: 48,
      category: 'stationary',
      title: 'Stationary Kit',
      client: 'Brew Masters',
      image: '/Stationary Mockup copy.webp',
      type: 'Stationary',
      year: '2024'
    },
    {
      id: 50,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/37.webp',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 51,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/38.webp',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 52,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/46.webp',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 53,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/Mini Bhakarwadi.webp',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 54,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/WOMZY JUMBO SANITARY PADS Mockup-01.webp',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 55,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/WOMZY JUMBO SANITARY PADS XXL Front.webp',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 59,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0048.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 60,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0042.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 61,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0043.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 62,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0044.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 63,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0038.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 64,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0039.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 65,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0040.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 66,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0041.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 67,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0036.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 68,
      category: 'packaging',
      title: 'Premium Coffee Package',
      client: 'Brew Masters',
      image: '/Packaging_Design/IMG-20250805-WA0037.jpg',
      type: 'Packaging',
      year: '2024'
    },
    {
      id: 69,
      category: 'banner',
      title: 'Banner',
      client: 'Brew Masters',
      image: '/Banner/Maruti.jpg',
      type: 'Banner',
      year: '2024'
    },
    {
      id: 70,
      category: 'banner',
      title: 'Banner',
      client: 'Brew Masters',
      image: '/Banner/vimalbhaibanner.webp',
      type: 'Banner',
      year: '2024'
    },
    {
      id: 71,
      category: 'voucher',
      title: 'Voucher',
      client: 'Brew Masters',
      image: '/Voucher/vimalbhai Voucher.jpg',
      type: 'Voucher',
      year: '2024'
    },
  ];

  // Proper filtering logic
  const filteredItems = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  const openModal = (item, index) => {
    setSelectedImage(item); // Use the entire item object
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
    setCurrentIndex(0);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(filteredItems[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(filteredItems[prevIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-teal-800 to-slate-900" style={{
      background: 'linear-gradient(135deg, #031716 0%, #032F30 20%, #0A7075 40%, #0C969C 60%, #6BA3BE 80%, #274D60 100%)'
    }}>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-cyan-600/20"></div>
          <div className="absolute top-20 left-20 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-40 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-teal-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`
              }}
            >
              <div className="w-2 h-2 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full opacity-40"></div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 flex items-center min-h-screen">
          <div className={`w-full text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            {/* Status Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full text-teal-200 text-sm font-medium mb-8 backdrop-blur-sm border border-teal-400/20 hover:border-teal-400/40 transition-all duration-300 group">
              <span className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mr-3 animate-pulse shadow-lg shadow-green-400/50"></span>
              <Sparkles className="w-4 h-4 mr-2 text-teal-300" />
              Available for new projects
              <Star className="w-4 h-4 ml-2 text-yellow-400 group-hover:animate-spin" />
            </div>

            {/* Name */}
            <div className={`mb-4 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-2xl md:text-3xl font-light text-teal-300 mb-2 tracking-wider">
                Hello, I'm
              </h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-2 leading-tight">
                {name}
              </h1>
            </div>

            {/* Typewriter Effect */}
            <div className={`mb-12 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="text-3xl md:text-5xl lg:text-6xl font-bold text-transparent bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-300 bg-clip-text mb-4 min-h-[80px] flex items-center justify-center">
                {typewriterText}
                <span className="ml-1 w-1 bg-gradient-to-b from-teal-300 to-cyan-300 animate-pulse">|</span>
              </div>
            </div>

            {/* Description */}
            <div className={`mb-12 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Transforming ideas into stunning visual experiences. Specializing in
                <span className="text-teal-300 font-semibold"> Social Media Post Design</span>,
                <span className="text-teal-300 font-semibold"> UI/UX Design</span>,
                <span className="text-cyan-300 font-semibold"> Graphic Design</span>, and
                <span className="text-blue-300 font-semibold"> Brand Identity</span> that captivates and converts.
              </p>
            </div>

            {/* Buttons */}
            <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <button className="group relative px-10 py-5 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/40 border border-teal-400/30 overflow-hidden">
                <a href="#work">
                  <span className="relative z-10 flex items-center text-lg">
                    View My Work
                    <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </a>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-700 to-cyan-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              </button>

              <a
                href="/Vrushil Sorathiya Resume.pdf"
                download="resume.pdf"
                className="group px-10 py-5 border-2 border-teal-300 text-teal-200 rounded-full font-semibold hover:bg-gradient-to-r hover:from-teal-400 hover:to-cyan-400 hover:text-slate-800 transition-all duration-300 flex items-center hover:shadow-xl hover:shadow-teal-400/30 hover:scale-105 text-lg"
              >
                <Download className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                Download Resume
              </a>
            </div>

            {/* Scroll Indicator */}
            <div className={`mt-20 transform transition-all duration-1000 delay-1100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="flex flex-col items-center text-teal-300">
                <span className="text-sm font-medium mb-4 tracking-wider">Explore My Work</span>
                <ArrowDown className="w-6 h-6 animate-bounce" />
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
      </div>
      {/* Portfolio Section */}
      <div id='work' className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">Work</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            A collection of my best design work across various categories and industries
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 border ${activeCategory === category.id
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg shadow-teal-500/30 border-teal-400/40'
                : 'bg-white/10 text-gray-200 hover:bg-teal-500/20 hover:text-white backdrop-blur-sm border-teal-400/20 hover:border-teal-400/40'
                }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden hover:bg-white/15 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/25 transform border border-teal-400/20 hover:border-teal-400/40 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => openModal(item, index)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className={`absolute inset-0 bg-gradient-to-t from-slate-900/80 via-teal-900/20 to-transparent transition-opacity duration-300 ${hoveredItem === item.id ? 'opacity-100' : 'opacity-0'
                  }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex justify-center">
                      <button className="px-2 py-1 flex justify-center items-center gap-2 bg-teal-500/30 backdrop-blur-sm rounded-full text-white hover:bg-teal-500/50 transition-colors border border-teal-400/40"
                        onClick={() => openModal(item, index)}
                      >
                        <Eye className="w-4 h-4" /> Preview
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-teal-300 text-sm font-medium">{item.type}</span>
                  <span className="text-gray-400 text-sm">{item.year}</span>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-teal-200 transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Let's Create Something <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">Amazing</span>
          </h2>
          <p className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
            Ready to bring your vision to life? Let's discuss your project and create designs that make an impact.
          </p>

          <div className="mt-10 text-gray-300 text-lg">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2 text-teal-300" />
                <a href="tel:+919978352174" className="hover:text-teal-200 transition-colors duration-300">
                  +91 99783 52174
                </a>
              </div>

              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-2 text-teal-300" />
                <a href="mailto:vrushilsorathiya24@gmail.com" className="hover:text-teal-200 transition-colors duration-300">
                  vrushilsorathiya24@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 z-60 p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all duration-300"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-60 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-60 p-3 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div className="flex items-center justify-center max-w-4xl max-h-[90vh]">
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-gray-100 flex items-center justify-center">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="max-w-full max-h-[90vh] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;