<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>📚 Livros Favoritos</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <div class="grid-container">
        <ion-card v-for="livro in livros" :key="livro.id" button @click="verDetalhes(livro.id)" class="livro-card">
          <div class="imagem-container">
            <img :src="livro.imagem" class="livro-imagem" :alt="livro.titulo" />
          </div>
          <ion-card-header>
            <ion-card-title class="titulo">{{ livro.titulo }}</ion-card-title>
            <ion-card-subtitle class="autor">
              <ion-icon :icon="personOutline"></ion-icon>
              {{ livro.autor }}
            </ion-card-subtitle>
            <div class="info-extra">
              <span class="ano">{{ livro.ano }}</span>
              <span class="genero">{{ livro.genero }}</span>
            </div>
          </ion-card-header>
        </ion-card>
      </div>
      
      <ion-button expand="block" fill="clear" @click="voltar" class="sair-btn">
        <ion-icon :icon="logOutOutline"></ion-icon>
        Sair
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonButton, IonIcon 
} from '@ionic/vue';
import { personOutline, logOutOutline } from 'ionicons/icons';

const router = useRouter();

const livros = ref([
  { 
    id: 1, 
    titulo: 'Dom Casmurro', 
    autor: 'Machado de Assis', 
    descricao: 'Publicado em 1899, este romance é considerado uma das obras-primas da literatura brasileira. A história é narrada por Bentinho, que investiga um possível adultério de sua esposa Capitu, gerando uma das maiores dúvidas da literatura mundial.',
    imagem: 'https://m.media-amazon.com/images/I/61x1ZHomWUL.jpg',
    ano: 1899,
    genero: 'Romance',
    paginas: 368,
    editora: 'Companhia das Letras'
  },
  { 
    id: 2, 
    titulo: 'O Alquimista', 
    autor: 'Paulo Coelho', 
    descricao: 'Um jovem pastor chamado Santiago atravessa o deserto em busca de um tesouro material e descobre que as verdadeiras riquezas estão dentro de si mesmo. Um livro sobre seguir os seus sonhos.',
    imagem: 'https://m.media-amazon.com/images/I/81slUinjTlS._AC_UF1000,1000_QL80_.jpg',
    ano: 1988,
    genero: 'Ficção',
    paginas: 208,
    editora: 'Paralela'
  },
  { 
    id: 3, 
    titulo: '1984', 
    autor: 'George Orwell', 
    descricao: 'Uma obra-prima distópica que retrata um futuro sombrio onde o governo totalitário controla todos os aspectos da vida humana, incluindo pensamentos e memórias. O Grande Irmão está sempre vigiando.',
    imagem: 'https://images-na.ssl-images-amazon.com/images/I/71kxa1-0mfL.jpg',
    ano: 1949,
    genero: 'Distopia',
    paginas: 416,
    editora: 'Companhia Editora Nacional'
  },
  { 
    id: 4, 
    titulo: 'O Pequeno Príncipe', 
    autor: 'Antoine de Saint-Exupéry', 
    descricao: 'Um piloto cai no deserto e conhece um pequeno príncipe que veio de outro planeta. Através de suas conversas, o livro aborda temas como amizade, amor e o sentido da vida.',
    imagem: 'https://m.media-amazon.com/images/I/81SVIwe5L9L._UF1000,1000_QL80_.jpg',
    ano: 1943,
    genero: 'Infantil',
    paginas: 96,
    editora: 'Agir'
  },
  { 
    id: 5, 
    titulo: 'Harry Potter e a Pedra Filosofal', 
    autor: 'J.K. Rowling', 
    descricao: 'Harry descobre aos 11 anos que é um bruxo e vai estudar na Escola de Magia e Bruxaria de Hogwarts. Ao lado de seus amigos Rony e Hermione, ele enfrenta desafios e desvenda mistérios.',
    imagem: 'https://images-na.ssl-images-amazon.com/images/I/81m1s4wIPML.jpg',
    ano: 1997,
    genero: 'Fantasia',
    paginas: 264,
    editora: 'Rocco'
  },
  { 
    id: 6, 
    titulo: 'A Menina que Roubava Livros', 
    autor: 'Markus Zusak', 
    descricao: 'Durante a Segunda Guerra Mundial, uma menina alemã chamada Liesel descobre o poder das palavras ao roubar livros que são queimados pelos nazistas. Narrado pela Morte.',
    imagem: 'https://m.media-amazon.com/images/I/61L+4OBhm-L._AC_UF1000,1000_QL80_.jpg',
    ano: 2005,
    genero: 'Drama',
    paginas: 480,
    editora: 'Intrínseca'
  },
  { 
    id: 7, 
    titulo: 'Cem Anos de Solidão', 
    autor: 'Gabriel García Márquez', 
    descricao: 'A história da família Buendía ao longo de sete gerações na cidade fictícia de Macondo. Uma obra-prima do realismo fantástico que mistura realidade e fantasia.',
    imagem: 'https://m.media-amazon.com/images/I/817esPahlrL.jpg',
    ano: 1967,
    genero: 'Realismo Fantástico',
    paginas: 448,
    editora: 'Record'
  },
  { 
    id: 8, 
    titulo: 'O Código Da Vinci', 
    autor: 'Dan Brown', 
    descricao: 'O simbologista Robert Langdon investiga um assassinato no Museu do Louvre e descobre uma sociedade secreta que guarda um segredo capaz de abalar os alicerces do Cristianismo.',
    imagem: 'https://m.media-amazon.com/images/I/91QSDmqQdaL._AC_UF1000,1000_QL80_.jpg',
    ano: 2003,
    genero: 'Suspense',
    paginas: 496,
    editora: 'Arqueiro'
  }
]);

const verDetalhes = (id: number) => {
  router.push(`/detalhes/${id}`);
};

const voltar = () => {
  router.push('/login');
};
</script>

<style scoped>
.grid-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.livro-card {
  margin: 0;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  border-radius: 12px;
  overflow: hidden;
}

.livro-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.imagem-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.livro-imagem {
  width: 120px;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s;
}

.livro-card:hover .livro-imagem {
  transform: scale(1.05);
}

.titulo {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
  color: #333;
}

.autor {
  font-size: 12px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 4px;
}

.info-extra {
  display: flex;
  gap: 8px;
  margin-top: 8px;
  font-size: 11px;
}

.ano {
  background: #4CAF50;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
}

.genero {
  background: #2196F3;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
}

.sair-btn {
  margin-top: 20px;
}

@media (min-width: 768px) {
  .grid-container {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid-container {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>