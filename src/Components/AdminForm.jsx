export default function AdminForm({
  formName, setFormName,
  formPrice, setFormPrice,
  formCategory, setFormCategory,
  formQuantity, setFormQuantity,
  formImageUrl, setFormImageUrl,
  setFormImageFile,
  editingId, handleSubmit, resetForm
}) {
  return (
    <div className="w-full lg:w-1/3">
      <div className="bg-[#FBFBFB] border border-stone-100 p-8">
        <h2 className="text-[#D4AF37] uppercase tracking-widest text-sm mb-6 pb-2 border-b border-stone-100">
          {editingId ? "Edit Product" : "Add New Product"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-stone-500 mb-1">Product Name</label>
            <input
              required
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-stone-500 mb-1">Category</label>
            <input
              required
              type="text"
              value={formCategory}
              onChange={(e) => setFormCategory(e.target.value)}
              className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-stone-500 mb-1">Image URL or Upload</label>
            <div className="flex flex-col space-y-3">
               <input 
                 type="file" 
                 accept="image/*"
                 onChange={(e) => setFormImageFile(e.target.files[0])}
                 className="w-full text-xs text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-xs file:uppercase file:tracking-widest file:bg-stone-50 file:text-[#D4AF37] hover:file:bg-stone-100 transition-colors"
               />
               <input
                 type="text"
                 value={formImageUrl}
                 onChange={(e) => setFormImageUrl(e.target.value)}
                 className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37]"
                 placeholder="Or paste an image URL instead..."
               />
            </div>
          </div>
          <div className="flex space-x-4">
            <div className="flex-1">
              <label className="block text-[10px] uppercase tracking-widest text-stone-500 mb-1">Price ($)</label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
                className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex-1">
              <label className="block text-[10px] uppercase tracking-widest text-stone-500 mb-1">Initial Qty</label>
              <input
                required
                type="number"
                min="0"
                value={formQuantity}
                onChange={(e) => setFormQuantity(e.target.value)}
                className="w-full border border-stone-200 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
          <div className="pt-4 flex space-x-3">
            <button type="submit" className="flex-1 bg-[#D4AF37] text-white hover:bg-[#c29c29] transition-colors uppercase tracking-widest text-xs py-3">
              {editingId ? "Update Product" : "Save Product"}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="px-4 border border-stone-200 text-stone-500 hover:bg-stone-100 uppercase tracking-widest text-xs">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
