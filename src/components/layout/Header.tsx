import { Link, useLocation } from 'react-router-dom';
import { Pizza, ShoppingCart, Plus } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Badge } from '@/components/ui/badge';

export function Header() {
  const location = useLocation();
  const { state } = usePizza();
  
  const totalItems = state.orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { path: '/', label: 'Menu', icon: Pizza },
    { path: '/add-pizza', label: 'Add Pizza', icon: Plus },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-warm shadow-warm transition-transform group-hover:scale-105">
            <Pizza className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            Pizza<span className="text-primary">Palace</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === path
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
            <ShoppingCart className="h-5 w-5 text-primary" />
            <span className="font-medium text-foreground">Cart</span>
            {totalItems > 0 && (
              <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center bg-primary text-primary-foreground text-xs font-bold animate-scale-in">
                {totalItems}
              </Badge>
            )}
          </div>
        </div>

        {/* Mobile nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-background px-6 py-3 flex justify-around">
          {navLinks.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 text-xs font-medium transition-colors ${
                location.pathname === path
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
