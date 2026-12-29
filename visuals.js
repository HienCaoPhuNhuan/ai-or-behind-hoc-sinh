/* Automatic teaching figures for AI or BEHIND. Lesson illustrations for the student edition. */
(() => {
'use strict';
const article=document.querySelector('.prose'), lesson=document.querySelector('.lesson[data-lesson]');
if (!article || !lesson) return;
const num=Number(lesson.dataset.lesson), headings=Array.from(article.querySelectorAll('h2,h3'));
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x};
const put=(p,...children)=>{p.append(...children);return p};
const live=(cls='viz-feedback')=>{const x=el('div',cls);x.setAttribute('aria-live','off');return x};
const note=(text)=>el('div','viz-note',text);
const timelines=new WeakMap();
const val=(n,d=2)=>Number(n.toFixed(d)).toLocaleString('vi-VN',{maximumFractionDigits:d});
const group=(title)=>{const x=el('div','viz-controls');x.setAttribute('role','group');x.setAttribute('aria-label',title);return x};
const mount=(prefix,title,desc,build)=>{
 const h=headings.find(h=>h.textContent.trim().startsWith(prefix));
 if(!h){console.warn('Missing visualization anchor',num,prefix);return;}
 const box=el('section','viz-panel');box.setAttribute('aria-label',title);box.dataset.visual=prefix;
 const cap=el('div','viz-heading'),topline=el('div','viz-topline'),status=el('span','viz-auto-status','Tự động');put(topline,el('span','viz-eyebrow','MINH HỌA TỰ ĐỘNG'),status);put(cap,topline,el('h4','',title),el('p','viz-description',desc));
 const body=el('div','viz-stage');box.append(cap,body);
 try{build(body,box);}catch(err){console.error('Visualization failed',num,title,err);return;}
 const first=h.nextElementSibling;
 if(first?.tagName==='P'&&!first.classList.contains('question'))first.after(box);else h.after(box);
 const timeline=timelines.get(body);if(timeline){body.append(autoHint());startPlayer(body,box,status,timeline);}else console.error('Missing automatic timeline',num,title);
};
// All modules register exactly one deterministic sequence; there are no interactive playback controls.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const timeline=(root,frames,render,{delay=2300,target=null}={})=>{
 if(timelines.has(root))throw Error('Duplicate timeline');
 if(!Array.isArray(frames)||frames.length<2)throw Error('At least two frames required');
 timelines.set(root,{frames,render,delay,target});render(frames[0],0);
};
const range=(count)=>Array.from({length:count},(_,i)=>i);
const startPlayer=(root,box,status,spec)=>{
 let index=0,visible=false,timer=null,complete=false,leftAt=0;
 const {frames,render,delay}=spec, target=spec.target||root.firstElementChild||root;
 box.dataset.autoTotal=frames.length;
 const clear=()=>{if(timer!==null)clearTimeout(timer);timer=null};
 function frame(i){
  index=i;render(frames[i],i);box.dataset.autoStep=String(i+1);
  status.textContent=(i+1)+' / '+frames.length;
  status.setAttribute('aria-label','Trạng thái '+(i+1)+' trên '+frames.length);
  status.style.setProperty('--progress',(i+1)/frames.length*100+'%');
 }
 function sync(){
  clear();
  if(!visible||document.hidden){box.dataset.autoState=complete?'complete':'waiting';return}
  if(complete){box.dataset.autoState='complete';return}
  box.dataset.autoState='running';
  timer=setTimeout(()=>{
   timer=null;
   if(!visible||document.hidden)return;
   if(index<frames.length-1){frame(index+1);sync()}
   else{complete=true;box.dataset.autoState='complete';status.textContent='Hoàn tất · '+frames.length+'/'+frames.length}
  },motionPreference.matches?Math.max(2000,delay):delay)
 }
 function visibility(next){
  if(visible===next)return;
  visible=next;
  if(!next){leftAt=Date.now();clear();box.dataset.autoState=complete?'complete':'waiting';return}
  if(complete&&Date.now()-leftAt>=650){complete=false;frame(0)}
  sync()
 }
 frame(0);box.dataset.autoState='waiting';
 if('IntersectionObserver' in window){
  const obs=new IntersectionObserver(entries=>{
   const e=entries[entries.length-1];visibility(e.isIntersecting&&e.intersectionRatio>=.25)
  },{threshold:[0,.25]});obs.observe(target)
 }else{visibility(true)}
 document.addEventListener('visibilitychange',sync);
 // Reduced motion removes CSS transitions; educational states still update discretely.
};
const autoHint=()=>{const hint=el('div','viz-auto-hint');hint.append(el('span','viz-auto-indicator',''),el('span','','Tự động trình diễn khi xuất hiện. Cuộn ra rồi quay lại để xem lại.'));return hint};
const choose=(root,items,callback,aria='Các trạng thái minh họa',options={})=>{
 const row=group(aria),labels=items.map(t=>el('span','viz-choice',t));row.append(...labels);
 function select(i){labels.forEach((b,j)=>{b.classList.toggle('is-active',i===j);if(i===j)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});callback(i)}
 if(options.auto!==false)timeline(root,range(items.length),select,{delay:options.delay||2400,target:row});
 return {row,select,labels};
};
const stepper=(root,steps,{loopLabel='',footer='',delay=2350}={})=>{
 const track=el('div','viz-step-track');track.style.setProperty('--steps',steps.length);
 const details=live(),stage=el('div','viz-step-stage');
 const nodes=steps.map((s,i)=>{const b=el('div','viz-step');put(b,el('span','viz-step-number',String(i+1)),el('span','viz-step-label',s[0]));track.append(b);return b});
 function render(i){nodes.forEach((b,j)=>{b.classList.toggle('is-past',j<i);b.classList.toggle('is-active',i===j);if(i===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});details.replaceChildren(el('strong','',steps[i][0]),el('p','',steps[i][1]));}
 stage.append(track);if(loopLabel)stage.append(el('div','viz-loop-caption',loopLabel));root.append(stage,details);if(footer)root.append(note(footer));
 timeline(root,range(steps.length),render,{delay,target:track});
};
const bars=(items,max,unit='',label='Biểu đồ thanh')=>{
 const graph=el('div','viz-bars');graph.setAttribute('role','group');graph.setAttribute('aria-label',label);
 const rows=items.map(([name,value])=>{const row=el('div','viz-bar-row'),track=el('div','viz-bar-track'),fill=el('div','viz-bar-fill'),number=el('span','viz-bar-value');track.append(fill);row.append(el('span','viz-bar-label',name),track,number);graph.append(row);return {row,fill,number}});
 const scale=el('div','viz-bar-scale');scale.append(el('span','', '0 '+unit),el('span','',val(max/2)+' '+unit),el('span','',val(max)+' '+unit));graph.append(scale);
 function update(values,highlight=-1){rows.forEach((r,i)=>{r.fill.style.width=Math.max(0,Math.min(100,values[i]/max*100))+'%';r.row.classList.toggle('is-selected',i===highlight);r.number.textContent=val(values[i])+(unit?' '+unit:'');r.fill.setAttribute('aria-hidden','true')})}
 update(items.map(x=>x[1]));
 return {graph,update};
};
const flow=(items)=>{const row=el('div','viz-flow');items.forEach((s,i)=>{if(i)row.append(el('div','viz-arrow','→'));const cell=el('div','viz-flow-node');put(cell,el('strong','',s[0]),el('span','',s[1]));row.append(cell)});return row};
const meter=(label,min,max,value)=>{
 const wrap=el('div','viz-meter'),header=el('div','viz-meter-head'),out=el('span','viz-meter-value',val(value)),track=el('div','viz-meter-track'),fill=el('div','viz-meter-fill');
 track.append(fill);header.append(el('span','',label),out);wrap.append(header,track);track.setAttribute('role','meter');track.setAttribute('aria-label',label);track.setAttribute('aria-valuemin',String(min));track.setAttribute('aria-valuemax',String(max));
 const m={wrap,out,track,fill,value,min,max};setMeter(m,value);return m
};
const setMeter=(m,n)=>{m.value=n;m.out.textContent=val(n);m.fill.style.width=Math.max(0,Math.min(100,(n-m.min)/(m.max-m.min)*100))+'%';m.track.setAttribute('aria-valuenow',String(n));m.track.setAttribute('aria-valuetext',val(n))};
const pair=(left,right)=>put(el('div','viz-pair'),left,right);
const card=(title,content,cls='')=>put(el('div','viz-mini '+cls),el('strong','',title),el('div','viz-mini-body',content));
const boxText=(label,text)=>put(el('div','viz-output'),el('span','viz-output-label',label),el('div','viz-output-text',text));

if(num===1){
mount('2.4.','AI, ML, DL: phạm vi và chức năng','Sơ đồ lần lượt làm nổi bật từng vùng để phân biệt họ phương pháp và mục đích tạo sinh.',root=>{
 const wrap=el('div','viz-nesting-wrap'),outer=el('div','viz-nest viz-nest-ai'),mid=el('div','viz-nest viz-nest-ml'),inner=el('div','viz-nest viz-nest-dl');
 const info=live(), text=[['AI','Lĩnh vực rộng: gồm học máy và phương pháp khác, kể cả hệ thống dựa trên quy tắc.'],['ML','Một họ phương pháp học mẫu từ dữ liệu. Không phải mô hình ML nào cũng dùng mạng nhiều tầng.'],['DL','Nhánh ML sử dụng mạng nơ-ron nhiều tầng. Có cả tác vụ phân loại và tạo sinh.'],['GenAI','Tạo nội dung mới là chức năng/mục tiêu; nhiều GenAI hiện đại dùng DL, nhưng tạo sinh không đồng nhất với DL.']];
 const nodes=text.map(v=>el('span','viz-nest-label',v[0]));
 outer.append(nodes[0],el('div','viz-nest-side','Phương pháp khác'));mid.append(nodes[1],el('div','viz-nest-side','Học từ dữ liệu'));inner.append(nodes[2],el('span','viz-nest-side','Mạng nhiều tầng'));
 mid.append(inner);outer.append(mid);const gene=el('div','viz-gen-side');gene.append(nodes[3],el('p','','Trục chức năng: sinh nội dung mới'),el('span','viz-relation','↖ nhiều mô hình hiện đại dùng DL'));
 wrap.append(outer,gene);root.append(wrap,info);
 function select(i){nodes.forEach((b,j)=>b.classList.toggle('is-active',j===i));info.replaceChildren(el('strong','',text[i][0]),el('p','',text[i][1]))}timeline(root,range(text.length),select,{target:wrap});
});
mount('3.1.','Một nhiệm vụ, một loại tác vụ','Theo dõi lần lượt các tác vụ trong dự án Trường học xanh, từ đầu vào đến kết quả.',root=>{
 const cases=[
 ['Phân loại','Ảnh rác','Mô hình phân loại','Nhãn: giấy / nhựa / kim loại','Nhận diện nhóm của một đầu vào, không sinh poster.'],
 ['Dự báo','Số liệu các tuần','Mô hình dự báo','Ước lượng tuần tới','Dự đoán giá trị chưa biết; phải kiểm tra sai số.'],
 ['Phân tích','Bảng khảo sát','Phân tích dữ liệu','Mối liên hệ/nhận xét','Mối liên hệ không tự chứng minh nguyên nhân.'],
 ['Tạo sinh','Mục tiêu tuyên truyền','Mô hình GenAI','Bản nháp poster','Sinh nội dung mới; không tự coi số liệu là thật.'],
 ['Tìm kiếm','Từ khóa','Truy xuất nguồn','Liên kết nguồn','Tìm tài liệu đáng tin cậy; đánh giá từng nguồn.']];
 const view=el('div'),chooseRow=choose(root,cases.map(x=>x[0]),i=>{let c=cases[i];view.replaceChildren(flow([['Đầu vào',c[1]],['Xử lý',c[2]],['Đầu ra',c[3]]]),note(c[4]))});
 root.append(chooseRow.row,view);chooseRow.select(0);
});
mount('4. Vì sao','Từ câu trả lời trôi chảy đến bằng chứng','Thử theo dõi một phát biểu giả lập về lượng rác ở trường.',root=>stepper(root,[
 ['Đầu ra AI','AI viết “Đã thu gom 350 kg rác tuần trước” dù chưa được cung cấp số liệu.'],
 ['Tách nhận định','Cần kiểm chứng: số 350 kg, phạm vi trường và tuần được nói đến.'],
 ['Tìm nguồn','Tìm sổ ghi hoặc bảng cân thực tế; không dùng lời AI làm chứng cứ.'],
 ['Kết luận','Nếu chưa có nguồn, bỏ con số hoặc ghi chưa xác minh; không công bố như sự thật.']
],{footer:'Ví dụ giả định, không phải số liệu thực tế của trường.'}));
}
if(num===2){
mount('2.2.','Nơ-ron tính đầu ra như thế nào?','Trọng số và đầu vào tự biến đổi; quan sát tổng có trọng số và hàm ReLU sau từng trường hợp.',root=>{
 const network=el('div','viz-neuron-network'),inputs=el('div','viz-neuron-inputs'),p1=el('div','viz-neuron-dot'),p2=el('div','viz-neuron-dot'),sum=el('div','viz-neuron-core'),out=el('div','viz-neuron-result');
 inputs.append(p1,p2);network.append(inputs,el('div','viz-neuron-links','→'),sum,el('div','viz-arrow','→'),out);
 const formula=live('viz-formula'), meters=el('div','viz-slider-grid'),caption=live();
 const ms=[meter('Đầu vào x₁',-3,5,2),meter('Đầu vào x₂',-3,5,3),meter('Trọng số w₁',-2,2,.5),meter('Trọng số w₂',-2,2,1),meter('Độ lệch b',-3,3,-1)];
 meters.append(...ms.map(m=>m.wrap));root.append(network,formula,meters,caption,note('Mô phỏng một đơn vị tính toán. Không phải toàn bộ kiến trúc LLM; b ở đây là độ lệch số học.'));
 const examples=[[2,3,.5,1,-1,'Ví dụ gốc: ReLU giữ nguyên tổng dương.'],[4,3,.5,1,-1,'Tăng x₁ làm tổng tăng khi w₁ dương.'],[4,3,-.5,1,-1,'Đổi dấu w₁ làm đóng góp của x₁ trở thành âm.'],[4,3,-1,.5,-1,'Tổng âm: ReLU đưa đầu ra về 0.'],[2,3,.5,1,-1,'Trở về ví dụ gốc: kết quả 3.']];
 function render(v){const [x1,x2,w1,w2,b,desc]=v,z=x1*w1+x2*w2+b,y=Math.max(0,z);v.slice(0,5).forEach((n,i)=>setMeter(ms[i],n));p1.textContent='x₁ = '+val(x1)+' · w₁ = '+val(w1);p2.textContent='x₂ = '+val(x2)+' · w₂ = '+val(w2);sum.replaceChildren(el('small','','Tổng z'),el('strong','',val(z)));out.replaceChildren(el('small','','ReLU(z)'),el('strong','',val(y)));formula.textContent='z = '+val(x1)+' × '+val(w1)+' + '+val(x2)+' × '+val(w2)+' + ('+val(b)+') = '+val(z)+'; ReLU = max(0, z) = '+val(y);caption.textContent=desc}
 timeline(root,examples,render,{delay:2400,target:network});

});
mount('3. Huấn luyện','Huấn luyện khác suy luận','Hai đường đi dùng cùng mô hình, nhưng chỉ huấn luyện mới học/cập nhật tham số trong ví dụ này.',root=>{
 const view=el('div'),modes=[
 [['Dữ liệu có nhãn','Ảnh rác + nhãn'],['Dự đoán thử','Mô hình tính'],['So với nhãn','Đo sai khác'],['Cập nhật','Điều chỉnh tham số']],
 [['Ảnh mới','Chưa có nhãn'],['Mô hình đã học','Sử dụng tham số'],['Kết quả','Nhãn dự đoán']]];
 const c=choose(root,['Huấn luyện','Suy luận'],i=>{view.replaceChildren(flow(modes[i]),el('div','viz-loop-caption',i===0?'↶ Lặp theo dữ liệu để giảm sai khác.':'Không nhất thiết cập nhật trọng số.'),note(i===0?'Mục tiêu: cải thiện khả năng khái quát hóa, không chỉ nhớ ảnh đã gặp.':'Mục tiêu: dùng mô hình đã huấn luyện trên đầu vào mới.'))},'Chế độ mô hình',{auto:true,delay:2600});
 root.append(c.row,view);c.select(0);
});
mount('4.2.','Xác suất token tiếp theo','Xem phân bố xác suất giả lập và các token có thể được nối vào ngữ cảnh.',root=>{
 const chart=bars([['trường',60],['thư viện',25],['sân',15]],100,'%','Xác suất token giả lập');
 const text=el('div','viz-token-context'),summary=live(),names=['trường','thư viện','sân'],prob=[60,25,15];
 root.append(text,chart.graph,summary,note('Xác suất 60%, 25%, 15% là số nhân tạo trong bài. Xác suất token không phải xác suất một phát biểu đúng sự thật.'));
 function render(i){text.replaceChildren(el('span','','Hôm nay em đến'),el('strong','viz-token',i<0?'…':names[i]));chart.update(prob,i);summary.textContent=i<0?'Phân bố ứng viên: tổng xác suất là 100%.':'Một kết quả lấy mẫu có thể là “'+names[i]+'” ('+prob[i]+'%). Mô hình thật sẽ tính phân bố mới sau khi nối token.'}
 timeline(root,[-1,0,1,2,0],render,{delay:2100,target:text});

});
mount('4.3.','Attention: thông tin nào liên quan?','Từng cụm từ được làm nổi bật cùng các phần ngữ cảnh có thể liên quan (mô phỏng định tính).',root=>{
 const words=['Lan','đặt','chiếc ô','ở lớp','vì','trời mưa','sau giờ học','bạn ấy','lấy nó.'],links={0:[2,3,7],2:[0,5,8],5:[2,4],7:[0,6,8],8:[2,7]}, explanations={0:'“Lan” liên hệ đến hành động và đại từ “bạn ấy”.',2:'“Chiếc ô” có thể liên quan đến trời mưa và đại từ “nó”.',5:'“Trời mưa” cung cấp ngữ cảnh giải thích việc có ô.',7:'“Bạn ấy” có thể chỉ Lan trong ngữ cảnh này.',8:'“Nó” có thể liên quan đến chiếc ô, nhờ ngữ cảnh.'};
 const strip=el('div','viz-token-strip'),details=live();
 const tokens=words.map(w=>{const b=el('span','viz-token-word',w);strip.append(b);return b});
 root.append(strip,details,note('Minh họa quan hệ ngữ cảnh bằng ngôn ngữ tự nhiên, không phải trọng số attention đo từ Transformer thật.'));
 function render(i){tokens.forEach((b,j)=>{b.classList.toggle('is-active',i===j);b.classList.toggle('is-related',(links[i]||[]).includes(j))});details.replaceChildren(el('strong','','Cụm đang xét: '+words[i]),el('p','',explanations[i]||'Vị trí và các cụm xung quanh giúp mô hình xây dựng biểu diễn; các liên hệ không cố định.'))}
 timeline(root,[0,2,5,7,8],render,{delay:2200,target:strip});
});
mount('5.2.','Diffusion: từ nhiễu đến ảnh có cấu trúc','Quan sát chuỗi giảm nhiễu tự động tạo dần hình núi.',root=>{
 const visual=el('div','viz-diffusion'),canvas=el('canvas','viz-pixel-canvas');canvas.width=48;canvas.height=36;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Mô phỏng hình phong cảnh được tạo dần từ nhiễu');
 const ctx=canvas.getContext('2d'),desc=live(),phases=['Nhiễu ngẫu nhiên','Dấu hiệu bố cục','Hình dạng lớn','Chi tiết dần hiện','Ảnh có cấu trúc','Kết thúc mô phỏng'];let phase=0;
 const rng=(i)=>{let t=Math.sin(i*12.9898+78.233)*43758.5453;return t-Math.floor(t)};
 const level=meter('Bước mô phỏng',0,5,0);
 visual.append(canvas,desc);root.append(visual,level.wrap,note('Mô phỏng nội suy từ nhiễu sang mẫu pixel cố định, không chạy mô hình diffusion thật; giúp quan sát ý tưởng giảm nhiễu theo bước.'));
 function render(s){phase=Math.min(5,s);setMeter(level,phase);const noise=[1,.78,.54,.34,.14,0][phase];for(let y=0;y<36;y++)for(let x=0;x<48;x++){
  const h1=21-Math.max(0,16-Math.abs(x-15)*1.05),h2=24-Math.max(0,19-Math.abs(x-34)*.92);
  let c=y>27?[37,91,79]:y>h1&&x<31?[59,103,118]:y>h2?[84,137,136]:[189,222,230];
  if((x-37)**2+(y-8)**2<17)c=[252,213,126];
  const i=y*48+x,rand=[rng(i*3),rng(i*3+1),rng(i*3+2)].map(z=>z*255);
  const rgb=c.map((v,j)=>Math.round(v*(1-noise)+rand[j]*noise));
  ctx.fillStyle='rgb('+rgb.join(',')+')';ctx.fillRect(x,y,1,1);
 }desc.replaceChildren(el('strong','',phases[phase]),el('p','','Bước '+phase+'/5 · '+(phase===5?'Mẫu minh họa hoàn chỉnh.':'Nhiễu mô phỏng còn '+Math.round(noise*100)+'%.')))}
 timeline(root,range(6),render,{delay:1100,target:canvas});
});
mount('5.3.','GAN: hai mạng đối kháng','Theo dõi mẫu tổng hợp và dữ liệu thật đi đến cùng bộ phân biệt.',root=>{
 const diagram=el('div','viz-gan');const gen=flow([['Vector tiềm ẩn','Đầu vào giả lập'],['Generator','Tạo mẫu'],['Mẫu tổng hợp','G(z)']]);const real=el('div','viz-real-stream','Dữ liệu thực ───────────────→');const disc=el('div','viz-discriminator');disc.append(el('strong','','Discriminator'),el('span','','Phân biệt thật / tổng hợp'));
 diagram.append(gen,real,disc);root.append(diagram);
 const out=live();const c=choose(root,['Tạo mẫu','Phân biệt','Cập nhật','Khi sử dụng'],i=>{diagram.dataset.phase=i;const a=[['Generator tạo mẫu','Từ vector tiềm ẩn, bộ sinh tạo ra một mẫu tổng hợp.'],['Discriminator đánh giá','Nhận mẫu thực và mẫu tổng hợp; học phân biệt hai nguồn.'],['Tín hiệu học','Bộ sinh và bộ phân biệt được tối ưu theo mục tiêu đối kháng.'],['Sinh mẫu mới','Khi đã huấn luyện, chỉ cần generator trong nhiều tình huống.']][i];out.replaceChildren(el('strong','',a[0]),el('p','',a[1]));},'Giai đoạn GAN',{auto:true,delay:1650});
 root.append(c.row,out);c.select(0);
});
mount('5.4.','VAE: biểu diễn tiềm ẩn','Điểm lấy mẫu z tự di chuyển; decoder giả lập tạo những biến thể hình học.',root=>{
 const layout=el('div','viz-vae-layout'),latent=el('div','viz-latent'),dot=el('span','viz-latent-dot'),shape=el('div','viz-vae-shape'),sample=el('div','viz-vae-sample');
 latent.append(el('span','viz-axis-left','z₂'),dot,el('span','viz-axis-bottom','z₁'));sample.append(shape);
 layout.append(card('Encoder','Ảnh → phân bố tiềm ẩn'),el('div','viz-arrow','→'),latent,el('div','viz-arrow','→'),put(el('div','viz-mini'),el('strong','','Decoder'),sample));
 const output=live(),s1=meter('z₁',-2,2,0),s2=meter('z₂',-2,2,0);root.append(layout,put(el('div','viz-slider-grid'),s1.wrap,s2.wrap),output,note('Đây là ánh xạ hình học do người soạn thiết kế, không phải VAE đã được huấn luyện.'));
 function render(v){const [x,y]=v;setMeter(s1,x);setMeter(s2,y);dot.style.left=(50+x*20)+'%';dot.style.top=(50-y*20)+'%';shape.style.borderRadius=(50-(x+2)*10)+'%';shape.style.background='hsl('+(170+y*45)+' 52% 44%)';shape.style.transform='rotate('+(y*13)+'deg)';output.textContent='Mẫu z = ('+val(x)+'; '+val(y)+') → decoder giả lập tạo biến thể.'}timeline(root,[[0,0],[-1,-1],[1,-1],[1.5,1.5],[-1.5,1.5],[0,0]],render,{delay:1700,target:layout});
});
}
if(num===3){
mount('2.2.','Bộ chuyển đổi đa phương thức','Các loại đầu vào lần lượt chuyển sang nhóm đầu ra phù hợp và tác vụ ví dụ.',root=>{
 const options=[
 ['Văn bản',['Văn bản','Tóm tắt'],['Hình ảnh','Tạo hình'],['Âm thanh','Tổng hợp giọng nói']],
 ['Hình ảnh',['Văn bản','Mô tả ảnh'],['Hình ảnh','Chỉnh ảnh (kèm yêu cầu)']],
 ['Âm thanh',['Văn bản','Nhận dạng lời nói']],
 ['Video',['Văn bản','Tóm tắt/phụ đề'],['Video','Chỉnh sửa theo yêu cầu']]];
 const route=el('div','viz-router'), c=choose(root,options.map(o=>o[0]),i=>{const o=options[i];route.replaceChildren(card('Đầu vào',o[0]),el('div','viz-arrow','→'),card('Công cụ phù hợp','Xử lý phương thức'),el('div','viz-arrow','→'),put(el('div','viz-router-outputs'),...o.slice(1).map(v=>card(v[0],v[1]))))});
 root.append(c.row,route,note('Ví dụ về các chuyển đổi có thể có. Công cụ nhận ảnh không nhất thiết sinh được ảnh hoặc video.'));c.select(0);
});
mount('3.2.','Tùy chỉnh trợ lý: thay đổi ở đâu?','Các cách tùy chỉnh lần lượt làm nổi bật lớp được tác động.',root=>{
 const layers=[['Ứng dụng / giao diện','Cách người dùng tương tác'],['Chỉ dẫn & ngữ cảnh','Vai trò, quy tắc, ví dụ, yêu cầu'],['Nguồn tham chiếu','Tài liệu được phép sử dụng'],['Mô hình nền','Tham số đã học']],data=[
 ['Chỉ dẫn',1,'Thay đổi yêu cầu và phong cách; không nhất thiết cập nhật tham số.'],['Tài liệu',2,'Bổ sung tài liệu để tham chiếu; vẫn phải kiểm tra độ chính xác.'],['Fine-tuning',3,'Một quy trình huấn luyện bổ sung có thể cập nhật tham số.']];
 const stack=el('div','viz-layer-stack'),ls=layers.map(v=>{const x=card(v[0],v[1]);stack.append(x);return x}),f=live();const c=choose(root,data.map(x=>x[0]),i=>{ls.forEach((x,j)=>x.classList.toggle('is-focus',j===data[i][1]));f.textContent=data[i][2]});
 root.append(c.row,stack,f);c.select(0);
});
mount('4.1.','Chọn công cụ theo nhiệm vụ','Đi qua các tiêu chí cần xét trước khi lựa chọn công cụ AI.',root=>stepper(root,[
 ['Xác định vấn đề','Em muốn tóm tắt, tạo ảnh, phân tích dữ liệu hay làm phụ đề?'],
 ['Xác định giới hạn','Xem quyền dữ liệu, chi phí, độ tuổi, định dạng, khả năng truy cập.'],
 ['So sánh công cụ','Đối chiếu phương thức đầu vào/đầu ra, chức năng và quyền riêng tư.'],
 ['Thử mẫu an toàn','Dùng dữ liệu giả lập hoặc được phép, không nhập thông tin cá nhân.'],
 ['Kiểm tra đầu ra','Sửa, đối chiếu nguồn hoặc đổi công cụ nếu cần.']
],{footer:'Không có công cụ tốt nhất cho mọi nhiệm vụ. Không nhập dữ liệu cá nhân để thử.'}));
}
if(num===4){
mount('2.2.','Xây dựng prompt từ các thành phần','Các thành phần được bổ sung tự động để prompt ngày càng cụ thể.',root=>{
 const parts=[['Nhiệm vụ','Viết thông báo về buổi thu gom giấy.'],['Ngữ cảnh','Đối tượng đọc là học sinh THPT; hoạt động ở trường.'],['Yêu cầu','Tối đa 80 từ, giọng thân thiện, không tự thêm thời gian hay số liệu.'],['Định dạng','Gồm tiêu đề và 3 gạch đầu dòng.']];
 const choices=el('div','viz-check-list'),output=boxText('PROMPT KẾT HỢP',''),detail=live();
 const labels=parts.map(p=>{const label=el('span','viz-check');label.append(el('span','viz-check-mark','○'),el('span','',p[0]));choices.append(label);return label});
 root.append(choices,output,detail);
 function render(n){const chosen=parts.slice(0,n);labels.forEach((label,i)=>{label.classList.toggle('is-active',i<n);label.firstChild.textContent=i<n?'✓':'○'});$('.viz-output-text',output).textContent=chosen.map(x=>x[1]).join('\n');detail.textContent='Đã thêm '+n+'/4 thành phần trong ví dụ này. Cụ thể hơn có thể giúp giảm mơ hồ, nhưng vẫn cần kiểm tra đầu ra.'}
 timeline(root,[1,2,3,4],render,{delay:2400,target:choices});

});
mount('4.3.','Cùng dữ liệu, cách trình bày khác nhau','Chuyển cùng bộ số liệu giả lập từ văn bản sang bảng và biểu đồ.',root=>{
 const data=[['Thứ Hai',2],['Thứ Ba',5],['Thứ Tư',3]],view=el('div'),c=choose(root,['Văn bản','Bảng','Biểu đồ'],i=>{
 if(i===0)view.replaceChildren(boxText('VĂN BẢN','Khối lượng giấy thu được là 2 kg vào thứ Hai, 5 kg vào thứ Ba và 3 kg vào thứ Tư.'));
 else if(i===1){const t=el('table','viz-data-table'),head=el('thead'),tr=el('tr');tr.append(el('th','','Ngày'),el('th','','Khối lượng (kg)'));head.append(tr);const body=el('tbody');data.forEach(v=>{const r=el('tr');r.append(el('td','',v[0]),el('td','',String(v[1])));body.append(r)});t.append(head,body);view.replaceChildren(t);}
 else {
 const chart=el('div','viz-paper-chart');
 chart.innerHTML='<svg viewBox="0 0 360 200" width="100%" style="display:block;max-width:490px;margin:auto" role="img" aria-label="Khối lượng giấy thu gom theo ngày. Thứ Hai 2 kg, thứ Ba 5 kg, thứ Tư 3 kg."><g fill="currentColor" font-size="12"><text x="6" y="14">kg</text>'+
 [0,1,2,3,4,5,6].map(y=>'<path d="M32 '+(162-y*24)+'h314" stroke="currentColor" opacity=".2"/><text x="14" y="'+(166-y*24)+'">'+y+'</text>').join('')+
 data.map(([day,n],j)=>'<g transform="translate('+(85+103*j)+' 0)" text-anchor="middle"><rect x="-24" y="'+(162-n*24)+'" width="48" height="'+(n*24)+'" fill="#078277"/><text font-weight="700" y="'+(156-n*24)+'">'+n+'</text><text y="182">'+day+'</text></g>').join('')+'</g></svg>';
 view.replaceChildren(el('strong','','Khối lượng giấy thu gom theo ngày'),chart);
 }
 });
 root.append(c.row,view,note('Định dạng thay đổi, dữ liệu và đơn vị phải được bảo toàn: 2, 5, 3 kg từ thứ Hai đến thứ Tư.'));c.select(0);
});
mount('5.1.','Prompt ảnh: bố cục và mục đích','Bảng màu và bố cục tự thay đổi theo từng yêu cầu trên poster hình học mẫu.',root=>{
 const layout=el('div','viz-poster-layout'),poster=el('div','viz-poster'),sun=el('span','viz-poster-sun'),hill=el('span','viz-poster-hill'),title=el('div','viz-poster-title','TRƯỜNG HỌC XANH'),caption=el('div','viz-poster-caption','Giảm rác • tái sử dụng');poster.append(sun,hill,title,caption);
 const options=el('div','viz-poster-options'),out=boxText('PROMPT MÔ PHỎNG','');const palettes=['Xanh lá','Xanh biển','Ấm'],orient=['Dọc','Ngang'];
 let color=0,direction=0;
 const c1=choose(root,palettes,i=>{color=i;render()},'Bảng màu',{auto:false}),c2=choose(root,orient,i=>{direction=i;render()},'Tỉ lệ bố cục',{auto:false});
 options.append(el('strong','','Bảng màu'),c1.row,el('strong','','Bố cục'),c2.row);layout.append(poster,options);root.append(layout,out,note('Poster minh họa dựng bằng CSS có sẵn; không phải hình ảnh sinh từ mô hình AI.'));
 function render(){poster.dataset.palette=color;poster.dataset.direction=direction;$('.viz-output-text',out).textContent='Poster tuyên truyền trường học xanh; bảng màu '+palettes[color].toLowerCase()+', bố cục '+orient[direction].toLowerCase()+', tiêu đề rõ và không chứa thông tin cá nhân.'}
 timeline(root,[[0,0],[1,0],[2,0],[2,1],[1,1],[0,0]],v=>{c1.select(v[0]);c2.select(v[1])},{delay:1900,target:poster});
});
mount('6.2.','Nội suy khung hình','Khung trung gian tự thay đổi từ A đến B rồi trở về vị trí giữa hai khung gốc.',root=>{
 const row=el('div','viz-frames'),frames=[];
 ['Khung A','Khung trung gian','Khung B'].forEach((t,i)=>{const tile=el('div','viz-frame'),scene=el('div','viz-frame-scene'),ball=el('div','viz-frame-ball');scene.append(ball);tile.append(el('strong','',t),scene);row.append(tile);frames.push(ball)});
 const m=meter('Vị trí thời gian (%)',0,100,0),f=live();
 root.append(row,m.wrap,f,note('Mô phỏng nội suy vị trí tuyến tính của một vật thể; video thật có chuyển động phức tạp, che khuất và lỗi tạo ảnh.'));
 function render(n){setMeter(m,n);frames[0].style.left='12%';frames[1].style.left=(12+n*.76)+'%';frames[2].style.left='88%';f.textContent='Vị trí thời gian '+n+'%: khung giữa được ước lượng từ hai khung gốc.'}
 const samples=motionPreference.matches?[0,50,100,50]:[...range(21).map(i=>i*5),...range(10).map(i=>95-i*5)];
 timeline(root,samples,render,{delay:motionPreference.matches?2200:130,target:row});

});
}
if(num===5){
mount('2.3.','Vòng lặp tinh chỉnh prompt','Theo dõi từ yêu cầu đến đầu ra, phát hiện lỗi và điều chỉnh yêu cầu.',root=>stepper(root,[
 ['Prompt đầu','“Viết giới thiệu hoạt động đọc sách.”'],
 ['Đầu ra','Bản nháp quá dài và tự thêm ngày tổ chức.'],
 ['Đánh giá','Lỗi: chưa đúng độ dài, có thông tin chưa được cung cấp.'],
 ['Tinh chỉnh','Thêm 80 từ, đối tượng học sinh, không bịa ngày; yêu cầu định dạng.'],
 ['Kiểm tra lại','So với tiêu chí; nếu vẫn sai, tiếp tục điều chỉnh.']
],{loopLabel:'↶ Nếu chưa đạt tiêu chí, quay lại bước tinh chỉnh.',footer:'Ví dụ giả định, không phải phản hồi từ một mô hình thật.'}));
mount('3.1.','Bổ sung đúng dữ liệu vào prompt','Các dạng đầu vào lần lượt bổ sung thông tin và sửa yêu cầu ban đầu.',root=>{
 const list=[['Ví dụ mẫu','Nêu 1–2 mẫu thông báo đúng phong cách.','Hiểu mẫu mong muốn'],['Glossary','“GenAI” dịch là AI tạo sinh; “prompt” giữ nguyên.','Nhất quán thuật ngữ'],['Template','Tiêu đề / thời gian / địa điểm / lưu ý.','Giữ cấu trúc'],['Tài liệu','Đoạn thông báo đã được phép sử dụng.','Dựa trên nguồn'],['Hội thoại','Nhắc lại mục tiêu và ràng buộc đã thống nhất.','Giữ ngữ cảnh']];
 const view=el('div'),c=choose(root,list.map(x=>x[0]),i=>view.replaceChildren(flow([['Yêu cầu ban đầu','Viết thông báo'],['Bổ sung',list[i][1]],['Mục tiêu sửa',list[i][2]]]),note('Kiểm tra yêu cầu và đầu ra; đầu vào bổ sung không tự bảo đảm đúng.')));
 root.append(c.row,view);c.select(0);
});
mount('4.2.','Zero-shot và few-shot','Hai chế độ tự chuyển tiếp để quan sát khi nào ví dụ mẫu xuất hiện trong prompt.',root=>{
 const prompt=el('div','viz-prompt-demo'),out=live(),c=choose(root,['Zero-shot','Few-shot'],i=>{
 prompt.replaceChildren(boxText('NHIỆM VỤ','Phân loại câu phản hồi thành “Tích cực” hoặc “Cần cải thiện”.'));
 if(i===1)prompt.append(boxText('VÍ DỤ MẪU','“Bài học rõ ràng” → Tích cực\n“Cần giải thích thêm” → Cần cải thiện'));
 prompt.append(boxText('ĐẦU VÀO','“Sơ đồ khá dễ theo dõi.”'));
 out.textContent=i===1?'Few-shot cung cấp vài mẫu đúng định dạng. Đây không phải huấn luyện lại trọng số.':'Zero-shot chỉ yêu cầu nhiệm vụ, không đưa ví dụ giải sẵn.';
 });
 root.append(c.row,prompt,out);c.select(0);
});
mount('4.6.','Prompt chaining: chia nhiệm vụ thành các bước','Theo dõi từng bước tự chuyển tiếp; đầu ra của bước trước là đầu vào của bước sau.',root=>stepper(root,[
 ['Trích ý','Prompt 1: Từ tài liệu được phép, trích 3 ý chính. Đầu ra: danh sách ý.'],
 ['Lập dàn ý','Prompt 2: Dùng danh sách 3 ý để lập dàn ý poster. Đầu ra: bố cục.'],
 ['Viết bản nháp','Prompt 3: Dùng dàn ý để viết lời ngắn cho từng phần.'],
 ['Kiểm chứng','Đối chiếu nguồn, số liệu, quyền dùng; sửa bản nháp nếu cần.']
],{footer:'Chaining là nhiều lời yêu cầu nối tiếp; không đồng nghĩa yêu cầu một mô hình giải thích theo bước trong một tác vụ.'}));
mount('5.1.','Reverse prompting: bắt đầu từ mẫu đích','Xem cách tách các yêu cầu từ một mẫu đầu ra rồi viết prompt ngược.',root=>stepper(root,[
 ['Mẫu đích','Thông báo mẫu có tiêu đề, 3 gạch đầu dòng, giọng thân thiện.'],
 ['Tách đặc điểm','Xác định mục đích, đối tượng, cấu trúc, độ dài và phong cách.'],
 ['Viết prompt','Yêu cầu tạo thông báo theo các đặc điểm trên, không sao chép dữ liệu riêng.'],
 ['Thử và sửa','So bản nháp mới với mẫu và tiêu chí; tinh chỉnh từng phần.']
],{footer:'Ở đây ta đi từ mẫu. Khi thiếu dữ kiện, em có thể yêu cầu AI hỏi lại trước khi đề xuất.'}));
}
if(num===6){
mount('3.1.','Sáu bước kiểm chứng','Xem các bước biến câu trả lời chưa xác minh thành kết luận có căn cứ.',root=>stepper(root,[
 ['Tách nhận định','Khoanh đúng phát biểu cần kiểm, gồm số, đơn vị và thời điểm.'],
 ['Xác định mức quan trọng','Phân loại nhận định: dữ kiện, ý kiến hay dự đoán; ưu tiên phần có hệ quả lớn.'],
 ['Tìm nguồn gốc','Ưu tiên tài liệu gốc hoặc nguồn có trách nhiệm công bố.'],
 ['Mở và đọc nguồn','Đối chiếu nội dung, ngày, ngữ cảnh, đơn vị và phạm vi.'],
 ['Đối chiếu và tính lại','Tìm nguồn đáng tin khác khi cần; tính lại số liệu, kiểm mẫu số.'],
 ['Ghi kết luận','Giữ, sửa hoặc ghi chưa xác nhận; lưu căn cứ.']
],{footer:'Tùy tình huống, có thể quay lại một bước. Không coi nhiều câu trả lời AI là chứng cứ độc lập.'}));
mount('6.1.','Một bảng dữ liệu, bốn đại lượng','Quan sát biểu đồ 5–8–7 kg và bốn cách tính được trình bày lần lượt.',root=>{
 const plot=bars([['Tuần 1',5],['Tuần 2',8],['Tuần 3',7]],10,'kg','Lượng giấy giả lập theo tuần'),result=live('viz-metric');
 const metrics=[['Tổng','20 kg','5 + 8 + 7 = 20 kg. Tổng của toàn bộ 3 tuần.'],['Trung bình','6,67 kg/tuần','20 ÷ 3 ≈ 6,67 kg/tuần. Mẫu số là 3 tuần.'],['Tỷ trọng tuần 2','40%','8 ÷ 20 × 100% = 40%. Mẫu số là tổng khối lượng.'],['Tăng so với tuần 1','60%','(8 − 5) ÷ 5 × 100% = 60%. Mẫu số là giá trị ban đầu.']];
 const c=choose(root,metrics.map(m=>m[0]),i=>{result.replaceChildren(el('strong','viz-big-number',metrics[i][1]),el('p','',metrics[i][2]));plot.update([5,8,7],i>=2?1:-1)});
 root.append(plot.graph,c.row,result,note('Số liệu giả lập của bài, không phải dữ liệu của trường.'));c.select(0);
});
mount('6.2.','Phần trăm hay điểm phần trăm?','Các cặp tỷ lệ tự thay đổi; hai phép tính cập nhật tức thời theo đúng công thức.',root=>{
 const chart=bars([['Ban đầu',40],['Sau thay đổi',50]],100,'%','So sánh tỷ lệ trước–sau'),row=el('div','viz-pair');
 const p=el('div','viz-metric'),r=el('div','viz-metric');row.append(p,r);root.append(chart.graph,row,note('Mức thay đổi tương đối cần chia cho tỷ lệ ban đầu khác 0. Các cặp số dùng để minh họa.'));
 function render(v){const [a,b]=v;chart.update([a,b],1);let d=b-a,g=d/a*100;p.replaceChildren(el('small','','Chênh lệch'),el('strong','viz-big-number',val(d)+' điểm %'),el('span','',val(b)+' − '+val(a)));r.replaceChildren(el('small','','Thay đổi tương đối'),el('strong','viz-big-number',val(g)+'%'),el('span','','('+val(b)+' − '+val(a)+') ÷ '+val(a)+' × 100'))}
 timeline(root,[[40,50],[20,30],[50,40],[40,50]],render,{delay:2500,target:chart.graph});

 const divider=el('div','viz-divider');root.append(divider,el('h5','','Khi hai nhóm có mẫu số khác nhau'));
 const combined=bars([['Nhóm 1 (10/20)',50],['Nhóm 2 (30/40)',75],['Tỷ lệ gộp (40/60)',66.6667]],100,'%','Tỷ lệ hai nhóm và tỷ lệ gộp');root.append(combined.graph,note('Gộp 40/60 ≈ 66,67%, không lấy trung bình đơn giản (50% + 75%)/2 = 62,5%.'));
});
mount('6.4.','Tương quan không phải nhân quả','Thử xem các yếu tố khác cũng có thể giải thích một thay đổi quan sát được.',root=>{
 const plot=bars([['Trước',30],['Sau',45]],60,'lượt','Lượt mượn sách giả lập'),f=live();const causes=['Công cụ AI','Truyền thông','Sách mới','Mùa kiểm tra','Cách đếm thay đổi'],messages=['Công cụ có thể giúp, nhưng cần thiết kế đánh giá để tách tác động.','Hoạt động truyền thông có thể khiến nhiều học sinh biết đến sách.','Sách mới có thể làm tăng nhu cầu mượn.','Thời điểm kiểm tra có thể thay đổi nhu cầu đọc.','Khác cách ghi nhận có thể làm số đo thay đổi.'];
 const c=choose(root,causes,i=>{f.replaceChildren(el('strong','',causes[i]),el('p','',messages[i]))});
 root.append(plot.graph,el('h5','','Giải thích có thể có'),c.row,f,note('Dữ liệu 30 và 45 lượt hoàn toàn giả định. Số lượt tăng trong giai đoạn quan sát; chưa đủ để kết luận nguyên nhân.'));c.select(0);
});
}
if(num===7){
mount('3.3.','Kiểm thử công bằng bằng cặp hồ sơ','Giữ kỹ năng và thời gian giống nhau, chỉ thay thuộc tính không liên quan.',root=>{
 const profiles=pair(card('Hồ sơ A','Kỹ năng: lập trình cơ bản\nThời gian: 3 giờ/tuần\nĐặc điểm không liên quan: A'),card('Hồ sơ B','Kỹ năng: lập trình cơ bản\nThời gian: 3 giờ/tuần\nĐặc điểm không liên quan: B'));
 const bars2=bars([['A',80],['B',55]],100,'điểm','Điểm giả lập hai hồ sơ'),f=live();
 const c=choose(root,['Chênh lệch giả lập','Kết quả giống nhau'],i=>{bars2.update(i===0?[80,55]:[80,80],i===0?1:-1);f.textContent=i===0?'Chênh 25 điểm: cần kiểm nhiều lần, xem tiêu chí và lỗi; chưa đủ chứng minh nguyên nhân.':'Điểm giống nhau trong lượt giả lập này không chứng minh hệ thống hoàn toàn công bằng.'});
 root.append(profiles,c.row,bars2.graph,f,note('Dữ liệu và điểm giả lập, không đánh giá học sinh thật. Không dùng AI tự động tuyển/loại học sinh.'));c.select(0);
});
mount('5.1.','Bảo vệ dữ liệu trước khi nhập AI','Từng trường dữ liệu tự chuyển sang ví dụ an toàn hơn.',root=>{
 const fields=[['Họ tên','Người thật','Học sinh A (hư cấu)'],['Số điện thoại','Số thật','Không cần cung cấp'],['Điểm riêng','Bảng điểm cá nhân','Bảng tổng hợp giả lập'],['Ảnh khuôn mặt','Ảnh học sinh thật','Minh họa hư cấu'],['Mật khẩu / OTP','Mã thật','Không cung cấp']];
 const rows=el('div','viz-privacy-list'),status=live(),entries=fields.map(v=>{const x=el('div','viz-privacy-row');rows.append(x);return x});
 root.append(rows,status,note('Ví dụ hư cấu: thay danh tính bằng mã chưa chắc ẩn danh. Nếu dữ liệu vẫn có thể liên kết, cần bảo vệ.'));
 function render(n){entries.forEach((b,i)=>{const changed=i<n;b.replaceChildren(el('strong','',fields[i][0]),el('span','',changed?fields[i][2]:fields[i][1]),el('span','viz-privacy-action',changed?'✓ Đã thay':'Cần bảo vệ'));b.classList.toggle('is-active',changed)});status.textContent='Đã thay '+n+'/'+fields.length+' trường trong bản mô phỏng.'}
 timeline(root,range(fields.length+1),render,{delay:1600,target:rows});

});
mount('6.3.','Con người phải giám sát ở đâu?','Theo dõi vòng trước, trong và sau khi sử dụng AI.',root=>stepper(root,[
 ['Trước khi dùng','Xác định mục đích, quyền, giới hạn dữ liệu và tiêu chí kiểm tra.'],
 ['Trong khi dùng','Kiểm chứng, rà nguồn, số liệu, thiên kiến và dữ liệu cá nhân.'],
 ['Sau khi dùng','Sửa hoặc dừng, công bố phần phù hợp, ghi nguồn/cách dùng AI.'],
 ['Phản hồi','Nếu phát hiện lỗi, có cơ chế điều chỉnh và chịu trách nhiệm.']
],{loopLabel:'Con người giữ quyền xem xét, sửa hoặc dừng ở mọi thời điểm.'}));
mount('7.3.','Cân bằng lợi ích và rủi ro','Từng lợi ích lần lượt xuất hiện với rủi ro đi kèm và biện pháp giảm thiểu.',root=>{
 const cases=[['Nhiều ví dụ','Sai thuật ngữ, số liệu','GV đối chiếu nguồn và đáp án'],['Tóm tắt nhanh','Sai ý hoặc thiếu quyền','Dùng nguồn được phép và đọc lại'],['Cá nhân hóa','Lộ hồ sơ, thiên kiến','Dùng nhu cầu tự nguyện, dữ liệu giả lập'],['Hỗ trợ linh hoạt','Chênh lệch tiếp cận','Bản giấy/miễn phí, không đăng nhập'],['Học độc lập','Phụ thuộc, làm thay','HS tự giải thích và thực hành']];
 const stage=el('div','viz-impact-flow'),c=choose(root,cases.map(v=>v[0]),i=>{const v=cases[i];stage.replaceChildren(card('Lợi ích',v[0],'viz-benefit'),el('div','viz-arrow','→'),card('Rủi ro',v[1],'viz-risk'),el('div','viz-arrow','→'),card('Biện pháp',v[2],'viz-mitigation'))});
 root.append(c.row,stage,note('Không gán điểm rủi ro tùy tiện. Xem ai được lợi, ai bị ảnh hưởng, và biện pháp phù hợp.'));c.select(0);
});
}
if(num===8){
mount('1. Bản đồ','Bản đồ 20 mục tiêu ôn tập','Bốn nhóm được làm nổi bật lần lượt; cả 20 mục tiêu và bài đọc lại luôn hiện bên dưới.',root=>{
 const domains=[['Nền tảng',1,6],['Prompt cơ bản',2,4],['Tinh chỉnh & kiểm chứng',3,5],['Đạo đức & ứng dụng',4,5]];
 const all=[['1.1','GenAI và bốn mô hình',[1,2]],['1.2','Dataset, token, tham số, huấn luyện',[2]],['1.3','Đa phương thức',[3]],['1.4','Tùy chỉnh trợ lý',[3]],['1.5','Chọn công cụ',[3]],['1.6','Các giới hạn',[3]],['2.1','Khai thác/tóm tắt/tạo nội dung',[4]],['2.2','Chuyển đổi nội dung',[4]],['2.3','Tạo/chỉnh hình ảnh',[4]],['2.4','Tạo/chỉnh video',[4]],['3.1','Tinh chỉnh prompt',[5]],['3.2','Bổ sung đầu vào',[5]],['3.3','Kỹ thuật nâng cao',[5]],['3.4','Reverse prompting',[5]],['3.5','Kiểm chứng',[6]],['4.1','Thiên kiến và công bằng',[7]],['4.2','IP, giấy phép, minh bạch',[7]],['4.3','Quyền riêng tư',[7]],['4.4','Rủi ro và giám sát',[7]],['4.5','Tác động xã hội',[7]]];
 const course=el('div','viz-domain-map'),goals=el('div','viz-objective-grid viz-objective-groups'),detail=live();
 const groups=domains.map(v=>{const b=el('div','viz-domain');b.style.setProperty('--count',v[2]);b.append(el('strong','',String(v[2])),el('span','',v[0]),el('small','','mục tiêu'));course.append(b);return b});
 const sections=domains.map(v=>{const section=el('div','viz-objective-group'),list=el('ul','viz-objective-list');section.append(el('strong','',v[0]+' · '+v[2]),list);all.filter(t=>t[0].startsWith(v[1]+'.')).forEach(t=>{const item=el('li','');item.append(el('span','',t[0]+' · '+t[1]),el('small','','Bài '+t[2].map(k=>String(k).padStart(2,'0')).join('–')));list.append(item)});goals.append(section);return section});
 root.append(course,goals,detail,note('Số mục tiêu theo bảng học liệu: 6 + 4 + 5 + 5 = 20; không phải trọng số điểm thi.'));
 function render(i){groups.forEach((b,j)=>b.classList.toggle('is-active',j===i));sections.forEach((b,j)=>b.classList.toggle('is-active',j===i));detail.textContent=i<4?'Đang nhấn mạnh '+domains[i][0]+': '+domains[i][2]+' mục tiêu.':'Tổng cộng 20 mục tiêu — đọc lại những bài tương ứng.'}
 timeline(root,[0,1,2,3,4],render,{delay:2400,target:course});

});
mount('2. Những cặp','So sánh nhanh những khái niệm dễ nhầm','Từng cặp khái niệm tự xuất hiện để so sánh sự khác nhau về bản chất.',root=>{
 const data=[
 ['GenAI / tìm kiếm','Sinh nội dung mới dựa trên mẫu học và đầu vào.','Truy xuất nguồn đã tồn tại.'],
 ['Training / inference','Học hoặc cập nhật tham số.','Dùng mô hình đã học để tính đầu ra.'],
 ['GAN / Diffusion','Hai mạng đối kháng trong huấn luyện.','Học quá trình đảo chiều thêm nhiễu.'],
 ['Zero-shot / Few-shot','Không cung cấp ví dụ giải sẵn.','Có một số ví dụ giải sẵn trong prompt.'],
 ['Chaining / CoT','Chia nhiệm vụ thành chuỗi prompt nối tiếp.','Hướng tiếp cận suy luận theo bước trong nhiệm vụ.'],
 ['Ghi nguồn / quyền dùng','Ghi công và chỉ nguồn.','Cần có quyền/giấy phép phù hợp.'],
 ['Thay định danh bằng mã / ẩn danh','Thay định danh bằng mã nhưng còn khả năng liên kết.','Nhằm loại bỏ khả năng nhận diện hợp lý.']];
 const view=el('div'),c=choose(root,data.map(d=>d[0]),i=>{const v=data[i],names=v[0].split(' / ');view.replaceChildren(pair(card(names[0],v[1]),card(names[1],v[2])))});
 root.append(c.row,view);c.select(0);
});
mount('3. Chiến thuật','Một lượt luyện tập có hệ thống','Theo dõi chiến thuật trước, trong và sau đề luyện 50 câu.',root=>stepper(root,[
 ['Chuẩn bị','Tự chọn thời lượng khoảng 50 phút theo gợi ý học liệu, không coi là thời lượng chính thức.'],
 ['Làm lượt đầu','Đọc nhiệm vụ và ràng buộc; chưa mở tài liệu hay AI.'],
 ['Rà soát','Xem lại câu chưa chắc, kiểm từng lựa chọn và dữ kiện.'],
 ['Đối chiếu cùng GV','Chỉ xem lời giải của giáo viên sau lượt đầu.'],
 ['Ôn theo lỗi','Phân loại lỗi, đọc lại bài tương ứng và luyện tình huống khác.']
],{footer:'Không công bố khóa đáp án hoặc điểm thi chính thức trong trang học sinh.'}));
}
// Provide a quick route to the figures, independently from the original section anchors.
const panels=Array.from(article.querySelectorAll('.viz-panel'));
if(panels.length){
 const readingTools=document.querySelector('.reading-tools')||document.querySelector('.lesson-intro');
 const quick=el('a','viz-quick-link','Xem '+panels.length+' minh họa ↓');
 panels.forEach((p,i)=>p.id='minh-hoa-'+(i+1));
 quick.href='#'+panels[0].id;readingTools?.append(quick);
 const direct=/^#minh-hoa-\d+$/.test(location.hash)?document.getElementById(location.hash.slice(1)):null;
 if(direct)requestAnimationFrame(()=>direct.scrollIntoView({block:'start',behavior:'instant'}));
 const toc=document.querySelector('.toc-links')||document.querySelector('.lesson-grid aside');
 if(toc){const list=el('details','viz-toc');const summary=el('summary','','Minh họa ('+panels.length+')');list.append(summary);panels.forEach((p,i)=>{const a=el('a','',p.getAttribute('aria-label'));a.href='#'+p.id;list.append(a)});toc.append(list)}
}
// Short, scoped reveal: content is already visible, no hiding of lesson material.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('viz-seen');observer.unobserve(e.target)}}),{threshold:.15});
 document.querySelectorAll('.viz-panel').forEach(p=>observer.observe(p));
}
function $(sel,root=document){return root.querySelector(sel)}
})();
