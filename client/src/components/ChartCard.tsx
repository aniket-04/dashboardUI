import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/card';
import { AgCharts } from 'ag-charts-react';

// Chart data for demonstration
const chartData = [
  { day: 'Mon', sales: 15000 },
  { day: 'Tue', sales: 18000 },
  { day: 'Wed', sales: 16000 },
  { day: 'Thu', sales: 22000 },
  { day: 'Fri', sales: 25000 },
  { day: 'Sat', sales: 20000 },
  { day: 'Sun', sales: 14000 },
];

export const ChartCard = () => {
  const chartOptions = {
    data: chartData,
    series: [
      {
        type: 'bar',
        xKey: 'day',
        yKey: 'sales',
        fill: '#DEDDFB',
        cornerRadius: 12,
        animation: {
          enabled: true,
          duration: 1000,
          delay: 200,
        },
        highlightStyle: {
          item: {
            fill: '#3934F0', 
          }
        }
      }
    ],
    
    axes: [
      {
        type: 'category',
        position: 'bottom',
      },
      {
        type: 'number',
        position: 'left',
        label: {
          formatter: ({ value }: any) => `$${Math.round(value / 1000)}k`,
        },
      },
    ],
    background: {
      fill: 'transparent',
    },
  };

  return (
    <Card 
      className="chart-card border border-border bg-card shadow-lg"
      data-testid="chart-card"
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-lg font-semibold">Total Sales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <AgCharts options={chartOptions} />
        </div>
      </CardContent>
    </Card>
  );
};

