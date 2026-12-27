import{inject as o}from "vue";const t=Symbol("Pagination");function r(){const n=o(t);if(!n)throw new Error("分页原语需要放在 PaginationRoot 内");return n;}export{t as paginationKey,r as usePagination};
