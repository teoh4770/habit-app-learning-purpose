<script setup>
import HabitItem from '@/components/HabitItem.vue'
import { ref } from 'vue'

/**
 * @typedef {Object} Habit
 * @property {string} id
 * @property {string} name
 * @property {boolean} completed
 */

const habits = ref([
  {
    id: uuid(),
    name: "habit 1",
    completed: false,
  },
  {
    id: uuid(),
    name: "habit 2",
    completed: false,
  },
  {
    id: uuid(),
    name: "habit 3",
    completed: false,
  },
])

function uuid() {
  let uuid = ''
  for (let i = 0; i < 32; i++) {
    let random = (Math.random() * 16) | 0

    if (i === 8 || i === 12 || i === 16 || i === 20) uuid += '-'

    uuid += (i === 12 ? 4 : i === 16 ? (random & 3) | 8 : random).toString(16)
  }
  return uuid
}

/**
 * @param {string} value
 */
function addHabit(value) {
  habits.value.push({
    id: uuid(),
    name: value,
    completed: false,
  })
}

/**
 * @param {number} index
 * @param {boolean} value
 */
function toggleHabit(index, value) {
  habits.value[index].completed = value
}
</script>

<template>
  <main>
    <p>a list of habits</p>

    <ul class="habit-list">
      <HabitItem
        v-for="(habit, index) in habits"
        :key="habit.id"
        :habit="habit"
        :index="index"
        @toggle-habit="toggleHabit"
      />
    </ul>
  </main>
</template>

<style scoped></style>
