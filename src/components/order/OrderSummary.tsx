import { Trash2, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export function OrderSummary() {
  const { state, updateQuantity, removeFromOrder, clearOrder, confirmOrder, getOrderTotals } = usePizza();
  const { orderItems } = state;
  const { subtotal, totalDiscount, finalTotal } = getOrderTotals();

  const handleConfirmOrder = () => {
    const success = confirmOrder();
    if (success) {
      toast.success('Order confirmed! 🎉', {
        description: 'Your delicious pizzas are on the way!',
      });
    } else {
      toast.error('Your cart is empty', {
        description: 'Add some pizzas to your order first.',
      });
    }
  };

  if (orderItems.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-6 text-center space-y-4 animate-fade-in">
        <div className="w-16 h-16 mx-auto rounded-full bg-secondary flex items-center justify-center">
          <ShoppingBag className="h-8 w-8 text-muted-foreground" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">Your cart is empty</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Add some delicious pizzas to get started!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden animate-slide-in">
      <div className="p-4 border-b border-border bg-secondary/30">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Your Order
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearOrder}
            className="text-muted-foreground hover:text-destructive"
          >
            Clear all
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
        {orderItems.map((item) => (
          <div key={item.pizza.id} className="order-item animate-scale-in">
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate">{item.pizza.name}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-muted-foreground">
                  ${item.pizza.price.toFixed(2)} × {item.quantity}
                </span>
                {item.discount > 0 && (
                  <span className="badge-discount flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    -${item.discount.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(item.pizza.id, item.quantity - 1)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => updateQuantity(item.pizza.id, item.quantity + 1)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
              
              <div className="text-right min-w-[70px]">
                {item.discount > 0 ? (
                  <>
                    <div className="text-sm font-semibold text-foreground">
                      ${item.discountedTotal.toFixed(2)}
                    </div>
                    <div className="text-xs text-muted-foreground line-through">
                      ${item.lineTotal.toFixed(2)}
                    </div>
                  </>
                ) : (
                  <div className="text-sm font-semibold text-foreground">
                    ${item.lineTotal.toFixed(2)}
                  </div>
                )}
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={() => removeFromOrder(item.pizza.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border bg-secondary/30 space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        
        {totalDiscount > 0 && (
          <div className="flex justify-between text-sm text-success">
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Discount (3+ items)
            </span>
            <span>-${totalDiscount.toFixed(2)}</span>
          </div>
        )}
        
        <Separator className="my-2" />
        
        <div className="flex justify-between font-bold text-lg text-foreground">
          <span>Total</span>
          <span className="text-primary">${finalTotal.toFixed(2)}</span>
        </div>

        <Button
          onClick={handleConfirmOrder}
          className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
        >
          Confirm Order
        </Button>

        <p className="text-xs text-center text-muted-foreground mt-2">
          Order 3+ of the same pizza for 10% off that item!
        </p>
      </div>
    </div>
  );
}
