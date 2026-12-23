<script setup lang="ts">
defineOptions({ name: 'RepositoryLinks' })

// 图标路径来自 Simple Icons，使用本地 SVG 避免外部请求。
const repositories = [
  {
    name: 'GitHub',
    href: 'https://github.com/GavinZhuLei/vue-form-making',
    path: 'M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    name: 'Gitee',
    href: 'https://gitee.com/gavinzhulei/vue-form-making',
    path: 'M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.59.59 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z',
  },
]
</script>

<template>
  <span class="repository-links">
    <a
      v-for="repo in repositories"
      :key="repo.name"
      :href="repo.href"
      :aria-label="repo.name"
      :title="repo.name"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
        <path :d="repo.path" :fill="repo.name === 'Gitee' ? '#c71d23' : 'currentColor'" />
      </svg>
    </a>
  </span>
</template>

<style scoped>
.repository-links {
  display: inline-flex;
  flex: none;
  align-items: center;
  column-gap: inherit;
}

.repository-links a {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  color: var(--foreground);
}

.repository-links a:hover,
.repository-links a:focus-visible {
  background: var(--accent);
}
</style>
