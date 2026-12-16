const $=id=>document.getElementById(id);
let path='';for(let s of [-1,1])for(let j=11;j<161;j++)path+=(j===11?'M':'L')+(165+s*j)+' '+(100-s*1000/j);$('curve').setAttribute('d',path);
const formula=x=>'<div class="math">'+katex.renderToString(x.replaceAll('∞','\\infty ').replaceAll('√','\\sqrt').replaceAll('→','\\to '),{displayMode:true})+'</div>';
function save(){schedule();cacheLesson()}
function cacheLesson(){try{localStorage.setItem(key,JSON.stringify(state));$('status').textContent='Đã lưu trên trình duyệt'}catch{$('status').textContent='Không lưu được · Hãy sao chép ghi chú'}}
function detail(t,x){return '<details><summary>'+t+'</summary>'+x+'</details>'}
function box(title,content){return '<article><h3>'+title+'</h3>'+content+'</article>'}

const lesson=window.LESSON_DATA;
if(!lesson)throw Error('Thiếu tệp .data.js');
const key=lesson.storageKey;
document.title='Ca '+lesson.number+' · '+lesson.title;
document.querySelector('h1').textContent=document.title;
document.querySelector('.hero p').textContent=lesson.intro;
function readLocal(base,check){
 try{const v=JSON.parse(localStorage.getItem(key));return v?check(v):base}
 catch(e){$('status').textContent='Không đọc được tiến độ cũ';return base}
}
