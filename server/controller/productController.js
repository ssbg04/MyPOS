import supabase from "../config/supabaseClient.js";

export const getProducts = async (req, res) => {
  try {
    const { search, category } = req.query;

    let query = supabase
      .from('products')
      .select(`
        *,
        categories!inner (
          category_id,
          name
        )
      `);

    // Add search filter if provided
    if (search) {
      query = query.or(`name.ilike.%${search}%,barcode.ilike.%${search}%`);
    }

    // Add category filter if provided - filter by category name
    if (category && category !== 'all') {
      query = query.eq('categories.name', category);
    }

    query = query.order('name');

    const { data: products, error } = await query;

    if (error) throw error;

    // Transform the data to match frontend expectations
    const transformedProducts = products.map(product => ({
      ...product,
      category: product.categories.name,
      category_id: product.categories.category_id
    }));

    res.json(transformedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const getProductByBarcode = async (req, res) => {
  const { barcode } = req.params;

  try {
    const { data: product, error } = await supabase
      .from('products')
      .select(`
        *,
        categories (
          category_id,
          name
        )
      `)
      .eq('barcode', barcode)
      .single();

    if (error) throw error;
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Transform the data
    const transformedProduct = {
      ...product,
      category: product.categories.name,
      category_id: product.categories.category_id
    };

    res.json(transformedProduct);
  } catch (error) {
    console.error('Error fetching product by barcode:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};