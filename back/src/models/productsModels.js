const db = require('../config/db');

// result sans [] est une liste qui contient :
// [0] => les lignes trouvés
// [1] => fields : info sur les colonnes

const getAllProducts = async () => {
  const [result] = await db.query(
    `SELECT products.id, products.name, products.price, images.url FROM products 
    LEFT JOIN images ON products.id = images.id_products`,
  );
  return result;
};

const getProductsById = async (idProduct) => {
  const [result] = await db.query(
    `SELECT products.id, products.name, products.price, products.description, images.url FROM products 
    LEFT JOIN images ON products.id = images.id_products WHERE products.id = ?`,
    [idProduct],
  );
  return result;
};
module.exports = {
  getAllProducts,
  getProductsById,
};
