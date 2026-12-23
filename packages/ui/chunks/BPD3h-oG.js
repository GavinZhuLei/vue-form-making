import{inject as e}from "vue";const o=Symbol("fm-sidebar");function t(){const r=e(o);if(!r)throw new Error("Sidebar 需要 SidebarProvider");return r;}export{o as SIDEBAR_CONTEXT,t as useSidebar};
