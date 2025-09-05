import React, { useEffect, useRef, useState } from 'react';
import { PieChart, Pie, Cell } from 'recharts';
import gsap from 'gsap';
import { AnimatedNumber } from './AnimatedNumber';


const orderData = [
  { status: 'Return', count: 580, color: '#ef4444' },
  { status: 'Shipped', count: 1650, color: '#fbbf24' },
  { status: 'Delivered', count: 3200, color: '#3934F0' },
];

const totalOrders = orderData.reduce((sum, item) => sum + item.count, 0);

const fullCircle = 360;
const startAngle = 90;

export const PieChartPage = () => {
  const [currentAngles, setCurrentAngles] = useState(
    orderData.map(() => 0)
  );
  const chartRef = useRef(null);
    const [animatedTotal, setAnimatedTotal] = useState(0);
  const [chartVisible, setChartVisible] = useState(false);



  // Calculate individual slice angles in degrees proportional to counts
  const sliceAngles = orderData.map(item => (item.count / totalOrders) * fullCircle);

  useEffect(() => {
    const animateSlice = (index) => {
      return new Promise((resolve) => {
        gsap.to(currentAngles, {
          [index]: sliceAngles[index],
          duration: 0.8,
          ease: 'power2.out',
          onUpdate: () => {
            setCurrentAngles([...currentAngles]);
          },
          onComplete: resolve,
        });
      });
    };

    // Async loop to animate slices sequentially
    const runAnimation = async () => {
      for (let i = 0; i < sliceAngles.length; i++) {
        await animateSlice(i);
      }
    };

    setChartVisible(true)
    runAnimation();
  }, []);

  
  useEffect(() => {
    const animateTotal = () => {
      let start = 0;
      const end = totalOrders;
      const duration = 4;
      const startTime = Date.now();
      
      const updateTotal = () => {
        const currentTime = Date.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);        
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = start + (end - start) * easeOut;
        
        setAnimatedTotal(Math.round(currentValue));
        
        if (progress < 1) {
          requestAnimationFrame(updateTotal);
        }
      };
      
      requestAnimationFrame(updateTotal);
    };

    const timer = setTimeout(() => {
      animateTotal();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Each slice's value is its current angle in degrees, so Pie covers that angle portion relative to total 360
  const animatedData = orderData.map((slice, idx) => ({
    ...slice,
    angleValue: currentAngles[idx]
  }));

  // The total value used by Pie is sum of currentAngles (will grow to 360)
  const totalAngleValue = currentAngles.reduce((a, b) => a + b, 0);

  return (
    <div
      style={{
        width: 380,
        margin: '0 auto',
        padding: 32,
        border: '1px solid #e5e5ea',
        borderRadius: '16px',
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,.09)',
        position: 'relative',
      }}
      className="pie-chart-card"
      ref={chartRef}
    >
      <div style={{ marginBottom: 16, fontWeight: '600', fontSize: 20 }}>
        Order Information
      </div>

{
  chartVisible && 
      <PieChart width={300} height={256}>
        <Pie
          data={[{ name: 'bg', value: fullCircle }]}
          dataKey="value"
          startAngle={startAngle}
          endAngle={startAngle - fullCircle}
          cx="50%"
          cy="50%"
          innerRadius={75}
          outerRadius={100}
          fill="#fff"
          stroke="none"
          isAnimationActive={false}
        />

        <Pie
          data={animatedData}
          dataKey="angleValue"
          startAngle={startAngle}
          endAngle={startAngle + totalAngleValue}
          cx="50%"
          cy="50%"
          innerRadius={80}
          outerRadius={100}
          stroke="#fff"
          strokeWidth={4}
          isAnimationActive={false}
        >
          {animatedData.map((entry) => (
            <Cell key={entry.status} fill={entry.color} />
          ))}
        </Pie>

      </PieChart>

        }
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
             <div className="text-3xl mt-3 font-bold text-foreground" data-testid="total-orders-animated">
              <AnimatedNumber value={animatedTotal} />
            </div>
            <div className="text-sm text-muted-foreground font-medium">Total Order</div>
            <div className="text-xs text-muted-foreground">on this weeks</div>
          </div>

                 <div className="flex justify-center space-x-6 text-sm">
          {orderData.map((item, index) => (
            <div 
              key={item.status} 
              className="flex items-center space-x-2"
              style={{
                opacity: chartVisible ? 1 : 0,
                transform: chartVisible ? 'translateY(0)' : 'translateY(10px)',
                transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`
              }}
            >
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
                data-testid={`legend-${item.status.toLowerCase()}`}
              />
              <span className="text-muted-foreground font-medium" data-testid={`legend-text-${item.status.toLowerCase()}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
    </div>
  );
};
