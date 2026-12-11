'use strict';
const root=document.documentElement, theme=document.getElementById('theme');
let saved;try{saved=localStorage.getItem('portfolio-theme')}catch(e){}
if(saved==='dark'||saved==='light')root.dataset.theme=saved;else if(window.matchMedia('(prefers-color-scheme: dark)').matches)root.dataset.theme='dark';
function updateTheme(){theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));theme.title=root.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme'}updateTheme();
theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('portfolio-theme',root.dataset.theme)}catch(e){}updateTheme()});
const menu=document.getElementById('menu'), nav=document.getElementById('navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const query=document.getElementById('query'),category=document.getElementById('category'),articles=[...document.querySelectorAll('.article')];document.getElementById('filters').hidden=false;
function filter(){const q=query.value.trim().toLowerCase();let n=0;articles.forEach(a=>{const visible=(!category.value||category.value===a.dataset.category)&&a.textContent.toLowerCase().includes(q);a.hidden=!visible;if(visible)n++});document.getElementById('count').textContent=`${n} of ${articles.length} articles`;document.getElementById('empty').hidden=n!==0}query.addEventListener('input',filter);category.addEventListener('change',filter);document.getElementById('reset').addEventListener('click',()=>{query.value='';category.value='';filter();query.focus()});filter();
