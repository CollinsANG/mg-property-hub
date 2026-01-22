import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, X } from 'lucide-react';
import { PropertyType, PropertyStatus } from '@/types/property';

interface PropertyFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  typeFilter: PropertyType | 'all';
  setTypeFilter: (type: PropertyType | 'all') => void;
  statusFilter: PropertyStatus | 'all';
  setStatusFilter: (status: PropertyStatus | 'all') => void;
  onClearFilters: () => void;
}

export function PropertyFilters({
  searchQuery,
  setSearchQuery,
  typeFilter,
  setTypeFilter,
  statusFilter,
  setStatusFilter,
  onClearFilters,
}: PropertyFiltersProps) {
  const hasActiveFilters = searchQuery || typeFilter !== 'all' || statusFilter !== 'all';

  return (
    <div className="bg-card rounded-2xl p-6 shadow-card mb-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search properties by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 text-base"
          />
        </div>

        {/* Type Filter */}
        <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as PropertyType | 'all')}>
          <SelectTrigger className="w-full lg:w-48 h-12">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="land">Land</SelectItem>
            <SelectItem value="house">Houses</SelectItem>
            <SelectItem value="apartment">Apartments</SelectItem>
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as PropertyStatus | 'all')}>
          <SelectTrigger className="w-full lg:w-48 h-12">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="reserved">Reserved</SelectItem>
            <SelectItem value="sold">Sold</SelectItem>
          </SelectContent>
        </Select>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={onClearFilters}
            className="h-12 text-muted-foreground hover:text-destructive"
          >
            <X className="w-4 h-4 mr-2" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
