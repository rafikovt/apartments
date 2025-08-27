<template>
  <section>
    <h1 class="apts__header">Квартиры</h1>

    <div class="apts__grid">
      <div>
        <div class="table-wrapper" role="region" aria-labelledby="caption">
          <table class="table" aria-describedby="caption">
            <thead>
              <tr>
                <th class="table__th">Планировка</th>
                <th class="table__th">
                  <button type="button" class="th-btn">
                    Квартира
                  </button>
                </th>
                <th class="table__th sortable" :class="{'active': ariaSort('area') !== 'none'}" :aria-sort="ariaSort('area') ">
                  <button type="button" class="th-btn" @click="setSort('area')">
                    S, м²
                    <SortButton :direction="ariaSort('area')"  />
                  </button>
                </th>
                <th class="table__th sortable" :class="{'active': ariaSort('floor') !== 'none'}" :aria-sort="ariaSort('floor')">
                  <button type="button" class="th-btn" @click="setSort('floor')">
                    Этаж
                    <SortButton :direction="ariaSort('floor')"  />
                  </button>
                </th>
                <th class="table__th sortable" :class="{'active': ariaSort('price') !== 'none'}" :aria-sort="ariaSort('price')">
                  <button type="button" class="th-btn" @click="setSort('price')">
                    Цена, ₽
                    <SortButton :direction="ariaSort('price')"  />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
            <template v-if="!items.length && !loading">
              <tr>
                <td class="table__td" colspan="5">Ничего не найдено</td>
              </tr>
            </template>
            <template v-else>
              <tr v-for="a in items" :key="a.id">
                <td class="table__td"><img :src="a.planImage" :alt="`Планировка ${a.rooms}-к`" class="table__img" /></td>
                <td class="table__td">{{ a.rooms }}‑комнатная №{{ a.number }}</td>
                <td class="table__td">{{ a.area }}</td>
                <td class="table__td">{{ a.floor }} из {{ a.floors }}</td>
                <td class="table__td">{{ a.price.toLocaleString('ru-RU') }}</td>
              </tr>
            </template>
            </tbody>
          </table>
        </div>

        <div style="margin:16px 0">
          <button class="btn more-btn" v-if="hasMore" :disabled="loading" @click="loadMore">
            {{ loading ? 'Загрузка…' : 'Показать ещё 20' }}
          </button>
        </div>
      </div>

      <ClientOnly>
        <FiltersPanel />
      </ClientOnly>
    </div>
  </section>
</template>

<script setup lang="ts">
import FiltersPanel from './FiltersPanel.vue'
import SortButton  from "./SortButton.vue";
import { storeToRefs } from 'pinia'
import { useApartmentsStore } from '~/stores/useApartmentsStore'

const store = useApartmentsStore()
const { items, hasMore, loading } = storeToRefs(store)
const sortKey = computed(() => store.sortKey)
const sortDir = computed(() => store.sortDir)

const loadMore = () => store.fetchMore()
const setSort = (k: any) => store.setSort(k)
const isActive = (k: any) => sortKey.value === k
const ariaSort = (k: any) => {
  if (sortKey.value !== k) return 'none'
  return sortDir.value === 'asc' ? 'ascending' : 'descending'
}

onMounted(() => {
  if (!items.value.length) store.fetchFirst()
})
</script>

<style scoped lang="scss">
.th-btn {
  appearance: none;
  background: none;
  border: 0;
  font: inherit;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  color: inherit;
}
.more-btn {
  border-radius: 25px;
}
.sort {
  width: 10px; height: 10px; display: inline-block; position: relative;
}

.sortable {
  &.active {
    color: #3EB57C;
  }
}
</style>
