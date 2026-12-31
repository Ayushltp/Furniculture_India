export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-ivory px-6 pt-20 text-charcoal">
      <div className="h-px w-36 overflow-hidden bg-charcoal/15">
        <div className="h-full w-1/2 animate-pulse bg-bronze" />
      </div>
      <p className="mt-4 text-[10px] tracking-[0.28em] uppercase text-walnut">
        Furniculture India
      </p>
    </div>
  );
}
