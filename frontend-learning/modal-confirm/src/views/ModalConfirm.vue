<template>
  <div class="page" v-cloak>
    <header class="hero">
      <span class="tag">Day 2 · 组件通信</span>
      <h1>通用弹窗 Modal + Confirm</h1>
      <p>一个组件解决 90% 的「弹个框」需求：v-model 控制显隐，slot 决定内容，emits 把动作交回父组件。</p>
    </header>

    <main class="panel">
      <section class="demo">
        <div class="demo-head">
          <span class="num">1</span>
          <h3>基础弹窗（v-model 控制）</h3>
        </div>
        <p>最常用的一种。父组件只负责 <b>showBase</b> 这个布尔值，弹窗自己负责长什么样、怎么关。</p>
        <div class="code">
            &lt;base-modal v-model="showBase" title="基础弹窗"&gt;
                这里写内容，会塞进默认 slot
            &lt;/base-modal&gt;
        </div>
        <div class="demo-actions">
          <button 
            class="btn btn-primary" 
            @click="showBase = true">
            打开基础弹窗
          </button>
        </div>
      </section>

      <section class="demo">
        <div class="demo-head">
          <span class="num">2</span>
          <h3>自定义内容 + 自定义底部（slot）</h3>
        </div>
        <p>
          弹窗的「壳」是复用的，里面的表单每次都不一样 —— 这就是 slot 的用途：
          <b>结构由子组件定，内容由父组件填</b>。
        </p>
        <div class="code">
          &lt;base-modal v-model="showForm" title="填写你的信息"&gt;
          &lt;input v-model="form.name"&gt;            
          <span class="k">&lt;!-- 默认 slot --&gt;</span>
          &lt;template <span class="s">#footer</span>&gt; ... &lt;/template&gt;  
          <span class="k">&lt;!-- 具名 slot --&gt;</span>
          &lt;/base-modal&gt;
        </div>
        <div class="demo-actions">
          <button 
            class="btn btn-primary" 
            @click="showForm = true">
            打开表单弹窗
          </button>
        </div>
      </section>

      <section class="demo">
        <div class="demo-head">
          <span class="num">3</span>
          <h3>命令式调用 confirm()</h3>
        </div>
        <p>
          删东西之前想问一句「确定吗」，为这一个框去写一个 ref、再写一段模板太啰嗦。
          于是做成一个函数：调用就弹框，返回 Promise，<b>await 一下就能拿到 true / false</b>。
        </p>
        <div class="code">
          <span class="k">const</span> 
          ok = <span class="k">await</span> 
          confirm(<span class="s">'确定删除吗？'</span>);
          <span class="k">if</span> (ok) { <span class="k">/* 真正去删 */</span> }
        </div>
        <div class="demo-actions">
          <button class="btn btn-danger" @click="demoDelete">删除这条记录</button>
          <button class="btn btn-ghost" @click="openNativeDialog">对比：浏览器原生 confirm()</button>
        </div>
        <p v-if="lastAction" class="last-action">最近一次操作：{{ lastAction }}</p>
      </section>
    </main>

    <aside class="tip">
      <b>试着这样玩：</b>打开弹窗后按 ESC、点空白遮罩、点右上角 ×，三种方式都能关。
      关掉之后你会发现页面又能滚动了 —— 这是 watch 里还原 body 滚动状态的效果。
    </aside>
  </div>

  <BaseModal
    v-model="showBase"
    title="基础弹窗"
    @confirm="onBaseConfirm"
    @cancel="lastAction = '取消了基础弹窗'"
  >
    <p>这是一个最普通的弹窗。</p>
    <p class="modal-description">
      点「确定」会触发 <b>confirm</b> 事件，点「取消 / 遮罩 / ESC / ×」会触发 <b>cancel</b> 事件。
    </p>
  </BaseModal>

  <BaseModal
    v-model="showForm"
    title="填写你的信息"
    width="320px"
    @cancel="lastAction = '关闭了表单弹窗'"
  >
    <div class="field">
      <label for="name">你的称呼</label>
      <input id="name" v-model="form.name" type="text" placeholder="例如：小明">
    </div>
    <div class="field">
      <label for="email">邮箱</label>
      <input id="email" v-model="form.email" type="email" placeholder="例如：hi@example.com">
    </div>
    <template #footer>
      <button class="btn btn-ghost" @click="showForm = false">先不填</button>
      <button class="btn btn-primary" @click="submitForm">保存</button>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref } from 'vue'
import BaseModal from '../components/BaseModal.vue'
import { confirm } from '../utils/confirm.js'

const showBase = ref(false)
const showForm = ref(false)
const form = ref({name: '', email: ''})
const lastAction = ref('')

// 处理基础弹窗的 confirm 事件
function onBaseConfirm(){
  lastAction.value = `点了确定（${new Date().toLocaleTimeString('zh-CN')}）`
}

// 处理表单弹窗的保存按钮
function submitForm(){
  const name = form.value.name.trim()
  if(!name){
    lastAction.value = '请先填个称呼'
    return
  }
  lastAction.value = `保存成功：${name}`
  showForm.value = false
}

// 演示命令式调用 confirm()，返回 Promise
async function demoDelete(){
  const ok = await confirm('确定删除吗？删除后不可恢复。', {
    title: '删除确认',
    okText: '删除',
  })

  if(!ok){
    lastAction.value = '取消了删除'
    return
  }

  lastAction.value = '已删除（演示，没真删数据）'
}

// 演示浏览器原生 confirm()，返回 true / false
function openNativeDialog(){
  const ok = window.confirm('这是浏览器原生确认框，样式和按钮不能像自定义弹窗那样调整。')
  lastAction.value = ok ? '确认了浏览器原生对话框' : '取消了浏览器原生对话框'
}

</script>

<style>
[v-cloak] {
  display: none;
}

.page {
  width: 100%;
  max-width: 375px;
  min-height: 100vh;
  margin: 0 auto;
  background: #fff;
  box-shadow: 0 24px 80px rgba(31, 35, 41, 0.18);
  overflow: hidden;
}

.hero {
  padding: 22px 18px 20px;
  color: #fff;
  background: linear-gradient(135deg, #3b6ef5, #6f8fff);
}
.hero .tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  font-size: 12px;
}
.hero h1 {
  margin-top: 10px;
  font-size: 22px;
  font-weight: 600;
}
.hero p {
  margin-top: 8px;
  font-size: 13px;
  line-height: 1.7;
  opacity: 0.9;
}

.panel {
  background: #fff;
}
.demo {
  padding: 16px 18px;
  border-bottom: 1px solid #f2f3f5;
}
.demo:last-child {
  border-bottom: none;
}
.demo-head {
  display: flex;
  align-items: center;
  gap: 10px;
}
.num {
  display: grid;
  width: 22px;
  height: 22px;
  flex: none;
  place-items: center;
  border-radius: 50%;
  background: #eef2ff;
  color: #3b6ef5;
  font-size: 12px;
  font-weight: 600;
}
.demo h3 {
  font-size: 15px;
  font-weight: 600;
}
.demo p {
  margin-top: 8px;
  color: #646a73;
  font-size: 13px;
  line-height: 1.75;
}
.code {
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: #1f2329;
  color: #c9d1d9;
  font-family: ui-monospace, Consolas, Menlo, monospace;
  font-size: 11.5px;
  line-height: 1.75;
  white-space: pre-wrap;
  word-break: break-word;
}
.code .k {
  color: #ff9d6b;
}
.code .s {
  color: #7ee787;
}
.demo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
.last-action {
  margin-top: 10px;
  color: #3b6ef5 !important;
}
.tip {
  margin: 14px 14px 28px;
  padding: 14px 16px;
  border-radius: 12px;
  background: #f7f8fa;
  color: #646a73;
  font-size: 12.5px;
  line-height: 1.8;
}
.tip b {
  color: #1f2329;
}
.modal-description {
  margin-top: 8px;
}
</style>
