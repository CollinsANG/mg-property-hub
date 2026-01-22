import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { PropertyCard } from '@/components/property/PropertyCard';
import { mockProperties } from '@/data/mockProperties';
import { 
  ArrowRight, 
  Building, 
  Home, 
  MapPin, 
  Shield, 
  Users, 
  CheckCircle,
  Star
} from 'lucide-react';

const stats = [
  { value: '500+', label: 'Properties Sold' },
  { value: '1200+', label: 'Happy Clients' },
  { value: '15+', label: 'Years Experience' },
  { value: '50+', label: 'Expert Agents' },
];

const features = [
  {
    icon: Shield,
    title: 'Secure Transactions',
    description: 'All payments are processed securely with multiple payment options including MTN, Airtel, and Visa.',
  },
  {
    icon: MapPin,
    title: 'Prime Locations',
    description: 'Access exclusive properties in the most desirable neighborhoods across Rwanda.',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Our experienced team guides you through every step of your property journey.',
  },
];

const testimonials = [
  {
    name: 'Jean Pierre Habimana',
    role: 'Homeowner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    content: 'MG Real Estate made buying my first home an incredible experience. Professional, transparent, and truly caring.',
    rating: 5,
  },
  {
    name: 'Marie Claire Uwimana',
    role: 'Property Investor',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    content: 'The team helped me find the perfect investment property. Their market knowledge is exceptional.',
    rating: 5,
  },
  {
    name: 'Emmanuel Nkurunziza',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    content: 'Found the ideal commercial land for my business expansion. Highly recommend their services!',
    rating: 5,
  },
];

export default function Index() {
  const featuredProperties = mockProperties.filter(p => p.status === 'available').slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-hero overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 text-gold mb-6">
                <Star className="w-4 h-4" />
                <span className="text-sm font-medium">Rwanda's Premier Real Estate</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Find Your Perfect
                <span className="block text-gold mt-2">Property in Rwanda</span>
              </h1>
              
              <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg">
                Discover premium land, luxurious houses, and modern apartments. 
                Your dream property awaits with MG Real Estate.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/properties">
                  <Button variant="hero" size="lg">
                    Browse Properties
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="heroOutline" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden lg:block animate-fade-in">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
                  alt="Luxury Property"
                  className="rounded-2xl shadow-2xl"
                />
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-card-hover animate-scale-in">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <p className="font-semibold text-card-foreground">Trusted by 1200+</p>
                      <p className="text-sm text-muted-foreground">Happy homeowners</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="font-display text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Explore Property Types
            </h2>
            <p className="text-muted-foreground text-lg">
              Whether you're looking for land, a family home, or a modern apartment, 
              we have the perfect property for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: MapPin, 
                title: 'Land & Plots', 
                desc: 'Prime residential and commercial land',
                image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
                count: '24 Available'
              },
              { 
                icon: Home, 
                title: 'Houses', 
                desc: 'Beautiful family homes and villas',
                image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
                count: '18 Available'
              },
              { 
                icon: Building, 
                title: 'Apartments', 
                desc: 'Modern apartments and penthouses',
                image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600',
                count: '32 Available'
              },
            ].map((type, index) => (
              <Link 
                key={type.title}
                to="/properties"
                className="group relative rounded-2xl overflow-hidden h-80 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img 
                  src={type.image} 
                  alt={type.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-overlay" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-primary-foreground">
                  <type.icon className="w-10 h-10 text-gold mb-4" />
                  <h3 className="font-display text-2xl font-semibold mb-2">{type.title}</h3>
                  <p className="text-primary-foreground/80 mb-2">{type.desc}</p>
                  <span className="text-gold font-medium">{type.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2">
                Featured Properties
              </h2>
              <p className="text-muted-foreground">
                Handpicked properties that match your lifestyle
              </p>
            </div>
            <Link to="/properties">
              <Button variant="outline" size="lg">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose MG Real Estate?
            </h2>
            <p className="text-muted-foreground text-lg">
              We're committed to making your property journey seamless and rewarding.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="bg-card p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-500 animate-slide-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Real stories from satisfied homeowners and investors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.name}
                className="bg-navy-light/50 backdrop-blur-sm p-8 rounded-2xl animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-primary-foreground/90 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-primary-foreground/70">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card-hover text-center max-w-4xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-card-foreground mb-4">
              Ready to Find Your Dream Property?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of happy homeowners who found their perfect property with MG Real Estate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/properties">
                <Button variant="gold" size="xl">
                  Explore Properties
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="xl">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}