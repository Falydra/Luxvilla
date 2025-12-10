import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedRooms from "./components/FeaturedRooms";
import Packages from "./components/Packages";
import Amenities from "./components/Amenities";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      
      <section 
        id="home"
        className="relative min-h-screen flex items-center justify-center"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(44, 36, 25, 0.9) 0%, rgba(107, 87, 68, 0.8) 50%, rgba(44, 36, 25, 0.9) 100%),
            url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=1080&fit=crop')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <Hero />
      </section>

      
      <section id="rooms">
        <FeaturedRooms />
      </section>

      
      <section id="packages">
        <Packages />
      </section>

      
      <section id="amenities">
        <Amenities />
      </section>

      
      <section id="about" className="py-20 px-6 md:px-12 bg-luxury-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Your Dream Vacation Destination
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Nestled in the heart of paradise, LuxVilla Resort offers an unparalleled experience 
                of luxury, comfort, and natural beauty. Our world-class facilities and exceptional 
                service ensure that every moment of your stay is memorable.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                With over 20 years of hospitality excellence, we pride ourselves on creating 
                unforgettable experiences for our guests. From intimate romantic getaways to 
                grand family celebrations, we cater to every need with meticulous attention to detail.
              </p>
              <button className="bg-primary hover:bg-primary/90 text-gray-900 font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                Discover Our Story
              </button>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=1000&fit=crop"
                alt="Luxury Resort"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      
      <section id="contact" className="py-20 px-6 md:px-12 bg-gradient-to-br from-luxury-900 via-gray-900 to-luxury-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Stay Connected
          </h2>
          <p className="text-lg text-accent/80 mb-8">
            Subscribe to our newsletter for exclusive offers and updates
          </p>
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input 
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm"
            />
            <button className="bg-primary hover:bg-primary/90 text-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

