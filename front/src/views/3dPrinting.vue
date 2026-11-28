<script setup>
// onMounted exécute une seule fois, quand la page est affichée
import { onMounted, ref } from 'vue';
import api from '../services/api';

const products = ref([]);

const loading = ref(true);

const error = ref(null);

onMounted(async () => {
  try {
    const response = await api.get('/api/products');
    const result = response.data;
    products.value = result;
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
      class="products-flex"
    >
      <RouterLink
        v-for="product in products"
        :key="product.id"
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
    </div>
  </div>
</template>

<style>
@import '../assets/style/3dprinting.css';
</style>
