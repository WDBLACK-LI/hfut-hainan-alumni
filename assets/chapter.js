(() => {
document.body.classList.remove('no-chapter-js');
const posts = [["冬至相聚，浙琼闽三地工大校友为李传耀接风","校友交流","2026.12.22","articles/winter-solstice-20261222.html","冬至安康 浙江校友会 福建校友会 海南校友会 浙琼闽 篮球队 吉利汽车 海马汽车 王成成 张才毛 俞小俊 陆国 张宝贵 饺子"],["合肥工业大学海南校友会举办AI交流沙龙","校友活动","2026.12.19","articles/ai-salon-20261219.html","AI沙龙 校友企业 交流沙龙 AI交流 企业走访 海南斯达制药有限公司 熵枢科技（海南）有限公司 鲍瑞森 李思璋 ShangLink"],["合肥工业大学姜昆宁老师来琼考察指导","母校与海南","2026.12.08","articles/jiang-kunning-20261208.html","资环学院 资源与环境工程学院 资环专业 屯溪路校区 海口 校友考察 张炜 赵菲 杜娟 王茂才 董良驹 方运传 姚辉 邢超 秦源 曾怡 符治哲 吴文锋 高晓通 苏冰冰 张宝贵"],["合肥工业大学海南校友会第四届理事会2026年第一次会议纪要","会务动态","2026.12.01","articles/council-2026-first-meeting.html","海南瀚威建设工程有限公司 理事会"],["海南校友代表赴西安参加陕西校友会换届交流","校友交流","2026.11.09","articles/41d2203e6b03.html",""],["海南校友赴贵州参加金秋联谊与助学走访","公益服务","2026.09.18","articles/ec59185270c5.html",""],["羽动椰城 工大争锋｜合肥工业大学海南校友会羽毛球队赛事战报","文体活动","2026.09.10","articles/a9598be0e33d.html",""],["海南校友代表在南宁见证广西校友会换届","校友交流","2026.08.02","articles/6b62b805b76f.html",""],["海南校友赴福州交流敬老迎新与校友驿站做法","校友交流","2026.04.28","articles/6c0f7806a042.html",""],["凝心聚力启新程，椰风海韵工大情 | 合肥工业大学海南校友会2025年年会暨换届大会圆满落幕","会务动态","2025.12.30","articles/917ff1ec202e.html",""],["情义共筑，感恩同行 | 致谢每一位支持年会的您","会务动态","2025.12.30","articles/daf352654948.html",""],["海南校友足球队参加第五届全国高校海南校友足球联赛超级组比赛","文体活动","2025.07.07","articles/d5b6080e525b.html",""],["合工大海南校友会代表出席海南省安徽大学校友会成立大会","校友交流","2025.03.28","articles/0531ec9fe150.html",""],["恭喜合肥工业大学海南校友足球队荣获甲级组亚军！","文体活动","2024.08.12","articles/53726f23495a.html",""],["合肥工业大学海南校友会理事会2024年第一次会议","会务动态","2024.07.17","articles/97394239741a.html",""],["祝贺合肥工业大学海南校友会足球队小组第一！","文体活动","2022.11.07","articles/cdaf8fb8724b.html",""],["母校地方校友会名录收录海南校友会","组织沿革","2022.05.02","articles/29a49f4b8725.html",""],["爱心助学，筑梦自贸港（海南校友会公益活动）","公益服务","2021.12.01","articles/964578c0ae02.html",""],["合肥工业大学海南校友会2021年会长办公会议第2期-会议纪要","会务动态","2021.10.24","articles/4aa508929ced.html",""],["2021年自由贸易港高校海南校友超级联赛甲级组冠军-合肥工业大学海南校友会球队","文体活动","2021.08.26","articles/4a28584e6644.html",""],["合肥工业大学海南校友会2021年会长办公会议-会议纪要","会务动态","2021.06.18","articles/9e2f3f00fb30.html",""],["合工大海南校友会2020年会记录-志愿者花絮","会务动态","2021.05.29","articles/e668ab40278b.html",""],["合工大海南校友会2021年第一期企业走访-鸿韵集团","校友走访","2021.03.14","articles/35c0b074fd27.html","鸿韵 海南鸿韵集团 校友企业"],["我愿乘风破浪，豪情满怀，再出发！","会务动态","2020.12.03","articles/34b673f5259a.html",""],["《乘风破浪》-合肥工业大学校友会2020年年会视频","会务动态","2020.11.28","articles/3338eacf1e52.html",""],["祝母校七十五华诞生日快乐！","母校记忆","2020.10.07","articles/931aee8a2452.html",""],["合工大海南校友会羽毛球队参加第六届全国高校海南校友会羽毛球赛","文体活动","2019.11.12","articles/766605536218.html",""],["合肥工业大学海南校友会向新中国成立70周年献礼：我们都是追梦人","校友风采","2019.09.30","articles/361125f8203f.html",""],["携手参捐 共谱华章","公益服务","2019.07.02","articles/35b7023cdff3.html",""],["海南校友代表赴长沙参加湖南校友会成立大会","校友交流","2019.06.20","articles/33f627c8c197.html",""],["合工大海南校友会第一届羽毛球团体赛圆满举行","文体活动","2019.04.27","articles/82c5943a58dd.html",""],["合肥工业大学老男孩足球巡回赛海南万宁站","文体活动","2019.04.25","articles/74557c16c704.html",""],["海南校友代表赴昆明参加云南校友会成立大会","校友交流","2018.12.18","articles/6b4608977df9.html",""],["海南校友羽毛球队逆转中国矿业大学队，晋级高校联赛十六强","文体活动","2017.11.05","articles/6e7721987c5b.html",""],["国庆遇上中秋，海南校友怎样过长假","校友风采","2017.10.08","articles/b8acc8f9c377.html",""],["三人行，必有我师","校友风采","2017.09.09","articles/c0edfb7f54ef.html",""],["寻人启事｜寻找在海南工作、生活过的工大校友","校友交流","2017.09.04","articles/3e9945923b1c.html",""],["2016年红燕堂年会｜海南校友在海口齐唱校歌","会务动态","2017.09.03","articles/annual-meeting-2016.html",""],["\"五月端阳节，家家粽子香\"","校友风采","2017.05.27","articles/71d86482f0ec.html",""],["工大校友企业家随母校代表团赴海南考察","母校与海南","2013.11.13","articles/431bdf62ffea.html","海南榆海实业有限公司 海南中洋实业有限公司 中机建设海南公司"],["母校校友企业家在海口座谈","母校与海南","2012.11.29","articles/f878a71beaa4.html",""],["母校与海南校友企业清方高新签署产学研合作协议","母校与海南","2011.10.17","articles/ff24fd497326.html","清方高新 清方高新科技有限公司 校友企业"]];
(() => {
  const prefix = document.currentScript.dataset.root;
  const bar = document.querySelector('#bars');
  const nav = document.querySelector('#nav');
  const setNav = open => {
    bar.setAttribute('aria-expanded', String(open));
    bar.setAttribute('aria-label', open ? '收起导航' : '展开导航');
    nav.classList.toggle('open', open);
  };
  bar.addEventListener('click', () => setNav(bar.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!bar.contains(e.target)) setNav(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); bar.focus(); }
  });
  document.addEventListener('focusin', e => {
    if (!bar.contains(e.target) && !nav.contains(e.target)) setNav(false);
  });
  const searchButton = document.querySelector('a.search');
  const panel = document.getElementById('chapter-search');
  if (typeof panel.showModal === 'function') {
    const query = panel.querySelector('input');
    const list = panel.querySelector('.hits');
    const count = panel.querySelector('.count');
    const fill = () => {
      const q = query.value.trim().toLocaleLowerCase();
      const norm=s=>s.toLocaleLowerCase().replace(/\s+/g,'');
      const matches=(s)=>norm(s).includes(norm(q));
      const guides=[
        ['联系秘书处 · 咨询入会','加入校友会 联系入会 申请入会 入群 入会手续 加入 会员 电话 联系方式 找人 公众号 微信 二维码 秘书长 苏冰冰 李思璋 廖殿宝 林仁壁 校友群','about.html#contact'],
        ['校友企业','校友企业 企业走访 斯达制药 熵枢科技 鸿韵集团 清方高新','index.html#business'],
        ['第四届理事会名单','理事会 组织架构 名单 荣誉理事 会长 监事会 秘书处','organization-4.html'],
        ['会费管理办法','会费 缴费','fees-4.html'],['投稿与纠错','投稿 纠错 补充资料','about.html#submit'],['企业自荐','自荐 企业自荐','about.html#enterprise']
      ];
      const shortcuts=q?guides.filter(([name,keys])=>matches(name+' '+keys)).map(([label,,href])=>[label,'校友服务','',href]):[];
      const found=posts.filter(([title,kind,date,url,keys])=>matches([title,kind,date,keys].join(' ')));
      const hits=shortcuts.concat(found);
      count.textContent=q?(hits.length?'找到 '+hits.length+' 项':'暂未匹配，可搜索全文或更换关键词。'):'已收录 '+posts.length+' 篇报道';

      list.replaceChildren();
      for (const [title,kind,date,url] of hits) {
        const a = document.createElement('a');
        a.href = prefix + url;
        a.textContent = title;
        const t = document.createElement('span');
        t.textContent = date?kind + '　' + date:kind;
        a.append(t);
        list.append(a);
      }
      list.scrollTop=0;
    };
    searchButton.addEventListener('click', e => {
      if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      panel.hidden=false; panel.showModal();
      query.value=''; fill(); query.focus();
    });
    panel.querySelector('[data-close]').addEventListener('click',()=>panel.close());
    query.addEventListener('input',fill);
    panel.addEventListener('click',e=>{
      const r=panel.getBoundingClientRect();
      if(e.target===panel && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) panel.close();
    });
    list.addEventListener('click',e=>{if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey)panel.close();});
    panel.addEventListener('close',()=>{panel.hidden=true;searchButton.focus();});
  }
  document.querySelectorAll('[data-copy],[data-template]').forEach(btn=>{
    const value=btn.dataset.copy||btn.closest('.message-sample').querySelector('p').textContent;
    const feedback=btn.nextElementSibling;
    btn.hidden=false;
    btn.addEventListener('click',async()=>{
      try{
        await navigator.clipboard.writeText(value);
        feedback.textContent=btn.dataset.copy?'已复制，请在微信中搜索。':'已复制。请在公众号对话框粘贴，填好空格后再发送。';
      }catch{
        const el=btn.parentNode.parentNode.querySelector(btn.dataset.copy?'strong':'p');
        if(el?.textContent===value){
          const selected=window.getSelection();const range=document.createRange();
          range.selectNodeContents(el);selected.removeAllRanges();selected.addRange(range);
        }
        feedback.textContent='请长按上方文字复制。';
      }
    });
  });

  if(location.hash==='#credits') document.querySelector('details#credits')?.setAttribute('open','');
  if(location.hash==='#lookup') document.querySelector('input[name=q]')?.focus();
})();

})();
