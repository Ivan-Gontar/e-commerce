export default {
  namespaced: true,
  state: {
    imgPath: '../src/assets/images/jpg/',
    items: stub(),
  },
  mutations: {},
  actions: {},
  getters: {
    all: (state) => state.items,
    one: (state) => (id) => {
      return state.items.find((item) => item.id === id);
    },
    price: (state) => (id) => {
      const item = state.items.find((item) => item.id === id);
      return item ? item.price : 0;
    },
    imgPath: ({ imgPath }) => imgPath,
  },
};

function stub() {
  return [
    {
      id: 100,
      title:
        'PC system All in One APPLE iMac (2023) mqrq3ro/a, Apple M3, 24" Retina 4.5K, 8GB, SSD 256GB, 10-core GPU, Keyboard layout INT',
      price: 12000,
      rest: 10,
      img: '4c927b48a896626d70b6d60d374e5115.jpg',
    },
    {
      id: 101,
      title:
        'Restored Apple Watch Series 8 (GPS) 41mm Midnight Aluminum Case with Midnight Sport Band',
      price: 22000,
      rest: 5,
      img: '4f061fac6c3af7661e5bc984e84fffab.jpg',
    },
    {
      id: 103,
      title:
        'Apple - MacBook Pro 16" Laptop, M3 Pro chip, 36GB Memory, 18-core GPU, 512GB SSD, Space Black',
      price: 5000,
      rest: 2,
      img: '5cd54bd33778236d3e3efb18c6801e12.jpg',
    },
    {
      id: 105,
      title: 'Tablet APPLE iPad Pro 12.9" 6th Gen, 128GB, Wi-Fi, Gold',
      price: 15000,
      rest: 8,
      img: '64bdee134d592124688fa23f6a1f0d79.jpg',
    },
    {
      id: 106,
      title: 'iMac 27”',
      price: 14000,
      rest: 8,
      img: '869524b7ee6fe47a4708da0f86fb6292.jpg',
    },
    {
      id: 107,
      title: 'APPLE iPhone 15 5G phone, 256GB, Gold',
      price: 22000,
      rest: 5,
      img: 'a9eaef17b8641c229fc0a25f7fe517ff.jpg',
    },
    {
      id: 108,
      title: 'Playstation 5',
      price: 7000,
      rest: 2,
      img: 'c7b3b2a07edd1ca8050f738e12665017.jpg',
    },
    {
      id: 110,
      title: 'Apple Watch Series 8',
      price: 10000,
      rest: 5,
      img: 'e0051e5aadf4941a3dbc9adc2c328151.jpg',
    },
    {
      id: 120,
      title:
        'PC system All in One APPLE iMac (2023) mqrq3ro/a, Apple M3, 24" Retina 4.5K, 8GB, SSD 256GB, 10-core GPU, Keyboard layout INT',
      price: 30000,
      rest: 2,
      img: 'f16781a978ee4e9ea2fa03dd2a5133d5.jpg',
    },
  ];
}
