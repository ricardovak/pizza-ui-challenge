import { Header } from '@/components/layout/Header';
import { PizzaFilters } from '@/components/pizza/PizzaFilters';
import { PizzaCard } from '@/components/pizza/PizzaCard';
import { OrderSummary } from '@/components/order/OrderSummary';
import { PriceChart } from '@/components/charts/PriceChart';
import { OrderChart } from '@/components/charts/OrderChart';
import { usePizza } from '@/context/PizzaContext';
import { Pizza } from 'lucide-react';

export default function Index() {
  const { getFilteredPizzas } = usePizza();
  const pizzas = getFilteredPizzas();

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="container py-8">
        {/* Hero section */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
            Welcome to <span className="text-primary">Pizza Palace</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handcrafted pizzas made with love and the freshest ingredients. 
            Order 3 or more of the same pizza and get <span className="text-primary font-semibold">10% off</span>!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: Menu */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <PizzaFilters />

            {/* Pizza grid */}
            {pizzas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {pizzas.map((pizza, index) => (
                  <div key={pizza.id} style={{ animationDelay: `${index * 0.05}s` }}>
                    <PizzaCard pizza={pizza} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-card rounded-xl border border-border p-12 text-center">
                <Pizza className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground">
                  No pizzas found
                </h3>
                <p className="text-muted-foreground mt-1">
                  Try adjusting your filters
                </p>
              </div>
            )}

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <PriceChart />
              <OrderChart />
            </div>
          </div>

          {/* Right column: Order summary */}
          <div className="space-y-6">
            <div className="lg:sticky lg:top-24">
              <OrderSummary />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
