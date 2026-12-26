export default {
  namespaced: true,
  state: {
    items: [],
  },
  mutations: {
    add(state, id) {
      state.items.push({ id, cnt: 1 });
    },
    remove(state, id) {
      state.items = state.items.filter((item) => item.id != id);
    },
    addCnt(state, id) {
      const cartItem = state.items.find((item) => item.id === id);
      cartItem.cnt++;
    },
    removeCnt(state, id) {
      const cartItem = state.items.find((item) => item.id === id);
      if (cartItem.cnt > 1) cartItem.cnt--;
    },
  },
  actions: {
    add({ commit, getters }, id) {
      if (!getters.inCart(id)) {
        commit('add', id);
      }
    },
    remove({ commit, getters }, id) {
      if (getters.inCart(id)) {
        commit('remove', id);
      }
    },
    addCnt({ commit, getters }, id) {
      if (getters.inCart(id)) {
        commit('addCnt', id);
      }
    },
    removeCnt({ commit, getters }, id) {
      if (getters.inCart(id)) {
        commit('removeCnt', id);
      }
    },
  },
  getters: {
    items: (state) => state.items,
    inCart: (state) => (id) => state.items.some((product) => product.id === id),
    totalCnt: (state) => state.items.length,

    cartItemsWithTotal: (state, getters, rootState, rootGetters) => {
      return state.items.map((item) => {
        const product = rootGetters['products/one'](item.id);
        const price = rootGetters['products/price'](item.id);
        return { ...item, product, total: price * item.cnt };
      });
    },

    cartTotal: (state, getters, rootState, rootGetters) => {
      return getters.cartItemsWithTotal
        .map((item) => item.total)
        .reduce((total, sum) => {
          return total + sum;
        }, 0);
    },

    cartItemWithTotal: (state, getters, rootState, rootGetters) => (id) => {
      const item = state.items.find((item) => item.id === id);
      if (!item) return 0;

      const price = rootGetters['products/price'](item.id);
      return { ...item, total: price * item.cnt };
    },
  },
};
