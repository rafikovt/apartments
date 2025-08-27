<template>
  <div :class="['range', disabled ? 'range--disabled' : '']">
    <div ref="el" class="range__track"></div>
    <div class="range__values" aria-hidden="true">
      <span>{{ modelValue[0].toLocaleString('ru-RU') }}</span>
      <span>{{ modelValue[1].toLocaleString('ru-RU') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import noUiSlider, { API } from 'nouislider'

interface Props {
  modelValue: [number, number]
  min: number
  max: number
  step?: number
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), { step: 1, disabled: false })
const emit = defineEmits<{
  (e:'update:modelValue', v:[number,number]):void
  (e:'change', v:[number,number]):void
}>()

const el = ref<HTMLElement | null>(null)
let api: API | null = null
let externalSet = false

onMounted(() => {
  if (!el.value) return
  api = noUiSlider.create(el.value as any, {
    start: props.modelValue,
    connect: true,
    step: props.step,
    range: { min: props.min, max: props.max },
    tooltips: false
  })
  api.on('update', (values: (string|number)[]) => {
    if (externalSet) return
    const v: [number, number] = [Number(values[0]), Number(values[1])]
    emit('update:modelValue', v)
  })
  api.on('set', (values: (string|number)[]) => {
    const v: [number, number] = [Number(values[0]), Number(values[1])]
    emit('change', v)
  })
})

watch(() => props.modelValue, (v) => {
  if (!api) return
  const current = api.get() as string[]
  const curr: [number, number] = [Number(current[0]), Number(current[1])]
  if (curr[0] === v[0] && curr[1] === v[1]) return
  externalSet = true
  api.set(v as any)
  setTimeout(() => { externalSet = false }, 0)
})

watch(() => props.disabled, (d) => {
  if (el.value) el.value.toggleAttribute('disabled', !!d)
})

onBeforeUnmount(() => { api?.destroy() })
</script>

<style scoped lang="scss">
.range {
  &__track {
    margin-top: 8px;
  }

  &__values {
    display:flex;
    justify-content:space-between;
    color:#6b7b88;
    font-size: 13px;
    margin-top: 6px;
  }

  &--disabled {
    opacity: .6;
    pointer-events: none;
  }
}
</style>
