<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Detalhes do Livro</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <ion-card class="detalhe-card">
        <div class="imagem-destaque">
          <img :src="livro.imagem" :alt="livro.titulo" class="detalhe-imagem" />
        </div>
        
        <ion-card-header>
          <ion-card-title class="detalhe-titulo">{{ livro.titulo }}</ion-card-title>
          <ion-card-subtitle class="detalhe-autor">
            <ion-icon :icon="personOutline"></ion-icon>
            {{ livro.autor }}
          </ion-card-subtitle>
        </ion-card-header>

        <ion-card-content>
          <div class="info-grid">
            <div class="info-item">
              <ion-icon :icon="calendarOutline"></ion-icon>
              <span><strong>Ano:</strong> {{ livro.ano }}</span>
            </div>
            <div class="info-item">
              <ion-icon :icon="bookOutline"></ion-icon>
              <span><strong>Gênero:</strong> {{ livro.genero }}</span>
            </div>
            <div class="info-item">
              <ion-icon :icon="libraryOutline"></ion-icon>
              <span><strong>Páginas:</strong> {{ livro.paginas }}</span>
            </div>
            <div class="info-item">
              <ion-icon :icon="businessOutline"></ion-icon>
              <span><strong>Editora:</strong> {{ livro.editora }}</span>
            </div>
          </div>

          <div class="descricao">
            <h4>📖 Sinopse:</h4>
            <p>{{ livro.descricao }}</p>
          </div>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { 
  IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton,
  IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, 
  IonCardSubtitle, IonCardContent, IonIcon 
} from '@ionic/vue';
import { personOutline, calendarOutline, bookOutline, libraryOutline, businessOutline } from 'ionicons/icons';

const route = useRoute();

const livrosMock = [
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
];

const livro = ref({ id: 0, titulo: '', autor: '', descricao: '', imagem: '', ano: 0, genero: '', paginas: 0, editora: '' });

onMounted(() => {
  const id = Number(route.params.id);
  const encontrado = livrosMock.find(l => l.id === id);
  if (encontrado) {
    livro.value = encontrado;
  }
});
</script>

<style scoped>
.detalhe-card {
  margin: 0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.imagem-destaque {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.detalhe-imagem {
  width: 200px;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.detalhe-titulo {
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 8px;
}

.detalhe-autor {
  font-size: 18px;
  text-align: center;
  color: #666;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background: #f5f5f5;
  border-radius: 12px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.info-item ion-icon {
  font-size: 20px;
  color: #4CAF50;
}

.descricao {
  margin-top: 16px;
}

.descricao h4 {
  color: #333;
  margin-bottom: 12px;
  font-size: 18px;
}

.descricao p {
  color: #555;
  line-height: 1.6;
  text-align: justify;
}
</style>