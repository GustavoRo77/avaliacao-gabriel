<template>
  <ion-page>
    <ion-content class="ion-padding">
      <ion-title class="ion-text-center">Recuperar Senha</ion-title>
      
      <ion-item>
        <ion-label position="floating">E-mail</ion-label>
        <ion-input v-model="email" type="email"></ion-input>
      </ion-item>

      <ion-button expand="block" @click="recuperar">Recuperar Senha</ion-button>
      <ion-button expand="block" fill="clear" @click="voltar">Voltar</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonTitle, IonItem, IonLabel, IonInput, IonButton } from '@ionic/vue';

const router = useRouter();
const email = ref('');

const recuperar = () => {
  router.push('/login');
};

const voltar = () => {
  router.push('/login');
};
</script>