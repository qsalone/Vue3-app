<template>
    <div class="home">
        <h3>欢乐星期五</h3>
        <button @click='start'>开始答题</button>
    </div>
</template>

<script setup>
    import { useRouter } from 'vue-router'
    import { useCounterStore } from '@/stores/counter';
    const counter = useCounterStore()
    const router = useRouter()
    function start(){
        router.push('/item') 
    }
</script>

<style>
    .home{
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
</style>