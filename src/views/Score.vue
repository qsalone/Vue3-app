<template>
    <div>
         <h3>得分页</h3>
         <p>恭喜您获得了{{ score }}分</p>
         <button @click="back">返回首页</button>
    </div>
   

</template>
<script setup>
    import { useCounterStore } from '@/stores/counter'
    import { useRouter } from 'vue-router'
    const counter = useCounterStore()
    const router = useRouter()
    const score = counter.correctNum
    function back(){
        counter.resetQuiz()
        router.push('/')
    }
</script>