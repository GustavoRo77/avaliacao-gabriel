<template>
  <ion-page>
    <ion-content class="ion-padding">
      <ion-title class="ion-text-center">Login</ion-title>
      
      <ion-item>
        <ion-label position="floating">E-mail</ion-label>
        <ion-input v-model="email" type="email"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Senha</ion-label>
        <ion-input v-model="senha" type="password"></ion-input>
      </ion-item>

      <ion-button expand="block" @click="entrar">Entrar</ion-button>
      <ion-button expand="block" fill="clear" @click="recuperarSenha">Recuperar Senha</ion-button>
      <ion-button expand="block" fill="clear" @click="cadastrar">Criar Conta</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonTitle, IonItem, IonLabel, IonInput, IonButton } from '@ionic/vue';

const router = useRouter();
const email = ref('');
const senha = ref('');

const entrar = () => {
  router.push('/home');
};

const recuperarSenha = () => {
  router.push('/recuperar-senha');
};

const cadastrar = () => {
  router.push('/cadastro');
};
</script>