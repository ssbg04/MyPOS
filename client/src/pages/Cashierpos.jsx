import Header from '../components/Header'
import { useProducts } from '../hooks/useProducts';

const Pos = () => {
  const { products, loading, error } = useProducts();


  if (loading) return <p>Fetching products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="flex flex-col h-screen">
      <Header />

      <div className="flex flex-col lg:flex-row flex-1 gap-4 p-4">
        {/* Item List Section */}
        <div className='flex-1 bg-neutral-200 rounded-lg shadow-md shadow-neutral-700 p-4'>
          {/* Search and Categories */}
          <div className='space-y-4 mb-4'>
            <div className='flex flex-col sm:flex-row gap-4'>
              <input
                type="text"
                placeholder='Search an item...'
                className='flex-1 p-2 rounded-md border border-neutral-400 focus:outline-none focus:ring-2'
              />
              <div className='flex items-center gap-2'>
                <label className='font-medium whitespace-nowrap'>Category:</label>
                <select className='p-2 rounded-md border border-neutral-400 focus:outline-none focus:ring-2'>
                  <option>All</option>
                  <option>Beverages</option>
                  <option>Snacks</option>
                  <option>Meals</option>
                  <option>Desserts</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className='h-[88%] bg-white rounded-lg shadow-md shadow-neutral-400 p-4'>
            <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 h-[calc(100vh-280px)] overflow-y-auto'>
              {/* Example Product Items */}
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className='bg-white rounded-lg p-4 shadow-md shadow-neutral-400 cursor-pointer hover:bg-neutral-100 transition-colors'
                >
                  <h3 className='font-semibold mb-2 text-center'> {prod.name}</h3>
                  <p className='text-sm text-neutral-600 mb-1 text-center'>Price: {prod.price}</p>
                  <p className='text-sm text-neutral-600 text-center'>Stock: {prod.stock}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cart Section */}
        <div className='w-full lg:w-[400px] bg-neutral-300 rounded-lg shadow-md shadow-neutral-700 p-4'>
          <h2 className="text-xl font-bold mb-4">Cart</h2>
          {/* Add your cart content here */}
        </div>
      </div>
    </div>
  )
}

export default Pos