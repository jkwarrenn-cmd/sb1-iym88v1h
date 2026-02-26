interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <img
      src="/8cd341e4-5dd5-4106-9ae9-d847900ce725_(1).png"
      alt="Summis"
      className={`h-32 ${className}`}
    />
  );
}
