export const useTestStore = defineStore('test-store', () => {
  const data = shallowRef<object[]>([]);

  return {
    data,
    fetchData
  };

  async function fetchData() {
    data.value = await $fetch('https://jsonplaceholder.typicode.com/posts');
  }
});