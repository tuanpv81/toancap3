const names=['Kiến thức','A · Bài học trên lớp','B · Củng cố','C · Chinh phục','Mở rộng','Dành cho giáo viên'];
const data=lesson.exercises.map(r=>[
  "part",
  "id",
  "level",
  "sign",
  "expression",
  "answer",
  "hint",
  "step",
  "reason",
  "choices",
  "correct"
].map(k=>r[k]));
let state={done:{},note:''},tab=0,filter='all',pending=false;
function lessonCheck(v){
if(!v||v.lesson===33||typeof v.note!=='string'||!v.done||typeof v.done!=='object'||Array.isArray(v.done)||Object.values(v.done).some(x=>typeof x!=='boolean'))throw Error('Sai bản sao Ca 27');
return v}
state=readLocal(state,lessonCheck);
let note=document.querySelector('textarea');note.value=state.note;note.oninput=()=>{state.note=note.value;save()};
$('clear').onclick=()=>{if(confirm('Xóa dấu hoàn thành và lựa chọn trắc nghiệm? Ghi chú vẫn được giữ.')){state={done:{},note:note.value};save();show()}};
function stats(){let done=data.filter(r=>state.done[r[0]+r[1]]).length;$('count').textContent=done+' / '+data.length+' ý đã làm';$('meter').max=data.length;$('meter').value=done;$('sub').textContent=[1,2,3].map((v,i)=>{let a=data.filter(x=>x[0]==v);return 'ABC'[i]+' · '+a.filter(x=>state.done[v+x[1]]).length+'/'+a.length}).join('　')}
const raw=String.raw;
function theory(){return '<section><h2>Trước khi tính, hãy dự đoán dấu</h2><p>Với x = −100, căn bậc hai của x² bằng 100 hay −100? Nếu thay x bằng một số âm nhỏ hơn nữa, em sẽ viết kết quả theo x thế nào?</p>'+detail('Kiểm tra dự đoán',formula(raw`√{x^2}=|x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases}`))+'<p class="tip">Khi x tiến tới +∞, ta xét các giá trị x dương đủ lớn. Khi x tiến tới −∞, ta xét các giá trị x âm có độ lớn đủ lớn. Với k nguyên dương, 1/xᵏ tiến tới 0 theo cả hai hướng.</p></section><div class="cols">'+
box('01 · Đa thức','<p>Đặt lũy thừa cao nhất ra ngoài. Kiểm tra dấu hệ số dẫn đầu và tính chẵn lẻ của số mũ.</p>'+formula(raw`\lim_{x→-∞}(x^3+3x+1)`)+detail('Xem ví dụ 1',formula(raw`x^3(1+3/x^2+1/x^3)→-∞`)+'<p>Ngoặc tiến tới 1. Tự làm tiếp bài 1c.</p>'))+
box('02 · Thương hai đa thức','<p>Chia tử và mẫu cho lũy thừa ứng với bậc của mẫu. Bậc tử thấp hơn cho giới hạn 0. Nếu bằng nhau, lấy tỉ số hệ số dẫn đầu. Nếu cao hơn, xét dấu.</p>'+detail('Xem ví dụ 3',formula(raw`\lim_{x→+∞}\frac{2x^2-2x+3}{1-x^2}=-2`)+ '<p>Chia cả tử và mẫu cho x². Làm tiếp bài 2c.</p>'))+
box('03 · Thương có căn','<p>Tách x² trong căn rồi dùng căn của x² bằng |x|. Kiểm tra mẫu sau khi chia có tiến về 0 không.</p>'+detail('Xem ví dụ 4',formula(raw`\lim_{x→-∞}\frac{√{x^2+1}}{1-x}=1`)+ '<p>Chia cho −x dương. Tử và mẫu mới đều tiến tới 1. Làm tiếp bài 4b.</p>'))+
box('04 · Hiệu hai đại lượng rất lớn','<p>Nếu các số hạng dẫn đầu triệt tiêu, thử nhân với biểu thức liên hợp. Không được kết luận ∞ − ∞ bằng 0.</p>'+detail('Xem ví dụ 5',formula(raw`\lim_{x→+∞}(√{x^2-2x+3}-x)=-1`)+ '<p>Nhân liên hợp, tử còn −2x + 3. Chia cả hai phần cho x, được −2/2. Làm tiếp bài 5b.</p>'))+'</div><section style="margin-top:16px"><div class="line"><span>Em đã sẵn sàng tự làm?</span><button class="active" onclick="go(1)">Bắt đầu phần A →</button></div></section>'}
function exercise(r){
let [part,id,level,sign,expr,result,hint,step,reason,opts,correct]=r,k=part+id;
let a=document.createElement('article'),q=sign==='y'?'Đưa về dạng f(sin u / u).'+formula('y='+expr):sign?formula('\\lim_{x→'+sign+'∞}'+(expr.startsWith('\\frac')?expr:'('+expr+')')):'<p>'+expr+'</p>';
let label=id.startsWith('Q')?'Trắc nghiệm · Câu '+id.slice(1):'Bài '+id;
a.className=state.done[k]?'done':'';
a.innerHTML='<div class="line"><strong>'+label+'</strong><span class="tag '+level+'">'+({C:'Cơ bản',T:'Tiêu chuẩn',N:'Nâng cao'})[level]+'</span></div>'+q+'<div class="choices"></div><output></output>'+detail('Gợi ý','<p>'+hint+'</p>')+detail('Lời giải và đáp án',formula(step)+'<p>'+reason+'</p><strong class="ans">'+(correct?'Chọn '+correct:'Kết quả')+'</strong>'+formula(result))+'<label><input type="checkbox" '+(state.done[k]?'checked':'')+'> Đã làm</label>';
let check=a.querySelector('input');check.onchange=()=>{state.done[k]=check.checked;a.classList.toggle('done',check.checked);save();stats();if(pending&&check.checked)show()};
if(opts){let choices=a.querySelector('.choices'),feedback=a.querySelector('output');
function mark(){[...choices.children].forEach((b,j)=>b.setAttribute('aria-pressed',state[k]==='ABCD'[j]));feedback.textContent=state[k]?(state[k]===correct?'Chính xác. Em hãy giải thích cách chọn.':'Chưa đúng. Hãy xem gợi ý rồi thử lại.') :''}
opts.split(';').forEach((x,j)=>{let b=document.createElement('button');b.innerHTML='ABCD'[j]+'. '+katex.renderToString(x.replaceAll('∞','\\infty ').replaceAll('→','\\to '));b.onclick=()=>{state[k]='ABCD'[j];mark();save()};choices.append(b)});mark()}
return a
}
function go(i){tab=i;filter='all';pending=false;show()}
function show(){
stats();let v=$('view');[...$('tabs').children].forEach((b,i)=>{b.className=i===tab?'on':'';b.setAttribute('aria-pressed',i===tab)});
if(tab===0){v.innerHTML=theory();return}
if(tab===4){
v.innerHTML='<section><h2>Một biểu thức, hai hướng đi</h2>'+formula(raw`f(x)=√{x^2+x}+x`)+'<p>Dự đoán điều gì xảy ra khi x = −t và x = t. Kéo thanh trượt để tăng t.</p><label for="slider">t = <b id="num"></b></label><input type="range" min="1" max="6" step="1" value="2" id="slider"><div class="cols"><div class="tip">x = −t<output id="neg"></output></div><div class="tip">x = t<output id="pos"></output></div></div>'+detail('Vì sao hai kết quả khác nhau?',formula(raw`√{t^2-t}-t=\frac{-1}{√{1-1/t}+1}→-\frac12`)+ '<p>Khi x âm, hai phần dẫn đầu triệt tiêu. Khi x dương, tổng lớn hơn x nên tiến tới +∞. Bảng số giúp dự đoán, phép biến đổi mới chứng minh kết quả.</p>')+'</section><section style="margin-top:14px"><h3>Kiểm tra cách nhận dạng trong tài liệu bổ sung</h3>'+formula(raw`g(x)=√{x^2+2x}+2x`)+ '<p>Trong ví dụ 3, cần làm rõ dấu khi x tiến tới −∞. Hai số hạng lần lượt tiến tới +∞ và −∞. Tách |x| ra ngoài cho thấy hệ số còn lại tiến tới 1 − 2 = −1, nên tổng tiến tới −∞. Theo chiều dương, tổng tiến tới +∞.</p></section>';
let calc=()=>{let t=10**Number($('slider').value);$('num').textContent=t.toLocaleString('vi-VN');$('neg').textContent='f(−t) ≈ '+(-1/(Math.sqrt(1-1/t)+1)).toLocaleString('vi-VN',{maximumFractionDigits:8});$('pos').textContent='f(t) ≈ '+(Math.sqrt(t*t+t)+t).toLocaleString('vi-VN',{maximumFractionDigits:5})};$('slider').oninput=calc;calc();return}
if(tab===5){v.innerHTML='<section><h2>Gợi ý tổ chức ca học</h2><p>Phân mức và lộ trình dưới đây là đề xuất sư phạm. Chọn theo lỗi quan sát được trong bài làm.</p><p class="tip">Khởi động trong 3 phút. Cho học sinh tính căn của (−5)² rồi dự đoán dấu của x³ và x⁴ khi x tiến tới −∞. Đợi học sinh tự giải thích trước khi gợi ý.</p></section><div class="cols">'+box('C · Củng cố nền','Trên lớp chọn A1c, A1d, A2a, A2c, A3a. Cho học sinh khoanh số mũ lớn nhất và tự nói lý do chọn dấu. Về nhà làm B1a, B1b và trắc nghiệm B câu 1.')+box('T · Kết hợp các bước','Chọn A3d, A4a, A4b, A5a. Yêu cầu giải thích vì sao cùng chia cho x nhưng trước căn lại đổi dấu. Giao B1c, B2a, B3a, B3b.')+box('N · Giải thích và mở rộng','Chọn A5d, B2b và phần Mở rộng. Hỏi khi nào hai số hạng dẫn đầu triệt tiêu. Giao C2a, C2b để luyện đổi biểu thức.')+box('Kiểm tra cuối ca','Dùng trắc nghiệm A câu 3 và câu 4. Nếu học sinh chọn đúng nhưng chưa giải thích được dấu, yêu cầu viết dòng biến đổi đầu tiên. Buổi sau dùng B câu 2 và câu 3 để kiểm tra lại.')+'</div><section style="margin-top:14px"><h3>Điểm cần lưu ý</h3>Phần C1 xét x tiến tới 0 từ hai phía. Phần C2 yêu cầu biến đổi biểu thức lượng giác. Hai bài này mở rộng ra ngoài dạng giới hạn tại vô cực. Tiến độ ghi nhận các ý tự đánh dấu, không phải điểm số.</section>';return}
v.innerHTML='<section><h2>'+names[tab]+'</h2><p>'+(tab===3?'Bài 1 xét giới hạn một bên tại 0. Bài 2 luyện biến đổi biểu thức lượng giác.':'Tính các giới hạn rồi chọn đáp án cho phần trắc nghiệm. Thử viết bước biến đổi đầu tiên trước khi mở gợi ý.')+'</p><div class="tools"><select aria-label="Lọc mức độ"><option value="all">Mọi mức độ</option><option value="C">C · Cơ bản</option><option value="T">T · Tiêu chuẩn</option><option value="N">N · Nâng cao</option></select><label><input type="checkbox"> Chỉ hiện ý chưa làm</label></div><small>Mức độ do người biên soạn đề xuất. Tích “Đã làm” để ghi tiến độ.</small></section>';
let sel=v.querySelector('select'),ch=v.querySelector('input');sel.value=filter;ch.checked=pending;sel.onchange=()=>{filter=sel.value;show()};ch.onchange=()=>{pending=ch.checked;show()};
let list=data.filter(r=>r[0]==tab&&(filter==='all'||r[2]===filter)&&(!pending||!state.done[r[0]+r[1]]));
if(!list.length)v.insertAdjacentHTML('beforeend','<p class="tip">Không còn ý nào phù hợp với bộ lọc.</p>');
for(let quiz of [false,true]){let group=list.filter(x=>x[1].startsWith('Q')===quiz);if(!group.length)continue;let title=document.createElement('h3');title.textContent=(quiz?'Trắc nghiệm':'Tự luận')+' · '+group.length+' ý';let grid=document.createElement('div');grid.className='cols';group.forEach(r=>grid.append(exercise(r)));v.append(title,grid)}
}
names.forEach((x,i)=>{let b=document.createElement('button');b.textContent=x;b.onclick=()=>go(i);$('tabs').append(b)});show()
const schedule=disk(lesson.progressFile,()=>state,lessonCheck,v=>{state=v;note.value=v.note;cacheLesson();show()});
$('offline').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download=lesson.progressFile;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)};
let restoreBtn=document.createElement('button');restoreBtn.textContent='Nhập tiến độ';$('sync').append(restoreBtn);
restoreBtn.onclick=()=>{let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{let v=lessonCheck(JSON.parse(await f.files[0].text()));if(confirm('Thay ghi chú và tiến độ Ca 27 bằng bản đã chọn?')){state=v;note.value=v.note;save();show()}}catch(e){alert(e.message)}};f.click()}
