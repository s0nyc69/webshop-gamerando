export default function ValuePicker({ value = 1, max, onChange }) {
  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  const handleDecrement = () => {
    if (value > 1) {
      onChange(value - 1);
    }
  };

  const decrementButtonClassName = 1 < value
    ? "bg-blue-500 text-white hover:bg-orange-500"
    : "bg-gray-300 text-gray-500";

  const incrementButtonClassName = value < max
    ? "bg-blue-500 text-white hover:bg-orange-500"
    : "bg-gray-300 text-gray-500";

  const handleInputChange = (e) => {
    const nextValue = parseInt(e.target.value, 10);

    if (!Number.isNaN(nextValue)) {
      onChange(Math.min(Math.max(nextValue, 1), max));
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={ value <= 1}
        className={`${decrementButtonClassName} px-3 py-1 rounded transition-colors duration-300`}
      >
        -
      </button>
      <input
        type="number"
        value={value}
        onChange={handleInputChange}
        className="px-3 py-1 border rounded"
        min="1"
        max={max}
      />
      <button
        type="button"
        onClick={handleIncrement}
        disabled={ value >= max } 
        className={`${incrementButtonClassName} px-3 py-1 rounded transition-colors duration-300`}
      >
        +
      </button>
    </div>
  );
}