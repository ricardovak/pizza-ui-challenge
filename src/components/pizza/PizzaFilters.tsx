import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { SortOption } from '@/types/pizza';

export function PizzaFilters() {
  const { state, setFilters, setSortOption } = usePizza();
  const { filters, sortOption } = state;

  return (
    <div className="bg-card rounded-xl border border-border p-4 space-y-4 animate-fade-in">
      <div className="flex items-center gap-2 text-foreground font-medium">
        <Filter className="h-4 w-4 text-primary" />
        Filters & Sort
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search pizzas..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="pl-9"
          />
        </div>

        {/* Category filter */}
        <Select
          value={filters.category || 'all'}
          onValueChange={(value) => setFilters({ category: value === 'all' ? '' : value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            <SelectItem value="classic">Classic</SelectItem>
            <SelectItem value="specialty">Specialty</SelectItem>
            <SelectItem value="vegetarian">Vegetarian</SelectItem>
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select
          value={sortOption}
          onValueChange={(value) => setSortOption(value as SortOption)}
        >
          <SelectTrigger className="gap-2">
            <ArrowUpDown className="h-4 w-4" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Name (A-Z)</SelectItem>
            <SelectItem value="name-desc">Name (Z-A)</SelectItem>
            <SelectItem value="price-asc">Price (Low to High)</SelectItem>
            <SelectItem value="price-desc">Price (High to Low)</SelectItem>
          </SelectContent>
        </Select>

        {/* Vegetarian toggle */}
        <div className="flex items-center gap-3 bg-secondary/50 rounded-lg px-3 py-2">
          <Switch
            id="vegetarian"
            checked={filters.isVegetarian === true}
            onCheckedChange={(checked) =>
              setFilters({ isVegetarian: checked ? true : null })
            }
          />
          <Label htmlFor="vegetarian" className="text-sm cursor-pointer">
            Vegetarian only
          </Label>
        </div>
      </div>

      {/* Ingredient filter */}
      <div className="relative max-w-xs">
        <Input
          placeholder="Filter by ingredient..."
          value={filters.ingredient}
          onChange={(e) => setFilters({ ingredient: e.target.value })}
          className="text-sm"
        />
      </div>

      {/* Max price slider alternative - simple input */}
      <div className="flex items-center gap-3 max-w-xs">
        <Label className="text-sm text-muted-foreground whitespace-nowrap">Max price:</Label>
        <Input
          type="number"
          placeholder="Any"
          min={0}
          value={filters.maxPrice ?? ''}
          onChange={(e) =>
            setFilters({ maxPrice: e.target.value ? parseFloat(e.target.value) : null })
          }
          className="w-24"
        />
      </div>
    </div>
  );
}
