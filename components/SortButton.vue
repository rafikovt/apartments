<template>
  <button class="sort-btn">
    <svg :class="{'active': direction === 'ascending'}" width="7" height="4" viewBox="0 0 7 4" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.4">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M4.03447 0.253496C3.8722 0.0898395 3.65794 2.7968e-07 3.42826 2.9976e-07C3.19914 3.1979e-07 2.98374 0.0898396 2.82262 0.253496L0.167524 3.01277C-0.0558768 3.2388 -0.0558768 3.60445 0.167524 3.83048C0.390353 4.05651 0.752023 4.05651 0.975423 3.83048L3.42826 1.27549L5.88167 3.83048C6.10507 4.05651 6.46617 4.05651 6.68957 3.83048C6.91297 3.60445 6.91297 3.2388 6.68957 3.01277L4.03447 0.253496Z" fill="currentColor"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M4.03447 0.253496C3.8722 0.0898395 3.65794 2.7968e-07 3.42826 2.9976e-07C3.19914 3.1979e-07 2.98374 0.0898396 2.82262 0.253496L0.167524 3.01277C-0.0558768 3.2388 -0.0558768 3.60445 0.167524 3.83048C0.390353 4.05651 0.752023 4.05651 0.975423 3.83048L3.42826 1.27549L5.88167 3.83048C6.10507 4.05651 6.46617 4.05651 6.68957 3.83048C6.91297 3.60445 6.91297 3.2388 6.68957 3.01277L4.03447 0.253496Z" fill="currentColor"/>
      </g>
    </svg>
    <svg :class="{'active': direction === 'descending'}" class="sort-btn-icon__btn" width="7" height="4" viewBox="0 0 7 4" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.4">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M2.82332 3.7465C2.98558 3.91016 3.19984 4 3.42953 4C3.65864 4 3.87404 3.91016 4.03517 3.7465L6.69026 0.987232C6.91366 0.761203 6.91366 0.395551 6.69026 0.169522C6.46743 -0.0565073 6.10577 -0.0565073 5.88236 0.169522L3.42953 2.72451L0.976121 0.169522C0.75272 -0.0565073 0.391623 -0.0565073 0.168222 0.169522C-0.0551788 0.395551 -0.0551788 0.761203 0.168222 0.987232L2.82332 3.7465Z" fill="currentColor"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M2.82332 3.7465C2.98558 3.91016 3.19984 4 3.42953 4C3.65864 4 3.87404 3.91016 4.03517 3.7465L6.69026 0.987232C6.91366 0.761203 6.91366 0.395551 6.69026 0.169522C6.46743 -0.0565073 6.10577 -0.0565073 5.88236 0.169522L3.42953 2.72451L0.976121 0.169522C0.75272 -0.0565073 0.391623 -0.0565073 0.168222 0.169522C-0.0551788 0.395551 -0.0551788 0.761203 0.168222 0.987232L2.82332 3.7465Z" fill="currentColor"/>
      </g>
    </svg>
  </button>
</template>

<script setup lang="ts">
interface Props {
  direction: 'ascending' | 'descending' | 'none'
}

const props = withDefaults(defineProps<Props>(), { direction: 'none',})
</script>

<style lang="scss">
.sort-btn {
  display: flex;
  flex-direction: column;
  gap: 2px;
  border: none;
  background: transparent;
  cursor: pointer;

  .active {
    color: #3EB57C;
  }
}
</style>