import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import request from '@/config/request.js'

export const useCounterStore = defineStore('counter', () => {
  const questionList = ref([])
  // 当前题号，从0开始索引
  const currentIndex = ref(0)
  // 存储用户作答答案 {题号下标: 用户选择下标}
  const userAnswer = ref({}) 
  const totalCount = computed(() => questionList.value.length)
  const currentQuestion = computed(() => questionList.value[currentIndex.value])
  const loading = ref(false)
  const error = ref('')
  const progress = computed(() =>
    totalCount.value === 0 ? 0 : Math.round(((currentIndex.value + 1) / totalCount.value) * 100)
  )
  const correctNum = computed(() => {
    let count = 0
    Object.keys(userAnswer.value).forEach(key => {
      const idx = Number(key)
      if (questionList.value[idx] && userAnswer.value[key] === questionList.value[idx].answer) {
        count++
      }
    })
    count*=5
    return count
  })
  async function fetchQuestions() {
    if (questionList.value.length > 0) return   // 已经加载过就不重复请求

    loading.value = true
    error.value = ''
    try {
      questionList.value = await request({ url: '/data/questions.json' })
    } catch (e) {
      error.value = e.message || '题目加载失败'
    } finally {
      loading.value = false
    }
  }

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
    loading,
    error,
    totalCount,
    currentQuestion,
    progress,
    correctNum,
    fetchQuestions,
    nextQuestion,
    selectAnswer,
    resetQuiz
  }
})