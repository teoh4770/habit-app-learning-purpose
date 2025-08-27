import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import HabitItem from '@/components/HabitItem.vue'

describe('HabitItem', () => {
  it('renders habit name and unchecked checkbox', () => {
    const habit =  {
      id: "abc",
      name: "habit 1",
      completed: false,
    };
    const index = 0;

    const wrapper = mount(HabitItem, {
      props: {
        habit,
        index,
      }
    });

    expect(wrapper.text()).toContain(habit.name);

    const checkboxWrapper = wrapper.find("input[type='checkbox']");
    expect(checkboxWrapper.exists()).toBe(true);
    expect(checkboxWrapper.element.checked).toBe(habit.completed);
  })

  it('emits toggle-habit event with correct values when checkbox', async () => {
    const habit = {
      id: "abc",
      name: "habit 1",
      completed: false,
    };
    const index = 0;

    const wrapper = mount(HabitItem, {
      props: {
        habit,
        index,
      }
    });

    const checkboxWrapper = wrapper.find("input[type='checkbox']");

    // Trigger the DOM event that the checkbox responds to
    // await checkboxWrapper.trigger('change');
    await checkboxWrapper.setValue(true);

    // check what custom events were emitted
    expect(wrapper.emitted()).toHaveProperty('toggle-habit');
    expect(wrapper.emitted('toggle-habit')[0]).toEqual([index, true]);

    await checkboxWrapper.setValue(false);
    expect(wrapper.emitted()).toHaveProperty('toggle-habit');
    expect(wrapper.emitted('toggle-habit')[1]).toEqual([index, false]);
  });

})

