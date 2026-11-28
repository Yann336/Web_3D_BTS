<script setup>
// onMounted exécute une seule fois, quand la page est affichée
import { onMounted, ref, watch } from 'vue';
import api from '../services/api';
import useBasketStore from '../stores/basket';

const basket = useBasketStore();

const products = ref([]);

const loading = ref(true);

const error = ref(null);

const idItem = ref(null);

const errorMessageItem = ref(null);

const addBasket = async (id) => {
  try {
    await basket.addProduct(id);
    idItem.value = id;
    errorMessageItem.value = null;
    setTimeout(() => { idItem.value = null; }, 1000);
  } catch (err) {
    if (err.response === undefined) {
      errorMessageItem.value = 'panne réseau';
    } else {
      errorMessageItem.value = err.response.data.message;
    }
  }
};

watch(errorMessageItem, () => window.scrollTo(0, 0));

onMounted(async () => {
  try {
    const response = await api.get('/api/products');
    products.value = response.data;
  } catch (err) {
    if (err.response === undefined) {
      error.value = 'panne réseau';
    } else {
      error.value = err.response.data.message;
    }
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div>
    <p v-if="errorMessageItem">
      {{ errorMessageItem }}
    </p>
    <p v-if="loading">
      Chargements des produits...
    </p>
    <p v-else-if="error">
      {{ error }}
    </p>
    <div v-else-if="products.length === 0">
      Aucun article disponible
    </div>
    <div
      v-else
      class="products-grid"
    >
      <div
        v-for="product in products"
        :key="product.id"
      >
        <RouterLink
          class="product-card"
          :to="`/product/${product.id}`"
        >
          <img
            v-if="product.url !== null"
            :src="`/img/products/${product.url}`"
            :alt="`${product.name}`"
            class="product-img"
          >
          <h3>{{ product.name }}</h3>
          <p>{{ product.price }} €</p>
        </RouterLink>
        <button @click="addBasket(product.id)">
          Ajouter au panier
        </button>
        <p v-if="idItem === product.id">
          Article ajouté au panier
        </p>
      </div>
    </div>
  </div>
</template>

<style>
@import '../assets/style/3dprinting.css';
</style>
