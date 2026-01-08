import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { Plus, ArrowLeft, Pizza as PizzaIcon } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

// Form validation schema
const addPizzaSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(50, 'Name must be less than 50 characters'),
  price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .positive('Price must be greater than 0')
    .max(100, 'Price must be less than $100'),
  ingredients: z
    .string()
    .trim()
    .min(1, 'At least one ingredient is required')
    .max(500, 'Ingredients list too long'),
  category: z.enum(['classic', 'specialty', 'vegetarian'], {
    errorMap: () => ({ message: 'Please select a category' }),
  }),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(200, 'Description must be less than 200 characters'),
  isVegetarian: z.boolean(),
});

type AddPizzaFormData = z.infer<typeof addPizzaSchema>;

export default function AddPizzaPage() {
  const navigate = useNavigate();
  const { addPizza, state } = usePizza();

  const form = useForm<AddPizzaFormData>({
    resolver: zodResolver(addPizzaSchema),
    defaultValues: {
      name: '',
      price: 0,
      ingredients: '',
      category: undefined,
      description: '',
      isVegetarian: false,
    },
  });

  const onSubmit = (data: AddPizzaFormData) => {
    // Generate unique ID
    const newId = `pizza-${Date.now()}`;
    
    // Parse ingredients from comma-separated string
    const ingredientsList = data.ingredients
      .split(',')
      .map((ing) => ing.trim().toLowerCase())
      .filter((ing) => ing.length > 0);

    if (ingredientsList.length === 0) {
      form.setError('ingredients', { message: 'At least one valid ingredient is required' });
      return;
    }

    addPizza({
      id: newId,
      name: data.name,
      price: data.price,
      ingredients: ingredientsList,
      category: data.category,
      description: data.description,
      isVegetarian: data.isVegetarian,
      imageUrl: '/pizzas/custom.jpg',
    });

    toast.success('Pizza added successfully! 🍕', {
      description: `${data.name} has been added to the menu.`,
    });

    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-2xl mx-auto">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Menu
          </Link>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl gradient-warm flex items-center justify-center mb-4 shadow-warm">
              <PizzaIcon className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Create Your Pizza
            </h1>
            <p className="text-muted-foreground mt-2">
              Add a new pizza to the menu. It will appear on the dashboard immediately.
            </p>
          </div>

          {/* Form */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-md animate-fade-in">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pizza Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Quattro Stagioni" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Price */}
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price ($) *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="e.g., 14.99"
                          {...field}
                          onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Category */}
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="classic">Classic</SelectItem>
                          <SelectItem value="specialty">Specialty</SelectItem>
                          <SelectItem value="vegetarian">Vegetarian</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Ingredients */}
                <FormField
                  control={form.control}
                  name="ingredients"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ingredients *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., tomato sauce, mozzarella, basil, olives"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Separate ingredients with commas
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe this delicious pizza..."
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Vegetarian toggle */}
                <FormField
                  control={form.control}
                  name="isVegetarian"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-lg border border-border p-4">
                      <div className="space-y-0.5">
                        <FormLabel>Vegetarian</FormLabel>
                        <FormDescription>
                          Is this pizza suitable for vegetarians?
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
                  disabled={form.formState.isSubmitting}
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Add Pizza to Menu
                </Button>
              </form>
            </Form>
          </div>

          {/* Stats */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            Currently {state.pizzas.length} pizzas on the menu
          </div>
        </div>
      </main>
    </div>
  );
}
