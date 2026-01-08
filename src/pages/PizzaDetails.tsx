import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Leaf, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { usePizza } from '@/context/PizzaContext';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function PizzaDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPizzaById, addToOrder } = usePizza();
  const [quantity, setQuantity] = useState(1);

  const pizza = id ? getPizzaById(id) : undefined;

  if (!pizza) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-16 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">
            Pizza Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The pizza you're looking for doesn't exist.
          </p>
          <Link to="/">
            <Button>Back to Menu</Button>
          </Link>
        </main>
      </div>
    );
  }

  const handleAddToOrder = () => {
    addToOrder(pizza, quantity);
    toast.success(`Added ${quantity}x ${pizza.name} to your order!`, {
      description: quantity >= 3 ? '🎉 10% discount applied!' : undefined,
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-4xl mx-auto">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Menu
          </Link>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden animate-fade-in">
              <div className="aspect-square gradient-warm flex items-center justify-center">
                <span className="text-9xl">🍕</span>
              </div>
              {pizza.isVegetarian && (
                <div className="absolute top-4 left-4 badge-vegetarian flex items-center gap-1 text-sm px-3 py-1">
                  <Leaf className="h-4 w-4" />
                  Vegetarian
                </div>
              )}
              <div className="absolute top-4 right-4 badge-discount text-sm px-3 py-1">
                3+ = 10% off
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6 animate-slide-in">
              <div>
                <Badge variant="secondary" className="mb-2 capitalize">
                  {pizza.category}
                </Badge>
                <h1 className="font-display text-4xl font-bold text-foreground">
                  {pizza.name}
                </h1>
                <p className="text-3xl font-bold text-primary mt-2">
                  ${pizza.price.toFixed(2)}
                </p>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {pizza.description}
              </p>

              {/* Ingredients */}
              <div>
                <h3 className="font-semibold text-foreground mb-3">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {pizza.ingredients.map((ingredient) => (
                    <Badge
                      key={ingredient}
                      variant="outline"
                      className="capitalize text-sm py-1 px-3"
                    >
                      {ingredient}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Add to order */}
              <div className="pt-4 border-t border-border space-y-4">
                <div className="flex items-center gap-4">
                  <span className="font-medium text-foreground">Quantity:</span>
                  <div className="flex items-center border border-border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center text-lg font-semibold">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {quantity >= 3 && (
                    <Badge className="bg-success/10 text-success border-success/20">
                      10% discount!
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between bg-secondary/50 rounded-lg p-4">
                  <span className="text-muted-foreground">Total:</span>
                  <div className="text-right">
                    {quantity >= 3 ? (
                      <>
                        <span className="text-2xl font-bold text-primary">
                          ${(pizza.price * quantity * 0.9).toFixed(2)}
                        </span>
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          ${(pizza.price * quantity).toFixed(2)}
                        </span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-primary">
                        ${(pizza.price * quantity).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                <Button
                  onClick={handleAddToOrder}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Order
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
