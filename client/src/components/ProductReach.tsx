import { Card, CardContent, CardHeader, CardTitle } from '@components/ui/card';
import { useEffect } from 'react';
import { gsap } from 'gsap';

// Product reach data showing platform engagement across weekdays
const platforms = ['Tokopedia', 'Shopee', 'Lazada', 'Blibli', 'TikTok'];
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Activity levels: 0-5k, 5k-10k, 10k-50k, 50k+
const activityData = {
  Tokopedia: [2, 3, 2, 4, 4, 3, 2],
  Shopee: [3, 3, 4, 4, 3, 2, 1],
  Lazada: [1, 2, 3, 2, 4, 3, 2],
  Blibli: [2, 1, 2, 3, 2, 3, 1],
  TikTok: [3, 2, 4, 3, 4, 2, 1],
};

const getActivityColor = (level: number): string => {
  const colors = [
    '#DEDDFB',  
    '#B4B2F9', 
    '#8B88F6', 
    '#2563EB',
  ];
  return colors[level] || colors[0];
};

const levels = ['0-5k', '5k-10k', '10k-50k', '>50k'];

const getActivityLevel = (level: number): string => {
  return levels[level] || levels[0];
};

export const ProductReach = () => {
  useEffect(() => {
    setTimeout(() => {
      weekdays.forEach((day, dayIndex) => {
        const daySquares = document.querySelectorAll(`[data-day="${day}"]`);
        daySquares.forEach((square) => {
          gsap.fromTo(
            square, 
            { opacity: 0, scale: 0.5 },
            { 
              opacity: 1, 
              scale: 1, 
              duration: 1, 
              delay: dayIndex * 0.4,
              ease: 'back.out(1.7)' 
            }
          );
        });
      });
    }, 1000);
  }, []);

  return (
    <Card 
      className="product-reach-card h-full border border-border bg-card shadow-lg"
    >
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Product Reach</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Heatmap Grid */}
        <div className="space-y-3">
          {platforms.map((platform) => (
            <div key={platform} className="flex items-center space-x-3">
              <div className="w-20 text-sm text-muted-foreground font-medium">
                {platform}
              </div>
              
              {/* Activity squares for each weekday */}
              <div className="flex space-x-1">
                {weekdays.map((day, dayIndex) => {
                  const activityLevel = activityData[platform as keyof typeof activityData][dayIndex];
                  return (
                    <div
                    key={`${platform}-${day}`}
                    className="w-8 h-8 rounded-sm heatmap-square"
                    data-day={day}
                    style={{ backgroundColor: getActivityColor(activityLevel) }}
                    title={`${platform} - ${day}: ${getActivityLevel(activityLevel)}`}
                  />
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Weekday labels */}
        <div className="flex items-center space-x-3 mt-4">
          <div className="w-20"></div> 
          <div className="flex space-x-1">
            {weekdays.map((day) => (
              <div key={day} className="w-8 text-xs text-center text-muted-foreground font-medium">
                {day}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground mt-6">
          <div className="flex space-x-1">
            {levels.map((level, indx) => (
              <>
              <div
              key={level}
              className="w-3 h-3 border border-gray-200"
              style={{ backgroundColor: getActivityColor(indx) }}
              />
              <span>{level}</span>
              </>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};