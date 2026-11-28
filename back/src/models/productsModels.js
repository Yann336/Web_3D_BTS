const db = require('../config/db');

// result sans [] est une liste qui contient :
// [0] => les lignes trouvés
// [1] => fields : info sur les colonnes

const getAllProducts = async () => {
  const [result] = await db.query('SELECT * FROM products');
  return result;
};

const getProductsById = async (idProduct) => {
  const [result] = await db.query('SELECT * FROM products WHERE id = ?', [
    idProduct,
  ]);
  return result;
};
module.exports = {
  getAllProducts,
  getProductsById,
};
