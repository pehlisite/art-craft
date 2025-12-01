"use client"
import React, { useState } from 'react';
import Container from '@/src/component/Container';
import { ProductCard, InfoCard } from '@/src/component/Card';
import Card from '@/src/component/Card';
import SectionTitle from '@/src/component/SectionTitle';
import Navbar from '@/src/component/Navbar';
import Footer from '@/src/component/Footer';
import { Input } from '@/src/component/Input';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [email, setEmail] = useState('');

  // Categories Data
  const categories = [
    {
      id: 1,
      name: 'Home Décor',
      image: '/images/category-home.jpg',
      count: '120+ items',
    },
    {
      id: 2,
      name: 'Ceramics',
      image: '/images/category-ceramics.jpg',
      count: '85+ items',
    },
    {
      id: 3,
      name: 'Textiles',
      image: '/images/category-textiles.jpg',
      count: '200+ items',
    },
    {
      id: 4,
      name: 'Jewelry',
      image: '/images/category-jewelry.jpg',
      count: '150+ items',
    },
    {
      id: 5,
      name: 'Furniture',
      image: '/images/category-furniture.jpg',
      count: '45+ items',
    },
    {
      id: 6,
      name: 'Art & Prints',
      image: '/images/category-art.jpg',
      count: '95+ items',
    },
  ];

  // Featured Products Data
  const featuredProducts = [
    {
      id: 1,
      image: '/images/product1.jpg',
      title: 'Hand-Woven Basket',
      description: 'Beautiful natural fiber basket, perfect for storage',
      price: 89.00,
      rating: 4.8,
      reviews: 124,
      badge: 'Bestseller',
    },
    {
      id: 2,
      image: '/images/product2.jpg',
      title: 'Ceramic Bowl Set',
      description: 'Handcrafted ceramic bowls in soft pink glaze',
      price: 125.00,
      rating: 5.0,
      reviews: 89,
    },
    {
      id: 3,
      image: '/images/product3.jpg',
      title: 'Linen Table Runner',
      description: 'Pure linen with hand-embroidered details',
      price: 65.00,
      rating: 4.9,
      reviews: 156,
      badge: 'New',
    },
    {
      id: 4,
      image: '/images/product4.jpg',
      title: 'Macramé Wall Hanging',
      description: 'Bohemian style wall art in natural cotton',
      price: 95.00,
      rating: 4.7,
      reviews: 78,
    },
    {
      id: 5,
      image: '/images/product5.jpg',
      title: 'Wooden Serving Board',
      description: 'Hand-carved walnut serving platter',
      price: 78.00,
      rating: 4.9,
      reviews: 112,
    },
    {
      id: 6,
      image: '/images/product6.jpg',
      title: 'Knitted Throw Blanket',
      description: 'Chunky knit blanket in blush pink',
      price: 145.00,
      rating: 5.0,
      reviews: 203,
      badge: 'Bestseller',
    },
  ];

  // Bestsellers for Slider
  const bestsellers = [
    {
      id: 1,
      image: '/images/best1.jpg',
      title: 'Artisan Candle Set',
      price: 52.00,
      rating: 5.0,
    },
    {
      id: 2,
      image: '/images/best2.jpg',
      title: 'Handmade Soap Collection',
      price: 38.00,
      rating: 4.9,
    },
    {
      id: 3,
      image: '/images/best3.jpg',
      title: 'Ceramic Vase',
      price: 68.00,
      rating: 4.8,
    },
    {
      id: 4,
      image: '/images/best4.jpg',
      title: 'Woven Storage Basket',
      price: 75.00,
      rating: 5.0,
    },
  ];

  // Testimonials Data
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      role: 'Interior Designer',
      image: '/images/avatar1.jpg',
      rating: 5,
      text: "The quality is exceptional! Every piece I've purchased has become a cherished part of my home. The attention to detail is remarkable.",
    },
    {
      id: 2,
      name: 'Emily Chen',
      role: 'Art Collector',
      image: '/images/avatar2.jpg',
      rating: 5,
      text: "ARTIFACT has completely transformed my space. These aren't just products—they're works of art that tell a story.",
    },
    {
      id: 3,
      name: 'Jessica Brown',
      role: 'Home Enthusiast',
      image: '/images/avatar3.jpg',
      rating: 5,
      text: 'I love supporting artisans through ARTIFACT. The craftsmanship is beautiful, and each piece feels truly special and unique.',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bestsellers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bestsellers.length) % bestsellers.length);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar cartCount={3} onSearch={(value) => console.log('Search:', value)} />

      {/* ========== HERO SECTION ========== */}
      <section className="relative bg-secondary overflow-hidden">
        <Container size="xl" padding="sm" as="div">
          <div className="grid lg:grid-cols-2 gap-0  ">
            {/* Left Content */}
            <div className="px-6 sm:px-12 lg:px-16 py-16 lg:py-14">
              <div className="max-w-xl">
                <div className="inline-block mb-6">
                  <span className="text-sm font-medium text-text-secondary tracking-widest uppercase">
                    New Collection
                  </span>
                </div>
                
                <h1 className="heading-xl mb-6 text-balance">
                  Handmade With Heart
                </h1>
                
                <p className="body-text mb-10 text-lg">
                  Discover unique, artisan-crafted pieces that bring warmth and 
                  character to your home. Each item tells a story of passion and dedication.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="btn-primary">
                    Shop Collection
                  </button>
                  <button className="btn-outline">
                    Learn Our Story
                  </button>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-[400px] lg:h-full bg-white">
              {/* Placeholder for flat-lay image */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary via-white to-accent opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <svg className="w-32 h-32 mx-auto text-accent opacity-40 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-text-light text-sm">Hero Image: Handmade crafts flat-lay</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========== CATEGORIES GRID ========== */}
      <Container size="xl" padding="lg" section background="white" as="section">
        <SectionTitle
          title="Shop by Category"
          subtitle="Explore our curated collections of handcrafted treasures"
          centered
          accent="dot"
          className="mb-4"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Card
              key={category.id}
              padding="md"
              className="group overflow-hidden cursor-pointer"
            >
              {/* Category Image */}
              <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary to-accent opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-20 h-20 text-accent opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* Category Info */}
              <div className="p-6 text-center">
                <h3 className="heading-sm mb-2">{category.name}</h3>
                <p className="text-sm text-text-secondary">{category.count}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>

      {/* ========== FEATURED PRODUCTS ========== */}
      <Container size="xl" padding="lg" section background="pink" as="section">
        <SectionTitle
          title="Featured Products"
          subtitle="Handpicked pieces from our latest collection"
          centered
          accent="dot"
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              description={product.description}
              price={product.price}
              rating={product.rating}
              reviews={product.reviews}
              badge={product.badge}
              onAddToCart={() => console.log('Added to cart:', product.title)}
              onClick={() => console.log('View product:', product.id)}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-outline">
            View All Products
          </button>
        </div>
      </Container>

      {/* ========== BESTSELLERS SLIDER ========== */}
      <Container size="xl" padding="lg" section background="white" as="section">
        <SectionTitle
          title="Bestsellers"
          subtitle="Customer favorites that keep selling out"
          centered
          accent="dot"
          className="mb-16"
        />

        <div className="relative max-w-5xl mx-auto">
          {/* Slider Container */}
          <div className="overflow-hidden rounded-[var(--radius-xl)]">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {bestsellers.map((product) => (
                <div key={product.id} className="w-full flex-shrink-0 px-4">
                  <Card className="max-w-2xl mx-auto" padding="lg">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      {/* Product Image */}
                      <div className="aspect-square bg-secondary rounded-[var(--radius-lg)] overflow-hidden">
                        <div className="w-full h-full flex items-center justify-center">
                          <svg className="w-24 h-24 text-accent opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div>
                        <h3 className="heading-md mb-4">{product.title}</h3>
                        <div className="flex items-center gap-2 mb-6">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-5 h-5 ${
                                i < Math.floor(product.rating)
                                  ? 'text-accent fill-current'
                                  : 'text-border fill-current'
                              }`}
                              viewBox="0 0 20 20"
                            >
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                          <span className="text-sm text-text-secondary ml-2">
                            {product.rating.toFixed(1)}
                          </span>
                        </div>
                        <div className="text-3xl font-serif font-semibold text-text-primary mb-6">
                          ${product.price.toFixed(2)}
                        </div>
                        <button className="btn-primary w-full sm:w-auto">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-white shadow-premium hover:shadow-premium-hover flex items-center justify-center text-text-primary transition-all hover:-translate-x-5 hover:-translate-y-1/2"
            aria-label="Previous"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-white shadow-premium hover:shadow-premium-hover flex items-center justify-center text-text-primary transition-all hover:translate-x-5 hover:-translate-y-1/2"
            aria-label="Next"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {bestsellers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-accent w-8'
                    : 'bg-border hover:bg-accent'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </Container>

      {/* ========== TESTIMONIALS ========== */}
      <Container size="xl" padding="lg" section background="pink" as="section">
        <SectionTitle
          title="What Our Customers Say"
          subtitle="Real stories from people who love handmade"
          centered
          accent="dot"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="text-center">
              {/* Profile Image */}
              <div className="w-20 h-20 rounded-full bg-secondary mx-auto mb-6 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-accent opacity-40" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="body-text mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Name & Role */}
              <div>
                <h4 className="font-semibold text-text-primary">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-text-secondary">
                  {testimonial.role}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>

      {/* ========== NEWSLETTER SECTION ========== */}
      <Container size="md" padding="lg" section background="white" as="section">
        <Card className="border-2 border-accent" padding="xl">
          <div className="text-center max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>

            <h2 className="heading-md mb-4">
              Join Our Community
            </h2>
            
            <p className="body-text mb-8">
              Subscribe to receive exclusive offers, early access to new collections, 
              and inspiring stories from our artisans.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary w-full">
                Subscribe Now
              </button>
            </form>

            <p className="text-xs text-text-light mt-4">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        </Card>
      </Container>

      <Footer />
    </div>
  );
};

export default Home;