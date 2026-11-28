<script setup>
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import api from '../services/api';
import useBasketStore from '../stores/basket';

const basket = useBasketStore();

const route = useRoute();

const product = ref(null);

const error = ref(null);

const loading = ref(true);

const errorMessageItem = ref(null);

const addSuccess = ref(null);

watch(errorMessageItem, () => window.scrollTo(0, 0));

const addBasket = async (id) => {
  try {
    await basket.addProduct(id);
    errorMessageItem.value = null;
    addSuccess.value = 'Article ajouté au panier';
    setTimeout(() => {
      addSuccess.value = null;
    }, 1000);
  } catch (err) {
    if (err.response === undefined) {
      errorMessageItem.value = 'panne réseau';
    } else {
      errorMessageItem.value = err.response.data.message;
    }
    addSuccess.value = null;
  }
};

onMounted(async () => {
  try {
    const response = await api.get(`/api/products/${route.params.id}`);
    product.value = response.data;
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
      chargement en cours...
    </p>
    <p v-else-if="error">
      {{ error }}
    </p>
    <div v-else-if="product">
      <img
        v-if="product.url !== null"
        :src="`/img/products/${product.url}`"
        :alt="`${product.name}`"
        class="product-img"
      >
      <h2>{{ product.name }}</h2>
      <p>{{ product.price }} €</p>
      <button @click="addBasket(product.id)">
        Ajouter au panier
      </button>
      <p v-if="addSuccess">
        {{ addSuccess }}
      </p>
    </div>
  </div>
</template>
