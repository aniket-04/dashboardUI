import { Card, CardContent } from "@components/ui/card";
import { AnimatedNumber } from "./AnimatedNumber";
import { Badge } from "@components/ui/badge";

interface MetricCardProps {
  title: string;
  value: number;
  trend: "up" | "down";
  trendValue: string;
  icon: string;
  color?: "primary" | "secondary";
  decimals?: number;
}

export const MetricCard = ({
  title,
  value,
  trend,
  trendValue,
  icon,
  color = "primary",
  decimals = 0,
}: MetricCardProps) => {
  const preFixIcon = icon === "dollar_sign" ? "$" : "";

  return (
    <Card
      className="metric-card h-full border border-border bg-card shadow-lg hover:shadow-xl transition-shadow duration-300"
      data-testid={`metric-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <CardContent className="p-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <div
            className={`p-2 rounded-lg ${
              color === "primary"
                ? "bg-primary/10 text-primary"
                : "bg-secondary/10 text-secondary"
            }`}
          >
          </div>
        </div>

        <div className="mb-3">
          <span className="text-3xl font-bold text-foreground">
            {preFixIcon}
          </span>
          <AnimatedNumber value={value} decimals={decimals} />
          <Badge
            variant={trend === "up" ? "default" : "destructive"}
            data-testid="chart-period-badge"
          >
            <span
              className="flex items-center mr-2 font-medium text-white"
              data-testid={`trend-${trend}`}
            >
              {trend === "up" ? "↗" : "↘"} {trendValue}
            </span>
          </Badge>
        </div>

        <div className="flex items-center text-sm">
          <span className="text-muted-foreground">from last week</span>
        </div>
      </CardContent>
    </Card>
  );
};
