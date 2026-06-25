<template>
  <q-layout view="lHh Lpr lFf">
   <q-drawer
      show-if-above
      bordered
      rounded
      :width="240"
      class="drawer-container"
      v-model="leftDrawerOpen"
    >
      <div class="row justify-center q-pa-lg">
        <img
          alt="Gestão Veicular logo"
          src="~@/assets/logo-vertical.svg"
          style="width: 96px; height: 56px"
        />
      </div>

      <q-list>
        <q-item clickable to="/dashboard" class="text-white">
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>

          <q-item-section>
            Painel
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container class="bg-grey-2">
      <q-btn
        flat
        round
        icon="menu"
        @click="toggleLeftDrawer"
      />
      <slot></slot>
    </q-page-container>
  </q-layout>
</template>

<style>
  .drawer-container {
    background-color: #1D242C;
  }
</style>

<script setup lang="ts">
  import {ref} from 'vue'

  const leftDrawerOpen = ref(false)

  const toggleLeftDrawer = () => {
    leftDrawerOpen.value = !leftDrawerOpen.value
  }
</script>
