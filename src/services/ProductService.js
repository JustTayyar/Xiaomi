import data from '../data/data.js';

async function getAllProducts() {
  try {
    return data;
  } catch (err) {
    console.error('Error loading data:', err);
    throw err;
  }
}

export {
  getAllProducts
};