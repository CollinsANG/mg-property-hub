import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Eye, 
  Heart, 
  Award, 
  Users, 
  Building,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in every property transaction, ensuring our clients receive the best service.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Clear communication and honest dealings are at the core of how we operate.',
  },
  {
    icon: Heart,
    title: 'Client-First',
    description: 'Your needs and satisfaction drive every decision we make.',
  },
  {
    icon: Award,
    title: 'Quality',
    description: 'We curate only the finest properties that meet our rigorous quality standards.',
  },
];

const team = [
  {
    name: 'Michael Gasana',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
  },
  {
    name: 'Grace Mutesi',
    role: 'Head of Sales',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  },
  {
    name: 'Patrick Uwimana',
    role: 'Property Manager',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  },
  {
    name: 'Claudine Ingabire',
    role: 'Legal Advisor',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              About MG Real Estate
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Uganda's premier real estate company, dedicated to helping you find 
              your perfect property since 2009.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <p className="text-muted-foreground mb-4">
                Founded in 2009, MG Real Estate began with a simple mission: to make 
                property ownership accessible and transparent for every Ugandan. What 
                started as a small family business has grown into one of the country's 
                most trusted real estate companies.
              </p>
              <p className="text-muted-foreground mb-6">
                Over the years, we've helped thousands of families find their dream 
                homes, assisted investors in building profitable portfolios, and 
                contributed to Uganda's remarkable urban development. Our success is 
                built on trust, integrity, and an unwavering commitment to our clients.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="font-display text-3xl font-bold text-gold">15+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-gold">500+</p>
                  <p className="text-sm text-muted-foreground">Properties Sold</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-bold text-gold">1200+</p>
                  <p className="text-sm text-muted-foreground">Happy Clients</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
                alt="MG Real Estate Building"
                className="rounded-2xl shadow-card-hover"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold text-foreground p-6 rounded-xl shadow-gold">
                <p className="font-display text-4xl font-bold">2009</p>
                <p className="text-sm">Established</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-8 rounded-2xl shadow-card">
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-card-foreground mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground">
                To provide exceptional real estate services that empower individuals and 
                businesses to achieve their property goals through innovation, integrity, 
                and personalized attention.
              </p>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-card">
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-card-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground">
                To be the leading real estate company in East Africa, known for transforming 
                lives through property ownership while setting the standard for excellence 
                and innovation in the industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground">
              The principles that guide everything we do at MG Real Estate.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div 
                key={value.title}
                className="bg-card p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground">
              Experienced professionals dedicated to helping you find your perfect property.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div 
                key={member.name}
                className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-display text-lg font-semibold text-card-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Why Choose MG Real Estate?
              </h2>
              <ul className="space-y-4">
                {[
                  'Extensive portfolio of verified properties',
                  'Transparent pricing with no hidden fees',
                  'Secure payment processing',
                  'Legal support throughout the process',
                  'After-sale support and services',
                  'GPS location access after full payment',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link to="/properties">
                  <Button variant="gold" size="lg">
                    Browse Properties
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400"
                alt="Property 1"
                className="rounded-2xl shadow-card"
              />
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400"
                alt="Property 2"
                className="rounded-2xl shadow-card mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400"
                alt="Property 3"
                className="rounded-2xl shadow-card"
              />
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400"
                alt="Property 4"
                className="rounded-2xl shadow-card mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Ready to Start Your Property Journey?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Contact us today and let our experienced team help you find your dream property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="gold" size="lg">
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/properties">
              <Button variant="heroOutline" size="lg">
                View Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}