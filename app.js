const projects = [
  {id:'after-the-dream', name:'梦醒时分', en:'After the Dream', label:'视觉设计 / 交互叙事', filter:['graphic','motion','experience'], cover:9, background:'以复古报刊亭为叙事空间，结合多屏影像、报纸、地图和实体装置，引导观众追踪故事线索。', idea:'标题设计提取时钟刻度和环形轨迹，用错位立体字表现梦境与时间循环。展陈中，观众通过接听电话进入过去时态，再操控角色与场景人物对话、搜集线索。', gallery:[[9,'场景与空间氛围'],[11,'标题视觉与应用'],[10,'角色设计'],[8,'展陈空间与交互流程'],[12,'动画画面'],[13,'展览实物与观众体验']], video:'https://drive.google.com/file/d/15wwurVeQ8aev4wezSOX0jcKituVaZoMK/view', videoLabel:'观看动画演示'},
  {id:'music-visuals', name:'音乐与艺人宣传', en:'Selected Music Visuals', label:'宣传视觉 / 物料延展', filter:['graphic'], cover:15, background:'收录音乐活动与艺人宣传的视觉实践，涵盖电台直播页面、线下花牌及周边物料。', idea:'按照触点组织画面。应用开屏和横幅突出活动信息与人物，线下花牌希望从远处也能辨认，周边用适合印刷与陈列的构图呈现。', gallery:[[14,'东方风云榜电台直播开屏与站内横幅'],[15,'鸟巢花牌与线上展示'],[16,'线下周边设计']]},
  {id:'unnamed', name:'未命名', en:'Unnamed', label:'剧场视觉 / 角色卡面', filter:['graphic','experience'], cover:17, background:'基于上海某小剧场的原创剧本，围绕剧情和演出需求构思沉浸式剧场空间及舞台视觉。', idea:'以像素游戏为视觉线索，从剧本角色提炼像素形象并设计卡面，再将视觉语言延展到舞台屏幕、灯光氛围和观众互动。', gallery:[[17,'像素角色与视觉卡牌'],[4,'剧场方案主视觉'],[5,'项目背景与空间方案'],[6,'灯光和舞台视觉']], video:'https://drive.google.com/file/d/13x_QTtjvcLzC5PXexRX3Ym4gAVwZmwax/view', videoLabel:'观看剧场方案视频'},
  {id:'within-the-algorithm', name:'算法之内', en:'Within the Algorithm', label:'三维动画 / 角色场景', filter:['graphic','motion'], cover:24, background:'一部关于个性化推荐与信息茧房的三维动画短片，以算法精灵和虚拟城市具象化推荐系统。', idea:'从角色造型、故事板和城市场景出发，将偏好被不断强化的过程转译为可见的空间变化和信息循环。', gallery:[[24,'动画场景设计'],[21,'算法精灵角色设计'],[22,'故事板'],[23,'视觉设计延展']], video:'https://youtu.be/2YQRJjQT_R0'},
  {id:'xi', name:'吸·息·浠', en:'XI Eleven', label:'沉浸式媒体 / VR 体验', filter:['experience'], cover:25, background:'一项以呼吸体验为核心的 VR 交互设计，通过虚拟环境与佩戴装置探索呼吸和感官体验之间的联系。', idea:'以不同色彩与光线组织虚拟场景，并结合体验流程和 3D 打印穿戴式装置模型，将身体参与纳入整体设计。', gallery:[[25,'项目主视觉'],[26,'背景与体验流程'],[27,'空间与视觉细节'],[28,'虚拟场景'],[29,'场景氛围'],[30,'穿戴式装置模型']]}
];

const caseStudies = {
  'music-visuals': [
    {title:'电台直播宣传', lines:['为东方风云榜电台直播设计 App 开屏与站内横幅。','把人物与活动信息作为主视觉，按不同屏幕尺寸调整构图。'], images:[['music-app.webp','App 开屏与站内横幅'],['music-banner.webp','移动端展示细节']]},
    {title:'花牌与线下周边', lines:['将宣传视觉延展到鸟巢应援花牌和线下周边。','根据现场观看距离和印刷物料的尺寸调整画面层级。'], images:[['music-fan.webp','鸟巢花牌设计'],['music-event.webp','花牌的线上展示与现场应用'],['music-goods.webp','印刷与线下周边']], wideLast:true}
  ],
  unnamed: [
    {title:'剧场空间与舞台', lines:['以像素游戏为视觉线索，设计舞台、屏幕与剧场空间。','通过不同色彩的灯光和屏幕内容，区分演出场景。'], images:[['stage-wide.webp','剧场空间全景'],['stage-light.webp','灯光与舞台视觉']]},
    {title:'角色与卡面', lines:['从剧本角色提炼像素形象，再延展到视觉卡牌。','用色彩区分不同角色，让成组卡面保持统一的图形语言。'], images:[['stage-cards.webp','像素角色与视觉卡牌']]}
  ],
  'within-the-algorithm': [
    {title:'角色与算法城市', lines:['以算法精灵作为故事主角，把推荐系统转译成可探索的虚拟城市。','用角色造型和城市中的信息提示表现用户偏好逐渐被强化。'], images:[['algorithm-character.webp','算法精灵角色设计'],['algorithm-city.webp','虚拟城市场景']]},
    {title:'故事板与视觉延展', lines:['以故事板梳理角色进入城市、接收推荐、陷入循环的叙事过程。','结合界面、色彩和动效呈现信息不断聚拢的过程。'], images:[['algorithm-board.webp','故事板设计'],['algorithm-motion.webp','动画视觉与界面设计']]}
  ],
  xi: [
    {title:'呼吸与虚拟空间', lines:['以呼吸为核心组织 VR 体验，探索身体感受与虚拟场景之间的联系。','通过场景色彩、光线与空间变化构建不同阶段的感官氛围。'], images:[['xi-world.webp','联觉场景总览'],['xi-light.webp','虚拟场景与视觉细节'],['xi-cave.webp','场景的明暗与纵深']], wideLast:true},
    {title:'穿戴式装置', lines:['用 3D 打印模型探索佩戴装置的形态。','将实体装置与虚拟环境放在同一体验中，呈现身体参与的方式。'], images:[['xi-model.webp','穿戴式装置模型与造型推演']]}
  ]
};

const list = document.querySelector('#cards');
const home = document.querySelector('#home');
const detail = document.querySelector('#detail');
const viewer = document.querySelector('#viewer');
const preview = document.querySelector('#preview');
const label = document.querySelector('#caption');
let gallery = [];
let position = 0;

function drawCards(filter = 'all') {
  list.innerHTML = projects.filter(project => filter === 'all' || project.filter.includes(filter)).map(project =>
    `<a class="card" href="#project/${project.id}"><div class="card-art"><img src="art/${project.cover}-thumb.webp" alt="" loading="lazy" decoding="async"></div><div class="card-caption"><div><h3>${project.name}</h3><p>${project.en}</p></div><span>${project.label}</span></div></a>`
  ).join('');
}

function displayImage(index) {
  position = (index + gallery.length) % gallery.length;
  const [page, description] = gallery[position];
  preview.src = typeof page === 'number' ? `art/${page}.webp` : page;
  preview.alt = description;
  label.textContent = `${description} · ${position + 1} / ${gallery.length}`;
}

function renderCase(project, sections) {
  gallery = sections.flatMap(section => section.images);
  let index = 0;
  return `<article class="dream-case portfolio-case">
    <a class="back" href="#work">返回作品</a>
    <header class="project-header dream-header">
      <div><p class="kicker">${project.label}</p><h1 id="project-title" tabindex="-1">${project.name}</h1><p lang="en">${project.en}</p></div>
      <p>${project.background}</p>
      ${project.video ? `<div><a class="pill" href="${project.video}" target="_blank" rel="noopener noreferrer">${project.videoLabel || '观看完整短片'}</a></div>` : ''}
    </header>
    ${sections.map(section => `<section class="dream-section">
      <div class="dream-intro"><h2>${section.title}</h2><p class="dream-copy">${section.lines.map(line => `<span>${line}</span>`).join('')}</p></div>
      <div class="case-images${section.wideLast ? ' case-wide-last' : ''}">
        ${section.images.map(([image, caption]) => `<figure><button type="button" data-image="${index++}" aria-label="高清预览：${caption}"><img src="${image}" alt="${caption}" loading="lazy"></button><figcaption>${caption}</figcaption></figure>`).join('')}
      </div>
    </section>`).join('')}
  </article>`;
}

function renderDream(project) {
  gallery = [
    ['dream-logo.webp', '主标志'], ['dream-english.webp', '英文标志'],
    ['dream-vertical.webp', '竖版标志'], ['dream-scene.webp', '场景设计'],
    ['dream-characters.webp', '角色设计'], ['dream-installation.webp', '报刊亭与展陈物料'],
    ['dream-booklet.webp', '宣传册实物'], ['dream-visitor.webp', '现场体验']
  ];
  const figure = index => {
    const [image, caption] = gallery[index];
    return `<figure><button type="button" data-image="${index}" aria-label="高清预览：${caption}"><img src="${image}" alt="${caption}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></button><figcaption>${caption}</figcaption></figure>`;
  };
  return `<article class="dream-case">
    <a class="back" href="#work">返回作品</a>
    <header class="project-header dream-header">
      <div><p class="kicker">${project.label}</p><h1 id="project-title" tabindex="-1">${project.name}</h1><p lang="en">${project.en}</p></div>
      <p class="dream-copy"><span>以复古报刊亭为叙事空间，</span><span>结合多屏影像、报纸、地图和实体装置，引导观众追踪故事线索。</span></p>
    </header>
    <section class="dream-section" aria-labelledby="dream-logo-title">
      <div class="dream-intro">
        <h2 id="dream-logo-title">Logo 设计</h2>
        <p class="dream-copy"><span>以时间、梦境和循环为核心意象，从钟表刻度、指针和环形轨迹提取图形元素。</span><span>错位的立体字让标题带有动势，暖金与深棕营造复古幻想氛围。</span></p>
      </div>
      <div class="dream-identity">${figure(0)}<div class="dream-variants">${figure(1)}${figure(2)}</div></div>
      <ul class="dream-palette" aria-label="Logo 色板">
        <li style="--swatch:#f7f5f0">#F7F5F0</li><li style="--swatch:#c19c6c">#C19C6C</li><li style="--swatch:#5c2f05">#5C2F05</li><li style="--swatch:#f39800">#F39800</li>
      </ul>
    </section>
    <section class="dream-section" aria-labelledby="dream-scene-title">
      <div class="dream-intro"><h2 id="dream-scene-title">场景与角色</h2><p>从冰雪遗迹的环境设计，到角色草图、转面和动作表现。</p></div>
      <div class="dream-world">${figure(3)}${figure(4)}</div>
      <a class="pill" href="${project.video}" target="_blank" rel="noopener noreferrer">${project.videoLabel}</a>
    </section>
    <section class="dream-section" aria-labelledby="dream-exhibit-title">
      <div class="dream-intro"><h2 id="dream-exhibit-title">展陈交互</h2><p>以复古报刊亭为叙事空间，通过多屏影像、报纸、地图和实体电话串联线索。</p></div>
      <ol class="dream-flow"><li><b>观看动画</b><span>观看五段铺垫动画，进入故事情境。</span></li><li><b>接听电话</b><span>电话响起后，录音引导观众进入过去的剧情。</span></li><li><b>探索场景</b><span>用键盘操控角色，与场景人物对话并搜集线索。</span></li></ol>
      <div class="dream-exhibit">${figure(5)}${figure(6)}${figure(7)}</div>
    </section>
  </article>`;
}

function showRoute() {
  if (viewer.open) viewer.close();
  const route = location.hash.slice(1);
  const project = projects.find(item => route === `project/${item.id}`);
  home.hidden = Boolean(project);
  detail.hidden = !project;
  const aboutLink = document.querySelector('.top a[href="#about"]');
  if (route === 'about') aboutLink.setAttribute('aria-current', 'location');
  else aboutLink.removeAttribute('aria-current');
  document.title = project ? `${project.name} — 胡可熠作品集` : '胡可熠 KEYI HU — 视觉设计作品集';
  if (!project) {
    requestAnimationFrame(() => document.getElementById(route || 'home')?.scrollIntoView());
    return;
  }
  if (project.id === 'after-the-dream' || caseStudies[project.id]) {
    detail.innerHTML = project.id === 'after-the-dream' ? renderDream(project) : renderCase(project, caseStudies[project.id]);
    detail.querySelector('h1').focus({preventScroll:true});
    window.scrollTo(0, 0);
    return;
  }
  gallery = project.gallery;
  detail.innerHTML = `<a class="back" href="#work">返回作品</a><header class="project-header"><p class="kicker">${project.label}</p><h1 id="project-title" tabindex="-1">${project.name}</h1><p>${project.en}</p></header>
    <div class="story"><section><h2>创作背景</h2><p>${project.background}</p></section><section><h2>设计思路</h2><p>${project.idea}</p></section></div>
    ${project.video ? `<p style="margin: -1rem 0 1.5rem"><a class="pill" href="${project.video}" target="_blank" rel="noopener noreferrer">${project.videoLabel || '观看完整短片'}</a></p>` : ''}
    <div class="gallery-head"><h2>作品细节</h2><p>点按图片查看高清预览</p></div>
    <div class="gallery">${gallery.map(([page, caption], index) => `<figure><button data-image="${index}" type="button" aria-label="高清预览：${caption}"><img src="art/${page}-thumb.webp" alt="${caption}" loading="lazy"></button><figcaption>${caption}</figcaption></figure>`).join('')}</div>
    `;
  detail.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0, 0);
}

document.querySelector('.filters').addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;
  document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
  drawCards(selected.dataset.filter);
});
detail.addEventListener('click', event => {
  const item = event.target.closest('[data-image]');
  if (!item) return;
  displayImage(Number(item.dataset.image));
  viewer.showModal();
  document.querySelector('#close').focus();
});
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    displayImage(position + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
document.querySelector('#close').onclick = () => viewer.close();
document.querySelector('#prev').onclick = () => displayImage(position - 1);
document.querySelector('#next').onclick = () => displayImage(position + 1);
window.addEventListener('hashchange', showRoute);
drawCards();
showRoute();

document.querySelector('.layouts').addEventListener('click', event => {
  const selected = event.target.closest('button[data-layout]');
  if (!selected) return;
  document.querySelectorAll('[data-layout]').forEach(button => {
    button.setAttribute('aria-pressed', String(button === selected));
  });
  list.classList.toggle('index-view', selected.dataset.layout === 'index');
});

const duck = document.querySelector('.typing-scene');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let poseTimer;

function resumeTyping(delay = 11000) {
  clearTimeout(poseTimer);
  duck.dataset.pose = 'typing';
  if (reducedMotion.matches || document.hidden) return;
  poseTimer = setTimeout(() => {
    duck.dataset.pose = 'rest';
    poseTimer = setTimeout(() => resumeTyping(14000 + Math.random() * 7000), 3400);
  }, delay);
}

function greetDuck() {
  clearTimeout(poseTimer);
  duck.dataset.pose = 'hello';
}

duck.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') greetDuck();
});
duck.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') resumeTyping();
});
duck.addEventListener('click', () => {
  greetDuck();
  poseTimer = setTimeout(resumeTyping, 2300);
});
reducedMotion.addEventListener('change', () => resumeTyping());
document.addEventListener('visibilitychange', () => resumeTyping());
resumeTyping();
