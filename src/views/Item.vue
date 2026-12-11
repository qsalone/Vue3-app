<template>
    <h3>答题页</h3>
    <div>
        <h4>第{{ counter.currentIndex+1 }}题</h4>
        <p>{{ counter.currentQuestion.title }}</p>
        <ul>
            <li v-for="(answer,index) in counter.currentQuestion.options":key='index'>
                <button @click="toggleSelect(index)":class="{ active: counter.userAnswer[counter.currentIndex] === index }">{{ String.fromCharCode(65 + index) }}</button>
                {{ answer }}</li>
        </ul>
        <button @click="next">下一题</button>
    </div>
</template>

<script setup>
    import { useCounterStore } from '@/stores/counter';
    import { useRouter } from 'vue-router'
    const router = useRouter()
    const counter = useCounterStore()
    function toggleSelect(idx) {
        const nowKey = counter.currentIndex
    // 如果当前已经选中这一项 → 取消（删掉属性）
        if (counter.userAnswer[nowKey] === idx) {
            delete counter.userAnswer[nowKey]
        } else {
            // 没选中 → 选中当前选项
            counter.selectAnswer(idx)
        }
    }

    function next(){
        if(counter.userAnswer[counter.currentIndex] != undefined){
            if(counter.currentIndex < counter.totalCount-1){
                counter.nextQuestion()
            }else{
                router.push('/score')
            }
        }else{
            alert('还没有填写答案呢')
        }
    }
</script>
<style>
  button.active {
  background: #409eff;
  color: #fff;
}
</style>