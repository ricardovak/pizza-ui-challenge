import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { usePizza } from '@/context/PizzaContext';

export function PriceChart() {
  const { getFilteredPizzas } = usePizza();
  const pizzas = getFilteredPizzas();

  const data = pizzas.map((pizza) => ({
    name: pizza.name,
    price: pizza.price,
  }));

  const colors = [
    'hsl(8, 75%, 50%)',
    'hsl(15, 80%, 55%)',
    'hsl(25, 85%, 50%)',
    'hsl(38, 90%, 55%)',
    'hsl(142, 70%, 40%)',
    'hsl(8, 75%, 60%)',
    'hsl(20, 80%, 55%)',
    'hsl(35, 85%, 50%)',
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-4 animate-fade-in">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Pizza Prices
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 80 }}>
            <XAxis
              type="number"
              tickFormatter={(value) => `$${value}`}
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(20, 10%, 45%)', fontSize: 12 }}
            />
            <YAxis
              type="category"
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(20, 20%, 15%)', fontSize: 12 }}
              width={75}
            />
            <Tooltip
              formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
              contentStyle={{
                backgroundColor: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(30, 20%, 88%)',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
              }}
            />
            <Bar dataKey="price" radius={[0, 4, 4, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
