/* 공통: 머리말·꼬리말, 등꽃잎 배경, 칼로 베는 화면 전환, 기록 저장, 결과 복사 */
(function(){
const GAMES=[
  {id:"breath",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post.html",title:"나는 어떤 호흡일까?",sub:"8문항 성격 테스트",obj:"katana",c:"#6fa8dc",kind:"테스트"},
  {id:"hashira",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_16.html",title:"나와 맞는 주는?",sub:"9명의 주 가운데 한 명",obj:"mask",c:"#d4554b",kind:"테스트"},
  {id:"sword",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_169.html",title:"내 일륜도 색깔은?",sub:"칼날이 물드는 색",obj:"katana",c:"#e06a8f",kind:"테스트"},
  {id:"quiz-basic",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_17.html",title:"귀칼 입문 퀴즈",sub:"10문제, 계급 받기",obj:"lantern",c:"#d4554b",kind:"퀴즈"},
  {id:"quiz-hard",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_909.html",title:"찐덕후 인증 퀴즈",sub:"생일·이름·뒷이야기",obj:"crow",c:"",kind:"퀴즈"},
  {id:"rush",href:"breath-rush.html",title:"호흡 맞히기 타임어택",sub:"30초 안에 최대한 많이",obj:"wisteria",c:"",kind:"게임"},
  {id:"chosung",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_127.html",title:"귀칼 초성 퀴즈",sub:"ㅌㅈㄹ 는 누구?",obj:"moon",c:"",kind:"퀴즈"},
  {id:"reaction",href:"reaction.html",title:"혈귀 베기 반응속도",sub:"나타나는 순간 베기",obj:"demon",c:"#d4554b",kind:"게임"},
  {id:"type16",href:"https://kimetsu-play.blogspot.com/2026/11/16.html",title:"16유형 성격 테스트",sub:"60문항, 닮은 귀칼 캐릭터까지",obj:"mask",c:"#e9b25f",kind:"성격"},
  {id:"fortune",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_763.html",title:"오늘의 운세",sub:"생년월일로 뽑는 운세 종이 한 장",obj:"lantern",c:"#e8c547",kind:"운세"},
  {id:"tarot",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_710.html",title:"오늘의 타로",sub:"귀칼 캐릭터 타로 78장",obj:"moon",c:"",kind:"운세"},
  {id:"rank2048",href:"rank2048.html",title:"귀살대 계급 2048",sub:"같은 계급 합쳐 주까지",obj:"mask",c:"#e9b25f",kind:"게임"},
  {id:"crow-flight",href:"crow-flight.html",title:"꺾쇠까마귀 비행",sub:"등나무 사이로 날갯짓",obj:"crow",c:"",kind:"게임"},
  {id:"tanjiro-run",href:"tanjiro-run.html",title:"탄지로 달리기",sub:"혈귀 넘고 베며 달리기",obj:"katana",c:"#d4554b",kind:"게임"},
  {id:"breath-match",href:"breath-match.html",title:"호흡 문양 맞추기",sub:"여섯 호흡 문양 매치3",obj:"wisteria",c:"",kind:"게임"},
  {id:"cards",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_22.html",title:"귀살대 카드 놀이터",sub:"캐릭터 카드 60장 모으기",obj:"crow",c:"#d8a531",kind:"게임"},
  {id:"messenger",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_114.html",title:"귀살대 메신저",sub:"캐릭터 26명과 일상톡",obj:"crow",c:"#c4472f",kind:"게임"}
];
window.SITE={GAMES};
/* 외국어판 (2026-11-22): <main data-lang="en|es|pt|id|ja"> 인 페이지. 한국어 쇼핑·투표·카톡은 끄고 화면 문구를 그 언어로.
   SITE.I18N·SITE.EN_PAGES(모든 외국어 글 목록) 는 tools/i18n/make_site_i18n.py 가 tools/i18n/<언어>/ui.json 에서 써 넣는다 */
SITE.isEN=()=>!!document.querySelector("main.en,[data-gk].en,main[data-lang]");
SITE.lang=()=>{const m=document.querySelector("main[data-lang],[data-gk][data-lang]");return m?m.dataset.lang:(SITE.isEN()?"en":"ko")};
SITE.t=(k,v)=>{const L=SITE.I18N||{};let x=(L[SITE.lang()]||L.en||{})[k];if(x==null)x=(L.en||{})[k]||"";if(v)x=x.replace(/\{(\w+)\}/g,(m,n)=>v[n]!=null?v[n]:m);return x};
/*I18N:start*/SITE.I18N={"en":{"lang_name":"English","brand":"Kimetsu Playground","skip":"Skip to main content","other_langs":"Other languages","nav_breath":"Breathing","nav_hashira":"Hashira","nav_sword":"Blade","nav_type16":"16 Types","foot_about":"About","foot_contact":"Contact","foot_privacy":"Privacy","foot_blog":"A fan-made site with personality tests based on Demon Slayer. Results are for fun only and are saved only in this browser.","foot_local":"A fan-made site. Your results are saved only in this browser.","foot_copy":"Demon Slayer: Kimetsu no Yaiba is \u00a9 Koyoharu Gotouge / SHUEISHA, Aniplex, ufotable. This site is not affiliated with the rights holders.","more_h":"Try another test","save_btn":"Save result image","file_prefix":"KimetsuPlayground_","music":"Music","sound":"Sound","theme":"Theme","theme_aria":"Change character theme","theme_dialog":"Character theme","theme_title":"Pick a character theme","theme_sub":"The background pattern and accent color change to that character.","theme_default":"Default","t_questions":"questions","t_results":"results","t_min":"min","t_start":"Start the test","t_back":"Previous","t_prev":"Last result: ","t_friend":"A friend sent you this result. Find out what yours is!","t_kind":"Your result","t_about":"Who you are","t_copy":"Copy result link","t_again":"Try again","t_me2":"Take the test","t_copied":"Result link copied","t_share":"[{title}] My result: {name} \u00b7 {sub}","t_alt":"Illustration of {name}"},"es":{"lang_name":"Espa\u00f1ol","brand":"Kimetsu Playground","skip":"Saltar al contenido principal","other_langs":"Otros idiomas","nav_breath":"Respiraci\u00f3n","nav_hashira":"Hashira","nav_sword":"Espada","nav_type16":"16 tipos","foot_about":"Acerca de","foot_contact":"Contacto","foot_privacy":"Privacidad","foot_blog":"Un sitio hecho por fans con tests de personalidad basados en Demon Slayer. Los resultados son solo para divertirse y se guardan \u00fanicamente en este navegador.","foot_local":"Un sitio hecho por fans. Tus resultados se guardan solo en este navegador.","foot_copy":"Demon Slayer: Kimetsu no Yaiba es \u00a9 Koyoharu Gotouge / SHUEISHA, Aniplex, ufotable. Este sitio no est\u00e1 afiliado a los titulares de los derechos.","more_h":"Prueba otro test","save_btn":"Guardar imagen del resultado","file_prefix":"KimetsuPlayground_","music":"M\u00fasica","sound":"Sonido","theme":"Tema","theme_aria":"Cambiar el tema de personaje","theme_dialog":"Tema de personaje","theme_title":"Elige un tema de personaje","theme_sub":"El fondo y el color de acento cambian al estilo de ese personaje.","theme_default":"Predeterminado","t_questions":"preguntas","t_results":"resultados","t_min":"min","t_start":"Empezar el test","t_back":"Anterior","t_prev":"\u00daltimo resultado: ","t_friend":"Un amigo te envi\u00f3 este resultado. \u00a1Descubre cu\u00e1l es el tuyo!","t_kind":"Tu resultado","t_about":"C\u00f3mo eres","t_copy":"Copiar enlace del resultado","t_again":"Repetir","t_me2":"Hacer el test","t_copied":"Enlace del resultado copiado","t_share":"[{title}] Mi resultado: {name} \u00b7 {sub}","t_alt":"Ilustraci\u00f3n de {name}"},"pt":{"lang_name":"Portugu\u00eas","brand":"Kimetsu Playground","skip":"Pular para o conte\u00fado principal","other_langs":"Outros idiomas","nav_breath":"Respira\u00e7\u00e3o","nav_hashira":"Hashira","nav_sword":"Espada","nav_type16":"16 Tipos","foot_about":"Sobre","foot_contact":"Contato","foot_privacy":"Privacidade","foot_blog":"Um site feito por f\u00e3s com testes de personalidade baseados em Demon Slayer. Os resultados s\u00e3o s\u00f3 por divers\u00e3o e ficam salvos apenas neste navegador.","foot_local":"Um site feito por f\u00e3s. Seus resultados ficam salvos apenas neste navegador.","foot_copy":"Demon Slayer: Kimetsu no Yaiba \u00e9 \u00a9 Koyoharu Gotouge / SHUEISHA, Aniplex, ufotable. Este site n\u00e3o tem v\u00ednculo com os detentores dos direitos.","more_h":"Fa\u00e7a outro teste","save_btn":"Salvar imagem do resultado","file_prefix":"KimetsuPlayground_","music":"M\u00fasica","sound":"Som","theme":"Tema","theme_aria":"Mudar o tema de personagem","theme_dialog":"Tema de personagem","theme_title":"Escolha um tema de personagem","theme_sub":"O padr\u00e3o do fundo e a cor de destaque mudam para os desse personagem.","theme_default":"Padr\u00e3o","t_questions":"perguntas","t_results":"resultados","t_min":"min","t_start":"Come\u00e7ar o teste","t_back":"Anterior","t_prev":"\u00daltimo resultado: ","t_friend":"Algu\u00e9m te mandou este resultado. Descubra qual \u00e9 o seu!","t_kind":"Seu resultado","t_about":"Como voc\u00ea \u00e9","t_copy":"Copiar link do resultado","t_again":"Fazer de novo","t_me2":"Fazer o teste","t_copied":"Link do resultado copiado","t_share":"[{title}] Meu resultado: {name} \u00b7 {sub}","t_alt":"Ilustra\u00e7\u00e3o de {name}"},"id":{"lang_name":"Bahasa Indonesia","brand":"Kimetsu Playground","skip":"Langsung ke konten utama","other_langs":"Bahasa lain","nav_breath":"Pernapasan","nav_hashira":"Hashira","nav_sword":"Pedang","nav_type16":"16 Tipe","foot_about":"Tentang","foot_contact":"Kontak","foot_privacy":"Privasi","foot_blog":"Situs buatan fans berisi tes kepribadian ala Demon Slayer. Hasilnya cuma buat seru-seruan dan hanya disimpan di browser ini.","foot_local":"Situs buatan fans. Hasil kamu hanya disimpan di browser ini.","foot_copy":"Demon Slayer: Kimetsu no Yaiba \u00a9 Koyoharu Gotouge / SHUEISHA, Aniplex, ufotable. Situs ini tidak berafiliasi dengan pemegang hak cipta.","more_h":"Coba tes lainnya","save_btn":"Simpan gambar hasil","file_prefix":"KimetsuPlayground_","music":"Musik","sound":"Suara","theme":"Tema","theme_aria":"Ganti tema karakter","theme_dialog":"Tema karakter","theme_title":"Pilih tema karakter","theme_sub":"Motif latar dan warna aksen akan berubah sesuai karakter yang kamu pilih.","theme_default":"Bawaan","t_questions":"pertanyaan","t_results":"hasil","t_min":"menit","t_start":"Mulai tes","t_back":"Sebelumnya","t_prev":"Hasil terakhir: ","t_friend":"Temanmu ngirim hasil ini. Yuk, cari tahu hasil kamu!","t_kind":"Hasil kamu","t_about":"Seperti apa kamu","t_copy":"Salin link hasil","t_again":"Coba lagi","t_me2":"Ikut tesnya","t_copied":"Link hasil sudah disalin","t_share":"[{title}] Hasilku: {name} \u00b7 {sub}","t_alt":"Ilustrasi {name}"},"ja":{"lang_name":"\u65e5\u672c\u8a9e","brand":"\u9b3c\u6ec5\u30d7\u30ec\u30a4\u30b0\u30e9\u30a6\u30f3\u30c9","skip":"\u672c\u6587\u3078\u30b9\u30ad\u30c3\u30d7","other_langs":"\u307b\u304b\u306e\u8a00\u8a9e","nav_breath":"\u547c\u5438","nav_hashira":"\u67f1","nav_sword":"\u65e5\u8f2a\u5200","nav_type16":"16\u30bf\u30a4\u30d7","foot_about":"\u3053\u306e\u30b5\u30a4\u30c8\u306b\u3064\u3044\u3066","foot_contact":"\u304a\u554f\u3044\u5408\u308f\u305b","foot_privacy":"\u30d7\u30e9\u30a4\u30d0\u30b7\u30fc","foot_blog":"\u300e\u9b3c\u6ec5\u306e\u5203\u300f\u3092\u30c6\u30fc\u30de\u306b\u3057\u305f\u6027\u683c\u8a3a\u65ad\u3092\u307e\u3068\u3081\u305f\u30d5\u30a1\u30f3\u30b5\u30a4\u30c8\u3067\u3059\u3002\u7d50\u679c\u306f\u304a\u904a\u3073\u3068\u3057\u3066\u697d\u3057\u3093\u3067\u304f\u3060\u3055\u3044\u3002\u306a\u304a\u3001\u8a3a\u65ad\u7d50\u679c\u306f\u3053\u306e\u30d6\u30e9\u30a6\u30b6\u306b\u3060\u3051\u4fdd\u5b58\u3055\u308c\u307e\u3059\u3002","foot_local":"\u30d5\u30a1\u30f3\u304c\u4f5c\u3063\u305f\u30b5\u30a4\u30c8\u3067\u3059\u3002\u8a3a\u65ad\u7d50\u679c\u306f\u3053\u306e\u30d6\u30e9\u30a6\u30b6\u306b\u3060\u3051\u4fdd\u5b58\u3055\u308c\u307e\u3059\u3002","foot_copy":"\u300e\u9b3c\u6ec5\u306e\u5203\u300f\u00a9\u543e\u5ce0\u547c\u4e16\u6674\uff0f\u96c6\u82f1\u793e\u30fb\u30a2\u30cb\u30d7\u30ec\u30c3\u30af\u30b9\u30fbufotable\u3002\u5f53\u30b5\u30a4\u30c8\u306f\u975e\u516c\u5f0f\u30d5\u30a1\u30f3\u30b5\u30a4\u30c8\u3067\u3042\u308a\u3001\u6a29\u5229\u8005\u3068\u306f\u4e00\u5207\u95a2\u4fc2\u3042\u308a\u307e\u305b\u3093\u3002","more_h":"\u307b\u304b\u306e\u8a3a\u65ad\u3082\u3084\u3063\u3066\u307f\u308b","save_btn":"\u7d50\u679c\u753b\u50cf\u3092\u4fdd\u5b58","file_prefix":"KimetsuPlayground_","music":"\u97f3\u697d","sound":"\u52b9\u679c\u97f3","theme":"\u30c6\u30fc\u30de","theme_aria":"\u30ad\u30e3\u30e9\u30af\u30bf\u30fc\u30c6\u30fc\u30de\u3092\u5909\u66f4","theme_dialog":"\u30ad\u30e3\u30e9\u30af\u30bf\u30fc\u30c6\u30fc\u30de","theme_title":"\u30ad\u30e3\u30e9\u30af\u30bf\u30fc\u30c6\u30fc\u30de\u3092\u9078\u3076","theme_sub":"\u80cc\u666f\u306e\u67c4\u3068\u30a2\u30af\u30bb\u30f3\u30c8\u30ab\u30e9\u30fc\u304c\u3001\u9078\u3093\u3060\u30ad\u30e3\u30e9\u30af\u30bf\u30fc\u4ed5\u69d8\u306b\u5909\u308f\u308a\u307e\u3059\u3002","theme_default":"\u30c7\u30d5\u30a9\u30eb\u30c8","t_questions":"\u554f","t_results":"\u30bf\u30a4\u30d7","t_min":"\u5206","t_start":"\u8a3a\u65ad\u3092\u306f\u3058\u3081\u308b","t_back":"\u524d\u306e\u8cea\u554f\u3078","t_prev":"\u524d\u56de\u306e\u7d50\u679c\uff1a","t_friend":"\u53cb\u3060\u3061\u304b\u3089\u5c4a\u3044\u305f\u8a3a\u65ad\u7d50\u679c\u3067\u3059\u3002\u3042\u306a\u305f\u306f\u4f55\u30bf\u30a4\u30d7\u304b\u8a3a\u65ad\u3057\u3066\u307f\u3088\u3046\uff01","t_kind":"\u3042\u306a\u305f\u306e\u7d50\u679c","t_about":"\u3042\u306a\u305f\u306f\u3053\u3093\u306a\u4eba","t_copy":"\u7d50\u679c\u306e\u30ea\u30f3\u30af\u3092\u30b3\u30d4\u30fc","t_again":"\u3082\u3046\u4e00\u5ea6\u8a3a\u65ad\u3059\u308b","t_me2":"\u81ea\u5206\u3082\u8a3a\u65ad\u3059\u308b","t_copied":"\u7d50\u679c\u306e\u30ea\u30f3\u30af\u3092\u30b3\u30d4\u30fc\u3057\u307e\u3057\u305f","t_share":"\u3010{title}\u3011\u79c1\u306e\u7d50\u679c\u306f\u300c{name}\u300d\u3067\u3057\u305f\uff01 {sub}","t_alt":"{name}\u306e\u30a4\u30e9\u30b9\u30c8"}};
SITE.EN_PAGES=[
  {"id":"breath-en","href":"breath-en.html","title":"Which Breathing Style Are You?","ko":"breath","lang":"en"},
  {"id":"hashira-en","href":"hashira-en.html","title":"Which Hashira Are You?","ko":"hashira","lang":"en"},
  {"id":"sword-en","href":"sword-en.html","title":"What Color Is Your Nichirin Blade?","ko":"sword","lang":"en"},
  {"id":"type16-en","href":"type16-en.html","title":"16 Personalities Test: Which Demon Slayer Character Are You?","ko":"type16","lang":"en"},
  {"id":"breath-es","href":"breath-es.html","title":"\u00bfQu\u00e9 Respiraci\u00f3n de Demon Slayer eres?","ko":"breath","lang":"es"},
  {"id":"hashira-es","href":"hashira-es.html","title":"\u00bfQu\u00e9 Hashira de Demon Slayer eres?","ko":"hashira","lang":"es"},
  {"id":"sword-es","href":"sword-es.html","title":"\u00bfDe qu\u00e9 color es tu Espada Nichirin?","ko":"sword","lang":"es"},
  {"id":"type16-es","href":"type16-es.html","title":"Test de 16 personalidades: \u00bfQu\u00e9 personaje de Demon Slayer eres?","ko":"type16","lang":"es"},
  {"id":"breath-pt","href":"breath-pt.html","title":"Quiz: qual Respira\u00e7\u00e3o de Demon Slayer combina com voc\u00ea?","ko":"breath","lang":"pt"},
  {"id":"hashira-pt","href":"hashira-pt.html","title":"Quiz Demon Slayer: qual Hashira voc\u00ea \u00e9?","ko":"hashira","lang":"pt"},
  {"id":"sword-pt","href":"sword-pt.html","title":"Teste Demon Slayer: qual a cor da sua Espada Nichirin?","ko":"sword","lang":"pt"},
  {"id":"type16-pt","href":"type16-pt.html","title":"Teste de personalidade estilo MBTI: qual personagem de Demon Slayer voc\u00ea \u00e9?","ko":"type16","lang":"pt"},
  {"id":"breath-id","href":"breath-id.html","title":"Tes Pernapasan Demon Slayer: Kamu Pengguna Pernapasan Apa?","ko":"breath","lang":"id"},
  {"id":"hashira-id","href":"hashira-id.html","title":"Tes Hashira Demon Slayer: Kamu Hashira yang Mana?","ko":"hashira","lang":"id"},
  {"id":"sword-id","href":"sword-id.html","title":"Tes Warna Pedang Nichirin: Pedangmu Warna Apa?","ko":"sword","lang":"id"},
  {"id":"type16-id","href":"type16-id.html","title":"Tes 16 Kepribadian: Kamu Karakter Demon Slayer yang Mana?","ko":"type16","lang":"id"},
  {"id":"breath-ja","href":"breath-ja.html","title":"\u3042\u306a\u305f\u306f\u4f55\u306e\u547c\u5438\uff1f\u9b3c\u6ec5\u306e\u5203 \u547c\u5438\u8a3a\u65ad","ko":"breath","lang":"ja"},
  {"id":"hashira-ja","href":"hashira-ja.html","title":"\u3042\u306a\u305f\u306f\u3069\u306e\u67f1\uff1f\u9b3c\u6ec5\u306e\u5203 \u67f1\u8a3a\u65ad","ko":"hashira","lang":"ja"},
  {"id":"sword-ja","href":"sword-ja.html","title":"\u3042\u306a\u305f\u306e\u65e5\u8f2a\u5200\u306f\u4f55\u8272\uff1f\u9b3c\u6ec5\u306e\u5203 \u65e5\u8f2a\u5200\u8a3a\u65ad","ko":"sword","lang":"ja"},
  {"id":"type16-ja","href":"type16-ja.html","title":"\u9b3c\u6ec5\u306e\u5203 MBTI\u98a816\u30bf\u30a4\u30d7\u8a3a\u65ad\uff5c\u3042\u306a\u305f\u306b\u4f3c\u305f\u30ad\u30e3\u30e9\u306f\u8ab0\uff1f","ko":"type16","lang":"ja"}];/*I18N:end*/
SITE.EXTRA_PAGES=[{id:"shop",href:"https://kimetsu-play.blogspot.com/2026/11/blog-post_142.html",title:"귀칼 굿즈샵"}];

/* 쿠팡 파트너스 배너
   파트너스 사이트 → 다이나믹 배너 → 코드 유형 'iframe' 으로 받은 코드에서 src 주소만 아래에 넣는다.
   비워 두면 배너가 나오지 않는다(이 맥에서 미리 볼 때만 자리 표시). */
const COUPANG={src:"",height:140};
function adSlot(){
  const local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if(!COUPANG.src&&!local)return null;
  const box=document.createElement("aside");box.className="ad-slot";box.setAttribute("aria-label","광고");
  box.innerHTML=COUPANG.src
    ?`<iframe src="${COUPANG.src}" height="${COUPANG.height}" frameborder="0" scrolling="no" referrerpolicy="unsafe-url" loading="lazy" title="쿠팡 추천 상품"></iframe>`
    :`<div class="ad-ph" style="height:${COUPANG.height}px">쿠팡 파트너스 배너 자리 (코드를 넣으면 여기에 나와요)</div>`;
  box.insertAdjacentHTML("beforeend",`<p class="ad-note">이 배너는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>`);
  return box;
}

/* 추천 굿즈(쿠팡 파트너스). 상품은 assets/products.js 의 window.GK_PRODUCTS 에서 온다 */
/* 가격 정보가 없어 이름으로 값을 짐작한다: 0 = 싼 편(키링·뱃지·스티커·폰케이스 등), 1 = 보통, 2 = 비싼 편(1/8 스케일·대형 스태츄·LED 검 등).
   학생 손님이 많아서 싼 물건을 앞에 두고, 비싼 건 진열대 맨 뒤로 보낸다 (2026-11-20) */
SITE.tier=n=>{n=n||"";
  if(/1\/[4-8]|스케일|ARTFX|코토부키야|애니플렉스|ANIPLEX|루카푸|피규아츠|피규어츠|Figuarts|TAMASHII|타마시|[AB]상|라스트 ?원|도색 ?완성|스태츄|스테츄|\bGK\b|전권|BOX ?버전|이불|러그|커튼|LED ?검|발광|가습기|무드등|넨도로이드|figma|굿스마일|풀세트|전신/i.test(n))return 2;
  if(/\bGEM\b/.test(n)&&!/테노히라|룩업|손바닥/.test(n))return 2;
  const cm=+((n.match(/(\d{2})\s*cm/i)||[])[1]||0);if(cm>=25&&/피규어|인형/.test(n))return 2;
  return /키링|키홀더|열쇠|키체인|배지|뱃지|스티커|엽서|책갈피|볼펜|젤펜|필통|메모|노트|카드|그립톡|스마트톡|케이스|양말|자석|마그넷|캔디|사탕|머리끈|헤어핀|부채|랜덤|블라인드|가챠|캡슐|아크릴|코롯토|미니|네임|태그|파우치|머그|컵|손거울|파일|브로마이드|포스터/i.test(n)?0:1};
/* 값 순서(싼 것 먼저)로, 같은 값 안에서는 종류를 번갈아 섞어 한 종류만 몰리지 않게 */
/* 눈길 가는 상품 먼저 (2026-11-27, 클릭률): 불빛·홀로그램·미니어처처럼 신기하거나, 귀엽고 예쁜 소품·피규어에 점수.
   흔한 스티커·데칼·케이스는 뒤로. 값 순서(싼 것 먼저)는 그대로 두고 같은 값 안에서만 앞당긴다 */
SITE.wow=p=>{const n=(p&&p.name)||"";let s=0;
  if(/무드등|조명|LED|발광|램프|라이트|스펙트럼|렌티큘러|홀로그램|야광|오르골|스노우볼|디오라마|미니어처|크리스탈|유리|금속|메탈/i.test(n))s+=3;
  if(/블록|블럭|레고|퍼즐|키캡|일륜도|목검|부채|족자|자수|도자기|텀블러|머그|컵|시계/.test(n))s+=2;
  if(/넨도로이드|룩업|큐포스켓|Qposket|가챠|냥코|마네키|고양이|쁘띠|누이|인형|쿠션|미니|귀여운|말랑/i.test(n))s+=2;
  if(/아크릴 ?(스탠드|블럭|블록)/.test(n))s+=1;if(p.off)s+=1;
  if(/스티커|데칼|케이스|양말|볼펜|노트|필름|커버/.test(n))s-=1;
  return s};
SITE.products=()=>{const a=window.GK_PRODUCTS;if(!Array.isArray(a))return[];if(a._sorted)return a;
  a.forEach(p=>{if(p.t==null)p.t=SITE.tier(p.name);if(p.w==null)p.w=SITE.wow(p)});a.sort((x,y)=>y.w-x.w);const out=[];
  [0,1,2].forEach(t=>{const by={};a.filter(p=>p.t===t).forEach(p=>(by[p.cat]=by[p.cat]||[]).push(p));const ks=Object.keys(by);
    for(let i=0;out.length<a.length&&ks.some(k=>by[k][i]);i++)ks.forEach(k=>{if(by[k][i])out.push(by[k][i])})});
  a.splice(0,a.length,...out);a._sorted=1;return a};
SITE.cheap=l=>l.filter(p=>p.t===0).concat(l.filter(p=>p.t===1));
/* 쿠팡 파트너스 간편 링크로 발급한 검색 결과 링크 (2026-11-17) */
SITE.COUPANG_SEARCH=[
  ["전체","https://link.coupang.com/a/iKvBYrhMw8"],
  ["피규어","https://link.coupang.com/a/iKvDjetMLQ"],
  ["굿즈","https://link.coupang.com/a/iKvDyUBfrg"],
  ["만화책","https://link.coupang.com/a/iKvDOuJGRU"],
  ["코스프레","https://link.coupang.com/a/iKvD3ZGkOy"],
  ["문구","https://link.coupang.com/a/iKvEjDopFc"]
];
/* 쿠팡 링크 바로 아래에 쿠팡 파트너스 대가성 문구를 항상 붙인다 (공정위 추천·보증 심사지침) */
SITE.NV_NOTE="이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.";
SITE.CP_NOTE="이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";
/* 칩 이름은 아이들이 누르고 싶게 짧고 귀엽게 (2026-11-21 사용자 요청) */
SITE.CHIP_LABEL={"전체":"✨ 귀칼 굿즈 다 보기","피규어":"🗡️ 피규어","굿즈":"🎁 굿즈","만화책":"📚 만화책","코스프레":"👘 코스프레","문구":"✏️ 문구"};
/* 쿠팡 운영정책 4.1: "도와주세요" 같은 클릭유도 문구 금지 → 응원 문구는 비워 둔다 (2026-11-22) */
SITE.THANKS="";
SITE.searchChips=()=>`<div class="cchips">${SITE.COUPANG_SEARCH.map(([k,u])=>`<a class="cchip" href="${u}" target="_blank" rel="sponsored noopener">${SITE.CHIP_LABEL[k]||k}</a>`).join("")}</div><p class="ad-note cp-note">${SITE.CP_NOTE}${SITE.THANKS?`<span class="thanks"> ${SITE.THANKS}</span>`:""}</p>`;
/* 오늘의 특가(골드박스) 카드 — 카드 문구에 쿠팡·로켓배송 단어는 넣지 않는다(사용자 요청). 기본 배너 대신 사이트 디자인으로 만든 카드 (2026-11-22)
   파트너스 → 링크 생성 → 골드박스 링크를 아래에 넣으면 나타난다. 비워 두면 안 보인다. */
SITE.GOLDBOX="https://link.coupang.com/a/iR8G1w8SwC";
SITE.dealCard=()=>SITE.GOLDBOX?`<a class="deal" href="${SITE.GOLDBOX}" target="_blank" rel="sponsored noopener"><span class="deal-seal" aria-hidden="true">特價</span><span class="deal-txt"><small>매일 바뀌는 하루 한정 할인</small><b>오늘의 특가</b><em>오늘만 할인하는 상품 모음</em></span><span class="deal-go">특가 보러 가기</span></a>`:"";
/* 결과별 쿠팡 검색 링크 (2026-11-22). 데이터는 tools/make_rlinks.py 가 아래 표시 사이에 쓴다.
   검색 결과로 가는 링크라 버튼은 '둘러보기'. 화면 문구에 쿠팡·로켓배송 단어는 쓰지 않는다. */
/*RL:start*/SITE.RL={"c":{"tanjiro":["탄지로","탄지로 굿즈 둘러보기","https://link.coupang.com/a/iR9RHTzUeO","체크무늬 담요 둘러보기","https://link.coupang.com/a/iR9RHXrpPU"],"nezuko":["네즈코","네즈코 굿즈 둘러보기","https://link.coupang.com/a/iR9RHZYjiS","분홍 리본 머리끈 둘러보기","https://link.coupang.com/a/iR9RH2WFwW"],"zenitsu":["젠이츠","젠이츠 굿즈 둘러보기","https://link.coupang.com/a/iR9RH6wzZY","번개 무드등 둘러보기","https://link.coupang.com/a/iR9RH85PrM"],"inosuke":["이노스케","이노스케 굿즈 둘러보기","https://link.coupang.com/a/iR9RIca3TE","멧돼지 인형 둘러보기","https://link.coupang.com/a/iR9RIfq1fM"],"giyu":["기유","기유 굿즈 둘러보기","https://link.coupang.com/a/iR9RIjz7YW","물결 무드등 둘러보기","https://link.coupang.com/a/iR9RIl9nqK"],"rengoku":["렌고쿠","렌고쿠 굿즈 둘러보기","https://link.coupang.com/a/iR9SfnossC","불꽃 무드등 둘러보기","https://link.coupang.com/a/iR9SfqWSd2"],"uzui":["텐겐","텐겐 굿즈 둘러보기","https://link.coupang.com/a/iR9SftPdvw","보석 스티커 둘러보기","https://link.coupang.com/a/iR9SfwLdKK"],"muichiro":["무이치로","무이치로 굿즈 둘러보기","https://link.coupang.com/a/iR9SfASPMi","미니 가습기 둘러보기","https://link.coupang.com/a/iR9SfD1UUC"],"mitsuri":["미츠리","미츠리 굿즈 둘러보기","https://link.coupang.com/a/iR9SfGjzem","벚꽃 키링 둘러보기","https://link.coupang.com/a/iR9SfIXYlw"],"shinobu":["시노부","시노부 굿즈 둘러보기","https://link.coupang.com/a/iR9SfMeMYS","나비 머리핀 둘러보기","https://link.coupang.com/a/iR9SfO6gY8"],"obanai":["오바나이","오바나이 굿즈 둘러보기","https://link.coupang.com/a/iR9SMHJnau","흰 뱀 인형 둘러보기","https://link.coupang.com/a/iR9SMKiCCi"],"sanemi":["사네미","사네미 굿즈 둘러보기","https://link.coupang.com/a/iR9SMNeCRw","바람개비 둘러보기","https://link.coupang.com/a/iR9SMQ4DK0"],"gyomei":["교메이","교메이 굿즈 둘러보기","https://link.coupang.com/a/iR9SMUkA68","염주 팔찌 둘러보기","https://link.coupang.com/a/iR9SMYaB0C"],"kanao":["카나오","카나오 굿즈 둘러보기","https://link.coupang.com/a/iR9SM1jG8W","꽃 머리핀 둘러보기","https://link.coupang.com/a/iR9SM4axIO"],"tamayo":["타마요","귀칼 굿즈 둘러보기","https://link.coupang.com/a/iR9SM66xX2","고양이 인형 둘러보기","https://link.coupang.com/a/iR9SNaWyRw"],"hotaru":["호타루","귀칼 굿즈 둘러보기","https://link.coupang.com/a/iR9SM66xX2","풍경 장식 둘러보기","https://link.coupang.com/a/iR9TjREvAa"]},"g":{"fortune":["행운의 키링 둘러보기","https://link.coupang.com/a/iR9TjUlgGa"],"tarot":["타로카드 둘러보기","https://link.coupang.com/a/iR9TjXDz08"],"quiz":["귀칼 만화책 둘러보기","https://link.coupang.com/a/iR9TjZVekS"]},"t16":{"INTJ":"shinobu","INTP":"tamayo","ENTJ":"uzui","ENTP":"hotaru","INFJ":"gyomei","INFP":"kanao","ENFJ":"tanjiro","ENFP":"mitsuri","ISTJ":"obanai","ISFJ":"giyu","ESTJ":"sanemi","ESFJ":"rengoku","ISTP":"muichiro","ISFP":"nezuko","ESTP":"inosuke","ESFP":"zenitsu"}};/*RL:end*/
SITE.rlBox=(box,chars=[])=>{const R=SITE.RL;if(!R)return "";
  const btn=(t,u,cls)=>u?`<a class="rl-btn${cls||""}" href="${u}" target="_blank" rel="sponsored noopener">${t}</a>`:"";
  const ttl=document.title||"",txt=(box&&box.textContent)||"";
  let k=chars.find(x=>R.c[x]);
  if(!k&&/16유형/.test(ttl)){const m=txt.match(/\b([EI][SN][TF][JP])\b/);if(m&&R.t16[m[1]]&&R.c[R.t16[m[1]]])k=R.t16[m[1]]}
  let head,bs;
  if(/운세/.test(ttl)&&R.g.fortune){head="오늘의 행운을 더해 줄 아이템";bs=btn(R.g.fortune[0],R.g.fortune[1]," rl-go")+(k?btn(R.c[k][1],R.c[k][2]):"")}
  else if(/타로/.test(ttl)&&R.g.tarot){head="타로와 함께 보면 좋은 아이템";bs=btn(R.g.tarot[0],R.g.tarot[1]," rl-go")+(k?btn(R.c[k][1],R.c[k][2]):"")}
  else if(k){const c=R.c[k],l=c[0].charCodeAt(c[0].length-1),jo=l>=0xAC00&&l<=0xD7A3&&(l-0xAC00)%28?"을":"를";
    head=`${c[0]}${jo} 닮은 당신에게 어울리는 아이템`;bs=btn(c[3],c[4]," rl-go")+btn(c[1],c[2])}
  else if(/퀴즈/.test(ttl)&&R.g.quiz){head="귀칼 덕후에게 어울리는 아이템";bs=btn(R.g.quiz[0],R.g.quiz[1]," rl-go")}
  else return "";
  const face=k&&SITE.GK_HAS_CHAR(k)?`<img class="rl-face" src="${SITE.img("char-"+k+".webp")}" alt="" loading="lazy" onerror="this.remove()">`:`<span class="rl-face rl-seal" aria-hidden="true">縁</span>`;
  return `<div class="rl"><div class="rl-top">${face}<div><small class="rl-kick">결과와 어울리는 아이템</small><b class="rl-head">${head}</b></div></div><div class="rl-btns">${bs}</div><p class="ad-note cp-note rl-note">${SITE.CP_NOTE}</p></div>`};
/* 결과 공개 연출 (2026-11-22): 결과색 빛 + 붉은 낙관 → 카드가 펼쳐지며 등장 → 그림에 빛이 스치고 불꽃이 흩어진다.
   box 안의 첫 article(--gc 결과색)을 대상으로. 움직임 줄이기 설정이면 아무것도 하지 않는다. */
SITE.resultReveal=(box,mark)=>{try{
  if(!box||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const art=box.querySelector("article")||box;const gc=(getComputedStyle(art).getPropertyValue("--gc")||"").trim()||"#c9a15a";
  const ov=document.createElement("div");ov.className="rvl-ov";ov.style.setProperty("--gc",gc);ov.setAttribute("aria-hidden","true");
  ov.innerHTML=`<i class="rvl-glow"></i><i class="rvl-ring"></i><span class="rvl-seal">${mark||"結"}</span>`;
  document.body.append(ov);setTimeout(()=>ov.remove(),1500);
  art.classList.remove("rvl-card");void art.offsetWidth;art.classList.add("rvl-card");
  const pic=art.querySelector(".lg-pic,.mb-pic,.mb-hero img")||art;
  setTimeout(()=>{const r=pic.getBoundingClientRect(),fx=document.createElement("div");fx.className="rvl-fx";fx.setAttribute("aria-hidden","true");
    fx.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--gc:${gc}`;
    fx.innerHTML=Array.from({length:26},(_,i)=>{const a=(i/26)*360+Math.random()*14,d=90+Math.random()*150,s=4+Math.random()*7;
      return `<b style="--a:${a}deg;--d:${d}px;--s:${s}px;--t:${(.75+Math.random()*.6).toFixed(2)}s;--w:${(Math.random()*.15).toFixed(2)}s"></b>`}).join("");
    document.body.append(fx);setTimeout(()=>fx.remove(),1700);
    pic.classList.remove("rvl-shine");void pic.offsetWidth;pic.classList.add("rvl-shine");
    if(SITE.sfx)SITE.sfx("pop")},820);
}catch(e){}};
SITE.GK_HAS_CHAR=k=>["giyu","gyomei","inosuke","kanao","mitsuri","muichiro","nezuko","obanai","rengoku","sanemi","shinobu","tanjiro","uzui","zenitsu"].includes(k);
/* 캐릭터 하나의 둘러보기 링크 (홈 진열대에서 캐릭터를 골랐을 때 씀) */
SITE.charLink=k=>{const c=SITE.RL&&SITE.RL.c[k];return c&&c[2]?`<a class="rl-btn rl-mini" href="${c[2]}" target="_blank" rel="sponsored noopener">${c[1]}</a>`:""};
/* 상품 목록에 들어 있는 제휴처에 맞춰 공정위 안내 문구를 만든다 */
SITE.disclose=()=>{const s=new Set(SITE.products().map(p=>p.src||"coupang"));if(SITE.COUPANG_SEARCH.length)s.add("coupang");const t=[];
  /* 두 곳 다 있으면 한 문장으로 짧게 (2026-11-19 사용자 요청) */
  const nv=s.has("naver"),cp=s.has("coupang");
  if(nv&&cp)return "이 포스팅은 네이버 쇼핑 커넥트 및 쿠팡 파트너스 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.";
  if(nv)return SITE.NV_NOTE;if(cp)return SITE.CP_NOTE;
  return "이 포스팅은 제휴 마케팅 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다."};
Object.defineProperty(SITE,"DISCLOSE",{get:()=>SITE.disclose()});
const DISCLOSE_OF=()=>SITE.disclose();
const CAT_ART={"피규어":()=>OBJ.katana("#6fa8dc"),"굿즈":()=>OBJ.lantern("#d4554b"),"만화책":()=>OBJ.crow(),"코스프레":()=>OBJ.mask(),"문구":()=>OBJ.wisteria(),"인테리어":()=>OBJ.moon(),"폰·차량":()=>OBJ.crow()};
SITE.won=n=>n?Number(n).toLocaleString("ko-KR")+"원":"";
SITE.productCard=p=>`<a class="pcard" href="${p.url}" target="_blank" rel="sponsored noopener"><span class="pimg${p.img?"":" art"}">${p.img?`<img src="${p.img}" alt="" loading="lazy" referrerpolicy="no-referrer">`:(CAT_ART[p.cat]||CAT_ART["굿즈"])()}</span><span class="pinfo"><b>${p.name}</b><span class="pprice">구경하러 가기 ›</span></span></a>`;
/* 캐릭터 → 상품 이름 검색어 (메인 화면 캐릭터 필터와 같은 기준) */
SITE.CHAR={tanjiro:["탄지로",/탄지로/],nezuko:["네즈코",/네즈코/],zenitsu:["젠이츠",/젠이츠|젠이쓰/],inosuke:["이노스케",/이노스케/],rengoku:["렌고쿠",/렌고쿠|쿄쥬로|쿄주로/],
  giyu:["기유",/기유|토미오카/],shinobu:["시노부",/시노부/],muichiro:["무이치로",/무이치로/],uzui:["텐겐",/텐겐|우즈이/],mitsuri:["미츠리",/미츠리|칸로지/],
  sanemi:["사네미",/사네미/],obanai:["오바나이",/오바나이|이구로/],kanao:["카나오",/카나오/],gyomei:["교메이",/교메이|히메지마/],muzan:["무잔",/무잔/],akaza:["아카자",/아카자/],kokushibo:["코쿠시보",/코쿠시보/]};
/* 이름(예: "코쵸 시노부", "탄지로와 네즈코")에서 캐릭터 키들을 찾는다 */
SITE.charKeys=name=>Object.keys(SITE.CHAR).filter(k=>SITE.CHAR[k][1].test(name||""));
/* 결과 → 캐릭터 (호흡·일륜도는 그 호흡·칼의 대표 캐릭터) */
SITE.RESULT_CHAR={breath:{water:"giyu",flame:"rengoku",thunder:"zenitsu",beast:"inosuke",wind:"sanemi",stone:"gyomei",mist:"muichiro",flower:"kanao",love:"mitsuri",serpent:"obanai",insect:"shinobu",sound:"uzui"},
  sword:{black:"tanjiro",blue:"giyu",red:"rengoku",yellow:"zenitsu",green:"sanemi",gray:"gyomei",white:"muichiro",pink:"mitsuri",purple:"shinobu",serpent:"obanai",beast:"inosuke"}};
SITE.promo=(title="귀칼 팬이 많이 보는 굿즈",n=4,chars=[])=>{
  const sh=a=>a.slice().sort(()=>Math.random()-.5),all=SITE.products(),cheap=all.filter(p=>p.t===0),list=cheap.length>=40?cheap:SITE.cheap(all);
  const rx=chars.map(k=>SITE.CHAR[k]&&SITE.CHAR[k][1]).filter(Boolean);
  const mine=rx.length?sh(list.filter(p=>rx.some(r=>r.test(p.name)))):[];
  const pick=mine.slice(0,n).concat(sh(list.filter(p=>!mine.includes(p))).slice(0,Math.max(0,n-mine.length)));
  const el=document.createElement("aside");el.className="promo";el.setAttribute("aria-label","추천 굿즈");
  el.innerHTML=`${SITE._rl||""}<div class="promo-head"><b>${title}</b><a href="${SITE.shopHref||"https://kimetsu-play.blogspot.com/2026/11/blog-post_142.html"}">굿즈샵 전체 보기</a></div>${pick.length?`<div class="promo-grid">${pick.map(SITE.productCard).join("")}</div>`:""}${SITE.dealCard()}<div class="promo-sub">종류별로 더 구경하기</div>${SITE.searchChips()}`;
  return el;
};
/* 결과 화면이 열릴 때 엔진이 부른다 */
/* 결과에 계급이 있으면 붉은 낙관으로 계급 한자를 크게 보여 준다 */
SITE.rankSeal=el=>{try{if(!el||el.querySelector(".seal[data-big]"))return;const hero=el.querySelector(".result-hero");if(!hero)return;
  if(hero.querySelector(".obj img,.obj .seal,.obj svg:not(:empty)"))return;
  const m=(el.textContent||"").match(/계급\s*「(.)」/);if(!m)return;
  const H={"주":"柱","갑":"甲","을":"乙","병":"丙","정":"丁","무":"戊","기":"己","경":"庚","신":"辛","임":"壬","계":"癸"};if(!H[m[1]])return;
  const d=document.createElement("div");d.className="rank-seal";d.innerHTML=`<span class="seal" data-big="1" style="--c:#a92a22">${H[m[1]]}</span>`;
  const tag=hero.querySelector(".tag");tag?tag.after(d):hero.prepend(d);}catch(e){}};
/* 테스트 완료 보상: 결과 화면에 '카드 한 장 받기' (카드 놀이터로 이동해서 받음, 테스트마다 하루 1장) */
SITE.cardRewardBox=box=>{try{if(!window.GKC||!box)return;const pg=box.closest("[data-gk]")||document.querySelector("[data-gk]");const id=(pg&&pg.dataset.gk)||(window.TEST&&TEST.id)||(window.QUIZ&&QUIZ.id)||(location.pathname.split("/").pop()||"").replace(/\.html$/,"");
  if(!id||!GKC.TESTS.some(t=>t[0]===id))return;const old=box.querySelector(".gkc-rw");if(old)old.remove();const done=GKC.testDone(id);
  const d=document.createElement("div");d.className="gkc-rw";
  d.innerHTML=`<span class="gkc-rw-ic" aria-hidden="true">札</span><div><b>${done?"오늘 이 테스트 카드는 받았어요":"테스트 완료! 귀살대 카드 한 장 받기"}</b><small>${done?"카드 놀이터에서 모은 카드를 확인해 보세요":"카드 놀이터에서 바로 받을 수 있어요 · 테스트마다 하루 한 장"}</small></div><a class="tz-btn" href="https://kimetsu-play.blogspot.com/2026/11/blog-post_22.html" data-reward="${done?"":id}">${done?"카드 놀이터":"카드 받기"}</a>`;
  box.append(d);if(window.GK_BLOGGER&&SITE.resolveLinks)SITE.resolveLinks()}catch(e){}};
document.addEventListener("click",e=>{const a=e.target.closest("a[data-reward]");if(!a||!a.dataset.reward)return;e.preventDefault();location.href=a.href.split("#")[0]+"#reward="+a.dataset.reward});
/* ---------- 해 본 것 기록 (2026-11-27): 홈 첫 화면·놀이터 순서를 '안 해 본 것 먼저'로 돌리고, 결과 아래 '다음 판'을 고른다.
   이 기기 localStorage 한 칸(gk-seen)에 {id:{n:횟수,d:마지막 날짜}} 만 둔다. 이름·로그인 같은 개인 정보는 없다. */
SITE.PLAY_ORDER=["type16","breath","sword","hashira","quiz-hard","chosung","quiz-basic","fortune","tarot"];
SITE.DAILY=["fortune","tarot"];
SITE.day=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
SITE.seen=()=>{try{return JSON.parse(localStorage.getItem("gk-seen")||"{}")||{}}catch(e){return{}}};
SITE.mark=id=>{if(!id)return;try{const s=SITE.seen(),o=s[id]||{n:0};o.n++;o.d=SITE.day();s[id]=o;localStorage.setItem("gk-seen",JSON.stringify(s))}catch(e){}};
SITE.done=(id,s)=>{s=s||SITE.seen();const o=s[id];if(!o)return false;return SITE.DAILY.includes(id)?o.d===SITE.day():true};
SITE.pageId=box=>{const pg=(box&&box.closest&&box.closest("[data-gk]"))||document.querySelector("[data-gk]");return (pg&&pg.dataset.gk)||(window.TEST&&TEST.id)||(window.QUIZ&&QUIZ.id)||(location.pathname.split("/").pop()||"").replace(/\.html$/,"")};
/* 결과 아래 '다음 판': 아직 안 해 본 테스트 하나 (다 했으면 오늘 안 본 운세·타로, 그것도 했으면 카드 놀이터) */
SITE.nextPlay=cur=>{const s=SITE.seen();const g=id=>GAMES.find(x=>x.id===id);
  const id=SITE.PLAY_ORDER.find(i=>i!==cur&&!SITE.done(i,s))||"cards";return g(id)};
SITE.nextBox=(box,cur)=>{try{if(!box||SITE.isEN())return;const o=box.querySelector(".gk-next");if(o)o.remove();const n=SITE.nextPlay(cur);if(!n)return;
  const d=document.createElement("a");d.className="gk-next";d.href=n.href;d.style.setProperty("--c",n.c||"#d23a2f");
  d.innerHTML=`<img src="${SITE.img("thumb-"+n.id+".webp")}" alt="" loading="lazy" decoding="async"><span class="gk-next-t"><small>다음 판</small><b>${n.title}</b><em>${n.sub}</em></span><span class="gk-next-go" aria-hidden="true">→</span>`;
  box.append(d);if(window.GK_BLOGGER&&SITE.resolveLinks)SITE.resolveLinks()}catch(e){}};
/* 메신저·카드 놀이터는 들어온 것만으로 '해 봤어요' */
document.addEventListener("DOMContentLoaded",()=>{const pg=document.querySelector("[data-gk]");if(pg&&["messenger","cards"].includes(pg.dataset.gk)&&!SITE.isEN())SITE.mark(pg.dataset.gk)});
SITE._onResult0=(box,chars=[])=>{if(!box||SITE.isEN())return;const _pid=SITE.pageId(box);SITE.mark(_pid);setTimeout(()=>SITE.nextBox(box,_pid),0);SITE.cardRewardBox(box);const old=box.querySelector(".promo");if(old)old.remove();const nm=chars.length&&SITE.CHAR[chars[0]]?SITE.CHAR[chars[0]][0]:"";SITE._rl=SITE.rlBox(box,chars);const p=SITE.promo(nm?`${nm} 굿즈 모아 보기`:"결과 기념으로 둘러볼 굿즈",4,chars);SITE._rl="";if(!p)return;box.append(p);
  /* 결과 상품 칸이 생기면 페이지 아래 기본 상품 칸은 숨긴다 (같은 칸 두 번 방지) */
  document.querySelectorAll(".promo").forEach(x=>{if(!box.contains(x))x.hidden=true})};

/* 기록 */
SITE.get=(k,d=null)=>{try{const v=localStorage.getItem("gk-"+k);return v===null?d:JSON.parse(v)}catch(e){return d}};
SITE.set=(k,v)=>{try{localStorage.setItem("gk-"+k,JSON.stringify(v))}catch(e){}};

/* 결과 복사 */
SITE.copy=(text,toastEl)=>{
  const ok=()=>toastEl&&(toastEl.textContent="복사했어요. 친구에게 붙여 넣어 보세요.");
  const fail=()=>toastEl&&(toastEl.textContent=text);
  try{navigator.clipboard.writeText(text).then(ok,fail)}catch(e){fail()}
};
SITE.url=()=>location.href.split("#")[0].split("?")[0];
/* 공유 링크 꼬리표(UTM) — GA4에서 '공유로 들어온 방문'을 구분하려고 붙인다 (2026-11-22)
   우리 사이트 주소에만, 이미 utm_ 이 있으면 그대로 둔다. 해시(#r=...)는 뒤에 그대로 남는다. */
SITE.utm=(u,src,med)=>{try{const x=new URL(u,location.href);
  if(x.origin!==location.origin&&!/(^|\.)kimetsu-play\.blogspot\.com$/.test(x.hostname))return u;
  if(x.searchParams.has("utm_source"))return u;
  x.searchParams.set("utm_source",src);x.searchParams.set("utm_medium",med);x.searchParams.set("utm_campaign","result_share");return x.href}catch(e){return u}};
SITE.utmText=(t,src,med)=>String(t).replace(/https?:\/\/[^\s]+/g,m=>SITE.utm(m,src,med));
/* 모든 페이지의 공유 버튼에 한 번에 적용: 휴대폰 공유 시트와 '결과 복사'를 감싼다 */
(()=>{try{
  if(navigator.share&&!navigator.share.__gk){const o=navigator.share.bind(navigator);const f=d=>{d=Object.assign({},d);if(d.url)d.url=SITE.utm(d.url,"share","webshare");if(d.text)d.text=SITE.utmText(d.text,"share","webshare");return o(d)};f.__gk=1;navigator.share=f}
  if(navigator.clipboard&&navigator.clipboard.writeText&&!navigator.clipboard.writeText.__gk){const c=navigator.clipboard,o=c.writeText.bind(c);const f=t=>o(SITE.utmText(t,"share","copy"));f.__gk=1;c.writeText=f}
}catch(e){}})();

/* ===== 카카오톡 공유 =====
   카카오 개발자 사이트 → 내 애플리케이션 → 앱 키의 'JavaScript 키'를 아래에 넣는다.
   같은 앱의 플랫폼 → Web → 사이트 도메인에 https://kimetsu-play.blogspot.com 을 등록해야 공유가 된다.
   키가 비어 있으면 카톡 버튼은 나오지 않는다. (JavaScript 키는 원래 페이지에 공개되는 키라 여기 적어도 된다) */
SITE.KAKAO_KEY="3e59731d74d0f159b735e4367c36af64";
SITE.kakaoReady=()=>!!SITE.KAKAO_KEY;
SITE._kakao=null;
SITE.loadKakao=()=>SITE._kakao||(SITE._kakao=new Promise((ok,no)=>{
  if(window.Kakao){ok(window.Kakao);return}
  const sc=document.createElement("script");sc.src="https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js";sc.crossOrigin="anonymous";
  sc.onload=()=>{try{if(!Kakao.isInitialized())Kakao.init(SITE.KAKAO_KEY);ok(Kakao)}catch(e){no(e)}};sc.onerror=no;document.head.append(sc)}));
/* opts: {title, desc, img(파일명 또는 주소), url, button} */
SITE.kakaoShare=async o=>{
  const K=await SITE.loadKakao();const abs=u=>new URL(u,location.href).href;
  const src=o.img?(o.img.startsWith("http")?o.img:SITE.img(o.img)):null;
  /* 카톡은 webp를 못 보여 주는 경우가 있어 블로그 그림은 JPG(-rj)로 바꿔 보낸다. 크기는 화면에 이미 뜬 같은 그림에서 읽어 원래 비율 그대로 */
  const img=src?abs(src).replace(/\/s(\d+)(-rw)?\/([^/]+)$/,(m,n,rw,f)=>`/s${Math.min(+n,1200)}-rj/${f}`):undefined;
  let w=800,h=800;const shown=src&&[...document.images].find(i=>i.naturalWidth&&(i.getAttribute("src")===src||i.src===abs(src)));
  if(shown){w=shown.naturalWidth;h=shown.naturalHeight;if(h>w*1.34){h=Math.round(w*1.34)}if(w>h*2){w=h*2}}
  const url=SITE.utm(abs(o.url||location.href.split("#")[0]),"kakao","share");
  K.Share.sendDefault({objectType:"feed",content:{title:o.title,description:o.desc||"",imageUrl:img,imageWidth:w,imageHeight:h,link:{mobileWebUrl:url,webUrl:url}},
    buttons:[{title:o.button||"나도 해 보기",link:{mobileWebUrl:url,webUrl:url}}]});
};
/* 결과 카드 그림(1080x1080, card-<테스트>-<결과>.jpg): 블로그에 올려 둔 것만 쓴다 */
SITE.card=f=>(window.GK_IMG&&window.GK_IMG[f])?f:null;
SITE.saveBtn=(id,f,label)=>SITE.card(f)?`<button type="button" class="tz-btn ghost" id="${id}" data-card="${f}"${label?` data-label="${String(label).replace(/"/g,"")}"`:""}>${SITE.isEN()?SITE.t("save_btn"):"결과 이미지 저장"}</button>`+(SITE.isEN()?"":`<button type="button" class="tz-btn ghost ig-btn" data-story="${f}"${label?` data-label="${String(label).replace(/"/g,"")}"`:""}><svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg> 인스타 스토리에 올리기</button>`):"";
/* 인스타 스토리용 세로 그림(1080x1920): 결과 카드 + 제목 + 사이트 주소. 폰은 공유 시트(인스타그램 → 스토리), 아니면 내려받기.
   누를 때 결과 링크를 복사해 두어 스토리의 '링크' 스티커에 바로 붙여 넣게 한다 (2026-11-23) */
SITE.storyToast=m=>{let t=document.querySelector(".ig-toast");if(!t){t=document.createElement("div");t.className="ig-toast";t.setAttribute("role","status");document.body.append(t)}t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),4200)};
SITE.shareStory=async(f,label)=>{
  const url=SITE.utm(location.href.split("#")[0]+(location.hash||""),"instagram","story");let copied=false;
  try{await navigator.clipboard.writeText(url);copied=true}catch(e){}
  const blob=await (await fetch(SITE.img(f))).blob();const bmp=await createImageBitmap(blob);
  const W=1080,H=1920,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
  const g=x.createRadialGradient(W/2,640,80,W/2,800,1300);g.addColorStop(0,"#3d1a16");g.addColorStop(.55,"#1a0e0d");g.addColorStop(1,"#0b0809");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle="rgba(217,180,106,.7)";x.lineWidth=2;x.strokeRect(40,40,W-80,H-80);x.strokeStyle="rgba(217,180,106,.3)";x.strokeRect(54,54,W-108,H-108);
  x.textAlign="center";x.fillStyle="#d9b46a";x.font="500 34px 'Noto Serif KR',serif";x.fillText("鬼滅の刃 あそび場",W/2,190);
  x.fillStyle="#f4ecdc";x.font="700 72px 'Noto Serif KR',serif";x.fillText("귀칼 놀이터",W/2,285);
  if(label){x.font="700 54px 'Noto Serif KR',serif";x.fillStyle="#f3e8d2";const L=String(label);x.fillText(L.length>18?L.slice(0,18)+"…":L,W/2,390)}
  const S=900,cx=(W-S)/2,cy=500;x.save();x.shadowColor="rgba(0,0,0,.7)";x.shadowBlur=60;x.shadowOffsetY=24;x.fillStyle="#000";x.fillRect(cx,cy,S,S);x.restore();
  const sc=Math.max(S/bmp.width,S/bmp.height),dw=bmp.width*sc,dh=bmp.height*sc;x.save();x.beginPath();x.rect(cx,cy,S,S);x.clip();x.drawImage(bmp,cx+(S-dw)/2,cy+(S-dh)/2,dw,dh);x.restore();
  x.strokeStyle="#d9b46a";x.lineWidth=4;x.strokeRect(cx,cy,S,S);
  x.fillStyle="#e6c98a";x.font="600 38px 'Noto Sans KR','Apple SD Gothic Neo',sans-serif";x.fillText("너도 해 봐! 👇",W/2,1610);
  x.fillStyle="#cbbfb1";x.font="500 34px 'Noto Sans KR','Apple SD Gothic Neo',sans-serif";x.fillText("kimetsu-play.blogspot.com",W/2,1670);
  const out=await new Promise(r=>cv.toBlob(r,"image/jpeg",.92));const name="귀칼놀이터_스토리_"+String(label||"결과").replace(/[\\/:*?"<>|\s]/g,"")+".jpg";
  const file=new File([out],name,{type:"image/jpeg"});
  if(navigator.canShare&&navigator.canShare({files:[file]})&&/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)){
    SITE.storyToast(copied?"결과 링크를 복사했어요. 인스타그램 → 스토리를 고르고, '링크' 스티커에 붙여 넣으세요":"인스타그램 → 스토리를 골라 올려 보세요");
    try{await navigator.share({files:[file]});return}catch(e){if(e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(out);a.download=name;a.rel="noopener";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  SITE.storyToast("스토리 그림을 저장했어요. 인스타 앱 → 스토리 → 사진 선택으로 올려 보세요"+(copied?" (결과 링크도 복사해 뒀어요)":""));
};
/* 휴대폰은 공유 시트(사진 저장·인스타 스토리)로, PC는 파일로 내려받는다 */
SITE.saveCard=async(f,label)=>{
  const res=await fetch(SITE.img(f));const blob=await res.blob();const name=(SITE.isEN()?SITE.t("file_prefix"):"귀칼놀이터_")+(label||f.replace(/^card-|\.jpg$/g,"")).replace(/[\\/:*?"<>|]/g,"")+".jpg";
  const file=new File([blob],name,{type:"image/jpeg"});
  if(navigator.canShare&&navigator.canShare({files:[file]})&&/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)){try{await navigator.share({files:[file]});return}catch(e){if(e.name==="AbortError")return}}
  /* 문서에 붙이지 않고 누른다: 페이지의 링크 전환 효과가 가로채면 내려받기 대신 그림 주소로 이동해 버린다 */
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.rel="noopener";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
};
SITE.wireSave=(root)=>{(root||document).querySelectorAll("[data-card]").forEach(b=>b.onclick=()=>SITE.saveCard(b.dataset.card,b.dataset.label).catch(()=>{}));
  (root||document).querySelectorAll("[data-story]").forEach(b=>b.onclick=()=>{b.disabled=true;SITE.shareStory(b.dataset.story,b.dataset.label).catch(()=>SITE.storyToast("스토리 그림을 만들지 못했어요. 잠시 뒤 다시 눌러 주세요")).finally(()=>b.disabled=false)})};
/* 카톡 버튼 HTML (키가 없으면 빈 문자열) */
/* 외국어판 공유 버튼: 그 나라에서 많이 쓰는 앱 (카톡 자리). 자리만 먼저 그리고, 결과 주소가 정해지면 socialFill 로 채운다 */
SITE.SOCIAL={en:["wa","x"],es:["wa"],pt:["wa"],id:["wa"],ja:["line","x"]};
SITE.socialBtns=id=>SITE.isEN()?`<span class="soc-wrap" id="${id}"></span>`:"";
SITE.socialFill=(id,url,text)=>{const w=document.getElementById(id);if(!w)return;const E=encodeURIComponent;
  const I={wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 001.8-1.3 2.3 2.3 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>',
    line:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11.1c0 4 3.6 7.4 8.4 8 .3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8.1-6A7.4 7.4 0 0022 11.1C22 6.6 17.5 3 12 3zM8.3 13.6H6.4a.5.5 0 01-.5-.5V9.3a.5.5 0 011 0v3.3h1.4a.5.5 0 010 1zm2 -.5a.5.5 0 01-1 0V9.3a.5.5 0 011 0zm4.6 0a.5.5 0 01-.9.3l-1.9-2.6v2.3a.5.5 0 01-1 0V9.3a.5.5 0 01.9-.3l1.9 2.6V9.3a.5.5 0 011 0zm3.1-2.4a.5.5 0 010 1h-1.4v.9h1.4a.5.5 0 010 1h-1.9a.5.5 0 01-.5-.5V9.3a.5.5 0 01.5-.5H18a.5.5 0 010 1h-1.4v.9z"/></svg>',
    x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>'};
  const U=k=>SITE.utm(url,k,"share");const H={wa:"https://wa.me/?text="+E(text+" "+U("whatsapp")),line:"https://social-plugins.line.me/lineit/share?url="+E(U("line"))+"&text="+E(text),x:"https://twitter.com/intent/tweet?text="+E(text)+"&url="+E(U("x"))};
  const N={wa:"WhatsApp",line:"LINE",x:"X"};
  w.innerHTML=(SITE.SOCIAL[SITE.lang()]||["wa"]).map(k=>`<a class="tz-btn soc soc-${k}" href="${H[k]}" target="_blank" rel="noopener">${I[k]}${N[k]}</a>`).join("")};
SITE.kakaoBtn=(id,cls="tz-btn kakao")=>!SITE.isEN()&&SITE.kakaoReady()?`<button type="button" class="${cls}" id="${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.6c-.1.4.3.7.6.5l4.3-2.8c.5.1 1 .1 1.4.1 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg>카카오톡 공유</button>`:"";

/* 머리말 + 꼬리말 */
function chrome(){
  const page=(document.querySelector("[data-gk]")||document.querySelector(".page"));if(!page)return;
  const BLOG=!!window.GK_BLOGGER,EN=SITE.isEN();
  const LG=SITE.lang(),t=SITE.t,mine=(SITE.EN_PAGES||[]).filter(g=>g.lang===LG),hr=k=>{const g=mine.find(x=>x.ko===k);return g?g.href:k+"-"+LG+".html"};
  const EN_NAV=`<nav><a href="${hr("breath")}">${t("nav_breath")}</a><a href="${hr("hashira")}">${t("nav_hashira")}</a><a href="${hr("sword")}">${t("nav_sword")}</a><a class="cta" href="${hr("type16")}">${t("nav_type16")} <span aria-hidden="true">→</span></a></nav>`;
  if(EN){document.documentElement.lang=LG;document.documentElement.setAttribute("translate","no");document.documentElement.classList.add("intl");
    document.querySelectorAll("a").forEach(a=>{if(a.textContent.trim()==="기본 콘텐츠로 건너뛰기")a.textContent=t("skip")})}
  if(!BLOG){const top=document.createElement("header");top.className="top";
  top.innerHTML=EN?`<a class="brand" href="${hr("type16")}">${OBJ.logo()}<span>${t("brand")}</span></a>${EN_NAV}`:`<a class="brand" href="https://kimetsu-play.blogspot.com/">${OBJ.logo()}<span>귀칼 놀이터</span></a><nav><a href="https://kimetsu-play.blogspot.com/#play">놀이터</a><a href="https://kimetsu-play.blogspot.com/#cat=피규어">피규어</a><a href="https://kimetsu-play.blogspot.com/#cat=굿즈">굿즈</a><a href="https://kimetsu-play.blogspot.com/#cat=코스프레">코스프레</a><a class="cta" href="https://kimetsu-play.blogspot.com/#chars">캐릭터별 <span aria-hidden="true">→</span></a></nav>`;
  page.prepend(top);}
  else if(EN){const br=document.querySelector(".gk-bar .brand span:last-child");if(br)br.textContent=t("brand");
    const nv=document.querySelector(".gk-bar header.top nav");if(nv){const keep=nv.querySelector(".th-btn");nv.outerHTML=EN_NAV;const n2=document.querySelector(".gk-bar header.top nav");if(keep&&n2)n2.prepend(keep)}
    const ft=document.querySelector(".gk-foot");if(ft)ft.innerHTML=`<nav><a href="https://kimetsu-play.blogspot.com/p/about.html">${t("foot_about")}</a><a href="https://kimetsu-play.blogspot.com/p/contact.html">${t("foot_contact")}</a><a href="https://kimetsu-play.blogspot.com/p/privacy.html">${t("foot_privacy")}</a></nav>${t("foot_blog")}<br/>${t("foot_copy")}`}
  /* 대가성 문구: 제휴 링크가 있는 페이지는 본문 맨 위에 정해진 문장 그대로 (쇼핑 커넥트 가이드 #7) */
  if(!EN&&(SITE.products().length||SITE.COUPANG_SEARCH.length)){const d0=document.querySelector("p.disclose-top");if(d0){document.querySelectorAll("#disclose").forEach(x=>x.remove())}else{const d=document.createElement("p");d.className="disclose-top";d.textContent=SITE.disclose()+" ";if(SITE.THANKS){const th=document.createElement("span");th.className="thanks";th.textContent=SITE.THANKS;d.append(th);}
    const head=page.querySelector(":scope > header.top");if(head)head.after(d);else page.prepend(d);
    document.querySelectorAll("#disclose").forEach(x=>x.remove());}}
  const me=page.dataset.gk||(window.TEST&&TEST.id)||"";
  if(EN){const cur=(SITE.EN_PAGES||[]).find(g=>g.id===me);if(cur){const sib=(SITE.EN_PAGES||[]).filter(g=>g.ko===cur.ko&&g.lang!==LG),ko=GAMES.find(g=>g.id===cur.ko);
    const lr=document.createElement("nav");lr.className="lang-row";lr.setAttribute("aria-label",t("other_langs"));lr.setAttribute("translate","no");
    lr.innerHTML=`<span aria-hidden="true">🌐</span>${sib.map(g=>`<a href="${g.href}" hreflang="${g.lang}" lang="${g.lang}">${(SITE.I18N[g.lang]||{}).lang_name||g.lang}</a>`).join("")}${ko?`<a href="${ko.href}" hreflang="ko" lang="ko">한국어</a>`:""}`;
    const spot=page.querySelector("[data-more]");if(spot)spot.before(lr);else page.append(lr)}}
  /* 다른 놀이: 블로그에 공개한 9편(대표 이미지가 있는 것)만, 썸네일 카드로 */
  const PUB=["type16","fortune","tarot","breath","hashira","sword","quiz-basic","quiz-hard","chosung"];
  const others=GAMES.filter(g=>PUB.includes(g.id)&&(me?g.id!==me:!location.pathname.endsWith(g.href))).sort(()=>Math.random()-.5).slice(0,3);
  const more=document.querySelector("[data-more]");
  if(more&&EN){const o=mine.filter(g=>g.id!==me);more.innerHTML=`<h2 class="more-h">${t("more_h")}</h2><div class="more-grid">${o.map(g=>`<a class="more-card" href="${g.href}" aria-label="${g.title}"><img src="${SITE.img("thumb-"+g.id+".webp")}" alt="${g.title}" loading="lazy" onerror="this.onerror=null;this.src='${SITE.img("thumb-"+g.ko+".webp")}'"><span class="xl-title" style="display:block">${g.title}</span></a>`).join("")}</div>`}
  else if(more){more.innerHTML=`<h2 class="more-h">다른 놀이도 해 보세요</h2><div class="more-grid">${others.map(g=>`<a class="more-card" href="${g.href}" aria-label="${g.title}"><img src="${SITE.img("thumb-"+g.id+".webp")}" alt="${g.title}" loading="lazy"><span class="xl-title">${g.title}</span></a>`).join("")}</div>`}
  const promo=EN?null:SITE.promo();
  const ad=EN?null:(promo||adSlot());
  if(ad){const spot=document.querySelector("[data-ad]")||more;if(spot)spot.before(ad);else page.append(ad)}
  /* 네이버 상품 묶음 바로 아래에도 네이버 쇼핑 커넥트 문구를 붙인다 */
  if(!EN)document.querySelectorAll(".shelf,#offRow,.gs-flow,.promo-grid").forEach(el=>{const n=el.nextElementSibling;if(n&&n.classList.contains("nv-note"))return;
    const d=document.createElement("p");d.className="ad-note nv-note";d.textContent=SITE.NV_NOTE;el.after(d)});
  if(BLOG){resolveLinks();return}
  const f=document.createElement("footer");f.className="footer";
  f.innerHTML=EN?`${t("foot_local")}<br>${t("foot_copy")}`:`팬이 만든 사이트예요. 기록은 이 기기의 브라우저에만 저장돼요.<br>「귀멸의 칼날」의 저작권은 원작자와 권리사에 있어요.<br>©吾峠呼世晴／集英社・アニプレックス・ufotable`;
  page.append(f);
}
/* 블로그에서는 'breath.html' 같은 링크를 실제 글 주소로 바꾼다 (공개 글 목록에서 제목으로 찾음) */
function resolveLinks(){
  const byFile={};GAMES.concat(SITE.EXTRA_PAGES||[],SITE.EN_PAGES||[]).forEach(g=>byFile[g.href]=g);
  const fix=map=>document.querySelectorAll("a[href]").forEach(a=>{
    const h=a.getAttribute("href"),[file,hash]=h.split("#");
    if(file==="index.html"){a.setAttribute("href","/"+(hash?"#"+hash:""));return}
    const g=byFile[file];if(!g)return;
    a.setAttribute("href",(map[g.title]||"/search?q="+encodeURIComponent(g.title))+(hash?"#"+hash:""));  /* #chat= 같은 꼬리 유지 */
  });
  fix({});
  fetch("/feeds/posts/summary?alt=json&max-results=150").then(r=>r.json()).then(j=>{
    const map={};(j.feed.entry||[]).forEach(e=>{const l=(e.link||[]).find(x=>x.rel==="alternate");if(l)map[e.title.$t]=l.href});
    document.querySelectorAll("a[href^='/search?q=']").forEach(a=>{const [q,hs]=a.getAttribute("href").slice(10).split("#");const t=decodeURIComponent(q);if(map[t])a.setAttribute("href",map[t]+(hs?"#"+hs:""))});
  }).catch(()=>{});
}
SITE.resolveLinks=resolveLinks;
/* 아이콘: 붉은 낙관에 한자 한 글자 (귀칼 분위기) */
const SEAL={messenger:"信",cards:"札",breath:"呼",hashira:"柱",sword:"刀","quiz-basic":"問","quiz-hard":"難",rush:"速",chosung:"字",reaction:"斬",type16:"性",fortune:"運",tarot:"札",rank2048:"階","crow-flight":"鴉","tanjiro-run":"走","breath-match":"紋",shop:"店"};
const SEAL_C={테스트:"#a92a22",성격:"#7a3b8f",퀴즈:"#1f6b52",게임:"#b7701f",운세:"#2d4f86",굿즈:"#a92a22"};
function icon(g){return `<span class="seal" style="--c:${SEAL_C[g.kind]||"#a92a22"}" aria-hidden="true">${SEAL[g.id]||"鬼"}</span>`}
SITE.seal=(ch,c)=>`<span class="seal" style="--c:${c||"#a92a22"}" aria-hidden="true">${ch}</span>`;
SITE.icon=icon;

/* 등꽃잎 */
function petals(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const cv=document.createElement("canvas");cv.id="petals";document.body.prepend(cv);
  const ctx=cv.getContext("2d");let W,H,d;const P=[];
  const N=window.innerWidth<600?10:18;
  function size(){d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cv.style.width=W+"px";cv.style.height=H+"px";ctx.setTransform(d,0,0,d,0,0)}
  size();addEventListener("resize",size);
  const cols=["#ffb066","#e5562b","#e9b25f","#ff8a4a"];
  for(let i=0;i<N;i++)P.push(mk(true));
  function mk(init){return{x:Math.random()*W,y:init?Math.random()*H:H+20,r:.8+Math.random()*1.6,vy:-(10+Math.random()*22),vx:-6+Math.random()*12,a:0,va:0,ph:Math.random()*6.28,c:cols[i4()],o:.2+Math.random()*.45}}
  function i4(){return Math.floor(Math.random()*4)}
  let last=performance.now();
  SITE.burst=(x,y,n=24)=>{for(let i=0;i<n;i++){const p=mk(false);p.x=x;p.y=y;const ang=Math.random()*6.28,s=60+Math.random()*160;p.vx=Math.cos(ang)*s;p.vy=Math.sin(ang)*s-60;p.burst=1.6;p.o=.9;P.push(p)}};
  (function f(now){const dt=Math.min(.05,(now-last)/1000);last=now;ctx.clearRect(0,0,W,H);
    for(let i=P.length-1;i>=0;i--){const p=P[i];
      if(p.burst){p.burst-=dt;p.vy+=120*dt;p.vx*=.98;if(p.burst<=0){P.splice(i,1);continue}}
      p.ph+=dt;p.x+=(p.vx+Math.sin(p.ph)*10)*dt;p.y+=p.vy*dt;p.a+=p.va*dt;
      if(!p.burst&&(p.y<-20||p.y>H+30||p.x<-30||p.x>W+30))Object.assign(p,mk(false));
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.globalAlpha=p.burst?Math.min(1,p.burst)*p.o:p.o;ctx.fillStyle=p.c;
      ctx.shadowColor="#e5562b";ctx.shadowBlur=6;ctx.beginPath();ctx.arc(0,0,p.burst?p.r*1.6:p.r,0,7);ctx.fill();ctx.restore()}
    requestAnimationFrame(f)})(last);
}
SITE.burst=()=>{};

/* 칼로 베는 전환: 들어올 때 갈라지고, 사이트 안 링크로 나갈 때 닫힌다 */
function veil(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const v=document.createElement("div");v.className="slash-veil open";
  v.innerHTML='<div class="half a"></div><div class="half b"></div><div class="line"></div>';
  document.body.append(v);
  setTimeout(()=>v.remove(),1000);
  document.addEventListener("click",e=>{
    if(e.defaultPrevented)return;  /* 다른 곳에서 이미 처리한 클릭(홈 카드 바로 뽑기 등)은 넘기지 않는다 */
    const a=e.target.closest("a[href]");if(!a)return;
    const h=a.getAttribute("href");
    if(!h||h.startsWith("#")||a.hasAttribute("download")||a.target==="_blank"||e.metaKey||e.ctrlKey||a.origin!==location.origin)return;
    if(a.pathname===location.pathname&&a.hash)return;
    e.preventDefault();SITE.sfx&&SITE.sfx("slash");
    const c=document.createElement("div");c.className="slash-veil close";c.innerHTML='<div class="half a"></div><div class="half b"></div>';
    document.body.append(c);setTimeout(()=>location.href=a.href,360);
  });
  addEventListener("pageshow",e=>{if(e.persisted)document.querySelectorAll(".slash-veil.close").forEach(x=>x.remove())});
}

/* 결과 화면 공통 그리기 */
SITE.reveal=el=>{el.classList.remove("swap");void el.offsetWidth;el.classList.add("swap")};

const st=document.createElement("style");
st.textContent=`.mini-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media(max-width:620px){.mini-grid{grid-template-columns:1fr}}
.mini{display:flex;gap:12px;align-items:center;text-decoration:none;color:var(--text);border:1px solid var(--line);border-radius:12px;padding:12px;background:color-mix(in srgb,var(--ink) 85%,transparent);transition:border-color .2s,transform .2s var(--ease)}
.mini:hover{border-color:var(--wisteria);transform:translateY(-2px)}
.mini-obj{width:44px;height:44px;flex:none;display:grid;place-items:center}.mini-obj svg{width:100%;height:100%}
.promo{display:flex;flex-direction:column;gap:10px;border:1px solid var(--line);border-radius:14px;padding:14px;background:color-mix(in srgb,var(--ink) 88%,transparent)}
.promo-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}
.promo-head b{font-family:var(--f-display);color:var(--moon);font-size:16px}
.promo-head a{font-size:13px;color:var(--wisteria);text-decoration:none}
.promo-sub{font-size:12px;color:var(--muted);letter-spacing:.06em}
.cchips{display:flex;flex-wrap:wrap;gap:8px}
.cchip{text-decoration:none;font:600 13px var(--f-body);color:var(--moon);border:1px solid var(--line);border-radius:99px;padding:7px 14px;background:linear-gradient(90deg,color-mix(in srgb,var(--blood) 22%,transparent),transparent);transition:transform .2s var(--ease),border-color .2s}
.cchip:hover{transform:translateY(-2px);border-color:var(--ember)}
.cchip:first-child{background:var(--blood);border-color:var(--blood);color:#fff}
.promo-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
@media(max-width:560px){.promo-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.promo .pinfo b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:13px;font-weight:500}
.pcard{display:flex;flex-direction:column;gap:8px;text-decoration:none;color:var(--text);border-radius:12px;overflow:hidden;background:var(--night);border:1px solid var(--line);transition:transform .25s var(--ease),border-color .25s}
.pcard:hover{transform:translateY(-3px);border-color:var(--wisteria)}
.pimg{aspect-ratio:1;max-width:100%;background:#fff;display:block;overflow:hidden}
.pimg.art{background:radial-gradient(circle at 50% 40%,#2b2120,var(--night));display:grid;place-items:center}
.pimg.art svg{width:62%;height:62%}
.pimg img{width:100%;height:100%;object-fit:contain;transition:transform .4s var(--ease)}
.pcard:hover .pimg img{transform:scale(1.05)}
.pinfo{display:flex;flex-direction:column;gap:4px;padding:0 10px 10px}
.pinfo b{font-weight:500;font-size:13px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pprice{font-weight:700;color:var(--moon);font-size:14px;font-variant-numeric:tabular-nums}
html.intl header.top .brand span,html.intl header.top .cta{white-space:nowrap}
html[lang=ja] body,html[lang=ja] body *{word-break:normal!important;line-break:strict}
html[lang=ja] :is(h1,h2,h3,.lg-name,.tz-title,.mb-nick,.more-card span){word-break:auto-phrase!important}
html.intl header.top nav a,html.intl .th-btn span{white-space:nowrap}
/* Song Myung 에는 é·ã 같은 글자가 없어 그 글자만 다른 글꼴로 튀므로, 라틴 문자 외국어판은 제목도 Noto Serif 로 */
html.intl:not([lang=ja]) body,html.intl:not([lang=ja]) body *{--f-display:"Noto Serif KR","Nanum Myeongjo",serif;--tz-disp:"Noto Serif KR",serif}
html.intl:not([lang=ja]) .more-h{font-family:"Noto Serif KR",serif;font-weight:700}
@media(max-width:520px){html.intl header.top .brand span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}
.lang-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;margin:28px auto 8px;padding:0 16px;font-size:13px}
.lang-row a{color:var(--muted);text-decoration:none;border:1px solid var(--line);border-radius:99px;padding:5px 12px;transition:color .2s,border-color .2s}
.lang-row a:hover{color:var(--moon);border-color:var(--wisteria)}
.gkc-rw{display:flex;align-items:center;gap:12px;margin:6px 0 28px;padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,rgba(216,165,49,.22),rgba(184,67,44,.16));border:1px solid rgba(216,165,49,.6);color:#f3e9dc}
.gkc-rw-ic{flex:none;width:46px;height:60px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(135deg,#f6dc8a,#c58a1c);color:#5a1a10;font:400 26px "Yuji Boku","Song Myung",serif;box-shadow:0 6px 14px rgba(0,0,0,.4);transform:rotate(-6deg)}
.gkc-rw div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.gkc-rw b{font:700 15px var(--f-ui,sans-serif);color:#ffe7a8}.gkc-rw small{font-size:12.5px;color:#d9cfc0}
.gkc-rw .tz-btn{flex:none;padding:11px 16px!important;font-size:14px!important}
@media(max-width:480px){.gkc-rw{flex-wrap:wrap}.gkc-rw .tz-btn{flex:1 1 100%}}
.rvl-ov{position:fixed;inset:0;z-index:90;pointer-events:none;display:grid;place-items:center;overflow:hidden}
.rvl-glow{position:absolute;inset:-20%;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--gc) 70%,#fff) 0,color-mix(in srgb,var(--gc) 45%,transparent) 18%,rgba(10,8,10,.88) 55%,rgba(10,8,10,.94) 100%);animation:rvlGlow 1.35s cubic-bezier(.4,0,.2,1) forwards}
.rvl-ring{position:absolute;width:44vmin;aspect-ratio:1;border-radius:50%;border:2px solid color-mix(in srgb,var(--gc) 75%,#fff);animation:rvlRing 1.1s cubic-bezier(.16,1,.3,1) .1s forwards;opacity:0}
.rvl-seal{position:relative;width:min(30vmin,170px);aspect-ratio:1;display:grid;place-items:center;border-radius:18%;background:#a92a22;color:#fbeee4;font:400 min(17vmin,96px)/1 "Yuji Boku","Song Myung","Noto Serif KR",serif;box-shadow:inset 0 0 0 5px rgba(255,255,255,.22),0 0 60px color-mix(in srgb,var(--gc) 70%,transparent);animation:rvlSeal 1.25s cubic-bezier(.34,1.56,.64,1) forwards}
@keyframes rvlGlow{0%{opacity:0}18%{opacity:1}62%{opacity:1}100%{opacity:0}}
@keyframes rvlRing{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(2.4)}}
@keyframes rvlSeal{0%{opacity:0;transform:scale(2.2) rotate(-18deg)}28%{opacity:1;transform:scale(.92) rotate(-6deg)}40%{transform:scale(1) rotate(-6deg)}70%{opacity:1;transform:scale(1) rotate(-6deg)}100%{opacity:0;transform:scale(.6) rotate(-6deg) translateY(30px)}}
.rvl-card{animation:rvlCard 1.05s cubic-bezier(.16,1,.3,1) .62s both;transform-origin:50% 0}
@keyframes rvlCard{0%{opacity:0;transform:perspective(1100px) rotateX(-24deg) translateY(46px) scale(.94);filter:blur(4px)}60%{filter:blur(0)}100%{opacity:1;transform:none;filter:none}}
.rvl-shine{position:relative;overflow:hidden}
.rvl-shine::after{content:"";position:absolute;inset:-10%;z-index:3;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.75) 48%,transparent 60%);transform:translateX(-120%);animation:rvlShine 1.1s cubic-bezier(.4,0,.2,1) forwards}
@keyframes rvlShine{to{transform:translateX(120%)}}
.rvl-fx{position:fixed;z-index:91;width:0;height:0;pointer-events:none}
.rvl-fx b{position:absolute;left:0;top:0;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);border-radius:50%;background:color-mix(in srgb,var(--gc) 75%,#fff);box-shadow:0 0 10px var(--gc);opacity:0;animation:rvlSpark var(--t) cubic-bezier(.16,1,.3,1) var(--w) forwards}
.rvl-fx b:nth-child(3n){border-radius:2px;transform:rotate(45deg)}
@keyframes rvlSpark{0%{opacity:1;transform:rotate(var(--a)) translateX(0) scale(1)}100%{opacity:0;transform:rotate(var(--a)) translateX(var(--d)) scale(.3)}}
.gk-guide,.gk-page{position:relative;z-index:2;max-width:760px;margin:40px auto 24px;padding:22px 20px;border:1px solid var(--line);border-radius:18px;background:color-mix(in srgb,var(--night,#141014) 93%,transparent);backdrop-filter:blur(6px);color:var(--moon,#f3e9dc);line-height:1.8;font-size:15px;box-sizing:border-box}
.gk-guide h2,.gk-page h2{font-size:1.25em;margin:0 0 .6em}.gk-page h2{font-size:1.08em;margin:1.4em 0 .4em}
.gk-guide h3{font-size:1.06em;margin:1.4em 0 .5em;color:var(--wisteria,#c9b6ee)}
.gk-guide p,.gk-page p{margin:.5em 0;color:color-mix(in srgb,var(--moon,#f3e9dc) 88%,transparent)}
.gk-guide .gg-list{margin:.4em 0;padding-left:1.1em}.gk-guide .gg-list li{margin:.7em 0}.gk-guide .gg-tr{font-size:.88em;color:var(--muted)}
.gk-guide details{border-top:1px solid var(--line);padding:.55em 0}.gk-guide summary{cursor:pointer;font-weight:600}
.gk-guide a,.gk-page a{color:var(--wisteria,#c9b6ee);text-decoration:underline}
@media(max-width:600px){.gk-guide,.gk-page{margin:28px 12px 18px;padding:18px 16px;font-size:14.5px}}
.soc-wrap{display:flex;gap:8px;width:100%;flex-wrap:wrap}.soc-wrap .tz-btn.soc{flex:1 1 0;min-width:120px;margin:0}
.tz-btn.soc{display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;color:#fff!important;border:0}
.tz-btn.soc svg{width:20px;height:20px;flex:none}
.tz-btn.soc-wa{background:#1fa855!important}.tz-btn.soc-line{background:#06c755!important}.tz-btn.soc-x{background:#111!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.home-langs{position:relative;z-index:2;width:calc(100% - 32px);max-width:880px;margin:36px auto 18px;padding:14px 16px;border:1px solid var(--line);border-radius:18px;background:color-mix(in srgb,var(--night,#141014) 92%,transparent);backdrop-filter:blur(6px);box-sizing:border-box}
.home-langs span{flex-basis:100%;text-align:center;color:var(--moon,#f3e9dc);font-weight:600;margin-bottom:2px}
.home-langs a{color:var(--moon,#f3e9dc);background:color-mix(in srgb,var(--moon,#f3e9dc) 6%,transparent)}
.rl{display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--blood,#a92a22) 20%,transparent),color-mix(in srgb,var(--blood,#a92a22) 6%,transparent));border:1px solid color-mix(in srgb,var(--gold,#c9a15a) 45%,transparent)}
.rl-head{display:block;font-size:16px;line-height:1.4;color:var(--moon)}
.rl-top{display:flex;align-items:center;gap:12px}
.rl-face{flex:none;width:60px;height:60px;border-radius:50%;object-fit:cover;object-position:top;border:2px solid color-mix(in srgb,var(--gold,#c9a15a) 70%,transparent);background:var(--night,#1b1619)}
.rl-seal{display:grid;place-items:center;font:400 26px "Yuji Boku","Noto Serif KR",serif;color:var(--gold,#c9a15a)}
.rl-kick{display:block;font-size:11.5px;letter-spacing:.08em;color:var(--gold,#c9a15a);margin-bottom:2px}
.rl-btn.rl-mini{flex:0 0 auto;padding:7px 14px;font-size:13px;border-radius:99px;border-color:color-mix(in srgb,var(--gold,#c9a15a) 55%,transparent)}
.rl-btns{display:flex;flex-wrap:wrap;gap:8px}
.rl-btn{flex:1 1 180px;text-align:center;text-decoration:none;font-weight:700;font-size:14px;padding:12px 14px;border-radius:12px;color:var(--moon);background:var(--night,#1b1619);border:1px solid var(--line);transition:transform .2s}
.rl-btn.rl-go{background:#d23a2e;border-color:#d23a2e;color:#fff}
.rl .rl-note{margin:0!important;font-size:12px!important;opacity:.85}
.rl-btn:hover{transform:translateY(-2px)}.rl-btn:active{transform:scale(.97)}
.pprice small{font-weight:500;font-size:11px;color:var(--muted);margin-left:2px}
.ad-note .thanks,.disclose-top .thanks{color:var(--moon);opacity:.85}
.ad-note .thanks{display:block;margin-top:4px;font-size:13px}
.pprice em{font-style:normal;font-size:11px;color:#1b1428;background:var(--water);border-radius:4px;padding:1px 5px;margin-left:4px}
.ad-slot{display:flex;flex-direction:column;gap:6px;margin-top:8px}
.ad-slot iframe{width:100%;border:0;border-radius:10px;display:block;background:transparent}
.ad-ph{display:grid;place-items:center;border:1px dashed var(--line);border-radius:10px;color:var(--muted);font-size:13px;text-align:center;padding:0 12px}
.ad-note{margin:0;font-size:11px;color:var(--muted);text-align:center}
.mini b{display:block;font-weight:600;font-size:15px}.mini small{color:var(--muted);font-size:13px}`;
document.head.append(st);

function spotlight(){document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card,.game,.mini,.pcard,.sector");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")},{passive:true})}
/* 홈 아래쪽: 외국어판으로 가는 언어 줄 (각 언어의 16유형 테스트로). 구글이 외국어 글을 찾는 길도 된다 */
function homeLangs(){
  const home=window.GK_BLOGGER?location.pathname==="/":/(^\/$|index\.html$)/.test(location.pathname);
  if(!home||document.querySelector(".home-langs"))return;
  const P=(SITE.EN_PAGES||[]).filter(g=>g.ko==="type16");if(!P.length)return;
  const lr=document.createElement("nav");lr.className="lang-row home-langs";lr.setAttribute("aria-label","Other languages");lr.setAttribute("translate","no");
  lr.innerHTML=`<span>🌐 Play in your language</span>${P.map(g=>`<a href="${g.href}" hreflang="${g.lang}" lang="${g.lang}">${(SITE.I18N[g.lang]||{}).lang_name||g.lang}</a>`).join("")}`;
  const ft=document.querySelector(".gk-foot,footer.footer");if(ft)ft.before(lr);else document.body.append(lr);
  if(window.GK_BLOGGER)resolveLinks();
}
document.addEventListener("DOMContentLoaded",()=>{chrome();homeLangs();petals();veil();spotlight()});
})();

/* ===== 소리: 음원 파일 없이 브라우저에서 직접 만든다 (저작권 걱정 없음) =====
   효과음은 기본으로 켜져 있고, 배경음은 머리말 오른쪽 아래 버튼으로 켠다. 설정은 이 기기에만 저장. */
(function(){
let ctx=null,master=null,bgmGain=null,bgmTimer=0,bgmOn=false;
const pref=(()=>{try{return JSON.parse(localStorage.getItem("gk-sound"))||{sfx:true,bgm:false}}catch(e){return{sfx:true,bgm:false}}})();
const save=()=>{try{localStorage.setItem("gk-sound",JSON.stringify(pref))}catch(e){}};
function ac(){
  if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A();master=ctx.createGain();master.gain.value=.9;master.connect(ctx.destination)}
  if(ctx.state==="suspended")ctx.resume();return ctx;
}
function tone(f,t0,dur,{type="triangle",vol=.12,attack=.005,to=master,glide=0}={}){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);
  if(glide)o.frequency.exponentialRampToValueAtTime(glide,t0+dur);
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+attack);g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g).connect(to);o.start(t0);o.stop(t0+dur+.05);
}
function noise(t0,dur,{from=3200,to=700,vol=.3,q=1.2}={}){
  const n=Math.floor(ctx.sampleRate*dur),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.6);
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
  f.type="bandpass";f.Q.value=q;f.frequency.setValueAtTime(from,t0);f.frequency.exponentialRampToValueAtTime(to,t0+dur);
  g.gain.value=vol;s.buffer=b;s.connect(f).connect(g).connect(master);s.start(t0);
}
/* 미야코부시 음계(D Eb G A Bb) */
const SCALE=[293.66,311.13,392,440,466.16];
const note=(i)=>SCALE[((i%5)+5)%5]*Math.pow(2,Math.floor(i/5));
const SFX={
  tick:t=>tone(1400,t,.05,{type:"sine",vol:.05}),
  slash:t=>{noise(t,.22,{from:4200,to:900,vol:.35});tone(2200,t,.12,{type:"sine",vol:.03,glide:900})},
  ok:t=>{tone(note(7),t,.25,{vol:.1});tone(note(9),t+.08,.35,{vol:.1})},
  no:t=>{tone(150,t,.3,{type:"sawtooth",vol:.06,glide:90})},
  result:t=>{[0,2,4,7,9].forEach((k,i)=>tone(note(k+5),t+i*.09,.6,{vol:.09}))},
  flip:t=>{noise(t,.12,{from:1800,to:600,vol:.15});tone(note(9),t+.06,.5,{type:"sine",vol:.07})},
  chime:t=>{[9,11,12].forEach((k,i)=>tone(note(k),t+i*.12,1.1,{type:"sine",vol:.07}))},
  pop:t=>tone(note(10),t,.12,{type:"sine",vol:.06})
};
/* 잔향: 직접 만든 감쇠 잡음으로 넓은 방 울림을 만든다 (신비 효과음·배경음 공용) */
let verb=null;
function reverb(){
  if(verb)return verb;const len=Math.floor(ctx.sampleRate*3.2),b=ctx.createBuffer(2,len,ctx.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  const cv=ctx.createConvolver();cv.buffer=b;const g=ctx.createGain();g.gain.value=.55;cv.connect(g).connect(master);verb=cv;return verb;
}
/* 종·풍경처럼 맑게 울리는 소리 (기본음 + 비정수배 배음) */
function bell(f,t,{vol=.06,dur=2.4,wet=true}={}){
  [[1,1],[2.76,.45],[5.4,.22],[8.9,.1]].forEach(([m,a])=>{tone(f*m,t,dur/(m>2?1.6:1),{type:"sine",vol:vol*a,attack:.004,to:wet?reverb():master});if(wet)tone(f*m,t,.5,{type:"sine",vol:vol*a*.5,attack:.004})});
}
function wood(t,f=820,vol=.12){tone(f,t,.08,{type:"triangle",vol,attack:.002});noise(t,.04,{from:2600,to:1400,vol:vol*.6,q:3})}
Object.assign(SFX,{
  select:(t,v=0)=>{wood(t,620+v*70,.07);bell(note(7+Math.round(v)),t+.02,{vol:.022,dur:1.2})},
  page:t=>{noise(t,.32,{from:900,to:3600,vol:.12,q:.7});bell(note(9),t+.1,{vol:.03,dur:1.6})},
  bell:t=>bell(note(12),t,{vol:.05}),
  reveal:t=>{tone(55,t,3.2,{type:"sine",vol:.12,attack:.05,to:reverb()});[0,2,4,7,9,12].forEach((k,i)=>bell(note(k+7),t+.15+i*.13,{vol:.045,dur:2.8}));noise(t,1.4,{from:500,to:6000,vol:.05,q:.5})},
  shuffle:t=>{for(let i=0;i<9;i++)noise(t+i*.055+Math.random()*.02,.06,{from:3400,to:1500,vol:.12,q:1.4})},
  cardflip:t=>{noise(t,.18,{from:1200,to:4200,vol:.14,q:.8});bell(note(10),t+.12,{vol:.04,dur:2})},
  rustle:t=>{for(let i=0;i<12;i++){const u=t+i*.07+Math.random()*.03;wood(u,700+Math.random()*500,.05);noise(u,.05,{from:2200,to:900,vol:.06,q:2})}},
  unroll:t=>{noise(t,.9,{from:600,to:2600,vol:.1,q:.6});tone(220,t+.1,.8,{type:"sine",vol:.03,glide:330,to:reverb()})}
});
SITE.sfx=(name,arg)=>{if(!pref.sfx)return;if(!ac())return;const f=SFX[name];if(f)f(ctx.currentTime+.01,arg)};

/* 배경음: 낮게 깔리는 울림 + 띄엄띄엄 뜯는 현 소리. 매번 조금씩 다르게 흐른다 */
/* 신비 배경음 (테스트·운세·타로): 느리게 숨 쉬는 화음 + 멀리서 울리는 종 + 가끔 스치는 풍경 소리 */
function startMystic(){
  bgmGain=ctx.createGain();bgmGain.gain.value=0.0001;bgmGain.connect(master);bgmGain.gain.exponentialRampToValueAtTime(.5,ctx.currentTime+3);
  const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;lp.Q.value=.4;lp.connect(bgmGain);
  const wet=ctx.createGain();wet.gain.value=.6;lp.connect(wet).connect(reverb());
  const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.07;lg.gain.value=380;lfo.connect(lg).connect(lp.frequency);lfo.start();(SITE._drones=SITE._drones||[]).push(lfo);
  const CH=[[0,4,7],[-2,2,7],[-1,4,9],[-3,2,5]];let ci=0,voices=[];
  const pad=()=>{if(!bgmOn)return;const t=ctx.currentTime;voices.forEach(v=>{v.g.gain.setTargetAtTime(0.0001,t,1.6);setTimeout(()=>{try{v.o.stop()}catch(e){}},6000)});voices=[];
    CH[ci%CH.length].forEach(k=>[-7,7].forEach(dt=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="sawtooth";o.frequency.value=note(k)/2;o.detune.value=dt;g.gain.value=.0001;g.gain.setTargetAtTime(.018,t,1.8);o.connect(g).connect(lp);o.start();voices.push({o,g})}));
    ci++;bgmTimer=setTimeout(pad,9000)};
  pad();
  let step=0;const chime=()=>{if(!bgmOn)return;const t=ctx.currentTime+.05;
    if(step%3!==2)bell(note([12,14,15,17,19,20][Math.floor(Math.random()*6)]),t,{vol:.028,dur:3.4});
    if(Math.random()<.18)for(let i=0;i<5;i++)bell(note(17+Math.floor(Math.random()*6)),t+.4+i*.09,{vol:.012,dur:1.6});
    step++;SITE._chime=setTimeout(chime,2400+Math.random()*2600)};
  setTimeout(chime,1800);
  SITE._mysticVoices=()=>voices;
}
function startBgm(){
  if(!ac()||bgmOn)return;bgmOn=true;
  if(window.GK_BGM==="mystic"){startMystic();return}
  bgmGain=ctx.createGain();bgmGain.gain.value=0.0001;bgmGain.connect(master);
  bgmGain.gain.exponentialRampToValueAtTime(.55,ctx.currentTime+2);
  const delay=ctx.createDelay(1),fb=ctx.createGain(),lp=ctx.createBiquadFilter();
  delay.delayTime.value=.42;fb.gain.value=.35;lp.type="lowpass";lp.frequency.value=2600;
  lp.connect(bgmGain);lp.connect(delay);delay.connect(fb).connect(delay);delay.connect(bgmGain);
  // 낮은 울림
  [73.42,110].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=f;o.detune.value=i?4:-4;g.gain.value=.035;o.connect(g).connect(bgmGain);o.start();(SITE._drones=SITE._drones||[]).push(o)});
  let step=0,pos=5;
  const phrase=()=>{
    if(!bgmOn)return;const t=ctx.currentTime+.05;
    pos=Math.max(0,Math.min(12,pos+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));
    tone(note(pos),t,1.6,{vol:.07,to:lp});
    if(step%4===0)tone(note(pos-5),t,2.4,{type:"sine",vol:.05,to:lp});
    if(Math.random()<.25)tone(note(pos+2),t+.18,1.2,{vol:.04,to:lp});
    step++;bgmTimer=setTimeout(phrase,[520,780,780,1040,1300][Math.floor(Math.random()*5)]);
  };
  phrase();
}
function stopBgm(){
  bgmOn=false;clearTimeout(bgmTimer);clearTimeout(SITE._chime);
  if(SITE._mysticVoices){SITE._mysticVoices().forEach(v=>{try{v.g.gain.setTargetAtTime(0.0001,ctx.currentTime,.4);setTimeout(()=>{try{v.o.stop()}catch(e){}},1500)}catch(e){}});SITE._mysticVoices=null}
  if(bgmGain){const g=bgmGain;g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+.8);setTimeout(()=>{(SITE._drones||[]).forEach(o=>{try{o.stop()}catch(e){}});SITE._drones=[];g.disconnect()},900)}
}

/* 소리 버튼 (오른쪽 아래 떠 있음) */
function ui(){
  const EN=SITE.isEN();
  const b=document.createElement("div");b.className="snd";
  b.innerHTML=`<button type="button" id="sndBgm" aria-pressed="false" title="${EN?SITE.t("music"):"배경음"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="16.5" cy="16" r="2.5" fill="currentColor"/></svg><span>${EN?SITE.t("music"):"배경음"}</span></button><button type="button" id="sndSfx" aria-pressed="true" title="${EN?SITE.t("sound"):"효과음"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h4l5-4v12l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span>${EN?SITE.t("sound"):"효과음"}</span></button>`;
  document.body.append(b);
  const bg=b.querySelector("#sndBgm"),fx=b.querySelector("#sndSfx");
  const paint=()=>{bg.setAttribute("aria-pressed",bgmOn);bg.classList.toggle("on",bgmOn);fx.setAttribute("aria-pressed",pref.sfx);fx.classList.toggle("on",pref.sfx)};
  bg.onclick=()=>{if(bgmOn){stopBgm();pref.bgm=false}else{startBgm();pref.bgm=true}pref.bgmSet=true;save();paint()};
  SITE.bgmAuto=()=>{if(bgmOn||(pref.bgmSet&&!pref.bgm))return;startBgm();paint()};
  fx.onclick=()=>{pref.sfx=!pref.sfx;save();paint();SITE.sfx("pop")};
  paint();
  // 배경음을 켜 둔 사람은 다음 페이지에서 첫 클릭 때 이어서 켠다 (브라우저가 자동 재생을 막아서)
  if(pref.bgm){const go=()=>{startBgm();paint();removeEventListener("pointerdown",go,true)};addEventListener("pointerdown",go,true)}
  // 버튼·선택지 누를 때 작은 소리
  document.addEventListener("click",e=>{if(e.target.closest(".btn,.pick,.mini,.game"))SITE.sfx("tick")},true);
  const st=document.createElement("style");st.textContent=`.snd{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:40;display:flex;gap:6px}
.snd button{appearance:none;display:flex;align-items:center;gap:6px;border:1px solid var(--line);background:color-mix(in srgb,var(--ink) 90%,transparent);backdrop-filter:blur(6px);color:var(--muted);border-radius:99px;padding:7px 12px;font:500 12px var(--f-body);cursor:pointer;transition:color .2s,border-color .2s}
.snd button svg{width:15px;height:15px}
.snd button.on{color:var(--moon);border-color:var(--wisteria)}
#sndBgm.on svg{animation:sway 1.6s ease-in-out infinite}
@media(max-width:480px){.snd button span{display:none}.snd button{padding:9px}}`;
  document.head.append(st);
}
document.addEventListener("DOMContentLoaded",ui);
})();

/* 그림 주소: 블로그에서는 테마의 GK_IMG(올린 그림 주소표)를 쓴다 */
SITE.img=n=>(window.GK_IMG&&window.GK_IMG[n])||"assets/img/"+n;
/* 작은 칸에 띄우는 그림은 블로거에서 작은 크기로 받는다 (/s1600-rw/ → /s400-rw/ 등) */
SITE.imgS=(n,w)=>SITE.img(n).replace("/s1600-rw/","/s"+w+"-rw/");
SITE.scene=(f,a="",pos="50% 50%")=>`<figure class="scene-frame"><img src="${SITE.img("scene-"+f+".jpg")}" alt="${a}" style="object-position:${pos}"></figure>`;

SITE.onResult=function(el){const r=SITE._onResult0.apply(this,arguments);SITE.rankSeal(el);return r};

/* ===== 캐릭터 테마 (2026-11-18) =====
   배경 무늬·강조색·뒤에 깔리는 캐릭터 그림을 캐릭터별로 바꾼다. 고른 테마는 이 기기에만 저장. */
(function(){
const sv=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const P={
  check:(a,b,n=36)=>sv(`<svg xmlns='http://www.w3.org/2000/svg' width='${n*2}' height='${n*2}'><rect width='${n*2}' height='${n*2}' fill='${a}'/><rect width='${n}' height='${n}' fill='${b}'/><rect x='${n}' y='${n}' width='${n}' height='${n}' fill='${b}'/></svg>`),
  asa:c=>sv(`<svg xmlns='http://www.w3.org/2000/svg' width='40' height='69.28'><g fill='none' stroke='${c}' stroke-width='1'><path d='M0 0H40M0 0L20 34.64L40 0M0 0V69.28M40 0V69.28M20 34.64L0 69.28M20 34.64L40 69.28M0 69.28H40M20 0V69.28M0 34.64H40M0 0L40 69.28M40 0L0 69.28'/></g></svg>`),
  uroko:(a,b)=>sv(`<svg xmlns='http://www.w3.org/2000/svg' width='32' height='28'><rect width='32' height='28' fill='${a}'/><path d='M0 28L8 14L16 28ZM16 28L24 14L32 28ZM8 14L16 0L24 14Z' fill='${b}'/></svg>`),
  kikko:c=>sv(`<svg xmlns='http://www.w3.org/2000/svg' width='42' height='72.75'><g fill='none' stroke='${c}' stroke-width='2'><path d='M21 0L42 12.12V36.37L21 48.5L0 36.37V12.12ZM21 48.5V72.75M0 12.12V0M42 12.12V0'/></g></svg>`),
  stripe:(a,b,w=14)=>`repeating-linear-gradient(90deg,${a} 0 ${w}px,${b} ${w}px ${w*2}px)`,
  dots:(c,n=28)=>sv(`<svg xmlns='http://www.w3.org/2000/svg' width='${n}' height='${n}'><circle cx='${n/2}' cy='${n/2}' r='2.2' fill='${c}'/></svg>`),
  wave:c=>sv(`<svg xmlns='http://www.w3.org/2000/svg' width='40' height='20'><g fill='none' stroke='${c}' stroke-width='1.4'><circle cx='0' cy='20' r='19'/><circle cx='0' cy='20' r='13'/><circle cx='0' cy='20' r='7'/><circle cx='40' cy='20' r='19'/><circle cx='40' cy='20' r='13'/><circle cx='40' cy='20' r='7'/><circle cx='20' cy='10' r='19'/></g></svg>`)
};
/* id, 이름, 강조색, 강조 위 글자색, 배경 무늬(옅게), 위쪽 빛 */
const T=[
 ["base","기본","#d23a2f","#fff",null,"#24121a"],
 ["tanjiro","탄지로","#3fae74","#06140c",{img:P.check("#0d0b0e","#1f6b4a"),op:.07,size:"72px 72px"},"#0f2a1d"],
 ["nezuko","네즈코","#ec6f9c","#1d0610",{img:P.asa("#f08db0"),op:.1,size:"40px 69.28px"},"#2c1220"],
 ["zenitsu","젠이츠","#f2b83a","#1e1400",{img:P.uroko("#0d0b0e","#f2b83a"),op:.09,size:"32px 28px"},"#2a2010"],
 ["inosuke","이노스케","#6f9bd1","#06111f",{img:P.dots("#8fb3dd",22),op:.18,size:"22px 22px"},"#132036"],
 ["rengoku","렌고쿠","#ff7a24","#1c0a00",{img:"linear-gradient(0deg,rgba(255,90,20,.55),rgba(255,180,40,.12) 45%,transparent 70%)",op:.32,size:"100% 100%",fix:1},"#331408"],
 ["giyu","기유","#4b8de0","#04101f",{img:P.kikko("#c9b24a"),op:.12,size:"42px 72.75px",half:"#5a1424"},"#101e33"],
 ["shinobu","시노부","#9a78e6","#0d0620",{img:"radial-gradient(60% 50% at 80% 30%,rgba(110,70,200,.55),transparent),radial-gradient(50% 40% at 15% 80%,rgba(60,180,170,.4),transparent)",op:.5,size:"100% 100%",fix:1},"#1f1533"],
 ["muichiro","무이치로","#43c1b8","#03201d",{img:"radial-gradient(40% 30% at 20% 30%,rgba(140,220,215,.35),transparent),radial-gradient(45% 35% at 80% 60%,rgba(120,200,210,.28),transparent),radial-gradient(35% 25% at 40% 90%,rgba(160,230,220,.25),transparent)",op:.6,size:"100% 100%",fix:1},"#0f2a2a"],
 ["mitsuri","미츠리","#ff85b6","#24051a",{img:"linear-gradient(160deg,rgba(255,120,180,.4),transparent 45%,rgba(140,210,120,.35))",op:.45,size:"100% 100%",fix:1},"#2f1426"],
 ["uzui","텐겐","#d6a5ff","#1a0628",{img:P.dots("#ffd86b",34),op:.22,size:"34px 34px"},"#241631"],
 ["sanemi","사네미","#7cc56a","#091806",{img:"repeating-linear-gradient(115deg,rgba(150,220,130,.2) 0 2px,transparent 2px 46px)",op:.6,size:"auto"},"#16261a"],
 ["obanai","오바나이","#a68be0","#0c0620",{img:P.stripe("rgba(240,240,240,.10)","transparent",18),op:.7,size:"auto"},"#1a1a28"],
 ["kanao","카나오","#f28fa6","#26060f",{img:P.wave("#f5a5b8"),op:.12,size:"40px 20px"},"#2c1520"],
 ["gyomei","교메이","#c99a55","#1b1003",{img:P.asa("#c9a065"),op:.1,size:"40px 69.28px"},"#2a2012"]
];
const FACE={giyu:"213% auto;background-position:54.1% 4.5%",gyomei:"267% auto;background-position:48.7% 3.5%",inosuke:"208% auto;background-position:19.5% 31.2%",kanao:"138% auto;background-position:85.8% 59.7%",mitsuri:"139% auto;background-position:44.8% 1.4%",muichiro:"179% auto;background-position:18.1% 3.2%",nezuko:"190% auto;background-position:57.8% 31.3%",obanai:"191% auto;background-position:64.4% 3.1%",rengoku:"258% auto;background-position:47.0% 2.7%",sanemi:"247% auto;background-position:35.4% 5.8%",shinobu:"224% auto;background-position:32.0% 4.5%",tanjiro:"222% auto;background-position:54.8% 31.2%",uzui:"214% auto;background-position:59.7% 0.4%",zenitsu:"231% auto;background-position:44.9% 26.6%"};SITE.FACE=FACE;
const faceCss=id=>`background-image:url(${SITE.img("char-"+id+".webp")})`+(FACE[id]?`;background-size:${FACE[id]}`:"");
SITE.THEMES=T.map(([id,n])=>({id,n}));
let css="";
T.forEach(([id,n,ac,on,pat,glow])=>{const sel=`html[data-theme="${id}"]`;
  css+=`${sel}{--wisteria:${ac};--wisteria-deep:color-mix(in srgb,${ac} 72%,#000);--on-ac:${on};--th-glow:${glow}}`;
  css+=`${sel} body{background:radial-gradient(90% 60% at 50% -10%,${glow} 0%,transparent 62%),var(--night)!important}`;
  if(pat)css+=`${sel} .th-bg{background-image:${pat.img};background-size:${pat.size};opacity:${pat.op}}`+(pat.half?`${sel} .th-bg::before{content:"";position:absolute;inset:0 50% 0 0;background:${pat.half};opacity:.55}`:"");
});
css+=`html[data-theme] .btn,html[data-theme] .top nav a.cta,html[data-theme] .gs-search button,html[data-theme] .gs-fab,html[data-theme] .gs-tab[aria-pressed="true"],html[data-theme] .cchip:first-child,html[data-theme] .th-pick.on b{color:var(--on-ac)!important}
html[data-theme] .btn.ghost{color:var(--moon)!important;background:rgba(13,11,14,.72)!important;box-shadow:inset 0 0 0 1px var(--wisteria)!important}html[data-theme] .btn.ghost:hover{background:color-mix(in srgb,var(--wisteria) 22%,rgba(13,11,14,.8))!important}
html[data-theme] .gs-tag{background:color-mix(in srgb,var(--wisteria) 18%,transparent);color:var(--wisteria)}
html[data-theme] .gs-h2 .kj{background:color-mix(in srgb,var(--wisteria) 16%,transparent)}
html[data-theme] .gs-fab{box-shadow:0 14px 34px color-mix(in srgb,var(--wisteria) 45%,transparent)}
html[data-theme] .gs-tabs .ind{box-shadow:0 6px 16px color-mix(in srgb,var(--wisteria) 40%,transparent)}
html[data-theme] .gs-char[aria-pressed="true"]{box-shadow:0 0 0 2px var(--wisteria),0 12px 30px color-mix(in srgb,var(--wisteria) 30%,transparent);background:color-mix(in srgb,var(--wisteria) 12%,var(--surf))}`;
const st=document.createElement("style");st.id="th-css";st.textContent=css;(document.head||document.documentElement).append(st);
const cur=()=>SITE.get("theme","base");
function apply(id,anim){const t=T.find(x=>x[0]===id)?id:"base";document.documentElement.dataset.theme=t;SITE.set("theme",t);
  const art=document.querySelector(".th-art");if(art){const has=t!=="base";
    if(anim){art.classList.remove("in");void art.offsetWidth}
    art.style.backgroundImage=has?`url(${SITE.img("char-"+t+".webp")})`:"none";if(has)requestAnimationFrame(()=>art.classList.add("in"))}
  /* 배경 콘티는 장식이라 첫 스크롤·터치 때(없으면 12초 뒤) 띄운다. 늦게 뜬 큰 배경이 LCP로 잡히지 않게 */
  if(anim)story(t,anim);else{let done=false;const ev=["scroll","pointerdown","keydown","touchstart"];const go=()=>{if(done)return;done=true;ev.forEach(e=>removeEventListener(e,go));story(t,false)};ev.forEach(e=>addEventListener(e,go,{passive:true,once:true}));setTimeout(go,12000)}
  try{document.dispatchEvent(new CustomEvent("gk-theme",{detail:t}))}catch(e){}
  document.querySelectorAll(".th-pick").forEach(b=>{b.classList.toggle("on",b.dataset.t===t);b.setAttribute("aria-pressed",b.dataset.t===t)});
  const fb=document.querySelector(".th-btn i");if(fb){fb.removeAttribute("style");if(t!=="base")fb.setAttribute("style",faceCss(t))}
}
/* 명장면 콘티: 테마 캐릭터의 기술 컷·귀여운 컷을 영화 콘티처럼 배경에 깐다 */
const NM=Object.fromEntries(T.map(x=>[x[0],x[1]]));SITE.themeName=id=>NM[id]||"";
function story(t,anim){const L=document.querySelector(".th-story");if(!L)return;
  const SB=window.GK_SB||{};const art=document.querySelector(".th-art");const keys=Object.keys(SB);
  if(!keys.length){L.classList.remove("in");L.innerHTML="";return}
  if(art&&t!=="base"&&SB[t]){art.classList.remove("in");art.style.backgroundImage="none"}
  /* 캐릭터 테마는 그 캐릭터 콘티 용지 전부, 기본 테마는 모든 캐릭터 용지에서 고른다 */
  const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  /* 조각 하나 = 용지 한 장 전체 또는 용지의 무작위 영역을 확대해 오린 것. 같은 조각이 두 번 나오지 않게 매번 새로 만든다 */
  /* 기본 테마는 무게를 줄이려고 전체 중 12장만 무작위로 */
  const sheets=t!=="base"&&SB[t]?SB[t].slice():shuffle(keys.flatMap(k=>SB[k])).slice(0,innerWidth<700?8:12);
  const ARS=["16/9","4/3","1/1","3/4","2/1","5/4","16/10","2/3","21/9"];
  const FX=["","","","sepia(.4)","grayscale(.75) contrast(1.1)","sepia(.2) saturate(.8)","contrast(1.08) brightness(1.04)"];
  const TP=["tl","tr red","tc","","","tl red","tc red","",""];
  const piece=(src,full)=>{const z=full?100:Math.round(R(190,380)),ar=full?"1376/768":pick(ARS);
    const w=full?R(88,100):R(48,96),rot=R(-5,5).toFixed(1),tp=pick(TP),scrap=!full&&Math.random()<.45;
    return `<span class="sb-sheet${scrap?" scrap":""}" style="--src:url(${new URL(SITE.img(src).replace("/s1600-rw/",innerWidth<700?"/s800-rw/":"/s1200-rw/"),location.href).href});--w:${w.toFixed(0)}%;--rot:${rot}deg;--bs:${z}%;--bp:${R(0,100).toFixed(0)}% ${R(0,100).toFixed(0)}%;--ar:${ar};--fx:${pick(FX)||"none"}">${tp?`<i class="sb-tape ${tp}"></i>`:""}</span>`};
  const cols=innerWidth<700?2:3,per=Math.max(7,Math.ceil(Math.max(sheets.length*2,18)/cols));
  /* 줄마다 용지 순서를 따로 섞고, 줄 안에서는 같은 용지가 붙어 나오지 않게 */
  let colsHTML="";const usedFull=new Set();
  for(let c=0;c<cols;c++){const order=[];while(order.length<per){const s=shuffle(sheets.slice());if(order.length&&s[0]===order[order.length-1])s.push(s.shift());order.push(...s)}
    const items=order.slice(0,per).map((src,i)=>{const f=i%6===(c*2)%6&&!usedFull.has(src);if(f)usedFull.add(src);return piece(src,f)}).join("");
    const dur=Math.round(R(150,260)),delay=-Math.round(R(0,dur));
    colsHTML+=`<div class="sb-col" style="--dur:${dur}s;--delay:${delay}s"><div class="sb-run">${items}</div><div class="sb-run" aria-hidden="true">${items}</div></div>`}
  if(anim)L.classList.remove("in");
  L.innerHTML=`<div class="sb-track">${colsHTML}</div>`;requestAnimationFrame(()=>requestAnimationFrame(()=>L.classList.add("in")))}
SITE.setTheme=id=>apply(id,true);
document.documentElement.dataset.theme=cur();
function build(){
  const bg=document.createElement("div");bg.className="th-bg";bg.setAttribute("aria-hidden","true");
  const art=document.createElement("div");art.className="th-art";art.setAttribute("aria-hidden","true");
  const sto=document.createElement("div");sto.className="th-story";sto.setAttribute("aria-hidden","true");
  document.body.prepend(art);document.body.prepend(sto);document.body.prepend(bg);
  const btn=document.createElement("button");btn.type="button";btn.className="th-btn";btn.setAttribute("aria-label","캐릭터 테마 바꾸기");
  const EN=SITE.isEN(),EN_N={base:SITE.t("theme_default"),uzui:"Tengen"},nm=(id,n)=>EN?(EN_N[id]||id[0].toUpperCase()+id.slice(1)):n;
  if(EN)btn.setAttribute("aria-label",SITE.t("theme_aria"));
  btn.innerHTML=`<i aria-hidden="true"></i><span>${EN?SITE.t("theme"):"테마"}</span>`;/* 2026-11-23: 머리말 안이 아니라 왼쪽 아래에 떠서 스크롤해도 따라다닌다 */document.body.append(btn);
  /* 밑에 버튼·링크가 깔리면 위로 비켜선다 (예: 홈 첫 화면의 '16유형 테스트 시작') */
  {let tk=0;const chk=()=>{tk=0;btn.style.visibility="hidden";const r=btn.getBoundingClientRect();let hit=false;
    for(const x of [r.left+8,r.left+r.width/2,r.right-6])for(const y of [r.top+6,r.bottom-6]){const e=document.elementFromPoint(x,y+(btn.classList.contains("lift")?64:0));if(e&&e.closest("a,button,input,.btn")&&!e.closest(".th-btn,.snd")){hit=true}}
    btn.style.visibility="";btn.classList.toggle("lift",hit)};
   const q=()=>{if(!tk)tk=requestAnimationFrame(chk)};addEventListener("scroll",q,{passive:true});addEventListener("resize",q);setTimeout(chk,600);setTimeout(chk,2500)}
  const sh=document.createElement("div");sh.className="th-sheet";sh.setAttribute("role","dialog");sh.setAttribute("aria-modal","true");sh.setAttribute("aria-label",EN?SITE.t("theme_dialog"):"캐릭터 테마");
  sh.innerHTML=`<div class="th-back"></div><div class="th-panel"><span class="th-grip"></span><b class="th-title">${EN?SITE.t("theme_title"):"어떤 캐릭터로 꾸밀까요?"}</b><p class="th-sub">${EN?SITE.t("theme_sub"):"배경 무늬와 강조색이 그 캐릭터로 바뀌어요."}</p><div class="th-grid">${T.map(([id,n,ac])=>`<button type="button" class="th-pick" data-t="${id}" style="--a:${ac}"><span class="th-face"${id==="base"?"":` style="${faceCss(id)}"`}>${id==="base"?"滅":""}</span><b>${nm(id,n)}</b></button>`).join("")}</div></div>`;
  document.body.append(sh);
  const open=()=>{sh.classList.add("open");document.documentElement.classList.add("th-lock");(sh.querySelector(".th-pick.on")||sh.querySelector(".th-pick")).focus({preventScroll:true})};
  const close=()=>{sh.classList.remove("open");document.documentElement.classList.remove("th-lock");btn.focus({preventScroll:true})};
  btn.onclick=open;sh.querySelector(".th-back").onclick=close;
  addEventListener("keydown",e=>{if(e.key==="Escape"&&sh.classList.contains("open"))close()});
  sh.querySelectorAll(".th-pick").forEach(b=>b.onclick=()=>{SITE.set("theme-used","1");document.documentElement.classList.add("th-used");apply(b.dataset.t,true);setTimeout(close,260)});
  apply(cur(),false);
  /* 눈에 띄게 (2026-11-23: 잘 안 쓴다는 피드백): 기본 테마일 땐 버튼 얼굴이 캐릭터들로 계속 바뀌고,
     말풍선은 누구에게나 하루 1번 */
  if(SITE.get("theme-used",""))document.documentElement.classList.add("th-used");
  const ic=btn.querySelector("i"),ids=T.map(x=>x[0]).filter(x=>x!=="base");let k=Math.floor(Math.random()*ids.length);
  setInterval(()=>{if(cur()!=="base"||document.hidden)return;k=(k+1)%ids.length;ic.classList.add("sw");setTimeout(()=>{ic.setAttribute("style",faceCss(ids[k]));ic.classList.remove("sw")},180)},2600);
  if(cur()==="base")ic.setAttribute("style",faceCss(ids[k]));
  /* 말풍선: 누구에게나 하루 한 번 (2026-11-23 사용자 요청) */
  const td=SITE.get("theme-tip2",""),tn=0;
  if(td!==new Date().toDateString()&&!EN){setTimeout(()=>{if(sh.classList.contains("open")||document.querySelector(".th-sheet.open"))return;
    const tip=document.createElement("div");tip.className="th-tip";tip.setAttribute("role","status");tip.innerHTML=`좋아하는 캐릭터로 <b>사이트를 꾸며</b> 보세요 ✨`;
    const r=btn.getBoundingClientRect();tip.style.bottom=(innerHeight-r.top+12)+"px";tip.style.left=Math.max(12,Math.min(innerWidth-252,r.left+r.width/2-120))+"px";tip.style.setProperty("--ax",(r.left+r.width/2-parseFloat(tip.style.left))+"px");
    document.body.append(tip);requestAnimationFrame(()=>tip.classList.add("on"));SITE.set("theme-tip2",new Date().toDateString());
    const off=()=>{tip.classList.remove("on");setTimeout(()=>tip.remove(),300)};tip.onclick=()=>{off();open()};btn.addEventListener("click",off,{once:true});addEventListener("scroll",off,{once:true,passive:true});setTimeout(off,8000)},3500)}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();

/* ===== 모션그래픽 (다이쇼 낭만 페이지: 테스트·퀴즈·MBTI·운세·타로, 2026-11-19) =====
   등장(붓 쓰기·떠오르기), 스크롤 등장, 먹물 번짐, 인장 찍기, 금가루, 결과 그림 위 호흡 효과, 떠다니는 등꽃잎.
   '움직임 줄이기' 설정이면 전부 끈다. */
(function(){
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function boot(){
  const root=document.querySelector("main.tz,.tz");if(!root||RM)return;
  document.documentElement.classList.add("tzm");
  /* 1) 스크롤 등장: 화면에 들어오는 순간 차례로 떠오른다 */
  const SEL=".tz-paper,.lg-hero,.mb-grid button,.mb-axes li,.ft-cat,.ft-lucky li,.ft-flow div,.tr-item,.tr-spreads button,.lg-ranks li,.lg-facts li,.mb-facts li,.tz-h,.mb-ul li,.lg-traits li,.tr-kw li,.mb-match button,.lg-review li,.ch-review li,.promo,.mini,[data-more] h2";
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;const sib=[...el.parentNode.children].filter(x=>x.matches&&x.matches(SEL));el.style.setProperty("--rd",Math.min(sib.indexOf(el),10)*70+"ms");el.classList.add("rv-in");io.unobserve(el)}}),{rootMargin:"0px 0px -6% 0px"});
  const scan=n=>{(n.matches&&n.matches(SEL)?[n]:[]).concat([...(n.querySelectorAll?n.querySelectorAll(SEL):[])]).forEach(el=>{if(!el.classList.contains("rv")&&!el.classList.contains("tz-in")&&!el.closest(".tz-in")){el.classList.add("rv");io.observe(el)}})};
  scan(document.body);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){scan(n);fxScan(n);stamp(n)}}))).observe(document.body,{childList:true,subtree:true});
  /* 2) 먹물 번짐: 누른 자리에서 둥글게 퍼진다 */
  document.addEventListener("pointerdown",e=>{const b=e.target.closest(".lg-opt,.mb-dot,.tz-btn,.tr-back,.mb-grid button,.tr-spreads button,.tr-topics button,.cho span");if(!b)return;
    const r=b.getBoundingClientRect(),s=document.createElement("i");s.className="ink";const d=Math.max(r.width,r.height)*2.2;
    s.style.cssText=`left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px;width:${d}px;height:${d}px`;
    if(getComputedStyle(b).position==="static")b.style.position="relative";b.style.overflow=b.classList.contains("mb-dot")?"visible":"hidden";b.append(s);setTimeout(()=>s.remove(),700);
    sparks(e.clientX,e.clientY,b.classList.contains("mb-dot")?6:10,b.classList.contains("tz-btn")?"#f6d58a":"#cdaa5c")},true);
  /* 3) 떠다니는 등꽃잎·불씨 (화면 전체, 아주 은은하게) */
  ambient();
  fxScan(document.body);stamp(document.body);
  /* 4) 마우스를 따라 반짝이는 금가루 (PC만) */
  if(matchMedia("(pointer:fine)").matches){let last=0;document.addEventListener("pointermove",e=>{const t=performance.now();if(t-last<55)return;last=t;if(!e.target.closest(".tz-paper,.lg-hero,.mb-cast,.tr-table,.ft-box"))return;sparks(e.clientX,e.clientY,1,"#e9c77a",.5)})}
}
/* 금가루 터짐 */
let layer=null;
function sparks(x,y,n,c="#cdaa5c",sz=1){
  if(!layer){layer=document.createElement("div");layer.className="spk-layer";document.body.append(layer)}
  for(let i=0;i<n;i++){const p=document.createElement("i");const a=Math.random()*Math.PI*2,v=30+Math.random()*70*sz;
    p.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*v}px;--dy:${Math.sin(a)*v-20}px;--s:${(2+Math.random()*4)*sz}px;background:${c};animation-duration:${.6+Math.random()*.6}s`;
    layer.append(p);setTimeout(()=>p.remove(),1300)}
}
SITE.sparks=sparks;
/* 인장 찍기·결과 그림 펼치기·금가루 터짐 (결과가 새로 그려질 때) */
function stamp(n){
  (n.querySelectorAll?n.querySelectorAll(".lg-res,.mb-res,.ft-slip,.tr-sum"):[]).forEach(res=>{
    if(res.dataset.mo)return;res.dataset.mo=1;
    res.querySelectorAll(".tz-seal").forEach((s,i)=>{s.classList.add("stamp");s.style.animationDelay=(.35+i*.12)+"s"});
    const pic=res.querySelector(".lg-pic img,.mb-pic img,.tr-item .pic");if(pic)pic.classList.add("unroll");
    setTimeout(()=>{const r=(pic||res).getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){sparks(r.left+r.width/2,r.top+r.height/2,36,"#e9c77a",1.6);sparks(r.left+r.width/2,r.top+r.height/2,14,"#b9a0dd",1.2)}},450);
  });
}
/* ----- 결과 그림 위 효과: 그림 파일 이름으로 종류를 정한다 ----- */
const MAP={giyu:"water",rengoku:"flame",uzui:"sound",muichiro:"mist",mitsuri:"love",shinobu:"insect",obanai:"serpent",sanemi:"wind",gyomei:"stone",
  black:"ember",blue:"water",red:"flame",yellow:"thunder",green:"wind",gray:"stone",white:"mist",pink:"love",purple:"insect",serpent:"serpent",beast:"beast"};
function kindOf(src){const f=(src.split("/").pop()||"").replace(/\.\w+$/,"");let m;
  if(m=f.match(/^breath-(\w+)/))return m[1];if(m=f.match(/^(?:hashira|nichirin)-(\w+)/))return MAP[m[1]]||"petal";
  if(/^tarot-/.test(f))return "gold";if(/^(mbti-|fortune-)/.test(f))return "petal";return null}
function fxScan(n){(n.querySelectorAll?n.querySelectorAll(".lg-pic,.mb-pic,.tr-item .pic,.ft-box,.mb-cast"):[]).forEach(box=>{
  if(box.dataset.fx)return;const img=box.querySelector("img");if(!img)return;const k=kindOf(img.getAttribute("src")||"");if(!k)return;box.dataset.fx=k;
  const cv=document.createElement("canvas");cv.className="fx-cv";if(getComputedStyle(box).position==="static")box.style.position="relative";box.append(cv);run(cv,k)})}
function run(cv,k){
  const ctx=cv.getContext("2d");let W=0,H=0,P=[],t0=performance.now(),flash=0,live=true;
  const size=()=>{const r=cv.parentNode.getBoundingClientRect();W=cv.width=Math.max(1,r.width*devicePixelRatio);H=cv.height=Math.max(1,r.height*devicePixelRatio)};
  size();addEventListener("resize",size);
  const R=Math.random,D=devicePixelRatio;
  const spawn=()=>{const p={x:R()*W,y:R()*H,v:R(),a:R()*6.28,l:0,m:1+R()*2};
    if(k==="flame"||k==="ember"){p.y=H+5;p.vx=(R()-.5)*.6*D;p.vy=-(0.6+R()*1.4)*D;p.s=(1.5+R()*2.5)*D;p.c=k==="ember"?"255,120,60":(R()<.5?"255,140,40":"255,210,90")}
    else if(k==="water"){p.y=H+5;p.vx=(R()-.5)*.3*D;p.vy=-(0.3+R()*.7)*D;p.s=(2+R()*4)*D;p.c="190,225,255"}
    else if(k==="love"||k==="petal"||k==="flower"){p.y=-10;p.vx=(R()-.3)*.6*D;p.vy=(0.4+R()*.8)*D;p.s=(3+R()*4)*D;p.c=k==="love"?"255,150,200":k==="flower"?"255,190,215":"205,170,235"}
    else if(k==="gold"){p.vx=(R()-.5)*.2*D;p.vy=-(0.1+R()*.3)*D;p.s=(1+R()*2)*D;p.c="240,205,120"}
    else if(k==="wind"){p.x=-40*D;p.vx=(3+R()*4)*D;p.vy=(R()-.5)*.4*D;p.s=(20+R()*50)*D;p.c="170,230,190"}
    else if(k==="mist"){p.x=R()*W;p.vx=(.2+R()*.4)*D;p.vy=0;p.s=(40+R()*70)*D;p.c="235,245,245"}
    else if(k==="stone"){p.y=-5;p.vx=(R()-.5)*.3*D;p.vy=(1+R()*2)*D;p.s=(1+R()*2.2)*D;p.c="200,195,185"}
    else if(k==="insect"){p.vx=(R()-.5)*1*D;p.vy=(R()-.5)*1*D;p.s=(4+R()*4)*D;p.c=R()<.5?"190,150,255":"120,220,210"}
    else if(k==="sound"){p.x=W*(.3+R()*.4);p.y=H*(.3+R()*.4);p.vx=0;p.vy=0;p.s=2*D;p.c="255,210,120"}
    else if(k==="serpent"){p.y=H*R();p.x=-60*D;p.vx=(1+R()*1.5)*D;p.vy=0;p.s=(2+R()*2)*D;p.c="200,170,255";p.ph=R()*6}
    else if(k==="beast"){p.x=W*(.15+R()*.7);p.y=H*(.15+R()*.6);p.vx=0;p.vy=0;p.s=(30+R()*30)*D;p.c="255,240,220"}
    else if(k==="thunder"){p.vx=(R()-.5)*.4*D;p.vy=-(0.3+R()*.6)*D;p.s=(1+R()*2)*D;p.c="255,230,120"}
    return p};
  const max={flame:46,ember:30,water:26,love:22,petal:18,flower:22,gold:40,wind:7,mist:9,stone:22,insect:9,sound:4,serpent:4,beast:2,thunder:22}[k]||20;
  const io=new IntersectionObserver(es=>{live=es[0].isIntersecting});io.observe(cv);
  const frame=now=>{if(!cv.isConnected)return;requestAnimationFrame(frame);if(!live)return;
    ctx.clearRect(0,0,W,H);const t=(now-t0)/1000;
    if(P.length<max&&R()<.35)P.push(spawn());
    if(k==="thunder"&&R()<.008)flash=1;
    if(flash>0){ctx.fillStyle=`rgba(255,240,180,${flash*.35})`;ctx.fillRect(0,0,W,H);
      if(flash>.8){ctx.strokeStyle="rgba(255,235,140,.95)";ctx.lineWidth=3*D;ctx.beginPath();let x=W*(.3+R()*.4),y=0;ctx.moveTo(x,y);while(y<H*.8){x+=(R()-.5)*40*D;y+=H*.08;ctx.lineTo(x,y)}ctx.stroke()}
      flash-=.06}
    P=P.filter(p=>{p.l+=1/60;p.x+=p.vx;p.y+=p.vy;
      const fade=Math.min(1,p.l*2)*(k==="sound"||k==="beast"?Math.max(0,1-p.l/1.6):1);
      if(k==="flame"||k==="ember"||k==="thunder"||k==="gold"){p.x+=Math.sin(t*2+p.a)*.3*D;const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s*3);g.addColorStop(0,`rgba(${p.c},${.9*fade})`);g.addColorStop(1,`rgba(${p.c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.s*3,0,6.28);ctx.fill()}
      else if(k==="water"){ctx.strokeStyle=`rgba(${p.c},${.7*fade})`;ctx.lineWidth=1.2*D;ctx.beginPath();ctx.arc(p.x+Math.sin(t*2+p.a)*4*D,p.y,p.s,0,6.28);ctx.stroke()}
      else if(k==="love"||k==="petal"||k==="flower"){p.x+=Math.sin(t*1.5+p.a)*.6*D;p.a+=.02;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=`rgba(${p.c},${.85*fade})`;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.55,0,0,6.28);ctx.fill();ctx.restore()}
      else if(k==="wind"){ctx.strokeStyle=`rgba(${p.c},${.55*fade})`;ctx.lineWidth=1.5*D;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo(p.x-p.s*.5,p.y-8*D,p.x-p.s,p.y);ctx.stroke()}
      else if(k==="mist"){const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s);g.addColorStop(0,`rgba(${p.c},${.22*fade})`);g.addColorStop(1,`rgba(${p.c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,6.28);ctx.fill()}
      else if(k==="stone"){ctx.fillStyle=`rgba(${p.c},${.8*fade})`;ctx.fillRect(p.x,p.y,p.s,p.s)}
      else if(k==="insect"){p.vx+=(R()-.5)*.15*D;p.vy+=(R()-.5)*.15*D;p.vx*=.98;p.vy*=.98;const f=Math.abs(Math.sin(t*12+p.a));ctx.fillStyle=`rgba(${p.c},${.8*fade})`;ctx.save();ctx.translate(p.x,p.y);ctx.beginPath();ctx.ellipse(-p.s*.6*f,0,p.s*.6*f+.5,p.s*.9,.4,0,6.28);ctx.ellipse(p.s*.6*f,0,p.s*.6*f+.5,p.s*.9,-.4,0,6.28);ctx.fill();ctx.restore()}
      else if(k==="sound"){p.s+=1.2*D;ctx.strokeStyle=`rgba(${p.c},${.7*fade})`;ctx.lineWidth=2*D;ctx.beginPath();ctx.arc(p.x,p.y,p.s,0,6.28);ctx.stroke();for(let j=0;j<6;j++){const a=j/6*6.28+t;ctx.fillStyle=`rgba(${p.c},${fade})`;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*p.s,p.y+Math.sin(a)*p.s,1.6*D,0,6.28);ctx.fill()}return p.l<1.6}
      else if(k==="serpent"){ctx.strokeStyle=`rgba(${p.c},${.55*fade})`;ctx.lineWidth=p.s;ctx.beginPath();for(let j=0;j<12;j++){const xx=p.x-j*10*D,yy=p.y+Math.sin(t*3+p.ph-j*.6)*14*D;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}
      else if(k==="beast"){ctx.strokeStyle=`rgba(${p.c},${.75*fade})`;ctx.lineWidth=3*D;ctx.lineCap="round";const g=Math.min(1,p.l*4);for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(p.x+j*12*D,p.y);ctx.lineTo(p.x+j*12*D-p.s*.5*g,p.y+p.s*g);ctx.stroke()}return p.l<1.6}
      return p.x>-120*D&&p.x<W+120*D&&p.y>-60*D&&p.y<H+60*D&&p.l<14});
  };requestAnimationFrame(frame);
}
/* 떠다니는 등꽃잎 (화면 전체 배경) */
function ambient(){
  const cv=document.createElement("canvas");cv.className="amb-cv";document.body.append(cv);const ctx=cv.getContext("2d");let W,H,P=[];const D=Math.min(2,devicePixelRatio);
  const size=()=>{W=cv.width=innerWidth*D;H=cv.height=innerHeight*D};size();addEventListener("resize",size);
  for(let i=0;i<26;i++)P.push({x:Math.random()*innerWidth*D,y:Math.random()*innerHeight*D,s:(2+Math.random()*4)*D,v:(.2+Math.random()*.6)*D,a:Math.random()*6.28,c:Math.random()<.7?"185,160,221":"233,178,95",e:Math.random()<.3});
  const f=now=>{requestAnimationFrame(f);ctx.clearRect(0,0,W,H);const t=now/1000;
    P.forEach(p=>{p.y+=p.e?-p.v:p.v;p.x+=Math.sin(t*.8+p.a)*.4*D;p.a+=.01;if(p.y>H+20)p.y=-20;if(p.y<-20)p.y=H+20;
      if(p.e){const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.s*2);g.addColorStop(0,`rgba(${p.c},.55)`);g.addColorStop(1,`rgba(${p.c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.s*2,0,6.28);ctx.fill()}
      else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=`rgba(${p.c},.35)`;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.5,0,0,6.28);ctx.fill();ctx.restore()}})};
  requestAnimationFrame(f);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(boot,50));else setTimeout(boot,50);
})();

/* ===== 해외 방문자 번역 안내 (2026-11-19) =====
   브라우저 언어가 한국어가 아니면 화면 위에 언어 버튼을 띄운다. 누르면 구글 번역 주소(translate.goog)로 지금 페이지를 통째로 번역해서 연다.
   번역된 화면에서는 '한국어 원문' 버튼만 보이고, 그림에 박힌 제목 대신 글자 제목(.xl-title)을 보여 준다. */
(function(){
const LANGS=[["en","English"],["ja","日本語"],["es","Español"],["pt","Português"],["id","Indonesia"],["zh-CN","简体中文"],["zh-TW","繁體中文"]];
const host=location.hostname,onProxy=/\.translate\.goog$/.test(host);
const ORIG="kimetsu-play.blogspot.com";
function proxyURL(tl){
  const h=(location.hostname===ORIG||/blogspot\.com$/.test(location.hostname)?location.hostname:ORIG).replace(/-/g,"--").replace(/\./g,"-");
  const q=new URLSearchParams(location.search);q.set("_x_tr_sl","ko");q.set("_x_tr_tl",tl);q.set("_x_tr_hl",tl);q.set("_x_tr_pto","wapp");
  return `https://${h}.translate.goog${location.pathname}?${q}${location.hash}`;
}
function bar(){
  if(document.getElementById("xlbar")||(window.SITE&&SITE.isEN&&SITE.isEN()))return;
  const ui=(navigator.languages&&navigator.languages[0]||navigator.language||"ko").toLowerCase();
  if(onProxy)document.documentElement.classList.add("gk-xl");
  if(!onProxy&&ui.startsWith("ko"))return;              // 한국어 사용자는 띠 없음
  if(!onProxy){try{if(sessionStorage.getItem("gk-xl-off"))return}catch(e){}}
  const b=document.createElement("div");b.id="xlbar";b.setAttribute("translate","no");b.className="notranslate";
  if(onProxy){
    const o=location.pathname+location.search.replace(/[?&]_x_tr_[^&]*/g,"").replace(/^&/,"?");
    b.innerHTML=`<span>🌐</span><a href="https://${ORIG}${location.pathname}${location.hash}">한국어 원문 보기</a>`;
  }else{
    const first=LANGS.find(l=>ui.startsWith(l[0].toLowerCase().slice(0,2)))||LANGS[0];
    const order=[first,...LANGS.filter(l=>l!==first)];
    const me=(document.querySelector("[data-gk]")||{}).dataset,own0=me?(SITE.EN_PAGES||[]).filter(g=>g.ko===me.gk):[],own=own0.length?own0:(SITE.EN_PAGES||[]).filter(g=>g.ko==="type16");
    b.innerHTML=`<span>🌐 Translate</span>${order.map(([c,n])=>{const g=own.find(x=>x.lang===c);return g?`<a href="${g.href}" class="xl-en" hreflang="${c}" lang="${c}"><b>${n}</b></a>`:`<a href="${proxyURL(c)}" hreflang="${c}">${n}</a>`}).join("")}<button type="button" aria-label="close">✕</button>`;
    b.querySelector("button").onclick=()=>{b.remove();try{sessionStorage.setItem("gk-xl-off","1")}catch(e){}};
  }
  document.body.append(b);
  if(!onProxy&&b.querySelector(".xl-en")&&window.GK_BLOGGER&&SITE.resolveLinks)SITE.resolveLinks();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bar);else bar();
})();
