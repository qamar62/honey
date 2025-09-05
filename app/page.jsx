'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { 
  ShoppingCart, 
  Truck, 
  Leaf, 
  Heart, 
  Star,
  MessageCircle,
  Instagram,
  Facebook,
  Mail
} from 'lucide-react'
import LanguageSwitcher from './components/LanguageSwitcher'
import { translations } from './utils/translations'

export default function HiveDirect() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [language, setLanguage] = useState('en')
  
  const t = translations[language]

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (product) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      })
      
      if (response.ok) {
        setCart([...cart, product])
        // You could add a toast notification here
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
    }
  }

  const scrollToProducts = () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-yellow-400 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 honeybee-black rounded-full flex items-center justify-center border-2 border-yellow-400">
                <span className="text-yellow-400 font-bold text-lg">🐝</span>
              </div>
              <span className="heading-display text-xl text-gray-800">HiveDirect</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#products" className="text-gray-700 hover:text-yellow-600 font-medium transition-colors border-b-2 border-transparent hover:border-yellow-400 pb-1">{t.nav.products}</a>
              <a href="#about" className="text-gray-700 hover:text-yellow-600 font-medium transition-colors border-b-2 border-transparent hover:border-yellow-400 pb-1">{t.nav.about}</a>
              <a href="#contact" className="text-gray-700 hover:text-yellow-600 font-medium transition-colors border-b-2 border-transparent hover:border-yellow-400 pb-1">{t.nav.contact}</a>
              <LanguageSwitcher currentLang={language} onLanguageChange={setLanguage} />
              <button className="honeybee-black text-yellow-400 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black text-sm px-4 py-2 rounded-full font-semibold transition-all duration-300">{t.nav.shopNow}</button>
            </div>
            
            {/* Mobile Menu - Language Switcher */}
            <div className="md:hidden flex items-center">
              <LanguageSwitcher currentLang={language} onLanguageChange={setLanguage} />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/honey.jpg"
            alt="Premium honey background"
            fill
            className="object-cover"
            priority
          />
          <div className="hero-overlay absolute inset-0"></div>
        </div>
        
        {/* Floating Bee Elements */}
        <div className="absolute top-20 left-10 floating-element opacity-30">
          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-black">
            <span className="text-black text-2xl">🐝</span>
          </div>
        </div>
        <div className="absolute top-40 right-20 floating-element opacity-40" style={{animationDelay: '2s'}}>
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border-2 border-yellow-400">
            <span className="text-yellow-400 text-lg">🍯</span>
          </div>
        </div>
        <div className="absolute bottom-40 left-20 floating-element opacity-35" style={{animationDelay: '4s'}}>
          <div className="w-20 h-20 honeybee-stripes rounded-full flex items-center justify-center">
            <span className="text-white text-3xl drop-shadow-lg">🐝</span>
          </div>
        </div>
        
        <div className={`relative z-10 text-center text-white px-4 max-w-5xl mx-auto animate-fade-in ${language === 'ur' ? 'rtl' : 'ltr'}`}>
          <div className="text-center z-10 relative max-w-4xl mx-auto px-6">
            <div className="animate-fade-in">
              <div className="mb-6 flex justify-center">
                <div className="w-24 h-24 honeybee-black rounded-full flex items-center justify-center border-4 border-yellow-400 shadow-2xl">
                  <span className="text-yellow-400 text-5xl">🐝</span>
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 heading-display text-shadow">
                {t.hero.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button 
                  onClick={scrollToProducts}
                  className="honeybee-black text-yellow-400 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black text-lg px-8 py-4 rounded-full font-bold shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  {t.hero.cta} 🍯
                </button>
                <button className="bg-white/20 backdrop-blur-sm text-white border-2 border-white hover:bg-white hover:text-black text-lg px-8 py-4 rounded-full font-semibold transition-all duration-300">
                  {t.hero.learnMore}
                </button>
              </div>
            </div>
            
            {/* Enhanced Scroll indicator */}
            <div className="animate-bounce mt-12">
              <div className="w-8 h-12 border-2 border-yellow-400 rounded-full flex justify-center bg-black/20 backdrop-blur-sm">
                <div className="w-2 h-4 bg-yellow-400 rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gradient-to-b from-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center border-4 border-black shadow-2xl">
                <span className="text-black text-3xl">🍯</span>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 heading-display">{t.products.title}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t.products.subtitle}</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="product-card rounded-3xl p-8 shadow-honey animate-scale-in" style={{animationDelay: `${i * 0.1}s`}}>
                  <div className="w-full h-72 bg-gradient-to-br from-honey-100 to-honey-200 rounded-2xl mb-6 shimmer"></div>
                  <div className="h-6 bg-gradient-to-r from-honey-200 to-honey-100 rounded-lg mb-3 shimmer"></div>
                  <div className="h-4 bg-gradient-to-r from-honey-100 to-honey-200 rounded mb-6 shimmer"></div>
                  <div className="h-10 bg-gradient-to-r from-honey-200 to-honey-100 rounded-full shimmer"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="bg-white/90 backdrop-blur-sm border-2 border-yellow-300 hover:border-yellow-400 rounded-3xl p-8 shadow-lg hover:shadow-2xl animate-scale-in transition-all duration-300 hover:scale-105"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="relative mb-6 overflow-hidden rounded-2xl group">
                    <Image
                      src="/images/honey.jpg"
                      alt={product.name}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className={`absolute top-4 ${language === 'ur' ? 'left-4' : 'right-4'}`}>
                      <div className="honeybee-black px-3 py-1 rounded-full border border-yellow-400">
                        <span className="text-yellow-400 text-sm font-semibold">{t.products.premium}</span>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Heart className="w-6 h-6 text-white hover:fill-white cursor-pointer transition-all" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="heading-display text-2xl text-honey-800 leading-tight">
                      {product.name}
                    </h3>
                    
                    <p className="text-honey-600 leading-relaxed text-balance">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                        <span className={`text-gray-600 text-sm font-medium ${language === 'ur' ? 'mr-2' : 'ml-2'}`}>{t.products.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex flex-col">
                        <span className="text-3xl font-bold text-gray-800 heading-display">
                          <sup className="text-yellow-600">PKR</sup> <span className="honey-text-gradient">{product.price}</span>
                        </span>
                        <span className="text-sm text-gray-600">{t.products.freeShipping}</span>
                      </div>
                      <button 
                        onClick={() => addToCart(product)}
                        className="honeybee-black text-yellow-400 px-8 py-4 rounded-full font-semibold transform transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-3 group border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black"
                      >
                        <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-honey-100 via-amber-100 to-honey-200 section-bg-pattern">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`text-center mb-20 animate-slide-up ${language === 'ur' ? 'rtl' : 'ltr'}`}>
            <div className="inline-flex items-center px-4 py-2 glass-effect rounded-full mb-6">
              <span className="text-honey-700 font-medium text-sm">{t.features.badge}</span>
            </div>
            <h2 className="heading-display text-5xl md:text-6xl text-honey-800 mb-6 text-balance">
              {t.features.title}
            </h2>
            <p className="text-xl text-honey-600 max-w-3xl mx-auto leading-relaxed">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group animate-slide-up" style={{animationDelay: '0.1s'}}>
              <div className="relative mb-8">
                <div className="w-24 h-24 honey-gradient rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transform transition-all duration-500 shadow-honey">
                  <Heart className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
              </div>
              <h3 className="heading-display text-2xl text-honey-800 mb-4">
                {t.features.pure.title}
              </h3>
              <p className="text-honey-600 leading-relaxed text-balance">
                {t.features.pure.description}
              </p>
            </div>

            <div className="text-center group animate-slide-up" style={{animationDelay: '0.2s'}}>
              <div className="relative mb-8">
                <div className="w-24 h-24 honey-gradient rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transform transition-all duration-500 shadow-honey">
                  <Leaf className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">🌱</span>
                </div>
              </div>
              <h3 className="heading-display text-2xl text-honey-800 mb-4">
                {t.features.sustainable.title}
              </h3>
              <p className="text-honey-600 leading-relaxed text-balance">
                {t.features.sustainable.description}
              </p>
            </div>

            <div className="text-center group animate-slide-up" style={{animationDelay: '0.3s'}}>
              <div className="relative mb-8">
                <div className="w-24 h-24 honey-gradient rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transform transition-all duration-500 shadow-honey">
                  <Truck className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">🚚</span>
                </div>
              </div>
              <h3 className="heading-display text-2xl text-honey-800 mb-4">
                {t.features.shipping.title}
              </h3>
              <p className="text-honey-600 leading-relaxed text-balance">
                {t.features.shipping.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-50 via-white to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 honeybee-stripes rounded-full flex items-center justify-center">
                <span className="text-white text-2xl drop-shadow-lg">🐝</span>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 heading-display">{t.features.title}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t.features.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white/80 backdrop-blur-sm border-2 border-yellow-300 rounded-3xl hover:scale-105 hover:border-yellow-400 hover:shadow-xl transform transition-all duration-300 animate-scale-in">
              <div className="w-16 h-16 honeybee-black rounded-2xl flex items-center justify-center mx-auto mb-6 border-2 border-yellow-400">
                <Truck className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 heading-display">{t.features.shipping.title}</h3>
              <p className="text-gray-600">{t.features.shipping.description}</p>
            </div>
            
            <div className="text-center p-8 bg-white/80 backdrop-blur-sm border-2 border-yellow-300 rounded-3xl hover:scale-105 hover:border-yellow-400 hover:shadow-xl transform transition-all duration-300 animate-scale-in" style={{animationDelay: '0.2s'}}>
              <div className="w-16 h-16 honeybee-black rounded-2xl flex items-center justify-center mx-auto mb-6 border-2 border-yellow-400">
                <Leaf className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 heading-display">{t.features.organic.title}</h3>
              <p className="text-gray-600">{t.features.organic.description}</p>
            </div>
            
            <div className="text-center p-8 bg-white/80 backdrop-blur-sm border-2 border-yellow-300 rounded-3xl hover:scale-105 hover:border-yellow-400 hover:shadow-xl transform transition-all duration-300 animate-scale-in" style={{animationDelay: '0.4s'}}>
              <div className="w-16 h-16 honeybee-black rounded-2xl flex items-center justify-center mx-auto mb-6 border-2 border-yellow-400">
                <Heart className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 heading-display">{t.features.quality.title}</h3>
              <p className="text-gray-600">{t.features.quality.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="honeybee-black text-white py-16 border-t-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center border-2 border-black">
                  <span className="text-black font-bold text-xl">🐝</span>
                </div>
                <h3 className="heading-display text-3xl text-yellow-400">
                  HiveDirect
                </h3>
              </div>
              <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                Bringing you the finest, purest honey straight from sustainable hives. 
                Every jar tells a story of nature's incredible sweetness and our commitment to quality.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-12 h-12 glass-effect rounded-2xl flex items-center justify-center hover:scale-110 transform transition-all duration-300 group"
                >
                </a>
                <a href="#" className="text-yellow-400 hover:text-white transition-colors transform hover:scale-110 border border-yellow-400 rounded-full p-2 hover:bg-yellow-400 hover:text-black">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="text-yellow-400 hover:text-white transition-colors transform hover:scale-110 border border-yellow-400 rounded-full p-2 hover:bg-yellow-400 hover:text-black">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="heading-display text-xl text-yellow-400 mb-6">{t.footer.quickLinks}</h4>
              <ul className="space-y-3">
                <li><a href="#products" className="text-gray-300 hover:text-yellow-400 transition-colors border-b border-transparent hover:border-yellow-400">{t.nav.products}</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-yellow-400 transition-colors border-b border-transparent hover:border-yellow-400">{t.nav.about}</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-yellow-400 transition-colors border-b border-transparent hover:border-yellow-400">{t.nav.contact}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="heading-display text-xl text-yellow-400 mb-6">{t.footer.contact}</h4>
              <div className="space-y-3 text-gray-300">
                <p className="flex items-center gap-2"><span className="text-yellow-400">📧</span> info@hivedirect.com</p>
                <p className="flex items-center gap-2"><span className="text-yellow-400">📱</span> +92 301 6885147</p>
                <p className="flex items-center gap-2"><span className="text-yellow-400">📍</span> Hafizabad, Pakistan</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-yellow-400/30 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2024 HiveDirect. {t.footer.rights} <span className="text-yellow-400">🐝</span>
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button - Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4">
        <a 
          href={`https://wa.me/923001234567?text=${encodeURIComponent(t.whatsapp.message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full"
        >
          <div className="honeybee-black text-yellow-400 border-2 border-yellow-400 py-4 px-6 rounded-2xl shadow-2xl flex items-center justify-center gap-3 transform transition-all duration-300 hover:scale-105 hover:bg-yellow-400 hover:text-black animate-scale-in">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-black">
                  <MessageCircle className="w-6 h-6 text-black" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-black rounded-full flex items-center justify-center">
                  <span className="text-yellow-400 text-xs">🐝</span>
                </div>
              </div>
              <div className="text-center">
                <div className="font-bold text-lg">{t.whatsapp.cta}</div>
                <div className="text-sm opacity-90">{t.whatsapp.subtitle}</div>
              </div>
            </div>
          </div>
        </a>
      </div>

      {/* WhatsApp Floating Button - Desktop */}
      <div className="hidden md:block fixed bottom-8 right-8 z-50">
        <a 
          href={`https://wa.me/923016885147?text=${encodeURIComponent(t.whatsapp.message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group"
        >
          <div className="relative floating-whatsapp">
            {/* Main Button */}
            <div className="w-16 h-16 honeybee-black hover:bg-yellow-400 rounded-2xl flex items-center justify-center shadow-2xl transform transition-all duration-300 hover:scale-110 group-hover:rotate-12 border-2 border-yellow-400">
              <MessageCircle className="w-8 h-8 text-yellow-400 group-hover:text-black" />
              
              {/* Animated Bee Elements */}
              <div className="absolute -top-2 -left-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce border border-black" style={{animationDelay: '0s'}}></div>
              </div>
              <div className="absolute -top-2 -right-2">
                <div className="w-2 h-2 bg-black rounded-full animate-bounce border border-yellow-400" style={{animationDelay: '0.2s'}}></div>
              </div>
              <div className="absolute -bottom-2 -left-2">
                <div className="w-2 h-2 bg-black rounded-full animate-bounce border border-yellow-400" style={{animationDelay: '0.4s'}}></div>
              </div>
              <div className="absolute -bottom-2 -right-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce border border-black" style={{animationDelay: '0.6s'}}></div>
              </div>
            </div>
            
            {/* Bee Badge */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse border-2 border-black">
              <span className="text-black text-xs font-bold">🐝</span>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-yellow-400 rounded-2xl opacity-30 blur-md animate-pulse"></div>
          </div>
        </a>
      </div>

      {/* Cart indicator (if items in cart) */}
      {cart.length > 0 && (
        <div className="fixed top-20 right-6 z-40 animate-scale-in">
          <div className="bg-white/90 backdrop-blur-sm text-gray-800 rounded-2xl w-14 h-14 flex items-center justify-center shadow-lg hover:scale-110 transform transition-all duration-300 cursor-pointer group border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black">
            <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-2 -right-2 honey-gradient text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold shadow-lg animate-bounce">
              {cart.length}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}