import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  // 题目列表，模拟后端题目数据
  const questionList = ref([
    { id: 1, title: '1+1等于几？', options: ['1', '2', '3'], answer: 1 },
    { id: 2, title: 'Vue3组合式API语法糖是？', options: ['script', 'script setup', 'options'], answer: 1 },
    { id: 3, title: 'Pinia替代Vuex核心优势？', options: ['更繁琐', '结构简洁', '必须mutations'], answer: 1 }
  ])

  // 当前题号，从0开始索引
  const currentIndex = ref(0)
  // 存储用户作答答案 {题号下标: 用户选择下标}
  const userAnswer = ref({}) 
  const totalCount = computed(() => questionList.value.length)
  const currentQuestion = computed(() => questionList.value[currentIndex.value])

  const correctNum = computed(() => {
    let count = 0
    Object.keys(userAnswer.value).forEach(key => {
      const idx = Number(key)
      if (userAnswer.value[key] === questionList.value[idx].answer) {
        count++
      }
    })
    count*=5
    return count
  })

  function nextQuestion() {
      currentIndex.value++
  }
  function selectAnswer(optIndex) {
    userAnswer.value[currentIndex.value] = optIndex
  }

  function resetQuiz() {
    currentIndex.value = 0
    userAnswer.value = {}
  }

  return {
    questionList,
    currentIndex,
    userAnswer,
    totalCount,
    currentQuestion,
    correctNum,
    nextQuestion,
    selectAnswer,
    resetQuiz
  }
})