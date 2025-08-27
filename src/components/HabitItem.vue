<script setup>
import { computed } from 'vue'

/**
 * @typedef {Object} Habit
 * @property {string} id
 * @property {string} name
 * @property {boolean} completed
 */

const props = defineProps({
  /** @type {Habit} */
  habit: Object,
  index: Number,
})

const emit = defineEmits(['toggle-habit'])

const toggleModel = computed({
  get() {
    return props.habit.completed
  },
  set(value) {
    emit('toggle-habit', props.index, value)
  },
})
</script>

<template>
  <li>
    <div class="view">
      <label :for="`habit-${habit.id}`">
        <input type="checkbox" :name="`habit-${habit.id}`" :id="`habit-${habit.id}`" v-model="toggleModel" />
        <span>{{ habit.name }}</span>
      </label>
    </div>
  </li>
</template>

<style scoped></style>
