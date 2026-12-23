import "../styles/DLHgJNLz.css";import "@form-making/ui/base.css";/* empty css         */import{defineComponent as e,computed as l,openBlock as n,createElementBlock as s,normalizeClass as p,renderSlot as u}from "vue";import{cn as c}from "./PK_-QYxY.js";import{DISABLED_CONTROL_CLASS as i,INVALID_INPUT_GROUP_CLASS as d,CONTROL_BACKGROUND_CLASS as m}from "./DnfJfZb9.js";const x=/* @__PURE__ */e({name:"FmInputGroup",__name:"InputGroup",props:{class:{}},setup(o){const t=o,a=l(()=>c(// 容器: 统一边框 / 背景 / 圆角; 高度由内部控件决定 (items-center), textarea / block 时自动撑高.
"group/input-group relative flex w-full items-center rounded-md border border-control-border outline-none",m,"transition-[color,box-shadow] min-w-0",// textarea / block addon -> 自动高度 + 纵向排列.
"has-[>textarea]:h-auto has-[>textarea]:flex-col","has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:h-auto","has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:h-auto",// 焦点态: 控件 focus-visible 时整组换 border 颜色 (与独立 Input 一致, 不画 ring).
"has-[[data-slot=input-group-control]:focus-visible]:border-ring",// invalid 态由组内控件的 aria-invalid 驱动.
d,// 整组 disabled 灰显 (调用方挂 data-disabled="true").
i,// 暗色下 hover 背景反馈 (原独立 Input 控件自带, 统一后由壳承担).
"dark:hover:bg-input/50",t.class));return(r,h)=>(n(),s("div",{"data-slot":"input-group",role:"group",class:p(a.value)},[u(r.$slots,"default")],2));}});export{x as default};
