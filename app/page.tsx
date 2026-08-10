import Image from 'next/image';
import { 
  ArrowRight, 
  CheckCircle, 
  Leaf, 
  Trees, 
  Sprout, 
  Shield,
  Phone,
  MapPin,
  Clock,
  Star,
  Users,
  Calendar,
  Award
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-green-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full flex items-center justify-center">
                <Leaf className="text-white" size={22} />
              </div>
              <div>
                <span className="font-bold text-2xl text-green-800">GreenScape</span>
                <span className="block text-xs text-green-600">Landscaping Services</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-600 hover:text-green-700 transition font-medium">Services</a>
              <a href="#portfolio" className="text-gray-600 hover:text-green-700 transition font-medium">Portfolio</a>
              <a href="#testimonials" className="text-gray-600 hover:text-green-700 transition font-medium">Testimonials</a>
              <a href="#about" className="text-gray-600 hover:text-green-700 transition font-medium">About</a>
              <a 
                href="#contact" 
                className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:shadow-lg transition transform hover:scale-105"
              >
                Free Quote
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-16 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-green-600 rounded-full mr-2 animate-pulse"></span>
                25+ Years of Excellence
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Transform Your{' '}
                <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                  Outdoor Space
                </span>
                <br />Into Paradise
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Professional landscaping, garden design, and maintenance services to bring your dream outdoor space to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#contact"
                  className="bg-gradient-to-r from-green-600 to-emerald-500 text-white px-8 py-4 rounded-full font-medium hover:shadow-xl transition transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Get Free Consultation <ArrowRight size={20} />
                </a>
                <a 
                  href="#portfolio"
                  className="border-2 border-green-200 text-green-700 px-8 py-4 rounded-full font-medium hover:border-green-600 transition"
                >
                  View Our Work
                </a>
              </div>
              <div className="flex items-center gap-8 mt-8">
                <div className="flex -space-x-2">
                  {['S', 'J', 'M', 'R'].map((letter, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      {letter}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-bold text-gray-900">4.9/5</span> from 500+ happy clients
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-full h-[450px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop"
                  alt="Beautiful garden landscape"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-green-600/10 to-transparent"></div>
              </div>
              {/* Floating cards */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Trees className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">500+ Projects</p>
                  <p className="text-sm text-gray-500">Completed with pride</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Award className="text-emerald-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Award Winning</p>
                  <p className="text-sm text-gray-500">Best of 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">What We Offer</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive landscaping solutions tailored to your needs.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Trees, 
                title: 'Landscape Design', 
                desc: 'Custom garden design and planning that transforms your outdoor space.',
                img: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&h=400&fit=crop'
              },
              { 
                icon: Sprout, 
                title: 'Garden Maintenance', 
                desc: 'Year-round care including mowing, pruning, and seasonal planting.',
                img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop'
              },
              { 
                icon: Leaf, 
                title: 'Hardscaping', 
                desc: 'Patios, walkways, retaining walls, and outdoor living spaces.',
                img: 'https://images.unsplash.com/photo-1599154616803-0b2b441b8b12?w=600&h=400&fit=crop'
              },
            ].map((service, i) => (
              <div key={i} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition border border-gray-100">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                <div className="p-6">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                    <service.icon className="text-green-600" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.desc}</p>
                  <a href="#contact" className="text-green-600 font-medium hover:text-green-700 flex items-center gap-1">
                    Learn More <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-700 to-emerald-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
            {[
              { number: '25+', label: 'Years Experience' },
              { number: '500+', label: 'Projects Completed' },
              { number: '100%', label: 'Satisfaction Rate' },
              { number: '4.9', label: 'Average Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold">{stat.number}</div>
                <div className="text-green-100 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Our Portfolio</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Recent Projects</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See some of our favorite transformations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&h=400&fit=crop',
              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
              'https://images.unsplash.com/photo-1599154616803-0b2b441b8b12?w=600&h=400&fit=crop',
              'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop',
              'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&h=400&fit=crop',
              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
            ].map((img, i) => (
              <div key={i} className="relative h-64 rounded-2xl overflow-hidden group">
                <Image
                  src={img}
                  alt={`Project ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">View Project</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">What Our Clients Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Homeowner', text: 'GreenScape transformed our backyard into a paradise. The attention to detail was incredible!', rating: 5 },
              { name: 'Michael Chen', role: 'Property Manager', text: 'Professional, reliable, and always on time. Our properties have never looked better.', rating: 5 },
              { name: 'Emily Davis', role: 'Business Owner', text: 'The commercial landscaping has elevated our curb appeal. Highly recommended!', rating: 5 },
            ].map((testimonial, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <div className="flex text-green-500 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Contact Us</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Ready to Transform Your Space?</h2>
              <p className="text-xl text-gray-600 mb-8">
                Get a free consultation and quote for your landscaping project.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Call Us', value: '(555) 123-4567' },
                  { icon: MapPin, label: 'Location', value: '123 Garden St, Green City, GC 12345' },
                  { icon: Clock, label: 'Hours', value: 'Mon-Sat: 8AM - 6PM' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <item.icon className="text-green-600" size={22} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="font-medium text-gray-900">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Interest</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none">
                    <option>Landscape Design</option>
                    <option>Garden Maintenance</option>
                    <option>Hardscaping</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white px-8 py-4 rounded-xl font-medium hover:shadow-xl transition transform hover:scale-105">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center">
                  <Leaf className="text-white" size={20} />
                </div>
                <div>
                  <span className="font-bold text-xl">GreenScape</span>
                  <span className="block text-xs text-green-400">Landscaping Services</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Creating beautiful outdoor spaces for over 25 years.</p>
            </div>
            {['Services', 'Company', 'Support'].map((section) => (
              <div key={section}>
                <h4 className="font-semibold mb-3">{section}</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>Landscape Design</li>
                  <li>Garden Maintenance</li>
                  <li>Hardscaping</li>
                </ul>
              </div>
            ))}
            <div>
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                {['FB', 'IG', 'YT', 'TT'].map((social) => (
                  <div key={social} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition cursor-pointer">
                    <span className="text-sm font-bold">{social}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
            © 2026 GreenScape Landscaping. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}