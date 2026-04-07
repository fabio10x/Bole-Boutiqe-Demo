import { getStockStyle } from "../utils/helpers";

export default function AdminList({ products, onStockChange, handleEdit, onDelete }) {
  return (
    <div className="w-full lg:w-2/3">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#D4AF37]/30 text-[10px] uppercase tracking-widest text-stone-400">
              <th className="font-normal py-4 px-2">Name & Category</th>
              <th className="font-normal py-4 px-2">Price</th>
              <th className="font-normal py-4 px-2 text-center">Quantity (Stock)</th>
              <th className="font-normal py-4 px-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-stone-100 hover:bg-stone-50 transition-colors">
                <td className="py-4 px-2">
                  <div className="font-medium text-stone-800 text-xs uppercase tracking-wider">{product.name}</div>
                  <div className="text-[10px] text-stone-400 uppercase tracking-widest">{product.category}</div>
                </td>
                <td className="py-4 px-2 text-[13px] text-[#D4AF37]">
                  ${Number(product.price).toFixed(2)}
                </td>
                <td className="py-4 px-2">
                  <div className="flex items-center justify-center space-x-3">
                    <button 
                      onClick={() => onStockChange(product.id, product.quantity, -1)}
                      disabled={product.quantity <= 0}
                      className="w-6 h-6 flex items-center justify-center rounded-sm bg-stone-100 text-stone-600 hover:bg-stone-200 disabled:opacity-30 transition-colors"
                    >
                      -
                    </button>
                    <span className={`w-8 text-center text-xs font-semibold ${getStockStyle(product.quantity)}`}>
                      {product.quantity}
                    </span>
                    <button 
                      onClick={() => onStockChange(product.id, product.quantity, 1)}
                      className="w-6 h-6 flex items-center justify-center rounded-sm bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="py-4 px-2 text-right space-x-3">
                   <button 
                     onClick={() => handleEdit(product)}
                     className="text-[10px] uppercase tracking-widest text-[#D4AF37] hover:text-[#b8952c] transition-colors"
                   >
                     Edit
                   </button>
                   <button 
                     onClick={() => onDelete(product.id)}
                     className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors"
                   >
                     Delete
                   </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-12 text-xs uppercase tracking-widest text-stone-400">
                  No products available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
