import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import type { ProductCategory } from "@/types";

const collections = [
  {
    id: "bridal",
    name: "Bridal Elegance",
    description: "Exquisite silk sarees with intricate zari work",
    image: "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=800&q=80",
    href: "/collections/bridal",
  },
  {
    id: "casual",
    name: "Everyday Grace",
    description: "Comfortable cotton weaves for daily elegance",
    image: "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=800&q=80",
    href: "/collections/casual",
  },
  {
    id: "festive",
    name: "Festive Radiance",
    description: "Vibrant colors and patterns for celebrations",
    image: "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=800&q=80",
    href: "/collections/festive",
  },
  {
    id: "contemporary",
    name: "Contemporary Classics",
    description: "Modern interpretations of traditional designs",
    image: "https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=800&q=80",
    href: "/collections/contemporary",
  },
];

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Authentic Craftsmanship",
    description: "Each piece is crafted by master artisans using time-honored techniques passed down through generations.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Quality Assurance",
    description: "Rigorous quality control ensures every fabric meets our exacting standards before it reaches you.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 18a5 5 0 01-10 0M12 18a3 3 0 01-3-3V9a5 5 0 1110 0v6a3 3 0 01-3 3zM12 18c2.485 0 4.5-2.015 4.5-4.5S14.485 9 12 9" />
      </svg>
    ),
    title: "Worldwide Delivery",
    description: "We ship globally with careful packaging to ensure your treasures arrive in perfect condition.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Easy Returns",
    description: "Shop with confidence knowing our hassle-free return policy ensures your satisfaction.",
  },
];

const testimonials = [
  {
    quote: "The quality and craftsmanship of Chellam Textile exceeded my expectations. The silk saree I purchased for my wedding was absolutely breathtaking - every detail was perfect.",
    author: "Priya M.",
    location: "Chennai",
  },
  {
    quote: "I've been a loyal customer for years. The attention to detail, the authenticity of the fabrics, and the exceptional customer service make Chellam Textile my go-to for all special occasions.",
    author: "Rajesh K.",
    location: "Bangalore",
  },
  {
    quote: "As someone who appreciates traditional textiles, I was impressed by the variety and quality. The customer service team helped me find the perfect piece for my mother's anniversary gift.",
    author: "Anita R.",
    location: "Mumbai",
  },
];

const mockProducts = [
  {
    id: "1",
    name: "Kanchipuram Silk Saree",
    description: "Traditional Kanchipuram silk with gold zari border",
    category: "bridal" as ProductCategory,
    price: 25000,
    salePrice: 22000,
    images: ["https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=600&q=80"],
    sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 10 }],
    colors: [{ id: "1", name: "Maroon Gold", hex: "#800000" }],
    pattern: "Traditional Temple Border",
    material: "Pure Silk",
    stock: 10,
    sku: "BRD-KAN-001",
    tags: ["wedding", "traditional", "silk"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "Cotton Handloom Saree",
    description: "Lightweight cotton handloom perfect for daily wear",
    category: "casual" as ProductCategory,
    price: 3500,
    images: ["https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=600&q=80"],
    sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 25 }],
    colors: [{ id: "1", name: "Indigo Blue", hex: "#3F51B5" }],
    pattern: "Block Print",
    material: "Cotton",
    stock: 25,
    sku: "CAS-COT-001",
    tags: ["daily", "handloom", "cotton"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    name: "Banarasi Festive Saree",
    description: "Rich Banarasi weave with intricate motifs",
    category: "festive" as ProductCategory,
    price: 18000,
    salePrice: 15500,
    images: ["https://images.unsplash.com/photo-1596496917758-0134600b2316?w=600&q=80"],
    sizes: [{ id: "1", label: "Free Size", inStock: true, stockCount: 8 }],
    colors: [{ id: "1", name: "Royal Red", hex: "#C41E3A" }],
    pattern: "Floral Jaal",
    material: "Silk Blend",
    stock: 8,
    sku: "FES-BAN-001",
    tags: ["festival", "banarasi", "silk"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "4",
    name: "Designer Kurta Set",
    description: "Contemporary kurta with modern silhouette",
    category: "contemporary" as ProductCategory,
    price: 7500,
    images: ["https://images.unsplash.com/photo-1602090197232-62b888de8ebb?w=600&q=80"],
    sizes: [
      { id: "1", label: "S", inStock: true, stockCount: 12 },
      { id: "2", label: "M", inStock: true, stockCount: 15 },
      { id: "3", label: "L", inStock: true, stockCount: 10 },
    ],
    colors: [
      { id: "1", name: "Sage Green", hex: "#8FBC8F" },
      { id: "2", name: "Dusty Rose", hex: "#D8A7A7" },
    ],
    pattern: "Minimal Embroidery",
    material: "Cotton Silk",
    stock: 37,
    sku: "CON-KUR-001",
    tags: ["modern", "kurta", "designer"],
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center" aria-labelledby="hero-title">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583394838336-acd977736f90')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#9b2c2c]/90 via-[#9b2c2c]/70 to-transparent" />
        <div className="relative container mx-auto px-6 text-center text-white">
          <h1 id="hero-title" className="text-5xl md:text-7xl font-bold mb-6 font-semibold leading-tight">
            Chellam Textile
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-light leading-relaxed">
            Discover the timeless elegance of traditional Indian textiles, meticulously crafted for the modern connoisseur.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#collections"
              className="bg-white text-[#9b2c2c] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#fdf6e3] transition-all duration-300 shadow-lg"
            >
              Explore Collections
            </a>
            <a
              href="/collections"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              View All Products
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
          <svg className="w-8 h-8 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="py-20 md:py-28 bg-[#fdf6e3]" aria-labelledby="collections-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 id="collections-title" className="text-4xl md:text-5xl font-bold text-[#9b2c2c] font-semibold mb-4 relative inline-block">
              Our Collections
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#d4af37] -mb-2" />
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">Curated collections for every occasion, crafted with heritage and heart</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((collection) => (
              <article key={collection.id} className="group relative rounded-xl overflow-hidden">
                <a href={collection.href} className="block" aria-label={`View ${collection.name} collection`}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#9b2c2c]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <h3 className="text-2xl font-bold font-semibold mb-2">{collection.name}</h3>
                      <p className="text-white/90 mb-4">{collection.description}</p>
                      <span className="inline-flex items-center gap-2 font-medium">
                        Explore Collection
                        <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/collections" className="inline-flex items-center gap-2 text-[#9b2c2c] font-semibold hover:text-[#7a2323] transition-colors">
              View All Collections
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 md:py-28 bg-white" aria-labelledby="featured-title">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 id="featured-title" className="text-4xl md:text-5xl font-bold text-[#9b2c2c] font-semibold mb-4 relative inline-block">
                Featured Products
                <span className="absolute bottom-0 left-0 w-20 h-1 bg-[#d4af37] -mb-2" />
              </h2>
              <p className="text-[#666] text-lg">Handpicked favorites from our latest collections</p>
            </div>
            <a href="/collections" className="mt-6 md:mt-0 text-[#9b2c2c] font-semibold hover:text-[#7a2323] transition-colors inline-flex items-center gap-2">
              View All
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28 bg-[#f9f5eb]" aria-labelledby="features-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 id="features-title" className="text-4xl md:text-5xl font-bold text-[#9b2c2c] font-semibold mb-4 relative inline-block">
              Why Choose Chellam Textile
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#d4af37] -mb-2" />
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">Our commitment to quality, authenticity, and customer satisfaction</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <article key={index} className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 mx-auto mb-6 bg-[#fdf6e3] rounded-xl flex items-center justify-center text-[#9b2c2c]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#333] mb-3">{feature.title}</h3>
                <p className="text-[#666] leading-relaxed">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook Section */}
      <section id="lookbook" className="py-20 md:py-28 bg-white" aria-labelledby="lookbook-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 id="lookbook-title" className="text-4xl md:text-5xl font-bold text-[#9b2c2c] font-semibold mb-4 relative inline-block">
              Lookbook
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#d4af37] -mb-2" />
            </h2>
            <p className="text-[#666] text-lg max-w-2xl mx-auto">Discover styling inspiration and see how our textiles come to life</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Timeless Saree Draping", desc: "Classic elegance reimagined", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80" },
              { title: "Fusion Wear Elegance", desc: "Tradition meets contemporary", img: "https://images.unsplash.com/photo-1596496917758-0134600b2316?w=600&q=80" },
              { title: "Bridal Couture", desc: "Exquisite ensembles for your special day", img: "https://images.unsplash.com/photo-1600891964599-f4237e25c537?w=600&q=80" },
              { title: "Casual Sophistication", desc: "Effortless elegance for everyday", img: "https://images.unsplash.com/photo-1595753327078-3282a76c7cb7?w=600&q=80" },
            ].map((slide, index) => (
              <article key={index} className="relative group rounded-xl overflow-hidden aspect-[3/4]">
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold font-semibold mb-1">{slide.title}</h3>
                  <p className="text-white/90">{slide.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 md:py-28 bg-[#fdf6e3]" aria-labelledby="testimonials-title">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 id="testimonials-title" className="text-4xl md:text-5xl font-bold text-[#9b2c2c] font-semibold mb-4 relative inline-block">
              What Our Clients Say
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#d4af37] -mb-2" />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <article key={index} className="bg-white p-8 rounded-xl shadow-md border-l-4 border-[#9b2c2c]">
                <blockquote className="mb-6">
                  <p className="text-[#333] italic leading-relaxed">"{testimonial.quote}"</p>
                </blockquote>
                <footer className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#fdf6e3] rounded-full flex items-center justify-center text-[#9b2c2c] font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#333]">{testimonial.author}</p>
                    <p className="text-sm text-[#9b2c2c]">{testimonial.location}</p>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 md:py-28 bg-[#9b2c2c]" aria-labelledby="newsletter-title">
        <div className="container mx-auto px-6 text-center">
          <h2 id="newsletter-title" className="text-4xl md:text-5xl font-bold text-white font-semibold mb-6">
            Stay Connected
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Subscribe to our newsletter for exclusive offers, new collection launches, and styling inspiration.
          </p>
          <form className="max-w-md mx-auto flex gap-3" action="/newsletter" method="POST">
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
              className="flex-1 px-6 py-4 rounded-lg text-[#333] placeholder-[#999] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#d4af37] text-[#9b2c2c] font-semibold rounded-lg hover:bg-[#c49f2e] transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-white/60 text-sm mt-4">We respect your privacy. Unsubscribe anytime.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}