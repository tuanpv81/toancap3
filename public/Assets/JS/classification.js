const topics=lesson.topics,names=['Phân loại','A · Bài học trên lớp','B · Củng cố','Kiến thức','Dành cho giáo viên']
const types=lesson.types.map(r=>[r.title,r.hint,r.formula]),rows=lesson.exercises.map(r=>[r.id,r.type,r.levels,r.title,r.formula,r.hint,r.answer,r.explanation]),group=d=>lesson.types[d-1].topic,code=d=>'D'+String(d).padStart(2,'0'),levels={C:'Cơ bản',T:'Tiêu chuẩn',N:'Nâng cao'}
let state={lesson:lesson.number,note:'',done:{}},tab=0,d=0,l='',pending=false
const tasks=rows.flatMap(r=>[...r[2]].map((_,i)=>r[0]+i))
function stats(){
let n=a=>a.filter(k=>state.done[k]).length
$('count').textContent=n(tasks)+' / '+tasks.length+' nhiệm vụ đã làm'
$('meter').max=tasks.length;$('meter').value=n(tasks)
$('sub').textContent=['A','B'].map(p=>p+' · '+n(tasks.filter(k=>k[0]==p))+'/'+tasks.filter(k=>k[0]==p).length).join('　')
}
function go(t,j=0){tab=t;d=+j;l='';pending=false;show()}
function openQ(k){go(k[0]=='A'?1:2);let el=$(k);el.scrollIntoView({block:'center'});el.focus({preventScroll:true})}
function overview(){
return '<h2>'+topics.length+' chuyên đề · '+types.length+' dạng toán · '+rows.length+' câu</h2><p>Chọn mã câu để xem gợi ý và theo dõi từng ý. Mỗi câu được xếp vào một dạng duy nhất.</p>'+topics.map((t,i)=>'<section><h2>0'+(i+1)+'　'+t+'</h2><div class="row head"><b>Dạng toán</b><b>A · Trên lớp</b><b>B · Củng cố</b></div>'+types.map(([title],j)=>group(j+1)!=i?'':'<div class="row"><strong>'+code(j+1)+'　'+title+'</strong>'+['A','B'].map(p=>'<div>'+(rows.filter(r=>r[1]==j+1&&r[0][0]==p).map(([k,,s])=>'<button class="'+([...s].every((_,z)=>state.done[k+z])?'active':'')+'" onclick="openQ(\''+k+'\')">'+k+'</button>').join(' ')||'—')+'</div>').join('')+'</div>').join('')+'</section>').join('')
}
function card([k,j,s,title,f,h,a,r]){
return '<article tabindex="-1" id="'+k+'"><small>'+code(j)+' · '+types[j-1][0]+'</small><h3>'+k+' · '+title+'</h3><div class="tools">'+[...s].map((x,i)=>'<label class="tag '+x+'" title="'+levels[x]+'"><input type="checkbox" '+(state.done[k+i]?'checked':'')+' onchange="state.done[\''+k+i+'\']=this.checked;save();stats();if(pending)show()"> '+(s.length==1?'Đã làm':'abcd'[i])+' · '+x+'</label>').join('')+'</div>'+detail('Gợi ý','<p>'+h+'</p>')+detail('Đáp án và cách kiểm tra','<strong class="ans">'+(s.length==4?[...a].join(' · '):a)+'</strong>'+formula(f)+'<p>'+r+'</p>')+'</article>'
}
function show(){
stats();[...$('tabs').children].forEach((b,i)=>{b.className=i===tab?'on':'';b.setAttribute('aria-pressed',tab===i)})
let v=$('view')
if(!tab){v.innerHTML=overview();return}
if(tab===3){v.innerHTML='<h2>Nhận diện dạng và chọn phương pháp</h2><div class="cols">'+types.map(([t,h,f],i)=>box(code(i+1)+' · '+t,h+formula(f)+(i===0?'Với uₙ → A và vₙ → B hữu hạn.':'')+'<div class="tools">'+rows.filter(r=>r[1]==i+1).map(([k])=>'<button onclick="openQ(\''+k+'\')">'+k+'</button>').join('')+'</div>')).join('')+'</div>';return}
if(tab===4){v.innerHTML='<section><h2>Giao bài theo chuyên đề</h2><p>Mức C, T, N là đề xuất cho từng ý. Hãy để học sinh nêu dạng toán và bước đầu tiên trước khi mở gợi ý.</p>'+topics.map((t,i)=>'<h3>'+t+'</h3>'+Object.entries(levels).map(([x,y])=>'<p><b>'+x+' · '+y+'</b>　'+rows.filter(r=>group(r[1])===i&&r[2].includes(x)).map(([k,,s])=>k+(s.length===1?'':[...s].map((c,z)=>c===x?'abcd'[z]:'').join(''))).join(', ')+'</p>').join('')).join('')+'</section>'+lesson.teachingNotes.map(x=>box(...x)).join('');return}
let part=tab===1?'A':'B',all=rows.filter(r=>r[0][0]==part),list=all.filter(([k,j,s])=>(!d||j==d)&&[...s].some((x,i)=>(!l||l===x)&&(!pending||!state.done[k+i])))
v.innerHTML='<section><h2>'+names[tab]+' · '+list.length+'/'+all.length+' câu</h2><small>Tra cứu theo số câu trong đề Ca 33. Tích từng ý đã làm. Bộ lọc giữ nguyên các câu có ý phù hợp.</small><div class="tools"><select aria-label="Dạng toán" onchange="d=+this.value;show()"><option value="0">Tất cả dạng toán</option>'+types.map(([t],i)=>all.some(r=>r[1]==i+1)?'<option value="'+(i+1)+'" '+(d==i+1?'selected':'')+'>'+code(i+1)+' · '+t+'</option>':'').join('')+'</select><select aria-label="Mức độ" onchange="l=this.value;show()"><option value="">Tất cả mức</option>'+Object.entries(levels).map(([x,y])=>'<option value="'+x+'" '+(l===x?'selected':'')+'>'+x+' · '+y+'</option>').join('')+'</select><label><input type="checkbox" '+(pending?'checked':'')+' onchange="pending=this.checked;show()"> Chưa làm</label></div></section><div class="cols">'+(list.map(card).join('')||'Không có câu phù hợp.')+'</div>'
}
$('clear').onclick=()=>{if(confirm('Xóa dấu hoàn thành? Ghi chú vẫn được giữ.')){state={lesson:lesson.number,done:{},note:note.value};save();show()}};
function lessonCheck(v){if(v?.lesson!==lesson.number||typeof v.note!=='string'||!v.done||typeof v.done!=='object'||Array.isArray(v.done)||Object.entries(v.done).some(([k,x])=>!tasks.includes(k)||typeof x!=='boolean'))throw Error('Sai bản sao Ca 33');return v}
state=readLocal(state,lessonCheck);
let note=document.querySelector('textarea');note.value=state.note;note.oninput=()=>{state.note=note.value;save()};
names.forEach((x,i)=>{let b=document.createElement('button');b.textContent=x;b.onclick=()=>go(i);$('tabs').append(b)});show()
const schedule=disk(lesson.progressFile,()=>state,lessonCheck,v=>{state=v;note.value=v.note;cacheLesson();show()});
$('offline').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download=lesson.progressFile;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)};
let restoreBtn=document.createElement('button');restoreBtn.textContent='Nhập tiến độ';$('sync').append(restoreBtn);
restoreBtn.onclick=()=>{let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{let v=lessonCheck(JSON.parse(await f.files[0].text()));if(confirm('Thay ghi chú và tiến độ Ca 33 bằng bản đã chọn?')){state=v;note.value=v.note;save();show()}}catch(e){alert(e.message)}};f.click()}
