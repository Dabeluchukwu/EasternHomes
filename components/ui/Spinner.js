export default function Spinner({ size = "md" }) {
  const sizes = { sm: "w-5 h-5", md: "w-8 h-8", lg: "w-12 h-12" };
  return (
    <div
      className={`${sizes[size]} border-4 border-brand-gold border-t-brand-navy rounded-full animate-spin`}
    />
  );
}