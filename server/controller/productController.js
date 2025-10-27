import supabase from '../config/supabaseClient.js';

// Get all products
export const getProducts = async (req, res) => {
  try {
    const { data, error } = await supabase
        .from('products')
        .select('*');
    if (error) throw error;
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}