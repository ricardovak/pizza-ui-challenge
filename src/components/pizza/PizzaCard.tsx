import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Leaf, ShoppingCart } from 'lucide-react';
import { Pizza } from '@/types/pizza';
import { usePizza } from '@/context/PizzaContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PizzaCardProps {
  pizza: Pizza;
}

export function PizzaCard({ pizza }: PizzaCardProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToOrder } = usePizza();

  const handleAddToOrder = () => {
    addToOrder(pizza, quantity);
    toast.success(`Added ${quantity}x ${pizza.name} to your order!`, {
      description: quantity >= 3 ? '🎉 10% discount applied!' : undefined,
    });
    setQuantity(1);
  };

  return (
    <div className="pizza-card animate-fade-in group">
      {/* Image placeholder with gradient overlay */}
      <Link to={`/pizza/${pizza.id}`} className="block relative h-48 overflow-hidden">
        <div className="absolute inset-0 gradient-warm opacity-80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl">🍕</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/60 to-transparent">
          <h3 className="font-display text-xl font-bold text-primary-foreground">{pizza.name}</h3>
        </div>
        {pizza.isVegetarian && (
          <div className="absolute top-3 left-3 badge-vegetarian flex items-center gap-1">
            <Leaf className="h-3 w-3" />
            Vegetarian
          </div>
        )}
        {/* Discount hint */}
        <div className="absolute top-3 right-3 badge-discount">
          3+ = 10% off
        </div>
      </Link>

      <div className="p-4 space-y-3">
        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${pizza.price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground capitalize bg-secondary px-2 py-1 rounded-full">
            {pizza.category}
          </span>
        </div>

        {/* Ingredients */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {pizza.ingredients.join(', ')}
        </p>

        {/* Quantity selector and add button */}
        <div className="flex items-center gap-2">
          <div className="flex items-center border border-border rounded-lg">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-r-none"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-10 text-center font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-l-none"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <Button
            onClick={handleAddToOrder}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
