import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  LayoutDashboard,
  Building,
  Users,
  CreditCard,
  Settings,
  LogOut,
  Plus,
  Search,
  TrendingUp,
  DollarSign,
  MapPin,
  ChevronRight,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockProperties } from '@/data/mockProperties';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: Building, label: 'Properties', id: 'properties' },
  { icon: Users, label: 'Users', id: 'users' },
  { icon: CreditCard, label: 'Payments', id: 'payments' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const statusStyles = {
  available: 'bg-success text-success-foreground',
  reserved: 'bg-warning text-warning-foreground',
  sold: 'bg-destructive text-destructive-foreground',
};

const progressStyles = {
  listed: 'bg-muted text-muted-foreground',
  reserved: 'bg-warning/20 text-warning',
  payment_pending: 'bg-gold/20 text-gold',
  fully_paid: 'bg-success/20 text-success',
  sold: 'bg-destructive/20 text-destructive',
};

const progressLabels = {
  listed: 'Listed',
  reserved: 'Reserved',
  payment_pending: 'Payment Pending',
  fully_paid: 'Fully Paid',
  sold: 'Sold Out',
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-UG', {
      style: 'currency',
      currency: 'UGX',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const stats = [
    { label: 'Total Properties', value: mockProperties.length, icon: Building, color: 'gold' },
    { label: 'Available', value: mockProperties.filter(p => p.status === 'available').length, icon: MapPin, color: 'success' },
    { label: 'Reserved', value: mockProperties.filter(p => p.status === 'reserved').length, icon: TrendingUp, color: 'warning' },
    { label: 'Total Revenue', value: 'UGX 4.5B', icon: DollarSign, color: 'gold' },
  ];

  const filteredProperties = mockProperties.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.area.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout>
      <div className="bg-muted min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 shadow-card sticky top-28">
                {/* Admin Info */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold font-display font-bold text-lg">MG</span>
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">Admin Panel</p>
                    <p className="text-sm text-muted-foreground">MG Real Estate</p>
                  </div>
                </div>

                {/* Navigation */}
                <nav className="space-y-2">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all",
                        activeTab === item.id
                          ? "bg-gold/10 text-gold"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-border">
                  <Link to="/">
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive">
                      <LogOut className="w-5 h-5 mr-3" />
                      Sign Out
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-4 space-y-8">
              {activeTab === 'dashboard' && (
                <>
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h1 className="font-display text-3xl font-bold text-foreground">
                        Dashboard
                      </h1>
                      <p className="text-muted-foreground">
                        Welcome back! Here's your property overview.
                      </p>
                    </div>
                    <Button variant="gold">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Property
                    </Button>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                      <div key={stat.label} className="bg-card rounded-2xl p-6 shadow-card">
                        <div className="flex items-center justify-between mb-4">
                          <div className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center",
                            stat.color === 'gold' && "bg-gold/10",
                            stat.color === 'success' && "bg-success/10",
                            stat.color === 'warning' && "bg-warning/10"
                          )}>
                            <stat.icon className={cn(
                              "w-6 h-6",
                              stat.color === 'gold' && "text-gold",
                              stat.color === 'success' && "text-success",
                              stat.color === 'warning' && "text-warning"
                            )} />
                          </div>
                        </div>
                        <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Recent Properties */}
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-display text-xl font-semibold text-card-foreground">
                        Recent Properties
                      </h2>
                      <Button variant="ghost" onClick={() => setActiveTab('properties')}>
                        View All <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Property</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Type</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Price</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Status</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Progress</th>
                            <th className="text-right py-3 text-sm font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockProperties.slice(0, 5).map((property) => (
                            <tr key={property.id} className="border-b border-border last:border-0">
                              <td className="py-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={property.images[0]}
                                    alt={property.title}
                                    className="w-12 h-12 rounded-lg object-cover"
                                  />
                                  <div>
                                    <p className="font-medium text-card-foreground">{property.title}</p>
                                    <p className="text-sm text-muted-foreground">
                                      {property.location.area}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 capitalize text-muted-foreground">{property.type}</td>
                              <td className="py-4 font-semibold text-card-foreground">
                                {formatPrice(property.price)}
                              </td>
                              <td className="py-4">
                                <Badge className={statusStyles[property.status]}>
                                  {property.status}
                                </Badge>
                              </td>
                              <td className="py-4">
                                <Badge className={progressStyles[property.serviceProgress]}>
                                  {progressLabels[property.serviceProgress]}
                                </Badge>
                              </td>
                              <td className="py-4 text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                      <MoreVertical className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                      <Eye className="w-4 h-4 mr-2" />
                                      View
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">
                                      <Trash2 className="w-4 h-4 mr-2" />
                                      Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'properties' && (
                <>
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h1 className="font-display text-3xl font-bold text-foreground">
                        Properties
                      </h1>
                      <p className="text-muted-foreground">
                        Manage all your property listings
                      </p>
                    </div>
                    <Button variant="gold">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Property
                    </Button>
                  </div>

                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search properties..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12"
                    />
                  </div>

                  {/* Properties Table */}
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Property</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Type</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Price</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Status</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Progress</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Location</th>
                            <th className="text-right py-3 text-sm font-medium text-muted-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredProperties.map((property) => (
                            <tr key={property.id} className="border-b border-border last:border-0">
                              <td className="py-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={property.images[0]}
                                    alt={property.title}
                                    className="w-16 h-16 rounded-lg object-cover"
                                  />
                                  <div>
                                    <p className="font-medium text-card-foreground">{property.title}</p>
                                    <p className="text-sm text-muted-foreground">
                                      {property.location.area}, {property.location.city}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 capitalize text-muted-foreground">{property.type}</td>
                              <td className="py-4 font-semibold text-card-foreground">
                                {formatPrice(property.price)}
                              </td>
                              <td className="py-4">
                                <Badge className={statusStyles[property.status]}>
                                  {property.status}
                                </Badge>
                              </td>
                              <td className="py-4">
                                <Badge className={progressStyles[property.serviceProgress]}>
                                  {progressLabels[property.serviceProgress]}
                                </Badge>
                              </td>
                              <td className="py-4">
                                {property.location.coordinates ? (
                                  <Badge variant="outline" className="text-success border-success">
                                    <MapPin className="w-3 h-3 mr-1" />
                                    Set
                                  </Badge>
                                ) : (
                                  <Badge variant="outline" className="text-muted-foreground">
                                    Not Set
                                  </Badge>
                                )}
                              </td>
                              <td className="py-4 text-right">
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                      <MoreVertical className="w-4 h-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                      <Eye className="w-4 h-4 mr-2" />
                                      View
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <MapPin className="w-4 h-4 mr-2" />
                                      Set Location
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">
                                      <Trash2 className="w-4 h-4 mr-2" />
                                      Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'users' && (
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h2 className="font-display text-xl font-semibold text-card-foreground mb-6">
                    User Management
                  </h2>
                  <p className="text-muted-foreground">
                    User management features will be available when connected to a backend.
                  </p>
                </div>
              )}

              {activeTab === 'payments' && (
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h2 className="font-display text-xl font-semibold text-card-foreground mb-6">
                    Payment Management
                  </h2>
                  <p className="text-muted-foreground">
                    Payment tracking and verification features will be available when connected to a backend.
                  </p>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h2 className="font-display text-xl font-semibold text-card-foreground mb-6">
                    Admin Settings
                  </h2>
                  <p className="text-muted-foreground">
                    Admin settings and configurations will be available when connected to a backend.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}