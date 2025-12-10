'use client';

const rooms = [
    {
        id: 1,
        name: "Deluxe Ocean View Suite",
        price: 299,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop",
        amenities: ["King Bed", "Ocean View", "Private Balcony", "Mini Bar"],
        capacity: "2 Guests"
    },
    {
        id: 2,
        name: "Presidential Villa",
        price: 599,
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&h=400&fit=crop",
        amenities: ["2 Bedrooms", "Private Pool", "Butler Service", "Sea View"],
        capacity: "4 Guests"
    },
    {
        id: 3,
        name: "Garden Bungalow",
        price: 199,
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
        amenities: ["Queen Bed", "Garden View", "Patio", "Kitchenette"],
        capacity: "2 Guests"
    },
    {
        id: 4,
        name: "Family Suite",
        price: 399,
        image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=600&h=400&fit=crop",
        amenities: ["2 Queen Beds", "Living Area", "Kids Amenities", "Balcony"],
        capacity: "4-6 Guests"
    }
];

export default function FeaturedRooms() {
    return (
        <section className="py-20 px-6 md:px-12 bg-luxury-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Featured Rooms & Villas
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover our handpicked selection of luxury accommodations designed for your perfect stay
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {rooms.map((room) => (
                        <div 
                            key={room.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img 
                                    src={room.image} 
                                    alt={room.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-primary text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                                    ${room.price}/night
                                </div>
                            </div>
                            
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {room.name}
                                </h3>
                                
                                <div className="flex items-center text-gray-600 text-sm mb-4">
                                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                                    </svg>
                                    {room.capacity}
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {room.amenities.map((amenity, index) => (
                                        <span 
                                            key={index}
                                            className="text-xs bg-luxury-100 text-gray-700 px-3 py-1 rounded-full"
                                        >
                                            {amenity}
                                        </span>
                                    ))}
                                </div>

                                <button className="w-full bg-gray-900 hover:bg-primary text-white hover:text-gray-900 font-semibold py-3 rounded-lg transition-all duration-300">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
