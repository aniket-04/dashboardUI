import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MetricCard } from '@components/MetricCard';
import { ChartCard } from '@components/ChartCard';
import { PieChartPage } from '@components/PieChart';
import { ProductReach } from '@components/ProductReach';

// Metrics data
const metricsData = [
  {
    title: 'Total Revenue',
    value: 145500,
    trend: 'up' as const,
    trendValue: '12.5%',
    icon: 'dollar_sign',
    color: 'primary' as const
  },
  {
    title: 'Average Order',
    value: 12430,
    trend: 'up' as const,
    trendValue: '8.2%',
    // icon: 'people',
    icon: 'dollar_sign',
    color: 'secondary' as const
  },
  {
    title: 'Total Customers',
    value: 3.4,
    trend: 'down' as const,
    trendValue: '2.1%',
    icon: 'analytics',
    color: 'primary' as const,
    decimals: 1
  },
  {
    title: 'Product Sold',
    value: 2156,
    trend: 'up' as const,
    trendValue: '15.3%',
    icon: 'shopping_cart',
    color: 'secondary' as const
  }
];

export default function Dashboard() {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  
  useEffect(() => {
    // Set initial states for animations
    gsap.set('.metric-card', { opacity: 0, y: 30 });
    gsap.set('.chart-card', { opacity: 0, scale: 0.9 });
    gsap.set('.pie-chart-card', { opacity: 0, scale: 0.9 });
    gsap.set('.product-reach-card', { opacity: 0, y: 30 });
    
    const tl = gsap.timeline();
    
    tl.to('.metric-card', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out'
    })
    .to('.pie-chart-card', {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: 'power2.out'

    }, '-=0.2')
    .to('.chart-card', {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: 'power2.out'
    }, '-=0.2')
    .to('.product-reach-card', {
      opacity: 1,
      y: 0,
      duration: 1.5,
      ease: 'power2.out'
    }, '-=0.3');
    
    timelineRef.current = tl;
    
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);
  
  return (
    <div className="min-h-screen bg-dashboard-bg p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="dashboard-title">
            Sales Overview
          </h1>
          <p className="text-muted-foreground" data-testid="dashboard-subtitle">
            Monitor your business performance and key metrics
          </p>
        </div>
        
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {metricsData.map((metric, index) => (
                <MetricCard key={index} {...metric} />
              ))}
            </div>
            
            {/* Bar Chart Section */}
            <div>
              <ChartCard />
            </div>
            
          </div>
          
          <div className="lg:col-span-4 space-y-6">
            {/* Pie Chart */}
            <div>
              <PieChartPage />
            </div>
            
            {/* Product Reach Heatmap */}
            <div>
              <ProductReach />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
