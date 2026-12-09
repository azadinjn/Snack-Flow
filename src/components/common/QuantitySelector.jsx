
function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
}) {
  const decrease = () => {
    onChange(Math.max(min, quantity - 1));
  };

  const increase = () => {
    onChange(Math.min(max, quantity + 1));
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={decrease}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E7E2] text-lg transition hover:bg-[#F4F3F0] disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>

      <span
        className="min-w-6 text-center font-semibold"
        aria-live="polite"
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={increase}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D2562D] text-lg text-white transition hover:bg-[#A84524] disabled:cursor-not-allowed disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
