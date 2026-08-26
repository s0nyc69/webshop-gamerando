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

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleDecrement}
        className="{ inStock ? 'bg-gray-300 text-gray-800 hover:bg-gray-400' : 'bg-gray-300 text-gray-500' } px-3 py-1 rounded transition-colors duration-300"
      >
        -
      </button>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="px-3 py-1 border rounded"
        min="1"
      />
      <button
        onClick={handleIncrement}
        className="{ inStock ? 'bg-gray-300 text-gray-800 hover:bg-gray-400' : 'bg-gray-300 text-gray-500' } px-3 py-1 rounded transition-colors duration-300"
      >
        +
      </button>
    </div>
  );
}