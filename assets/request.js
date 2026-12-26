// 修改仅留在当前页，复制不会自动发送。只接受脚本生成的公开主题代号。
(() => {
  const box=document.getElementById('consult-panel');
  if(!box)return;
  const key=new URLSearchParams(location.search).get('topic');
  const {topics,companies}=JSON.parse(box.dataset.services);
  if(Object.prototype.hasOwnProperty.call(topics,key)){
    const [subject,sample]=topics[key];
    box.querySelector('label').textContent=subject+' · 可编辑私信';
    box.querySelector('textarea').value=sample;
    box.hidden=false;
    document.getElementById('sample').hidden=true;
    const intro=document.getElementById('join-intro');
    const team=key==='football'||key==='badminton';
    if(team||key==='sport'){
      const contact=document.createElement('a');
      contact.href='sports.html#'+(team?key+'-contact':'teams');
      contact.className='team-fast';
      contact.textContent=key==='football'?'查看足球队长陈哲的微信二维码':key==='badminton'?'查看羽毛球队长廖殿宝的电话与微信':'查看足球和羽毛球队联络方式';
      intro.replaceChildren(contact,document.createTextNode('，也可复制下方文字，请公众号转达。'));
    } else {
      intro.textContent='复制下方文字，发送到“合工大海南校友会”公众号私信，或直接致电秘书处。';
    }
  }
  if(Object.prototype.hasOwnProperty.call(companies,key)){
    const name=companies[key];
    const area=document.getElementById('cooperate');
    area.querySelector('h2').textContent='合作咨询 · '+name;
    area.querySelector('textarea').value='秘书处您好！我想与'+name+'交流，想咨询的事项是____。烦请协助转达，谢谢！';
  }
  for(const field of document.querySelectorAll('textarea')){
    const fit=()=>{
      if(!field.clientWidth)return;
      field.style.height='auto';
      field.style.height=Math.max(76,field.scrollHeight+4)+'px';
    };
    field.addEventListener('input',()=>{
      field.closest('.message-sample').querySelector('.copy-result').textContent='';fit();
    });
    fit();
    if('ResizeObserver'in window){
      let previous=0;
      new ResizeObserver(entries=>{const w=entries[0].contentRect.width;if(w!==previous){previous=w;fit()}}).observe(field);
    }else window.addEventListener('resize',fit);
  }
})();
