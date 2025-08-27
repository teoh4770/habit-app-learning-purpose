import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import HabitItem from '@/components/HabitItem.vue'
import HabitsComponent from '@/components/HabitsComponent.vue'

describe('HabitsComponent', () => {
  it('renders 3 habit items by default', () => {
    const wrapper = mount(HabitsComponent);
    const habitItems = wrapper.findAllComponents(HabitItem);

    expect(habitItems.length).toBe(3);
  })

  it('listens to toggle-habit event and updates child props', async () => {
    const wrapper = mount(HabitsComponent);
    const habitItems = wrapper.findAllComponents(HabitItem);
    const habitItem = habitItems[0];

    // Make sure it starts as incomplete
    expect(habitItem.props().habit.completed).toBe(false);

    // Trigger the custom event with a new value
    await habitItem.vm.$emit('toggle-habit', 0, true);
    await wrapper.vm.$nextTick(); // Wait for the DOM to update

    // Check the completed state on the props that were passed back down
    expect(habitItem.props().habit.completed).toBe(true);
  });

  it('add a new habit to the habit list', async () => {
    const wrapper = mount(HabitsComponent);
    const nameInput = wrapper.find("input[name='name-input']");
    const form = wrapper.find("form");

    const initialHabitItemsAmount = wrapper.findAllComponents(HabitItem).length;

    await nameInput.setValue('A new habit');
    await form.trigger('submit');

    const updatedHabitList = wrapper.findAllComponents(HabitItem)
    expect(updatedHabitList.length).toBe(initialHabitItemsAmount + 1);
    expect(updatedHabitList[updatedHabitList.length-1].props().habit.name).toBe('A new habit');
  })
})

