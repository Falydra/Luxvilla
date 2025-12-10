'use client';

const packages = [
    {
        id: 1,
        name: "Romantic Honeymoon",
        price: 1299,
        duration: "3 Days / 2 Nights",
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&h=400&fit=crop",
        features: [
            "Ocean View Suite",
            "Couples Spa Treatment",
            "Private Beach Dinner",
            "Champagne & Flowers",
            "Late Checkout"
        ],
        popular: true
    },
    {
        id: 2,
        name: "Business Executive",
        price: 899,
        duration: "2 Days / 1 Night",
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop",
        features: [
            "Executive Room",
            "Meeting Room Access",
            "High-Speed WiFi",
            "Airport Transfer",
            "Business Breakfast"
        ],
        popular: false
    },
    {
        id: 3,
        name: "Family Adventure",
        price: 1599,
        duration: "4 Days / 3 Nights",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
        features: [
            "Family Suite",
            "Kids Club Access",
            "Water Sports Package",
            "Daily Breakfast Buffet",
            "City Tour"
        ],
        popular: false
    }
];

export default function Packages() {
    return (
        <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-luxury-900 via-gray-900 to-luxury-800">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Exclusive Packages
                    </h2>
                    <p className="text-lg text-accent/80 max-w-2xl mx-auto">
                        Curated experiences tailored to create unforgettable memories
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {packages.map((pkg) => (
                        <div 
                            key={pkg.id}
                            className={`relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border ${
                                pkg.popular ? 'border-primary shadow-2xl shadow-primary/20' : 'border-white/10'
                            } hover:border-primary transition-all duration-300 group`}
                        >
                            {pkg.popular && (
                                <div className="absolute top-4 right-4 z-10 bg-primary text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                                    Most Popular
                                </div>
                            )}
                            
                            <div className="relative h-56 overflow-hidden">
                                <img 
                                    src={pkg.image} 
                                    alt={pkg.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                            </div>
                            
                            <div className="p-8">
                                <div className="mb-4">
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        {pkg.name}
                                    </h3>
                                    <p className="text-accent/70 text-sm">{pkg.duration}</p>
                                </div>

                                <div className="mb-6">
                                    <div className="text-3xl font-bold text-primary mb-1">
                                        ${pkg.price}
                                    </div>
                                    <p className="text-white/60 text-sm">per package</p>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {pkg.features.map((feature, index) => (
                                        <li key={index} className="flex items-start text-white/80">
                                            <svg className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button className={`w-full font-semibold py-3 rounded-lg transition-all duration-300 ${
                                    pkg.popular 
                                        ? 'bg-primary text-gray-900 hover:bg-primary/90 shadow-lg shadow-primary/30' 
                                        : 'bg-white/10 text-white hover:bg-primary hover:text-gray-900 border border-white/20'
                                }`}>
                                    Book Package
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
