import CountUp from 'react-countup';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  decimals?: number;
}

export const AnimatedNumber = ({ value, duration = 2000, decimals = 0 }: AnimatedNumberProps) => {
  return (
    <span className="text-3xl font-bold text-foreground">
      <CountUp
        end={value}
        duration={duration / 1000}
        decimals={decimals}
        separator=","
        decimal="."
        prefix=""
        suffix={decimals > 0 && value < 10 ? '%' : ''}
      />
    </span>
  );
};
