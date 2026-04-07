import { getStockStyle } from "../utils/helpers";

export default function ProductCard({ product }) {
  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#FBFBFB] border border-stone-100 flex flex-col items-center justify-center mb-5 transition-all duration-300 group-hover:border-[#D4AF37]/40 group-hover:shadow-sm">
        {product.image_url ? (
          <img 
            src={product.image_url} 
            alt={product.name} 
            className="object-contain w-[80%] h-[80%] transition-transform duration-700 group-hover:scale-105 mix-blend-multiply" 
          />
        ) : (
          <>
            <div className="text-[10px] text-stone-300 uppercase tracking-widest rotate-[-45deg] mb-4">No Image</div>
            <h3 className="text-xl uppercase tracking-widest font-light text-[#D4AF37]/50 text-center px-4">
              {product.name}
            </h3>
          </>
        )}

        {product.quantity === 0 && (
           <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
             <span className="bg-red-50 px-4 py-1 mt-6 text-red-500 text-[10px] tracking-widest uppercase border border-red-100 rounded-sm shadow-sm">Out of Stock</span>
           </div>
        )}
      </div>
      
      <div className="flex flex-col space-y-1">
        <h3 className="text-[13px] uppercase tracking-wide font-medium text-stone-800 truncate">
          {product.name}
        </h3>
        <p className="text-[10px] uppercase tracking-widest text-stone-400">{product.category}</p>
        <div className="flex justify-between items-center mt-2 border-t border-stone-100 pt-2">
          <span className="text-[13px] tracking-wider text-[#D4AF37]">
            ${Number(product.price).toFixed(2)}
          </span>
          <span className={`text-[11px] font-semibold tracking-wider ${getStockStyle(product.quantity)}`}>
            {product.quantity} LEFT
          </span>
        </div>
      </div>
    </div>
  );
}
