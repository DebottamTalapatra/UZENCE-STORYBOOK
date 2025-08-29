import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as b}from"./iframe-S7L5QEK1.js";import{c as u,L as C}from"./loader-circle-DuoegXBy.js";import"./preload-helper-D9Z9MdNV.js";/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],V=u("eye-off",k);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],z=u("eye",_);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],M=u("x",I),$={sm:"px-2 py-1 text-sm",md:"px-3 py-2 text-base",lg:"px-4 py-3 text-lg"},y={filled:"bg-white border border-gray-300 focus:border-red-600",outlined:"bg-white border border-gray-300 focus:border-red-600",ghost:"bg-white border border-transparent focus:border-red-600"},p=({value:a="",onChange:t,label:s,placeholder:r,helperText:c,errorMessage:m,disabled:o=!1,invalid:f=!1,loading:d=!1,type:i="text",variant:g="outlined",size:w="md",clearable:T=!1,passwordToggle:x=!1})=>{const[h,j]=b.useState(!1),N=i==="password"&&x?h?"text":"password":i,E=`${`w-full rounded-md outline-none transition pr-10 text-red-600 font-bold ${$[w]}`} ${y[g]||y.outlined} ${f?"border-red-600 focus:border-red-600":""} ${o?"opacity-50 cursor-not-allowed":""}`;return e.jsxs("div",{className:"w-full flex flex-col gap-2",children:[s&&e.jsx("label",{className:"text-sm font-bold text-red-600",children:s}),e.jsxs("div",{className:"relative",children:[e.jsx("input",{type:N,value:a,onChange:t,placeholder:r,disabled:o,className:E}),e.jsxs("div",{className:"absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1",children:[d&&e.jsx(C,{className:"animate-spin text-red-600",size:18}),!d&&T&&a&&!o&&e.jsx("button",{type:"button",onClick:()=>t?.({target:{value:""}}),className:"text-red-600 hover:text-red-800",children:e.jsx(M,{size:18})}),!d&&i==="password"&&x&&e.jsx("button",{type:"button",onClick:()=>j(q=>!q),className:"text-red-600 hover:text-red-800",children:h?e.jsx(V,{size:18}):e.jsx(z,{size:18})})]})]}),f&&m?e.jsx("p",{className:"text-xs font-bold text-red-600",children:m}):c?e.jsx("p",{className:"text-xs font-bold text-red-600",children:c}):null]})};p.__docgenInfo={description:"",methods:[],displayName:"InputField",props:{value:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ChangeEvent",elements:[{name:"HTMLInputElement"}],raw:"ChangeEvent<HTMLInputElement>"},name:"e"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},type:{required:!1,tsType:{name:"union",raw:'"text" | "password" | "search"',elements:[{name:"literal",value:'"text"'},{name:"literal",value:'"password"'},{name:"literal",value:'"search"'}]},description:"",defaultValue:{value:'"text"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"filled" | "outlined" | "ghost"',elements:[{name:"literal",value:'"filled"'},{name:"literal",value:'"outlined"'},{name:"literal",value:'"ghost"'}]},description:"",defaultValue:{value:'"outlined"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},clearable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},passwordToggle:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const D={title:"Components/InputField",component:p},v=a=>{const[t,s]=b.useState(a.value||"");return e.jsx(p,{...a,value:t,onChange:r=>{s(r.target.value),a.onChange?.(r)}})},l={render:v,args:{label:"Name",placeholder:"Enter your name",helperText:"This is a helper text",variant:"outlined",size:"md"}},n={render:v,args:{label:"Password",placeholder:"Enter password",type:"password",passwordToggle:!0}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    label: "Name",
    placeholder: "Enter your name",
    helperText: "This is a helper text",
    variant: "outlined",
    size: "md"
  }
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    passwordToggle: true
  }
}`,...n.parameters?.docs?.source}}};const O=["Default","Password"];export{l as Default,n as Password,O as __namedExportsOrder,D as default};
