<template>
  <div class="home-page">
    <div class="app-title">
      <h1>考える森</h1>
    </div>

    <!-- v-for 循环动态生成所有动物链接 -->
    <router-link
      v-for="animal in animals"
      :key="animal.name"
      :to="'/chat/' + animal.name"
      :class="['animal', animal.class]"
    >
      <!-- 显示动物的名字 -->
      <span class="animal-name">{{ animal.jpName }}</span>
      <!-- 【关键修改 1】新增一个 span 来显示动物的角色 -->
      <span class="animal-role">{{ animal.role }}</span>
    </router-link>

  </div>
</template>

<script setup>
import { ref } from 'vue';

// 【关键修改 2】在数据数组中为每个动物添加 'role' 属性
const animals = ref([
  { name: 'hippo', jpName: 'ポポちゃん', class: 'hippopotamus', role: 'お悩みを聞いてくれる' },
  { name: 'cat', jpName: 'ミケ', class: 'cat', role: '自由な話し相手' },
  { name: 'owl', jpName: 'ハカセ', class: 'owl', role: 'ものしり博士' },
  { name: 'panda', jpName: 'ころりん', class: 'panda', role: 'のんびり屋さん' },
  { name: 'rabbit', jpName: 'ピョンきち', class: 'rabbit', role: '元気な冒険家' },
  { name: 'turtle', jpName: '万年さん', class: 'turtle', role: '昔話の名人' }
]);
</script>

<style scoped>
.home-page {
  width: 100%;
  height: 100%;
  background-image: url('/home-page-desk.png');
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  position: relative;
  z-index: 0; 
}

.app-title {
  position: absolute;
  top: 32%;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  font-family: 'Luckiest Guy', cursive;
  font-size: clamp(16px, 1.5vw, 40px);
  color: #fff;
  text-shadow: 
    4px 4px 6px rgba(0, 0, 0, 0.4),
    -2px -2px 4px rgba(255, 255, 255, 0.2);
  text-align: center;
  white-space: nowrap;
  z-index: 10;
  animation: bounceIn 1s ease-out forwards;
}

.app-title h1 {
  margin: 0;
}

/* 小动物的通用样式 */
.animal {
  position: absolute;
  background-repeat: no-repeat;
  background-size: contain;
  cursor: pointer;
  z-index: 5;
  display: block;
  transition: all 0.3s ease;
  animation: glow 3s ease-in-out infinite alternate;
  text-decoration: none;
}

.animal:hover {
  transform: scale(1.15) translateY(-10px);
  z-index: 6;
  animation-play-state: paused;
  filter: brightness(1.1);
}

/* 为每个动物设置不同的动画延迟 */
.hippopotamus { animation-delay: 0s; }
.cat { animation-delay: -0.5s; }
.owl { animation-delay: -1s; }
.panda { animation-delay: -1.5s; }
.rabbit { animation-delay: -2s; }
.turtle { animation-delay: -2.5s; }


/* 动物位置 */
.hippopotamus{
  width: 200px;
  height: 200px;
  background-image: url('/hippopotamus.png');
  bottom: 40%;
  left: 50%;
  transform: translateX(-50%);
}

.hippopotamus:hover {
  transform: translateX(-50%) scale(1.15) translateY(-10px);
}

.cat {
  width: 150px;
  height: 150px;
  background-image: url('/cat.png');
  bottom: 20%;
  left: 10%;
}
.owl {
  width: 70px;
  height: 70px;
  background-image: url('/owl.png');
  top: 30%;
  right: 3%;
}
.panda {
  width: 150px; 
  height: 150px;
  background-image: url('/panda.png'); 
  bottom: 13%;
  right: 32%; 
}
.rabbit {
  width: 200px; 
  height: 200px;
  background-image: url('/rabbit.png'); 
  bottom: 28%;
  right: 20%; 
}
.turtle {
  width: 200px; 
  height: 150px;
  background-image: url('/turtle.png'); 
  bottom: 10%;
  left: 35%; 
}

/* 动物名字的样式 */
.animal-name {
  position: absolute;
  bottom: -25px; 
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 18px;
  font-weight: bold;
  font-family: 'Hiragino Mara Gothic ProN', 'Rounded Mplus 1c', sans-serif;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
  padding: 2px 10px;
  border-radius: 12px;
  background-color: rgba(0, 0, 0, 0.2);
  white-space: nowrap;
  transition: all 0.3s ease;
  opacity: 0.9;
}

/* 【关键修改 3】为动物角色描述添加样式 */
.animal-role {
  position: absolute;
  bottom: -48px; /* 定位在名字下方 */
  left: 50%;
  transform: translateX(-50%);
  color: #f0f0f0; /* 使用一个稍暗的白色 */
  font-size: 14px;
  font-family: 'Hiragino Mara Gothic ProN', 'Rounded Mplus 1c', sans-serif;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
  white-space: nowrap;
  transition: all 0.3s ease;
  opacity: 0.8;
}

/* 鼠标悬停时，让名字和角色描述都有一点变化 */
.animal:hover .animal-name,
.animal:hover .animal-role {
  opacity: 1;
  transform: translateX(-50%) translateY(5px);
}
.animal:hover .animal-name {
  background-color: rgba(0, 0, 0, 0.4);
}


/* 媒体查询 */
@media (max-width: 767px) { 
  .home-page { background-image: url('/home-page-iphone.png'); }
  .app-title { top: 38%; }
  .app-title h1 { font-size: clamp(20px, 8vw, 70px); }
  .hippopotamus { width: 150px; height: 150px; top: 45%; }
  .cat { width: 100px; height: 100px; bottom: 25%; }
  .owl { width: 70px; height: 70px; top: 20%; }
  .panda { width: 90px; height: 90px; bottom: 18%; }
  .rabbit { width: 80px; height: 80px; bottom: 30%; }
  .turtle { width: 100px; height: 80px; bottom: 5%; }
  .animal-name { font-size: 14px; bottom: -20px; }
  .animal-role { font-size: 12px; bottom: -38px; }
}

@media (min-width: 768px) and (max-width: 1024px) {
  .home-page { background-image: url('/home-page-table.png'); }
  .app-title { top: 35%; }
  .app-title h1 { font-size: clamp(25px, 7vw, 70px); }
  .hippopotamus { width: 220px; height: 220px; top: 42%;}
  .cat { width: 130px; height: 130px; bottom: 20%; }
  .owl { width: 70px; height: 70px; top: 20%; }
  .panda { width: 130px; height: 130px; bottom: 13%; }
  .rabbit { width: 120px; height: 120px; bottom: 31%; }
  .turtle { width: 130px; height: 80px; bottom: 8%; }
  .animal-name { font-size: 16px; }
  .animal-role { font-size: 13px; }
}

/* 动画定义 */
@keyframes bounceIn {
  0% { opacity: 0; transform: translateX(-50%) translateY(-200px) scale(0.5); }
  60% { opacity: 1; transform: translateX(-50%) translateY(20px) scale(1.1); }
  100% { transform: translateX(-50%) translateY(0) scale(1); }
}

@keyframes glow {
  from { filter: drop-shadow(2px 2px 5px rgba(0, 0, 0, 0.3)); }
  to { filter: drop-shadow(3px 3px 15px rgba(255, 255, 255, 0.6)); }
}

/* ================================================= */
/* ===  响应式调整：针对平板及以上的横屏模式  === */
/* ================================================= */
@media (min-width: 768px) and (orientation: landscape) {

  /* --- 核心思想：从“上下布局”变为“左右布局” --- */

  /* 1. 动物移到屏幕左侧 (聊天时) */
  /* 注意：这里需要为每个动物都设置横屏模式下的位置 */
  .animal-container.is-chatting {
    /* 统一将动物放在左中区域，具体值需要微调 */
    left: 28%; /* 从左边数28%的位置 */
    bottom: 50%; /* 垂直居中 */
    transform: translate(-50%, 50%) scale(0.9); /* 新的定位方式 */
    transition: all 0.6s ease; /* 过渡动画可以保留或修改 */
  }
  
  /* 聊天前的动物位置也需要调整 */
  .animal-container {
     left: 28%;
     bottom: 50%;
     transform: translate(-50%, 50%);
  }


  /* 2. 聊天区域移到屏幕右侧 */
  .chat-area {
    /* 取消之前的居中和定位 */
    left: auto;
    transform: none;

    /* 新的右侧定位 */
    right: 5%;
    bottom: 50%;
    transform: translateY(50%); /* 让它垂直居中 */

    width: 55%; /* 占据屏幕右侧约一半的宽度 */
    max-width: 500px; 
  }

  /* 3. 【关键】大幅缩减聊天框的垂直高度 */
  .chat-box {
    /* 这里的250px太高了，必须改！ */
    height: 50vh; /* 例如，占据视口高度的50% */
    max-height: 300px; /* 同时设置一个最大像素值，防止在超大屏幕上过高 */
  }

  /* 4. 问题提示按钮也要移到右侧 */
  .prompt-suggestions {
    /* 取消之前的居中和定位 */
    left: auto;
    transform: none;
    
    /* 新的右侧定位 */
    right: 8%;
    bottom: 25%;
    width: 50%;
    max-width: 450px;
    justify-content: flex-start; /* 可以让按钮靠左对齐 */
  }
}

</style>
