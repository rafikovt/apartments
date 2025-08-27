<template>
  <aside class="apts__panel filters" aria-label="Фильтры">
    <div :disabled="locked" class="filters__fieldset">
      <div class="filters__group">
        <div class="filters__rooms" role="group" :aria-labelledby="'rooms-label'">
          <button v-for="r in [1,2,3,4]" :key="r" type="button"
                  :class="['filters__room', isActive(r) && 'filters__room--active']"
                  :aria-pressed="isActive(r)"
                  @click="toggleRoom(r as any)">{{ r }}к</button>
        </div>
      </div>

      <div class="filters__group">
        <label class="filters__label">Стоимость квартиры, ₽</label>
        <RangeSlider v-model="filters.price" :min="1000000" :max="50000000" :step="50000" :disabled="locked"
                     @change="apply" />
        <div class="filters__row">
          <span>от {{ filters.price[0].toLocaleString('ru-RU') }}</span>
          <span>до {{ filters.price[1].toLocaleString('ru-RU') }}</span>
        </div>
      </div>

      <div class="filters__group">
        <label class="filters__label">Площадь, м²</label>
        <RangeSlider v-model="filters.area" :min="20" :max="200" :step="1" :disabled="locked"
                     @change="apply" />
        <div class="filters__row">
          <span>от {{ filters.area[0] }}</span>
          <span>до {{ filters.area[1] }}</span>
        </div>
      </div>

      <div class="filters__group">
        <button type="button" class="btn btn--ghost" @click="reset" :disabled="locked">Сбросить параметры</button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import RangeSlider from './RangeSlider.vue'
import { storeToRefs } from 'pinia'
import { useApartmentsStore, Rooms } from '~/stores/useApartmentsStore'

const store = useApartmentsStore()
const { filters, locked } = storeToRefs(store)

function isActive(r: Rooms) {
  return filters.value.rooms.some(v => v === r)
}

function toggleRoom(r: Rooms) {
  if (locked.value) return
  const set = new Set(filters.value.rooms)
  set.has(r) ? set.delete(r) : set.add(r)
  filters.value.rooms = Array.from(set).length ? Array.from(set) as Rooms[] : [r]
  apply()
}

function apply() {
  store.fetchFirst()
}

function reset() {
  filters.value = { rooms: [2], price: [5_500_000, 18_900_000], area: [33, 123] }
  store.fetchFirst()
}
</script>

<style lang="scss">
.apts {
  &__panel {
    background:
        linear-gradient(135deg, rgba(174, 228, 178, 0.3) 0%, rgba(149, 208, 161, 0.3) 100%),
        #fff;;
    border-radius: 10px;
    padding: 16px;
    position: sticky;
    top: 0;
  }

  @media (min-width: $bp-md) {
    top: 24px;

    &__grid {
      grid-template-columns: 1fr 360px;
      align-items: start;
    }
  }
}

.filters {
  &__rooms {
    display: grid;
    grid-template-columns: repeat(4, minmax(0,1fr));
    gap: 16px;
    margin-bottom: 24px;
  }
  &__room {
    height: 44px;
    width: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #fff;
    cursor: pointer;
    border: none;
    font-size: inherit;
    transition: box-shadow 0.2s;
  }

  &__room:hover {
    box-shadow: 0 0 0 4px $color-green inset;
  }

  &__room--active {
    background: $color-green;
    color: #fff;
    box-shadow: 0 6px 20px 0 rgba(149, 208, 161, 1);
  }

  &__group {
    margin: 16px 0;
  }
  &__label {
    display:block;
    font-size: 14px;
    color: $color-muted;
    margin-bottom: 8px;
  }
  &__row {
    display:flex;
    justify-content:space-between;
    gap: 12px;
    align-items:center;
    font-size: 14px;
    color: $color-muted;
    margin-top: 8px;
  }
}
</style>
