"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Star, Clock, Phone, Map, ChevronRight, X, Heart, MessageSquare, Zap, Navigation } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

const AREAS = ["All Areas", "Sardarpura", "Paota", "Ratanada", "Shastri Nagar", "Basni", "Chopasni", "Jalori Gate", "Mandore"];
const FILTERS = ["All", "Gym", "Yoga", "Zumba"];

const GYMS = [
  {
    id: 1,
    name: "Equinox Fitness",
    area: "Ratanada",
    address: "44, Mahaveer Nagar, Residency Rd, Ratanada, Jodhpur",
    lat: 26.2625,
    lng: 73.0335,
    distance: "1.5 km",
    rating: 4.9,
    reviews: 342,
    price: "₹2500",
    period: "month",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    categories: ["Gym", "Crossfit"],
    isOpen: true,
    timings: "5:00 AM - 10:00 PM",
    facilities: ["AC", "Steam Bath", "Personal Trainer", "Locker", "Cardio Zone"],
    contact: "+91 291 251 1111"
  },
  {
    id: 2,
    name: "Bazooka Fitness",
    area: "Sardarpura",
    address: "Plot No. 39, 11th A Rd, Sardarpura, Jodhpur",
    lat: 26.2764,
    lng: 73.0166,
    distance: "0.8 km",
    rating: 4.8,
    reviews: 215,
    price: "₹2000",
    period: "month",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
    categories: ["Gym", "Zumba"],
    isOpen: true,
    timings: "6:00 AM - 11:00 PM",
    facilities: ["AC", "Music System", "Expert Trainers", "Supplement Store"],
    contact: "+91 98290 12345"
  },
  {
    id: 3,
    name: "Metalix Gym",
    area: "Paota",
    address: "Ship House, Paota, Jodhpur",
    lat: 26.2917,
    lng: 73.0416,
    distance: "3.2 km",
    rating: 4.7,
    reviews: 189,
    price: "₹1500",
    period: "month",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
    categories: ["Gym"],
    isOpen: true,
    timings: "5:30 AM - 10:30 PM",
    facilities: ["AC", "Free Weights", "Cardio", "Parking"],
    contact: "+91 94141 56789"
  },
  {
    id: 4,
    name: "Pulse Fitness",
    area: "Ratanada",
    address: "Bhairav Circle, Ratanada, Jodhpur",
    lat: 26.2650,
    lng: 73.0350,
    distance: "1.8 km",
    rating: 4.6,
    reviews: 156,
    price: "₹1800",
    period: "month",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070&auto=format&fit=crop",
    categories: ["Yoga", "Gym"],
    isOpen: true,
    timings: "6:00 AM - 9:00 PM",
    facilities: ["AC", "Yoga Deck", "Trial Sessions", "Locker Room"],
    contact: "+91 98280 98765"
  },
  {
    id: 5,
    name: "Gold's Gym",
    area: "Basni",
    address: "Akhaliya Circle, Pratap Nagar, Jodhpur",
    lat: 26.2694,
    lng: 72.9916,
    distance: "4.5 km",
    rating: 4.8,
    reviews: 520,
    price: "₹3500",
    period: "month",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    categories: ["Gym", "Crossfit", "Zumba"],
    isOpen: true,
    timings: "5:00 AM - 11:00 PM",
    facilities: ["Premium Equipment", "Juice Bar", "AC", "Spa", "Valet Parking"],
    contact: "+91 291 275 8888"
  },
  {
    id: 6,
    name: "Anytime Fitness",
    area: "Shastri Nagar",
    address: "Near ITI Rd, Opposite Steel Bhawan, Jodhpur",
    lat: 26.2333,
    lng: 73.0166,
    distance: "2.1 km",
    rating: 4.7,
    reviews: 280,
    price: "₹3000",
    period: "month",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    categories: ["Gym", "Cardio"],
    isOpen: true,
    timings: "24/7 (Member Access)",
    facilities: ["24/7 Access", "Global Pass", "AC", "Personal Training"],
    contact: "+91 90011 22334"
  },
  {
    id: 7,
    name: "Fitbox Fitness",
    area: "Paota",
    address: "Laxminagar, Paota, Jodhpur",
    lat: 26.2950,
    lng: 73.0450,
    distance: "3.5 km",
    rating: 4.5,
    reviews: 142,
    price: "₹1200",
    period: "month",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2070&auto=format&fit=crop",
    categories: ["Gym", "Zumba"],
    isOpen: false,
    timings: "6:00 AM - 10:00 PM",
    facilities: ["AC", "Group Classes", "Weight Area"],
    contact: "+91 99280 11223"
  },
  {
    id: 8,
    name: "Soul Yoga Studio",
    area: "Shastri Nagar",
    address: "B Road, Shastri Nagar, Jodhpur",
    lat: 26.2644,
    lng: 73.0019,
    distance: "2.8 km",
    rating: 4.9,
    reviews: 112,
    price: "₹1800",
    period: "month",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2070&auto=format&fit=crop",
    categories: ["Yoga"],
    isOpen: true,
    timings: "6:00 AM - 8:00 PM",
    facilities: ["AC", "Peaceful Env", "Mats", "Experienced Gurus"],
    contact: "+91 98281 11222"
  },
  {
    id: 9,
    name: "Jodhpur Zumba Hub",
    area: "Chopasni",
    address: "Chopasni Housing Board, Jodhpur",
    lat: 26.2575,
    lng: 72.9920,
    distance: "4.2 km",
    rating: 4.7,
    reviews: 95,
    price: "₹1500",
    period: "month",
    image: "https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=2070&auto=format&fit=crop",
    categories: ["Zumba", "Dance"],
    isOpen: true,
    timings: "4:00 PM - 9:00 PM",
    facilities: ["AC", "High Bass Sound", "Certified Instructors"],
    contact: "+91 98282 22333"
  },
  {
    id: 10,
    name: "Royal Mandore Gym",
    area: "Mandore",
    address: "Mandore Road, Near Gardens, Jodhpur",
    lat: 26.3400,
    lng: 73.0450,
    distance: "7.2 km",
    rating: 4.4,
    reviews: 67,
    price: "₹1000",
    period: "month",
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2070&auto=format&fit=crop",
    categories: ["Gym"],
    isOpen: true,
    timings: "5:00 AM - 9:00 PM",
    facilities: ["Basic Equipment", "Parking", "Open Air Zone"],
    contact: "+91 98283 33444"
  },
  {
    id: 11,
    name: "Old City Yoga Center",
    area: "Jalori Gate",
    address: "Near Jalori Gate, Old City, Jodhpur",
    lat: 26.2900,
    lng: 73.0150,
    distance: "1.2 km",
    rating: 4.9,
    reviews: 145,
    price: "₹1200",
    period: "month",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=2070&auto=format&fit=crop",
    categories: ["Yoga"],
    isOpen: true,
    timings: "5:30 AM - 10:00 AM",
    facilities: ["Traditional Yoga", "Herbal Tea", "Experienced Gurus"],
    contact: "+91 98284 44555"
  }
];

export function GymFinder() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGym, setSelectedGym] = useState<(typeof GYMS)[0] | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    const s = searchParams.get("s");
    if (s) setSearchQuery(s);
    else setSearchQuery("");
    
    // Get user's current location
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, [searchParams]);

  const calculateDistance = (lat: number, lng: number) => {
    if (!userLocation) return null;
    
    const R = 6371; // Radius of the earth in km
    const dLat = (lat - userLocation.lat) * Math.PI / 180;
    const dLon = (lng - userLocation.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(userLocation.lat * Math.PI / 180) * Math.cos(lat * Math.PI / 180) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return d.toFixed(1) + " km";
  };

  const clearSearch = () => {
    setSearchQuery("");
    router.push("/");
  };

  const filteredGyms = GYMS.filter(gym => {
    const matchArea = selectedArea === "All Areas" || gym.area === selectedArea;
    const matchCategory = selectedCategory === "All" || gym.categories.includes(selectedCategory);
    
    const isGenericSearch = searchQuery.toLowerCase().includes("all") || searchQuery.toLowerCase().includes("jodhpur");
    
    const matchSearch = !searchQuery || isGenericSearch ||
      gym.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      gym.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gym.categories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchArea && matchCategory && matchSearch;
  });

  return (
    <section className="py-24 relative z-10 bg-black/50 border-y border-white/5" id="explore">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400 text-sm font-medium mb-4"
            >
              <MapPin className="w-4 h-4" />
              <span>Jodhpur's Finest</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold mb-4"
            >
              Discover Top <span className="gradient-text">Fitness Centers</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-neutral-400 max-w-2xl text-lg"
            >
              Find the perfect gym, yoga studio, or crossfit center near you. 
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <select 
              value={selectedArea}
              onChange={(e) => {
                setSelectedArea(e.target.value);
                if (e.target.value === "All Areas") clearSearch();
              }}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 appearance-none min-w-[160px]"
            >
              {AREAS.map(area => <option key={area} value={area} className="bg-neutral-900">{area}</option>)}
            </select>
            <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 overflow-x-auto hide-scrollbar">
              {FILTERS.map(filter => (
                <button
                  key={filter}
                  onClick={() => {
                    setSelectedCategory(filter);
                    if (filter === "All") clearSearch();
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap ${
                    selectedCategory === filter 
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25" 
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredGyms.map((gym, idx) => (
              <motion.div
                key={gym.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="glass-card rounded-[2rem] overflow-hidden group cursor-pointer border border-white/5 hover:border-violet-500/30 transition-all shadow-xl hover:shadow-violet-500/10"
                onClick={() => setSelectedGym(gym)}
              >
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={gym.image} 
                    alt={gym.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 z-20 flex gap-2">
                    {gym.isOpen ? (
                      <span className="px-3 py-1 bg-green-500/90 backdrop-blur-md text-white text-xs font-bold rounded-full">Open Now</span>
                    ) : (
                      <span className="px-3 py-1 bg-red-500/90 backdrop-blur-md text-white text-xs font-bold rounded-full">Closed</span>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 z-20">
                    <button className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:text-red-400 transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-violet-400 transition-colors">{gym.name}</h3>
                      <div className="flex items-center text-neutral-400 text-sm gap-3">
                        <a href={`https://www.google.com/maps/search/?api=1&query=${gym.lat},${gym.lng}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 hover:text-white transition-colors">
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="underline decoration-transparent hover:decoration-white/50 underline-offset-2">{gym.area}</span>
                        </a>
                        <a href={`https://www.google.com/maps/dir/?api=1&destination=${gym.lat},${gym.lng}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 text-violet-400/80 hover:text-violet-300 transition-colors">
                          <Navigation className="w-3.5 h-3.5" />
                          <span className="underline decoration-transparent hover:decoration-violet-400/50 underline-offset-2">{calculateDistance(gym.lat, gym.lng) || gym.distance}</span>
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                      <span className="text-sm font-bold text-white">{gym.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4 mb-6">
                    {gym.categories.map(cat => (
                      <span key={cat} className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-neutral-300">
                        {cat}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <span className="text-lg font-bold text-white">{gym.price}</span>
                      <span className="text-neutral-500 text-sm">/{gym.period}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-violet-600 group-hover:bg-violet-500 flex items-center justify-center transition-all duration-300 group-hover:scale-110 active:scale-95 shadow-lg group-hover:shadow-violet-500/30">
                      <ChevronRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredGyms.length === 0 && (
          <div className="text-center py-20">
            <p className="text-neutral-500 text-xl">No gyms found matching your criteria.</p>
            <button 
              onClick={() => { setSelectedArea("All Areas"); setSelectedCategory("All"); setSearchQuery(""); }}
              className="mt-4 text-violet-400 hover:text-violet-300 underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Gym Details Modal */}
      <AnimatePresence>
        {selectedGym && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
              onClick={() => setSelectedGym(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: "-40%", x: "-50%", scale: 0.9 }}
              animate={{ opacity: 1, y: "-48%", x: "-50%", scale: 1 }}
              exit={{ opacity: 0, y: "-40%", x: "-50%", scale: 0.9 }}
              className="fixed top-[52%] left-1/2 w-[90vw] md:w-full max-w-4xl max-h-[82vh] overflow-y-auto bg-neutral-950 border border-white/10 rounded-[2rem] z-[101] shadow-2xl hide-scrollbar"
            >
              <div className="relative h-64 md:h-80">
                <img src={selectedGym.image} alt={selectedGym.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent" />
                <button 
                  onClick={() => setSelectedGym(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 md:p-10 relative -mt-20">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl md:text-5xl font-bold text-white">{selectedGym.name}</h2>
                      <div className="flex items-center gap-1 bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded-full border border-yellow-500/30">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-bold">{selectedGym.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-neutral-400 gap-4 mb-4">
                      <a href={`https://www.google.com/maps/search/?api=1&query=${selectedGym.lat},${selectedGym.lng}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                        <MapPin className="w-4 h-4 text-violet-400" />
                        <span className="underline decoration-white/30 underline-offset-4 hover:decoration-white">{selectedGym.address}</span>
                      </a>
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${selectedGym.lat},${selectedGym.lng}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer">
                        <Navigation className="w-4 h-4" />
                        <span className="underline decoration-cyan-400/30 underline-offset-4 hover:decoration-cyan-400">{calculateDistance(selectedGym.lat, selectedGym.lng) || selectedGym.distance} away</span>
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedGym.categories.map(cat => (
                        <span key={cat} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-300">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="glass-card p-6 rounded-2xl border-white/10 w-full md:w-auto text-center md:text-right">
                    <p className="text-neutral-400 text-sm mb-1">Membership starts at</p>
                    <div className="text-3xl font-bold text-white mb-4">{selectedGym.price}<span className="text-lg text-neutral-500 font-normal">/{selectedGym.period}</span></div>
                    <Link 
                      href="/register"
                      className="inline-block w-full py-3 px-8 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full font-bold text-white shadow-lg hover:shadow-violet-500/25 transition-all duration-300 hover:scale-105 active:scale-95 text-center"
                    >
                      Join Now
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-violet-400" /> Facilities
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {selectedGym.facilities.map(facility => (
                        <div key={facility} className="bg-neutral-900 border border-white/5 px-4 py-2 rounded-xl text-neutral-300 text-sm flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          {facility}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-violet-400" /> Timings
                      </h3>
                      <p className="text-neutral-300 bg-neutral-900 border border-white/5 px-4 py-3 rounded-xl inline-block">
                        {selectedGym.timings}
                      </p>
                    </div>
                    
                    <div className="flex gap-4">
                      <a href={`tel:${selectedGym.contact}`} className="flex-1 flex items-center justify-center gap-2 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-xl font-medium transition-all duration-300 hover:scale-105 active:scale-95 border border-white/5 shadow-lg">
                        <Phone className="w-4 h-4" /> Call
                      </a>
                      <a href={`https://wa.me/${selectedGym.contact.replace(/\s+/g, '')}`} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600/20 hover:bg-green-600/30 text-green-400 rounded-xl font-medium transition-all duration-300 hover:scale-105 active:scale-95 border border-green-500/20 shadow-lg">
                        <MessageSquare className="w-4 h-4" /> WhatsApp
                      </a>
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${selectedGym.lat},${selectedGym.lng}`} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-xl font-medium transition-all duration-300 hover:scale-105 active:scale-95 border border-blue-500/20 shadow-lg">
                        <Map className="w-4 h-4" /> Directions
                      </a>
                    </div>
                    
                    <div className="mt-8 rounded-xl overflow-hidden border border-white/10 h-48 relative shadow-xl">
                      <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://www.google.com/maps?q=${selectedGym.lat},${selectedGym.lng}&z=15&output=embed`}
                      ></iframe>
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${selectedGym.lat},${selectedGym.lng}`} target="_blank" rel="noreferrer" className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 text-xs font-bold text-white shadow-lg hover:bg-violet-600 transition-colors cursor-pointer">
                        <Navigation className="w-3.5 h-3.5 text-violet-200" />
                        Route to {selectedGym.name}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
