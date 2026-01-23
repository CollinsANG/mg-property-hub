import { Link } from 'react-router-dom';
import { Property } from '@/types/property';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Bed, Bath, Maximize, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
}

const statusStyles = {
  available: 'bg-success text-success-foreground',
  reserved: 'bg-warning text-warning-foreground',
  sold: 'bg-destructive text-destructive-foreground',
};

const typeLabels = {
  land: 'Land',
  house: 'House',
  apartment: 'Apartment',
};

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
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

  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 animate-fade-in">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={cn("font-medium", statusStyles[property.status])}>
            {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
          </Badge>
          <Badge variant="secondary" className="bg-gold text-navy-dark font-medium">
            {typeLabels[property.type]}
          </Badge>
        </div>

        {/* Price Tag */}
        <div className="absolute bottom-4 right-4">
          <div className="bg-primary/90 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-lg">
            <span className="font-display text-xl font-bold">{formatPrice(property.price)}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-card-foreground mb-2 group-hover:text-gold transition-colors duration-300">
          {property.title}
        </h3>
        
        <div className="flex items-center gap-2 text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 text-gold" />
          <span className="text-sm">{property.location.area}, {property.location.city}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 mb-6 text-muted-foreground">
          {property.features.bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              <span className="text-sm">{property.features.bedrooms} Beds</span>
            </div>
          )}
          {property.features.bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span className="text-sm">{property.features.bathrooms} Baths</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Maximize className="w-4 h-4" />
            <span className="text-sm">{formatSize()}</span>
          </div>
        </div>

        {/* CTA */}
        <Link to={`/properties/${property.id}`}>
          <Button variant="outline" className="w-full group/btn">
            View Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
