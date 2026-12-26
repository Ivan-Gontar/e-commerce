import { createStore } from 'vuex';
import products from './products';
import cart from './cart';

const store = createStore({
  namespaced: true,
  modules: { products, cart },
  strict: process.env.NODE_ENV !== 'production',
});

export default store;
