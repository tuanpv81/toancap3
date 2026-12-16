function disk(fileName,snapshot,decode,install){
 const badge=$('diskStatus'),btn=$('connect'),write=$('write');
 let dir=null,last=null,busy=false,revision=0,flushed=0,timer;
 function say(msg,err=false){badge.textContent=msg;badge.style.color=err?'#a33922':'#135e57'}
 async function get(d){try{return await (await (await d.getFileHandle(fileName)).getFile()).text()}catch(e){if(e.name==='NotFoundError')return null;throw e}}
 function change(){if(!dir)return;revision++;say('Đang chờ ghi '+fileName+'…');clearTimeout(timer);timer=setTimeout(flush,400)}
 async function flush(){
 if(!dir||busy)return;
 busy=true;btn.disabled=write.disabled=true;
 try{
 do{
 let rev=revision,txt=JSON.stringify(snapshot(),null,2);
 if(await get(dir)!==last)throw Error('Tệp đã thay đổi ở nơi khác. Hãy sao lưu bản hiện tại rồi kết nối lại.');
 let h=await dir.getFileHandle(fileName,{create:true}),stream=await h.createWritable();
 try{await stream.write(txt);await stream.close()}catch(e){try{await stream.abort()}catch{}throw e}
 last=txt;flushed=rev
 }while(flushed!==revision);
 say('Đã ghi '+dir.name+'/'+fileName+' · '+new Date().toLocaleTimeString('vi-VN'))
 }catch(e){say('Chưa ghi JSON. '+e.message,true);dir=null;write.hidden=true;btn.textContent='Kết nối lại'}
 finally{busy=false;btn.disabled=write.disabled=false}
 }
 write.onclick=flush;
 btn.onclick=async()=>{
 if(!window.showDirectoryPicker){say('Trình duyệt chưa cho phép chọn thư mục. Dùng nút tải JSON để lưu.',true);return}
 if(busy||revision!==flushed&&dir)return;
 btn.disabled=write.disabled=true;
 try{
 let d=await window.showDirectoryPicker({mode:'readwrite',id:'toanthpt'});
 let raw=await get(d);
 if(raw!==null){
 let parsed=decode(JSON.parse(raw.replace(/^\uFEFF/,'')));
 if(!confirm('Đọc '+d.name+'/'+fileName+' để thay dữ liệu đang hiển thị và tự ghi các thay đổi tiếp theo? Chọn Hủy để giữ bản hiện tại.'))return;
 install(parsed);
 }else if(!confirm('Tạo '+d.name+'/'+fileName+' từ dữ liệu hiện tại và tự ghi khi chỉnh sửa?'))return;
 dir=d;last=raw;flushed=revision;write.hidden=false;btn.textContent='Đổi thư mục';
 if(raw===null){revision++;await flush()}else say('Đã đọc '+d.name+'/'+fileName+' · Tự ghi khi sửa')
 }catch(e){if(e.name!=='AbortError')say('Không kết nối được. '+e.message,true)}
 finally{btn.disabled=write.disabled=false}
 };
 window.addEventListener('beforeunload',e=>{if(busy||dir&&revision!==flushed){e.preventDefault();e.returnValue=''}});
 return change
}

