import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Home,
  CreditCard,
  MapPin,
  Clock,
  Building,
  LogOut,
  User,
  Settings,
  ChevronRight,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { icon: Home, label: 'Overview', id: 'overview' },
  { icon: Building, label: 'My Properties', id: 'properties' },
  { icon: CreditCard, label: 'Payments', id: 'payments' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const mockUserData = {
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
  properties: [
    {
      id: '1',
      title: 'Luxury Villa in Kigali Heights',
      status: 'fully_paid',
      paymentDate: '2024-01-15',
      amount: 450000,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400',
      hasLocation: true,
    },
    {
      id: '2',
      title: 'Modern Apartment in Kimihurura',
      status: 'payment_pending',
      paidAmount: 90000,
      totalAmount: 180000,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
      hasLocation: false,
    },
  ],
  transactions: [
    { id: '1', property: 'Luxury Villa in Kigali Heights', amount: 450000, date: '2024-01-15', method: 'visa', status: 'completed' },
    { id: '2', property: 'Modern Apartment in Kimihurura', amount: 90000, date: '2024-01-20', method: 'mtn', status: 'completed' },
  ],
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Layout>
      <div className="bg-muted min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 shadow-card sticky top-28">
                {/* User Info */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
                  <img
                    src={mockUserData.avatar}
                    alt={mockUserData.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-card-foreground">{mockUserData.name}</p>
                    <p className="text-sm text-muted-foreground">{mockUserData.email}</p>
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
            <div className="lg:col-span-3 space-y-8">
              {activeTab === 'overview' && (
                <>
                  {/* Stats */}
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div className="bg-card rounded-2xl p-6 shadow-card">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                          <Building className="w-6 h-6 text-gold" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-card-foreground">
                            {mockUserData.properties.length}
                          </p>
                          <p className="text-sm text-muted-foreground">Properties</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-card rounded-2xl p-6 shadow-card">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-success" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-card-foreground">
                            {mockUserData.properties.filter(p => p.status === 'fully_paid').length}
                          </p>
                          <p className="text-sm text-muted-foreground">Completed</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-card rounded-2xl p-6 shadow-card">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                          <Clock className="w-6 h-6 text-warning" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-card-foreground">
                            {mockUserData.properties.filter(p => p.status === 'payment_pending').length}
                          </p>
                          <p className="text-sm text-muted-foreground">Pending</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Properties */}
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-display text-xl font-semibold text-card-foreground">
                        My Properties
                      </h2>
                      <Button variant="ghost" onClick={() => setActiveTab('properties')}>
                        View All <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {mockUserData.properties.map((property) => (
                        <div
                          key={property.id}
                          className="flex items-center gap-4 p-4 bg-muted rounded-xl"
                        >
                          <img
                            src={property.image}
                            alt={property.title}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-card-foreground mb-1">
                              {property.title}
                            </h3>
                            <div className="flex items-center gap-2">
                              {property.status === 'fully_paid' ? (
                                <Badge className="bg-success text-success-foreground">
                                  Fully Paid
                                </Badge>
                              ) : (
                                <Badge className="bg-warning text-warning-foreground">
                                  Payment Pending
                                </Badge>
                              )}
                              {property.hasLocation && (
                                <Badge variant="outline" className="text-gold border-gold">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  Location Unlocked
                                </Badge>
                              )}
                            </div>
                          </div>
                          <Link to={`/properties/${property.id}`}>
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Transactions */}
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-display text-xl font-semibold text-card-foreground">
                        Recent Transactions
                      </h2>
                      <Button variant="ghost" onClick={() => setActiveTab('payments')}>
                        View All <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Property</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Amount</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Date</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Method</th>
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockUserData.transactions.map((tx) => (
                            <tr key={tx.id} className="border-b border-border last:border-0">
                              <td className="py-4 text-card-foreground">{tx.property}</td>
                              <td className="py-4 font-semibold text-card-foreground">{formatPrice(tx.amount)}</td>
                              <td className="py-4 text-muted-foreground">{tx.date}</td>
                              <td className="py-4">
                                <Badge variant="secondary" className="uppercase">
                                  {tx.method}
                                </Badge>
                              </td>
                              <td className="py-4">
                                <Badge className="bg-success text-success-foreground">
                                  {tx.status}
                                </Badge>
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
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h2 className="font-display text-xl font-semibold text-card-foreground mb-6">
                    My Properties
                  </h2>
                  <div className="space-y-4">
                    {mockUserData.properties.map((property) => (
                      <div
                        key={property.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-muted rounded-xl"
                      >
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full sm:w-32 h-32 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-card-foreground mb-2">
                            {property.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            {property.status === 'fully_paid' ? (
                              <Badge className="bg-success text-success-foreground">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Fully Paid
                              </Badge>
                            ) : (
                              <Badge className="bg-warning text-warning-foreground">
                                <AlertCircle className="w-3 h-3 mr-1" />
                                Payment Pending
                              </Badge>
                            )}
                            {property.hasLocation ? (
                              <Badge variant="outline" className="text-gold border-gold">
                                <MapPin className="w-3 h-3 mr-1" />
                                Location Unlocked
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-muted-foreground">
                                <MapPin className="w-3 h-3 mr-1" />
                                Location Locked
                              </Badge>
                            )}
                          </div>
                          {property.status === 'payment_pending' && 'paidAmount' in property && (
                            <div className="mb-3">
                              <div className="flex justify-between text-sm mb-1">
                                <span className="text-muted-foreground">Payment Progress</span>
                                <span className="text-card-foreground font-medium">
                                  {formatPrice(property.paidAmount)} / {formatPrice(property.totalAmount)}
                                </span>
                              </div>
                              <div className="h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gold rounded-full"
                                  style={{ width: `${(property.paidAmount / property.totalAmount) * 100}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2 w-full sm:w-auto">
                          <Link to={`/properties/${property.id}`} className="flex-1 sm:flex-auto">
                            <Button variant="outline" className="w-full">View</Button>
                          </Link>
                          {property.status === 'payment_pending' && (
                            <Button variant="gold" className="flex-1 sm:flex-auto">
                              <CreditCard className="w-4 h-4 mr-2" />
                              Pay
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'payments' && (
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h2 className="font-display text-xl font-semibold text-card-foreground mb-6">
                    Payment History
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 text-sm font-medium text-muted-foreground">Property</th>
                          <th className="text-left py-3 text-sm font-medium text-muted-foreground">Amount</th>
                          <th className="text-left py-3 text-sm font-medium text-muted-foreground">Date</th>
                          <th className="text-left py-3 text-sm font-medium text-muted-foreground">Method</th>
                          <th className="text-left py-3 text-sm font-medium text-muted-foreground">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockUserData.transactions.map((tx) => (
                          <tr key={tx.id} className="border-b border-border last:border-0">
                            <td className="py-4 text-card-foreground">{tx.property}</td>
                            <td className="py-4 font-semibold text-card-foreground">{formatPrice(tx.amount)}</td>
                            <td className="py-4 text-muted-foreground">{tx.date}</td>
                            <td className="py-4">
                              <Badge variant="secondary" className="uppercase">
                                {tx.method}
                              </Badge>
                            </td>
                            <td className="py-4">
                              <Badge className="bg-success text-success-foreground">
                                {tx.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <h2 className="font-display text-xl font-semibold text-card-foreground mb-6">
                    Account Settings
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                      <img
                        src={mockUserData.avatar}
                        alt={mockUserData.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      <div>
                        <Button variant="outline" size="sm">Change Photo</Button>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-card-foreground">Full Name</label>
                        <p className="mt-1 text-muted-foreground">{mockUserData.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-card-foreground">Email</label>
                        <p className="mt-1 text-muted-foreground">{mockUserData.email}</p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border">
                      <Button variant="outline">Edit Profile</Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}