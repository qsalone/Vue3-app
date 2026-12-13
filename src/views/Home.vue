<template>
    <div class="home">
        <h3>欢乐星期五</h3>

        <!-- 加载中 -->
        <p v-if="counter.loading" class="tip">题目加载中…</p>

        <!-- 加载失败 -->
        <div v-else-if="counter.error" class="tip">
            <p>{{ counter.error }}</p>
            <button @click="counter.fetchQuestions">重新加载</button>
        </div>

        <!-- 加载成功 -->
        <template v-else>
            <p class="tip">共 {{ counter.totalCount }} 题，每题 5 分</p>
            <button :disabled="counter.totalCount === 0" @click="start">开始答题</button>
        </template>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCounterStore } from '@/stores/counter';
import { onMounted } from 'vue'
const counter = useCounterStore()
const router = useRouter()
onMounted(() => {
    counter.fetchQuestions()
})

function start() {
    router.push('/item')
}
</script>

<style>
.home {
    /* 水平居中 */
    max-width: 500px;
    margin: 120px auto 0;
    /* 左右留白，不会贴屏幕边缘 */
    padding: 0 20px;
    /* 内部元素竖着排列、居中对齐 */
    text-align: center;
}

/* 清除浏览器默认外边距 */
h3 {
    margin: 0 0 40px 0;
}

.tip {
    color: #666;
    font-size: 14px;
    margin-bottom: 16px;
}

button {
    padding: 8px 24px;
    cursor: pointer;
}

button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
}
</style>