<template>
  <ion-page>
    <ion-content class="ion-padding">
      <ion-title class="ion-text-center">Cadastro</ion-title>
      
      <ion-item>
        <ion-label position="floating">Nome</ion-label>
        <ion-input v-model="nome" type="text"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">E-mail</ion-label>
        <ion-input v-model="email" type="email"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Senha</ion-label>
        <ion-input v-model="senha" type="password"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Confirmar Senha</ion-label>
        <ion-input v-model="confirmarSenha" type="password"></ion-input>
      </ion-item>

      <ion-button expand="block" @click="cadastrar">Cadastrar</ion-button>
      <ion-button expand="block" fill="clear" @click="voltar">Voltar</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonTitle, IonItem, IonLabel, IonInput, IonButton } from '@ionic/vue';

const router = useRouter();
const nome = ref('');
const email = ref('');
const senha = ref('');
const confirmarSenha = ref('');

const cadastrar = () => {
  router.push('/login');
};

const voltar = () => {
  router.push('/login');
};
</script>