import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { usePizza } from '@/context/PizzaContext';

export function OrderChart() {
  const { state } = usePizza();
  const { orderItems } = state;

  if (orderItems.length === 0) {
    return (
      <div className="bg-card rounded-xl border border-border p-4 animate-fade-in">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">
          Order Distribution
        </h3>
        <div className="h-64 flex items-center justify-center text-muted-foreground text-sm">
          Add items to see distribution
        </div>
      </div>
    );
  }

  const data = orderItems.map((item) => ({
    name: item.pizza.name,
    value: item.quantity,
    total: item.discountedTotal,
  }));

  const colors = [
    'hsl(8, 75%, 50%)',
    'hsl(38, 90%, 55%)',
    'hsl(142, 70%, 40%)',
    'hsl(25, 85%, 50%)',
    'hsl(15, 80%, 55%)',
    'hsl(200, 70%, 50%)',
    'hsl(280, 60%, 55%)',
    'hsl(340, 70%, 50%)',
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-4 animate-fade-in">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        Order Distribution
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
              labelLine={false}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, name: string, props: { payload: { total: number } }) => [
                `${value} pizza${value > 1 ? 's' : ''} ($${props.payload.total.toFixed(2)})`,
                props.payload.total,
              ]}
              contentStyle={{
                backgroundColor: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(30, 20%, 88%)',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
