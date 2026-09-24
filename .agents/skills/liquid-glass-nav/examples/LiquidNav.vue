<template>
  <nav :class="['liquid-glass-nav', customClass]" :aria-label="ariaLabel">
    <div class="liquid-nav-track" ref="trackRef">
      <!-- Physical Sliding Indicator Pill -->
      <div
        v-if="indicatorStyle"
        class="liquid-sliding-indicator"
        :style="{
          left: `${indicatorStyle.left}px`,
          width: `${indicatorStyle.width}px`
        }"
        aria-hidden="true"
      />

      <!-- Tab Buttons -->
      <button
        v-for="item in items"
        :key="item.id"
        :ref="(el) => setItemRef(item.id, el as HTMLButtonElement | null)"
        type="button"
        role="tab"
        :aria-selected="item.id === modelValue"
        :class="['liquid-nav-item', { active: item.id === modelValue }]"
        @click="selectTab(item.id)"
      >
        <span class="liquid-icon-wrap">
          <slot :name="`icon-${item.id}`">
            <component :is="item.icon" v-if="item.icon" class="liquid-nav-svg" />
          </slot>
          <span v-if="item.hasPulse" class="liquid-pulse-dot" />
        </span>

        <span class="liquid-nav-text">{{ item.label }}</span>

        <span
          v-if="item.badge !== undefined && item.badge !== null"
          :class="['liquid-count-badge', { 'badge-active': item.id === modelValue }]"
        >
          {{ item.badge }}
        </span>
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue';

export interface NavItem {
  id: string;
  label: string;
  icon?: any;
  badge?: number | string;
  hasPulse?: boolean;
}

const props = withDefaults(
  defineProps<{
    items: NavItem[];
    modelValue: string;
    customClass?: string;
    ariaLabel?: string;
  }>(),
  {
    customClass: '',
    ariaLabel: 'Main Navigation',
  }
);

const emit = defineEmits<{
  (e: 'update:modelValue', id: string): void;
  (e: 'change', id: string): void;
}>();

const trackRef = ref<HTMLDivElement | null>(null);
const itemRefs = new Map<string, HTMLButtonElement>();
const indicatorStyle = ref<{ left: number; width: number } | null>(null);

const setItemRef = (id: string, el: HTMLButtonElement | null) => {
  if (el) itemRefs.set(id, el);
  else itemRefs.delete(id);
};

const updateIndicator = () => {
  const activeEl = itemRefs.get(props.modelValue);
  if (!activeEl) return;
  indicatorStyle.value = {
    left: activeEl.offsetLeft,
    width: activeEl.offsetWidth,
  };
};

const selectTab = (id: string) => {
  emit('update:modelValue', id);
  emit('change', id);
};

let resizeObserver: ResizeObserver | null = null;

watch(
  () => [props.modelValue, props.items],
  () => {
    nextTick(updateIndicator);
  },
  { deep: true }
);

onMounted(() => {
  nextTick(() => {
    updateIndicator();

    if (trackRef.value && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateIndicator);
      resizeObserver.observe(trackRef.value);
      itemRefs.forEach((el) => resizeObserver?.observe(el));
    }

    window.addEventListener('resize', updateIndicator);
  });
});

onUnmounted(() => {
  if (resizeObserver) resizeObserver.disconnect();
  window.removeEventListener('resize', updateIndicator);
});
</script>

<style scoped>
@import '../references/styles.css';
</style>
