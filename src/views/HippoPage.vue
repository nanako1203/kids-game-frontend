<template>
  <div class="hippo-page">
    <!-- 【关键修改 1】添加了 :class 绑定 -->
    <div class="hippo-container" :class="{'is-chatting': isChatting}" @click="startChat">
      <img src="@/assets/images/hippo.png" alt="可爱的河马" class="clickable-hippo" />
    </div>

    <div v-if="isChatting" class="chat-area">
      <div class="input-area">
        <input v-model="question" placeholder="你想问什么？" @keyup.enter="submitQuestion" />
        <button @click="submitQuestion">发送</button>
      </div>
      <div class="chat-box" ref="chatBox">
        <p v-for="(pair, index) in history" :key="index">
          <strong>你：</strong>{{ pair.q }}<br />
          <strong>河马：</strong>{{ pair.a }}
        </p>
      </div>
      <button class="ask-more" @click="reset">再问一个问题</button>
      <router-link to="/" class="back-to-home-btn">返回首页</router-link>
    </div>
  </div>
</template>

<script>
// 导入可爱的河马全身像图片
import cuteHippo from '@/assets/images/hippo.png'; 

export default {
  data() {
    return {
      question: "",
      history: [],
      isChatting: false, // 控制对话区域是否显示
      hippoImage: cuteHippo, // 在 data 中引用图片路径，方便在模板中使用
    };
  },
  methods: {
    startChat() {
      // 只有在非聊天状态下点击才有效，防止重复触发
      if (!this.isChatting) {
        this.isChatting = true;
      }
    },
    async submitQuestion() {
      if (!this.question.trim()) return;
      const q = this.question;
      this.question = "";

      // 模拟用户消息立即显示
      this.history.push({ q: q, a: '...' }); // '...' 表示正在输入
      this.scrollToBottom();

      try {
        // 调用后端接口
        const response = await fetch("http://localhost:8080/api/hippo/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q }),
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const result = await response.json();
        // 更新最后一条消息的答案
        this.history[this.history.length - 1].a = result.answer;
      } catch (error) {
        console.error("Fetch error:", error);
        // 更新最后一条消息为错误提示
        this.history[this.history.length - 1].a = "抱歉，我好像走神了，请再问一次。";
      }
      this.scrollToBottom();
    },
    reset() {
      this.question = "";
    },
    // 新增方法：自动滚动到聊天框底部
    scrollToBottom() {
      // nextTick 确保 DOM 已经更新完毕
      this.$nextTick(() => {
        const chatBox = this.$refs.chatBox;
        if (chatBox) {
          chatBox.scrollTop = chatBox.scrollHeight;
        }
      });
    }
  },
};
</script>

<style scoped>
/* hippo-page 主容器样式 */
.hippo-page {
  /* 【关键修改】不再需要 flex 布局来定位聊天框 */
  /* display: flex; */
  /* flex-direction: column; */
  /* justify-content: flex-end;  */
  /* align-items: center; */
  
  height: 100%;
  width: 100%;
  box-sizing: border-box; 
  
  background-image: url('@/assets/images/hippo-page.png');
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;

  position: relative; /* 为绝对定位的子元素提供锚点 */
  overflow: hidden; /* 隐藏可能溢出的内容 */
}

/* 河马图片容器样式 */
.hippo-container {
  /* 【关键修改 2】使用绝对定位 */
  position: absolute;
  cursor: pointer;
  z-index: 10;
  
  /* 【关键修改 3】在这里调整河马“坐在石头上”的初始位置 */
  bottom: 25%; /* 距离页面底部 25% */
  left: 50%;
  transform: translateX(-50%);

  /* 【关键修改 4】添加过渡动画，让位置变化更平滑 */
  transition: all 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55); /* 一个有回弹效果的动画 */
}

/* 河马“跳起来”之后的位置 */
.hippo-container.is-chatting {
  /* 【关键修改 5】在这里调整河马“跳起来”之后的位置 */
  bottom: 60%; /* 距离页面底部 70% */
  transform: translateX(-50%) scale(1.1); /* 稍微放大一点 */
}


.clickable-hippo {
  width: clamp(250px, 30vw, 400px);
  height: auto;
  display: block;
  filter: drop-shadow(5px 5px 10px rgba(0, 0, 0, 0.3));
  transition: transform 0.2s ease-in-out;
}

/* 聊天区域样式 */
.chat-area {
  /* 【关键修改】让聊天框也使用绝对定位 */
  position: absolute;
  /* 在这里调整聊天框的垂直位置，让它出现在河马下方 */
  bottom: 10%; 
  left: 50%;
  transform: translateX(-50%);

  background-color: rgba(255, 255, 255, 0.85);
  padding: 20px;
  border-radius: 15px;
  width: 90%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  /* 添加一个进入动画 */
  animation: slideInUp 0.5s ease-out;
}

.chat-area .input-area {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  width: 100%;
}

.chat-area .input-area input {
  flex-grow: 1;
  padding: 12px 15px;
  border: 2px solid #8fbc8f;
  border-radius: 20px;
  font-size: 1.1em;
  outline: none;
  transition: border-color 0.3s, box-shadow 0.3s;
}
.chat-area .input-area input:focus {
  border-color: #ffb347;
  box-shadow: 0 0 5px rgba(255, 179, 71, 0.5);
}


.chat-area .input-area button {
  padding: 12px 20px;
  background-color: #ffb347;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 1.1em;
  font-weight: bold;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.chat-area .input-area button:hover {
  background-color: #ffa000;
  transform: translateY(-2px);
}

.chat-area .chat-box {
  width: 100%;
  background: #f7f7f7;
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #ddd;
  height: 250px; /* 调整高度以适应布局 */
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-area .chat-box p {
  margin: 0;
  padding: 10px 15px;
  border-radius: 15px;
  max-width: 80%;
  word-break: break-word;
  line-height: 1.5;
}

.chat-area .chat-box p strong {
  font-weight: bold;
  color: #555;
}

.chat-area .chat-box p:nth-child(odd) {
  background-color: #e0f7fa;
  align-self: flex-start;
  border-bottom-left-radius: 2px;
}

.chat-area .chat-box p:nth-child(even) {
  background-color: #ccff90;
  align-self: flex-end;
  text-align: left;
  border-bottom-right-radius: 2px;
}

.chat-area .ask-more, .chat-area .back-to-home-btn {
  padding: 10px 20px;
  font-size: 1em;
  background-color: #fdd835;
  color: #333;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  margin-top: 15px;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s ease, transform 0.2s ease;
  text-decoration: none;
  display: inline-block;
}

.chat-area .ask-more:hover, .chat-area .back-to-home-btn:hover {
  background-color: #fbc02d;
  transform: translateY(-2px);
}

.chat-area .ask-more:active, .chat-area .back-to-home-btn:active {
  transform: translateY(0);
  box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

/* 聊天框进入动画 */
@keyframes slideInUp {
  from {
    transform: translateY(100%) translateX(-50%); /* 动画要考虑水平居中 */
    opacity: 0;
  }
  to {
    transform: translateY(0) translateX(-50%);
    opacity: 1;
  }
}
</style>
