<template>
    <div class="item">
        <p v-if="counter.loading" class="tip">题目加载中…</p>

        <div v-else-if="counter.error" class="tip">
            <p>{{ counter.error }}</p>
            <button @click="counter.fetchQuestions">重新加载</button>
        </div>

        <p v-else-if="!counter.currentQuestion" class="tip">
            没有题目，<router-link to="/">返回首页</router-link>
        </p>

        <template v-else>
            <!-- 进度条 -->
            <div class="progress">
                <div class="bar" :style="{ width: counter.progress + '%' }"></div>
            </div>

            <h3>第 {{ counter.currentIndex + 1 }} / {{ counter.totalCount }} 题</h3>
            <p>{{ counter.currentQuestion.title }}</p>

            <ul>
                <li v-for="(answer, index) in counter.currentQuestion.options" :key="index">
                    <button @click="toggleSelect(index)"
                        :class="{ active: counter.userAnswer[counter.currentIndex] === index }">
                        {{ String.fromCharCode(65 + index) }}
                    </button>
                    {{ answer }}
                </li>
            </ul>

            <button @click="next">下一题</button>
        </template>
    </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCounterStore } from '@/stores/counter'
import { useRouter } from 'vue-router'

const router = useRouter()
const counter = useCounterStore()

// 直接访问或刷新 /item 时，store 是空的，这里再拉一次
onMounted(() => {
    counter.fetchQuestions()
})

function toggleSelect(idx) {
    const nowKey = counter.currentIndex
    if (counter.userAnswer[nowKey] === idx) {
        delete counter.userAnswer[nowKey]
    } else {
        counter.selectAnswer(idx)
    }
}

function next() {
    if (counter.userAnswer[counter.currentIndex] === undefined) {
        alert('还没有选择答案')
        return
    }
    if (counter.currentIndex < counter.totalCount - 1) {
        counter.nextQuestion()
    } else {
        router.push('/score')
    }
}
</script>

<style scoped>
.item {
    max-width: 500px;
    margin: 60px auto;
    padding: 0 20px;
}

.progress {
    height: 6px;
    background: #eee;
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 20px;
}

.bar {
    height: 100%;
    background: #409eff;
    transition: width 0.3s;
}

ul {
    list-style: none;
    padding: 0;
}

li {
    margin-bottom: 12px;
}

button.active {
    background: #409eff;
    color: #fff;
}

.tip {
    color: #666;
    font-size: 14px;
}
</style>