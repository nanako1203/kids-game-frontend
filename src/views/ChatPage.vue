<template>
  <div class="chat-page" :style="backgroundImageStyle">

    <!-- 动物容器 -->
    <div 
      class="animal-container" 
      :class="[animalPositionClass, {'is-chatting': isChatting}]" 
      @click="startChat"
    >
      <!-- 【新增】思考气泡 -->
      <div v-if="isThinking" class="thinking-bubble">
        考えてるよ…
      </div>
      <img :src="animalImageSrc" :alt="animalNameJP" class="clickable-animal" />
    </div>

    <!-- 问题提示区域 -->
    <div v-if="!isChatting" class="prompt-suggestions">
      <!-- 【修改】v-for现在使用计算属性 -->
      <button v-for="prompt in promptSuggestions" :key="prompt" @click="askSuggestedQuestion(prompt)">
        {{ prompt }}
      </button>
    </div>

    <!-- 聊天区域 -->
    <div v-if="isChatting" class="chat-area">
      <div class="input-area">
        <input 
          v-model="question" 
          :placeholder="`${animalNameJP}に なにをきく？`" 
          @keyup.enter="submitQuestion" 
        />
        <!-- 语音输入按钮 -->
        <button @click="toggleSpeechRecognition" class="mic-btn" :class="{ 'is-listening': isListening }">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>
        </button>
        <button @click="submitQuestion" class="send-btn">送信</button>
      </div>
      <div class="chat-box" ref="chatBox">
        <p v-for="(pair, index) in history" :key="index" :class="pair.sender">
          <strong>{{ pair.sender === 'user' ? 'あなた' : animalNameJP }}：</strong>
          <span>{{ pair.text }}</span>
          <!-- 语音朗读按钮 -->
          <button v-if="pair.sender === 'animal' && pair.text !== '考えてるよ…'" @click="speakText(pair.text)" class="speak-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
          </button>
        </p>
      </div>
      <div class="button-group">
        <!-- 【修改】按钮点击事件更新 -->
        <button class="action-btn" @click="resetChat">もういちど しつもん</button>
        <router-link to="/" class="action-btn">おうちへもどる</router-link>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  props: ['animal'],
  data() {
    return {
      question: "",
      history: [],
      isChatting: false,
      isListening: false, 
      recognition: null,
      isThinking: false, // 【新增】思考状态
    };
  },
  computed: {
    animalImageSrc() {
      try {
        return new URL(`../assets/images/${this.animal}.png`, import.meta.url).href;
      } catch (e) { return ''; }
    },
    animalNameJP() {
      const names = {
        hippo: 'ポポちゃん', rabbit: 'ピョンきち', owl: 'ハカセ',
        cat: 'ミケ', panda: 'ころりん', turtle: '万年さん'
      };
      return names[this.animal] || 'どうぶつさん';
    },
    animalPositionClass() {
      return `${this.animal}-position`;
    },
    backgroundImageStyle() {
      try {
        const bgUrl = new URL(`../assets/images/hippo-page.png`, import.meta.url).href;
        return { backgroundImage: `url(${bgUrl})` };
      } catch(e) { return {}; }
    },
    // 【新增】为每个动物提供不同的问题提示
    promptSuggestions() {
      const allSuggestions = {
        hippo: ['きょう、いやなことがあったの…', 'ともだちとケンカしちゃった', 'なんだかもやもやする…', 'がっこうにいきたくないな…'],
        rabbit: ['にじはどうしてできるの？', 'うちゅうのはなしをきかせて', 'きょうりゅうはなぜいなくなったの？', 'うみはどうしてしょっぱいの？'],
        cat: ['「5 + 8」はいくつ？', 'かんたんなわりざんをおしえて', 'かけざんクイズをして！', 'ぶんすうってちょっとむずかしいな'],
        owl: ['ねるまえのおはなしをきかせて', 'ゆうきの出るおはなしをして', 'わらえるおもしろい話', 'ふしぎなおはなしがいいな'],
        panda: ['このおはな、なんてなまえ？', 'ありさんについておしえて', 'きのこはたべられる？', 'どうぶつのあかちゃんはかわいいね'],
        turtle: ['どうしておべんきょうするの？', 'ともだちとわかれるのがさみしい', '「やさしさ」ってなんだろう？', 'ゆめがなかなかみつからないな']
      };
      return allSuggestions[this.animal] || [];
    }
  },
  watch: {
    animal: {
      immediate: true,
      handler() {
        this.resetChat();
      }
    }
  },
  methods: {
    getOrCreateUserId() {
      let userId = localStorage.getItem('thinking_forest_user_id');
      if (!userId) {
        userId = crypto.randomUUID();
        localStorage.setItem('thinking_forest_user_id', userId);
      }
      return userId;
    },
    startChat() {
      if (!this.isChatting) { this.isChatting = true; }
    },
    askSuggestedQuestion(prompt) {
      this.question = prompt;
      this.startChat();
      this.submitQuestion();
    },
    async submitQuestion() {
      if (!this.question.trim()) return;
      const q = this.question;
      const userId = this.getOrCreateUserId();
      this.question = "";
      this.history.push({ sender: 'user', text: q });
      this.scrollToBottom();
      
      this.isThinking = true; // 【新增】开始思考
      const thinkingMessageIndex = this.history.length;
      this.history.push({ sender: 'animal', text: '考えてるよ…' });
      this.scrollToBottom();
      
      try {
        const apiUrl = `http://localhost:8080/api/ask/${this.animal}`;
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, userId: userId }),
        });
        if (!response.ok) throw new Error('Network response was not ok');
        const result = await response.json();
        this.history[thinkingMessageIndex].text = result.answer;
        this.speakText(result.answer);
      } catch (error) {
        console.error("Fetch error:", error);
        const errorMsg = "うーん、あたまがこんらんしちゃったみたい…";
        this.history[thinkingMessageIndex].text = errorMsg;
        this.speakText(errorMsg);
      } finally {
        this.isThinking = false; // 【新增】结束思考
      }
      this.scrollToBottom();
    },
    // 【修改】重置整个聊天状态
    resetChat() { 
      this.isChatting = false;
      this.history = [];
      this.question = "";
      this.isThinking = false;
      if (this.recognition) this.recognition.abort();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const chatBox = this.$refs.chatBox;
        if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
      });
    },
    speakText(textToSpeak) {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = 'ja-JP';
        utterance.rate = 1;
        utterance.pitch = 1.2;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      }
    },
    toggleSpeechRecognition() {
      if (!('webkitSpeechRecognition' in window)) {
        alert('ごめんなさい、お使いのブラウザは音声入力に対応していません。');
        return;
      }
      if (this.isListening) {
        this.recognition.stop();
        return;
      }
      this.recognition = new window.webkitSpeechRecognition();
      this.recognition.lang = 'ja-JP';
      this.recognition.interimResults = false;
      this.recognition.onstart = () => { this.isListening = true; };
      this.recognition.onend = () => { this.isListening = false; };
      this.recognition.onerror = (event) => { console.error('Speech recognition error', event.error); };
      this.recognition.onresult = (event) => {
        this.question = event.results[0][0].transcript;
        this.submitQuestion();
      };
      this.recognition.start();
    }
  },
  beforeUnmount() {
    this.resetChat();
  }
};
</script>

<style scoped>
.chat-page { height: 100%; width: 100%; background-size: cover; background-position: center; position: relative; overflow: hidden; }
.animal-container { position: absolute; cursor: pointer; z-index: 10; transition: all 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55); }
.clickable-animal { width: clamp(250px, 30vw, 400px); height: auto; display: block; filter: drop-shadow(5px 5px 10px rgba(0, 0, 0, 0.3)); transition: transform 0.3s ease; }
.animal-container:hover .clickable-animal { transform: scale(1.05) translateY(-10px); }

/* 【新增】思考气泡样式 */
.thinking-bubble {
  position: absolute;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #ffffff;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 1em;
  font-weight: bold;
  color: #555;
  box-shadow: 0 3px 8px rgba(0,0,0,0.1);
  white-space: nowrap;
  animation: fadeIn 0.3s;
}
.thinking-bubble::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 10px solid #ffffff;
}

/* --- 【修改】动物位置微调 --- */
.hippo-position { bottom: 25%; left: 50%; transform: translateX(-50%); }
.hippo-position.is-chatting { bottom: 42%; transform: translateX(-50%) scale(1.1); }
.cat-position { bottom: 18%; left: 50%; transform: translateX(-50%) ; }
.cat-position.is-chatting { bottom: 41%; left: 50%; transform: translateX(-50%) scale(1.1); }
.rabbit-position { bottom: 15%; left: 50%; transform: translateX(-50%); }
.rabbit-position.is-chatting { bottom: 32%; left: 50%; transform: translateX(-50%) scale(1.1); }
.owl-position { top: 40%; left: 45%; transform: translateX(-50%); width: 150px !important; }
.owl-position.is-chatting { top: 20%; left: 45%; transform: translateX(-50%) scale(1.1); }
.panda-position { bottom: 22%; left: 50%; transform: translateX(-50%);}
.panda-position.is-chatting { bottom: 44%; left: 50%; transform: translateX(-50%) scale(1.1); }
.turtle-position { bottom: 22%; left: 45%; transform: translateX(-50%); width: 200px !important; }
.turtle-position.is-chatting { bottom: 37%; transform: translateX(-50%) scale(1.1); }

/* 问题提示样式 */
.prompt-suggestions { position: absolute; bottom: 10%; left: 50%; transform: translateX(-50%); display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; width: 90%; max-width: 700px; z-index: 20; }
.prompt-suggestions button { background-color: rgba(255, 255, 255, 0.9); border: 2px solid #fca311; color: #333; padding: 10px 15px; border-radius: 20px; font-size: 1em; font-weight: bold; cursor: pointer; box-shadow: 0 2px 5px rgba(0,0,0,0.1); transition: all 0.2s ease; }
.prompt-suggestions button:hover { background-color: #fca311; color: white; transform: translateY(-2px); }

/* 聊天区域样式 */
.chat-area { position: absolute; bottom: 5%; left: 50%; transform: translateX(-50%); background-color: rgba(255, 255, 255, 0.95); padding: 20px; border-radius: 20px; width: 90%; max-width: 600px; display: flex; flex-direction: column; align-items: center; box-shadow: 0 4px 20px rgba(0,0,0,0.15); animation: slideInUp 0.5s ease-out; }
.input-area { display: flex; gap: 10px; margin-bottom: 15px; width: 100%; }
.input-area input { flex-grow: 1; padding: 12px 15px; border: 2px solid #a8d8ea; border-radius: 30px; font-size: 1.1em; outline: none; }
.send-btn { background-color: #fca311; }
.mic-btn { background-color: #8ecae6; }
.input-area button { padding: 0 20px; color: white; border: none; border-radius: 30px; cursor: pointer; font-size: 1.1em; font-weight: bold; display: flex; align-items: center; justify-content: center; transition: background-color 0.2s; }
.mic-btn.is-listening { background-color: #e63946; animation: pulse 1.5s infinite; }
.chat-box { width: 100%; background: #f0f4f8; padding: 15px; border-radius: 10px; border: 1px solid #e0e5ea; height: 250px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
.chat-box p { margin: 0; padding: 10px 15px; border-radius: 18px; max-width: 80%; word-break: break-word; line-height: 1.5; display: flex; align-items: center; gap: 8px; }
/* 【修改】聊天气泡颜色 */
.chat-box p.user { background-color: #cce4f7; align-self: flex-end; border-bottom-right-radius: 4px; }
.chat-box p.animal { background-color: #ffffff; align-self: flex-start; border-bottom-left-radius: 4px; border: 1px solid #eee; }
.button-group { display: flex; gap: 15px; margin-top: 15px; }
.action-btn { padding: 10px 20px; font-size: 1em; background-color: #ffc40c; color: #333; border: none; border-radius: 20px; cursor: pointer; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); text-decoration: none; display: inline-block; font-weight: bold; }
.speak-btn { background: #a8d8ea; border: none; border-radius: 50%; width: 30px; height: 30px; padding: 0; display: flex; align-items: center; justify-content: center; cursor: pointer; color: white; flex-shrink: 0; }
.speak-btn:hover { background: #8ecae6; }

@keyframes slideInUp { from { transform: translateY(100%) translateX(-50%); opacity: 0; } to { transform: translateY(0) translateX(-50%); opacity: 1; } }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(230, 57, 70, 0.7); } 70% { box-shadow: 0 0 0 10px rgba(230, 57, 70, 0); } 100% { box-shadow: 0 0 0 0 rgba(230, 57, 70, 0); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

/* =================================== */
/* ===  响应式调整：针对手机屏幕  === */
/* =================================== */
@media (max-width: 767px) {

  /* 1. 动物在手机上变小一些 */
  .clickable-animal {
    width: clamp(180px, 40vw, 250px); /* 整体调小尺寸范围 */
  }

  /* 2. 聊天区域在手机上占据更多空间 */
  .chat-area {
    width: 95%; /* 宽度可以更宽一些 */
    padding: 15px; /* 内边距减小 */
    bottom: 3%; /* 离底部更近 */
  }

  /* 3. 【关键】聊天记录框高度自适应 */
  .chat-box {
    height: 35vh; /* 使用视口高度，避免溢出。可以根据实际情况调整 */
  }

  /* 4. 【关键】聊天时，动物上移更多，防止重叠 */
  .hippo-position.is-chatting { bottom: 58%; }
  .cat-position.is-chatting { bottom: 55%; }
  .rabbit-position.is-chatting { bottom: 50%; }
  .owl-position.is-chatting { top: 15%; width: 120px !important; }
  .panda-position.is-chatting { bottom: 60%; }
  .turtle-position.is-chatting { bottom: 55%; width: 150px !important;}
  /* (这里的百分比需要你实际测试微调) */

  /* 5. 问题提示按钮更紧凑 */
  .prompt-suggestions {
    bottom: 5%; /* 调整位置 */
    gap: 8px; /* 减小间距 */
  }
  .prompt-suggestions button {
    font-size: 0.85em; /* 减小字体 */
    padding: 8px 12px; /* 减小内边距 */
  }
  
  /* 6. 聊天输入框和按钮微调 */
  .input-area input,
  .input-area button {
    font-size: 1em;
  }

  .chat-box p {
    font-size: 0.95em;
  }
}

</style>
