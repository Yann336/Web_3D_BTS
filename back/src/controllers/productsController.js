const productsModel = require('../models/productsModels');

const getProducts = async (req, res) => {
  try {
    const result = await productsModel.getAllProducts();
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur survenue', error });
  }
};

const getProductsById = async (req, res) => {
  // récupère l'id dans l'URL
  const { id } = req.params;
  try {
    const result = await productsModel.getProductsById(id);

    if (result.length === 0) {
      // .json() transforme l'erreur en message et l'envoie
      return res.status(404).json({ message: 'Produit introuvable' });
    }
    return res.json(result[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Erreur survenue', error });
  }
};

module.exports = { getProducts, getProductsById };
