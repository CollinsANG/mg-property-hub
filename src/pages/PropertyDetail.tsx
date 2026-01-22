import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockProperties } from '@/data/mockProperties';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  ArrowLeft, 
  Heart,
  Share2,
  Phone,
  Mail,
  Lock,
  CheckCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const statusStyles = {
  available: 'bg-success text-success-foreground',
  reserved: 'bg-warning text-warning-foreground',
  sold: 'bg-destructive text-destructive-foreground',
};

export default function PropertyDetail() {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const property = mockProperties.find((p) => p.id === id);

  if (!property) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">
            Property Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The property you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/properties">
            <Button variant="gold">
              <ArrowLeft className="w-4 h-4" />
              Back to Properties
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatSize = () => {
    const { size, sizeUnit } = property.features;
    if (sizeUnit === 'acres') {
      return `${size} acres`;
    }
    return `${size.toLocaleString()} ${sizeUnit}`;
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <Layout>
      <div className="bg-background min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Link 
            to="/properties" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
                
                {/* Image Navigation */}
                {property.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={cn(
                      "w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center transition-colors",
                      isLiked ? "text-destructive" : "text-foreground hover:text-destructive"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className={cn("font-medium", statusStyles[property.status])}>
                    {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                  </Badge>
                </div>
              </div>

              {/* Thumbnails */}
              {property.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={cn(
                        "flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all",
                        currentImageIndex === index 
                          ? "border-gold" 
                          : "border-transparent hover:border-muted-foreground/50"
                      )}
                    >
                      <img
                        src={image}
                        alt={`View ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Property Info */}
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h1 className="font-display text-3xl font-bold text-card-foreground mb-4">
                  {property.title}
                </h1>

                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="w-5 h-5 text-gold" />
                  <span>{property.location.area}, {property.location.city}</span>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-muted rounded-xl">
                  {property.features.bedrooms && (
                    <div className="text-center">
                      <Bed className="w-6 h-6 mx-auto text-gold mb-2" />
                      <p className="font-semibold text-card-foreground">{property.features.bedrooms}</p>
                      <p className="text-sm text-muted-foreground">Bedrooms</p>
                    </div>
                  )}
                  {property.features.bathrooms && (
                    <div className="text-center">
                      <Bath className="w-6 h-6 mx-auto text-gold mb-2" />
                      <p className="font-semibold text-card-foreground">{property.features.bathrooms}</p>
                      <p className="text-sm text-muted-foreground">Bathrooms</p>
                    </div>
                  )}
                  <div className="text-center">
                    <Maximize className="w-6 h-6 mx-auto text-gold mb-2" />
                    <p className="font-semibold text-card-foreground">{formatSize()}</p>
                    <p className="text-sm text-muted-foreground">Size</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h2 className="font-display text-xl font-semibold text-card-foreground mb-4">
                    Description
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>
              </div>

              {/* Location Section */}
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h2 className="font-display text-xl font-semibold text-card-foreground mb-4">
                  Location
                </h2>
                
                <div className="relative rounded-xl overflow-hidden bg-muted h-64 flex items-center justify-center">
                  <div className="text-center">
                    <Lock className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="font-semibold text-foreground mb-2">
                      Exact Location Protected
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      The exact GPS location will be revealed after full payment is completed.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>General area: {property.location.area}, {property.location.city}</span>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Price Card */}
              <div className="bg-card rounded-2xl p-6 shadow-card sticky top-28">
                <div className="text-center mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <p className="font-display text-4xl font-bold text-gold">
                    {formatPrice(property.price)}
                  </p>
                </div>

                {property.status === 'available' ? (
                  <>
                    <Link to="/login">
                      <Button variant="gold" size="lg" className="w-full mb-4">
                        Purchase Now
                      </Button>
                    </Link>
                    <Link to="/contact">
                      <Button variant="outline" size="lg" className="w-full">
                        Schedule Visit
                      </Button>
                    </Link>
                  </>
                ) : property.status === 'reserved' ? (
                  <div className="bg-warning/10 text-warning rounded-lg p-4 text-center">
                    <p className="font-semibold">This property is reserved</p>
                    <p className="text-sm">Contact us for availability updates</p>
                  </div>
                ) : (
                  <div className="bg-muted rounded-lg p-4 text-center">
                    <p className="font-semibold text-muted-foreground">This property is sold</p>
                    <Link to="/properties" className="text-sm text-gold hover:underline">
                      View similar properties
                    </Link>
                  </div>
                )}

                {/* Features List */}
                <div className="mt-6 pt-6 border-t border-border">
                  <h3 className="font-semibold text-card-foreground mb-4">Included</h3>
                  <ul className="space-y-3">
                    {[
                      'Verified ownership documents',
                      'GPS coordinates after payment',
                      'Legal assistance',
                      'Property inspection',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-success" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Agent Card */}
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="font-semibold text-card-foreground mb-4">Contact Agent</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold font-display font-bold text-xl">MG</span>
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">MG Real Estate</p>
                    <p className="text-sm text-muted-foreground">Property Consultant</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <a 
                    href="tel:+250788123456" 
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+250 788 123 456</span>
                  </a>
                  <a 
                    href="mailto:info@mgrealestate.rw" 
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>info@mgrealestate.rw</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}