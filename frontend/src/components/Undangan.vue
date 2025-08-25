<template>
  <!-- <div class="p-6"> -->
  <div class="w-screen pb-5 shadow drop-shadow-sm">
    <h1 class="p-4 text-3xl">Undangan</h1>
  </div>

  <div class="overflow-hidden">
    <form @submit.prevent="addUndangan">
      <input
        type="text"
        class="mx-4 p-2 border border-black mt-3 rounded-lg"
        v-model="newName"
        placeholder="Masukkan nama"
      />
      <br />
      <textarea
        name=""
        id=""
        class="border border-black mt-3 p-2 mx-4 rounded-lg w-96"
        v-model="newUndangan"
        placeholder="Masukkan pesan"
      ></textarea>
      <br />
      <button
        class="border border-black text-white bg-slate-700 mt-3 p-2 mx-4 rounded-lg w-96 hover:bg-slate-500 hover:transition hover:duration-100"
        type="submit"
      >
        Kirim!
      </button>
    </form>
  </div>

  <div class="p-6">
    <h1 class="text-xl">Punya orang</h1>
    <div class="grid grid-cols-6 gap-4 overflow overflow-y-auto h-full">
      <div v-if="undangan.length == 0">
        <p class="mt-2">Pesan tidak ada</p>
      </div>
      <div
        class="rounded-lg shadow drop-shadow-md p-4"
        v-for="pesan in undangan"
        :key="pesan._id"
      >
        Nama: {{ pesan.name }}
        <br />
        Pesan: {{ pesan.text }}
        <br />
        <button
          @click="deleteUndangan(pesan._id)"
          class="border border-black text-white bg-red-400 mt-3 p-2 rounded-lg w-3/6 hover:bg-red-300 hover:transition hover:duration-100"
        >
          Hapus
        </button>
      </div>
    </div>
  </div>
  <!-- </div> -->
</template>

<script lang="ts">
import axios from "axios";
import { defineComponent, ref, onMounted } from "vue";

interface Undangan {
  _id: string;
  name: string;
  text: string;
  createAt: string;
}

export default defineComponent({
  setup() {
    const undangan = ref<Undangan[]>([]);
    const newUndangan = ref("");
    const newName = ref("");

    const fetchData = async () => {
      const res = await axios.get("http://localhost:5050/undangan");
      undangan.value = res.data;
    };

    const addUndangan = async () => {
      if (!newUndangan.value || !newName.value) return;
      const res = await axios.post("http://localhost:5050/undangan", {
        name: newName.value,
        text: newUndangan.value,
      });
      undangan.value.unshift(res.data);
      newName.value = "";
      newUndangan.value = "";
    };

    const deleteUndangan = async (id: string) => {
      await axios.delete(`http://localhost:5050/undangan/${id}`);
      undangan.value = undangan.value.filter((t) => t._id !== id);
    };

    onMounted(fetchData);

    return { undangan, newName, newUndangan, addUndangan, deleteUndangan };
  },
});
</script>
