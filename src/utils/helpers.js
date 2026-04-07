export const getStockStyle = (quantity) => {
  if (quantity <= 0) return "text-red-500";
  if (quantity <= 5) return "text-gray-400";
  return "text-green-600";
};
