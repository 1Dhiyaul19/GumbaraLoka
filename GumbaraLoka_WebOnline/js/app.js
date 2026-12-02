var ACCOUNT_KEY='glLocalAccounts',SESSION_KEY='glLocalSession';
var ACCOUNT_DATA_KEYS=['glLevelTotal','glUnlocked','glCompleted','gumbaraXP','glWords','glStreak','glLastPlayDate','glMusic','glMusicVolume','glRewards','glCorrectTotal','glTheme','glLives','glLivesAt','glLeagueLocality','glChallengePlans','glBankChallengePlans','glHintDate','glHintUsed','glListenCorrect','glRecordDone','glOrderCorrect','glGuguritanCorrect','glPerfectLevels','glRetryWins','glHintWins','glActivityTypesDone','glReturnActive','glLanguage','glReminder'];
var authMode='login';
const regions=[
'Desa Wening',
'Lembur Pamingpin',
'Talaga Wening Asri',
'Lembur Larasati',
'Leuweung Pangaweruh'
];

const regionMapFiles=[
'./assets/maps/map-desa-wening.jpg',
'./assets/maps/map-lembur-pamingpin.jpg',
'./assets/maps/map-talaga-wening-asri.jpg',
'./assets/maps/map-lembur-larasati.jpg',
'./assets/maps/map-leuweung-pangaweruh.jpg'
];
function mapFileForRegion(i){const idx=Math.max(0,Math.min(regionMapFiles.length-1,Number.isFinite(Number(i))?Number(i):0));let saved={};try{saved=JSON.parse(localStorage.getItem('glCustomRegionMaps')||'{}')}catch(e){}const custom=saved[idx];return (typeof custom==='string'&&(custom.startsWith('data:image/')||custom.startsWith('./assets/')||custom.startsWith('http')))?custom:regionMapFiles[idx]}
const regionSlogans=['Leutik lemburna, jembar pangaweruhna.','Ngajaga tradisi, ngawangun masa depan.','Cai hérang, pikiran caang.','Ngawanohkeun alam jeung budaya Sunda.','Leuweung jadi guru, pangaweruh jadi bekel.'];
const regionThemes=[
'Kosakata dasar dan pengenalan lingkungan',
'Tatakrama dan percakapan',
'Kalimat dan informasi dalam Bahasa Sunda',
'Menyimak dan memahami teks',
'Guguritan, diksi, dan tantangan bahasa'
];
const activityTypes=['choice','match','order','record','listen','typing','build','dialogue','sort','record'];
const activityNames={choice:'Pilih jawaban anu merenah',match:'Cocogkeun pasangan kecap',order:'Rangkay kecap',record:'Praktékkeun sora',listen:'Dangukeun tuluy pilih',typing:'Tulis jawaban',build:'Rangkay kalimah',dialogue:'Pilih jawaban dina paguneman',sort:'Kelompokkeun kartu',crossword:'Teka-teki silang (TTS)',unsupported:'Aktivitas belum didukung'};
const defaultTimes={choice:35,match:55,order:60,record:75,listen:45,typing:75,build:65,dialogue:40,sort:55,crossword:180};
const seed=[
{name:'Wilujeng Sumping',area:regions[0],type:'dialogue',scene:'Aki Jaya menyambutmu di Desa Wening.',prompt:'Aki Jaya nyarios, “Wilujeng sumping!” Apa arti?',answers:['Selamat datang','Selamat tidur','Terima kasih'],correct:0,explain:'“Wilujeng sumping” hartina selamat datang.',xp:10,word:['Wilujeng sumping','Selamat datang']},
{name:'Kartu Kosakata',area:regions[0],type:'match',scene:'Loka menemukan kartu kata di dekat saung.',prompt:'Cocogkeun ungkara Sunda jeung hartina.',pairs:[['Hatur nuhun','Terima kasih'],['Punten','Permisi'],['Sami-sami','Sama-sama']],explain:'Menghubungkan kata dengan makna membantu mengingat kosakata.',xp:15,word:['Hatur nuhun','Terima kasih']},
{name:'Susun Paguneman',area:regions[0],type:'order',scene:'Susun kartu pikeun nyieun kalimah basajan.',prompt:'Susun kecap jadi “Abdi nuju diajar”.',words:['diajar','Abdi','nuju'],correctOrder:['Abdi','nuju','diajar'],explain:'Urutan yang tepat: “Abdi nuju diajar”.',xp:15,word:['Abdi nuju diajar','Saya sedang belajar']},
{name:'Sora Loka',area:regions[0],type:'record',scene:'Loka ngajak hidep latihan ngucapkeun ungkara Sunda.',prompt:'Rékeun sora hidep nalika ngucapkeun: “Wilujeng sumping”.',recordText:'Wilujeng sumping',explain:'Rekaman digunakan hanya selama sesi ini dan tidak dikirim ke server.',xp:20,word:['Wilujeng sumping','Selamat datang']},
{name:'Dangukeun kalayan Taliti',area:regions[0],type:'listen',scene:'Dangukeun ungkara anu dibacakeun ku Loka.',prompt:'Dangukeun audio, tuluy pilih harti anu merenah.',spoken:'Punten, Aki.',answers:['Permisi, Kek.','Selamat malam.','Terima kasih.'],correct:0,explain:'“Punten” dapat digunakan untuk meminta izin atau meminta maaf sesuai konteks.',xp:15,word:['Punten','Permisi / maaf']},
{name:'Tulis Jawaban',area:regions[0],type:'typing',scene:'Aki Jaya meminta jawaban singkat.',prompt:'Ketik ungkara basa Sunda anu hartina “terima kasih”.',accepted:['hatur nuhun'],explain:'Ungkara yang dicari adalah “Hatur nuhun”.',xp:20,word:['Hatur nuhun','Terima kasih']},
{name:'Rangkai Ungkara',area:regions[0],type:'build',scene:'Kartu kata berserakan di jalan setapak.',prompt:'Rangkay kalimah tina kartu kecap anu disadiakeun.',words:['Abdi','damang,','hatur','nuhun.'],correctOrder:['Abdi','damang,','hatur','nuhun.'],explain:'Kalimat tersusun. Perhatikan urutan dan tanda baca.',xp:20,word:['Abdi damang','Saya baik-baik saja']},
{name:'Paguneman Babaturan',area:regions[0],type:'dialogue',scene:'Babaturan bertanya kabar sebelum bermain.',prompt:'Babaturan nanya, “Kumaha damang?” Pilih jawaban anu merenah.',answers:['Abdi damang, hatur nuhun.','Punten, bade lewat.','Wilujeng wengi.'],correct:0,explain:'“Abdi damang, hatur nuhun” berarti saya baik, terima kasih.',xp:15,word:['Kumaha damang?','Apa kabar?']},
{name:'Kartu Kategori',area:regions[0],type:'sort',scene:'Bantu Loka mengelompokkan kartu berdasarkan fungsinya.',prompt:'Pilih sakabéh ungkara anu merenah dipaké nalika cacarita.',sortItems:[{text:'Punten',good:true},{text:'Hatur nuhun',good:true},{text:'Minggir!',good:false},{text:'Sami-sami',good:true}],explain:'Konteks menentukan ungkara yang santun dan sesuai.',xp:20,word:['Sami-sami','Sama-sama']},
{name:'Misi Pamungkas',area:regions[0],type:'record',scene:'Saméméh neruskeun lalampahan, ucapkeun salam kalawan écés.',prompt:'Rékeun ucapan “Hatur nuhun” kalawan lafal anu écés.',recordText:'Hatur nuhun',explain:'Latihan berbicara menjadi bagian dari misi. Rekaman tidak dinilai otomatis.',xp:25,word:['Hatur nuhun','Terima kasih']}
];
const vocabularyBank=[
['Wilujeng sumping','Selamat datang'],['Hatur nuhun','Terima kasih'],['Punten','Permisi / maaf'],['Sami-sami','Sama-sama'],['Kumaha damang?','Apa kabar?'],['Abdi damang','Saya baik-baik saja'],['Wilujeng enjing','Selamat pagi'],['Wilujeng wengi','Selamat malam'],['Abdi nuju diajar','Saya sedang belajar'],['Mangga','Silakan'],['Hapunten','Mohon maaf'],['Sampurasun','Salam dalam budaya Sunda'],['Rampés','Jawaban salam “Sampurasun”'],['Dugi ka tepang','Sampai berjumpa'],['Abdi badé angkat','Saya akan pergi']
];
const vocabularySeed=vocabularyBank.map((w,i)=>({name:['Wilujeng Sumping','Hatur Nuhun','Punten','Sami-sami','Kumaha Damang','Abdi Damang','Wilujeng Enjing','Wilujeng Wengi','Abdi Nuju Diajar','Mangga','Hapunten','Sampurasun','Rampés','Dugi ka Tepang','Abdi Badé Angkat'][i],area:regions[0],type:'choice',scene:'Loka ngajak hidep nambahan jeung nginget deui kosakata sapopoé.',prompt:'Naon hartina ungkara “'+w[0]+'”?',answers:[w[1],vocabularyBank[(i+4)%vocabularyBank.length][1],vocabularyBank[(i+8)%vocabularyBank.length][1]],correct:0,explain:'“'+w[0]+'” hartina “'+w[1]+'”. Perhatikeun kontéks nalika ngagunakeunana.',xp:12+i%4,word:w,sourceTag:'Bank kosakata awal Gumbara Loka; perlu dipariksa ku guru Basa Sunda.'}));
const listeningBank=[
['Wilujeng enjing','Selamat pagi'],['Punten, abdi badé ngalangkung','Permisi, saya akan lewat'],['Hatur nuhun kana bantosanana','Terima kasih atas bantuannya'],['Mangga calik heula','Silakan duduk dahulu'],['Kumaha damang ayeuna?','Apa kabar hari ini?'],['Abdi nuju diajar basa Sunda','Saya sedang belajar bahasa Sunda'],['Dugi ka tepang deui','Sampai bertemu lagi'],['Hapunten, abdi telat','Maaf, saya terlambat'],['Sami-sami, mugia mangpaat','Sama-sama, semoga bermanfaat'],['Wilujeng wengi, sadayana','Selamat malam, semuanya']
];
const listeningSeed=listeningBank.map((w,i)=>({name:'Dangukeun Ungkara '+(i+1),area:regions[1],type:i%2===0?'listen':'typing',scene:'Dangukeun atawa tuliskeun ungkara kalayan taliti.',prompt:i%2===0?'Dangukeun ungkara, tuluy pilih harti anu merenah.':'Ketik deui ungkara basa Sunda anu hartina “'+w[1]+'”.',spoken:w[0],answers:[w[1],listeningBank[(i+3)%listeningBank.length][1],listeningBank[(i+6)%listeningBank.length][1]],correct:0,accepted:[w[0].toLocaleLowerCase('id')],explain:'Ungkara anu dipaké nyaéta “'+w[0]+'” anu hartina “'+w[1]+'”.',xp:18,word:w,sourceTag:'Latihan nyimak jeung kosakata Gumbara Loka; perlu dipariksa ku guru Basa Sunda.'}));
const listenTypeBank=[
['Punten, tiasa naros?','Permisi, boleh bertanya?'],['Abdi badé ka perpustakaan','Saya akan ke perpustakaan'],['Mangga lebet heula','Silakan masuk dahulu'],['Ieu buku kagungan saha?','Buku ini milik siapa?'],['Abdi teu acan ngartos','Saya belum mengerti'],['Tiasa diulang sakali deui?','Bisa diulangi sekali lagi?'],['Abdi satuju kana pamadegan éta','Saya setuju dengan pendapat itu'],['Ulah hilap kana pancén','Jangan lupa tugas'],['Urang kedah ngajaga kabersihan','Kita harus menjaga kebersihan'],['Hatur nuhun parantos ngadangukeun','Terima kasih sudah mendengarkan']
];
const listenTypeSeed=listenTypeBank.map((w,i)=>({name:'Ngaregepkeun jeung Nulis '+(i+1),area:regions[2],type:i%2===0?'typing':'listen',scene:'Asah kamampuh ngaregepkeun jeung nulis ungkara Sunda.',prompt:i%2===0?'Ketik deui ungkara basa Sunda anu hartina “'+w[1]+'”.':'Dangukeun kalimah tuluy pilih hartina.',spoken:w[0],answers:[w[1],listenTypeBank[(i+2)%listenTypeBank.length][1],listenTypeBank[(i+5)%listenTypeBank.length][1]],correct:0,accepted:[w[0].toLocaleLowerCase('id')],explain:'Kalimahna nyaéta “'+w[0]+'”. Hartina “'+w[1]+'”.',xp:20,word:w,sourceTag:'Latihan nyimak jeung nulis Gumbara Loka; perlu dipariksa ku guru Basa Sunda.'}));
const guguritanSeed=[
{name:'Ngaweruh Guguritan',area:regions[3],type:'choice',scene:'Loka ngajak warga mikawanoh karya sastra Sunda.',prompt:'Naon anu dimaksud guguritan?',answers:['Karangan puisi pondok anu disusun dina pupuh','Carita prosa panjang tanpa patokan','Paguneman sapopoé'],correct:0,explain:'Dumasar kana buku Simpay Basa Sunda kelas VIII, guguritan mangrupa karangan wangun ugeran (puisi) anu pondok.',xp:20,word:['Guguritan','Puisi pondok dina pupuh'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 5–6'},
{name:'Ciri Guguritan',area:regions[3],type:'choice',scene:'Titénan ciri-ciri guguritan dina buku Simpay.',prompt:'Mana anu kaasup ciri guguritan?',answers:['Karangan puisi pondok, umumna hiji wanda pupuh','Carita panjang anu salawasna loba palaku','Tulisan bébas tanpa patokan pupuh'],correct:0,explain:'Buku ngajelaskeun guguritan minangka puisi pondok, disusun dina sababaraha pada pupuh, umumna hiji wanda pupuh.',xp:20,word:['Ciri guguritan','Puisi pondok jeung kauger ku pupuh'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 5–6'},
{name:'Guru Lagu',area:regions[3],type:'choice',scene:'Aki Jaya ngajelaskeun sora panungtung dina padalisan.',prompt:'Naon hartina guru lagu?',answers:['Sora vokal panungtung dina unggal padalisan','Jumlah padalisan dina sapada','Jumlah kecap dina hiji judul'],correct:0,explain:'Guru lagu nyaéta sora panungtung dina unggal padalisan.',xp:20,word:['Guru lagu','Sora panungtung padalisan'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 7'},
{name:'Guru Wilangan',area:regions[3],type:'choice',scene:'Itung engang dina padalisan kalayan taliti.',prompt:'Naon anu disebut guru wilangan?',answers:['Jumlah engang dina sapadalisan','Sora panungtung dina padalisan','Watek atawa suasana pupuh'],correct:0,explain:'Guru wilangan nyaéta jumlah engang dina sapadalisan.',xp:20,word:['Guru wilangan','Jumlah engang'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 7'},
{name:'Guru Gatra',area:regions[3],type:'choice',scene:'Iténan jumlah padalisan dina hiji pada.',prompt:'Guru gatra nuduhkeun naon?',answers:['Jumlah padalisan dina sapada','Jumlah engang dina kecap','Judul guguritan'],correct:0,explain:'Guru gatra nyaéta jumlah padalisan dina sapada atawa sabait.',xp:20,word:['Guru gatra','Jumlah padalisan dina sapada'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 7'},
{name:'Watek Pupuh',area:regions[3],type:'choice',scene:'Unggal pupuh miboga watek anu béda.',prompt:'Naon waé anu jadi patokan pupuh salian ti guru lagu jeung guru wilangan?',answers:['Guru gatra jeung watek pupuh','Warna jeung ukuran tulisan','Jumlah tokoh dina carita'],correct:0,explain:'Pupuh kauger ku watek, guru lagu, guru wilangan, jeung guru gatra.',xp:20,word:['Watek pupuh','Rasa atawa suasana pupuh'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 6–8'},
{name:'Guguritan Lemah Cai',area:regions[3],type:'choice',scene:'Baca eusi guguritan “Lemah Cai” dina buku Simpay.',prompt:'Eusi utama guguritan “Lemah Cai” nyaritakeun naon?',answers:['Sumanget miara jeung ngabéla lemah cai','Cara melak paré di sawah','Carita pikaseurieun di pasar'],correct:0,explain:'Dina conto buku, guguritan “Lemah Cai” nyoko kana sumanget ngabéla jeung miara lemah cai Indonesia.',xp:25,word:['Lemah cai','Tanah air'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 3, 7'},
{name:'Tatar Sunda',area:regions[3],type:'choice',scene:'Titénan eusi guguritan “Tatar Sunda”.',prompt:'Naon anu diajak dilakukeun ka budaya Sunda?',answers:['Dipupusti, dipiara, jeung dijaga','Ditinggalkeun sangkan leungit','Diganti ku budaya séjén'],correct:0,explain:'Téks “Tatar Sunda” ngajak urang mupusti jeung miara warisan budaya Sunda.',xp:25,word:['Mupusti','Miara jeung ngajaga'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 3–4'},
{name:'Ngaregepkeun Guguritan',area:regions[4],type:'listen',scene:'Dangukeun pupuh kalayan taliti, tuluy pahami eusina.',prompt:'Sanggeus ngaregepkeun guguritan, pilih hal anu perlu dipikaharti.',spoken:'Tatar Sunda beunghar ku kabudayaan.',answers:['Eusi jeung amanatna','Ngan jumlah hurup dina judul','Ngaran penerbit wungkul'],correct:0,explain:'Capaian Pembelajaran Fase D ngawengku nganalisis jeung ngaevaluasi informasi atawa pesen tina téks anu didéngé atawa dipirsa.',xp:25,word:['Amanat','Pesen dina karya'],sourceTag:'CP Muatan Lokal Bahasa Sunda Fase D; Simpay Basa Sunda Kelas VIII'},
{name:'Diksi Guguritan',area:regions[4],type:'choice',scene:'Pilih kecap anu merenah pikeun ngébréhkeun maksud.',prompt:'Dina ngarang guguritan, naha diksi kudu diperhatikeun?',answers:['Sangkan pilihan kecap merenah jeung ngadukung eusi','Sangkan unggal padalisan sarua panjangna tanpa aturan','Sangkan teu perlu merhatikeun guru lagu'],correct:0,explain:'Pamilihan kecap (diksi) perlu diperhatikeun sangkan eusi jeung wangun guguritan merenah.',xp:25,word:['Diksi','Pamilihan kecap'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3'},
{name:'Ngitung Engang',area:regions[4],type:'typing',scene:'Praktékkeun cara mariksa guru wilangan.',prompt:'Ketik istilah pikeun jumlah engang dina sapadalisan.',accepted:['guru wilangan'],explain:'Istilahna nyaéta guru wilangan.',xp:25,word:['Guru wilangan','Jumlah engang'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 7'},
{name:'Nangtukeun Sora Tungtung',area:regions[4],type:'typing',scene:'Inget deui istilah patokan sora panungtung.',prompt:'Ketik istilah pikeun sora vokal panungtung dina unggal padalisan.',accepted:['guru lagu'],explain:'Istilahna nyaéta guru lagu.',xp:25,word:['Guru lagu','Sora panungtung'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3, hlm. 7'},
{name:'Nembangkeun Guguritan',area:regions[4],type:'record',scene:'Latihan maca atawa nembangkeun guguritan kalayan écés.',prompt:'Baca atawa tembangkeun hiji pada guguritan anu geus dipasihkeun ku guru.',recordText:'Tatar Sunda',explain:'CP Fase D ngawengku nyarita jeung midangkeun téks luyu jeung kaidah basa sarta norma budaya Sunda. Ieu latihan henteu meunteun lafal sacara otomatis.',xp:30,word:['Nembangkeun','Maca kalayan wirahma'],sourceTag:'CP Muatan Lokal Bahasa Sunda Fase D; Simpay Basa Sunda Kelas VIII'},
{name:'Ngararancang Guguritan',area:regions[4],type:'build',scene:'Rarancang guguritan pondok dumasar kana patokan pupuh.',prompt:'Susun léngkah anu merenah saméméh ngarang guguritan.',words:['Tangtukeun','eusi','jeung','pupuh'],correctOrder:['Tangtukeun','eusi','jeung','pupuh'],explain:'Mimitian ku nangtukeun eusi jeung pupuh, tuluy taliti patokan guru lagu, guru wilangan, guru gatra, jeung diksi.',xp:30,word:['Guguritan','Puisi pondok dina pupuh'],sourceTag:'Simpay Basa Sunda Kelas VIII, Pangajaran 3'},
{name:'Midangkeun Karya',area:regions[4],type:'record',scene:'Pungkaskeun petualangan ku karya jeung presentasi.',prompt:'Midangkeun guguritan anu geus dirarancang; perhatikeun wangun, eusi, jeung éksprési.',recordText:'Guguritan karya sorangan',explain:'Dina tujuan pangajaran buku, siswa dipiharep bisa midangkeun wangun jeung eusi guguritan. Penilaian guru diperlukeun pikeun meunteun eusi, patokan pupuh, jeung éksprési.',xp:35,word:['Midangkeun','Nampilkeun karya'],sourceTag:'Simpay Basa Sunda Kelas VIII, tujuan pangajaran, hlm. 1, 4'}
];
let levels=[];
function buildLevels(count=50){
 levels=[];
 for(let i=0;i<count;i++){
  const regionIndex=Math.floor(i/10), within=i%10; const base=i<15?vocabularySeed[i]:i<25?listeningSeed[i-15]:i<35?listenTypeSeed[i-25]:guguritanSeed[i-35];
  const l=JSON.parse(JSON.stringify(base));
  l.area=regions[regionIndex]||regions[4];
  l.regionIndex=regionIndex;l.within=within;l.id=i;
  if(i>=10){l.name=(within===9?'Tantangan Pamungkas':activityNames[l.type]+' '+(within+1));}
  l.name=i>=35?base.name:(i<10?base.name:(regions[regionIndex]+' · '+activityNames[l.type]+' '+(within+1)));
  const xpTable=[100,105,110,115,120,125,130,135,140,145, 155,160,165,170,175,180,185,190,195,205, 215,220,225,230,235,240,245,250,255,265, 275,280,285,290,295,300,305,310,315,325, 335,340,345,350,355,360,365,370,380,435];
  l.xp=xpTable[i]||120;
  l.time=defaultTimes[l.type]||45;
  if(Array.isArray(window.GL_VOCAB_MASTER)&&window.GL_VOCAB_MASTER[i]){const v=window.GL_VOCAB_MASTER[i];l.word=[v.word,v.meaning,v.category,v.example];}
  l.sourceTag=l.sourceTag||'Simpay Basa Sunda Kelas VIII & CP Fase D.';
  levels.push(l);
 }
 const saved=JSON.parse(localStorage.getItem('glLevelEdits')||'{}');
 Object.keys(saved).forEach(k=>{if(levels[Number(k)])Object.assign(levels[Number(k)],saved[k])});
}
let levelTotal=50;
// Versi ini selalu memakai tepat 50 level; pulihkan jumlah lama yang mungkin tersimpan dari prototype sebelumnya.
localStorage.setItem('glLevelTotal','50');
buildLevels(levelTotal);
let completed=JSON.parse(localStorage.getItem('glCompleted')||'[]').filter(n=>n>=0&&n<levelTotal);
function nextSequentialUnlock(done){let n=0;while(n<levelTotal&&done.includes(n))n++;return Math.min(levelTotal-1,n)}
let unlocked=nextSequentialUnlock(completed);
localStorage.setItem('glUnlocked',String(unlocked));
let totalXP=Number(localStorage.getItem('gumbaraXP')||0),words=JSON.parse(localStorage.getItem('glWords')||'[]'),rewards=JSON.parse(localStorage.getItem('glRewards')||'[]');
let activeChallengeData=null;
let current=0,seconds=45,stageDuration=45,timerId=null,advanceTimeout=null,answered=false,earned=0,sessionScore=0,challengeStage=0,stagePassed=false,levelAllCorrect=true,wrongStages=[],correctStages=new Set(),reviewQueue=[],reviewMode=false,reviewCursor=0,matchFound=[],orderChosen=[],firstMatch=null,recording=null,recorder=null,recordedBlob=null,audioCtx=null,musicTimer=null,musicStep=0,regionShown=0;
const bloomStages=[{name:"Mengingat",kko:"mengidentifikasi, menyebutkan, mengingat"},{name:"Memahami",kko:"menjelaskan, mengartikan, mencocokkan"},{name:"Menerapkan",kko:"menggunakan, menyusun, mempraktikkan"},{name:"Menganalisis",kko:"membedakan, mengelompokkan, menguraikan"},{name:"Mengevaluasi",kko:"menilai, memeriksa, membandingkan"},{name:"Mencipta",kko:"merancang, menyusun, menghasilkan"}];
function challengeCountForLevel(index){const custom=JSON.parse(localStorage.getItem('glChallengeCounts')||'{}');const n=Number(custom[index]);return Number.isInteger(n)&&n>=5&&n<=10?n:5}
// Urutan slot tantangan dibuat acak satu kali per pemain dan per level, lalu disimpan.
// Slot 0 = tantangan utama; slot 1 = kartu kosakata; slot 2 = ingat kosakata; slot 3+ = variasi aktivitas.
function challengeSlotFor(levelIndex, stageIndex){
 const count=challengeCountForLevel(levelIndex);
 let plans={};try{plans=JSON.parse(localStorage.getItem('glChallengePlans')||'{}')}catch(e){plans={}}
 const username=localStorage.getItem('glLocalSession')||'guest';
 const key=username+':'+levelIndex+':v3';
 let plan=plans[key];
 if(!Array.isArray(plan)||plan.length!==count||new Set(plan).size!==count||plan.some(n=>!Number.isInteger(n)||n<0||n>9)){
  const extras=Array.from({length:9},(_,i)=>i+1);for(let i=extras.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[extras[i],extras[j]]=[extras[j],extras[i]]}plan=[0,...extras.slice(0,count-1)];
  // Unggal akun meunang campuran aktivitas anu béda; tantangan utama tetep aya, sedengkeun latihan tambahan dipilih acak per akun jeung level.
  for(let i=plan.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[plan[i],plan[j]]=[plan[j],plan[i]]}
  plans[key]=plan;try{localStorage.setItem('glChallengePlans',JSON.stringify(plans))}catch(e){}
 }
 return plan[Math.max(0,Math.min(count-1,stageIndex))]??stageIndex;
}
function bloomForStage(stage){return bloomStages[Math.min(5,Math.floor(stage/Math.max(1,challengeCountForLevel(current)-1)*5))]}
const $=id=>document.getElementById(id);
function save(){localStorage.setItem('glLevelTotal',String(levelTotal));localStorage.setItem('glUnlocked',String(unlocked));localStorage.setItem('glCompleted',JSON.stringify(completed));localStorage.setItem('gumbaraXP',String(totalXP));localStorage.setItem('glWords',JSON.stringify(words));localStorage.setItem('glRewards',JSON.stringify(rewards));if(typeof saveAccountSnapshot==='function'&&localStorage.getItem('glLocalSession'))saveAccountSnapshot()}
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function getStreak(){const last=localStorage.getItem('glLastPlayDate');let streak=Number(localStorage.getItem('glStreak')||0);if(!last)return 0;const diff=Math.round((new Date(todayKey())-new Date(last))/86400000);return diff<=1?streak:0}
function recordPlayDay(){const today=todayKey(),last=localStorage.getItem('glLastPlayDate');let streak=Number(localStorage.getItem('glStreak')||0);if(last===today)return;if(last){const diff=Math.round((new Date(today)-new Date(last))/86400000);streak=diff===1?streak+1:1}else streak=1;localStorage.setItem('glLastPlayDate',today);localStorage.setItem('glStreak',String(streak))}
function getLives(){let lives=Number(localStorage.getItem('glLives')||5),last=Number(localStorage.getItem('glLivesAt')||Date.now());const now=Date.now(),refillMs=20*60*1000;if(lives<5){const gained=Math.floor((now-last)/refillMs);if(gained>0){lives=Math.min(5,lives+gained);last= lives===5?now:last+gained*refillMs;localStorage.setItem('glLives',String(lives));localStorage.setItem('glLivesAt',String(last));}}else{last=now;localStorage.setItem('glLivesAt',String(last));}return lives}
function loseLife(){let lives=getLives();if(lives>0){lives--;localStorage.setItem('glLives',String(lives));localStorage.setItem('glLivesAt',String(Date.now()));}updateLivesUI();return lives}
function updateLivesUI(){const n=getLives();if($('livesCount'))$('livesCount').textContent=n;return n}
function badgeCountFromCorrect(n){return [10,25,50,100,200].filter(t=>n>=t).length}
function unlockedBadgesForAccount(a){if(a&&a.summary&&Number.isFinite(Number(a.summary.unlockedBadges)))return Number(a.summary.unlockedBadges);const d=a?.data||{};return badgeCountFromCorrect(Number(d.glCorrectTotal||0))}
function streakForData(d){const last=d?.glLastPlayDate,st=Number(d?.glStreak||0);if(!last)return 0;const diff=Math.round((new Date(todayKey())-new Date(last))/86400000);return diff<=1?st:0}
function leagueScore(a){const d=a.data||{},xp=Number(d.gumbaraXP||0),correct=Number(d.glCorrectTotal||0),streak=streakForData(d),badges=unlockedBadgesForAccount(a);return xp+correct*5+streak*10+badges*25}
function currentLeagueScore(){return Number(localStorage.getItem('gumbaraXP')||0)+getCorrectTotal()*5+getStreak()*10+getUnlockedBadgeCount()*25}
function regionForLevel(i){return Math.min(4,Math.floor(i/10))}
const routeLayouts=[
[[18,45],[29,39],[40,48],[52,36],[64,44],[73,55],[62,68],[48,76],[34,70],[22,59]],
[[16,32],[29,48],[42,36],[55,50],[68,35],[80,48],[70,66],[55,78],[38,66],[22,78]],
[[20,52],[30,35],[43,27],[55,42],[69,32],[81,48],[68,59],[58,76],[39,68],[24,80]],
[[14,62],[26,48],[39,58],[49,37],[62,27],[75,39],[83,56],[70,72],[50,68],[31,80]],
[[18,38],[31,28],[45,40],[57,30],[70,42],[81,58],[68,70],[53,60],[39,76],[23,65]],
[[14,46],[25,34],[39,42],[52,30],[65,42],[79,34],[83,55],[67,68],[48,78],[29,68]],
[[19,29],[33,42],[47,31],[61,43],[76,34],[80,55],[65,67],[50,57],[35,73],[20,62]],
[[16,54],[28,39],[42,48],[54,34],[67,43],[80,55],[69,72],[53,65],[38,79],[22,72]],
[[18,35],[31,47],[44,34],[57,45],[70,31],[82,46],[72,64],[57,77],[40,64],[24,76]],
[[17,48],[29,35],[42,45],[55,32],[68,43],[80,35],[76,57],[61,70],[44,76],[27,64]]
];
function positions(){return routeLayouts[regionShown]||routeLayouts[0]}
function renderTabs(){const unlockedRegion=regionForLevel(unlocked),devMode=typeof activeDeveloper==='function'&&activeDeveloper();$('regionTabs').innerHTML=regions.map((r,i)=>`<button class="region-tab ${i===regionShown?'active':''}" data-region="${i}">${i+1}. ${r}</button>`).join('');document.querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>{regionShown=Number(b.dataset.region);renderHome();if(localStorage.getItem('glMusic')!=='off')ensureMusic(true,regionShown)})}
function renderHome(){
 const devMode=!!(typeof activeDeveloper==='function'&&activeDeveloper())&&window.__glDeveloperMapPreview===true&&!activeAccount();
 document.body.classList.toggle('developer-mode',devMode);document.body.classList.toggle('player-mode',!devMode);
 if(!devMode) unlocked=nextSequentialUnlock(completed);
 const devMapBtn=$('mapDeveloperBackBtn');if(devMapBtn)devMapBtn.classList.toggle('hidden',!(devMode&&typeof activeDeveloper==='function'&&activeDeveloper()));
 $('totalXP').textContent=totalXP;$('rewardCount').textContent=getUnlockedBadgeCount();updateLivesUI();$('mapXP').textContent=totalXP;$('streak').textContent=getStreak();$('mapStreak').textContent=getStreak();
 $('mapProgressText').textContent=completed.length+' / '+levels.length;$('mapProgressFill').style.width=(completed.length/levels.length*100)+'%';
 const _l=currentLang();$('levelCount').textContent=completed.length+'/'+levels.length+' level';$('progressText').textContent=completed.length===levels.length?(_l==='su'?'Sadaya level geus réngsé! Hébatan!':'Semua level selesai! Hebat!'):(completed.length===0?(_l==='su'?'Lalampahan ngadagoan anjeun!':'Petualangan menanti!'):(_l==='su'?completed.length+' level geus réngsé. Teruskeun lalampahan!':completed.length+' level selesai. Lanjutkan petualangan!'));$('progressNumbers').textContent=_l==='su'?(completed.length+' tina '+levels.length+' level réngsé'):(completed.length+' dari '+levels.length+' level selesai');$('progressFill').style.width=(completed.length/levels.length*100)+'%';
 renderTabs();const mapImg=document.querySelector('.map-bg');if(mapImg)mapImg.src=mapFileForRegion(regionShown);const titleBanner=$('regionTitleBanner');if(titleBanner)titleBanner.innerHTML=`<strong>${regions[regionShown]}</strong><span>${regionSlogans[regionShown]||'Jelajahi, diajar, tur tumuwuh.'}</span>`;const pos=positions();$('routeBase').setAttribute('points',pos.map(p=>p.join(',')).join(' '));
 const localStart=regionShown*10,localEnd=Math.min(levels.length,localStart+10),nodes=[];
 for(let i=localStart;i<localEnd;i++){const j=i-localStart,[x,y]=pos[j];const done=completed.includes(i),devMode=typeof activeDeveloper==='function'&&activeDeveloper()&&window.__glDeveloperMapPreview===true&&!activeAccount(),locked=!devMode&&i>unlocked,labels=JSON.parse(localStorage.getItem('glMapLabels')||'[]'),label=labels[i]||levels[i].name;nodes.push(`<button class="node ${done?'done':locked?'locked':i===unlocked?'current':''}" data-level="${i}" data-level-index="${i}" title="${escapeLeague(label)}" style="left:${x}%;top:${y}%" aria-label="Level ${i+1}: ${escapeLeague(label)}" ${locked?'disabled':''}>${done?'✓':locked?'🔒':i+1}</button>`)}
 $('nodes').innerHTML=nodes.join('');document.querySelectorAll('[data-level]').forEach(n=>n.onclick=()=>{if(n.disabled||n.classList.contains('locked'))return;startLevel(Number(n.dataset.level))});
 const currentPosition=pos[Math.max(0,Math.min(9,(completed.length%10===0&&completed.length>0)?9:(completed.length%10)))];
 const mascot=$('mapMascot');mascot.style.left=currentPosition[0]+'%';mascot.style.top=currentPosition[1]+'%';
 const doneInRegion=completed.filter(i=>regionForLevel(i)===regionShown).length;
 $('mapTip').textContent='';
 $('continueBtn').textContent=completed.length===levels.length?(currentLang()==='su'?'Jajah Deui':'Jelajahi Lagi'):(currentLang()==='su'?'Teruskeun Lalampahan':'Lanjutkan Petualangan');
}
function hideAll(){['authView','homeView','lesson','result','dictionary','settings','developer','badgesView','leaderboardView'].forEach(id=>$(id).classList.add('hidden'));const w=document.querySelector('.welcome');if(w)w.classList.add('hidden')}
function showHome(){updateMascotMood();const hero=document.querySelector('.hero-mascot');if(hero){hero.classList.remove('welcome-pop');void hero.offsetWidth;hero.classList.add('welcome-pop')}clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}clearTimeout(advanceTimeout);advanceTimeout=null;hideAll();const w=document.querySelector('.welcome');if(w)w.classList.remove('hidden');$('homeView').classList.remove('hidden');renderHome()}
function startLevel(i){clearTimeout(advanceTimeout);advanceTimeout=null;const devMode=typeof activeDeveloper==='function'&&activeDeveloper()&&window.__glDeveloperMapPreview===true&&!activeAccount();if(!Number.isInteger(i)||i<0||i>=levels.length)return;if(!devMode&&i>nextSequentialUnlock(completed)){alert('Level ieu masih dikonci. Réngsékeun heula level saméméhna, nya!');return}if(!devMode&&getLives()<=0){alert('Nyawa habis. Kamu bisa kembali nanti; satu nyawa pulih setiap 20 menit.');return}if(!devMode&&i>unlocked){alert('Selesaikan level sebelumnya terlebih dahulu, ya!');return}clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}stopRecording();current=i;challengeStage=0;answered=false;stagePassed=false;levelAllCorrect=true;earned=0;sessionScore=0;wrongStages=[];correctStages=new Set();reviewQueue=[];reviewMode=false;reviewCursor=0;matchFound=[];orderChosen=[];firstMatch=null;recordedBlob=null;renderStage();hideAll();$('lesson').classList.remove('hidden');ensureMusic();showMeaningfulBriefing()}
function currentLang(){return localStorage.getItem('glLanguage')==='su'?'su':'id'}
function getMeaningfulGuide(levelIndex){
 const lvNo=levelIndex+1,lang=currentLang(),list=window.GL_MEANINGFUL_GUIDES||[];
 const found=list.find(g=>lvNo>=g.minLevel&&lvNo<=g.maxLevel)||list[0];
 return found?(found[lang]||found.id):null;
}
let usedHintThisStage=false;
function showMeaningfulBriefing(){
 clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}answered=false;
 const l=levels[current],guide=getMeaningfulGuide(current),lang=currentLang();
 if(!guide){renderChallenge();startStageTimer();return}
 const mapBg=mapFileForRegion(regionForLevel(current));
 const lootWord=l.word?[l.word[0],l.word[1]]:null;
 $('lessonLocation').textContent=l.area+' · Level '+(current+1)+' · '+(lang==='su'?'Carita Loka':'Kisah Loka');
 $('timer').textContent='--:--';$('timer').classList.remove('urgent');
 $('lessonProgress').style.width='0%';$('feedback').textContent='';
 $('actionBtn').disabled=true;
 let step=0;
 const startNow=()=>{playClickSound();renderStage();renderChallenge();startStageTimer()};
 const renderStep=()=>{
  const dots=[0,1,2].map(i=>`<span class="vn-step-dot ${i<=step?'active':''}"></span>`).join('');
  let body='';
  if(step===0){
   body=`<span class="vn-speaker">💬 Loka · ${lang==='su'?'Babak 1/3':'Adegan 1/3'}</span>
   <p class="vn-text">“${safeReportText(guide.anchor)}”</p>
   <div class="vn-choices">
    <button type="button" class="vn-choice-btn" id="vnOpt1">${lang==='su'?'🙋 Kungsi pisan!':'🙋 Pernah banget!'}</button>
    <button type="button" class="vn-choice-btn" id="vnOpt2">${lang==='su'?'🤔 Can apal, caritakeun!':'🤔 Belum tahu, ceritakan!'}</button>
   </div>`;
  }else if(step===1){
   const pts=(guide.points||[]).map(x=>`<li>${safeReportText(x)}</li>`).join('');
   body=`<span class="vn-speaker">🔑 Loka · ${lang==='su'?'Babak 2/3 · Rahasia Misi':'Adegan 2/3 · Kunci Misi'}</span>
   <div class="vn-flip-box">
    ${lootWord?`<div class="vn-flip-word"><strong>📖 ${safeReportText(lootWord[0])} = ${safeReportText(lootWord[1])}</strong><button type="button" class="tiny" id="vnSpeakWord">🔊 ${lang==='su'?'Dangukeun':'Dengarkan'}</button></div>`:''}
    <ul class="vn-flip-points">${pts}</ul>
   </div>
   <div class="vn-choices"><button type="button" class="primary" id="vnNextBtn" style="width:100%">${lang==='su'?'Lanjut ka Panggilan Misi ▶':'Lanjut ke Panggilan Misi ▶'}</button></div>`;
  }else{
   body=`<span class="vn-speaker">⚔️ Loka · ${lang==='su'?'Babak 3/3 · Siap Tarung!':'Adegan 3/3 · Siap Beraksi!'}</span>
   <p class="vn-text">🎯 ${safeReportText(guide.goal)}</p>
   <div class="vn-choices"><button type="button" class="primary comic-start-btn" id="startMissionBtn">${lang==='su'?'⚔️ Mimitian Misi Level '+(current+1)+'!':'⚔️ Mulai Misi Level '+(current+1)+'!'}</button></div>`;
  }
  $('lessonContent').innerHTML=`<section class="vn-stage">
   <div class="vn-backdrop" style="background-image:url('${mapBg}')">
    <div class="vn-top-bar">
     <span class="vn-chapter-pill">🗺️ ${safeReportText(l.area)} · Level ${current+1}</span>
     <button type="button" class="vn-skip-btn" id="vnSkipBtn">${lang==='su'?'Langsung Soal ▶':'Lewati ▶'}</button>
    </div>
    <div class="vn-hero">
     <img class="vn-mascot" src="./assets/mascot/maskot-loka.png" alt="Loka">
     <div class="vn-title-area"><h2>${safeReportText(guide.title)}</h2><p>${lang==='su'?'Obrolan singget jeung Loka saméméh tarung':'Obrolan singkat bersama Loka sebelum misi'}</p></div>
    </div>
   </div>
   <div class="vn-dialogue"><div class="vn-step-dots">${dots}</div>${body}</div>
  </section>`;
  if($('vnSkipBtn'))$('vnSkipBtn').onclick=startNow;
  if($('vnOpt1'))$('vnOpt1').onclick=()=>{playClickSound();step=1;renderStep()};
  if($('vnOpt2'))$('vnOpt2').onclick=()=>{playClickSound();step=1;renderStep()};
  if($('vnSpeakWord'))$('vnSpeakWord').onclick=()=>{playClickSound();if(lootWord)speak(lootWord[0])};
  if($('vnNextBtn'))$('vnNextBtn').onclick=()=>{playClickSound();step=2;renderStep()};
  if($('startMissionBtn'))$('startMissionBtn').onclick=startNow;
 };
 renderStep();
}
function startStageTimer(){usedHintThisStage=false;clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}if(activeChallengeData&&(activeChallengeData.configError||activeChallengeData.unsupportedActivity)){answered=true;stagePassed=false;$('timer').textContent='--:--';$('timer').classList.remove('urgent');$('actionBtn').disabled=false;$('actionBtn').textContent=challengeStage<challengeCountForLevel(current)-1?'Tantangan berikutnya':'Lihat hasil';return}answered=false;const l=activeChallengeData||challengeLevelData(current,challengeStage),slot=challengeSlotFor(current,challengeStage);const stageType=challengeStage<5?l.type:extraChallengeType(slot);const configured=Number(defaultTimes[stageType]);const duration=challengeStage===0?Math.max(10,Number(l.time||configured||45)):Math.max(10,configured||({choice:35,match:55,order:60,record:75,listen:45,typing:75,build:65,dialogue:40,sort:55}[stageType])||45);stageDuration=duration;seconds=duration;$('timer').textContent=formatTime(seconds);$('timer').classList.remove('urgent');$('lessonProgress').style.width=(challengeStage/challengeCountForLevel(current)*100)+'%';$('feedback').textContent='';const hintUsed=localStorage.getItem('glHintDate')===todayKey()&&Number(localStorage.getItem('glHintUsed')||0)>=1;if($('hintBtn')){$('hintBtn').disabled=hintUsed;$('hintBtn').textContent=hintUsed?'💡 Pitulung geus dipaké':'💡 Pitulung (1 poé)'}$('actionBtn').disabled=true;$('actionBtn').textContent='Tantangan berikutnya';$('timer').setAttribute('aria-label','Sisa waktu tantangan');timerId=setInterval(tick,1000)}
function renderStage(){const l=levels[current];$('lessonLocation').textContent=l.area+' · Tantangan '+(challengeStage+1)+' dari '+challengeCountForLevel(current);$('lessonProgress').style.width=(challengeStage/challengeCountForLevel(current)*100)+'%';$('bloomMeta')?.remove();}
function formatTime(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function tick(){if(answered||!$('lesson')||$('lesson').classList.contains('hidden'))return;seconds=Math.max(0,seconds-1);const t=$('timer');if(!t)return;t.textContent=formatTime(seconds);$('lessonProgress').style.width=(challengeStage+(1-seconds/Math.max(1,stageDuration)))/challengeCountForLevel(current)*100+'%';if(seconds<=10)t.classList.add('urgent');if(seconds===0){clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}stopRecording();markDone(false);$('feedback').textContent='⏰ Waktosna parantos béak. Tantangan ditandai belum benar; lanjutkeun heula, ya.'}}

function useDailyHint(){const today=todayKey();let used=localStorage.getItem('glHintDate')===today?Number(localStorage.getItem('glHintUsed')||0):0;if(used>=1){$('feedback').textContent='Pitulung poé ieu geus dipaké. Cobian deui énjing.';return}used++;usedHintThisStage=true;localStorage.setItem('glHintDate',today);localStorage.setItem('glHintUsed',String(used));const l=activeChallengeData||levels[current];let hint='Titénan deui kecap konci dina parentah.';if(l.type==='typing'){const target=(l.accepted||[])[0]||((l.word||[])[0]||'');hint=target?'Hurup mimiti jawabanana nyaéta “'+target.trim().charAt(0)+'”.':'Coba émut kana istilah anu geus diajar.'}else if(l.type==='choice'||l.type==='dialogue'||l.type==='listen'){hint='Baca deui unggal pilihan. Pilih jawaban anu pangmerenahna jeung luyu jeung eusi.'}else if(l.type==='match'){hint='Patalikeun unggal kecap jeung hartina, lain ngan ukur kecap anu sarupa.'}else if(l.type==='order'||l.type==='build'){hint='Mimitian ku kecap anu jadi jejer atawa kecap pangheulana dina kalimah.'}else if(l.name&&/guguritan|pupuh|guru/i.test(l.name+' '+l.prompt)){hint='Émut kana opat patokan: watek pupuh, guru lagu, guru wilangan, jeung guru gatra.'}const msg=$('feedback');msg.classList.remove('good','bad');msg.textContent='💡 Pitulung: '+hint;if(activeAccount())saveAccountSnapshot();const b=$('hintBtn');if(b){b.disabled=true;b.textContent='💡 Pitulung geus dipaké'}}
$('hintBtn').onclick=useDailyHint;
function bankRowsForLevel(levelIndex){return (window.GL_CHALLENGE_BANK||[]).filter(r=>Number(r.Level)===levelIndex+1).sort((a,b)=>Number(a['Tantangan ke-'])-Number(b['Tantangan ke-']))}
function parseBankOptions(content){
 const text=String(content||'').replace(/\r\n?/g,'\n').trim();
 if(!text)return [];
 const found=[...text.matchAll(/(?:^|\n|\|\s*)(?:Pilihan:\s*)?([A-D])[.)]\s*([^\n|]+)/g)].map(m=>({letter:m[1].toUpperCase(),text:m[2].trim()})).filter(x=>x.text);
 if(found.length>=2)return found;
 const pilMatch=text.match(/Pilihan:\s*([^\n]+)/i);
 if(pilMatch){
  const parts=pilMatch[1].split(/[\/|;]/).map(v=>v.replace(/^[A-D][.)]\s*/i,'').trim()).filter(Boolean);
  if(parts.length>=2)return parts.map((v,i)=>({letter:String.fromCharCode(65+i),text:v}));
 }
 if(/[|\n]/.test(text)){
  const parts=text.split(/[|\n]/).map(v=>v.replace(/^[A-D][.)]\s*/i,'').trim()).filter(v=>v&&!/^(?:pilihan|kolom kiri|kolom kanan|rubrik|naskah)/i.test(v));
  if(parts.length>=2)return parts.map((v,i)=>({letter:String.fromCharCode(65+i),text:v}));
 }
 return [];
}
function bankCorrectIndex(row,options){
 if(!Array.isArray(options)||options.length<2)return -1;
 const raw=String(row['Jawaban benar']||row['Kunci/rubrik']||'').trim();
 if(!raw||/^(?:kunci ditentukan|rubrik|jawaban terbuka|bukti teks|kunci mengikuti|urutan sumber|kunci cabang)/i.test(raw))return -1;
 const cleanRaw=raw.replace(/^Kunci:\s*/i,'').trim();
 const letterMatch=cleanRaw.match(/^([A-D])(?:\s*[.)]|$)/i);
 if(letterMatch){
  const idx=options.findIndex(o=>String(o.letter||'').toUpperCase()===letterMatch[1].toUpperCase());
  if(idx>=0)return idx;
 }
 const norm=s=>String(s||'').replace(/\s+/g,' ').trim().toLocaleLowerCase('id');
 const stripDot=s=>norm(s).replace(/\.$/,'');
 const rawText=cleanRaw.replace(/^[A-D]\s*[.)]\s*/i,'').trim();
 if(!rawText)return -1;
 const direct=options.findIndex(o=>norm(o.text)===norm(rawText)||stripDot(o.text)===stripDot(rawText));
 if(direct>=0)return direct;
 const answer=rawText.replace(/\s*\([^)]*\)\.?\s*$/g,'').trim();
 if(!answer)return -1;
 const normAns=norm(answer),stripAns=stripDot(answer);
 const exact=options.findIndex(o=>norm(o.text)===normAns||stripDot(o.text)===stripAns);
 return exact>=0?exact:-1;
}
function bankPairsFromRow(row){const raw=String(row['Jawaban benar']||row['Kunci/rubrik']||'');const out=[];for(const line of raw.split(/\n/)){const m=line.match(/([^\n→↔]+)\s*(?:→|↔)\s*([^\n]+)/);if(m)out.push([m[1].replace(/^Pasangan benar:\s*/i,'').trim(),m[2].trim()])}return out}function bankPairFromRow(row){return bankPairsFromRow(row)[0]||null}
function parseOrderWordsFromRow(row){
 const raw=String(row['Konten/opsi']||row['Konten/opsi/kartu']||'').replace(/^Kartu acak:\s*/i,'').trim();
 if(!raw)return [];
 const sep=raw.includes('|')?/\|/:raw.includes(';')?/;/:null;
 if(!sep)return [];
 return raw.split(sep).map(x=>x.trim()).filter(Boolean);
}
function parseOrderTargetFromRow(row,words){
 if(!Array.isArray(words)||words.length<2)return [];
 const raw=String(row['Jawaban benar']||row['Kunci/rubrik']||'').trim();
 if(!raw)return [];
 const cleaned=raw.replace(/^(?:Contoh sasaran|Kunci|Urutan benar):\s*/i,'').replace(/\s*Validasi[^.]*\.?\s*$/i,'').replace(/\s*\([^)]*\)\.?\s*$/g,'').replace(/[.!?]+\s*$/,'').trim();
 if(!cleaned)return [];
 const pool=words.map((w,idx)=>({w,norm:w.toLocaleLowerCase('id'),idx,used:false}));
 const order=[];
 let rem=cleaned.toLocaleLowerCase('id');
 while(rem.length){
  rem=rem.replace(/^[\s,.;:!?]+/,'');
  if(!rem)break;
  const candidates=pool.filter(p=>!p.used&&rem.startsWith(p.norm)&&(rem.length===p.norm.length||/[\s,.;:!?]/.test(rem[p.norm.length]))).sort((a,b)=>b.norm.length-a.norm.length);
  if(!candidates.length)return [];
  const pick=candidates[0];
  pick.used=true;
  order.push(pick.w);
  rem=rem.slice(pick.norm.length);
 }
 return order.length===words.length?order:[];
}
function applyBankChallenge(levelIndex,stageIndex,level){
 const rows=bankRowsForLevel(levelIndex);const row=rows[stageIndex];if(!row)return level;
 level.name=String(row['Nama tantangan']||level.name);if(row['Situasi/stimulus'])level.scene=String(row['Situasi/stimulus']);level.prompt=String(row['Instruksi/Soal']||level.prompt);level.explain=String(row['Umpan balik/pembahasan']||level.explain||'');level.xp=level.xp||Number(row['XP usulan'])||120;level.sourceTag=String(row['Catatan validasi']||'Bank Tantangan Gumbara Loka');level.bankFocus=String(row['Fokus/Materi']||'');
 delete level.configError;delete level.configErrorReason;delete level.unsupportedActivity;delete level.unsupportedKind;delete level.stimulus;
 const kind=String(row['Bentuk tantangan']||row['Jenis aktivitas']||'').trim();
 const uiKind=String(row['Bentuk UI']||'').trim();
 const clearFields=()=>{delete level.answers;delete level.correct;delete level.pairs;delete level.words;delete level.correctOrder;delete level.accepted;delete level.sortItems;};
 if(/Menjodohkan|matching/i.test(kind)){
   clearFields();level.type='match';const own=bankPairFromRow(row);const pairs=bankPairsFromRow(row);
   if(pairs.length<2){
    for(const other of (window.GL_CHALLENGE_BANK||[])){if(pairs.length>=3)break;if(Number(other.Level)===levelIndex+1||Number(other['Tantangan ke-'])!==2)continue;const pair=bankPairFromRow(other);if(pair&&!pairs.some(p=>p[0]===pair[0]||p[1]===pair[1]))pairs.push(pair)}
   }
   level.pairs=pairs.length?pairs:(own?[own]:[]);
   if(level.pairs.length<2){level.configError=true;level.configErrorReason='Pasangan menjodohkan belum tersedia atau belum valid di bank tantangan.';}
 }else if(/Fill in the blank|Isian singkat|Isian istilah|Isi bagian kosong/i.test(kind)||/Isi bagian kosong/i.test(uiKind)){
   clearFields();level.type='typing';
   const konten=String(row['Konten/opsi']||'').trim();
   if(konten)level.stimulus=konten;
   const rawAns=String(row['Jawaban benar']||'').replace(/^Kunci:\s*/i,'').replace(/^[A-D]\s*[.)]\s*/i,'').replace(/\s*\([^)]*\)\.?\s*$/g,'').trim();
   const accepted=(rawAns&&!/^(?:rubrik|kunci ditentukan|jawaban terbuka)/i.test(rawAns))?rawAns.split(/[\/;\n]/).map(x=>x.trim()).filter(Boolean):[];
   level.accepted=accepted;
   if(!accepted.length){level.configError=true;level.configErrorReason='Kunci jawaban isian belum tersedia atau belum valid di bank tantangan.';}
 }else if(/Susun kalimah/i.test(kind)){
   clearFields();level.type='order';
   const words=parseOrderWordsFromRow(row);
   const correctOrder=parseOrderTargetFromRow(row,words);
   level.words=words;level.correctOrder=correctOrder;
   if(words.length<2||correctOrder.length!==words.length){level.configError=true;level.configErrorReason='Kartu kata atau urutan jawaban Susun kalimah belum valid di bank tantangan.';}
 }else if(/Rekaman|Presentasi lisan|Record/i.test(kind)||/Record/i.test(uiKind)){
   clearFields();level.type='record';level.recordPrompt=level.prompt;level.recordText=String(row['Situasi/stimulus']||row['Instruksi/Soal']||level.prompt||'');
 }else if(/Pilihan|Simak audio|Nyimak|menyimak/i.test(kind)){
   clearFields();
   const options=parseBankOptions(row['Konten/opsi']);
   level.answers=options.map(o=>o.text);
   level.correct=bankCorrectIndex(row,options);
   level.type=/Simak audio|Nyimak|menyimak|audio/i.test(kind)?'listen':'choice';
   const quoted=(String(row['Instruksi/Soal']||'').match(/[“"]([^”"]+)[”"]/g)||[]).map(x=>x.slice(1,-1));
   level.spoken=quoted[0]||String(row['Fokus/Materi']||'');
   if(options.length<2||level.correct<0){
    level.correct=-1;level.configError=true;
    level.configErrorReason=options.length<2?'Opsi pilihan jawaban belum tersedia atau belum valid di bank tantangan.':'Kunci jawaban tidak ditemukan atau tidak cocok dengan opsi pada bank tantangan.';
   }
 }else{
   clearFields();
   level.type='unsupported';
   level.unsupportedActivity=true;
   level.unsupportedKind=kind||uiKind||'Tidak dikenal';
 }
 return level;
}
function bankIndexForStage(levelIndex,stageIndex){return stageIndex;}
function challengeKeyFor(levelIndex,stageIndex){return levelIndex+'-'+bankIndexForStage(levelIndex,stageIndex)}
function challengeLevelData(levelIndex,stageIndex){const l=JSON.parse(JSON.stringify(levels[levelIndex]));return applyBankChallenge(levelIndex,bankIndexForStage(levelIndex,stageIndex),l)}
function challengeBankEditorData(levelIndex,bankIndex){const l=JSON.parse(JSON.stringify(levels[levelIndex]));return applyBankChallenge(levelIndex,bankIndex,l)}
function materialNoteForLevel(levelIndex){
 const n=levelIndex+1;
 const notes={
 36:'Guguritan nyaéta karangan wangun ugeran atawa puisi anu rélatif pondok, disusun dina hiji atawa sababaraha pada pupuh, sarta umumna ngagunakeun hiji wanda pupuh.',
 37:'Titénan wangun puisi, susunan pada, jeung patokan pupuhna. Guguritan henteu sarua jeung prosa bébas.',
 38:'Guru wilangan nyaéta jumlah engang dina unggal padalisan. Itung engang unggal padalisan kalayan taliti.',
 39:'Guru lagu nyaéta sora vokal panungtung dina unggal padalisan. Perhatikeun sora vokal panungtungna, lain jumlah engang.',
 40:'Guru gatra nyaéta jumlah padalisan dina sapada. Bédakeun guru gatra jeung guru wilangan sarta guru lagu.',
 41:'Watek pupuh patali jeung karakter atawa rasa anu diwangun ku pupuh. Cocogkeun eusi guguritan jeung watek pupuhna.',
 42:'Nalika napsirkeun eusi guguritan, paké kecap jeung kalimah dina téks minangka bukti, lain ukur dumasar kana pamadegan pribadi.',
 43:'Jejer atawa téma nyaéta gagasan utama anu dibahas dina guguritan. Tangtukeun tina kecap, gambaran, jeung eusi anu mindeng muncul.',
 44:'Amanat nyaéta pesen atawa piwuruk anu bisa dicokot tina eusi guguritan. Bédakeun amanat jeung jejer téks.',
 45:'Diksi nyaéta pilihan kecap. Dina ngarang guguritan, pilih kecap anu merenah jeung eusi, rasa, sarta patokan pupuh.',
 46:'Kecap sipat ngajelaskeun sipat atawa kaayaan jalma, barang, tempat, atawa hal anu dicaritakeun.',
 47:'Katerangan sipat ngajentrekeun sipat atawa kaayaan dina ungkara. Titénan fungsi kecap dina kalimahna.',
 48:'Nalika maca jeung napsirkeun guguritan, paké bukti tina téks pikeun ngajelaskeun téma, eusi, jeung amanat.',
 49:'Dina nembangkeun guguritan, perhatikeun lafal, wirahma, éksprési, jeung pamahaman kana eusi. Penilaian lafal jeung éksprési merlukeun panilaian guru.',
 50:'Saméméh midangkeun karya, tangtukeun téma jeung eusi, pilih pupuh anu merenah, tuluy pariksa guru lagu, guru wilangan, guru gatra, jeung diksi.'
 };
 return notes[n]||'';
}
function renderChallenge(){
 const baseLevel=levels[current],l=challengeLevelData(current,challengeStage),slot=challengeSlotFor(current,challengeStage);const customChallenges=JSON.parse(localStorage.getItem('glChallengeEdits')||'{}');const activeKey=challengeKeyFor(current,challengeStage);const custom=customChallenges[activeKey]||{};if(custom.prompt)l.prompt=custom.prompt;if(Array.isArray(custom.answers)&&custom.answers.length){l.answers=custom.answers;delete l.configError;delete l.unsupportedActivity;}if(Number.isInteger(custom.correct))l.correct=custom.correct;if(Array.isArray(custom.accepted)&&custom.accepted.length){l.accepted=custom.accepted;delete l.configError;delete l.unsupportedActivity;}if(Array.isArray(custom.pairs)&&custom.pairs.length){l.pairs=custom.pairs;delete l.configError;delete l.unsupportedActivity;}if(Array.isArray(custom.words)&&custom.words.length){l.words=custom.words;delete l.configError;delete l.unsupportedActivity;}if(Array.isArray(custom.correctOrder)&&custom.correctOrder.length){l.correctOrder=custom.correctOrder;delete l.configError;delete l.unsupportedActivity;}if(custom.explain)l.explain=custom.explain;activeChallengeData=l;if(custom.crossword?.clues?.length){delete l.configError;delete l.unsupportedActivity;renderCrosswordChallenge(l,custom.crossword);return}if(custom.answers?.length){renderCustomChoiceChallenge(l,custom);return}if(custom.accepted?.length){renderCustomTypingChallenge(l,custom);return}if(custom.pairs?.length){renderCustomMatchChallenge(l);return}if(custom.words?.length||custom.correctOrder?.length){renderCustomOrderChallenge(l);return}if(challengeStage>=5){renderExtraChallenge(l,slot);return}if(l.unsupportedActivity||l.type==='unsupported'){$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br><span class="badge">Aktivitas belum didukung</span></div></div><h2>${safeReportText(l.name)}</h2><div class="record-box"><p><strong>Tipe aktivitas “${safeReportText(l.unsupportedKind||'Tidak dikenal')}” belum didukung pada versi ini.</strong></p><p class="small">Tantangan ini tidak disajikan sebagai pilihan ganda dan tidak dihitung benar. Lanjutkan ke tantangan berikutnya.</p></div>`;answered=true;stagePassed=false;$('actionBtn').disabled=false;return}if(l.configError){$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br><span class="badge">Kesalahan konfigurasi</span></div></div><h2>${safeReportText(l.name)}</h2><div class="record-box"><p><strong>Tantangan belum siap dimainkan (kesalahan konfigurasi).</strong></p><p class="small">${safeReportText(l.configErrorReason||'Opsi atau kunci jawaban pada bank tantangan belum valid.')}</p><p class="small">Tantangan ini tidak dapat dinilai benar. Lanjutkan ke tantangan berikutnya.</p></div>`;answered=true;stagePassed=false;$('actionBtn').disabled=false;return}const totalSt=challengeCountForLevel(current);const stageDotsHtml=`<div class="stage-dots" aria-label="Progres tantangan">${Array.from({length:totalSt},(_,idx)=>{const cls=idx===challengeStage?'current':correctStages.has(idx)?'done':wrongStages.includes(idx)?'wrong':'';const lbl=correctStages.has(idx)?'✓':wrongStages.includes(idx)?'✕':(idx+1);return `<span class="stage-dot ${cls}">${lbl}</span>`}).join('')}</div>`;
 let html=stageDotsHtml+`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area}</strong><br>${l.scene||'Loka mengajakmu menyelesaikan misi.'}<br><span class="badge">${activityNames[l.type]} · ${l.time||45} detik</span></div></div><div class="challenge-art"><div class="art-icon">${({choice:'✅',dialogue:'💬',match:'🔗',order:'🔤',typing:'✍️',listen:'🎧',record:'🎙️',build:'🔤',sort:'🗂️'}[l.type]||'🧭')}</div><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><span>Hayu, rengsékeun tangtangan ieu!</span></div></div><h2>${l.name}</h2><p class="prompt">${l.prompt}</p>`;
 if(l.type==='choice'||l.type==='dialogue'||l.type==='listen'){
  if(l.type==='listen')html+=`<div class="record-box"><p><strong>Dangukeun kalawan taliti</strong></p><button class="primary" id="speakPrompt">🔊 Dangukeun ungkara</button><p class="small">Audio diputer lalaunan supaya unggal kecap jeung intonasi leuwih écés. Anjeun tiasa ngadangukeun deui saméméh ngajawab.</p></div>`;
  html+=`<div class="choices">${(l.answers||[]).map((a,j)=>`<button class="choice" data-choice="${j}"><span class="choice-key">${String.fromCharCode(65+j)}</span><span>${a}</span></button>`).join('')}</div>`;
 }else if(l.type==='match'){
  html+=`<div class="match-grid">${l.pairs.map((p,j)=>`<button class="match-item" data-pair="${j}" data-side="0">${p[0]}</button>`).join('')}${l.pairs.map((p,j)=>`<button class="match-item" data-pair="${j}" data-side="1">${p[1]}</button>`).join('')}</div><p class="small">Pilih satu kartu di sisi kiri, lalu pilih pasangan maknanya di sisi kanan.</p>`;
 }else if(l.type==='order'||l.type==='build'){
  html+=`<div class="word-bank">${[...(l.words||[])].sort(()=>Math.random()-.5).map(w=>`<button class="word-item" data-word="${w}">${w}</button>`).join('')}</div><p><strong>Susunan kamu:</strong> <span id="chosenWords">—</span></p><button class="tiny" id="undoWord">↩ Hapus pilihan terakhir</button> <button class="tiny" id="checkOrder">Periksa susunan</button>`;
 }else if(l.type==='record'){
  html+=`<div class="record-box"><p>Ucapkan dengan suara jelas:</p><h3>“${l.recordText||'Wilujeng sumping'}”</h3><div><span class="record-dot" id="recordDot"></span><span id="recordStatus">Belum merekam</span></div><div class="record-controls"><button class="primary" id="recordStart">🎙️ Mulai rekam</button><button class="secondary" id="recordStop" disabled>⏹ Berhenti</button><button class="secondary" id="recordPlayback" disabled>▶ Dengarkan</button><button class="tiny" id="recordFallback" type="button">Saya sudah berlatih</button></div><p class="small">Browser akan meminta izin mikrofon. Rekaman hanya digunakan dalam sesi ini dan tidak dikirim ke server. Pelafalan tidak dinilai otomatis.</p></div>`;
 }else if(l.type==='typing'){
  if(l.stimulus)html+=`<p class="small">${safeReportText(l.stimulus).replace(/_{2,}/g,'<span class="blank-highlight">____</span>')}</p>`;
  html+=`<label for="typedAnswer">Jawaban kamu</label><input id="typedAnswer" style="width:100%;padding:13px;border:2px solid var(--line);border-radius:12px;margin:8px 0" placeholder="Ketik jawaban di sini"><button class="primary" id="checkTyping">Periksa jawaban</button>`;
 }else if(l.type==='sort'){
  html+=`<div class="tile-grid">${(l.sortItems||[]).map((a,j)=>`<button class="tile" data-sort="${j}">${a.text}</button>`).join('')}</div><p class="small">Pilih semua kartu yang sesuai dengan instruksi.</p><button class="primary" id="checkSort">Periksa pilihan</button>`;
 }
 $('lessonContent').innerHTML=html;
 if(l.type==='listen')$('speakPrompt').onclick=()=>speak(l.spoken||l.prompt);
 attachChallengeAudio(activeKey);
 $('lessonContent').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>answerChoice(Number(b.dataset.choice),b));
 if(l.type==='match')$('lessonContent').querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>selectMatch(b));
 if(l.type==='order'||l.type==='build'){$('lessonContent').querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>chooseWord(b));$('undoWord').onclick=()=>{if(answered)return;orderChosen.pop();updateOrder();$('lessonContent').querySelectorAll('[data-word]').forEach(b=>b.classList.toggle('selected',orderChosen.includes(b.dataset.word)))};$('checkOrder').onclick=checkOrder}
 if(l.type==='record'){$('recordStart').onclick=()=>{if(!answered)startRecording()};$('recordStop').onclick=()=>{if(!answered)stopRecording()};$('recordPlayback').onclick=playRecording;$('recordFallback').onclick=()=>{if(!answered){stopRecording();markDone(true)}}}
 if(l.type==='typing'){$('checkTyping').onclick=checkTyping;if($('typedAnswer'))$('typedAnswer').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();checkTyping()}})}
 if(l.type==='sort'){$('lessonContent').querySelectorAll('[data-sort]').forEach(b=>b.onclick=()=>{if(answered)return;b.classList.toggle('selected')});$('checkSort').onclick=checkSort}
}
function renderCrosswordChallenge(l,cw){
 const clues=cw.clues||[],answers=clues.map(x=>String(x.answer||'').toLocaleUpperCase('id').replace(/[^A-ZÀ-ÿ]/g,''));
 const board=answers.map((word,i)=>`<div class="cw-row"><button class="cw-number ${i===0?'active':''}" data-cw-select="${i}">${i+1}</button><div class="cw-cells">${[...word].map((ch,j)=>`<span class="cw-cell"><input maxlength="1" aria-label="Nomor ${i+1}, huruf ${j+1}" data-cw-letter="${i}" data-cw-pos="${j}" autocomplete="off" ${answered?'disabled':''}></span>`).join('')}</div></div>`).join('');
 $('lessonContent').innerHTML=`<section class="cw-story"><span class="cw-kicker">Carita / Studi kasus</span><p>${safeReportText(cw.story||'Baca carita ieu kalawan taliti saméméh ngajawab teka-teki silang.')}</p></section><div class="cw-toolbar"><div><strong>Teka-teki silang</strong><small>Ketuk nomor untuk membuka petunjuknya.</small></div><span class="cw-clock">⏱ <b id="cwTime">${formatTime(Number(cw.time)||180)}</b></span></div><button class="primary cw-start" id="cwStart">▶ Mulai tantangan</button><div id="cwGame" class="hidden"><div class="cw-board">${board}</div><div class="cw-clue-panel"><div class="cw-clue-head"><b id="cwClueNumber">Nomor 1</b><span id="cwClueDirection">Mendatar</span></div><p id="cwClueText">${safeReportText(clues[0]?.clue||'')}</p><small id="cwClueLength">${answers[0]?.length||0} huruf</small></div><div class="cw-number-list">${clues.map((x,i)=>`<button class="cw-number ${i===0?'active':''}" data-cw-select="${i}">${i+1}</button>`).join('')}</div><button class="primary" id="cwCheck">Periksa jawaban</button></div>`;
 let selected=0,remaining=Number(cw.time)||180,clock=null,started=false;
 const select=n=>{selected=n;document.querySelectorAll('[data-cw-select]').forEach(b=>b.classList.toggle('active',Number(b.dataset.cwSelect)===n));$('cwClueNumber').textContent='Nomor '+(n+1);$('cwClueText').textContent=clues[n].clue;$('cwClueLength').textContent=answers[n].length+' huruf';document.querySelectorAll(`[data-cw-letter="${n}"]`)[0]?.focus()};
 $('lessonContent').querySelectorAll('[data-cw-select]').forEach(b=>b.onclick=()=>select(Number(b.dataset.cwSelect)));
 $('cwStart').onclick=()=>{if(started)return;started=true;$('cwGame').classList.remove('hidden');$('cwStart').classList.add('hidden');clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}clock=setInterval(()=>{remaining--; $('cwTime').textContent=formatTime(remaining);if(remaining<=0){clearInterval(clock);$('cwTime').textContent='Waktu habis';$('cwCheck').click()}},1000);select(0)};
 $('cwCheck').onclick=()=>{if(!started)return;clearInterval(clock);let correct=0;answers.forEach((word,i)=>{const val=[...document.querySelectorAll(`[data-cw-letter="${i}"]`)].map(x=>x.value.toLocaleUpperCase('id')).join('');if(val===word)correct++});markDone(correct===answers.length)};
}
function attachChallengeAudio(key){const audioKey=key||challengeKeyFor(current,challengeStage);const src=JSON.parse(localStorage.getItem('glChallengeAudio')||'{}')[audioKey];if(!src||!$('lessonContent')||$('lessonContent').querySelector('[data-challenge-audio]'))return;const audio=document.createElement('audio');audio.controls=true;audio.dataset.challengeAudio='1';audio.src=src;audio.style.width='100%';audio.style.marginTop='8px';const host=$('lessonContent').querySelector('.record-box')||$('lessonContent');host.appendChild(audio);const speakBtn=$('lessonContent').querySelector('#speakPrompt');if(speakBtn){speakBtn.textContent=currentLang()==='su'?'🎙️ Dangukeun Rekaman Guru':'🎙️ Dengarkan Rekaman Guru';speakBtn.onclick=()=>{try{audio.currentTime=0;audio.play().catch(()=>{})}catch(e){}}}}
function renderCustomMatchChallenge(l){const pairs=l.pairs||[];$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br>Cocogkeun pasangan anu leres.</div></div><h2>${l.name}</h2><p class="prompt">${l.prompt}</p><div class="match-grid">${pairs.map((p,i)=>`<button class="match-item" data-pair="${i}" data-side="0">${p[0]}</button>`).join('')}${pairs.map((p,i)=>`<button class="match-item" data-pair="${i}" data-side="1">${p[1]}</button>`).join('')}</div>`;matchFound=[];firstMatch=null;$('lessonContent').querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>selectMatch(b));attachChallengeAudio()}
function renderCustomOrderChallenge(l){const words=l.words||[],order=l.correctOrder||words;$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br>Susun kecap sangkan jadi ungkara anu merenah.</div></div><h2>${l.name}</h2><p class="prompt">${l.prompt}</p><div class="word-bank">${[...words].sort(()=>Math.random()-.5).map(w=>`<button class="word-item" data-word="${w}">${w}</button>`).join('')}</div><p><strong>Susunan:</strong> <span id="chosenWords">—</span></p><button class="tiny" id="undoWord">↩ Hapus pilihan terakhir</button> <button class="primary" id="checkOrder">Pariksa susunan</button>`;$('lessonContent').querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>chooseWord(b));$('undoWord').onclick=()=>{if(answered)return;orderChosen.pop();updateOrder();$('lessonContent').querySelectorAll('[data-word]').forEach(b=>b.classList.toggle('selected',orderChosen.includes(b.dataset.word)))};$('checkOrder').onclick=checkOrder;attachChallengeAudio()}
function renderCustomChoiceChallenge(l,custom){const options=l.answers||[];const prompt=l.prompt||'Pilih jawaban anu merenah.';$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br>Jawab dumasar kana pangaweruh anu geus diajar.</div></div><h2>${l.name}</h2><p class="prompt">${prompt}</p><div class="choices">${options.map((a,i)=>`<button class="choice" data-choice="${i}">${a}</button>`).join('')}</div>`;$('lessonContent').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>answerChoice(Number(b.dataset.choice),b));attachChallengeAudio()}
function renderCustomTypingChallenge(l,custom){$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br>Tulis jawaban ku basa Sunda.</div></div><h2>${l.name}</h2><p class="prompt">${l.prompt}</p><input id="bonusRecall" style="width:100%;padding:13px;border:2px solid var(--line);border-radius:12px;margin:8px 0" placeholder="Tulis jawaban..."/><button class="primary" id="checkRecall">Pariksa jawaban</button>`;$('checkRecall').onclick=()=>{if(answered)return;const val=$('bonusRecall').value.trim().toLocaleLowerCase('id');const accepted=l.accepted||[];markDone(accepted.some(a=>a.trim().toLocaleLowerCase('id')===val))};attachChallengeAudio()}
function renderVocabularyChallenge(l){if(activeChallengeData)activeChallengeData.challengeType='choice';const w=l.word||['Wilujeng sumping','Selamat datang'];const options=[w[1], 'Selamat tidur', 'Sampai jumpa'].sort(()=>Math.random()-.5);const correct=options.indexOf(w[1]);window._bonusCorrect=correct;$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>Tantangan 2 dari ${challengeCountForLevel(current)} · Kartu Kosakata</strong><br>Kenali kembali kosakata yang ditemukan di level ini.</div></div><h2>${l.name}: Kartu Kosakata</h2><p class="prompt">Apa arti “${w[0]}”?</p><div class="choices">${options.map((a,i)=>`<button class="choice" data-bonus-choice="${i}">${a}</button>`).join('')}</div>`;$('lessonContent').querySelectorAll('[data-bonus-choice]').forEach(b=>b.onclick=()=>{if(answered)return;const ok=Number(b.dataset.bonusChoice)===window._bonusCorrect;$('lessonContent').querySelectorAll('.choice').forEach(x=>x.disabled=true);markDone(ok)});attachChallengeAudio()}
function renderRecallChallenge(l){if(activeChallengeData)activeChallengeData.challengeType='typing';const w=l.word||['Wilujeng sumping','Selamat datang'];$('lessonContent').innerHTML=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>Tantangan 3 dari ${challengeCountForLevel(current)} · Ingat Kosakata</strong><br>Gunakan ingatanmu, bukan pilihan ganda.</div></div><h2>${l.name}: Ingat Kosakata</h2><p class="prompt">Tuliskan ungkapan bahasa Sunda untuk: “${w[1]}”.</p><input id="bonusRecall" style="width:100%;padding:13px;border:2px solid var(--line);border-radius:12px;margin:8px 0" placeholder="Tulis ungkara Sunda..."><button class="primary" id="checkRecall">Periksa jawaban</button>`;$('checkRecall').onclick=()=>{if(answered)return;const val=$('bonusRecall').value.trim().toLocaleLowerCase('id');const target=w[0].trim().toLocaleLowerCase('id');markDone(val===target)};attachChallengeAudio()}
function extraChallengeType(stage){const types=['match','build','typing','sort','choice','dialogue','listen','record','build','typing'];return types[(stage-3)%types.length]}
function renderExtraChallenge(l,slot=challengeSlotFor(current,challengeStage)){
 const w=l.word||['Wilujeng sumping','Selamat datang'],type=extraChallengeType(slot),stageNo=challengeStage+1;if(activeChallengeData)activeChallengeData.challengeType=type;
 const base=`<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>Tantangan ${stageNo} dari ${challengeCountForLevel(current)}</strong><br>Tantangan tambahan untuk memperkuat pemahaman.</div></div><h2>${l.name} · Tantangan ${stageNo}</h2>`;
 let html=base;
 if(type==='match'){
  const pairs=[[w[0],w[1]],['Punten','Permisi / maaf']];html+=`<p class="prompt">Sambungkan ungkara dengan maknanya.</p><div class="match-grid">${pairs.map((p,j)=>`<button class="match-item" data-pair="${j}" data-side="0">${p[0]}</button>`).join('')}${pairs.map((p,j)=>`<button class="match-item" data-pair="${j}" data-side="1">${p[1]}</button>`).join('')}</div>`;
  window._extraPairs=pairs;matchFound=[];
  $('lessonContent').innerHTML=html;attachChallengeAudio();$('lessonContent').querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>{if(answered||b.classList.contains('matched'))return;const pair=Number(b.dataset.pair),side=Number(b.dataset.side);if(!firstMatch){firstMatch={pair,side,el:b};b.classList.add('selected');return}const f=firstMatch;firstMatch=null;if(f.side!==side&&f.pair===pair){f.el.classList.add('matched');b.classList.add('matched');matchFound.push(pair);if(matchFound.length===window._extraPairs.length)markDone(true)}else{f.el.classList.remove('selected');b.classList.remove('selected');$('feedback').textContent='Pasanganana teu acan cocog. Mangga cobian deui.'}});return;
 } else if(type==='build'){
  const words=w[0].trim().split(/\s+/);const correct=words.slice();const shuffled=words.slice().reverse();window._extraCorrect=correct.join(' ');html+=`<p class="prompt">Rangkai ungkapan menjadi urutan yang benar.</p><div class="word-bank">${shuffled.map(x=>`<button class="word-item" data-extra-word="${x}">${x}</button>`).join('')}</div><p><strong>Susunan:</strong> <span id="extraChosen">—</span></p><button class="primary" id="extraCheck">Periksa susunan</button>`;
 } else if(type==='typing'){
  window._extraCorrect=w[0].toLocaleLowerCase('id');html+=`<p class="prompt">Tuliskeun deui ungkara: “${w[0]}”.</p><input id="extraInput" style="width:100%;padding:13px;border:2px solid var(--line);border-radius:12px;margin:8px 0" placeholder="Ketik jawaban"><button class="primary" id="extraCheck">Periksa jawaban</button>`;
 } else if(type==='sort'){
  const items=[{t:w[0],ok:true},{t:w[1],ok:false},{t:'Punten',ok:false},{t:'Hatur nuhun',ok:true}];window._extraSort=items;html+=`<p class="prompt">Pilih ungkara Sunda tina kartu di handap.</p><div class="tile-grid">${items.map((x,i)=>`<button class="tile" data-extra-sort="${i}">${x.t}</button>`).join('')}</div><button class="primary" id="extraCheck">Periksa pilihan</button>`;
 } else if(type==='record'){
  html+=`<p class="prompt">Latih ucapan: ucapkeun “${w[0]}”.</p><div class="record-box"><span id="recordDot" class="record-dot"></span><span id="recordStatus">Siap merekam</span><div class="record-controls"><button class="primary" id="recordStart">🎙️ Mulai rekam</button><button class="secondary" id="recordStop" disabled>Berhenti</button><button class="secondary" id="recordPlayback" disabled>Dengarkan</button><button class="tiny" id="recordFallback" type="button">Saya sudah berlatih</button></div></div>`;
 } else {
  const options=[w[1],'Selamat tidur','Sampai jumpa'].sort(()=>Math.random()-.5);window._extraCorrect=options.indexOf(w[1]);html+=`<p class="prompt">Apa arti “${w[0]}”?</p><div class="choices">${options.map((x,i)=>`<button class="choice" data-extra-choice="${i}">${x}</button>`).join('')}</div>`;
 }
 $('lessonContent').innerHTML=html;attachChallengeAudio();
 if(type==='build'){let chosen=[];$('lessonContent').querySelectorAll('[data-extra-word]').forEach(b=>b.onclick=()=>{if(answered||b.classList.contains('selected'))return;chosen.push(b.dataset.extraWord);b.classList.add('selected');$('extraChosen').textContent=chosen.join(' ')});$('extraCheck').onclick=()=>{if(answered)return;markDone(chosen.join(' ').toLocaleLowerCase('id')===window._extraCorrect.toLocaleLowerCase('id')||chosen.join(' ').toLocaleLowerCase('id')===w[0].toLocaleLowerCase('id'))}}
 if(type==='typing')$('extraCheck').onclick=()=>{if(answered)return;markDone($('extraInput').value.trim().toLocaleLowerCase('id')===window._extraCorrect)};
 if(type==='sort'){$('lessonContent').querySelectorAll('[data-extra-sort]').forEach(b=>b.onclick=()=>{if(!answered)b.classList.toggle('selected')});$('extraCheck').onclick=()=>{if(answered)return;const chosen=[...document.querySelectorAll('[data-extra-sort].selected')].map(b=>Number(b.dataset.extraSort));markDone(chosen.length===window._extraSort.filter(x=>x.ok).length&&chosen.every(i=>window._extraSort[i].ok))}}
 if(type==='record'){$('recordStart').onclick=()=>{if(!answered)startRecording()};$('recordStop').onclick=()=>{if(!answered)stopRecording()};$('recordPlayback').onclick=playRecording;$('recordFallback').onclick=()=>{if(!answered){stopRecording();markDone(true)}}}
 if(type==='listen'){const listenBtn=document.createElement('button');listenBtn.className='secondary';listenBtn.textContent='🔊 Dangukeun ungkara';listenBtn.onclick=()=>{if(!answered)speak(l.spoken||l.prompt)};$('lessonContent').prepend(listenBtn)}if(['choice','dialogue','listen'].includes(type))$('lessonContent').querySelectorAll('[data-extra-choice]').forEach(b=>b.onclick=()=>{if(answered)return;markDone(Number(b.dataset.extraChoice)===window._extraCorrect)});
}
function getSfxCtx(){try{if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx}catch(e){return null}}
function playToneNote(ctx,freq,type,start,dur,vol=.11){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,start);g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(vol,start+.015);g.gain.exponentialRampToValueAtTime(.0001,start+dur);o.connect(g);g.connect(ctx.destination);o.start(start);o.stop(start+dur+.02)}
function playClickSound(){const ctx=getSfxCtx();if(!ctx)return;const t=ctx.currentTime;playToneNote(ctx,460,'sine',t,.05,.06)}
function playPairSound(){const ctx=getSfxCtx();if(!ctx)return;const t=ctx.currentTime;playToneNote(ctx,587,'sine',t,.09,.08);playToneNote(ctx,880,'sine',t+.07,.12,.09)}
function playVictorySound(){const ctx=getSfxCtx();if(!ctx)return;const t=ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((f,i)=>playToneNote(ctx,f,'triangle',t+i*.1,.22,.11))}
function playAnswerSound(correct){const ctx=getSfxCtx();if(!ctx)return;const t=ctx.currentTime;if(correct){playToneNote(ctx,523.25,'triangle',t,.13,.12);playToneNote(ctx,659.25,'triangle',t+.09,.15,.12);playToneNote(ctx,783.99,'sine',t+.18,.24,.13)}else{playToneNote(ctx,240,'sawtooth',t,.14,.09);playToneNote(ctx,165,'triangle',t+.12,.22,.11)}}
function showAnswerBurst(correct,xpGain){try{const el=document.createElement('div');el.className='xp-burst '+(correct?'good':'bad');el.textContent=correct?('✨ +'+(xpGain||2)+' XP · Leres!'):'↻ Teu acan leres';document.body.appendChild(el);setTimeout(()=>el.remove(),1250);if(!correct&&$('lesson')){$('lesson').classList.remove('shake-wrong');void $('lesson').offsetWidth;$('lesson').classList.add('shake-wrong')}}catch(e){}}
function markDone(correct){if(answered)return;answered=true;stagePassed=!!correct;clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}const l=activeChallengeData||levels[current];const feedback=$('feedback');feedback.classList.remove('good','bad');if(correct){if(!correctStages.has(challengeStage)){correctStages.add(challengeStage);sessionScore++;earned+=Math.max(1,Math.ceil(l.xp/challengeCountForLevel(current)));const kind=l.challengeType||l.type;if(kind==='listen')localStorage.setItem('glListenCorrect',String(Number(localStorage.getItem('glListenCorrect')||0)+1));if(kind==='record')localStorage.setItem('glRecordDone',String(Number(localStorage.getItem('glRecordDone')||0)+1));if(kind==='order'||kind==='build')localStorage.setItem('glOrderCorrect',String(Number(localStorage.getItem('glOrderCorrect')||0)+1));if(current>=10)localStorage.setItem('glGuguritanCorrect',String(Number(localStorage.getItem('glGuguritanCorrect')||0)+1));if(reviewMode)localStorage.setItem('glRetryWins',String(Number(localStorage.getItem('glRetryWins')||0)+1));if(usedHintThisStage)localStorage.setItem('glHintWins',String(Number(localStorage.getItem('glHintWins')||0)+1));try{const seen=new Set(JSON.parse(localStorage.getItem('glActivityTypesDone')||'[]'));seen.add(kind);localStorage.setItem('glActivityTypesDone',JSON.stringify([...seen]))}catch(e){}}wrongStages=wrongStages.filter(n=>n!==challengeStage);feedback.classList.add('good');feedback.textContent='✨ Leres! Jawabanmu tepat. '+(challengeStage===0?(l.explain||'Misi berhasil diselesaikan.'):'Tantangan berhasil!')}else{levelAllCorrect=false;if(!wrongStages.includes(challengeStage))wrongStages.push(challengeStage);if(!reviewMode)loseLife();feedback.classList.add('bad');feedback.textContent='↻ Teu acan leres. Nyawa: '+getLives()+' ❤️. Tenang, lanjut ka tantangan salajengna; di akhir kamu bisa memperbaiki maksimal dua tantangan.'}playAnswerSound(correct);showAnswerBurst(correct,Math.max(1,Math.ceil((l.xp||10)/challengeCountForLevel(current))));$('lessonProgress').style.width=((challengeStage+1)/challengeCountForLevel(current)*100)+'%';$('actionBtn').disabled=false;$('actionBtn').textContent=challengeStage<challengeCountForLevel(current)-1?'Tantangan berikutnya':reviewMode&&reviewCursor<reviewQueue.length-1?'Perbaikan berikutnya':'Lihat hasil';document.querySelectorAll('#lessonContent button,#lessonContent input,#lessonContent select,#lessonContent textarea').forEach(b=>b.disabled=true);clearTimeout(advanceTimeout);advanceTimeout=setTimeout(()=>{if(answered)advanceOrRetry()},1450)}
function advanceOrRetry(){if(!answered)return;clearTimeout(advanceTimeout);advanceTimeout=null;stopRecording();if(!reviewMode&&challengeStage<challengeCountForLevel(current)-1){challengeStage++;answered=false;stagePassed=false;matchFound=[];orderChosen=[];firstMatch=null;recordedBlob=null;renderStage();renderChallenge();startStageTimer();return}if(!reviewMode&&wrongStages.length){reviewQueue=wrongStages.slice(0,2);reviewMode=true;reviewCursor=0;challengeStage=reviewQueue[0];answered=false;stagePassed=false;matchFound=[];orderChosen=[];firstMatch=null;recordedBlob=null;renderStage();$('lessonLocation').textContent+=' · Perbaikan akhir 1/'+reviewQueue.length;renderChallenge();startStageTimer();return}if(reviewMode&&reviewCursor<reviewQueue.length-1){reviewCursor++;challengeStage=reviewQueue[reviewCursor];answered=false;stagePassed=false;matchFound=[];orderChosen=[];firstMatch=null;recordedBlob=null;renderStage();$('lessonLocation').textContent+=' · Perbaikan akhir '+(reviewCursor+1)+'/'+reviewQueue.length;renderChallenge();startStageTimer();return}finishLevel()}
function answerChoice(j,b){if(answered)return;const l=activeChallengeData||levels[current];if(l.configError||!Number.isInteger(l.correct)||l.correct<0||l.correct>=(l.answers||[]).length){if($('feedback'))$('feedback').textContent='Kesalahan konfigurasi: kunci jawaban tantangan ini tidak valid.';markDone(false);return}document.querySelectorAll('.choice').forEach((x,k)=>{x.disabled=true;if(k===l.correct)x.classList.add('correct')});if(j!==l.correct)b.classList.add('wrong');markDone(j===l.correct)}
function selectMatch(b){if(answered||b.classList.contains('matched'))return;const pair=Number(b.dataset.pair),side=Number(b.dataset.side);if(!firstMatch){playClickSound();firstMatch={pair,side,el:b};b.classList.add('selected');return}const first=firstMatch;firstMatch=null;if(first.side===side){first.el.classList.remove('selected');b.classList.remove('selected');firstMatch={pair,side,el:b};b.classList.add('selected');return}if(first.pair===pair){playPairSound();first.el.classList.remove('selected');first.el.classList.add('matched');b.classList.add('matched');matchFound.push(pair);if(matchFound.length===(activeChallengeData||levels[current]).pairs.length)markDone(true)}else{first.el.classList.remove('selected');b.classList.remove('selected');$('feedback').textContent='Pasanganana teu acan leres. Pilih pasangan anu cocog.'}}
function chooseWord(b){if(answered||b.classList.contains('selected'))return;playClickSound();orderChosen.push(b.dataset.word);b.classList.add('selected');updateOrder()}function updateOrder(){const out=$('chosenWords');if(!out)return;if(!orderChosen.length){out.textContent='—';return}out.innerHTML=orderChosen.map((w,idx)=>`<button type="button" class="order-chip" data-remove-order="${idx}" title="Ketuk untuk hapus">${safeReportText(w)} ×</button>`).join('');out.querySelectorAll('[data-remove-order]').forEach(btn=>btn.onclick=()=>{if(answered)return;playClickSound();orderChosen.splice(Number(btn.dataset.removeOrder),1);updateOrder();$('lessonContent').querySelectorAll('[data-word]').forEach(x=>x.classList.toggle('selected',orderChosen.includes(x.dataset.word)))})}
function checkOrder(){if(answered)return;const correct=JSON.stringify(orderChosen)===JSON.stringify((activeChallengeData||levels[current]).correctOrder);if(!orderChosen.length){$('feedback').textContent='Pilih kartu kecap heula.';return}if(!correct){markDone(false);return}markDone(true)}
function checkTyping(){if(answered)return;const val=$('typedAnswer').value.trim().toLocaleLowerCase('id');const good=((activeChallengeData||levels[current]).accepted||[]).some(a=>a.toLocaleLowerCase('id')===val);markDone(good)}
function checkSort(){if(answered)return;const selected=[...document.querySelectorAll('[data-sort].selected')].map(b=>Number(b.dataset.sort));const good=((activeChallengeData||levels[current]).sortItems||[]).every((x,i)=>x.good===selected.includes(i));markDone(good)}
async function startRecording(){try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$('recordStatus').textContent='Perekaman tidak didukung browser ini. Coba Chrome versi terbaru.';return}const stream=await navigator.mediaDevices.getUserMedia({audio:true});recordedBlob=null;const chunks=[];recorder=new MediaRecorder(stream);recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>{recordedBlob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});stream.getTracks().forEach(t=>t.stop());$('recordStatus').textContent='Rekaman tersedia untuk didengarkan.';$('recordPlayback').disabled=false;$('recordStart').disabled=false;$('recordStop').disabled=true;if(!answered)markDone(true)};recorder.start();$('recordStatus').textContent='Sedang merekam…';$('recordDot').classList.add('live');$('recordStart').disabled=true;$('recordStop').disabled=false;ensureMusic(true)}catch(e){$('recordStatus').textContent='Izin mikrofon ditolak atau mikrofon tidak tersedia.'}}
function stopRecording(){if(recorder&&recorder.state==='recording'){recorder.stop()}$('recordDot')?.classList.remove('live')}
function playRecording(){if(recordedBlob){const url=URL.createObjectURL(recordedBlob);const a=new Audio(url);a.onended=()=>URL.revokeObjectURL(url);a.play()}}
if('speechSynthesis' in window){speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}
function speak(text){try{if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){if($('feedback'))$('feedback').textContent='Audio otomatis teu dirojong ku browser ieu. Coba Chrome atawa aktipkeun fitur text-to-speech.';return}speechSynthesis.cancel();const clean=String(text||'').replace(/[“”"'()]/g,'').replace(/\s+/g,' ').trim();const u=new SpeechSynthesisUtterance(clean);const voices=speechSynthesis.getVoices();const pick=re=>voices.find(x=>re.test(x.lang)&&/natural|neural|google|gadis|ardi|online/i.test(x.name))||voices.find(x=>re.test(x.lang));const v=pick(/^su(-|_)/i)||pick(/^id(-|_)/i)||pick(/^ms(-|_)/i);if(v){u.voice=v;u.lang=v.lang}else{u.lang='id-ID'}u.rate=0.94;u.pitch=1.0;u.volume=1;speechSynthesis.speak(u)}catch(e){if($('feedback'))$('feedback').textContent='Audio teks teu sadia. Coba browser anu ngarojong text-to-speech.'}}
function finishLevel(){clearInterval(timerId);stopRecording();const l=levels[current];levelAllCorrect=correctStages.size===challengeCountForLevel(current);let rewardText='Belum ada hadiah baru';let bonusNote='';if(!completed.includes(current)){completed.push(current);recordPlayDay();const perfBonus=levelAllCorrect?40:0;const stBonus=Math.min(100,getStreak()*10);earned+=perfBonus+stBonus;if(perfBonus||stBonus)bonusNote=` (+${perfBonus} sempurna, +${stBonus} streak)`;totalXP+=earned;localStorage.setItem('glCorrectTotal',String(getCorrectTotal()+correctStages.size));if(levelAllCorrect)localStorage.setItem('glPerfectLevels',String(Number(localStorage.getItem('glPerfectLevels')||0)+1));unlocked=nextSequentialUnlock(completed);if(l.word&&!words.some(w=>w[0]===l.word[0]))words.push(l.word);const milestone=levelAllCorrect&&((current+1)%5===0);const reward=milestone?{id:'badge-'+(current+1),name:['Penjelajah Wening','Pangaweruh Pamingpin','Jawara Talaga','Pangreksa Larasati','Maung Guguritan','Jawara Gumbara'][Math.min(5,Math.floor(current/10))],icon:['🧭','🪷','💧','🦋','📜','👑'][Math.min(5,Math.floor(current/10))],earnedAt:new Date().toISOString(),level:current+1,kind:'lencana'}:{id:'koleksi-level-'+(current+1),name:'Koleksi '+regions[l.regionIndex],icon:'📜',earnedAt:new Date().toISOString(),level:current+1,kind:'koleksi'};if(!rewards.some(r=>r.id===reward.id)){rewards.push(reward);rewardText=reward.icon+' '+reward.name;if(reward.kind==='lencana')setTimeout(()=>showBadgePopup(reward.name,reward.icon,'Kamu menuntaskan Level '+(current+1)+' dengan semua jawaban benar. Lencana ini menjadi milikmu!'),250)}else rewardText='Hadiah level sudah dikumpulkan';save()}else{const replayBase=Math.max(10,Math.round(earned*0.3));const perfReplay=levelAllCorrect?10:0;earned=correctStages.size>0?(replayBase+perfReplay):0;if(earned>0){totalXP+=earned;localStorage.setItem('glCorrectTotal',String(getCorrectTotal()+correctStages.size));recordPlayDay();save();rewardText=currentLang()==='su'?`Latihan ulangan (+${earned} XP, 30% tina kahiji)`:`Latihan ulang (+${earned} XP, lebih kecil dari pertama kali)`}else{rewardText=currentLang()==='su'?'Can aya jawaban leres dina latihan ulangan':'Belum ada jawaban benar pada latihan ulang'}}playVictorySound();hideAll();$('result').classList.remove('hidden');$('resultContent').innerHTML=`<img class="result-mascot" src="./assets/mascot/maskot-loka.png" alt="Loka"><h2>${completed.length===levels.length?'Petualangan selesai!':'Misi selesai!'}</h2><p>${sessionScore===challengeCountForLevel(current)&&levelAllCorrect?'Semua tantangan berhasil diselesaikan. Selamat!':'Perjalanan dicatat. Coba ulangi untuk menuntaskan semua tantangan dengan benar.'}</p><p>⭐ XP misi ini: <strong>${earned}</strong>${bonusNote} (${correctStages.size}/${challengeCountForLevel(current)} tantangan benar)</p><p>🎁 Hadiah: <strong>${rewardText}</strong></p><p>🏅 Lencana terbuka: <strong>${getUnlockedBadgeCount()} / ${achievementBadges.length}</strong> · 📖 Buku Kecap: <strong>${words.length} / 50</strong></p><p>🗺️ Progres: ${completed.length} / ${levels.length} level</p>${(()=>{const g=getMeaningfulGuide(current);return g?`<div class="ml-reflection"><strong>💡 ${currentLang()==='su'?'Refléksi Bermakna':'Refleksi Bermakna'}:</strong><br>${safeReportText(g.reflection)}</div>`:''})()}<button class="primary" id="mapResultBtn">Kembali ke peta</button>${current<levels.length-1&&current<unlocked?'<button class="secondary" id="nextLevelBtn">Misi berikutnya</button>':''}`;$('mapResultBtn').onclick=showHome;if($('nextLevelBtn'))$('nextLevelBtn').onclick=()=>startLevel(current+1)}
let dictCategory='all',dictQuery='';
function renderDictionaryList(){
 const lang=currentLang(),allMaster=window.GL_VOCAB_MASTER||[];
 const normalized=(words||[]).map(w=>{
  const word=String(w[0]||''),meaning=String(w[1]||'');
  const m=allMaster.find(x=>x.word.toLowerCase()===word.toLowerCase());
  return {word,meaning:meaning||m?.meaning||'',category:w[2]||m?.category||'Kabeungharan Kecap',example:w[3]||m?.example||''};
 });
 const cats=['all','Kabeungharan Kecap','Kecap Sipat & Pangécés','Istilah Pupuh'];
 const filtered=normalized.filter(item=>{
  const okCat=dictCategory==='all'||item.category===dictCategory;
  const q=dictQuery.trim().toLowerCase();
  const okQ=!q||item.word.toLowerCase().includes(q)||item.meaning.toLowerCase().includes(q)||item.example.toLowerCase().includes(q);
  return okCat&&okQ;
 });
 const headerHtml=`<p class="small"><strong>${normalized.length} / ${allMaster.length||50}</strong> ${lang==='su'?'kecap geus kakumpul dina Buku Kecap (sinkron jeung lencana kosakata).':'kosakata terkumpul di Buku Kecap (sinkron dengan lencana kosakata).'}</p><div class="dict-toolbar"><input id="dictSearchInput" class="dict-search" type="search" value="${safeReportText(dictQuery)}" placeholder="${lang==='su'?'Téangan kecap atawa harti...':'Cari kosakata atau arti...'}"></div><div class="dict-cats">${cats.map(c=>`<button type="button" class="badge-cat-tab ${dictCategory===c?'active':''}" data-dict-cat="${c}">${c==='all'?(lang==='su'?'Sadaya':'Semua'):c}</button>`).join('')}</div>`;
 const bodyHtml=filtered.length?`<div class="dict-grid">${filtered.map((item,idx)=>`<article class="dict-card"><div class="dict-card-top"><strong>${safeReportText(item.word)}</strong><button type="button" class="tiny" data-dict-speak="${idx}" aria-label="Dengarkan ${safeReportText(item.word)}">🔊</button></div><em>${safeReportText(item.category)}</em><div>${safeReportText(item.meaning)}</div>${item.example?`<div class="dict-ex">“${safeReportText(item.example)}”</div>`:''}</article>`).join('')}</div>`:`<p class="small">${normalized.length?(lang==='su'?'Teu kapanggih kecap anu cocog jeung pilarian.':'Tidak ada kosakata yang cocok dengan pencarian.'):(lang==='su'?'Can aya kosakata anu kakumpul. Réngsékeun misi pikeun nambahan Buku Kecap.':'Belum ada kosakata yang terkumpul. Selesaikan misi untuk menambahkannya.')}</p>`;
 $('dictionaryContent').innerHTML=headerHtml+bodyHtml;
 const inp=$('dictSearchInput');
 if(inp)inp.oninput=()=>{dictQuery=inp.value;renderDictionaryList();const el=$('dictSearchInput');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}};
 $('dictionaryContent').querySelectorAll('[data-dict-cat]').forEach(b=>b.onclick=()=>{dictCategory=b.dataset.dictCat;renderDictionaryList()});
 $('dictionaryContent').querySelectorAll('[data-dict-speak]').forEach(b=>b.onclick=()=>{const it=filtered[Number(b.dataset.dictSpeak)];if(it)speak(it.word)});
}
function openDictionary(){hideAll();$('dictionary').classList.remove('hidden');renderDictionaryList();if(localStorage.getItem('glMusic')!=='off')ensureMusic(false,activeRegionContext)}
function applyTheme(theme){const mode=theme==='dark'?'dark':'light';document.documentElement.dataset.theme=mode;document.documentElement.style.colorScheme=mode;localStorage.setItem('glTheme',mode)}
function getCorrectTotal(){return Number(localStorage.getItem('glCorrectTotal')||0)}
function nextBadgeTarget(){const n=getCorrectTotal();return (Math.floor(n/10)+1)*10}
const rankBadges=(window.GL_BADGE_CATALOG?.ranks||[]).map(r=>({name:r.name,xp:r.xp,icon:r.icon,color:r.color,id:r.id,image:r.image||''}));
const achievementBadges=(window.GL_BADGE_CATALOG?.achievements||[]).map(b=>({id:b.id,name:b.name,category:b.category||'Lainnya',icon:b.icon,image:b.image||'',desc:b.description,ok:()=>{const c=completed||[];const n=getCorrectTotal();const st=getStreak();const listenN=Number(localStorage.getItem('glListenCorrect')||0);const recN=Number(localStorage.getItem('glRecordDone')||0);const orderN=Number(localStorage.getItem('glOrderCorrect')||0);const gugN=Number(localStorage.getItem('glGuguritanCorrect')||0);const perfN=Number(localStorage.getItem('glPerfectLevels')||0);const retryN=Number(localStorage.getItem('glRetryWins')||0);const hintN=Number(localStorage.getItem('glHintWins')||0);let typesDone=0;try{typesDone=JSON.parse(localStorage.getItem('glActivityTypesDone')||'[]').length}catch(e){}const baseChecks={'tapak-kahiji':n>=1,'lengkah-mimiti':n>=10,'pangumbara-sajati':n>=50,'pamungkas-wewengkon':[0,10,20,30,40].some(s=>Array.from({length:10},(_,i)=>s+i).every(v=>c.includes(v))),'ngumbara-lima':c.length>=50,'getol-diajar':st>=3,'teguh-diajar':st>=7,'ajeg-diajar':st>=14,'satia-pangaweruh':st>=30,'balik-deui':localStorage.getItem('glReturnActive')==='1','rarangken-kecap':words.length>=25,'pangawasa-kecap':words.length>=40||n>=100,'pangregep':listenN>=10,'ceuli-taliti':listenN>=20,'lancar-nyarita':recN>=5,'tatakrama-mumpuni':n>=20&&c.length>=5,'runtuyan-kecap':orderN>=10,'pangarang-guguritan':gugN>=10,'guru-lagu-wilangan':c.filter(v=>v>=10&&v<20).length>=5||gugN>=20,'taliti-naker':perfN>=10,'ulet-ngarengsekeun':retryN>=10,'pinter-pitulung':hintN>=5,'rancage':n>=10&&typesDone>=3,'warga-desa-wening':Array.from({length:10},(_,i)=>i).every(v=>c.includes(v)),'pamingpin-pangaweruh':Array.from({length:10},(_,i)=>i+10).every(v=>c.includes(v)),'panineungan-talaga':Array.from({length:10},(_,i)=>i+20).every(v=>c.includes(v)),'larasati-lestari':Array.from({length:10},(_,i)=>i+30).every(v=>c.includes(v)),'pangjaga-leuweung':Array.from({length:10},(_,i)=>i+40).every(v=>c.includes(v))};if(b.id==='kolektor-pangaweruh')return Object.values(baseChecks).filter(Boolean).length>=10;if(b.id==='kolektor-istimewa')return Object.values(baseChecks).filter(Boolean).length>=20;if(b.id==='legenda-gumbara')return c.length>=50||Object.values(baseChecks).filter(Boolean).length>=25;return !!baseChecks[b.id]}}));
function getUnlockedBadgeCount(){return achievementBadges.filter(b=>b.ok()).length}
const BADGE_CATEGORY_GROUPS=[
 {id:'perjalanan',label:'Perjalanan',categories:['Perjalanan']},
 {id:'ketekunan',label:'Ketekunan',categories:['Ketekunan']},
 {id:'basa',label:'Basa & Guguritan',categories:['Kosakata','Menyimak','Berbicara','Undak-usuk basa','Susun kalimat','Guguritan']},
 {id:'strategi',label:'Strategi & Sikap',categories:['Ketelitian','Kegigihan','Strategi']},
 {id:'wilayah',label:'Wilayah',categories:['Wilayah']},
 {id:'koleksi',label:'Koleksi',categories:['Koleksi']}
];
let activeBadgeCategory='perjalanan';
function currentRankIndex(){let rank=0;rankBadges.forEach((r,i)=>{if(totalXP>=r.xp)rank=i});return rank}
function rankAsset(r){if(r&&r.image)return r.image;const file=({'Pangumbara':'pangumbara.webp','Juru Basa':'juru-basa.webp','Waskita':'waskita.webp','Mahér Sunda':'maher-sunda.webp','Jawara Basa':'jawara-basa.webp','Wiku Pangaweruh':'wiku-pangaweruh.webp','Mahaguru Sunda':'mahaguru-sunda.webp'})[r?.name]||'pangumbara.webp';return './assets/ranks/'+file}
function renderBadges(){const rank=currentRankIndex(),next=rankBadges[Math.min(rank+1,rankBadges.length-1)],pct=rank===rankBadges.length-1?100:Math.min(100,Math.round((totalXP-rankBadges[rank].xp)/(next.xp-rankBadges[rank].xp)*100));const currentImg=`<img src="${rankAsset(rankBadges[rank])}" alt="Lencana pangkat ${rankBadges[rank].name}">`;const rankHtml=`<section class="rank-ladder"><h3>🎖️ Pangkat Pangumbara</h3><p class="small">Pangkat meningkat berdasarkan total XP. Lambang setiap pangkat menunjukkan tingkat perjalananmu.</p><div class="rank-current"><span class="rank-emblem rank-image" style="--rank-color:${rankBadges[rank].color}">${currentImg}</span><div><strong>${rankBadges[rank].name}</strong><div class="small">${totalXP} XP ${rank===rankBadges.length-1?(currentLang()==='su'?'· Pangkat pangluhurna (XP terus nambahan pikeun Liga!)':'· Pangkat tertinggi (XP terus bertambah untuk Liga!)'):(currentLang()==='su'?`· ${next.xp-totalXP} XP deui ka ${next.name}`:`· ${next.xp-totalXP} XP lagi ke ${next.name}`)}</div><div class="progressbar"><span style="width:${pct}%"></span></div></div></div><div class="rank-grid">${rankBadges.map((r,i)=>`<div class="rank-tile ${i<=rank?'unlocked':'locked'}"><span class="rank-image" style="--rank-color:${r.color}"><img src="${rankAsset(r)}" alt="Lencana ${r.name}" loading="lazy">${i<=rank?'':'<span class="rank-lock-pill" aria-label="Terkunci">🔒</span>'}</span><strong>${r.name}</strong><small>${r.xp.toLocaleString('id-ID')} XP</small></div>`).join('')}</div></section>`;const activeGroup=BADGE_CATEGORY_GROUPS.find(g=>g.id===activeBadgeCategory)||BADGE_CATEGORY_GROUPS[0];const groupTabsHtml=BADGE_CATEGORY_GROUPS.map(g=>{const items=achievementBadges.filter(b=>g.categories.includes(b.category));const got=items.filter(b=>b.ok()).length;return `<button type="button" class="badge-cat-tab ${g.id===activeGroup.id?'active':''}" data-badge-cat="${g.id}">${g.label} <span>${got}/${items.length}</span></button>`}).join('');const visibleBadges=achievementBadges.filter(b=>activeGroup.categories.includes(b.category));const achievementHtml=`<section class="achievement-grid-wrap"><h3>🏅 Lencana Pencapaian</h3><p class="small">Pilih kategori lencana di bawah agar mudah dilihat tanpa menggulir panjang.</p><div class="badge-category-tabs" role="tablist" aria-label="Kategori lencana pencapaian">${groupTabsHtml}</div><div class="achievement-grid">${visibleBadges.map(b=>{const earned=b.ok();const imgHtml=b.image?`<span class="achievement-art-wrap"><img class="achievement-art" src="${b.image}" alt="Lencana ${b.name}" loading="lazy">${earned?'':'<span class="achievement-lock-tag" aria-label="Terkunci">🔒</span>'}</span>`:`<span>${earned?b.icon:'🔒'}</span>`;return `<article class="achievement-tile ${earned?'unlocked':'locked'}">${imgHtml}<em class="achievement-cat-tag">${b.category}</em><strong>${b.name}</strong><p>${b.desc}</p><small>${earned?'✓ Dicapai':'Belum dicapai'}</small></article>`}).join('')}</div></section>`;$('badgesContent').innerHTML=rankHtml+achievementHtml+`<p class="small">Jumlah lencana pencapaian terbuka: ${achievementBadges.filter(b=>b.ok()).length} / ${achievementBadges.length}. Lencana disimpan mengikuti progres pada browser/perangkat ini.</p>`;$('badgesContent').querySelectorAll('[data-badge-cat]').forEach(btn=>btn.onclick=()=>{activeBadgeCategory=btn.dataset.badgeCat;renderBadges()})}
function openBadges(){hideAll();$('badgesView').classList.remove('hidden');renderBadges();if(localStorage.getItem('glMusic')!=='off')ensureMusic(false,activeRegionContext)}
const avatarPresets=[
 {image:'./assets/avatars/avatar-01.webp',name:'Loka Pangumbara'},
 {image:'./assets/avatars/avatar-02.webp',name:'Galih Rancagé'},
 {image:'./assets/avatars/avatar-03.webp',name:'Nyi Sekar'},
 {image:'./assets/avatars/avatar-04.webp',name:'Raka Pangsi'},
 {image:'./assets/avatars/avatar-05.webp',name:'Bima Waskita'},
 {image:'./assets/avatars/avatar-06.webp',name:'Bagas Lembur'},
 {image:'./assets/avatars/avatar-07.webp',name:'Neng Salma'},
 {image:'./assets/avatars/avatar-08.webp',name:'Ratu Laras'},
 {image:'./assets/avatars/avatar-09.webp',name:'Kirana Asri'},
 {image:'./assets/avatars/avatar-10.webp',name:'Sari Kencana'}
];
let selectedAvatarIndex=0, pendingProfilePhoto=null, avatarSelectionChanged=false;
function currentAvatar(){const a=activeAccount();const v=a?.avatar;if(v&&v.kind==='photo'&&v.photo)return v;if(v&&v.kind==='preset')return v; if(v&&typeof v==='object'&&v.face)return {kind:'preset',index:0,legacy:v};return {kind:'preset',index:0}}
function avatarMarkup(a){if(a&&a.image)return `<img class="avatar-art-image" src="${a.image}" alt="${a.name||'Avatar Gumbara Loka'}" loading="lazy">`;a={...{face:'#cf956a',shape:'oval',eyes:'round',brows:'soft',nose:'dot',hair:'short',hairColor:'#2a201c',ears:'normal',accessory:'none',clothes:'#34784f',outfit:'pangsi',mouth:'smile',background:'#e5f4d8'},...(a||{})};const face=a.face, hair=a.hairColor, cloth=a.clothes, shape=a.shape;let head=shape==='round'?'M38 45 C38 25 62 20 78 33 C91 45 88 72 72 83 C60 91 43 79 38 64 Z':shape==='soft'?'M36 47 C38 28 55 23 72 31 C91 39 89 65 76 80 C65 93 44 82 37 65 Z':'M39 42 C41 25 59 22 73 31 C88 41 84 72 69 84 C58 91 43 76 39 59 Z';let hairShape={short:'<path d="M36 48 Q31 18 58 19 Q84 18 84 47 L78 40 Q61 30 43 43 Z"/>',crew:'<path d="M36 45 Q37 22 58 21 Q80 21 82 45 L74 37 Q58 31 44 38Z"/>',undercut:'<path d="M36 48 Q30 22 57 19 Q82 18 84 43 L74 35 Q58 29 43 40Z"/>',sidepart:'<path d="M35 48 Q31 19 58 19 Q85 20 84 46 L70 34 Q58 27 42 42Z"/>',wave:'<path d="M35 49 Q27 37 36 29 Q36 17 48 22 Q58 13 68 22 Q83 18 85 35 L80 49 L74 39 Q59 31 43 42Z"/>',bob:'<path d="M34 49 Q30 18 58 19 Q86 18 85 49 L85 76 Q77 84 73 69 L75 43 Q58 31 43 43 L44 70 Q38 83 33 73Z"/>',layer:'<path d="M35 48 Q30 18 58 19 Q86 18 85 47 L82 70 L75 60 L74 42 Q58 30 43 42 L41 66 L34 75Z"/>',gimbal:'<path d="M35 47 Q28 20 57 19 Q86 19 84 47 L80 78 L74 62 L77 42 Q58 30 43 42 L42 80 L35 69Z"/>',afro:'<path d="M33 48 Q24 38 31 30 Q29 20 41 21 Q45 12 55 19 Q65 11 73 20 Q87 19 87 31 Q94 39 84 49 L77 42 Q58 30 42 42Z"/>',mohawk:'<path d="M48 44 L49 17 L57 10 L65 18 L68 44 L74 41 L79 48 L42 48Z"/>',long:'<path d="M35 48 Q29 18 58 19 Q86 18 85 48 L84 80 Q76 89 74 72 L75 43 Q58 30 43 43 L42 76 Q36 83 34 72 Z"/>',curly:'<path d="M35 47 Q27 32 38 28 Q39 15 52 22 Q64 13 71 23 Q87 20 85 39 L80 48 L75 39 Q58 30 43 42 Z"/>',bun:'<circle cx="70" cy="24" r="12"/><path d="M36 48 Q31 18 58 19 Q80 19 82 46 L76 40 Q59 30 43 43 Z"/>',iket:'<path d="M35 47 Q31 20 58 20 Q83 20 84 47 L77 40 Q59 31 43 43 Z"/><path d="M32 35 L82 28 L86 38 L36 46 Z" fill="#f3d9a1" stroke="#80582f" stroke-width="2"/>',hijab:'<path d="M31 50 Q28 16 58 16 Q88 16 86 50 L90 78 Q72 92 43 84 L28 72 Z"/><path d="M41 47 Q42 27 58 27 Q74 27 76 47 L72 78 Q58 85 45 76 Z" fill="'+face+'"/>',cap:'<path d="M35 44 Q38 23 58 23 Q79 23 82 43Z"/><path d="M29 43 Q58 39 87 43 L83 49 Q58 46 32 49Z" fill="#3d5b48" stroke="#80582f" stroke-width="2"/>'}[a.hair]||'';let eyes=a.eyes==='smile'?'<path d="M44 53 Q49 47 54 53"/><path d="M64 53 Q69 47 74 53"/>':a.eyes==='wide'?'<ellipse cx="49" cy="52" rx="5" ry="7" fill="#fff"/><ellipse cx="68" cy="52" rx="5" ry="7" fill="#fff"/><circle cx="50" cy="53" r="3"/><circle cx="67" cy="53" r="3"/>':'<ellipse cx="49" cy="52" rx="3.5" ry="5"/><ellipse cx="68" cy="52" rx="3.5" ry="5"/><circle cx="50" cy="51" r="1.2" fill="#fff"/><circle cx="69" cy="51" r="1.2" fill="#fff"/>';let brows=a.brows==='straight'?'<path d="M43 43 L55 43 M62 43 L75 43"/>':a.brows==='arched'?'<path d="M42 44 Q49 38 56 44 M61 44 Q68 38 76 44"/>':'<path d="M43 43 Q49 39 55 43 M62 43 Q68 39 75 43"/>';let nose=a.nose==='round'?'<ellipse cx="59" cy="62" rx="3.5" ry="2.5" fill="#b97955"/>':'<circle cx="59" cy="62" r="2" fill="#b97955"/>';let mouth=a.mouth==='grin'?'<path d="M49 69 Q59 84 71 69 Q60 74 49 69 Z" fill="#8f3c42"/>':'<path d="M49 68 Q59 80 70 68" fill="none" stroke="#8f3c42" stroke-width="3" stroke-linecap="round"/>';const outfits={kaos:`<path d="M22 124 Q24 87 45 85 L74 85 Q98 90 100 140Z" fill="${cloth}"/>`,pangsi:`<path d="M22 124 Q24 87 45 85 L74 85 Q98 90 100 140Z" fill="${cloth}"/><path d="M45 87 L59 103 L74 87" fill="#fff" opacity=".82"/><path d="M27 101 L93 101" stroke="#e5c46a" stroke-width="4"/>`,jacket:`<path d="M22 124 Q24 87 45 85 L74 85 Q98 90 100 140Z" fill="${cloth}"/><path d="M45 86 L56 102 L48 140 L35 140 L40 93Z M74 86 L62 102 L70 140 L84 140 L79 93Z" fill="#dfe7eb"/>`,hoodie:`<path d="M22 124 Q24 87 45 85 L74 85 Q98 90 100 140Z" fill="${cloth}"/><path d="M42 88 Q58 72 76 88 L71 98 Q59 91 47 98Z" fill="#263a32"/>`,jas:`<path d="M22 124 Q24 87 45 85 L74 85 Q98 90 100 140Z" fill="${cloth}"/><path d="M45 86 L57 101 L49 140 L35 140 L40 93Z M74 86 L62 101 L70 140 L84 140 L79 93Z" fill="#fff"/>`,kebaya:`<path d="M22 124 Q24 87 45 85 L74 85 Q98 90 100 140Z" fill="${cloth}"/><path d="M45 87 L59 101 L74 87 L67 140 L52 140Z" fill="#f4d6df"/>`,adat:`<path d="M22 124 Q24 87 45 85 L74 85 Q98 90 100 140Z" fill="${cloth}"/><path d="M45 87 L59 103 L74 87" fill="#f2d79b"/><path d="M31 97 L87 112 M34 107 L81 121" stroke="#e7bd55" stroke-width="3"/>`};const outfit=outfits[a.outfit]||outfits.pangsi;let accessory=a.accessory==='glasses'?'<g fill="none" stroke="#37483e" stroke-width="2.5"><circle cx="49" cy="52" r="8"/><circle cx="68" cy="52" r="8"/><path d="M57 52 L60 52"/></g>':a.accessory==='flower'?'<g><circle cx="80" cy="30" r="5" fill="#fff"/><circle cx="86" cy="25" r="5" fill="#f3b6c9"/><circle cx="91" cy="31" r="5" fill="#fff"/><circle cx="85" cy="35" r="5" fill="#f3b6c9"/></g>':a.accessory==='headphones'?'<g fill="none" stroke="#5c438c" stroke-width="5"><path d="M35 52 Q35 23 59 23 Q83 23 83 52"/><rect x="31" y="49" width="8" height="17" rx="3" fill="#5c438c"/><rect x="79" y="49" width="8" height="17" rx="3" fill="#5c438c"/></g>':'';return `<svg viewBox="0 0 120 140" role="img" aria-label="Avatar Gumbara Loka" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="140" fill="${a.background}"/><circle cx="17" cy="20" r="12" fill="#fff" opacity=".35"/>${outfit}<rect x="52" y="77" width="15" height="15" rx="6" fill="${face}"/><ellipse cx="34" cy="57" rx="6" ry="9" fill="${face}"/><ellipse cx="84" cy="57" rx="6" ry="9" fill="${face}"/><path d="${head}" fill="${face}" stroke="#9b6548" stroke-width="1"/>${hairShape.includes('fill=')?hairShape:hairShape.replace('<path','<path fill="'+hair+'" stroke="#33251f" stroke-width="1.5"')}<g fill="none" stroke="#4a3024" stroke-width="2.2" stroke-linecap="round">${brows}</g><g fill="#2c2927">${eyes}</g>${nose}${mouth}${accessory}</svg>`}
function avatarDisplayMarkup(value){if(value&&value.kind==='photo'&&value.photo)return `<img class="profile-photo-avatar" src="${value.photo}" alt="Foto profil">`;if(value&&value.kind==='preset')return avatarMarkup(avatarPresets[Math.max(0,Math.min(9,Number(value.index)||0))]);if(value&&value.legacy)return avatarMarkup(value.legacy);if(value&&value.face)return avatarMarkup(value);return avatarMarkup(avatarPresets[0])}
function renderAvatarPreview(){const account=activeAccount(),saved=account?.avatar;const shown=pendingProfilePhoto?{kind:'photo',photo:pendingProfilePhoto}:(avatarSelectionChanged?{kind:'preset',index:selectedAvatarIndex}:(saved&&saved.kind==='photo'?saved:{kind:'preset',index:selectedAvatarIndex}));$('avatarPreview').innerHTML=avatarDisplayMarkup(shown);document.querySelectorAll('.avatar-option').forEach(b=>b.classList.toggle('selected',Number(b.dataset.avatarIndex)===selectedAvatarIndex&&!pendingProfilePhoto))}
function loadAvatarEditor(){const a=currentAvatar();selectedAvatarIndex=Number(a.index)||0;pendingProfilePhoto=null;avatarSelectionChanged=false;const input=$('profilePhotoUpload');if(input)input.value='';$('avatarChoices').innerHTML=avatarPresets.map((preset,i)=>`<button type="button" class="avatar-option" data-avatar-index="${i}" aria-label="Pilih avatar ${i+1}: ${preset.name}"><span class="avatar-option-art">${avatarMarkup(preset)}</span><span>${preset.name}</span></button>`).join('');document.querySelectorAll('.avatar-option').forEach(b=>b.onclick=()=>{selectedAvatarIndex=Number(b.dataset.avatarIndex);pendingProfilePhoto=null;avatarSelectionChanged=true;$('profilePhotoUpload').value='';renderAvatarPreview()});renderAvatarPreview()}
function saveAvatar(){const username=localStorage.getItem(SESSION_KEY),accounts=getAccounts(),a=accounts[username];if(!a)return; a.avatar=pendingProfilePhoto?{kind:'photo',photo:pendingProfilePhoto}:{kind:'preset',index:selectedAvatarIndex};avatarSelectionChanged=false;accounts[username]=a;localStorage.setItem(ACCOUNT_KEY,JSON.stringify(accounts));saveAccountSnapshot();$('avatarMessage').textContent='Foto/avatar berhasil disimpan pada profil akun ini.';updateAccountUI();renderAvatarPreview()}
function setupAvatarUpload(){const input=$('profilePhotoUpload');if(!input)return;input.addEventListener('change',()=>{const file=input.files&&input.files[0];if(!file)return;if(!/^image\/(png|jpeg|webp)$/.test(file.type)){input.value='';$('avatarMessage').textContent='Pilih file JPG, PNG, atau WebP.';return}if(file.size>5*1024*1024){input.value='';$('avatarMessage').textContent='Ukuran foto maksimal 5 MB.';return}const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const canvas=document.createElement('canvas'),max=480,scale=Math.min(1,max/Math.max(img.width,img.height));canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);pendingProfilePhoto=canvas.toDataURL('image/jpeg',.82);avatarSelectionChanged=false;renderAvatarPreview();$('avatarMessage').textContent='Pratinjau foto siap. Tekan “Simpan foto/avatar” untuk menerapkan.'};img.onerror=()=>{$('avatarMessage').textContent='Foto tidak dapat dibaca. Coba file gambar lain.'};img.src=reader.result};reader.readAsDataURL(file)})}
function showBadgePopup(name,icon,description){$('badgePopupIcon').textContent=icon||'🏅';$('badgePopupTitle').textContent=name||'Lencana anyar!';$('badgePopupText').textContent=description||'Pencapaianmu layak dirayakan.';$('badgePopup').classList.remove('hidden')}
function closeBadgePopup(){$('badgePopup').classList.add('hidden')}
function openSettings(){hideAll();$('settings').classList.remove('hidden');if(localStorage.getItem('glMusic')!=='off')ensureMusic(false,activeRegionContext);loadAvatarEditor();if($('settingsLanguageSelect'))$('settingsLanguageSelect').value=currentLang();$('themeSelect').value=localStorage.getItem('glTheme')||'light';if($('reminderToggle'))$('reminderToggle').value=localStorage.getItem('glReminder')||'off';$('musicToggle').value=localStorage.getItem('glMusic')||'on';$('musicVolume').value=localStorage.getItem('glMusicVolume')||35;$('volumeValue').textContent=$('musicVolume').value+'%';const a=activeAccount();$('profileFullName').value=a?.fullName||a?.username||'';$('profileDisplayName').value=a?.displayName||'';$('profileEmail').value=a?.email||'';$('profileCurrentPassword').value='';$('profileNewPassword').value='';$('profileMessage').textContent='';applyLanguage(currentLang())}
function savePlayerSettings(){if($('settingsLanguageSelect'))applyLanguage($('settingsLanguageSelect').value);localStorage.setItem('glTheme',$('themeSelect').value);if($('reminderToggle')){const rem=$('reminderToggle').value;localStorage.setItem('glReminder',rem);if(rem==='on'&&'Notification' in window){Notification.requestPermission().then(permission=>{if(permission==='granted')new Notification('Gumbara Loka',{body:'Hayu, teraskeun petualangan Basa Sunda sareng Loka!'});else alert(currentLang()==='su'?'Idin notifikasi acan dipasihkeun. Aktipkeun dina pangaturan situs browser.':'Izin notifikasi belum diberikan. Aktifkan dari pengaturan situs di browser.');});}}applyTheme($('themeSelect').value);localStorage.setItem('glMusic',$('musicToggle').value);localStorage.setItem('glMusicVolume',$('musicVolume').value);setMusicVolume(Number($('musicVolume').value)/100);setMusicEnabled($('musicToggle').value==='on');showHome()}
$('musicVolume').addEventListener('input',()=>{$('volumeValue').textContent=$('musicVolume').value+'%';setMusicVolume(Number($('musicVolume').value)/100)});$('themeSelect').addEventListener('change',()=>applyTheme($('themeSelect').value));
/* Musik prosedural orisinal: tiap wilayah punya tempo, motif, dan warna bunyi berbeda.
   Ini bukan rekaman/aransemen lagu Sabilulungan atau Bambung Hideung. */
// 5 Wilayah x 5 Trek Instrumen Sunda = 25 komposisi dengan transisi crossfade halus
const regionPlaylists=[
 // 0: Desa Wening (Pelog Degung, damai, pagi hari)
 [
  {title:'Isuk di Saung',scale:[0,1,5,7,8],bpm:92,lead:'sine',pluck:'triangle',bell:'sine',bass:130.8,melody:[0,2,4,2,3,1,2,0, 4,3,2,1,2,3,4,2, 2,4,5,4,3,2,1,0, 1,2,3,4,2,1,0,2],kendang:[1,0,0,2,0,1,0,2]},
  {title:'Galengan Sawah',scale:[0,1,5,7,8],bpm:98,lead:'triangle',pluck:'sine',bell:'triangle',bass:146.8,melody:[4,3,2,4,5,4,3,2, 1,2,3,1,0,1,2,0, 0,2,3,4,3,2,1,2, 4,2,1,0,2,1,0,0],kendang:[1,0,2,0,1,0,2,0]},
  {title:'Cinyusu Wening',scale:[0,1,5,7,10],bpm:88,lead:'sine',pluck:'sine',bell:'sine',bass:123.5,melody:[0,1,2,4,3,2,1,0, 2,3,4,5,4,3,2,1, 4,2,3,1,2,0,1,2, 3,2,1,0,1,2,1,0],kendang:[1,0,0,0,2,0,0,1]},
  {title:'Angin Pasir',scale:[0,2,5,7,9],bpm:96,lead:'sine',pluck:'triangle',bell:'sine',bass:138.6,melody:[2,3,4,2,1,0,1,2, 4,5,4,3,2,1,0,2, 0,2,4,3,2,1,2,3, 4,3,2,1,0,2,1,0],kendang:[1,0,0,2,1,0,2,0]},
  {title:'Soré di Lembur',scale:[0,1,5,7,8],bpm:90,lead:'triangle',pluck:'sine',bell:'sine',bass:130.8,melody:[5,4,3,2,4,3,2,1, 2,3,4,2,1,0,1,2, 0,1,2,3,4,3,2,0, 3,2,1,0,2,1,0,0],kendang:[1,0,2,0,0,1,0,2]}
 ],
 // 1: Lembur Pamingpin (Saléndro, berwibawa, penuh semangat)
 [
  {title:'Balé Pupuh',scale:[0,2,5,7,9],bpm:108,lead:'triangle',pluck:'triangle',bell:'sine',bass:146.8,melody:[0,2,3,4,3,2,0,2, 4,3,2,1,0,2,3,4, 4,5,4,3,2,3,4,2, 1,2,3,4,3,2,1,0],kendang:[1,0,2,1,0,2,1,2]},
  {title:'Sora Kacapi Agung',scale:[0,2,4,7,9],bpm:112,lead:'sine',pluck:'triangle',bell:'triangle',bass:164.8,melody:[4,4,3,2,4,3,2,0, 2,3,4,5,4,3,2,1, 0,3,2,4,1,3,2,0, 3,4,2,3,1,2,0,2],kendang:[1,2,0,1,2,0,1,2]},
  {title:'Léngkah Pamingpin',scale:[0,2,5,7,9],bpm:116,lead:'triangle',pluck:'sine',bell:'sine',bass:146.8,melody:[0,4,3,2,0,3,2,1, 2,4,5,4,3,2,1,0, 5,4,3,2,3,4,2,0, 1,2,3,4,5,4,2,0],kendang:[1,0,2,1,1,0,2,2]},
  {title:'Gema Sekar Ageung',scale:[0,2,5,7,10],bpm:104,lead:'sine',pluck:'triangle',bell:'sine',bass:138.6,melody:[2,4,3,2,1,2,3,4, 5,4,2,3,1,2,0,1, 0,2,3,4,5,4,3,2, 4,2,3,1,2,0,1,0],kendang:[1,0,2,0,1,2,0,2]},
  {title:'Tembang Wewengkon',scale:[0,2,5,7,9],bpm:110,lead:'triangle',pluck:'triangle',bell:'sine',bass:146.8,melody:[3,4,5,4,3,2,1,2, 0,2,3,4,2,3,1,0, 4,3,2,4,5,4,2,1, 2,3,4,2,1,0,2,0],kendang:[1,0,2,1,0,1,2,0]}
 ],
 // 2: Talaga Wening Asri (Sorog, lembut, mengalir seperti riak air)
 [
  {title:'Riak Cai Talaga',scale:[0,1,5,7,10],bpm:86,lead:'sine',pluck:'sine',bell:'sine',bass:123.5,melody:[0,2,4,3,2,4,3,1, 0,1,2,4,3,2,1,0, 2,3,4,5,4,3,2,1, 3,2,1,0,2,3,2,0],kendang:[1,0,0,0,2,0,0,1]},
  {title:'Parahu Dermaga',scale:[0,1,4,7,8],bpm:90,lead:'sine',pluck:'triangle',bell:'sine',bass:130.8,melody:[4,3,2,1,2,3,4,2, 1,2,0,1,2,3,4,3, 0,4,3,2,1,3,2,0, 2,1,3,2,1,0,2,0],kendang:[1,0,0,2,0,0,1,0]},
  {title:'Suling Tepi Situ',scale:[0,1,5,7,10],bpm:84,lead:'sine',pluck:'sine',bell:'sine',bass:116.5,melody:[2,4,5,4,2,3,1,0, 1,2,4,3,2,1,0,2, 4,5,4,3,2,4,2,1, 0,2,3,2,1,0,1,0],kendang:[1,0,0,0,0,2,0,1]},
  {title:'Kembang Taman Cai',scale:[0,1,5,7,8],bpm:92,lead:'triangle',pluck:'sine',bell:'sine',bass:130.8,melody:[0,1,3,4,3,1,2,0, 2,4,3,2,1,0,1,2, 3,4,5,4,2,3,1,0, 2,1,0,2,1,0,0,0],kendang:[1,0,2,0,0,0,2,0]},
  {title:'Halimun Isuk',scale:[0,1,5,7,10],bpm:88,lead:'sine',pluck:'sine',bell:'triangle',bass:123.5,melody:[5,4,2,3,1,2,0,1, 2,3,4,2,3,1,2,0, 0,2,4,5,4,2,3,1, 2,0,1,2,1,0,0,0],kendang:[1,0,0,1,0,2,0,0]}
 ],
 // 3: Lembur Larasati (Madenda, hangat, nuansa panggung lentera)
 [
  {title:'Lentera Panggung',scale:[0,1,4,7,8],bpm:102,lead:'triangle',pluck:'sine',bell:'sine',bass:138.6,melody:[0,1,2,4,3,2,1,2, 4,3,2,1,0,1,2,3, 3,4,5,4,2,3,1,2, 0,2,3,4,3,2,1,0],kendang:[1,0,2,0,1,2,0,2]},
  {title:'Haleuang Kinanti',scale:[0,1,5,7,8],bpm:96,lead:'sine',pluck:'triangle',bell:'sine',bass:130.8,melody:[2,1,0,2,3,4,2,1, 4,2,3,1,2,0,1,2, 4,3,2,4,3,1,2,0, 1,2,3,2,1,0,1,0],kendang:[1,0,0,2,1,0,2,0]},
  {title:'Gema Durma Lembur',scale:[0,2,4,7,9],bpm:112,lead:'triangle',pluck:'triangle',bell:'triangle',bass:146.8,melody:[0,2,4,4,3,2,1,2, 4,5,4,2,3,2,0,2, 2,4,5,6,5,4,2,3, 4,3,2,1,2,0,1,0],kendang:[1,2,0,1,2,1,0,2]},
  {title:'Asih Indung Peuting',scale:[0,1,4,7,8],bpm:90,lead:'sine',pluck:'sine',bell:'sine',bass:123.5,melody:[4,2,3,1,0,1,2,3, 4,5,4,3,2,1,0,1, 2,3,4,2,1,3,2,0, 1,2,0,1,2,1,0,0],kendang:[1,0,0,0,2,0,1,0]},
  {title:'Rukun Sauyunan',scale:[0,2,5,7,9],bpm:106,lead:'triangle',pluck:'sine',bell:'sine',bass:138.6,melody:[0,3,2,4,3,2,1,0, 2,4,5,4,2,3,1,2, 4,3,2,1,2,3,4,5, 4,2,3,1,0,2,1,0],kendang:[1,0,2,0,1,0,2,2]}
 ],
 // 4: Leuweung Pangaweruh (Petualangan puncak & pasanggiri jawara)
 [
  {title:'Gerbang Pangaweruh',scale:[0,2,4,7,9],bpm:118,lead:'triangle',pluck:'triangle',bell:'triangle',bass:164.8,melody:[0,2,4,5,4,2,3,4, 5,4,3,2,4,3,2,0, 4,5,6,5,4,3,4,2, 3,4,5,4,2,3,4,5],kendang:[1,2,1,0,1,2,1,2]},
  {title:'Duel Pasanggiri',scale:[0,2,5,7,9],bpm:124,lead:'triangle',pluck:'sawtooth',bell:'triangle',bass:174.6,melody:[0,4,2,5,3,4,2,0, 2,3,4,5,6,5,4,2, 5,4,2,4,3,2,1,2, 4,5,4,3,2,1,2,0],kendang:[1,2,1,2,0,1,2,2]},
  {title:'Lagu Para Pujangga',scale:[0,1,5,7,8],bpm:108,lead:'sine',pluck:'triangle',bell:'sine',bass:146.8,melody:[4,3,2,4,5,4,2,1, 0,2,3,4,5,4,3,2, 3,4,5,6,5,3,2,1, 2,4,3,2,1,0,2,0],kendang:[1,0,2,1,0,2,1,0]},
  {title:'Tapak Mahaguru',scale:[0,2,4,7,11],bpm:120,lead:'triangle',pluck:'triangle',bell:'sine',bass:164.8,melody:[0,2,4,6,5,4,2,3, 4,5,6,5,4,2,1,0, 2,4,5,4,3,2,4,5, 6,5,4,2,3,2,1,0],kendang:[1,2,0,1,1,2,0,2]},
  {title:'Puncak Jawara Loka',scale:[0,2,4,7,9],bpm:126,lead:'triangle',pluck:'triangle',bell:'triangle',bass:164.8,melody:[4,5,6,5,4,2,4,5, 6,5,4,3,2,4,5,6, 5,4,3,2,4,5,4,2, 0,2,4,5,6,5,4,0],kendang:[1,2,1,2,1,2,1,2]}
 ]
];
const REGION_AUDIO_TRACKS=[
 [{title:'Pupuh Sinom',src:'./assets/music/pupuh-sinom.mp3'},{title:'Pupuh Dangdanggula',src:'./assets/music/pupuh-dangdanggula.mp3'}],
 [{title:'Pupuh Dangdanggula',src:'./assets/music/pupuh-dangdanggula.mp3'},{title:'Pupuh Sinom',src:'./assets/music/pupuh-sinom.mp3'}],
 [{title:'Pupuh Jurudemung',src:'./assets/music/pupuh-jurudemung.mp3'},{title:'Pupuh Mijil',src:'./assets/music/pupuh-mijil.mp3'}],
 [{title:'Pupuh Mijil',src:'./assets/music/pupuh-mijil.mp3'},{title:'Pupuh Durma',src:'./assets/music/pupuh-durma.mp3'}],
 [{title:'Pupuh Durma',src:'./assets/music/pupuh-durma.mp3'},{title:'Pupuh Pangkur',src:'./assets/music/pupuh-pangkur.mp3'}]
];
let activeMusicNodes=[],musicRegion=-1,musicTrackIdx=0,musicMasterGain=null,musicBusFilter=null,musicDelayNode=null,musicDelayGain=null,noiseBuffer=null,musicSwitchTimer=null,customMusicPlayer=null,activeRegionContext=0;
let activeBgmDeck=null,activeBgmSrc='',bgmTrackIdxByRegion=[0,0,0,0,0],bgmFallbackSynth=false,bgmGestureBound=false;
const bgmFadeTimers=new WeakMap();
function getMusicTargetVolume(){
 return Math.max(0,Math.min(1,Number(localStorage.getItem('glMusicVolume')||35)/100));
}
function clearAudioFade(audio){
 if(!audio)return;
 const t=bgmFadeTimers.get(audio);
 if(t){clearInterval(t);bgmFadeTimers.delete(audio)}
}
function fadeAudioElement(audio,fromVol,toVol,durationMs=1100,onDone=null){
 if(!audio){if(onDone)onDone();return}
 clearAudioFade(audio);
 const start=Math.max(0,Math.min(1,fromVol)),end=Math.max(0,Math.min(1,toVol));
 if(durationMs<=30){
  try{audio.volume=end}catch(e){}
  if(onDone)onDone();
  return;
 }
 const stepMs=40,steps=Math.max(1,Math.round(durationMs/stepMs));
 let step=0;
 try{audio.volume=start}catch(e){}
 const id=setInterval(()=>{
  step++;
  const p=Math.min(1,step/steps);
  const eased=p<0.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
  try{audio.volume=Math.max(0,Math.min(1,start+(end-start)*eased))}catch(e){}
  if(step>=steps){
   clearAudioFade(audio);
   if(onDone)onDone();
  }
 },stepMs);
 bgmFadeTimers.set(audio,id);
}
function bindMusicGestureUnlock(){
 if(bgmGestureBound||typeof document==='undefined')return;
 bgmGestureBound=true;
 const unlock=()=>{
  bgmGestureBound=false;
  document.removeEventListener('pointerdown',unlock,true);
  document.removeEventListener('keydown',unlock,true);
  if(localStorage.getItem('glMusic')!=='off')ensureMusic(false,activeRegionContext);
 };
 document.addEventListener('pointerdown',unlock,true);
 document.addEventListener('keydown',unlock,true);
}
function stopSynthMusic(fade=true){
 clearTimeout(musicSwitchTimer);musicSwitchTimer=null;
 if(musicTimer){clearInterval(musicTimer);musicTimer=null}
 if(audioCtx&&musicMasterGain){
  const now=audioCtx.currentTime;
  try{musicMasterGain.gain.cancelScheduledValues(now);musicMasterGain.gain.setTargetAtTime(0.0001,now,fade?.14:.01)}catch(e){}
 }
 if(audioCtx){
  const now=audioCtx.currentTime;
  activeMusicNodes.forEach(n=>{try{if(n.gain&&fade){n.gain.gain.cancelScheduledValues(now);n.gain.gain.setTargetAtTime(0.0001,now,.1)}n.osc.stop(now+(fade?.25:0))}catch(e){}});
 }
 activeMusicNodes=[];
}
function currentPlayRegion(){
 if($('lesson')&&!$('lesson').classList.contains('hidden'))return regionForLevel(current);
 if($('homeView')&&!$('homeView').classList.contains('hidden'))return regionShown;
 return Math.max(0,Math.min(4,Number.isInteger(activeRegionContext)?activeRegionContext:regionForLevel(unlocked)));
}
function ensureMusicBus(){
 if(!audioCtx)return;
 if(!musicMasterGain){
  musicMasterGain=audioCtx.createGain();
  musicMasterGain.gain.value=0.001;
  musicBusFilter=audioCtx.createBiquadFilter();
  musicBusFilter.type='lowpass';
  musicBusFilter.frequency.value=1550;
  musicDelayNode=audioCtx.createDelay(0.5);
  musicDelayNode.delayTime.value=0.24;
  musicDelayGain=audioCtx.createGain();
  musicDelayGain.gain.value=0.22;
  musicMasterGain.connect(musicBusFilter);
  musicBusFilter.connect(audioCtx.destination);
  musicBusFilter.connect(musicDelayNode);
  musicDelayNode.connect(musicDelayGain);
  musicDelayGain.connect(musicBusFilter);
 }
 if(!noiseBuffer){
  const len=Math.floor(audioCtx.sampleRate*0.09);
  noiseBuffer=audioCtx.createBuffer(1,len,audioCtx.sampleRate);
  const d=noiseBuffer.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(len*0.28));
 }
}
function stopMusic(fade=true){
 stopSynthMusic(fade);
 if(customMusicPlayer){
  const oldCustom=customMusicPlayer;
  customMusicPlayer=null;
  fadeAudioElement(oldCustom,oldCustom.volume||getMusicTargetVolume(),0,fade?500:0,()=>{try{oldCustom.pause();oldCustom.currentTime=0}catch(e){}});
 }
 if(activeBgmDeck){
  const oldDeck=activeBgmDeck;
  activeBgmDeck=null;activeBgmSrc='';
  fadeAudioElement(oldDeck,oldDeck.volume||getMusicTargetVolume(),0,fade?550:0,()=>{try{oldDeck.pause();oldDeck.currentTime=0}catch(e){}});
 }
 musicRegion=-1;
}
function playWarmVoice(freq,peak,duration,attack=.032,harmonic=.22,detune=0){
 if(!audioCtx||!musicMasterGain)return;
 const now=audioCtx.currentTime;
 const osc=audioCtx.createOscillator(),g=audioCtx.createGain();
 osc.type='sine';osc.frequency.setValueAtTime(Math.max(45,freq),now);osc.detune.value=detune;
 g.gain.setValueAtTime(.0001,now);
 g.gain.linearRampToValueAtTime(Math.max(.0001,peak),now+attack);
 g.gain.exponentialRampToValueAtTime(.0001,now+duration);
 osc.connect(g);g.connect(musicMasterGain);
 osc.start(now);osc.stop(now+duration+.05);
 const item={osc,gain:g};activeMusicNodes.push(item);
 osc.onended=()=>{activeMusicNodes=activeMusicNodes.filter(x=>x!==item)};
 if(harmonic>0){
  const o2=audioCtx.createOscillator(),g2=audioCtx.createGain();
  o2.type='triangle';o2.frequency.setValueAtTime(Math.max(90,freq*2),now);
  g2.gain.setValueAtTime(.0001,now);
  g2.gain.linearRampToValueAtTime(Math.max(.0001,peak*harmonic),now+attack*.8);
  g2.gain.exponentialRampToValueAtTime(.0001,now+duration*.65);
  o2.connect(g2);g2.connect(musicMasterGain);
  o2.start(now);o2.stop(now+duration*.7+.04);
 }
}
function playSoftBrush(vol,highpassHz=3400){
 if(!audioCtx||!musicMasterGain||!noiseBuffer)return;
 const now=audioCtx.currentTime,src=audioCtx.createBufferSource(),f=audioCtx.createBiquadFilter(),g=audioCtx.createGain();
 src.buffer=noiseBuffer;f.type='bandpass';f.frequency.value=highpassHz;f.Q.value=1.4;
 g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(Math.max(.0001,vol),now+.008);g.gain.exponentialRampToValueAtTime(.0001,now+.075);
 src.connect(f);f.connect(g);g.connect(musicMasterGain);src.start(now);
}
function playSoftKick(vol){
 if(!audioCtx||!musicMasterGain)return;
 const now=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain();
 o.type='sine';o.frequency.setValueAtTime(115,now);o.frequency.exponentialRampToValueAtTime(48,now+.11);
 g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(Math.max(.0001,vol),now+.01);g.gain.exponentialRampToValueAtTime(.0001,now+.15);
 o.connect(g);g.connect(musicMasterGain);o.start(now);o.stop(now+.17);
}
function ensureMusic(force=false,explicitRegion=null,nextTrack=false){
 if(localStorage.getItem('glMusic')==='off'){stopMusic(true);return}
 const region=explicitRegion!==null?Math.max(0,Math.min(4,explicitRegion)):currentPlayRegion();
 activeRegionContext=region;
 const customMusic=JSON.parse(localStorage.getItem('glCustomRegionMusic')||'{}')[region];
 if(customMusic){
  if(customMusicPlayer&&!force&&customMusicPlayer.src===customMusic){
   if(customMusicPlayer.paused)customMusicPlayer.play().catch(()=>bindMusicGestureUnlock());
   return;
  }
  stopMusic(true);
  const deck=new Audio(customMusic);
  deck.loop=true;deck.volume=0;
  customMusicPlayer=deck;musicRegion=region;
  const playRes=deck.play();
  const onStart=()=>fadeAudioElement(deck,0,getMusicTargetVolume(),800);
  if(playRes&&typeof playRes.then==='function'){playRes.then(onStart).catch(()=>bindMusicGestureUnlock())}else{onStart()}
  return;
 }
 if(!bgmFallbackSynth&&typeof Audio!=='undefined'){
  const tracks=REGION_AUDIO_TRACKS[region]||REGION_AUDIO_TRACKS[0];
  if(nextTrack){bgmTrackIdxByRegion[region]=(bgmTrackIdxByRegion[region]+1)%tracks.length}
  const track=tracks[bgmTrackIdxByRegion[region]%tracks.length];
  if(activeBgmDeck&&musicRegion===region&&activeBgmSrc===track.src&&!force&&!nextTrack){
   if(activeBgmDeck.paused){
    const r=activeBgmDeck.play();
    if(r&&typeof r.then==='function')r.then(()=>fadeAudioElement(activeBgmDeck,activeBgmDeck.volume||0,getMusicTargetVolume(),600)).catch(()=>bindMusicGestureUnlock());
   }
   return;
  }
  if(customMusicPlayer){
   const oldCustom=customMusicPlayer;customMusicPlayer=null;
   fadeAudioElement(oldCustom,oldCustom.volume||getMusicTargetVolume(),0,700,()=>{try{oldCustom.pause();oldCustom.currentTime=0}catch(e){}});
  }
  stopSynthMusic(true);
  const prevDeck=activeBgmDeck;
  const nextDeck=new Audio(track.src);
  nextDeck.preload='auto';
  nextDeck.volume=0;
  activeBgmDeck=nextDeck;
  activeBgmSrc=track.src;
  musicRegion=region;
  nextDeck.onended=()=>{
   if(activeBgmDeck===nextDeck&&localStorage.getItem('glMusic')!=='off'){
    ensureMusic(true,activeRegionContext,true);
   }
  };
  nextDeck.onerror=()=>{
   if(activeBgmDeck!==nextDeck)return;
   if(nextDeck.error&&nextDeck.error.code===1)return;
   clearAudioFade(nextDeck);
   activeBgmDeck=null;activeBgmSrc='';
   console.warn('Gagal memuat file musik Pupuh:', track.src);
  };
  const onStarted=()=>{
   if(activeBgmDeck!==nextDeck)return;
   fadeAudioElement(nextDeck,0,getMusicTargetVolume(),1150);
   if(prevDeck&&prevDeck!==nextDeck){
    fadeAudioElement(prevDeck,prevDeck.volume||getMusicTargetVolume(),0,1150,()=>{try{prevDeck.pause();prevDeck.currentTime=0}catch(e){}});
   }
  };
  const playPromise=nextDeck.play();
  if(playPromise&&typeof playPromise.then==='function'){
   playPromise.then(onStarted).catch(()=>{
    if(prevDeck&&prevDeck!==nextDeck){
     fadeAudioElement(prevDeck,prevDeck.volume||0,0,300,()=>{try{prevDeck.pause();prevDeck.currentTime=0}catch(e){}});
    }
    bindMusicGestureUnlock();
   });
  }else{
   onStarted();
  }
  return;
 }
 if(!audioCtx){try{audioCtx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}}
 if(audioCtx.state==='suspended')audioCtx.resume();
 ensureMusicBus();
 if(musicTimer&&musicRegion===region&&!force&&!nextTrack)return;
 const playlist=regionPlaylists[region]||regionPlaylists[0];
 if(nextTrack){musicTrackIdx=(musicTrackIdx+1)%playlist.length}
 else if(musicRegion!==region){musicTrackIdx=0}
 const startTrack=()=>{
  if(localStorage.getItem('glMusic')==='off')return;
  if(musicTimer){clearInterval(musicTimer);musicTimer=null}
  musicRegion=region;
  const track=playlist[musicTrackIdx%playlist.length];
  const tempoScale=Math.max(.75,Math.min(1.3,Number(localStorage.getItem('glDevTempo')||94)/94));
  const beatMs=60000/(track.bpm*tempoScale)/2;
  const vol=()=>getMusicTargetVolume();
  const noteFreq=(base,deg)=>{const len=track.scale.length,oct=Math.floor(deg/len),semi=track.scale[((deg%len)+len)%len];return base*Math.pow(2,(semi+oct*12)/12)};
  const now=audioCtx.currentTime;
  musicMasterGain.gain.cancelScheduledValues(now);
  musicMasterGain.gain.setValueAtTime(Math.max(0.001,musicMasterGain.gain.value),now);
  musicMasterGain.gain.linearRampToValueAtTime(1.0,now+0.8);
  let step=0;const totalSteps=64;
  const chordRoots=[0,3,2,4];
  const play=()=>{
   if(!audioCtx||localStorage.getItem('glMusic')==='off'){stopMusic(true);return}
   if(step>=totalSteps){ensureMusic(true,region,true);return}
   const v=vol(),base=Number(localStorage.getItem('glDevPitch')||262);
   const mPos=step%track.melody.length,deg=track.melody[mPos];
   const bar=Math.floor(step/8)%4,root=chordRoots[bar];
   if(step%8===0||step%8===4){
    const padVol=v*(step%8===0?.032:.022);
    playWarmVoice(noteFreq(base,root),padVol,.95,.05,.12,-2);
    playWarmVoice(noteFreq(base,root+2),padVol*.85,.9,.06,.08,3);
    playWarmVoice(noteFreq(base,root+4),padVol*.7,.85,.07,.06,0);
   }
   if(step%2===0){
    const bassDeg=step%8===0?root:step%8===2?root+2:step%8===4?root+4:root+2;
    playWarmVoice(noteFreq(base*.5,bassDeg),v*.052,.26,.018,.08,0);
   }
   if(mPos%4!==3&&(step%2===0||mPos%8===5)){
    const melFreq=noteFreq(base*2,deg);
    playWarmVoice(melFreq,v*.036,.42,.026,.18,mPos%2===0?2:-2);
   }
   if(step%4===0)playSoftKick(v*.055);
   if(step%2===1)playSoftBrush(v*.014,3200+region*250);
   step++;
  };
  play();
  musicTimer=setInterval(play,beatMs);
 };
 if(musicTimer&&audioCtx&&musicMasterGain){
  const now=audioCtx.currentTime;
  musicMasterGain.gain.cancelScheduledValues(now);
  musicMasterGain.gain.setTargetAtTime(0.001,now,0.16);
  clearInterval(musicTimer);musicTimer=null;
  clearTimeout(musicSwitchTimer);
  musicSwitchTimer=setTimeout(startTrack,440);
 }else{
  startTrack();
 }
}
function setMusicEnabled(on){if(!on)stopMusic(true);else ensureMusic(false,activeRegionContext)}
function setMusicVolume(v){
 const clamped=Math.max(0,Math.min(1,v));
 localStorage.setItem('glMusicVolume',String(Math.round(clamped*100)));
 if(activeBgmDeck){clearAudioFade(activeBgmDeck);try{activeBgmDeck.volume=clamped}catch(e){}}
 if(customMusicPlayer){clearAudioFade(customMusicPlayer);try{customMusicPlayer.volume=clamped}catch(e){}}
}
function renderPlayersDashboard(){const accounts=getAccounts(),list=Object.values(accounts).sort((a,b)=>new Date(b.lastSeen||b.createdAt)-new Date(a.lastSeen||a.createdAt));if(!list.length){$('playersDashboard').innerHTML='<p class="small">Belum ada akun pemain di browser ini.</p>';return}$('playersDashboard').innerHTML='<table style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th style="text-align:left;padding:7px;border-bottom:1px solid #dbe6d4">Pemain</th><th style="text-align:left;padding:7px;border-bottom:1px solid #dbe6d4">Email</th><th style="padding:7px;border-bottom:1px solid #dbe6d4">XP</th><th style="padding:7px;border-bottom:1px solid #dbe6d4">Level selesai</th><th style="padding:7px;border-bottom:1px solid #dbe6d4">Hadiah</th><th style="text-align:left;padding:7px;border-bottom:1px solid #dbe6d4">Terakhir aktif</th><th style="text-align:left;padding:7px;border-bottom:1px solid #dbe6d4">Aksi</th></tr></thead><tbody>'+list.map(a=>{const d=a.data||{},summary=a.summary||{xp:Number(d.gumbaraXP||0),completed:(()=>{try{return JSON.parse(d.glCompleted||'[]').length}catch(e){return 0}})(),unlocked:Number(d.glUnlocked||0)+1,rewards:(()=>{try{return JSON.parse(d.glRewards||'[]').length}catch(e){return 0}})()};return `<tr data-player-user="${a.username}" tabindex="0" role="button" title="Klik untuk melihat detail progres pemain" style="cursor:pointer"><td style="padding:7px;border-bottom:1px solid #edf1e9">${a.fullName||a.username}<br><span class="small">Nama tampilan: ${a.displayName||a.fullName||a.username} · Klik untuk detail</span></td><td style="padding:7px;border-bottom:1px solid #edf1e9">${a.email||'—'}</td><td style="text-align:center;padding:7px;border-bottom:1px solid #edf1e9">${summary.xp||0}</td><td style="text-align:center;padding:7px;border-bottom:1px solid #edf1e9">${summary.completed||0}</td><td style="text-align:center;padding:7px;border-bottom:1px solid #edf1e9">${summary.rewards||0}</td><td style="padding:7px;border-bottom:1px solid #edf1e9">${a.lastSeen?new Date(a.lastSeen).toLocaleString('id-ID'):'Belum ada'}</td><td style="padding:7px;border-bottom:1px solid #edf1e9"><button type="button" data-delete-user="${a.username}" style="background:#b83f36;color:white;border:0;border-radius:7px;padding:6px 8px;cursor:pointer">Hapus</button></td></tr>`}).join('')+'</tbody></table><p class="small">Pilih satu baris pemain untuk melihat rincian progres.</p>';document.querySelectorAll('[data-player-user]').forEach(row=>{const open=()=>showPlayerDetail(row.dataset.playerUser);row.onclick=open;row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});document.querySelectorAll('[data-delete-user]').forEach(btn=>btn.onclick=e=>{e.stopPropagation();deletePlayerAccount(btn.dataset.deleteUser)})}
function renderPlayersDashboardWithStats(){renderPlayersDashboard();renderDeveloperAnalytics()}
function showPlayerDetail(username){const a=getAccounts()[username];const box=$('playerDetail');if(!a||!box)return;const d=a.data||{},completedList=(()=>{try{return JSON.parse(d.glCompleted||'[]').map(n=>Number(n)+1)}catch(e){return []}})(),rewardsList=(()=>{try{return JSON.parse(d.glRewards||'[]')}catch(e){return []}})();box.classList.remove('hidden');box.innerHTML=`<h3>Detail pemain: ${a.fullName||a.username}</h3><p class="small">Nama lengkap: ${a.fullName||a.username} · Nama tampilan: ${a.displayName||a.fullName||a.username} · Email: ${a.email||'—'} · ID akun: @${a.username}</p><p><strong>XP:</strong> ${Number(d.gumbaraXP||0)} · <strong>Level terbuka:</strong> ${Number(d.glUnlocked||0)+1} · <strong>Level selesai:</strong> ${completedList.length}/50</p><p><strong>Level yang selesai:</strong> ${completedList.length?completedList.join(', '):'Belum ada'}</p><p><strong>Hadiah tersimpan:</strong> ${rewardsList.length}</p><p class="small">Terdaftar: ${a.createdAt?new Date(a.createdAt).toLocaleString('id-ID'):'—'} · Terakhir aktif: ${a.lastSeen?new Date(a.lastSeen).toLocaleString('id-ID'):'—'}</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="secondary" id="closePlayerDetail" style="flex:1">Tutup detail</button><button class="primary" id="deletePlayerAccount" style="flex:1;background:#b83f36;box-shadow:0 3px 0 #76251f">Hapus akun pemain</button></div><p class="small">Menghapus akun akan menghapus akun dan progres yang tersimpan di browser ini. Penghapusan tidak menjangkau perangkat lain.</p>`;$('closePlayerDetail').onclick=()=>box.classList.add('hidden');$('deletePlayerAccount').onclick=()=>deletePlayerAccount(username)}
function deletePlayerAccount(username){const accounts=getAccounts(),account=accounts[username];if(!account)return;if(!confirm(`Hapus akun @${username} beserta seluruh progres lokalnya? Tindakan ini tidak dapat dibatalkan.`))return;delete accounts[username];localStorage.setItem(ACCOUNT_KEY,JSON.stringify(accounts));const isCurrent=localStorage.getItem(SESSION_KEY)===username;if(isCurrent){localStorage.removeItem(SESSION_KEY);ACCOUNT_DATA_KEYS.forEach(k=>localStorage.removeItem(k));['glLevelEdits','glTimerDefaults','glDevTempo','glDevPitch'].forEach(k=>localStorage.removeItem(k));stopMusic(false);clearInterval(timerId);timerId=null;if(window.__glCwClock){clearInterval(window.__glCwClock);window.__glCwClock=null;}updateAccountUI();setAuthMode('login');showAuth()}$('playerDetail').classList.add('hidden');renderPlayersDashboard();alert('Akun pemain dan progres lokalnya telah dihapus.')}
$('refreshPlayersBtn').onclick=()=>{renderPlayersDashboardWithStats();$('playerDetail').classList.add('hidden');};
function openDeveloper(){window.__glDeveloperMapPreview=false;document.body.classList.add('developer-mode');document.body.classList.remove('player-mode');hideAll();$('developer').classList.remove('hidden');refreshDeveloper();renderPlayersDashboardWithStats()}
function refreshDeveloper(){if($('devThemeSelect'))$('devThemeSelect').value=localStorage.getItem('glTheme')||'light';if($('devLevelCount'))$('devLevelCount').textContent=levels.length;if($('devLevelTotal'))$('devLevelTotal').value=levelTotal;if($('devJumpLevel')){$('devJumpLevel').max=levels.length;$('devJumpLevel').value=current+1}if($('editLevel')){$('editLevel').innerHTML=levels.map((l,i)=>`<option value="${i}">${i+1}. ${l.name}</option>`).join('');$('editLevel').value=current;loadLevelEdit()}if($('devStatus'))$('devStatus').textContent=`Level aktif: ${levels.length} · Terbuka sampai level ${unlocked+1} · Selesai ${completed.length} · XP ${totalXP} · Musik Pupuh: ${activeBgmDeck?'aktif':'siap diputar'}`;if($('timerDefaults'))$('timerDefaults').innerHTML=Object.keys(defaultTimes).map(k=>`<div class="dev-row"><label>${activityNames[k]}</label><input type="number" data-time-type="${k}" min="10" max="180" value="${defaultTimes[k]}"></div>`).join('')}
function loadLevelEdit(){const l=levels[Number($('editLevel').value)||0];if(!l)return;$('editName').value=l.name;$('editScene').value=l.scene||'';$('editPrompt').value=l.prompt;$('editSource').value=l.sourceTag||'';$('editType').value=l.type||'choice';$('editTime').value=l.time||45;$('editXP').value=l.xp||0;$('editBloom').value=l.bloom||'C1, Mengingat';$('editKKO').value=l.kko||'';$('levelEditMessage').textContent=''}
const CMS_DEFAULTS={title:'Gumbara Loka',tagline:'Diajar bari ulin, mikawanoh budaya Sunda',welcomeTitle:'Wilujeng sumping!',welcomeText:'Hayu urang ngajajah dunya pangaweruh Sunda.',slogan:'Leutik lemburna, jembar pangaweruhna.',mapTitle:'Peta Petualangan',mapDescription:'Jalani misi, kumpulkan kecap, dan buka wilayah baru.',footer:'50 Level · Basa Sunda Kelas VIII (Simpay Pangajaran 3)',accent:'#34784f'};
function getCms(){try{return {...CMS_DEFAULTS,...JSON.parse(localStorage.getItem('glCms')||'{}')}}catch(e){return {...CMS_DEFAULTS}}}
function loadCmsFields(){const c=getCms();const map={cmsGameTitle:'title',cmsTagline:'tagline',cmsWelcomeTitle:'welcomeTitle',cmsWelcomeText:'welcomeText',cmsSlogan:'slogan',cmsMapTitle:'mapTitle',cmsMapDescription:'mapDescription',cmsFooter:'footer',cmsAccent:'accent'};Object.entries(map).forEach(([id,k])=>{if($(id))$(id).value=c[k]||''})}
function applyCustomMap(){const img=document.querySelector('.map-bg');if(img)img.src=mapFileForRegion(regionShown)}
function applyCms(){let raw={};try{raw=JSON.parse(localStorage.getItem('glCms')||'{}')}catch(e){}const c=getCms();applyCustomMap();document.title=(c.title||CMS_DEFAULTS.title)+', Petualangan Basa Sunda';const brand=document.querySelector('.brand h1'),tag=document.querySelector('.brand p'),wh=document.querySelector('.welcome h2'),wps=document.querySelectorAll('.welcome p'),mh=document.querySelector('.map-head h3'),md=document.querySelector('.map-head p'),foot=document.querySelector('footer');if(brand)brand.textContent=c.title;if(tag)tag.textContent=c.tagline;if(raw.welcomeTitle&&wh)wh.textContent=raw.welcomeTitle;if(raw.welcomeText&&wps[0])wps[0].textContent=raw.welcomeText;if(wps[1]){const strong=document.createElement('strong');strong.textContent=c.slogan;wps[1].replaceChildren(strong)}if(raw.mapTitle&&mh)mh.textContent=raw.mapTitle;if(raw.mapDescription&&md)md.textContent=raw.mapDescription;if(foot)foot.innerHTML='Gumbara Loka · <span id="cmsFooterText"></span>';const ft=$('cmsFooterText');if(ft)ft.textContent=c.footer;document.documentElement.style.setProperty('--green',c.accent||CMS_DEFAULTS.accent);document.documentElement.style.setProperty('--forest',c.accent||CMS_DEFAULTS.accent);}
$('cmsSaveBtn').onclick=()=>{const c={title:$('cmsGameTitle').value.trim()||CMS_DEFAULTS.title,tagline:$('cmsTagline').value.trim(),welcomeTitle:$('cmsWelcomeTitle').value.trim(),welcomeText:$('cmsWelcomeText').value.trim(),slogan:$('cmsSlogan').value.trim(),mapTitle:$('cmsMapTitle').value.trim(),mapDescription:$('cmsMapDescription').value.trim(),footer:$('cmsFooter').value.trim(),accent:$('cmsAccent').value};localStorage.setItem('glCms',JSON.stringify(c));applyCms();$('cmsMessage').textContent='Tampilan dan teks berhasil disimpan. Perubahan langsung terlihat di game ini.'};
$('cmsResetBtn').onclick=()=>{if(confirm('Pulihkan teks dan warna tampilan awal?')){localStorage.removeItem('glCms');localStorage.removeItem('glCmsLogo');loadCmsFields();applyCms();$('cmsMessage').textContent='Teks dan tampilan awal dipulihkan.'}};
$('cmsLogoFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>1200000){$('cmsMessage').textContent='Ukuran gambar maksimal 1,2 MB.';e.target.value='';return}const reader=new FileReader();reader.onload=()=>{localStorage.setItem('glCmsLogo',reader.result);applyCms();$('cmsMessage').textContent='Logo baru diterapkan di browser ini.'};reader.readAsDataURL(f)};
function exportData(){const data={version:16,cms:getCms(),profile:(()=>{const a=activeAccount();return a?{username:a.username,displayName:a.displayName}:null})(),levelTotal,levels,completed,unlocked,totalXP,words,settings:{music:localStorage.getItem('glMusic')||'on',musicVolume:localStorage.getItem('glMusicVolume')||35},edits:JSON.parse(localStorage.getItem('glLevelEdits')||'{}')};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='GumbaraLoka_data.json';a.click();URL.revokeObjectURL(url)}
const DEV_ACCOUNTS_KEY='glDeveloperAccounts',DEV_SESSION_KEY='glDeveloperSession',DEFAULT_DEV_PASSWORD='LokaDev!2026';
function getDeveloperAccounts(){let d={};try{d=JSON.parse(localStorage.getItem(DEV_ACCOUNTS_KEY)||'{}')}catch(e){}if(!Object.keys(d).length){d.admin={username:'admin',password:DEFAULT_DEV_PASSWORD,createdAt:new Date().toISOString()};localStorage.setItem(DEV_ACCOUNTS_KEY,JSON.stringify(d))}return d}
function activeDeveloper(){const id=localStorage.getItem(DEV_SESSION_KEY);return localStorage.getItem("glDeveloperWorkspace")==="1"&&id?getDeveloperAccounts()[id]||null:null}
function openDeveloper(){window.__glDeveloperMapPreview=false;document.body.classList.add('developer-mode');document.body.classList.remove('player-mode');if(!activeDeveloper()){showAuth();$('developerLoginBox').classList.remove('hidden');$('developerLoginMessage').textContent='Silakan masuk dengan akun developer.';return}hideAll();$('developer').classList.remove('hidden');refreshDeveloper();renderPlayersDashboardWithStats();renderDeveloperAccounts();loadCmsFields();loadChallengeEditor()}
function openDeveloperMap(){if(!activeDeveloper()){alert('Masuk menggunakan akun developer terlebih dahulu.');return}window.__glDeveloperMapPreview=true;regionShown=Math.max(0,Math.min(regions.length-1,regionShown));hideAll();$('homeView').classList.remove('hidden');renderHome();window.scrollTo({top:0,behavior:'smooth'})}
$('developerMapBtn').onclick=openDeveloperMap;$('mapDeveloperBackBtn').onclick=openDeveloper;
$('developerAccessBtn').onclick=()=>{$('developerLoginBox').classList.toggle('hidden');$('developerLoginMessage').textContent=''};
$('developerLoginSubmit').onclick=()=>{const id=$('developerUserInput').value.trim().toLowerCase(),pass=$('developerPassInput').value,devs=getDeveloperAccounts(),d=devs[id];if(d&&d.password===pass){localStorage.setItem(DEV_SESSION_KEY,id);localStorage.setItem('glDeveloperWorkspace','1');$('developerLoginBox').classList.add('hidden');$('developerPassInput').value='';openDeveloper()}else{$('developerLoginMessage').textContent='ID atau kata sandi developer tidak cocok.'}};
function renderDeveloperAccounts(){const devs=getDeveloperAccounts(),current=localStorage.getItem(DEV_SESSION_KEY);$('devAccountsList').innerHTML=Object.values(devs).map(d=>`<div class="dev-row"><span><strong>${escapeLeague(d.username)}</strong>${d.username===current?' <span class="badge">akun aktif</span>':''}</span><button class="tiny dev-danger" type="button" data-remove-dev="${escapeLeague(d.username)}" ${Object.keys(devs).length<=1?'disabled':''}>Hapus</button></div>`).join('');document.querySelectorAll('[data-remove-dev]').forEach(b=>b.onclick=()=>{const id=b.dataset.removeDev,all=getDeveloperAccounts();if(id===localStorage.getItem(DEV_SESSION_KEY)){alert('Tidak dapat menghapus akun developer yang sedang digunakan.');return}if(Object.keys(all).length<=1){alert('Minimal harus ada satu akun developer.');return}if(confirm('Hapus akses developer '+id+'?')){delete all[id];localStorage.setItem(DEV_ACCOUNTS_KEY,JSON.stringify(all));renderDeveloperAccounts()}})}
$('addDeveloperBtn').onclick=()=>{const id=$('newDevUsername').value.trim().toLowerCase(),pass=$('newDevPassword').value,devs=getDeveloperAccounts();if(!/^[a-z0-9_.-]{3,32}$/.test(id)){$('devAccountMessage').textContent='ID developer harus 3–32 karakter: huruf kecil, angka, titik, garis bawah, atau tanda hubung.';return}if(devs[id]){$('devAccountMessage').textContent='ID developer sudah digunakan.';return}if(pass.length<8){$('devAccountMessage').textContent='Kata sandi developer minimal 8 karakter.';return}devs[id]={username:id,password:pass,createdAt:new Date().toISOString()};localStorage.setItem(DEV_ACCOUNTS_KEY,JSON.stringify(devs));$('newDevUsername').value='';$('newDevPassword').value='';$('devAccountMessage').textContent='Akun developer baru berhasil ditambahkan.';renderDeveloperAccounts()};
$('updateDeveloperBtn').onclick=()=>{const current=localStorage.getItem(DEV_SESSION_KEY),devs=getDeveloperAccounts(),d=devs[current];if(!d){$('devAccountMessage').textContent='Sesi developer tidak ditemukan. Masuk kembali.';return}if($('changeDevCurrentPassword').value!==d.password){$('devAccountMessage').textContent='Kata sandi saat ini tidak cocok.';return}const newId=$('changeDevUsername').value.trim().toLowerCase()||current,newPass=$('changeDevNewPassword').value;if(!/^[a-z0-9_.-]{3,32}$/.test(newId)){$('devAccountMessage').textContent='ID harus 3–32 karakter: huruf kecil, angka, titik, garis bawah, atau tanda hubung.';return}if(newId!==current&&devs[newId]){$('devAccountMessage').textContent='ID developer baru sudah digunakan.';return}if(newPass&&newPass.length<8){$('devAccountMessage').textContent='Kata sandi baru minimal 8 karakter.';return}delete devs[current];d.username=newId;if(newPass)d.password=newPass;devs[newId]=d;localStorage.setItem(DEV_ACCOUNTS_KEY,JSON.stringify(devs));localStorage.setItem(DEV_SESSION_KEY,newId);$('changeDevUsername').value='';$('changeDevCurrentPassword').value='';$('changeDevNewPassword').value='';$('devAccountMessage').textContent='Akses developer berhasil diperbarui.';renderDeveloperAccounts()};

let activeLeague='global';
const LEAGUE_DIVISIONS=[
 {id:'perunggu',min:0,nameId:'Divisi Perunggu',nameSu:'Divisi Parunggu',icon:'🥉',reqId:'Otomatis masuk saat mulai bermain (0 poin)',reqSu:'Otomatis asup nalika mimiti maén (0 poin)'},
 {id:'perak',min:1000,nameId:'Divisi Perak',nameSu:'Divisi Pérak',icon:'🥈',reqId:'Capai 1.000 poin liga (sekitar tuntas Wilayah 1)',reqSu:'Hontal 1.000 poin liga (kira-kira réngsé Wewengkon 1)'},
 {id:'emas',min:3000,nameId:'Divisi Emas',nameSu:'Divisi Emas',icon:'🥇',reqId:'Capai 3.000 poin liga (Wilayah 2 sampai 3 + lencana)',reqSu:'Hontal 3.000 poin liga (Wewengkon 2 nepi ka 3 + lencana)'},
 {id:'zamrud',min:6500,nameId:'Divisi Zamrud',nameSu:'Divisi Jamrud',icon:'💎',reqId:'Capai 6.500 poin liga (Wilayah 4 + streak konsisten)',reqSu:'Hontal 6.500 poin liga (Wewengkon 4 + streak ajeg)'},
 {id:'jawara',min:11000,nameId:'Divisi Jawara Agung',nameSu:'Divisi Jawara Agung',icon:'👑',reqId:'Capai 11.000+ poin liga (penakluk 5 wilayah Gumbara Loka)',reqSu:'Hontal 11.000+ poin liga (jawara 5 wewengkon Gumbara Loka)'}
];
function leagueTierFor(score,lang){
 let idx=0;
 LEAGUE_DIVISIONS.forEach((x,i)=>{if(score>=x.min)idx=i});
 const cur=LEAGUE_DIVISIONS[idx],nxt=LEAGUE_DIVISIONS[idx+1]||null;
 const pct=nxt?Math.min(100,Math.max(0,Math.round((score-cur.min)/(nxt.min-cur.min)*100))):100;
 return {idx,name:lang==='su'?cur.nameSu:cur.nameId,icon:cur.icon,min:cur.min,nextMin:nxt?nxt.min:null,nextName:nxt?(lang==='su'?nxt.nameSu:nxt.nameId):null,pct};
}
function openLeaderboard(kind='global'){activeLeague=kind;hideAll();$('leaderboardView').classList.remove('hidden');renderLeaderboard();if(localStorage.getItem('glMusic')!=='off')ensureMusic(false,activeRegionContext)}
function renderLeaderboard(){
 const lang=currentLang(),accounts=getAccounts(),me=activeAccount(),all=Object.values(accounts).map(a=>({a,score:leagueScore(a)}));
 let list=all;
 if(activeLeague==='local'){const locality=(me?.leagueLocality||'Lokal').toLowerCase();list=all.filter(x=>(x.a.leagueLocality||'Lokal').toLowerCase()===locality)}
 else if(activeLeague==='server'){list=all.filter(x=>(x.a.serverGroup||'Wening-01')===(me?.serverGroup||'Wening-01'))}
 list.sort((a,b)=>b.score-a.score);
 const tabNames=lang==='su'?{global:'🌍 Aréna Nusantara',local:'⚔️ Divisi Wewengkon',server:'🔥 Grup Tanding'}:{global:'🌍 Arena Nusantara',local:'⚔️ Divisi Wilayah',server:'🔥 Grup Tanding'};
 document.querySelectorAll('[data-league]').forEach(b=>{b.textContent=tabNames[b.dataset.league]||b.textContent;b.className=b.dataset.league===activeLeague?'primary':'secondary';b.onclick=()=>openLeaderboard(b.dataset.league)});
 const titles=lang==='su'?{
  global:'🌍 Aréna Nusantara, sakabéh jawara anu kadaptar dina perangkat ieu',
  local:'⚔️ Divisi Wewengkon, persaingan pamaén dina wewengkon anu sarua',
  server:'🔥 Grup Tanding, kelompok tanding saimbang pikeun ngudag podium'
 }:{
  global:'🌍 Arena Nusantara, seluruh jawara yang terdaftar di perangkat ini',
  local:'⚔️ Divisi Wilayah, persaingan pemain pada wilayah yang sama',
  server:'🔥 Grup Tanding, kelompok tanding seimbang untuk merebut podium'
 };
 $('leagueDescription').textContent=titles[activeLeague]+(lang==='su'?'. Skor = XP + (jawaban leres × 5) + (streak × 10) + (lencana × 25).':'. Skor = XP + (jawaban benar × 5) + (streak × 10) + (lencana × 25).');
 const myIdx=me?list.findIndex(x=>x.a.username===me.username):-1;
 const myScore=myIdx>=0?list[myIdx].score:currentLeagueScore();
 const tier=leagueTierFor(myScore,lang);
 const rival=myIdx>0?list[myIdx-1]:null;
 const gapMsg=rival?(lang==='su'?`${Math.max(1,rival.score-myScore+1)} poin deui pikeun nyusul ${escapeLeague(rival.a.displayName||rival.a.username)} (#${myIdx})`:`Butuh ${Math.max(1,rival.score-myScore+1)} poin lagi untuk menyalip ${escapeLeague(rival.a.displayName||rival.a.username)} (#${myIdx})`):(myIdx===0?(lang==='su'?'Anjeun keur mingpin puncak klasemén! Pertahankeun!':'Kamu sedang memimpin puncak klasemen! Pertahankan!'):(lang==='su'?'Asup akun pikeun milu ngudag puncak klasemén!':'Masuk akun untuk ikut bersaing di klasemen!'));
 const divProgMsg=tier.nextMin?(lang==='su'?`${myScore.toLocaleString('id-ID')} / ${tier.nextMin.toLocaleString('id-ID')} poin ka ${tier.nextName} (${Math.max(0,tier.nextMin-myScore).toLocaleString('id-ID')} poin deui)`:`${myScore.toLocaleString('id-ID')} / ${tier.nextMin.toLocaleString('id-ID')} poin menuju ${tier.nextName} (kurang ${Math.max(0,tier.nextMin-myScore).toLocaleString('id-ID')} poin)`):(lang==='su'?'Anjeun geus nepi ka divisi pangluhurna!':'Kamu sudah mencapai divisi tertinggi!');
 const divStrip=`<div class="division-strip">${LEAGUE_DIVISIONS.map((d,i)=>`<div class="division-pill ${i===tier.idx?'current':i<tier.idx?'unlocked':'locked'}" title="${safeReportText(lang==='su'?d.reqSu:d.reqId)}"><span>${d.icon}</span><strong>${lang==='su'?d.nameSu:d.nameId}</strong><small>${d.min.toLocaleString('id-ID')}+ poin</small></div>`).join('')}</div>`;
 const divRules=`<details class="division-rules"><summary>📋 ${lang==='su'?'Kumaha cara asup jeung naék divisi?':'Bagaimana cara masuk dan naik divisi?'}</summary><ul><li><strong>${lang==='su'?'Otomatis naék divisi':'Otomatis naik divisi'}:</strong> ${lang==='su'?'Unggal poin liga ngahontal wates divisi (1.000, 3.000, 6.500, 11.000), divisi anjeun langsung naék.':'Begitu poin liga mencapai batas divisi (1.000, 3.000, 6.500, 11.000), divisimu langsung naik otomatis.'}</li><li><strong>${lang==='su'?'Sumber poin liga':'Sumber poin liga'}:</strong> 1 XP = 1 poin, jawaban leres = +5 poin, streak poéan = +10 poin/poé, lencana kabuka = +25 poin/lencana.</li><li><strong>${lang==='su'?'Tip kompetitif':'Tips cepat naik'}:</strong> ${lang==='su'?'Tuntaskeun level tanpa salah (+40 XP), jaga streak poéan, jeung ulangi level pikeun bonus latihan (+25 XP/poé).':'Selesaikan level tanpa salah (+40 XP), jaga streak harian, dan ulangi level untuk bonus latihan (+25 XP/hari).'}</li></ul></details>`;
 const tierBanner=`<div class="league-tier-banner"><div style="flex:1;min-width:220px"><strong>${tier.icon} ${tier.name}${myIdx>=0?` (#${myIdx+1})`:''}</strong><small>${gapMsg}</small><div class="division-progress-wrap"><small>${divProgMsg}</small><div class="division-bar"><span style="width:${tier.pct}%"></span></div></div></div><span class="league-tier-badge">⚡ ${myScore.toLocaleString('id-ID')} poin</span></div>${divStrip}${divRules}`;
 const top=list.slice(0,3),rest=list.slice(3);
 const podiumOrder=[{entry:top[1],rank:2,cls:'second'},{entry:top[0],rank:1,cls:'first'},{entry:top[2],rank:3,cls:'third'}].filter(x=>x.entry);
 const rankTitles=lang==='su'?{1:'JAWARA 1',2:'JAWARA 2',3:'JAWARA 3'}:{1:'JUARA 1',2:'JUARA 2',3:'JUARA 3'};
 const podium=top.length?`<section class="champion-podium" aria-label="${lang==='su'?'Podium tilu jawara':'Podium tiga juara'}"><div class="podium-intro"><span>🏆</span><div><strong>${lang==='su'?'Podium Jawara Loka':'Podium Juara Loka'}</strong><small>${lang==='su'?'Tilu pamaén pangluhurna dina aréna ieu':'Tiga pemain teratas di arena ini'}</small></div></div><div class="podium-stage">${podiumOrder.map(item=>{const x=item.entry,own=me&&x.a.username===me.username,bCnt=unlockedBadgesForAccount(x.a);return `<article class="podium-player ${item.cls} ${own?'me':''}"><div class="podium-crown">${item.rank===1?'👑':item.rank===2?'🥈':'🥉'}</div><div class="podium-avatar">${avatarDisplayMarkup(x.a.avatar)}</div><strong class="podium-name">${escapeLeague(x.a.displayName||x.a.fullName||x.a.username)}</strong><span class="podium-score">${x.score} poin</span><span class="podium-rank-sub">🏅 ${bCnt} · 🔥 ${streakForData(x.a.data)}</span><div class="podium-block"><span>${item.rank}</span><small>${rankTitles[item.rank]}</small></div></article>`}).join('')}</div></section>`:'';
 const rows=rest.map((x,i)=>{const rank=i+4,own=me&&x.a.username===me.username,bCnt=unlockedBadgesForAccount(x.a);return `<button type="button" class="league-row ${own?'me':''}" data-player="${escapeLeague(x.a.username)}"><div class="league-rank">#${rank}</div><div class="league-player-info"><strong><span class="league-avatar">${avatarDisplayMarkup(x.a.avatar)}</span>${escapeLeague(x.a.displayName||x.a.fullName||x.a.username)}</strong><div class="small">🔥 ${streakForData(x.a.data)} ${lang==='su'?'poé':'hari'} · 🏅 ${bCnt} lencana</div></div><div class="league-score"><strong>${x.score}</strong><div class="small">poin</div></div></button>`}).join('');
 $('leaderboardContent').innerHTML=tierBanner+podium+(rest.length?`<div class="rankings-heading"><h3>${lang==='su'?'Pesaing Séjénna':'Pesaing Lainnya'}</h3><span class="small">${lang==='su'?'Peringkat 4 jeung saterusna':'Peringkat 4 dan seterusnya'}</span></div>${rows}`:'')+(!list.length?`<p class="empty-league">${lang==='su'?'Can aya pamaén dina aréna ieu. Daptar jeung mimitian lalampahan pikeun ngeusi Paseban Juara.':'Belum ada pemain di arena ini. Daftar dan mulai petualangan untuk mengisi Paseban Juara.'}</p>`:'')+`<p class="small leaderboard-note">${lang==='su'?'Peringkat dina vérsi lokal ieu diitung tina akun anu kasimpen dina browser anu sarua.':'Peringkat pada versi lokal ini dihitung dari akun yang tersimpan di browser yang sama.'}</p>`;
 document.querySelectorAll('[data-player]').forEach(b=>b.onclick=()=>{const a=getAccounts()[b.dataset.player];if(!a)return;const d=a.data||{},xp=Number(d.gumbaraXP||0),bCnt=unlockedBadgesForAccount(a),st=streakForData(d),rList=(window.GL_BADGE_CATALOG?.ranks||[]).filter(r=>xp>=r.xp),rk=rList[rList.length-1]?.name||'Pangumbara';let box=$('leaguePublicPreview');if(!box){box=document.createElement('div');box.id='leaguePublicPreview';$('leaderboardContent').prepend(box)}box.className='league-public-card';box.innerHTML=`<div class="league-public-avatar">${avatarDisplayMarkup(a.avatar)}</div><div><strong>${escapeLeague(a.displayName||a.username)}</strong><div class="small">🎖️ ${escapeLeague(rk)} · ⭐ ${xp} XP · 🔥 ${st} · 🏅 ${bCnt} lencana</div></div>`});
}
function escapeLeague(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

const uiText={
 id:{
  tagline:'Belajar sambil bermain, mengenal budaya Sunda',
  mapTitle:'Peta Petualangan',
  mapDesc:'Jalani misi, kumpulkan kosakata, dan buka wilayah baru.',
  continue:'Lanjutkan Petualangan',
  exploreAgain:'Jelajahi Lagi',
  vocab:'Buka Buku Kecap',
  vocabTitle:'📖 Buku Kecap',
  vocabDesc:'Kumpulan kosakata yang kamu temukan selama petualangan.',
  badges:'Progres Lencana',
  leaderboard:'Liga & Papan Peringkat',
  login:'Menu Masuk',
  logout:'Keluar akun',
  guest:'Belum masuk',
  save:'Simpan Pengaturan',
  loginTab:'Masuk',
  registerTab:'Daftar',
  loginBtn:'Masuk ke Petualangan',
  registerBtn:'Buat Akun',
  devAccess:'Akses khusus developer',
  welcome:'Selamat datang!',
  welcomeText:'Ayo kita jelajahi dunia pengetahuan dan guguritan Sunda.',
  progress:'Progres Petualangan',
  mascot:'Pesan dari Loka',
  settings:'Pengaturan Pemain',
  settingsDesc:'Atur musik, tampilan, dan informasi akunmu.',
  badgeTitle:'Lencana Petualangan',
  badgeDesc:'Kumpulkan capaian dari misi dan Buku Kecap untuk membuka lencana.',
  leaderTitle:'Liga Gumbara Loka',
  leaderDesc:'Kumpulkan XP, jaga streak, dan raih lencana untuk menjadi jawara.',
  dictTitle:'📖 Buku Kecap Gumbara',
  dictDesc:'Kosakata dan istilah guguritan yang sudah kamu temukan.',
  backMap:'Kembali ke peta',
  reset:'Reset Progres',
  settingsBtn:'Pengaturan'
 },
 su:{
  tagline:'Diajar bari ulin, mikawanoh budaya Sunda',
  mapTitle:'Peta Lalampahan',
  mapDesc:'Tuntaskeun pancén, kumpulkeun kecap, tur buka wewengkon anyar.',
  continue:'Teruskeun Lalampahan',
  exploreAgain:'Jajah Deui',
  vocab:'Buka Buku Kecap',
  vocabTitle:'📖 Buku Kecap',
  vocabDesc:'Kumpulan kosakata anu geus kapanggih salila lalampahan.',
  badges:'Kamajuan Lencana',
  leaderboard:'Liga jeung Papan Pamingpin',
  login:'Menu Lebet',
  logout:'Kaluar akun',
  guest:'Técan lebet',
  save:'Simpen Pangaturan',
  loginTab:'Lebet',
  registerTab:'Daptar',
  loginBtn:'Asup ka Lalampahan',
  registerBtn:'Jieun Akun',
  devAccess:'Aksés husus developer',
  welcome:'Wilujeng sumping!',
  welcomeText:'Hayu urang ngajajah dunya pangaweruh jeung guguritan Sunda.',
  progress:'Kamajuan Lalampahan',
  mascot:'Kecap ti Loka',
  settings:'Pangaturan Pamaén',
  settingsDesc:'Atur musik, tampilan, jeung informasi akun anjeun.',
  badgeTitle:'Lencana Lalampahan',
  badgeDesc:'Kumpulkeun capaian tina misi jeung Buku Kecap pikeun muka lencana.',
  leaderTitle:'Liga Gumbara Loka',
  leaderDesc:'Kumpulkeun XP, jaga streak, jeung raih lencana pikeun jadi jawara.',
  dictTitle:'📖 Buku Kecap Gumbara',
  dictDesc:'Kosakata jeung istilah guguritan anu geus kapanggih.',
  backMap:'Wangsul ka péta',
  reset:'Setél Ulang Kamajuan',
  settingsBtn:'Pangaturan'
 }
};
function applyLanguage(lang){
 const l=lang==='su'?'su':'id';
 localStorage.setItem('glLanguage',l);
 if($('languageSelect'))$('languageSelect').value=l;
 const t=uiText[l];
 const set=(id,val)=>{const el=$(id);if(el)el.textContent=val};
 set('mapHomeBtn','↪ '+t.login);
 set('mapSettingsBtn','⚙️ '+t.settingsBtn);
 set('continueBtn',completed.length===levels.length?t.exploreAgain:t.continue);
 set('dictionaryBtn',t.vocab);
 set('badgesBtn','🏅 '+t.badges);
 set('leaderboardBtn','🏆 '+t.leaderboard);
 set('resetBtn',t.reset);
 set('saveSettings',t.save);
 set('showLogin',t.loginTab);
 set('showRegister',t.registerTab);
 set('authSubmit',(typeof authMode!=='undefined'&&authMode==='register')?t.registerBtn:t.loginBtn);
 set('developerAccessBtn',t.devAccess);
 set('logoutBtn',t.logout);
 set('settingsLogoutBtn',t.logout);
 set('mapHeadTitle',t.mapTitle);
 set('mapHeadDescription',t.mapDesc);
 set('backBtn',t.backMap);
 set('badgesBack',t.backMap);
 set('leaderboardBack',t.backMap);
 set('dictionaryBack',t.backMap);
 set('settingsBack',t.backMap);
 const brandTag=document.querySelector('.brand p');if(brandTag)brandTag.textContent=t.tagline;
 const welcome=document.querySelector('.welcome h2');if(welcome)welcome.textContent=t.welcome;
 const welcomeP=document.querySelectorAll('.welcome p');if(welcomeP[0])welcomeP[0].textContent=t.welcomeText;
 const sideTitles=document.querySelectorAll('#homeView .side-card h3');
 if(sideTitles[0])sideTitles[0].textContent='🎯 '+t.progress;
 if(sideTitles[1])sideTitles[1].textContent='💬 '+t.mascot;
 if(sideTitles[2])sideTitles[2].textContent=t.vocabTitle;
 const vocabP=document.querySelector('#homeView .side-card:nth-child(3) p');if(vocabP)vocabP.textContent=t.vocabDesc;
 set('settingsTitle','⚙️ '+t.settings);
 const setP=document.querySelector('#settings > p');if(setP)setP.textContent=t.settingsDesc;
 set('badgesTitle','🏅 '+t.badgeTitle);
 const badP=document.querySelector('#badgesView > p');if(badP)badP.textContent=t.badgeDesc;
 set('leaderboardTitle','🏆 '+t.leaderTitle);
 const lbP=document.querySelector('#leaderboardView .leaderboard-heading p');if(lbP)lbP.textContent=t.leaderDesc;
 const dictH=document.querySelector('#dictionary > h2');if(dictH)dictH.textContent=t.dictTitle;
 const dictP=document.querySelector('#dictionary > p');if(dictP)dictP.textContent=t.dictDesc;
 if(!activeAccount()&&$('userBadge'))$('userBadge').textContent=t.guest;
 document.documentElement.lang=l;
 const mapProgSpan=document.querySelector('.map-progress-top span:first-child');if(mapProgSpan)mapProgSpan.textContent=t.progress;
 const lbKicker=document.querySelector('.leaderboard-kicker');if(lbKicker)lbKicker.textContent=l==='su'?'PASEBAN JAWARA':'ARENA JUARA';
 const lbSeal=document.querySelector('.leaderboard-seal small');if(lbSeal)lbSeal.textContent=l==='su'?'JAWARA LOKA':'JUARA LOKA';
 if($('homeView')&&!$('homeView').classList.contains('hidden'))renderHome();
 if($('dictionary')&&!$('dictionary').classList.contains('hidden'))renderDictionaryList();
 if($('leaderboardView')&&!$('leaderboardView').classList.contains('hidden'))renderLeaderboard();
 if($('badgesView')&&!$('badgesView').classList.contains('hidden'))renderBadges();
 if(typeof activeAccount==='function'&&activeAccount()&&localStorage.getItem(SESSION_KEY))saveAccountSnapshot();
}
applyCms();$('languageSelect').value=localStorage.getItem('glLanguage')||'id';$('languageSelect').onchange=()=>applyLanguage($('languageSelect').value);applyLanguage(localStorage.getItem('glLanguage')||'id');$('badgesBtn').onclick=openBadges;$('badgesBack').onclick=showHome;$('leaderboardBtn').onclick=()=>openLeaderboard('global');$('leaderboardBack').onclick=showHome;applyTheme(localStorage.getItem('glTheme')||'light');document.documentElement.style.colorScheme=(localStorage.getItem('glTheme')==='dark'?'dark':'light');$('continueBtn').onclick=()=>startLevel(Math.min(unlocked,levels.length-1));$('backBtn').onclick=showHome;$('actionBtn').onclick=advanceOrRetry;$('dictionaryBtn').onclick=openDictionary;$('dictionaryBack').onclick=showHome;$('settingsBtn').onclick=openSettings;$('mapSettingsBtn').onclick=openSettings;$('mapHomeBtn').onclick=()=>developerGoToLogin();$('settingsBack').onclick=showHome;setupAvatarUpload();$('useAvatarBtn').onclick=()=>{pendingProfilePhoto=null;avatarSelectionChanged=true;$('profilePhotoUpload').value='';renderAvatarPreview();$('avatarMessage').textContent='Avatar pilihan diterapkan pada pratinjau. Tekan simpan untuk menyimpan.'};$('saveAvatarBtn').onclick=saveAvatar;$('badgePopupClose').onclick=closeBadgePopup;$('badgePopup').addEventListener('click',e=>{if(e.target===$('badgePopup'))closeBadgePopup()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeBadgePopup()});$('saveSettings').onclick=savePlayerSettings;$('settingsLogoutBtn').onclick=()=>{if(confirm('Keluar dari akun sekarang? Progres akan disimpan.'))developerGoToLogin()};$('updateProfileBtn').onclick=updateProfile;$('musicVolume').addEventListener('input',()=>$('volumeValue').textContent=$('musicVolume').value+'%');$('themeSelect').addEventListener('change',()=>applyTheme($('themeSelect').value));$('resetBtn').onclick=()=>{if(confirm('Hapus semua progres, XP, dan Buku Kecap di perangkat ini?')){['glUnlocked','glCompleted','gumbaraXP','glWords','glStreak','glLastPlayDate','glRewards','glCorrectTotal'].forEach(k=>localStorage.removeItem(k));unlocked=0;completed=[];totalXP=0;words=[];rewards=[];save();renderHome()}};
$('devBackBtn').onclick=showHome;$('devLoginBtn').onclick=()=>{if(confirm('Keluar dari akses developer dan kembali ke halaman login pemain?')){localStorage.removeItem(DEV_SESSION_KEY);localStorage.removeItem('glDeveloperWorkspace');developerGoToLogin()}};if($('applyLevelTotal'))$('applyLevelTotal').onclick=()=>{levelTotal=50;buildLevels(50);completed=completed.filter(i=>i<50);unlocked=nextSequentialUnlock(completed);save();renderHome();refreshDeveloper();};
$('devJumpBtn').onclick=()=>{const n=Math.max(1,Math.min(levels.length,Number($('devJumpLevel').value)||1));if(!activeDeveloper()&&n-1>nextSequentialUnlock(completed)){alert('Level terkunci. Selesaikan level sebelumnya terlebih dahulu.');return}startLevel(n-1)};
$('devUnlockAll').onclick=()=>{unlocked=nextSequentialUnlock(completed);save();renderHome();refreshDeveloper();alert('Level dikembalikan ke urutan normal. Level berikutnya hanya terbuka setelah level sebelumnya selesai.')};
$('devClearProgress').onclick=()=>{if(confirm('Hapus progres lokal?')){completed=[];unlocked=0;totalXP=0;words=[];rewards=[];['glUnlocked','glCompleted','gumbaraXP','glWords','glStreak','glLastPlayDate','glRewards','glCorrectTotal'].forEach(k=>localStorage.removeItem(k));save();renderHome();refreshDeveloper()}};
$('devCompleteCurrent').onclick=()=>{if(!completed.includes(current)){completed.push(current);unlocked=Math.max(unlocked,Math.min(current+1,levels.length-1));totalXP+=levels[current].xp;save();renderHome();refreshDeveloper();alert('Level ditandai selesai untuk pengujian.')}};
$('exportDataBtn').onclick=exportData;$('editLevel').onchange=loadLevelEdit;$('saveLevelEdit').onclick=()=>{const i=Number($('editLevel').value),l=levels[i];const edit={name:$('editName').value.trim()||l.name,scene:$('editScene').value.trim(),prompt:$('editPrompt').value.trim()||l.prompt,sourceTag:$('editSource').value.trim(),type:$('editType').value,time:Math.max(10,Math.min(300,Number($('editTime').value)||45)),xp:Math.max(0,Math.min(500,Number($('editXP').value)||0)),bloom:$('editBloom').value,kko:$('editKKO').value.trim()};if(edit.type!==l.type){const template=seed.find(x=>x.type===edit.type);if(template){['answers','correct','pairs','words','correctOrder','spoken','word','explain'].forEach(k=>{if(template[k]!==undefined)l[k]=JSON.parse(JSON.stringify(template[k]));else delete l[k]})}}Object.assign(l,edit);const edits=JSON.parse(localStorage.getItem('glLevelEdits')||'{}');edits[i]=edit;localStorage.setItem('glLevelEdits',JSON.stringify(edits));renderHome();refreshDeveloper();$('editLevel').value=i;loadLevelEdit();$('levelEditMessage').textContent='Perubahan level '+(i+1)+' berhasil disimpan di browser ini.'};$('resetLevelEdit').onclick=()=>{const i=Number($('editLevel').value),edits=JSON.parse(localStorage.getItem('glLevelEdits')||'{}');delete edits[i];localStorage.setItem('glLevelEdits',JSON.stringify(edits));buildLevels(levelTotal);refreshDeveloper();$('editLevel').value=i;loadLevelEdit();$('levelEditMessage').textContent='Perubahan khusus level ini telah dipulihkan ke templat.'};
$('importDataFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.levelTotal){levelTotal=Math.min(100,Math.max(10,d.levelTotal));buildLevels(levelTotal)}if(Array.isArray(d.completed))completed=d.completed.filter(i=>i>=0&&i<levels.length);if(Number.isInteger(d.unlocked))unlocked=Math.min(levels.length-1,Math.max(0,d.unlocked));if(Number.isFinite(d.totalXP))totalXP=d.totalXP;if(Array.isArray(d.words))words=d.words;if(d.edits)localStorage.setItem('glLevelEdits',JSON.stringify(d.edits));if(d.cms)localStorage.setItem('glCms',JSON.stringify(d.cms));applyCms();save();renderHome();refreshDeveloper();alert('Data JSON berhasil diimpor.')}catch(err){alert('File JSON tidak valid.')}};
if($('devTempo'))$('devTempo').oninput=()=>{$('devTempoVal').textContent=$('devTempo').value};if($('devPitch'))$('devPitch').oninput=()=>{$('devPitchVal').textContent=$('devPitch').value};if($('devAudioRestart'))$('devAudioRestart').onclick=()=>{ensureMusic(true);refreshDeveloper()};
$('saveTimerDefaults').onclick=()=>{document.querySelectorAll('[data-time-type]').forEach(inp=>{const k=inp.dataset.timeType;defaultTimes[k]=Math.max(10,Math.min(180,Number(inp.value)||45))});levels.forEach(l=>{l.time=defaultTimes[l.type]});localStorage.setItem('glTimerDefaults',JSON.stringify(defaultTimes));alert('Waktu default disimpan. Level yang sudah diedit dapat diatur kembali di editor.')};
(function loadTimerDefaults(){const saved=JSON.parse(localStorage.getItem('glTimerDefaults')||'{}');Object.assign(defaultTimes,saved);buildLevels(levelTotal)})();
// Prototype accounts: isolate progress snapshots by account on this browser.
// Account keys & authMode initialized at top of file
function getAccounts(){try{return JSON.parse(localStorage.getItem(ACCOUNT_KEY)||'{}')}catch(e){return {}}}
function activeAccount(){const u=localStorage.getItem(SESSION_KEY);return u?getAccounts()[u]||null:null}
function saveAccountSnapshot(){const username=localStorage.getItem(SESSION_KEY);if(!username)return;const accounts=getAccounts(),account=accounts[username];if(!account)return;account.data={};ACCOUNT_DATA_KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)account.data[k]=v});account.lastSeen=new Date().toISOString();account.summary={xp:Number(localStorage.getItem('gumbaraXP')||0),completed:JSON.parse(localStorage.getItem('glCompleted')||'[]').length,unlocked:(Number(localStorage.getItem('glUnlocked')||0)+1),rewards:JSON.parse(localStorage.getItem('glRewards')||'[]').length,unlockedBadges:getUnlockedBadgeCount(),correct:Number(localStorage.getItem('glCorrectTotal')||0),streak:Number(localStorage.getItem('glStreak')||0),lives:Number(localStorage.getItem('glLives')||5)};account.summary.leagueScore=leagueScore(account);accounts[username]=account;localStorage.setItem(ACCOUNT_KEY,JSON.stringify(accounts))}
function loadAccountSnapshot(account){ACCOUNT_DATA_KEYS.forEach(k=>localStorage.removeItem(k));if(account&&account.data)Object.entries(account.data).forEach(([k,v])=>{if(ACCOUNT_DATA_KEYS.includes(k))localStorage.setItem(k,v)});levelTotal=50;localStorage.setItem('glLevelTotal','50');buildLevels(50);completed=JSON.parse(localStorage.getItem('glCompleted')||'[]').filter(n=>n>=0&&n<levelTotal);unlocked=nextSequentialUnlock(completed);localStorage.setItem('glUnlocked',String(unlocked));totalXP=Number(localStorage.getItem('gumbaraXP')||0);words=JSON.parse(localStorage.getItem('glWords')||'[]');rewards=JSON.parse(localStorage.getItem('glRewards')||'[]');if(localStorage.getItem('glLanguage'))applyLanguage(localStorage.getItem('glLanguage'));if(!localStorage.getItem('glLives'))localStorage.setItem('glLives','5');if(!localStorage.getItem('glLivesAt'))localStorage.setItem('glLivesAt',String(Date.now()));updateLivesUI()}
function setAuthMode(mode){authMode=mode;$('showLogin').className=mode==='login'?'primary':'secondary';$('showRegister').className=mode==='register'?'primary':'secondary';$('authSubmit').textContent=mode==='login'?'Masuk ke Petualangan':'Buat Akun';$('emailField').classList.toggle('hidden',mode!=='register');$('usernameField').classList.toggle('hidden',mode!=='register');$('identifierField').classList.toggle('hidden',mode!=='login');$('displayNameField').classList.toggle('hidden',mode!=='register');$('passwordRules').classList.toggle('hidden',mode!=='register');$('authEmail').required=mode==='register';$('authUsername').required=mode==='register';$('authUsername').autocomplete='name';$('authIdentifier').required=mode==='login';$('authPassword').autocomplete=mode==='login'?'current-password':'new-password';$('authMessage').textContent='';$('authPassword').value='';$('authIdentifier').value='';updatePasswordRules()}
function updatePasswordRules(){const p=$('authPassword').value;const checks=[['ruleLength',p.length>=8],['ruleUpper',/[A-Z]/.test(p)],['ruleLower',/[a-z]/.test(p)],['ruleNumber',/[0-9]/.test(p)],['ruleSymbol',/[^A-Za-z0-9]/.test(p)]];checks.forEach(([id,ok])=>{$(id).textContent=(ok?'✓ ':'○ ')+({'ruleLength':'Minimal 8 karakter','ruleUpper':'Mengandung huruf besar (A–Z)','ruleLower':'Mengandung huruf kecil (a–z)','ruleNumber':'Mengandung angka (0–9)','ruleSymbol':'Mengandung simbol (!@#$ dan sejenisnya)'}[id]);$(id).style.color=ok?'#287443':''})}
function updateAccountUI(){const a=activeAccount();$('userBadge').textContent=a?'👤 '+(a.displayName||a.fullName||a.username):(currentLang()==='su'?'Can asup':'Belum masuk');$('logoutBtn').classList.toggle('hidden',!a);$('logoutBtn').textContent='Keluar akun';$('logoutBtn').title='Simpan progres dan keluar dari akun';if(!a){$('totalXP').textContent='0';$('rewardCount').textContent='0';$('streak').textContent='0';$('livesCount').textContent='5';$('levelCount').textContent='0/50 level';if($('mapXP'))$('mapXP').textContent='0';if($('mapStreak'))$('mapStreak').textContent='0';if($('mapProgressText'))$('mapProgressText').textContent='0 / 50';if($('mapProgressFill'))$('mapProgressFill').style.width='0%';if($('progressText'))$('progressText').textContent='Masuk untuk menyimpan progres petualangan.';if($('progressNumbers'))$('progressNumbers').textContent='0 dari 50 level selesai';if($('progressFill'))$('progressFill').style.width='0%';}}

function clearUnownedProgress(){const keys=['glLevelTotal','glUnlocked','glCompleted','gumbaraXP','glWords','glStreak','glLastPlayDate','glRewards','glCorrectTotal','glLives','glLivesAt','glChallengePlans','glHintDate','glHintUsed'];keys.forEach(k=>localStorage.removeItem(k));levelTotal=50;buildLevels(50);completed=[];unlocked=0;totalXP=0;words=[];rewards=[];localStorage.setItem('glLevelTotal','50');localStorage.setItem('glUnlocked','0');localStorage.setItem('glCompleted','[]');localStorage.setItem('gumbaraXP','0');localStorage.setItem('glWords','[]');localStorage.setItem('glRewards','[]');localStorage.setItem('glStreak','0');localStorage.setItem('glLives','5');localStorage.setItem('glLivesAt',String(Date.now()));updateLivesUI();}

function showAuth(){window.__glDeveloperMapPreview=false;document.body.classList.remove('developer-mode');document.body.classList.add('player-mode');hideAll();$('authView').classList.remove('hidden');updateAccountUI()}

function updateMascotMood(){const a=activeAccount();if(!a)return;const last=a.lastSeen?new Date(a.lastSeen):new Date();const days=Math.max(0,Math.floor((Date.now()-last.getTime())/86400000));const hero=document.querySelector('.hero-mascot');if(hero){hero.style.filter=days>=5?'grayscale(1) saturate(.45)':days>=2?'saturate(.65)':'none';hero.title=days>=5?'Loka kangen! Sudah lama tidak bertualang.':days>=2?'Loka mulai sedih, ayo bermain lagi!':'Loka senang bertualang bersamamu!';}}
function loadChallengeEditor(){const customMap=localStorage.getItem('glCustomMapImage');if(customMap){$('customMapPreview').src=customMap;$('customMapPreview').style.display='block'}else{$('customMapPreview').removeAttribute('src');$('customMapPreview').style.display='none'}const sel=$('editChallengeLevel');sel.innerHTML=levels.map((l,i)=>`<option value="${i}">Level ${i+1}, ${escapeLeague(l.name)}</option>`).join('');loadChallengeIndexes();const labels=JSON.parse(localStorage.getItem('glMapLabels')||'[]');$('editMapLabels').value=labels.join('\n');}
function loadChallengeIndexes(){const i=Number($('editChallengeLevel').value)||0;const n=challengeCountForLevel(i);$('editChallengeCount').value=n;$('editChallengeIndex').innerHTML=Array.from({length:n},(_,j)=>`<option value="${j}">Tantangan ${j+1}</option>`).join('');loadChallengeFields();}
$('applyChallengeCount').onclick=()=>{const i=Number($('editChallengeLevel').value)||0,n=Math.max(5,Math.min(10,Math.round(Number($('editChallengeCount').value)||5))),counts=JSON.parse(localStorage.getItem('glChallengeCounts')||'{}');counts[i]=n;localStorage.setItem('glChallengeCounts',JSON.stringify(counts));loadChallengeIndexes();$('challengeEditMessage').textContent=`Jumlah tantangan Level ${i+1} sekarang ${n}. Isi instruksi dan simpan tiap tantangan secara terpisah.`;};
function ensureCrosswordEditor(){if($('crosswordEditor'))return;const host=$('editChallengePrompt')?.closest('label')?.parentElement||$('editChallengePrompt')?.parentElement;if(!host)return;const box=document.createElement('section');box.id='crosswordEditor';box.className='cw-editor';box.innerHTML=`<h3>🧩 Pengaturan Teka-teki Silang</h3><p>Isi cerita, waktu, lalu satu petunjuk per baris dengan format <b>JAWABAN | Petunjuk soal</b>. Maksimal 10 nomor.</p><label>Cerita / studi kasus<textarea id="editCrosswordStory" rows="3" placeholder="Tuliskan cerita yang menjadi konteks seluruh TTS..."></textarea></label><label>Waktu pengerjaan (detik)<input id="editCrosswordTime" type="number" min="30" max="900" value="180"></label><label>Daftar nomor dan petunjuk<textarea id="editCrosswordClues" rows="7" placeholder="LEMBUR | Tempat tinggal masyarakat Sunda\\nGUGURITAN | Karya sastra Sunda berbentuk puisi"></textarea></label><small>Jika bagian ini diisi minimal 2 baris, tantangan akan dimainkan dalam mode TTS. Jawaban harus berupa satu kata tanpa spasi.</small></section>`;host.appendChild(box)}
function loadChallengeFields(){const i=Number($('editChallengeLevel').value)||0,j=Number($('editChallengeIndex').value)||0,edits=JSON.parse(localStorage.getItem('glChallengeEdits')||'{}'),item=edits[i+'-'+j]||{},base=challengeBankEditorData(i,j);ensureCrosswordEditor();const cw=item.crossword||{};$('editCrosswordStory').value=cw.story||'';$('editCrosswordTime').value=cw.time||180;$('editCrosswordClues').value=(cw.clues||[]).map(x=>`${x.answer} | ${x.clue}`).join('\n');$('editChallengePrompt').value=item.prompt||base.prompt||'';$('editChallengeAnswers').value=(item.answers||base.answers||[]).join('\n');$('editChallengeCorrect').value=String((Number.isInteger(item.correct)?item.correct:base.correct||0)+1);$('editChallengeAccepted').value=(item.accepted||base.accepted||[]).join('\n');$('editChallengePairs').value=(item.pairs||base.pairs||[]).map(x=>x.join(' | ')).join('\n');$('editChallengeWords').value=(item.words||base.words||[]).join('\n');$('editChallengeOrder').value=(item.correctOrder||base.correctOrder||[]).join('\n');$('editChallengeExplanation').value=item.explain||base.explain||'';const aud=JSON.parse(localStorage.getItem('glChallengeAudio')||'{}')[i+'-'+j];$('editChallengeAudioPreview').src=aud||'';delete $('editChallengeAudioPreview').dataset.pendingAudio;$('challengeEditMessage').textContent='';}
$('editChallengeLevel').addEventListener('change',loadChallengeIndexes);$('editChallengeIndex').addEventListener('change',loadChallengeFields);
$('editChallengeAudio').addEventListener('change',()=>{const f=$('editChallengeAudio').files[0];if(!f)return;if(f.size>3*1024*1024){$('challengeEditMessage').textContent='Audio maksimal 3 MB agar penyimpanan browser tidak cepat penuh.';$('editChallengeAudio').value='';return}const r=new FileReader();r.onload=()=>{$('editChallengeAudioPreview').src=r.result;$('editChallengeAudioPreview').dataset.pendingAudio=r.result};r.readAsDataURL(f)});
$('saveChallengeEdit').onclick=()=>{const i=Number($('editChallengeLevel').value)||0,j=Number($('editChallengeIndex').value)||0,edits=JSON.parse(localStorage.getItem('glChallengeEdits')||'{}');const base=challengeBankEditorData(i,j),answers=$('editChallengeAnswers').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),accepted=$('editChallengeAccepted').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),correct=Math.max(0,Number($('editChallengeCorrect').value||1)-1);if(answers.length&&correct>=answers.length){$('challengeEditMessage').textContent='Nomor jawaban benar kudu saluyu jeung jumlah pilihan.';return}const pairs=$('editChallengePairs').value.split(/\r?\n/).map(x=>x.split('|').map(y=>y.trim())).filter(x=>x.length>=2&&x[0]&&x[1]).map(x=>[x[0],x.slice(1).join(' | ')]),words=$('editChallengeWords').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),correctOrder=$('editChallengeOrder').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);const answerChanged=JSON.stringify(answers)!==JSON.stringify(base.answers||[]),acceptedChanged=JSON.stringify(accepted)!==JSON.stringify(base.accepted||[]),pairsChanged=JSON.stringify(pairs)!==JSON.stringify(base.pairs||[]),wordsChanged=JSON.stringify(words)!==JSON.stringify(base.words||[]),orderChanged=JSON.stringify(correctOrder)!==JSON.stringify(base.correctOrder||[]),correctChanged=correct!==(base.correct||0);edits[i+'-'+j]={prompt:$('editChallengePrompt').value.trim(),answers:answerChanged?answers:[],correct:(answerChanged||correctChanged)?correct:undefined,accepted:acceptedChanged?accepted:[],pairs:pairsChanged?pairs:[],words:wordsChanged?words:[],correctOrder:orderChanged?correctOrder:[],explain:$('editChallengeExplanation').value.trim(),crossword:(()=>{const clues=$('editCrosswordClues').value.split(/\r?\n/).map(line=>{const k=line.indexOf('|');return k<0?null:{answer:line.slice(0,k).trim().toUpperCase(),clue:line.slice(k+1).trim()}}).filter(x=>x&&x.answer&&x.clue);return clues.length>=2?{story:$('editCrosswordStory').value.trim(),time:Math.max(30,Math.min(900,Number($('editCrosswordTime').value)||180)),clues}:null})()};localStorage.setItem('glChallengeEdits',JSON.stringify(edits));const pending=$('editChallengeAudioPreview').dataset.pendingAudio;if(pending){const aud=JSON.parse(localStorage.getItem('glChallengeAudio')||'{}');aud[i+'-'+j]=pending;try{localStorage.setItem('glChallengeAudio',JSON.stringify(aud));delete $('editChallengeAudioPreview').dataset.pendingAudio}catch(e){$('challengeEditMessage').textContent='Penyimpanan penuh. Gunakan audio lebih kecil dari 3 MB.';return}}$('challengeEditMessage').textContent=`Perubahan Level ${i+1}, Tantangan ${j+1} tersimpan di browser ini.`};
$('clearChallengeAudio').onclick=()=>{const i=Number($('editChallengeLevel').value)||0,j=Number($('editChallengeIndex').value)||0,a=JSON.parse(localStorage.getItem('glChallengeAudio')||'{}');delete a[i+'-'+j];localStorage.setItem('glChallengeAudio',JSON.stringify(a));$('editChallengeAudioPreview').src='';$('challengeEditMessage').textContent='Audio tantangan dihapus.'};
$('saveMapLabels').onclick=()=>{const labels=$('editMapLabels').value.split('\n').map(x=>x.trim());localStorage.setItem('glMapLabels',JSON.stringify(labels));document.querySelectorAll('[data-level-index]').forEach(n=>{const i=Number(n.dataset.levelIndex),label=labels[i]||levels[i]?.name||('Level '+(i+1));n.title=label;n.setAttribute('aria-label','Level '+(i+1)+': '+label)});$('mapLabelsMessage').textContent='Teks titik peta disimpan dan tooltip diperbarui.'};
$('devThemeSelect').addEventListener('change',()=>{applyTheme($('devThemeSelect').value);if($('themeSelect'))$('themeSelect').value=$('devThemeSelect').value});
$('customMapFile').addEventListener('change',()=>{const f=$('customMapFile').files[0];if(!f)return;if(!/^image\/(png|jpeg|webp)$/.test(f.type)){$('mapLabelsMessage').textContent='Pilih gambar PNG, JPG, atau WebP.';return}const img=new Image();img.onload=()=>{const maxW=1400,scale=Math.min(1,maxW/img.width),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);const data=canvas.toDataURL('image/jpeg',0.78);$('customMapPreview').src=data;$('customMapPreview').style.display='block';$('customMapPreview').dataset.pendingMap=data;$('mapLabelsMessage').textContent='Pratinjau siap. Klik “Simpan gambar peta baru” untuk menerapkan.';URL.revokeObjectURL(img.src)};img.onerror=()=>{$('mapLabelsMessage').textContent='Gambar tidak dapat dibaca. Coba file gambar lain.'};img.src=URL.createObjectURL(f)});
$('saveCustomMap').onclick=()=>{const data=$('customMapPreview').dataset.pendingMap;if(!data){$('mapLabelsMessage').textContent='Pilih gambar baru terlebih dahulu.';return}try{const saved=JSON.parse(localStorage.getItem('glCustomRegionMaps')||'{}');saved[regionShown]=data;localStorage.setItem('glCustomRegionMaps',JSON.stringify(saved));applyCustomMap();delete $('customMapPreview').dataset.pendingMap;$('mapLabelsMessage').textContent='Gambar peta wilayah aktif berhasil disimpan di browser ini.'}catch(e){$('mapLabelsMessage').textContent='Penyimpanan browser penuh. Gunakan gambar lebih kecil atau hapus data situs yang tidak diperlukan.'}};
$('resetCustomMap').onclick=()=>{const saved=JSON.parse(localStorage.getItem('glCustomRegionMaps')||'{}');delete saved[regionShown];localStorage.setItem('glCustomRegionMaps',JSON.stringify(saved));applyCustomMap();$('customMapPreview').removeAttribute('src');$('customMapPreview').style.display='none';delete $('customMapPreview').dataset.pendingMap;$('customMapFile').value='';$('mapLabelsMessage').textContent='Peta bawaan dipulihkan.'};
let pendingRegionMusic='';$('customRegionMusicFile').addEventListener('change',()=>{const f=$('customRegionMusicFile').files[0];if(!f)return;if(!f.type.startsWith('audio/')){$('regionMusicMessage').textContent='Pilih file audio yang valid.';return}if(f.size>4*1024*1024){$('regionMusicMessage').textContent='Ukuran maksimum musik 4 MB.';$('customRegionMusicFile').value='';return}const r=new FileReader();r.onload=()=>{pendingRegionMusic=r.result;$('customRegionMusicPreview').src=pendingRegionMusic;$('regionMusicMessage').textContent='Pratinjau siap untuk '+regions[regionShown]+'. Klik simpan untuk menerapkan.'};r.readAsDataURL(f)});$('saveRegionMusic').onclick=()=>{if(!pendingRegionMusic){$('regionMusicMessage').textContent='Pilih file musik terlebih dahulu.';return}try{const all=JSON.parse(localStorage.getItem('glCustomRegionMusic')||'{}');all[regionShown]=pendingRegionMusic;localStorage.setItem('glCustomRegionMusic',JSON.stringify(all));pendingRegionMusic='';ensureMusic(true);$('regionMusicMessage').textContent='Musik wilayah berhasil disimpan di browser ini.'}catch(e){$('regionMusicMessage').textContent='Penyimpanan penuh. Gunakan file audio yang lebih kecil.'}};$('resetRegionMusic').onclick=()=>{const all=JSON.parse(localStorage.getItem('glCustomRegionMusic')||'{}');delete all[regionShown];localStorage.setItem('glCustomRegionMusic',JSON.stringify(all));$('customRegionMusicPreview').removeAttribute('src');pendingRegionMusic='';ensureMusic(true);$('regionMusicMessage').textContent='Musik instrumen bawaan akan digunakan kembali.'};
$('showLogin').onclick=()=>setAuthMode('login');$('showRegister').onclick=()=>setAuthMode('register');$('authPassword').addEventListener('input',updatePasswordRules);$('togglePassword').onclick=()=>{const input=$('authPassword'),show=input.type==='password';input.type=show?'text':'password';$('togglePassword').textContent=show?'Sembunyikan':'Lihat';$('togglePassword').setAttribute('aria-label',show?'Sembunyikan kata sandi':'Tampilkan kata sandi')};
$('authForm').addEventListener('submit',e=>{e.preventDefault();const password=$('authPassword').value,accounts=getAccounts();try{if(authMode==='register'){const email=$('authEmail').value.trim().toLowerCase(),fullName=$('authUsername').value.trim(),username=fullName.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,40);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){$('authMessage').textContent='Masukkan alamat email yang valid.';return}if(fullName.length<3){$('authMessage').textContent='Masukkan nama lengkap minimal 3 karakter.';return}if(!username){$('authMessage').textContent='Nama lengkap belum bisa dijadikan ID akun. Periksa kembali isian nama.';return}const rules=password.length>=8&&/[A-Z]/.test(password)&&/[a-z]/.test(password)&&/[0-9]/.test(password)&&/[^A-Za-z0-9]/.test(password);if(!rules){$('authMessage').textContent='Periksa kembali semua ketentuan kata sandi yang ditandai di atas.';updatePasswordRules();return}if(accounts[username]){$('authMessage').textContent='Nama pengguna sudah dipakai. Coba nama lain.';return}if(Object.values(accounts).some(a=>(a.email||'').toLowerCase()===email)){$('authMessage').textContent='Email sudah terdaftar. Pilih Masuk atau gunakan email lain.';return}const serverGroup='Wening-'+(1+(Array.from(username).reduce((n,c)=>n+c.charCodeAt(0),0)%3)).toString().padStart(2,'0');const account={username,fullName,email,displayName:$('authDisplayName').value.trim()||fullName,passDemo:password,leagueLocality:'Lokal',serverGroup,createdAt:new Date().toISOString(),lastSeen:new Date().toISOString(),data:{}};accounts[username]=account;localStorage.setItem(ACCOUNT_KEY,JSON.stringify(accounts));localStorage.setItem(SESSION_KEY,username);ACCOUNT_DATA_KEYS.forEach(k=>localStorage.removeItem(k));localStorage.setItem('glLevelTotal','50');localStorage.setItem('glUnlocked','0');localStorage.setItem('glCompleted','[]');localStorage.setItem('gumbaraXP','0');localStorage.setItem('glWords','[]');localStorage.setItem('glRewards','[]');localStorage.setItem('glChallengePlans','{}');localStorage.setItem('glStreak','0');localStorage.setItem('glLives','5');localStorage.setItem('glLivesAt',String(Date.now()));loadAccountSnapshot(account);saveAccountSnapshot()}else{const identifier=$('authIdentifier').value.trim().toLowerCase();const account=accounts[identifier]||Object.values(accounts).find(a=>(a.email||'').toLowerCase()===identifier||(a.fullName||'').toLowerCase()===identifier);if(!account||account.passDemo!==password){$('authMessage').textContent='Akun atau kata sandi tidak cocok. Gunakan nama pengguna atau email yang terdaftar beserta kata sandi yang sama.';return}account.lastSeen=new Date().toISOString();accounts[account.username]=account;localStorage.setItem(ACCOUNT_KEY,JSON.stringify(accounts));localStorage.setItem(SESSION_KEY,account.username);loadAccountSnapshot(account);saveAccountSnapshot()}updateAccountUI();renderHome();showHome();if(localStorage.getItem('glMusic')!=='off')ensureMusic()}catch(err){console.error('Auth error:',err);$('authMessage').textContent='Akun tersimpan, tetapi game gagal dibuka. Muat ulang halaman lalu pilih Masuk menggunakan akun yang baru dibuat.';}});
function updateProfile(){const oldUsername=localStorage.getItem(SESSION_KEY),accounts=getAccounts(),a=oldUsername?accounts[oldUsername]:null;if(!a){$('profileMessage').textContent='Sesi akun tidak ditemukan. Silakan masuk kembali.';return}const current=$('profileCurrentPassword').value,fullName=$('profileFullName').value.trim(),email=$('profileEmail').value.trim().toLowerCase(),displayName=$('profileDisplayName').value.trim()||fullName,newPass=$('profileNewPassword').value;if(a.passDemo!==current){$('profileMessage').textContent='Kata sandi saat ini tidak cocok.';return}if(fullName.length<3){$('profileMessage').textContent='Nama lengkap minimal 3 karakter.';return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){$('profileMessage').textContent='Masukkan alamat email yang valid.';return}if(Object.values(accounts).some(x=>x.username!==oldUsername&&(x.email||'').toLowerCase()===email)){$('profileMessage').textContent='Email sudah digunakan akun lain.';return}if(newPass&&!(newPass.length>=8&&/[A-Z]/.test(newPass)&&/[a-z]/.test(newPass)&&/[0-9]/.test(newPass)&&/[^A-Za-z0-9]/.test(newPass))){$('profileMessage').textContent='Kata sandi baru harus memenuhi ketentuan.';return}a.fullName=fullName;a.email=email;a.displayName=displayName;if(newPass)a.passDemo=newPass;a.lastSeen=new Date().toISOString();accounts[oldUsername]=a;localStorage.setItem(ACCOUNT_KEY,JSON.stringify(accounts));saveAccountSnapshot();updateAccountUI();$('profileCurrentPassword').value='';$('profileNewPassword').value='';$('profileMessage').textContent='Akun berhasil diperbarui.';}
function developerGoToLogin(){saveAccountSnapshot();localStorage.removeItem(SESSION_KEY);clearUnownedProgress();stopMusic(true);if(typeof timerId!=='undefined'&&timerId){clearInterval(timerId);timerId=null}updateAccountUI();setAuthMode('login');showAuth();window.scrollTo({top:0,behavior:'smooth'})}
$('logoutBtn').onclick=()=>{saveAccountSnapshot();localStorage.removeItem(SESSION_KEY);clearUnownedProgress();stopMusic(true);if(typeof timerId!=='undefined'&&timerId){clearInterval(timerId);timerId=null}updateAccountUI();setAuthMode('login');$('authPassword').value='';$('authIdentifier').value='';showAuth();window.scrollTo({top:0,behavior:'smooth'})};

function safeReportText(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function accountStats(a){const d=a.data||{};let done=[],badges=[];try{done=JSON.parse(d.glCompleted||'[]')}catch(e){}try{badges=JSON.parse(d.glRewards||'[]')}catch(e){}return {xp:Number(d.gumbaraXP||0),completed:done.length,unlocked:Number(d.glUnlocked||0)+1,badges:badges.length,streak:Number(d.glStreak||0),done:done.map(n=>Number(n)+1).sort((x,y)=>x-y),badgeList:badges}}
function drawBarChart(elId,labels,values){const el=$(elId);if(!el)return;const max=Math.max(1,...values);el.innerHTML=labels.map((label,i)=>`<div class="bar-col" title="${safeReportText(label)}: ${values[i]}"><b>${values[i]}</b><i style="height:${Math.max(2,values[i]/max*112)}px"></i><small>${safeReportText(label)}</small></div>`).join('')}
function renderDeveloperAnalytics(){const list=Object.values(getAccounts()),now=new Date(),activeCutoff=now.getTime()-30*86400000;const validDate=x=>x?new Date(x):null;const active=list.filter(a=>{const d=validDate(a.lastSeen);return d&&d.getTime()>=activeCutoff}).length;const month=list.filter(a=>{const d=validDate(a.createdAt);return d&&d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()}).length;const year=list.filter(a=>{const d=validDate(a.createdAt);return d&&d.getFullYear()===now.getFullYear()}).length;[['statTotalUsers',list.length],['statActiveUsers',active],['statMonthUsers',month],['statYearUsers',year]].forEach(([id,v])=>{if($(id))$(id).textContent=v});const labels=[],vals=[];for(let n=11;n>=0;n--){const d=new Date(now.getFullYear(),now.getMonth()-n,1),key=d.getFullYear()+'-'+d.getMonth();labels.push(d.toLocaleDateString('id-ID',{month:'short'}));vals.push(list.filter(a=>{const x=validDate(a.createdAt);return x&&x.getFullYear()+'-'+x.getMonth()===key}).length)}drawBarChart('monthlyUserChart',labels,vals);const years=Array.from({length:5},(_,i)=>now.getFullYear()-4+i);drawBarChart('yearlyUserChart',years.map(String),years.map(y=>list.filter(a=>{const d=validDate(a.createdAt);return d&&d.getFullYear()===y}).length));const sel=$('reportStudentSelect');if(sel){const old=sel.value;sel.innerHTML='<option value="">Pilih siswa</option>'+list.sort((a,b)=>(a.fullName||'').localeCompare(b.fullName||'','id')).map(a=>`<option value="${safeReportText(a.username)}">${safeReportText(a.fullName||a.username)} (@${safeReportText(a.username)})</option>`).join('');if(list.some(a=>a.username===old))sel.value=old}}
function makeStudentReport(a){const s=accountStats(a),created=a.createdAt?new Date(a.createdAt).toLocaleDateString('id-ID'):'—',last=a.lastSeen?new Date(a.lastSeen).toLocaleString('id-ID'):'—';const regionNames=['Desa Wening','Lembur Pamingpin','Talaga Wening Asri','Lembur Larasati','Leuweung Pangaweruh'];const regionRows=regionNames.map((name,i)=>{const count=s.done.filter(n=>n>=i*10+1&&n<=(i+1)*10).length;return `<tr><td>${name}</td><td>${count}/10</td><td>${count===10?'Tuntas':'Dalam proses'}</td></tr>`}).join('');const ranks=(window.GL_BADGE_CATALOG?.ranks||[]).filter(r=>s.xp>=r.xp);const rank=ranks[ranks.length-1]?.name||'Pangumbara';return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rapor Gumbara Loka - ${safeReportText(a.fullName||a.username)}</title><style>body{font:15px Arial,sans-serif;color:#24352a;max-width:900px;margin:32px auto;padding:0 22px}h1,h2{color:#28613d}.meta,.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.meta div,.stats div{padding:12px;border:1px solid #d8e4d8;border-radius:10px}.stats strong{display:block;font-size:23px;margin-top:5px}table{width:100%;border-collapse:collapse;margin:16px 0}td,th{border:1px solid #d8e4d8;padding:10px;text-align:left}th{background:#edf5ed}.note{color:#667;font-size:12px}@media print{button{display:none}body{margin:0 auto}}</style></head><body><h1>Rapor Perkembangan Belajar</h1><p>Gumbara Loka · Leutik lemburna, jembar pangaweruhna.</p><div class="meta"><div><b>Nama lengkap</b><br>${safeReportText(a.fullName||a.username)}</div><div><b>Nama tampilan</b><br>${safeReportText(a.displayName||a.fullName||a.username)}</div><div><b>Email / ID</b><br>${safeReportText(a.email||'—')} / @${safeReportText(a.username)}</div><div><b>Tanggal terdaftar</b><br>${created}</div></div><h2>Ringkasan capaian</h2><div class="stats"><div>Total XP<strong>${s.xp}</strong></div><div>Pangkat<strong>${safeReportText(rank)}</strong></div><div>Level selesai<strong>${s.completed}/50</strong></div><div>Lencana terkumpul<strong>${s.badges}</strong></div><div>Streak saat ini<strong>${s.streak} hari</strong></div><div>Level terbuka<strong>${s.unlocked}/50</strong></div></div><h2>Progres per wilayah</h2><table><thead><tr><th>Wilayah</th><th>Level selesai</th><th>Status</th></tr></thead><tbody>${regionRows}</tbody></table><h2>Rincian level selesai</h2><p>${s.done.length?s.done.join(', '):'Belum ada level yang selesai.'}</p><h2>Catatan</h2><p>Rapor ini dibuat dari data lokal yang tersedia pada browser/perangkat developer. Data tantangan rinci, nilai per butir, dan penilaian rekaman belum tersedia lengkap dalam snapshot akun ini sehingga tidak ditampilkan sebagai nilai.</p><p class="note">Terakhir aktif: ${last}. Dicetak pada ${new Date().toLocaleString('id-ID')}.</p><button onclick="window.print()">Cetak / Simpan sebagai PDF</button></body></html>`}
function downloadStudentReport(){const username=$('reportStudentSelect')?.value;if(!username){$('reportMessage').textContent='Pilih siswa terlebih dahulu.';return}const a=getAccounts()[username];if(!a)return;const blob=new Blob([makeStudentReport(a)],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='Rapor_Gumbara_Loka_'+username+'.html';link.click();setTimeout(()=>URL.revokeObjectURL(url),1500);$('reportMessage').textContent='Rapor berhasil dibuat. Buka file HTML untuk mencetak atau menyimpannya sebagai PDF.'}
function exportStudentCSV(){const list=Object.values(getAccounts());const rows=[['Nama lengkap','Nama tampilan','Email','ID akun','Tanggal daftar','Terakhir aktif','XP','Pangkat','Level selesai','Level terbuka','Lencana','Streak']];list.forEach(a=>{const s=accountStats(a),r=(window.GL_BADGE_CATALOG?.ranks||[]).filter(x=>s.xp>=x.xp).slice(-1)[0];rows.push([a.fullName||a.username,a.displayName||'',a.email||'',a.username,a.createdAt||'',a.lastSeen||'',s.xp,r?.name||'Pangumbara',s.completed,s.unlocked,s.badges,s.streak])});const csv='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Rekap_Pengguna_Gumbara_Loka.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)}
$('downloadStudentReport')?.addEventListener('click',downloadStudentReport);$('exportStudentCSV')?.addEventListener('click',exportStudentCSV);

// Bootstrap moved below upgraded i18n/auth/developer suite


// ============================================================================
// UPGRADE V8.8: FULL SYNCED I18N (ID <-> SU), FORGOT PASSWORD, PLAYER & DEV
// MAINTENANCE SUITE, AND PRINT-READY RECAP REPORTS (A4 CLASS & INDIVIDUAL)
// ============================================================================
const I18N_FULL = {
 id: {
  authTitle: 'Wilujeng sumping di Gumbara Loka!',
  authSubtitle: 'Masuk atau buat akun untuk menyimpan perjalananmu di perangkat ini.',
  loginTab: 'Masuk',
  registerTab: 'Daftar',
  emailLabel: 'Email',
  emailPlaceholder: 'nama@email.com',
  identifierLabel: 'Nama pengguna atau email',
  identifierPlaceholder: 'Contoh: ulwan08 atau nama@email.com',
  fullNameLabel: 'Nama lengkap',
  fullNamePlaceholder: 'Contoh: Ulwan Dhiyaul Haq',
  passwordLabel: 'Kata sandi',
  passwordPlaceholder: 'Masukkan kata sandi',
  showPass: 'Lihat',
  hidePass: 'Sembunyikan',
  passRulesTitle: 'Ketentuan kata sandi:',
  passExample: 'Contoh format: SundaGame8! (jangan gunakan contoh ini sebagai kata sandi pribadi).',
  displayNameLabel: 'Nama yang ditampilkan',
  displayNamePlaceholder: 'Nama pemain',
  loginBtn: 'Masuk ke Petualangan',
  registerBtn: 'Buat Akun',
  forgotPassBtn: 'Lupa kata sandi?',
  closeBtn: 'Tutup',
  fpTitle: '🔑 Bantuan Lupa Kata Sandi',
  fpDesc: 'Pilih atur ulang mandiri dengan mencocokkan data akunmu, atau kirim permintaan bantuan ke developer.',
  fpTabSelf: 'Reset Mandiri',
  fpTabDev: 'Tanya Developer',
  fpEmailLabel: 'Email terdaftar',
  fpFullNameLabel: 'Nama lengkap terdaftar',
  fpFullNamePlaceholder: 'Sesuai nama saat mendaftar',
  fpNewPassLabel: 'Kata sandi baru',
  fpNewPassPlaceholder: 'Min. 8 karakter, huruf besar, kecil, angka, simbol',
  fpSelfSubmit: 'Atur Ulang Kata Sandi',
  fpDevIdLabel: 'Nama pengguna, email, atau nama lengkap',
  fpDevNoteLabel: 'Catatan singkat (opsional)',
  fpDevNotePlaceholder: 'Contoh: Lupa sandi sejak minggu lalu',
  fpDevSubmit: 'Kirim Permintaan ke Developer',
  devAccess: 'Akses khusus developer',
  devLoginTitle: 'Login Developer',
  devLoginDesc: 'Akses terpisah dari akun pemain. Akun awal prototipe lokal: ID admin. Kata sandi awal tercantum di README; segera ubah melalui panel developer sebelum proyek dibagikan.',
  devIdLabel: 'ID developer',
  devPassLabel: 'Kata sandi developer',
  devPassPlaceholder: 'Masukkan kata sandi developer',
  devLoginBtn: 'Masuk sebagai developer',
  authProtoNote: 'Catatan prototype: akun dan progres tersimpan hanya di browser/perangkat ini. Developer hanya dapat melihat akun yang dibuat pada browser ini.',
  settingsHead: '⚙️ Pengaturan Pemain',
  settingsDesc: 'Atur bahasa, tampilan, musik latar, profil, dan keamanan akunmu.',
  setPrefTitle: '🎨 Tampilan, Bahasa & Audio',
  setLangLabel: 'Bahasa antarmuka',
  setThemeLabel: 'Tampilan',
  themeLight: 'Terang',
  themeDark: 'Gelap',
  setMusicLabel: 'Musik latar',
  optOn: 'Aktif',
  optOff: 'Nonaktif',
  setVolumeLabel: 'Volume musik',
  setReminderLabel: 'Pengingat harian',
  setReminderHint: 'Pengingat memakai notifikasi browser jika izin diberikan. Browser mungkin tidak mengirim notifikasi saat game ditutup.',
  setAudioHint: 'Musik Pupuh mulai diputar setelah klik pertama sesuai aturan audio browser.',
  save: 'Simpan Pengaturan',
  setAvatarTitle: '🧑 Profil dan Avatar',
  setAvatarDesc: 'Unggah foto profil atau pilih salah satu dari 10 avatar Gumbara Loka.',
  setUploadLabel: 'Unggah foto profil',
  setUploadHint: 'Format JPG, PNG, atau WebP. Foto diperkecil untuk penyimpanan lokal.',
  setChooseAvatar: 'Pilih Avatar',
  setUseAvatarBtn: 'Gunakan avatar pilihan',
  setSaveAvatarBtn: 'Simpan foto/avatar',
  setAccountTitle: '👤 Perbarui Akun & Kata Sandi',
  setAccountDesc: 'Masukkan kata sandi saat ini untuk mengonfirmasi perubahan. Kosongkan kata sandi baru jika tidak ingin menggantinya.',
  setCurrPassLabel: 'Kata sandi saat ini',
  setCurrPassPlaceholder: 'Konfirmasi kata sandi saat ini',
  setNewPassLabel: 'Kata sandi baru (opsional)',
  setNewPassPlaceholder: 'Isi jika ingin mengganti kata sandi',
  setNewPassRule: 'Kata sandi baru: minimal 8 karakter, huruf besar, huruf kecil, angka, dan simbol.',
  setUpdateAccountBtn: 'Perbarui akun',
  backMap: 'Kembali ke peta',
  logout: 'Keluar akun',
  devPanelTitle: '🛠️ Panel Developer & Maintenance',
  devPanelDesc: 'Kelola maintenance game, pantau progres pemain, cetak rekap raport, dan bantu permintaan reset kata sandi.',
  devNavPlayers: '👥 Pantau Pemain',
  devNavReports: '📊 Raport & Cetak',
  devNavMaint: '🛠️ Maintenance & Backup',
  devNavEditor: '🧩 Editor Konten',
  devNavAccounts: '🔐 Akun Developer',
  devThemeTitle: '🌓 Tampilan & Bahasa Panel',
  devThemeLabel: 'Mode tampilan',
  devThemeDesc: 'Tema dan bahasa langsung diterapkan ke seluruh halaman aplikasi.',
  devMaintTitle: '🛠️ Maintenance, Simulasi & Backup',
  devUnlockBtn: 'Kunci ulang level berurutan',
  devClearBtn: 'Hapus progres aktif',
  devCompleteBtn: 'Tandai level sekarang selesai',
  devBackupBtn: '💾 Backup Semua Data Lokal (JSON)',
  devRestoreLabel: 'Restore Backup Penuh (JSON)',
  devExportLevelBtn: 'Ekspor progres/level saja (JSON)',
  devImportLevelLabel: 'Impor progres/level (JSON)',
  devCmsTitle: '🖊️ Editor tampilan dan teks game',
  devAccountsTitle: '🔐 Kelola akun developer',
  devResetTitle: '🔑 Permintaan Reset Kata Sandi & Kontak Bantuan',
  devResetDesc: 'Pantau pemain yang lupa kata sandi, buat kata sandi sementara dalam sekali klik, dan atur kontak bantuan developer yang tampil di halaman login.',
  devResetListTitle: 'Daftar permintaan masuk',
  devContactTitle: 'Kontak bantuan untuk pemain',
  devContactNameLabel: 'Nama guru / developer',
  devContactInfoLabel: 'Kontak atau instruksi bantuan (WhatsApp / Email / Ruang kelas)',
  devSaveContactBtn: 'Simpan kontak bantuan',
  devReportTitle: '📊 Statistik Pengguna & Rekap Raport Siap Cetak',
  devReportDesc: 'Ringkasan dihitung dari seluruh akun pemain pada browser ini. Rekap raport kelas maupun raport individu dapat langsung dicetak (A4) atau disimpan sebagai PDF dan CSV.',
  statTotal: 'Total terdaftar',
  statActive: 'Aktif 30 hari',
  statAvgXp: 'Rata-rata XP',
  statAvgDone: 'Rata-rata level',
  chartMonthly: 'Pendaftaran per bulan',
  chartYearly: 'Pendaftaran per tahun',
  reportClassLabel: 'Nama kelas / rombel (untuk kop raport)',
  reportTeacherLabel: 'Nama guru / penilai (untuk tanda tangan)',
  printClassRecapBtn: '🖨️ Cetak Rekap Raport Semua Pemain (Siap Print)',
  downloadClassRecapBtn: '📄 Unduh Rekap Raport (HTML)',
  exportCsvBtn: '📥 Ekspor Rekap Lengkap (CSV)',
  reportSelectStudent: 'Raport individu per pemain',
  printStudentBtn: '🖨️ Cetak Raport Siswa',
  downloadStudentBtn: '📄 Unduh Raport Siswa (HTML)',
  reportHint: 'Rekap raport otomatis diformat rapi ukuran A4 siap cetak atau simpan ke PDF.',
  devPlayersTitle: '👥 Pantau Progres Pemain',
  devPlayersDesc: 'Cari, filter, pantau progres tiap pemain, cetak raport individu, atau reset kata sandi pemain langsung dari tabel ini.',
  devSearchPlaceholder: 'Cari nama, email, atau ID...',
  filterAll: 'Semua status',
  filterActive: 'Aktif (7 hari)',
  filterHalf: 'Progres >= 50%',
  filterDone: 'Tamat (50/50)',
  filterNew: 'Belum mulai',
  sortXp: 'Urutkan: XP Tertinggi',
  sortCompleted: 'Urutkan: Level Selesai',
  sortRecent: 'Urutkan: Terbaru Aktif',
  sortName: 'Urutkan: Nama A-Z',
  refreshBtn: 'Muat ulang',
  devStatusTitle: 'Status sistem',
  devBackGame: 'Kembali ke game',
  devBackLogin: 'Ke halaman login / keluar akun',
  guestProgressHint: 'Masuk untuk menyimpan progres petualangan.',
  guestDoneCount: '0 dari 50 level selesai'
 },
 su: {
  authTitle: 'Wilujeng sumping di Gumbara Loka!',
  authSubtitle: 'Asup atawa jieun akun pikeun nyimpen lalampahan anjeun dina perangkat ieu.',
  loginTab: 'Asup',
  registerTab: 'Daptar',
  emailLabel: 'Surélék (Email)',
  emailPlaceholder: 'ngaran@email.com',
  identifierLabel: 'Ngaran pamaké atawa surélék',
  identifierPlaceholder: 'Conto: ulwan08 atawa ngaran@email.com',
  fullNameLabel: 'Ngaran lengkep',
  fullNamePlaceholder: 'Conto: Ulwan Dhiyaul Haq',
  passwordLabel: 'Kecap sandi',
  passwordPlaceholder: 'Lebetkeun kecap sandi',
  showPass: 'Témbongkeun',
  hidePass: 'Sumputkeun',
  passRulesTitle: 'Katangtuan kecap sandi:',
  passExample: 'Conto format: SundaGame8! (ulah nganggo conto ieu pikeun kecap sandi pribadi).',
  displayNameLabel: 'Ngaran pintonan',
  displayNamePlaceholder: 'Ngaran pamaén',
  loginBtn: 'Asup kana Lalampahan',
  registerBtn: 'Jieun Akun',
  forgotPassBtn: 'Poho kecap sandi?',
  closeBtn: 'Tutup',
  fpTitle: '🔑 Pitulung Poho Kecap Sandi',
  fpDesc: 'Pilih reset mandiri ku cara nyocogkeun data akun anjeun, atawa kirim paménta pitulung ka developer.',
  fpTabSelf: 'Reset Mandiri',
  fpTabDev: 'Tanya Developer',
  fpEmailLabel: 'Surélék anu kadaptar',
  fpFullNameLabel: 'Ngaran lengkep anu kadaptar',
  fpFullNamePlaceholder: 'Luyu jeung ngaran nalika daptar',
  fpNewPassLabel: 'Kecap sandi anyar',
  fpNewPassPlaceholder: 'Min. 8 karakter, aksara gedé, leutik, angka, simbol',
  fpSelfSubmit: 'Setél Ulang Kecap Sandi',
  fpDevIdLabel: 'Ngaran pamaké, surélék, atawa ngaran lengkep',
  fpDevNoteLabel: 'Catetan singget (opsional)',
  fpDevNotePlaceholder: 'Conto: Poho kecap sandi ti minggu kamari',
  fpDevSubmit: 'Kirim Paménta ka Developer',
  devAccess: 'Aksés husus developer',
  devLoginTitle: 'Asup Developer',
  devLoginDesc: 'Aksés misah tina akun pamaén. Akun awal prototipe lokal: ID admin. Kecap sandi awal aya dina README; geura robah dina panel developer saméméh dibagikeun.',
  devIdLabel: 'ID developer',
  devPassLabel: 'Kecap sandi developer',
  devPassPlaceholder: 'Lebetkeun kecap sandi developer',
  devLoginBtn: 'Asup salaku developer',
  authProtoNote: 'Catetan prototipe: akun jeung kamajuan disimpen ngan dina browser/perangkat ieu. Developer ngan bisa ningali akun anu dijieun dina browser ieu.',
  settingsHead: '⚙️ Pangaturan Pamaén',
  settingsDesc: 'Atur basa, tampilan, musik latar, profil, jeung kaamanan akun anjeun.',
  setPrefTitle: '🎨 Tampilan, Basa & Audio',
  setLangLabel: 'Basa antarmuka',
  setThemeLabel: 'Tampilan',
  themeLight: 'Caang',
  themeDark: 'Poék',
  setMusicLabel: 'Musik latar',
  optOn: 'Aktip',
  optOff: 'Pareum',
  setVolumeLabel: 'Volume musik',
  setReminderLabel: 'Pangéling poéan',
  setReminderHint: 'Pangéling maké notifikasi browser upami diidinan. Browser bisa jadi teu ngirim notifikasi nalika game ditutup.',
  setAudioHint: 'Musik Pupuh mimiti disetél sanggeus klik kahiji luyu jeung aturan audio browser.',
  save: 'Simpen Pangaturan',
  setAvatarTitle: '🧑 Profil jeung Avatar',
  setAvatarDesc: 'Unggah poto profil atawa pilih salah sahiji tina 10 avatar Gumbara Loka.',
  setUploadLabel: 'Unggah poto profil',
  setUploadHint: 'Format JPG, PNG, atawa WebP. Poto dileutikan pikeun panyimpenan lokal.',
  setChooseAvatar: 'Pilih Avatar',
  setUseAvatarBtn: 'Anggo avatar pilihan',
  setSaveAvatarBtn: 'Simpen poto/avatar',
  setAccountTitle: '👤 Apdét Akun & Kecap Sandi',
  setAccountDesc: 'Lebetkeun kecap sandi ayeuna pikeun mastikeun parobahan. Kosongkeun kecap sandi anyar upami teu hoyong diganti.',
  setCurrPassLabel: 'Kecap sandi ayeuna',
  setCurrPassPlaceholder: 'Konfirmasi kecap sandi ayeuna',
  setNewPassLabel: 'Kecap sandi anyar (opsional)',
  setNewPassPlaceholder: 'Eusian upami hoyong ngaganti kecap sandi',
  setNewPassRule: 'Kecap sandi anyar: minimal 8 karakter, aksara gedé, aksara leutik, angka, jeung simbol.',
  setUpdateAccountBtn: 'Apdét akun',
  backMap: 'Balik ka peta',
  logout: 'Kaluar akun',
  devPanelTitle: '🛠️ Panel Developer & Pangropéa',
  devPanelDesc: 'Atur pangropéa game, pantau kamajuan pamaén, citak rekap raport, jeung bantu paménta reset kecap sandi.',
  devNavPlayers: '👥 Pantau Pamaén',
  devNavReports: '📊 Raport & Citak',
  devNavMaint: '🛠️ Pangropéa & Cadangan',
  devNavEditor: '🧩 Éditor Eusi',
  devNavAccounts: '🔐 Akun Developer',
  devThemeTitle: '🌓 Tampilan & Basa Panel',
  devThemeLabel: 'Mode tampilan',
  devThemeDesc: 'Téma jeung basa langsung diterapkeun ka sakabéh kaca aplikasi.',
  devMaintTitle: '🛠️ Pangropéa, Simulasi & Cadangan',
  devUnlockBtn: 'Konci ulang level ngaruntuy',
  devClearBtn: 'Hapus kamajuan aktip',
  devCompleteBtn: 'Tandaan level ayeuna réngsé',
  devBackupBtn: '💾 Cadangkeun Sadaya Data Lokal (JSON)',
  devRestoreLabel: 'Pulihkeun Cadangan Lengkep (JSON)',
  devExportLevelBtn: 'Ékspor kamajuan/level wungkul (JSON)',
  devImportLevelLabel: 'Impor kamajuan/level (JSON)',
  devCmsTitle: '🖊️ Éditor tampilan jeung téks game',
  devAccountsTitle: '🔐 Kelola akun developer',
  devResetTitle: '🔑 Paménta Reset Kecap Sandi & Kontak Pitulung',
  devResetDesc: 'Pantau pamaén anu poho kecap sandi, jieun kecap sandi samentara ku sakali klik, jeung atur kontak pitulung developer di kaca asup.',
  devResetListTitle: 'Daptar paménta anu asup',
  devContactTitle: 'Kontak pitulung pikeun pamaén',
  devContactNameLabel: 'Ngaran guru / developer',
  devContactInfoLabel: 'Kontak atawa pituduh pitulung (WhatsApp / Surélék / Kelas)',
  devSaveContactBtn: 'Simpen kontak pitulung',
  devReportTitle: '📊 Statistik Pamaké & Rekap Raport Siap Citak',
  devReportDesc: 'Ringkesan diitung tina sakabéh akun pamaén dina browser ieu. Rekap raport kelas jeung individu bisa langsung dicitak (A4) atawa disimpen jadi PDF jeung CSV.',
  statTotal: 'Jumlah kadaptar',
  statActive: 'Aktip 30 poé',
  statAvgXp: 'Rata-rata XP',
  statAvgDone: 'Rata-rata level',
  chartMonthly: 'Pandaptaran per bulan',
  chartYearly: 'Pandaptaran per taun',
  reportClassLabel: 'Ngaran kelas / rombel (pikeun kop raport)',
  reportTeacherLabel: 'Ngaran guru / panilai (pikeun tanda tangan)',
  printClassRecapBtn: '🖨️ Citak Rekap Raport Sadaya Pamaén (Siap Citak)',
  downloadClassRecapBtn: '📄 Unduh Rekap Raport (HTML)',
  exportCsvBtn: '📥 Ékspor Rekap Lengkep (CSV)',
  reportSelectStudent: 'Raport individu per pamaén',
  printStudentBtn: '🖨️ Citak Raport Siswa',
  downloadStudentBtn: '📄 Unduh Raport Siswa (HTML)',
  reportHint: 'Rekap raport otomatis dirapihkeun ukuran A4 siap citak atawa simpen ka PDF.',
  devPlayersTitle: '👥 Pantau Kamajuan Pamaén',
  devPlayersDesc: 'Téangan, saring, pantau kamajuan unggal pamaén, citak raport individu, atawa reset kecap sandi langsung tina tabél ieu.',
  devSearchPlaceholder: 'Téangan ngaran, surélék, atawa ID...',
  filterAll: 'Sadaya status',
  filterActive: 'Aktip (7 poé)',
  filterHalf: 'Kamajuan >= 50%',
  filterDone: 'Tamat (50/50)',
  filterNew: 'Can ngamimitian',
  sortXp: 'Urutkeun: XP Pangluhurna',
  sortCompleted: 'Urutkeun: Level Réngsé',
  sortRecent: 'Urutkeun: Panganyarna Aktip',
  sortName: 'Urutkeun: Ngaran A-Z',
  refreshBtn: 'Muat ulang',
  devStatusTitle: 'Status sistem',
  devBackGame: 'Balik ka game',
  devBackLogin: 'Ka kaca asup / kaluar akun',
  guestProgressHint: 'Asup heula pikeun nyimpen kamajuan lalampahan.',
  guestDoneCount: '0 tina 50 level réngsé'
 }
};

function tFull(key){
 const l = currentLang();
 return (I18N_FULL[l] && I18N_FULL[l][key]) || I18N_FULL.id[key] || '';
}

const _origApplyLanguage = applyLanguage;
applyLanguage = function(lang){
 const l = lang === 'su' ? 'su' : 'id';
 _origApplyLanguage(l);
 if($('settingsLanguageSelect')) $('settingsLanguageSelect').value = l;
 if($('devLanguageSelect')) $('devLanguageSelect').value = l;
 document.querySelectorAll('[data-i18n]').forEach(el => {
  const k = el.dataset.i18n;
  if(k === 'devNavReset') return; // preserve live badge span
  const val = tFull(k);
  if(val) el.textContent = val;
 });
 const resetNav = document.querySelector('[data-i18n="devNavReset"]');
 if(resetNav){
  const cnt = getResetRequests().filter(r => r.status === 'pending').length;
  resetNav.innerHTML = (l === 'su' ? '🔑 Reset Sandi ' : '🔑 Reset Sandi ') + `<span id="resetReqBadge" class="badge-pill-count ${cnt===0?'zero':''}">${cnt}</span>`;
 }
 document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
  const val = tFull(el.dataset.i18nPlaceholder);
  if(val) el.setAttribute('placeholder', val);
 });
 if($('authSubmit')) $('authSubmit').textContent = (authMode === 'register') ? tFull('registerBtn') : tFull('loginBtn');
 if($('togglePassword')){
  const showing = $('authPassword') && $('authPassword').type === 'text';
  $('togglePassword').textContent = showing ? tFull('hidePass') : tFull('showPass');
 }
 updatePasswordRules();
 updateAccountUI();
 renderForgotDevContact();
 if($('developer') && !$('developer').classList.contains('hidden')){
  renderResetRequests();
  renderPlayersDashboardWithStats();
 }
};

updatePasswordRules = function(){
 const p = ($('authPassword') && $('authPassword').value) || '';
 const su = currentLang() === 'su';
 const labels = su ? {
  ruleLength: 'Minimal 8 karakter',
  ruleUpper: 'Ngandung aksara gedé (A-Z)',
  ruleLower: 'Ngandung aksara leutik (a-z)',
  ruleNumber: 'Ngandung angka (0-9)',
  ruleSymbol: 'Ngandung simbol (!@#$ jeung sajabana)'
 } : {
  ruleLength: 'Minimal 8 karakter',
  ruleUpper: 'Mengandung huruf besar (A-Z)',
  ruleLower: 'Mengandung huruf kecil (a-z)',
  ruleNumber: 'Mengandung angka (0-9)',
  ruleSymbol: 'Mengandung simbol (!@#$ dan sejenisnya)'
 };
 const checks = [['ruleLength', p.length>=8], ['ruleUpper', /[A-Z]/.test(p)], ['ruleLower', /[a-z]/.test(p)], ['ruleNumber', /[0-9]/.test(p)], ['ruleSymbol', /[^A-Za-z0-9]/.test(p)]];
 checks.forEach(([id, ok]) => {
  if(!$(id)) return;
  $(id).textContent = (ok ? '✓ ' : '○ ') + labels[id];
  $(id).style.color = ok ? '#287443' : '';
 });
};

setAuthMode = function(mode){
 authMode = mode;
 $('showLogin').className = mode==='login' ? 'primary' : 'secondary';
 $('showRegister').className = mode==='register' ? 'primary' : 'secondary';
 $('authSubmit').textContent = mode==='login' ? tFull('loginBtn') : tFull('registerBtn');
 $('emailField').classList.toggle('hidden', mode!=='register');
 $('usernameField').classList.toggle('hidden', mode!=='register');
 $('identifierField').classList.toggle('hidden', mode!=='login');
 $('displayNameField').classList.toggle('hidden', mode!=='register');
 $('passwordRules').classList.toggle('hidden', mode!=='register');
 if($('forgotRow')) $('forgotRow').classList.toggle('hidden', mode!=='login');
 if(mode!=='login' && $('forgotPasswordBox')) $('forgotPasswordBox').classList.add('hidden');
 $('authEmail').required = mode==='register';
 $('authUsername').required = mode==='register';
 $('authUsername').autocomplete = 'name';
 $('authIdentifier').required = mode==='login';
 $('authPassword').autocomplete = mode==='login' ? 'current-password' : 'new-password';
 $('authMessage').textContent = '';
 $('authPassword').value = '';
 $('authIdentifier').value = '';
 updatePasswordRules();
};

updateAccountUI = function(){
 const a = activeAccount();
 const su = currentLang() === 'su';
 $('userBadge').textContent = a ? '👤 ' + (a.displayName || a.fullName || a.username) : (su ? 'Can asup' : 'Belum masuk');
 $('logoutBtn').classList.toggle('hidden', !a);
 $('logoutBtn').textContent = tFull('logout');
 $('logoutBtn').title = su ? 'Simpen kamajuan tur kaluar tina akun' : 'Simpan progres dan keluar dari akun';
 if(!a){
  $('totalXP').textContent='0';
  $('rewardCount').textContent='0';
  $('streak').textContent='0';
  $('livesCount').textContent='5';
  $('levelCount').textContent='0/50 level';
  if($('mapXP')) $('mapXP').textContent='0';
  if($('mapStreak')) $('mapStreak').textContent='0';
  if($('mapProgressText')) $('mapProgressText').textContent='0 / 50';
  if($('mapProgressFill')) $('mapProgressFill').style.width='0%';
  if($('progressText')) $('progressText').textContent = tFull('guestProgressHint');
  if($('progressNumbers')) $('progressNumbers').textContent = tFull('guestDoneCount');
  if($('progressFill')) $('progressFill').style.width='0%';
 }
};

if($('settingsLanguageSelect')) $('settingsLanguageSelect').addEventListener('change', () => applyLanguage($('settingsLanguageSelect').value));
if($('devLanguageSelect')) $('devLanguageSelect').addEventListener('change', () => applyLanguage($('devLanguageSelect').value));

// --- FORGOT PASSWORD & DEVELOPER RESET REQUESTS ---
const RESET_REQ_KEY = 'glResetRequests';
const DEV_CONTACT_KEY = 'glDevContact';
const REPORT_META_KEY = 'glReportMeta';

function getResetRequests(){
 try { return JSON.parse(localStorage.getItem(RESET_REQ_KEY) || '[]'); } catch(e){ return []; }
}
function saveResetRequests(list){
 localStorage.setItem(RESET_REQ_KEY, JSON.stringify(list));
 updateResetReqBadge();
}
function updateResetReqBadge(){
 const cnt = getResetRequests().filter(r => r.status === 'pending').length;
 const b = $('resetReqBadge');
 if(b){ b.textContent = String(cnt); b.classList.toggle('zero', cnt === 0); }
}
function getDevContact(){
 try {
  return {
   name: 'Guru / Developer Gumbara Loka',
   info: 'Hubungi guru atau developer di kelas untuk mendapatkan kata sandi sementara.',
   ...JSON.parse(localStorage.getItem(DEV_CONTACT_KEY) || '{}')
  };
 } catch(e){
  return { name: 'Guru / Developer Gumbara Loka', info: 'Hubungi guru atau developer di kelas untuk mendapatkan kata sandi sementara.' };
 }
}
function renderForgotDevContact(){
 const box = $('fpDevContactInfo');
 if(!box) return;
 const c = getDevContact();
 const su = currentLang() === 'su';
 box.innerHTML = `<strong>${su ? 'Kontak Developer:' : 'Kontak Developer:'} ${safeReportText(c.name)}</strong><br><span>${safeReportText(c.info)}</span>`;
}
function isValidPassword(p){
 return p.length>=8 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p);
}
function generateTempPassword(){
 const n = Math.floor(100 + Math.random()*900);
 return 'Loka' + n + '!';
}
function setForgotTab(tab){
 if(!$('fpTabSelf') || !$('fpTabDev')) return;
 $('fpTabSelf').className = tab==='self' ? 'primary' : 'secondary';
 $('fpTabDev').className = tab==='dev' ? 'primary' : 'secondary';
 $('fpSelfPanel').classList.toggle('hidden', tab!=='self');
 $('fpDevPanel').classList.toggle('hidden', tab!=='dev');
 if($('fpMessage')) $('fpMessage').textContent = '';
 renderForgotDevContact();
}

if($('forgotPasswordBtn')) $('forgotPasswordBtn').onclick = () => {
 $('forgotPasswordBox').classList.toggle('hidden');
 setForgotTab('self');
};
if($('fpCloseBtn')) $('fpCloseBtn').onclick = () => $('forgotPasswordBox').classList.add('hidden');
if($('fpTabSelf')) $('fpTabSelf').onclick = () => setForgotTab('self');
if($('fpTabDev')) $('fpTabDev').onclick = () => setForgotTab('dev');
if($('fpToggleNewPass')) $('fpToggleNewPass').onclick = () => {
 const inp = $('fpNewPass'), show = inp.type === 'password';
 inp.type = show ? 'text' : 'password';
 $('fpToggleNewPass').textContent = show ? tFull('hidePass') : tFull('showPass');
};

if($('fpSelfSubmit')) $('fpSelfSubmit').onclick = () => {
 const su = currentLang() === 'su';
 const email = ($('fpEmail').value || '').trim().toLowerCase();
 const fullName = ($('fpFullName').value || '').trim().toLowerCase();
 const newPass = $('fpNewPass').value || '';
 if(!email || !fullName){
  $('fpMessage').textContent = su ? 'Eusian surélék jeung ngaran lengkep anu kadaptar heula.' : 'Isi email dan nama lengkap yang terdaftar terlebih dahulu.';
  return;
 }
 const accounts = getAccounts();
 const acc = Object.values(accounts).find(a => (a.email||'').toLowerCase() === email && (a.fullName||'').trim().toLowerCase() === fullName);
 if(!acc){
  $('fpMessage').textContent = su ? 'Data surélék jeung ngaran lengkep teu cocog dina browser ieu. Coba tab Tanya Developer.' : 'Email dan nama lengkap tidak cocok di browser ini. Coba tab Tanya Developer.';
  return;
 }
 if(!isValidPassword(newPass)){
  $('fpMessage').textContent = su ? 'Kecap sandi anyar kudu min. 8 karakter, aya aksara gedé, leutik, angka, jeung simbol.' : 'Kata sandi baru harus minimal 8 karakter, mengandung huruf besar, kecil, angka, dan simbol.';
  return;
 }
 acc.passDemo = newPass;
 acc.lastSeen = new Date().toISOString();
 accounts[acc.username] = acc;
 localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
 const reqs = getResetRequests().map(r => r.matchedUsername === acc.username && r.status === 'pending' ? {...r, status:'resolved', resolvedAt:new Date().toISOString(), resolvedNote:'Reset mandiri oleh pemain'} : r);
 saveResetRequests(reqs);
 $('fpEmail').value = ''; $('fpFullName').value = ''; $('fpNewPass').value = '';
 $('fpMessage').textContent = su ? `Kecap sandi akun @${acc.username} parantos dirobah. Mangga langsung asup!` : `Kata sandi akun @${acc.username} berhasil diperbarui. Silakan langsung masuk!`;
};

if($('fpDevSubmit')) $('fpDevSubmit').onclick = () => {
 const su = currentLang() === 'su';
 const identifier = ($('fpDevIdentifier').value || '').trim();
 const note = ($('fpDevNote').value || '').trim();
 if(!identifier){
  $('fpMessage').textContent = su ? 'Tulis ngaran pamaké, surélék, atawa ngaran lengkep anjeun heula.' : 'Masukkan nama pengguna, email, atau nama lengkapmu terlebih dahulu.';
  return;
 }
 const low = identifier.toLowerCase();
 const accounts = getAccounts();
 const acc = accounts[low] || Object.values(accounts).find(a => (a.email||'').toLowerCase() === low || (a.fullName||'').toLowerCase() === low);
 const reqs = getResetRequests();
 reqs.unshift({
  id: 'req_' + Date.now(),
  identifier,
  matchedUsername: acc ? acc.username : '',
  fullName: acc ? (acc.fullName || acc.username) : identifier,
  email: acc ? (acc.email || '') : '',
  note,
  createdAt: new Date().toISOString(),
  status: 'pending'
 });
 saveResetRequests(reqs);
 $('fpDevIdentifier').value = ''; $('fpDevNote').value = '';
 $('fpMessage').textContent = su
  ? 'Paménta reset kecap sandi geus dikirim ka Panel Developer. Mangga wartosan guru/developer pikeun meunangkeun kecap sandi samentara.'
  : 'Permintaan reset kata sandi berhasil dikirim ke Panel Developer. Silakan hubungi guru/developer untuk mendapatkan kata sandi sementara.';
};

function resetPlayerPasswordByDev(username, reqId=null){
 const su = currentLang() === 'su';
 const accounts = getAccounts();
 const acc = accounts[username];
 if(!acc){ alert(su ? 'Akun pamaén teu kapanggih.' : 'Akun pemain tidak ditemukan.'); return; }
 const suggested = generateTempPassword();
 const entered = prompt(
  su ? `Setél kecap sandi anyar pikeun ${acc.fullName || acc.username} (@${acc.username}).\nAnjeun bisa langsung maké sandi samentara di handap atawa ngetik sandi séjén (min. 8 karakter, aksara gedé, leutik, angka, simbol):`
     : `Setel kata sandi baru untuk ${acc.fullName || acc.username} (@${acc.username}).\nKamu bisa langsung memakai sandi sementara di bawah atau mengetik sandi lain (min. 8 karakter, huruf besar, kecil, angka, simbol):`,
  suggested
 );
 if(entered === null) return;
 const newPass = entered.trim();
 if(!isValidPassword(newPass)){
  alert(su ? 'Kecap sandi teu nyumponan syarat (min. 8 karakter, aksara gedé, leutik, angka, simbol).' : 'Kata sandi belum memenuhi syarat (min. 8 karakter, huruf besar, kecil, angka, simbol).');
  return;
 }
 acc.passDemo = newPass;
 accounts[username] = acc;
 localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
 const reqs = getResetRequests().map(r => (r.id === reqId || (r.matchedUsername === username && r.status === 'pending')) ? {...r, status:'resolved', resolvedAt:new Date().toISOString(), tempPassword:newPass} : r);
 saveResetRequests(reqs);
 if(navigator.clipboard && navigator.clipboard.writeText){
  navigator.clipboard.writeText(newPass).catch(()=>{});
 }
 renderResetRequests();
 renderPlayersDashboardWithStats();
 alert(su ? `Kecap sandi anyar pikeun @${username}: ${newPass}\nMangga pasihkeun ka pamaén supados tiasa asup deui.` : `Kata sandi baru untuk @${username}: ${newPass}\nSilakan berikan kepada pemain agar bisa masuk kembali.`);
}

function renderResetRequests(){
 const box = $('devResetRequestsList');
 if(!box) return;
 const su = currentLang() === 'su';
 const c = getDevContact();
 if($('devContactName')) $('devContactName').value = c.name || '';
 if($('devContactInfo')) $('devContactInfo').value = c.info || '';
 const reqs = getResetRequests();
 updateResetReqBadge();
 if(!reqs.length){
  box.innerHTML = `<p class="small">${su ? 'Acan aya paménta reset kecap sandi.' : 'Belum ada permintaan reset kata sandi.'}</p>`;
  return;
 }
 box.innerHTML = reqs.map(r => {
  const isDone = r.status === 'resolved';
  const dt = r.createdAt ? new Date(r.createdAt).toLocaleString('id-ID') : '-';
  return `<div class="reset-req-card ${isDone ? 'resolved' : ''}">
   <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
    <strong>${safeReportText(r.fullName || r.identifier)} ${r.matchedUsername ? '(@'+safeReportText(r.matchedUsername)+')' : ''}</strong>
    <span class="small">${isDone ? (su ? '✅ Réngsé' : '✅ Selesai') : (su ? '⏳ Nungguan' : '⏳ Menunggu')}</span>
   </div>
   <div class="small">${safeReportText(r.email || r.identifier)} · ${dt}</div>
   ${r.note ? `<div class="small" style="margin-top:4px">"${safeReportText(r.note)}"</div>` : ''}
   ${r.tempPassword ? `<div class="small" style="margin-top:4px"><strong>${su ? 'Sandi samentara:' : 'Sandi sementara:'}</strong> <code>${safeReportText(r.tempPassword)}</code></div>` : ''}
   <div class="dev-table-actions" style="margin-top:8px">
    ${r.matchedUsername ? `<button type="button" class="primary" data-reset-req-user="${safeReportText(r.matchedUsername)}" data-reset-req-id="${safeReportText(r.id)}">${su ? '🔑 Setél Sandi Anyar' : '🔑 Setel Sandi Baru'}</button>` : `<span class="small">${su ? 'Akun teu kapanggih di browser ieu' : 'Akun tidak ditemukan di browser ini'}</span>`}
    <button type="button" class="secondary" data-del-req="${safeReportText(r.id)}">${su ? 'Hapus' : 'Hapus'}</button>
   </div>
  </div>`;
 }).join('');
 box.querySelectorAll('[data-reset-req-user]').forEach(btn => {
  btn.onclick = () => resetPlayerPasswordByDev(btn.dataset.resetReqUser, btn.dataset.resetReqId);
 });
 box.querySelectorAll('[data-del-req]').forEach(btn => {
  btn.onclick = () => {
   saveResetRequests(getResetRequests().filter(x => x.id !== btn.dataset.delReq));
   renderResetRequests();
  };
 });
}

if($('saveDevContactBtn')) $('saveDevContactBtn').onclick = () => {
 const su = currentLang() === 'su';
 const name = ($('devContactName').value || '').trim() || 'Guru / Developer Gumbara Loka';
 const info = ($('devContactInfo').value || '').trim() || 'Hubungi guru atau developer untuk bantuan reset sandi.';
 localStorage.setItem(DEV_CONTACT_KEY, JSON.stringify({ name, info }));
 renderForgotDevContact();
 if($('devContactMessage')) $('devContactMessage').textContent = su ? 'Kontak pitulung developer parantos disimpen.' : 'Kontak bantuan developer berhasil disimpan.';
};

// --- ENHANCED PLAYER MONITORING, RANK/DIVISION, & PRINT-READY RECAP REPORTS ---
function getReportMeta(){
 try {
  return { classLabel: 'Kelas VIII', teacherName: getDevContact().name || 'Guru Basa Sunda', ...JSON.parse(localStorage.getItem(REPORT_META_KEY) || '{}') };
 } catch(e){
  return { classLabel: 'Kelas VIII', teacherName: 'Guru Basa Sunda' };
 }
}
function saveReportMeta(){
 const meta = {
  classLabel: ($('reportClassLabel')?.value || '').trim() || 'Kelas VIII',
  teacherName: ($('reportTeacherName')?.value || '').trim() || getDevContact().name || 'Guru Basa Sunda'
 };
 localStorage.setItem(REPORT_META_KEY, JSON.stringify(meta));
 return meta;
}
function playerRankName(xp){
 const ranks = (window.GL_BADGE_CATALOG?.ranks || []).filter(r => xp >= r.xp);
 return ranks[ranks.length - 1]?.name || 'Pangumbara';
}
function playerDivisionName(a){
 const score = typeof leagueScore === 'function' ? leagueScore(a) : accountStats(a).xp;
 if(score >= 11000) return 'Jawara Utama';
 if(score >= 6500) return 'Berlian';
 if(score >= 3000) return 'Emas';
 if(score >= 1000) return 'Perak';
 return 'Perunggu';
}
function playerPredicate(completedCount, su=false){
 if(completedCount >= 50) return su ? 'Tuntas Paripurna' : 'Tuntas Paripurna';
 if(completedCount >= 35) return su ? 'Sae Pisan' : 'Sangat Baik';
 if(completedCount >= 20) return su ? 'Sae' : 'Baik';
 if(completedCount >= 1) return su ? 'Nuju Mekar' : 'Berkembang';
 return su ? 'Acan Ngamimitian' : 'Belum Mulai';
}
function regionCountsForAccount(s){
 return [0,1,2,3,4].map(i => s.done.filter(n => n >= i*10+1 && n <= (i+1)*10).length);
}

renderPlayersDashboard = function(){
 const accounts = getAccounts();
 const su = currentLang() === 'su';
 const q = ($('devPlayerSearch')?.value || '').trim().toLowerCase();
 const filter = $('devPlayerFilter')?.value || 'all';
 const sort = $('devPlayerSort')?.value || 'xp';
 const weekAgo = Date.now() - 7*86400000;

 let list = Object.values(accounts).map(a => ({ a, s: accountStats(a) }));
 if(q){
  list = list.filter(({a}) => (a.fullName||'').toLowerCase().includes(q) || (a.displayName||'').toLowerCase().includes(q) || (a.email||'').toLowerCase().includes(q) || (a.username||'').toLowerCase().includes(q));
 }
 if(filter === 'active') list = list.filter(({a}) => a.lastSeen && new Date(a.lastSeen).getTime() >= weekAgo);
 else if(filter === 'half') list = list.filter(({s}) => s.completed >= 25);
 else if(filter === 'done') list = list.filter(({s}) => s.completed >= 50);
 else if(filter === 'new') list = list.filter(({s}) => s.completed === 0);

 list.sort((x, y) => {
  if(sort === 'completed') return y.s.completed - x.s.completed || y.s.xp - x.s.xp;
  if(sort === 'recent') return new Date(y.a.lastSeen || y.a.createdAt || 0) - new Date(x.a.lastSeen || x.a.createdAt || 0);
  if(sort === 'name') return (x.a.fullName || x.a.username).localeCompare(y.a.fullName || y.a.username, 'id');
  return y.s.xp - x.s.xp || y.s.completed - x.s.completed;
 });

 if(!list.length){
  $('playersDashboard').innerHTML = `<p class="small">${su ? 'Teu aya akun pamaén anu cocog dina browser ieu.' : 'Tidak ada akun pemain yang cocok di browser ini.'}</p>`;
  return;
 }

 $('playersDashboard').innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:12px">
  <thead><tr>
   <th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">${su ? 'Pamaén' : 'Pemain'}</th>
   <th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">${su ? 'Surélék / ID' : 'Email / ID'}</th>
   <th style="text-align:center;padding:8px;border-bottom:1px solid var(--line)">XP & ${su ? 'Pangkat' : 'Pangkat'}</th>
   <th style="text-align:center;padding:8px;border-bottom:1px solid var(--line)">${su ? 'Divisi' : 'Divisi'}</th>
   <th style="text-align:center;padding:8px;border-bottom:1px solid var(--line)">${su ? 'Kamajuan' : 'Progres'}</th>
   <th style="text-align:center;padding:8px;border-bottom:1px solid var(--line)">${su ? 'Lencana / Streak' : 'Lencana / Streak'}</th>
   <th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">${su ? 'Aktip Panungtung' : 'Terakhir Aktif'}</th>
   <th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">${su ? 'Aksi' : 'Aksi'}</th>
  </tr></thead>
  <tbody>` + list.map(({a, s}) => {
   const pct = Math.round((s.completed / 50) * 100);
   const rank = playerRankName(s.xp);
   const divName = playerDivisionName(a);
   return `<tr data-player-user="${safeReportText(a.username)}" tabindex="0" role="button" style="cursor:pointer">
    <td style="padding:8px;border-bottom:1px solid var(--line)"><strong>${safeReportText(a.fullName||a.username)}</strong><br><span class="small">${safeReportText(a.displayName||a.fullName||a.username)}</span></td>
    <td style="padding:8px;border-bottom:1px solid var(--line)">${safeReportText(a.email||'-')}<br><span class="small">@${safeReportText(a.username)}</span></td>
    <td style="text-align:center;padding:8px;border-bottom:1px solid var(--line)"><strong>${s.xp.toLocaleString('id-ID')}</strong><br><span class="small">${safeReportText(rank)}</span></td>
    <td style="text-align:center;padding:8px;border-bottom:1px solid var(--line)">${safeReportText(divName)}</td>
    <td style="text-align:center;padding:8px;border-bottom:1px solid var(--line)"><strong>${s.completed}/50</strong> (${pct}%)<div class="mini-bar"><span style="width:${pct}%"></span></div></td>
    <td style="text-align:center;padding:8px;border-bottom:1px solid var(--line)">🏅 ${s.badges} · 🔥 ${s.streak}</td>
    <td style="padding:8px;border-bottom:1px solid var(--line)">${a.lastSeen ? new Date(a.lastSeen).toLocaleString('id-ID') : '-'}</td>
    <td style="padding:8px;border-bottom:1px solid var(--line)">
     <div class="dev-table-actions">
      <button type="button" class="secondary" data-print-user="${safeReportText(a.username)}">🖨️ ${su ? 'Raport' : 'Raport'}</button>
      <button type="button" class="secondary" data-reset-user="${safeReportText(a.username)}">🔑 ${su ? 'Sandi' : 'Sandi'}</button>
      <button type="button" data-delete-user="${safeReportText(a.username)}" style="background:#b83f36;color:#fff;border:0">🗑️</button>
     </div>
    </td>
   </tr>`;
  }).join('') + `</tbody></table>`;

 document.querySelectorAll('[data-player-user]').forEach(row => {
  const open = () => showPlayerDetail(row.dataset.playerUser);
  row.onclick = open;
  row.onkeydown = e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } };
 });
 document.querySelectorAll('[data-print-user]').forEach(btn => btn.onclick = e => {
  e.stopPropagation();
  const acc = getAccounts()[btn.dataset.printUser];
  if(acc) openPrintableHtml(makeStudentReport(acc), 'Rapor_Gumbara_Loka_' + acc.username + '.html');
 });
 document.querySelectorAll('[data-reset-user]').forEach(btn => btn.onclick = e => {
  e.stopPropagation();
  resetPlayerPasswordByDev(btn.dataset.resetUser);
 });
 document.querySelectorAll('[data-delete-user]').forEach(btn => btn.onclick = e => {
  e.stopPropagation();
  deletePlayerAccount(btn.dataset.deleteUser);
 });
};

showPlayerDetail = function(username){
 const a = getAccounts()[username];
 const box = $('playerDetail');
 if(!a || !box) return;
 const su = currentLang() === 'su';
 const s = accountStats(a);
 const rc = regionCountsForAccount(s);
 const regionNames = ['Desa Wening','Lembur Pamingpin','Talaga Wening Asri','Lembur Larasati','Leuweung Pangaweruh'];
 box.classList.remove('hidden');
 box.innerHTML = `<h3>${su ? 'Rincian pamaén:' : 'Detail pemain:'} ${safeReportText(a.fullName||a.username)}</h3>
  <p class="small">ID: @${safeReportText(a.username)} · ${su ? 'Surélék' : 'Email'}: ${safeReportText(a.email||'-')} · ${su ? 'Pangkat' : 'Pangkat'}: <strong>${safeReportText(playerRankName(s.xp))}</strong> · Divisi: <strong>${safeReportText(playerDivisionName(a))}</strong></p>
  <p><strong>XP:</strong> ${s.xp.toLocaleString('id-ID')} · <strong>Level:</strong> ${s.completed}/50 (${Math.round(s.completed*2)}%) · <strong>Lencana:</strong> ${s.badges} · <strong>Streak:</strong> ${s.streak}</p>
  <p class="small">${regionNames.map((n,i) => `${n}: <strong>${rc[i]}/10</strong>`).join(' · ')}</p>
  <p class="small">${su ? 'Level réngsé:' : 'Level selesai:'} ${s.done.length ? s.done.join(', ') : (su ? 'Acan aya' : 'Belum ada')}</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
   <button class="primary" id="detailPrintReport" type="button">🖨️ ${su ? 'Citak Raport Siswa' : 'Cetak Raport Siswa'}</button>
   <button class="secondary" id="detailResetPass" type="button">🔑 ${su ? 'Reset Kecap Sandi' : 'Reset Kata Sandi'}</button>
   <button class="secondary" id="closePlayerDetail" type="button">${su ? 'Tutup' : 'Tutup'}</button>
   <button class="primary" id="deletePlayerAccount" type="button" style="background:#b83f36;box-shadow:0 3px 0 #76251f">${su ? 'Hapus akun' : 'Hapus akun'}</button>
  </div>`;
 $('detailPrintReport').onclick = () => openPrintableHtml(makeStudentReport(a), 'Rapor_Gumbara_Loka_' + a.username + '.html');
 $('detailResetPass').onclick = () => resetPlayerPasswordByDev(username);
 $('closePlayerDetail').onclick = () => box.classList.add('hidden');
 $('deletePlayerAccount').onclick = () => deletePlayerAccount(username);
};

renderDeveloperAnalytics = function(){
 const list = Object.values(getAccounts()), now = new Date(), activeCutoff = now.getTime() - 30*86400000;
 const validDate = x => x ? new Date(x) : null;
 const active = list.filter(a => { const d = validDate(a.lastSeen); return d && d.getTime() >= activeCutoff; }).length;
 const statsList = list.map(a => accountStats(a));
 const avgXp = list.length ? Math.round(statsList.reduce((sum, s) => sum + s.xp, 0) / list.length) : 0;
 const avgDone = list.length ? (statsList.reduce((sum, s) => sum + s.completed, 0) / list.length).toFixed(1) : '0';
 [['statTotalUsers', list.length], ['statActiveUsers', active], ['statAvgXp', avgXp.toLocaleString('id-ID')], ['statAvgDone', avgDone + '/50']].forEach(([id, v]) => { if($(id)) $(id).textContent = v; });

 const labels = [], vals = [];
 for(let n=11; n>=0; n--){
  const d = new Date(now.getFullYear(), now.getMonth()-n, 1), key = d.getFullYear()+'-'+d.getMonth();
  labels.push(d.toLocaleDateString('id-ID', {month:'short'}));
  vals.push(list.filter(a => { const x = validDate(a.createdAt); return x && x.getFullYear()+'-'+x.getMonth()===key; }).length);
 }
 drawBarChart('monthlyUserChart', labels, vals);
 const years = Array.from({length:5}, (_, i) => now.getFullYear()-4+i);
 drawBarChart('yearlyUserChart', years.map(String), years.map(y => list.filter(a => { const d = validDate(a.createdAt); return d && d.getFullYear()===y; }).length));

 const meta = getReportMeta();
 if($('reportClassLabel') && !$('reportClassLabel').value) $('reportClassLabel').value = meta.classLabel || '';
 if($('reportTeacherName') && !$('reportTeacherName').value) $('reportTeacherName').value = meta.teacherName || '';

 const sel = $('reportStudentSelect');
 if(sel){
  const old = sel.value;
  const su = currentLang() === 'su';
  sel.innerHTML = `<option value="">${su ? 'Pilih siswa' : 'Pilih siswa'}</option>` + list.sort((a,b) => (a.fullName||'').localeCompare(b.fullName||'','id')).map(a => `<option value="${safeReportText(a.username)}">${safeReportText(a.fullName||a.username)} (@${safeReportText(a.username)})</option>`).join('');
  if(list.some(a => a.username === old)) sel.value = old;
 }
};

function openPrintableHtml(htmlContent, fallbackFilename){
 try {
  const win = window.open('', '_blank');
  if(win && win.document){
   win.document.open();
   win.document.write(htmlContent);
   win.document.close();
   win.focus();
   return true;
  }
 } catch(e){}
 const blob = new Blob([htmlContent], {type:'text/html;charset=utf-8'});
 const url = URL.createObjectURL(blob), link = document.createElement('a');
 link.href = url; link.download = fallbackFilename; link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1500);
 return false;
}

makeStudentReport = function(a){
 const meta = saveReportMeta();
 const su = currentLang() === 'su';
 const s = accountStats(a);
 const rc = regionCountsForAccount(s);
 const created = a.createdAt ? new Date(a.createdAt).toLocaleDateString('id-ID') : '-';
 const last = a.lastSeen ? new Date(a.lastSeen).toLocaleString('id-ID') : '-';
 const printedAt = new Date().toLocaleDateString('id-ID', {day:'numeric',month:'long',year:'numeric'});
 const regionNames = ['Desa Wening','Lembur Pamingpin','Talaga Wening Asri','Lembur Larasati','Leuweung Pangaweruh'];
 const regionRows = regionNames.map((name, i) => `<tr><td>${i+1}. ${name}</td><td style="text-align:center">${rc[i]}/10</td><td style="text-align:center">${rc[i]*10}%</td><td>${rc[i]===10?(su?'Tuntas':'Tuntas'):(su?'Nuju lumangsung':'Dalam proses')}</td></tr>`).join('');
 const rank = playerRankName(s.xp);
 const divName = playerDivisionName(a);
 const pred = playerPredicate(s.completed, su);
 return `<!doctype html><html lang="${su?'su':'id'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rapor Gumbara Loka - ${safeReportText(a.fullName||a.username)}</title><style>
  @page{size:A4 portrait;margin:14mm}
  body{font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#1d2f23;max-width:820px;margin:18px auto;padding:0 18px;line-height:1.45}
  .toolbar{display:flex;justify-content:flex-end;gap:8px;margin-bottom:14px}
  .toolbar button{padding:9px 16px;border-radius:8px;border:0;background:#2e6f44;color:#fff;font-weight:700;cursor:pointer}
  .kop{border-bottom:3px double #28613d;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end}
  .kop h1{margin:0;font-size:20px;color:#215735}.kop p{margin:3px 0 0;font-size:12px;color:#4f6456}
  h2{font-size:15px;color:#215735;margin:16px 0 8px;border-left:4px solid #34784f;padding-left:8px}
  .meta,.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
  .stats{grid-template-columns:repeat(3,1fr)}
  .meta div,.stats div{padding:9px 11px;border:1px solid #cddcce;border-radius:8px;background:#fafdf9}
  .stats strong{display:block;font-size:17px;margin-top:3px;color:#1d4e2f}
  table{width:100%;border-collapse:collapse;margin:10px 0}
  th,td{border:1px solid #c6d7c8;padding:7px 9px;text-align:left}
  th{background:#ebf4ec;color:#1d422a}
  .sign-row{display:flex;justify-content:flex-end;margin-top:26px}
  .sign-box{width:240px;text-align:center}
  .sign-space{height:64px}
  .note{color:#5e7063;font-size:11px;margin-top:16px}
  @media print{.toolbar{display:none}body{margin:0;max-width:none;padding:0}}
 </style></head><body>
  <div class="toolbar"><button onclick="window.print()">🖨️ ${su?'Citak / Simpen PDF':'Cetak / Simpan PDF'}</button></div>
  <div class="kop"><div><h1>${su?'RAPORT KAMAJUAN DIAJAR':'RAPOR PERKEMBANGAN BELAJAR'}</h1><p>Gumbara Loka · Leutik lemburna, jembar pangaweruhna · ${safeReportText(meta.classLabel)}</p></div><div style="text-align:right;font-size:11.5px">${printedAt}</div></div>
  <div class="meta">
   <div><b>${su?'Ngaran Lengkep':'Nama Lengkap'}</b><br>${safeReportText(a.fullName||a.username)}</div>
   <div><b>${su?'Ngaran Pintonan':'Nama Tampilan'}</b><br>${safeReportText(a.displayName||a.fullName||a.username)}</div>
   <div><b>${su?'Surélék / ID Akun':'Email / ID Akun'}</b><br>${safeReportText(a.email||'-')} / @${safeReportText(a.username)}</div>
   <div><b>${su?'Tanggal Daptar':'Tanggal Terdaftar'}</b><br>${created}</div>
  </div>
  <h2>${su?'Ringkesan Capaian':'Ringkasan Capaian'}</h2>
  <div class="stats">
   <div>Total XP<strong>${s.xp.toLocaleString('id-ID')} XP</strong></div>
   <div>${su?'Pangkat & Divisi':'Pangkat & Divisi'}<strong>${safeReportText(rank)} (${safeReportText(divName)})</strong></div>
   <div>${su?'Level Réngsé':'Level Selesai'}<strong>${s.completed}/50 (${Math.round(s.completed*2)}%)</strong></div>
   <div>${su?'Lencana':'Lencana'}<strong>${s.badges}</strong></div>
   <div>Streak<strong>${s.streak} ${su?'poé':'hari'}</strong></div>
   <div>${su?'Prédikat':'Predikat'}<strong>${safeReportText(pred)}</strong></div>
  </div>
  <h2>${su?'Kamajuan per Wewengkon':'Progres per Wilayah'}</h2>
  <table><thead><tr><th>${su?'Wewengkon':'Wilayah'}</th><th style="text-align:center">Level</th><th style="text-align:center">%</th><th>Status</th></tr></thead><tbody>${regionRows}</tbody></table>
  <h2>${su?'Rincian Level anu Réngsé':'Rincian Level Selesai'}</h2>
  <p>${s.done.length ? s.done.join(', ') : (su ? 'Acan aya level anu réngsé.' : 'Belum ada level yang selesai.')}</p>
  <div class="sign-row"><div class="sign-box"><div>Bandung, ${printedAt}</div><div>${su?'Guru / Panilai':'Guru / Penilai'}</div><div class="sign-space"></div><div><strong>${safeReportText(meta.teacherName)}</strong></div></div></div>
  <p class="note">${su?'Aktip panungtung':'Terakhir aktif'}: ${last}. ${su?'Data dicandak tina panyimpenan lokal Gumbara Loka.':'Data bersumber dari penyimpanan lokal Gumbara Loka.'}</p>
 </body></html>`;
};

function makeClassRecapReport(){
 const meta = saveReportMeta();
 const su = currentLang() === 'su';
 const list = Object.values(getAccounts()).map(a => ({ a, s: accountStats(a) })).sort((x, y) => y.s.xp - x.s.xp || y.s.completed - x.s.completed);
 const total = list.length;
 const avgXp = total ? Math.round(list.reduce((sum, x) => sum + x.s.xp, 0) / total) : 0;
 const avgDone = total ? (list.reduce((sum, x) => sum + x.s.completed, 0) / total).toFixed(1) : '0';
 const finishedCount = list.filter(x => x.s.completed >= 50).length;
 const printedAt = new Date().toLocaleDateString('id-ID', {day:'numeric',month:'long',year:'numeric'});

 const rowsHtml = list.length ? list.map(({a, s}, idx) => {
  const rc = regionCountsForAccount(s);
  const pct = Math.round((s.completed / 50) * 100);
  return `<tr>
   <td style="text-align:center">${idx+1}</td>
   <td><strong>${safeReportText(a.fullName||a.username)}</strong><br><span style="font-size:10.5px;color:#556">@${safeReportText(a.username)}${a.email?' · '+safeReportText(a.email):''}</span></td>
   <td style="text-align:right"><strong>${s.xp.toLocaleString('id-ID')}</strong></td>
   <td>${safeReportText(playerRankName(s.xp))}<br><span style="font-size:10.5px;color:#556">${safeReportText(playerDivisionName(a))}</span></td>
   <td style="text-align:center"><strong>${s.completed}/50</strong> (${pct}%)</td>
   <td style="text-align:center">${rc[0]}/10</td>
   <td style="text-align:center">${rc[1]}/10</td>
   <td style="text-align:center">${rc[2]}/10</td>
   <td style="text-align:center">${rc[3]}/10</td>
   <td style="text-align:center">${rc[4]}/10</td>
   <td style="text-align:center">${s.badges}</td>
   <td style="text-align:center">${s.streak}</td>
   <td>${safeReportText(playerPredicate(s.completed, su))}</td>
  </tr>`;
 }).join('') : `<tr><td colspan="13" style="text-align:center;padding:18px">${su?'Acan aya data pamaén dina browser ieu.':'Belum ada data pemain di browser ini.'}</td></tr>`;

 return `<!doctype html><html lang="${su?'su':'id'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rekap Raport Gumbara Loka - ${safeReportText(meta.classLabel)}</title><style>
  @page{size:A4 landscape;margin:12mm}
  body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#1d2f23;max-width:1120px;margin:14px auto;padding:0 14px;line-height:1.4}
  .toolbar{display:flex;justify-content:flex-end;gap:8px;margin-bottom:12px}
  .toolbar button{padding:9px 16px;border-radius:8px;border:0;background:#2e6f44;color:#fff;font-weight:700;cursor:pointer}
  .kop{border-bottom:3px double #28613d;padding-bottom:8px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:flex-end}
  .kop h1{margin:0;font-size:19px;color:#215735}.kop p{margin:3px 0 0;font-size:12px;color:#4f6456}
  .summary{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}
  .summary div{border:1px solid #cddcce;border-radius:8px;padding:8px 10px;background:#fafdf9}
  .summary strong{display:block;font-size:17px;color:#1d4e2f;margin-top:2px}
  table{width:100%;border-collapse:collapse}
  th,td{border:1px solid #c3d5c5;padding:6px 7px;vertical-align:middle}
  th{background:#eaf4eb;color:#1b4028;font-size:11px}
  tr{page-break-inside:avoid}
  .legend{font-size:10.5px;color:#55675a;margin-top:8px}
  .sign-row{display:flex;justify-content:flex-end;margin-top:22px}
  .sign-box{width:240px;text-align:center}
  .sign-space{height:58px}
  @media print{.toolbar{display:none}body{margin:0;max-width:none;padding:0}}
 </style></head><body>
  <div class="toolbar"><button onclick="window.print()">🖨️ ${su?'Citak Rekap / Simpen PDF':'Cetak Rekap / Simpan PDF'}</button></div>
  <div class="kop"><div><h1>${su?'REKAPITULASI RAPORT PAMAÉN GUMBARA LOKA':'REKAPITULASI RAPOR PEMAIN GUMBARA LOKA'}</h1><p>${safeReportText(meta.classLabel)} · Leutik lemburna, jembar pangaweruhna</p></div><div style="text-align:right;font-size:11.5px">${su?'Tanggal citak':'Tanggal cetak'}: ${printedAt}</div></div>
  <div class="summary">
   <div>${su?'Jumlah Pamaén':'Jumlah Pemain'}<strong>${total}</strong></div>
   <div>${su?'Rata-rata XP':'Rata-rata XP'}<strong>${avgXp.toLocaleString('id-ID')} XP</strong></div>
   <div>${su?'Rata-rata Level Réngsé':'Rata-rata Level Selesai'}<strong>${avgDone} / 50</strong></div>
   <div>${su?'Pamaén Tamat (50/50)':'Pemain Tamat (50/50)'}<strong>${finishedCount}</strong></div>
  </div>
  <table>
   <thead><tr>
    <th>No</th><th>${su?'Ngaran Pamaén':'Nama Pemain'}</th><th>XP</th><th>${su?'Pangkat / Divisi':'Pangkat / Divisi'}</th><th>${su?'Kamajuan':'Progres'}</th>
    <th>W1</th><th>W2</th><th>W3</th><th>W4</th><th>W5</th><th>🏅</th><th>🔥</th><th>${su?'Prédikat':'Predikat'}</th>
   </tr></thead>
   <tbody>${rowsHtml}</tbody>
  </table>
  <p class="legend">Keterangan Wilayah: W1 = Desa Wening (Lv 1-10), W2 = Lembur Pamingpin (Lv 11-20), W3 = Talaga Wening Asri (Lv 21-30), W4 = Lembur Larasati (Lv 31-40), W5 = Leuweung Pangaweruh (Lv 41-50).</p>
  <div class="sign-row"><div class="sign-box"><div>Bandung, ${printedAt}</div><div>${su?'Guru / Developer':'Guru / Developer'}</div><div class="sign-space"></div><div><strong>${safeReportText(meta.teacherName)}</strong></div></div></div>
 </body></html>`;
}

exportStudentCSV = function(){
 const list = Object.values(getAccounts());
 const rows = [['Nama lengkap','Nama tampilan','Email','ID akun','Tanggal daftar','Terakhir aktif','XP','Pangkat','Divisi Liga','Level selesai','Persen Progres','W1 Desa Wening','W2 Lembur Pamingpin','W3 Talaga Wening Asri','W4 Lembur Larasati','W5 Leuweung Pangaweruh','Lencana','Streak','Predikat']];
 list.forEach(a => {
  const s = accountStats(a), rc = regionCountsForAccount(s);
  rows.push([a.fullName||a.username, a.displayName||'', a.email||'', a.username, a.createdAt||'', a.lastSeen||'', s.xp, playerRankName(s.xp), playerDivisionName(a), s.completed, Math.round(s.completed*2)+'%', rc[0], rc[1], rc[2], rc[3], rc[4], s.badges, s.streak, playerPredicate(s.completed, false)]);
 });
 const csv = '\ufeff' + rows.map(row => row.map(v => '"' + String(v??'').replace(/"/g,'""') + '"').join(',')).join('\r\n');
 const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})), link = document.createElement('a');
 link.href = url; link.download = 'Rekap_Raport_Gumbara_Loka.csv'; link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1500);
};

if($('printClassRecapBtn')) $('printClassRecapBtn').onclick = () => {
 openPrintableHtml(makeClassRecapReport(), 'Rekap_Raport_Gumbara_Loka.html');
 if($('reportMessage')) $('reportMessage').textContent = currentLang()==='su' ? 'Rekap raport siap citak dibuka dina tab anyar.' : 'Rekap raport siap cetak dibuka di tab baru.';
};
if($('downloadClassRecapBtn')) $('downloadClassRecapBtn').onclick = () => {
 const blob = new Blob([makeClassRecapReport()], {type:'text/html;charset=utf-8'});
 const url = URL.createObjectURL(blob), link = document.createElement('a');
 link.href = url; link.download = 'Rekap_Raport_Gumbara_Loka.html'; link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1500);
 if($('reportMessage')) $('reportMessage').textContent = currentLang()==='su' ? 'File HTML rekap raport parantos diunduh.' : 'File HTML rekap raport berhasil diunduh.';
};
if($('printStudentReportBtn')) $('printStudentReportBtn').onclick = () => {
 const username = $('reportStudentSelect')?.value;
 if(!username){ $('reportMessage').textContent = currentLang()==='su' ? 'Pilih siswa heula.' : 'Pilih siswa terlebih dahulu.'; return; }
 const a = getAccounts()[username];
 if(a) openPrintableHtml(makeStudentReport(a), 'Rapor_Gumbara_Loka_' + username + '.html');
};
if($('reportClassLabel')) $('reportClassLabel').addEventListener('change', saveReportMeta);
if($('reportTeacherName')) $('reportTeacherName').addEventListener('change', saveReportMeta);

if($('devPlayerSearch')) $('devPlayerSearch').addEventListener('input', renderPlayersDashboard);
if($('devPlayerFilter')) $('devPlayerFilter').addEventListener('change', renderPlayersDashboard);
if($('devPlayerSort')) $('devPlayerSort').addEventListener('change', renderPlayersDashboard);

// --- FULL BACKUP & RESTORE FOR DEVELOPER MAINTENANCE ---
const FULL_BACKUP_KEYS = [ACCOUNT_KEY, RESET_REQ_KEY, DEV_CONTACT_KEY, REPORT_META_KEY, 'glCms', 'glLevelEdits', 'glChallengeEdits', 'glChallengeCounts', 'glMapLabels', 'glTimerDefaults', 'glLanguage', 'glTheme'];
if($('backupFullDataBtn')) $('backupFullDataBtn').onclick = () => {
 const payload = { app: 'Gumbara Loka', version: '8.8', exportedAt: new Date().toISOString(), storage: {} };
 FULL_BACKUP_KEYS.forEach(k => { const v = localStorage.getItem(k); if(v !== null) payload.storage[k] = v; });
 const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
 const url = URL.createObjectURL(blob), link = document.createElement('a');
 link.href = url; link.download = 'Backup_Penuh_Gumbara_Loka_' + new Date().toISOString().slice(0,10) + '.json'; link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1500);
 if($('backupMessage')) $('backupMessage').textContent = currentLang()==='su' ? 'Cadangan data lengkep parantos diunduh.' : 'Backup lengkap semua data lokal berhasil diunduh.';
};
if($('restoreFullDataFile')) $('restoreFullDataFile').onchange = async e => {
 const f = e.target.files[0]; if(!f) return;
 const su = currentLang() === 'su';
 try {
  const parsed = JSON.parse(await f.text());
  if(!parsed || !parsed.storage || typeof parsed.storage !== 'object') throw new Error('Invalid backup');
  Object.entries(parsed.storage).forEach(([k, v]) => {
   if(FULL_BACKUP_KEYS.includes(k) && typeof v === 'string') localStorage.setItem(k, v);
  });
  applyCms();
  applyTheme(localStorage.getItem('glTheme') || 'light');
  applyLanguage(localStorage.getItem('glLanguage') || 'id');
  renderResetRequests();
  renderPlayersDashboardWithStats();
  refreshDeveloper();
  if($('backupMessage')) $('backupMessage').textContent = su ? 'Cadangan data lengkep parantos dipulihkeun.' : 'Backup penuh berhasil dipulihkan.';
 } catch(err){
  if($('backupMessage')) $('backupMessage').textContent = su ? 'File cadangan JSON teu valid.' : 'File backup JSON tidak valid.';
 }
 e.target.value = '';
};

const _origOpenDeveloper = openDeveloper;
openDeveloper = function(){
 _origOpenDeveloper();
 if($('devLanguageSelect')) $('devLanguageSelect').value = currentLang();
 renderResetRequests();
 applyLanguage(currentLang());
};



// ============================================================================
// UPGRADE V8.9: PHOTO POSITION + AUTO BG REMOVAL, STUDIO KONTEN 5-TAB,
// REPORT DIGITAL SIGNATURE PAD, & POLITE BASA SUNDA LEMES I18N
// ============================================================================
Object.assign(I18N_FULL.id, {
 photoEditTitle: '✨ Atur Posisi & Latar Foto',
 photoResetPos: 'Reset Posisi',
 photoZoomLabel: 'Perbesar / Perkecil (Zoom)',
 photoPosXLabel: 'Geser Kiri / Kanan',
 photoPosYLabel: 'Geser Atas / Bawah',
 photoRemoveBgLabel: 'Hapus background otomatis (samakan latar seperti avatar)',
 photoTolLabel: 'Sensitivitas hapus latar',
 devMapTestTitle: '🗺️ Uji Coba Peta & Level',
 devMapTestDesc: 'Buka peta secara langsung tanpa akun pemain atau lompat ke level tertentu (1-50) untuk pemeriksaan cepat.',
 devOpenMapBtn: '🗺️ Buka Peta Maintenance',
 devJumpBtn: '▶️ Jalankan Level',
 devActiveLevelLabel: 'Total struktur tetap:',
 devNavEditor: '📝 Studio Konten',
 studioTitle: '📝 Studio Konten Terpadu (Tantangan, Peta, Musik & Tampilan)',
 studioDesc: 'Semua pengaturan konten digabung dalam satu tempat bertab agar developer lebih cepat menambah atau mengubah soal, peta, musik wilayah, dan teks tampilan.',
 tabChallenges: '📝 Tantangan & Soal',
 tabLevels: '🎯 Info Level & Waktu',
 tabMaps: '🗺️ Peta & Gambar',
 tabMusic: '🎵 Musik Wilayah',
 tabCms: '🎨 Tampilan & Teks',
 edLevelLabel: 'Pilih Level',
 edCountLabel: 'Jumlah tantangan pada level ini (5-10)',
 edApplyCount: 'Terapkan jumlah',
 edIdxLabel: 'Nomor tantangan',
 edPromptLabel: 'Instruksi singkat untuk pemain (Basa Sunda)',
 edExplainLabel: 'Penjelasan jawaban untuk pemain',
 edAudioLabel: 'Unggah audio soal (.mp3, .wav, .ogg, .webm, maks. 3 MB)',
 edAnswersLabel: 'Pilihan jawaban (satu pilihan per baris)',
 edCorrectLabel: 'Nomor jawaban benar (mulai dari 1)',
 edAcceptedLabel: 'Jawaban teks yang diterima (satu per baris)',
 edPairsLabel: 'Pasangan menjodohkan (kecap | harti, satu per baris)',
 edWordsLabel: 'Kartu kata / urutan (satu kata per baris)',
 edOrderLabel: 'Urutan jawaban benar (satu kata per baris)',
 edSaveChallenge: '💾 Simpan Tantangan',
 edClearAudio: '🗑️ Hapus Audio Soal',
 lvSelectLabel: 'Pilih level',
 lvNameLabel: 'Nama misi',
 lvSceneLabel: 'Konteks / adegan',
 lvPromptLabel: 'Instruksi utama level',
 lvSourceLabel: 'Sumber materi (Simpay / halaman)',
 lvTypeLabel: 'Tipe aktivitas utama',
 lvSaveBtn: '💾 Simpan Perubahan Level',
 lvResetBtn: '↩️ Pulihkan Level Ini',
 timerTitle: '⏱️ Pengaturan Waktu Default per Tipe Aktivitas (detik)',
 timerSaveBtn: '💾 Simpan Waktu Default',
 mapRegionLabel: 'Pilih wilayah yang ingin diganti petanya',
 mapUploadLabel: 'Unggah gambar peta baru (PNG, JPG, atau WebP)',
 mapSaveImgBtn: '💾 Simpan Gambar Peta',
 mapResetImgBtn: '↩️ Pulihkan Peta Bawaan',
 mapLabelsTitle: 'Teks label titik peta (satu nama per baris, urut level 1-50)',
 mapSaveLabelsBtn: '💾 Simpan Label Titik Peta',
 musicRegionDesc: 'Setiap wilayah sudah memakai musik instrumen Pupuh lokal bawaan. Pilih wilayah di bawah jika ingin mengganti dengan file audio lain (MP3/WAV/OGG, maks. 4 MB).',
 musicRegionLabel: 'Pilih wilayah',
 musicUploadLabel: 'Unggah musik pengganti wilayah',
 musicPreviewLabel: 'Pratinjau musik',
 musicSaveBtn: '💾 Simpan Musik Wilayah',
 musicResetBtn: '↩️ Pulihkan Pupuh Bawaan',
 cmsSaveBtn: '💾 Simpan Tampilan',
 cmsResetBtn: '↩️ Pulihkan Teks Awal',
 devRankRefTitle: '🏅 Referensi 7 Pangkat & 31 Lencana Terpasang',
 devAccountsDesc: 'Buat akses developer tambahan atau ubah akun/kata sandi milikmu di perangkat ini.',
 reportTeacherNipLabel: 'NIP / Jabatan (opsional)',
 sigTitle: '✍️ Tanda tangan digital guru (gambar langsung atau unggah)',
 sigSaveBtn: 'Simpan Tanda Tangan',
 sigClearBtn: 'Hapus',
 sigUploadBtn: 'Unggah PNG/JPG'
});

// Polite Basa Sunda Lemes / Loma-merenah overhaul for all player & developer screens
Object.assign(I18N_FULL.su, {
 authTitle: 'Wilujeng sumping di Gumbara Loka!',
 authSubtitle: 'Mangga lebet atawa damel akun énggal pikeun nyimpen lalampahan hidep dina perangkat ieu.',
 loginTab: 'Lebet',
 registerTab: 'Daptar',
 emailLabel: 'Surélék (Email)',
 identifierLabel: 'Wasta pamaké atawa surélék',
 identifierPlaceholder: 'Conto: ulwan08 atawa wasta@email.com',
 fullNameLabel: 'Wasta lengkep',
 fullNamePlaceholder: 'Conto: Ulwan Dhiyaul Haq',
 passwordLabel: 'Kecap sandi',
 passwordPlaceholder: 'Lebetkeun kecap sandi',
 showPass: 'Témbongkeun',
 hidePass: 'Sumputkeun',
 displayNameLabel: 'Wasta pintonan',
 displayNamePlaceholder: 'Wasta pamaén',
 loginBtn: 'Lebet kana Lalampahan',
 registerBtn: 'Damel Akun',
 forgotPassBtn: 'Hilap kecap sandi?',
 fpTitle: '🔑 Pitulung Hilap Kecap Sandi',
 fpDesc: 'Mangga pilih setél ulang mandiri ku cara nyocogkeun data akun hidep, atawa kirim paménta pitulung ka developer.',
 fpTabSelf: 'Setél Ulang Mandiri',
 fpTabDev: 'Taroskeun ka Developer',
 fpEmailLabel: 'Surélék anu kadaptar',
 fpFullNameLabel: 'Wasta lengkep anu kadaptar',
 fpFullNamePlaceholder: 'Luyu sareng wasta nalika daptar',
 fpNewPassLabel: 'Kecap sandi énggal',
 fpSelfSubmit: 'Setél Ulang Kecap Sandi',
 fpDevIdLabel: 'Wasta pamaké, surélék, atawa wasta lengkep',
 fpDevNoteLabel: 'Catetan singget (opsional)',
 fpDevNotePlaceholder: 'Conto: Hilap kecap sandi ti minggu kamari',
 fpDevSubmit: 'Kirim Paménta ka Developer',
 devAccess: 'Aksés husus developer',
 devLoginTitle: 'Lebet Developer',
 devLoginBtn: 'Lebet salaku developer',
 settingsHead: '⚙️ Pangaturan Pamaén',
 settingsDesc: 'Atur basa, tampilan, musik latar, profil, sareng kaamanan akun hidep.',
 setAvatarDesc: 'Unggah poto profil (tiasa diatur posisina & dipupus latarna) atawa pilih salah sahiji tina 10 avatar Gumbara Loka.',
 photoEditTitle: '✨ Atur Posisi & Latar Poto',
 photoResetPos: 'Setél Ulang Posisi',
 photoZoomLabel: 'Gedéan / Leutikan (Zoom)',
 photoPosXLabel: 'Gésér Kénca / Katuhu',
 photoPosYLabel: 'Gésér Luhur / Handap',
 photoRemoveBgLabel: 'Pupus latar tukang otomatis (sarua sapertos avatar)',
 photoTolLabel: 'Sensitivitas pupus latar',
 backMap: 'Wangsul ka péta',
 logout: 'Kaluar akun',
 guestProgressHint: 'Mangga lebet heula pikeun nyimpen kamajuan lalampahan.',
 guestDoneCount: '0 tina 50 level réngsé',
 devPanelTitle: '🛠️ Panel Developer & Pangropéa',
 devPanelDesc: 'Atur pangropéa game, pantau kamajuan pamaén, citak rekap raport bertanda tangan, sareng bantu paménta reset kecap sandi.',
 devNavPlayers: '👥 Pantau Pamaén',
 devNavReports: '📊 Raport & Citak',
 devNavEditor: '📝 Studio Eusi',
 devNavMaint: '🛠️ Pangropéa & Cadangan',
 devNavAccounts: '🔐 Akun Developer',
 devMapTestTitle: '🗺️ Uji Coba Péta & Level',
 devMapTestDesc: 'Buka péta langsung tanpa akun pamaén atawa langsung ka level tinangtu (1-50) pikeun pamariksaan gancang.',
 devOpenMapBtn: '🗺️ Buka Péta Pangropéa',
 devJumpBtn: '▶️ Jalankeun Level',
 devActiveLevelLabel: 'Struktur tetep:',
 devThemeTitle: '🎨 Tampilan & Basa Panel',
 devThemeDesc: 'Téma sareng basa langsung diterapkeun ka sakabéh kaca aplikasi.',
 devPlayersTitle: '👥 Pantau Kamajuan Pamaén',
 devPlayersDesc: 'Pilari, saring, pantau kamajuan unggal pamaén, citak raport individu, atawa setél ulang kecap sandi langsung tina tabél ieu.',
 devSearchPlaceholder: 'Pilari wasta, surélék, atawa ID...',
 refreshBtn: '🔄 Muat ulang',
 devResetTitle: '🔑 Paménta Reset Kecap Sandi & Kontak Pitulung',
 devResetDesc: 'Pantau pamaén anu hilap kecap sandi, damel kecap sandi samentara ku sakali klik, sareng atur kontak pitulung developer.',
 devContactNameLabel: 'Wasta guru / developer',
 devReportTitle: '📊 Statistik Pamaké & Rekap Raport Siap Citak',
 devReportDesc: 'Ringkesan diitung tina sakabéh akun pamaén dina browser ieu. Rekap raport kelas sareng individu dilengkepan wasta guru & tanda tangan digital.',
 reportClassLabel: 'Wasta kelas / rombel (pikeun kop raport)',
 reportTeacherLabel: 'Wasta guru / panilai (pikeun tanda tangan)',
 reportTeacherNipLabel: 'NIP / Jabatan (opsional)',
 sigTitle: '✍️ Tanda tangan digital guru (gambar langsung atawa unggah)',
 sigSaveBtn: 'Simpen Tanda Tangan',
 sigClearBtn: 'Pupus',
 sigUploadBtn: 'Unggah PNG/JPG',
 studioTitle: '📝 Studio Eusi Terpadu (Tantangan, Péta, Musik & Tampilan)',
 studioDesc: 'Sadaya pangaturan eusi dihijikeun dina hiji tempat bertab supados developer langkung gampil nambihan atanapi ngarobih soal, péta, musik, sareng téks.',
 tabChallenges: '📝 Tantangan & Soal',
 tabLevels: '🎯 Info Level & Waktos',
 tabMaps: '🗺️ Péta & Gambar',
 tabMusic: '🎵 Musik Wewengkon',
 tabCms: '🎨 Tampilan & Téks',
 edLevelLabel: 'Pilih Level',
 edCountLabel: 'Jumlah tantangan dina level ieu (5-10)',
 edApplyCount: 'Terapkeun jumlah',
 edIdxLabel: 'Nomor tantangan',
 edPromptLabel: 'Pituduh singget pikeun pamaén (Basa Sunda)',
 edExplainLabel: 'Pedaran jawaban pikeun pamaén',
 edAudioLabel: 'Unggah audio soal (.mp3, .wav, .ogg, .webm, maks. 3 MB)',
 edAnswersLabel: 'Pilihan jawaban (hiji pilihan per baris)',
 edCorrectLabel: 'Nomor jawaban anu leres (dimimitian ti 1)',
 edAcceptedLabel: 'Jawaban téks anu ditampi (hiji per baris)',
 edPairsLabel: 'Pasangan ngajodokeun (kecap | harti, hiji per baris)',
 edWordsLabel: 'Kartu kecap / runtuyan (hiji kecap per baris)',
 edOrderLabel: 'Runtuyan jawaban anu leres (hiji kecap per baris)',
 edSaveChallenge: '💾 Simpen Tantangan',
 edClearAudio: '🗑️ Pupus Audio Soal',
 lvSelectLabel: 'Pilih level',
 lvNameLabel: 'Wasta misi',
 lvSceneLabel: 'Kontéks / adegan',
 lvPromptLabel: 'Pituduh utama level',
 lvSourceLabel: 'Sumber materi (Simpay / kaca)',
 lvTypeLabel: 'Tipe aktivitas utama',
 lvSaveBtn: '💾 Simpen Parobahan Level',
 lvResetBtn: '↩️ Pulihkeun Level Ieu',
 timerTitle: '⏱️ Pangaturan Waktos Baku per Tipe Aktivitas (detik)',
 timerSaveBtn: '💾 Simpen Waktos Baku',
 mapRegionLabel: 'Pilih wewengkon anu badé diganti pétana',
 mapUploadLabel: 'Unggah gambar péta énggal (PNG, JPG, atawa WebP)',
 mapSaveImgBtn: '💾 Simpen Gambar Péta',
 mapResetImgBtn: '↩️ Pulihkeun Péta Bawaan',
 mapLabelsTitle: 'Téks labél titik péta (hiji wasta per baris, urut level 1-50)',
 mapSaveLabelsBtn: '💾 Simpen Labél Titik Péta',
 musicRegionDesc: 'Unggal wewengkon parantos nganggo musik instrumén Pupuh lokal bawaan. Pilih wewengkon di handap upami badé ngaganti ku file audio séjén (maks. 4 MB).',
 musicRegionLabel: 'Pilih wewengkon',
 musicUploadLabel: 'Unggah musik gaganti wewengkon',
 musicPreviewLabel: 'Pratinjau musik',
 musicSaveBtn: '💾 Simpen Musik Wewengkon',
 musicResetBtn: '↩️ Pulihkeun Pupuh Bawaan',
 cmsSaveBtn: '💾 Simpen Tampilan',
 cmsResetBtn: '↩️ Pulihkeun Téks Awal',
 devClearBtn: 'Pupus kamajuan aktip',
 devRankRefTitle: '🏅 Référénsi 7 Pangkat & 31 Lencana Terpasang',
 devAccountsDesc: 'Damel aksés developer tambahan atawa robih akun/kecap sandi sadérék dina perangkat ieu.',
 devBackGame: 'Wangsul ka game',
 devBackLogin: 'Ka kaca lebet / kaluar akun'
});

// Update guest text in updateAccountUI to polite Sundanese "Técan lebet"
const _v88UpdateAccUI = updateAccountUI;
updateAccountUI = function(){
 _v88UpdateAccUI();
 const a = activeAccount();
 if(!a && $('userBadge')) $('userBadge').textContent = currentLang()==='su' ? 'Técan lebet' : 'Belum masuk';
};

// --- 1. INTERACTIVE PHOTO POSITIONING + AUTO CORNER FLOOD-FILL BG REMOVAL ---
let rawUploadedPhotoImg = null;
function renderAdjustedPhoto(){
 if(!rawUploadedPhotoImg) return;
 const size = 400;
 const canvas = document.createElement('canvas');
 canvas.width = size; canvas.height = size;
 const ctx = canvas.getContext('2d');
 const zoom = Number($('photoZoom')?.value || 100) / 100;
 const offX = Number($('photoPosX')?.value || 0) * 1.8;
 const offY = Number($('photoPosY')?.value || 0) * 1.8;
 const removeBg = Boolean($('photoRemoveBgToggle')?.checked);
 const tol = Number($('photoBgTolerance')?.value || 38);

 // Draw image onto a temp canvas first so background removal doesn't affect cream backdrop
 const tmp = document.createElement('canvas');
 tmp.width = size; tmp.height = size;
 const tctx = tmp.getContext('2d');
 const baseScale = Math.max(size / rawUploadedPhotoImg.width, size / rawUploadedPhotoImg.height);
 const drawW = rawUploadedPhotoImg.width * baseScale * zoom;
 const drawH = rawUploadedPhotoImg.height * baseScale * zoom;
 const dx = (size - drawW) / 2 + offX;
 const dy = (size - drawH) / 2 + offY;
 tctx.drawImage(rawUploadedPhotoImg, dx, dy, drawW, drawH);

 if(removeBg){
  const imgData = tctx.getImageData(0, 0, size, size);
  const d = imgData.data;
  // Sample 4 corner colors
  const corners = [[2,2], [size-3,2], [2,size-3], [size-3,size-3]].map(([x,y]) => {
   const idx = (y * size + x) * 4;
   return [d[idx], d[idx+1], d[idx+2]];
  });
  const visited = new Uint8Array(size * size);
  const queue = new Int32Array(size * size);
  let head = 0, tail = 0;
  const tolSq = tol * tol * 3;
  const matchesBg = (pIdx) => {
   const o = pIdx * 4;
   if(d[o+3] < 20) return true;
   const r = d[o], g = d[o+1], b = d[o+2];
   for(let c=0; c<corners.length; c++){
    const dr = r - corners[c][0], dg = g - corners[c][1], db = b - corners[c][2];
    if(dr*dr + dg*dg + db*db <= tolSq) return true;
   }
   return false;
  };
  const push = (x, y) => {
   const p = y * size + x;
   if(!visited[p] && matchesBg(p)){ visited[p] = 1; queue[tail++] = p; }
  };
  for(let x=0; x<size; x++){ push(x, 0); push(x, size-1); }
  for(let y=0; y<size; y++){ push(0, y); push(size-1, y); }
  while(head < tail){
   const p = queue[head++];
   d[p*4 + 3] = 0;
   const x = p % size, y = (p - x) / size;
   if(x > 0) push(x-1, y);
   if(x < size-1) push(x+1, y);
   if(y > 0) push(x, y-1);
   if(y < size-1) push(x, y+1);
  }
  // Soften 1px fringe around removed area
  for(let y=1; y<size-1; y++){
   for(let x=1; x<size-1; x++){
    const p = y*size + x;
    if(!visited[p] && (visited[p-1]||visited[p+1]||visited[p-size]||visited[p+size])){
     d[p*4+3] = Math.round(d[p*4+3] * 0.65);
    }
   }
  }
  tctx.putImageData(imgData, 0, 0);
 }

 // Fill warm cream backdrop matching the 10 Gumbara Loka avatars
 ctx.fillStyle = '#f6f2e4';
 ctx.fillRect(0, 0, size, size);
 ctx.drawImage(tmp, 0, 0);
 pendingProfilePhoto = canvas.toDataURL('image/png');
 avatarSelectionChanged = false;
 renderAvatarPreview();
}

function resetPhotoControls(){
 if($('photoZoom')) $('photoZoom').value = '100';
 if($('photoPosX')) $('photoPosX').value = '0';
 if($('photoPosY')) $('photoPosY').value = '0';
 if($('photoRemoveBgToggle')) $('photoRemoveBgToggle').checked = true;
 if($('photoBgTolerance')) $('photoBgTolerance').value = '38';
}

(function bindPhotoEditor(){
 const input = $('profilePhotoUpload');
 if(input){
  // Clone to replace old listener cleanly
  const fresh = input.cloneNode(true);
  input.parentNode.replaceChild(fresh, input);
  fresh.addEventListener('change', () => {
   const file = fresh.files && fresh.files[0];
   if(!file) return;
   const su = currentLang() === 'su';
   if(!/^image\/(png|jpeg|webp)$/.test(file.type)){ fresh.value=''; $('avatarMessage').textContent = su ? 'Pilih file JPG, PNG, atawa WebP.' : 'Pilih file JPG, PNG, atau WebP.'; return; }
   if(file.size > 5*1024*1024){ fresh.value=''; $('avatarMessage').textContent = su ? 'Ukuran poto maksimal 5 MB.' : 'Ukuran foto maksimal 5 MB.'; return; }
   const reader = new FileReader();
   reader.onload = () => {
    const img = new Image();
    img.onload = () => {
     rawUploadedPhotoImg = img;
     resetPhotoControls();
     if($('photoAdjustBox')) $('photoAdjustBox').classList.remove('hidden');
     renderAdjustedPhoto();
     $('avatarMessage').textContent = su ? 'Poto siap diatur posisi & latar tukangna. Pencét "Simpen poto/avatar" upami tos merenah.' : 'Foto siap diatur posisi & hapus background-nya. Tekan "Simpan foto/avatar" jika sudah pas.';
    };
    img.onerror = () => { $('avatarMessage').textContent = su ? 'Poto teu tiasa dibaca. Coba file séjén.' : 'Foto tidak dapat dibaca. Coba file gambar lain.'; };
    img.src = reader.result;
   };
   reader.readAsDataURL(file);
  });
 }
 ['photoZoom','photoPosX','photoPosY','photoBgTolerance'].forEach(id => {
  if($(id)) $(id).addEventListener('input', renderAdjustedPhoto);
 });
 if($('photoRemoveBgToggle')) $('photoRemoveBgToggle').addEventListener('change', renderAdjustedPhoto);
 if($('photoResetPosBtn')) $('photoResetPosBtn').onclick = () => { resetPhotoControls(); renderAdjustedPhoto(); };
 if($('useAvatarBtn')) $('useAvatarBtn').addEventListener('click', () => {
  rawUploadedPhotoImg = null;
  if($('photoAdjustBox')) $('photoAdjustBox').classList.add('hidden');
 });
})();

const _v88LoadAvatarEditor = loadAvatarEditor;
loadAvatarEditor = function(){
 rawUploadedPhotoImg = null;
 if($('photoAdjustBox')) $('photoAdjustBox').classList.add('hidden');
 _v88LoadAvatarEditor();
 document.querySelectorAll('.avatar-option').forEach(b => {
  b.addEventListener('click', () => {
   rawUploadedPhotoImg = null;
   if($('photoAdjustBox')) $('photoAdjustBox').classList.add('hidden');
  });
 });
};

// --- 2. STUDIO KONTEN 5-TAB NAVIGATION & REGION SELECTORS ---
document.querySelectorAll('[data-studio-tab]').forEach(btn => {
 btn.onclick = () => {
  const target = btn.dataset.studioTab;
  document.querySelectorAll('[data-studio-tab]').forEach(b => b.className = b.dataset.studioTab === target ? 'primary' : 'secondary');
  document.querySelectorAll('[data-studio-panel]').forEach(p => p.classList.toggle('hidden', p.dataset.studioPanel !== target));
 };
});
if($('mapRegionSelect')) $('mapRegionSelect').addEventListener('change', () => { regionShown = Number($('mapRegionSelect').value) || 0; });
if($('musicRegionSelect')) $('musicRegionSelect').addEventListener('change', () => { regionShown = Number($('musicRegionSelect').value) || 0; });

// --- 3. DIGITAL SIGNATURE PAD FOR RAPORT (DRAW + UPLOAD) ---
const REPORT_SIG_KEY = 'glReportSignature';
function getReportSignature(){ return localStorage.getItem(REPORT_SIG_KEY) || ''; }
function loadSignatureToCanvas(){
 const canvas = $('sigCanvas');
 if(!canvas) return;
 const ctx = canvas.getContext('2d');
 ctx.clearRect(0, 0, canvas.width, canvas.height);
 const saved = getReportSignature();
 if(saved){
  const img = new Image();
  img.onload = () => {
   const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
   const w = img.width * scale, h = img.height * scale;
   ctx.drawImage(img, (canvas.width - w)/2, (canvas.height - h)/2, w, h);
  };
  img.src = saved;
 }
}
(function initSignaturePad(){
 const canvas = $('sigCanvas');
 if(!canvas) return;
 const ctx = canvas.getContext('2d');
 let drawing = false;
 const getPos = (e) => {
  const rect = canvas.getBoundingClientRect();
  const cx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const cy = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
  return [cx * (canvas.width / rect.width), cy * (canvas.height / rect.height)];
 };
 const start = (e) => {
  drawing = true;
  const [x, y] = getPos(e);
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#183324';
  if(e.cancelable) e.preventDefault();
 };
 const move = (e) => {
  if(!drawing) return;
  const [x, y] = getPos(e);
  ctx.lineTo(x, y); ctx.stroke();
  if(e.cancelable) e.preventDefault();
 };
 const end = () => { drawing = false; };
 canvas.addEventListener('mousedown', start);
 canvas.addEventListener('mousemove', move);
 window.addEventListener('mouseup', end);
 canvas.addEventListener('touchstart', start, {passive:false});
 canvas.addEventListener('touchmove', move, {passive:false});
 window.addEventListener('touchend', end);

 if($('saveSigBtn')) $('saveSigBtn').onclick = () => {
  localStorage.setItem(REPORT_SIG_KEY, canvas.toDataURL('image/png'));
  if($('sigMessage')) $('sigMessage').textContent = currentLang()==='su' ? 'Tanda tangan guru parantos disimpen pikeun raport.' : 'Tanda tangan guru berhasil disimpan untuk raport.';
 };
 if($('clearSigBtn')) $('clearSigBtn').onclick = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  localStorage.removeItem(REPORT_SIG_KEY);
  if($('sigMessage')) $('sigMessage').textContent = currentLang()==='su' ? 'Tanda tangan dipupus.' : 'Tanda tangan dihapus.';
 };
 if($('uploadSigFile')) $('uploadSigFile').addEventListener('change', (e) => {
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => {
   const img = new Image();
   img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
    const w = img.width * scale, h = img.height * scale;
    ctx.drawImage(img, (canvas.width - w)/2, (canvas.height - h)/2, w, h);
    // Make white/near-white background transparent so signature looks clean on print
    const id = ctx.getImageData(0, 0, canvas.width, canvas.height), d = id.data;
    for(let i=0; i<d.length; i+=4){
     if(d[i]>225 && d[i+1]>225 && d[i+2]>225) d[i+3] = 0;
    }
    ctx.putImageData(id, 0, 0);
    localStorage.setItem(REPORT_SIG_KEY, canvas.toDataURL('image/png'));
    if($('sigMessage')) $('sigMessage').textContent = currentLang()==='su' ? 'Gambar tanda tangan parantos diunggah & disimpen.' : 'Gambar tanda tangan berhasil diunggah & disimpan.';
   };
   img.src = r.result;
  };
  r.readAsDataURL(f);
  e.target.value = '';
 });
})();

// Enhance getReportMeta & saveReportMeta to include teacherNip + inject digital signature into reports
const _v88GetReportMeta = getReportMeta;
getReportMeta = function(){
 return { teacherNip: '', ..._v88GetReportMeta() };
};
saveReportMeta = function(){
 const meta = {
  classLabel: ($('reportClassLabel')?.value || '').trim() || 'Kelas VIII',
  teacherName: ($('reportTeacherName')?.value || '').trim() || getDevContact().name || 'Guru Basa Sunda',
  teacherNip: ($('reportTeacherNip')?.value || '').trim()
 };
 localStorage.setItem(REPORT_META_KEY, JSON.stringify(meta));
 return meta;
};
if($('reportTeacherNip')) $('reportTeacherNip').addEventListener('change', saveReportMeta);

function injectSignatureIntoReport(htmlStr){
 const meta = getReportMeta();
 const sig = getReportSignature();
 const sigImg = sig ? `<img src="${sig}" alt="Tanda tangan guru" style="max-height:58px;max-width:200px;object-fit:contain;display:block;margin:4px auto">` : '';
 const nipLine = meta.teacherNip ? `<div style="font-size:11px;color:#4f6456;margin-top:2px">${safeReportText(meta.teacherNip)}</div>` : '';
 return htmlStr
  .replace('<div class="sign-space"></div>', sig ? `<div style="min-height:60px;display:flex;align-items:center;justify-content:center">${sigImg}</div>` : '<div class="sign-space"></div>')
  .replace(`<div><strong>${safeReportText(meta.teacherName)}</strong></div>`, `<div><strong>${safeReportText(meta.teacherName)}</strong></div>${nipLine}`);
}

const _v88MakeStudentReport = makeStudentReport;
makeStudentReport = function(a){ return injectSignatureIntoReport(_v88MakeStudentReport(a)); };
const _v88MakeClassRecapReport = makeClassRecapReport;
makeClassRecapReport = function(){ return injectSignatureIntoReport(_v88MakeClassRecapReport()); };

const _v88OpenDev2 = openDeveloper;
openDeveloper = function(){
 _v88OpenDev2();
 const meta = getReportMeta();
 if($('reportTeacherNip')) $('reportTeacherNip').value = meta.teacherNip || '';
 if($('mapRegionSelect')) $('mapRegionSelect').value = String(regionShown);
 if($('musicRegionSelect')) $('musicRegionSelect').value = String(regionShown);
 loadSignatureToCanvas();
};

// Include REPORT_SIG_KEY in full backup
if(Array.isArray(FULL_BACKUP_KEYS) && !FULL_BACKUP_KEYS.includes(REPORT_SIG_KEY)) FULL_BACKUP_KEYS.push(REPORT_SIG_KEY);


// ============================================================================
// UPGRADE V8.10: AUTO BG REMOVAL, PLAYER-SYNCED CHALLENGE EDITOR,
// DEVELOPER MIC RECORDER FOR LISTENING, & BUNDLED VALIDATION DOCS
// ============================================================================
Object.assign(I18N_FULL.id, {
 edNextListenBtn: '🎧 Lompat ke Soal Menyimak',
 edTypeLabel: 'Tipe aktivitas (sesuai tampilan pemain)',
 edSceneLabel: 'Situasi / cerita pengantar soal',
 edAudioRecTitle: '🎙️ Rekaman Suara Soal (Pengganti Suara TTS)',
 edAudioRecDesc: 'Rekam langsung suara guru lewat mikrofon atau unggah file rekaman (.mp3/.wav/.ogg/.webm) agar soal menyimak terdengar alami dan luges.',
 edRecStartBtn: '🎙️ Rekam Suara',
 edRecStopBtn: '⏹️ Hentikan',
 edSpokenLabel: 'Teks cadangan (jika belum ada rekaman suara)',
 edRecordNote: 'Mode Rekaman Lisan: pemain akan mengucapkan instruksi di atas lewat mikrofon lalu memutar ulang rekamannya. Guru tetap bisa menyertakan rekaman contoh suara di atas.',
 edResetChallenge: '↩️ Pulihkan Soal Bawaan',
 valDocsTitle: '📚 Dokumen Validasi Ahli & Materi (Tersedia di Folder)',
 valDocsDesc: 'File bank 250 tantangan, 50 Buku Kecap, panduan Basa Sunda Lemes, 7 pangkat, 31 lencana, dan lembar validasi ahli sudah tersimpan di folder dokumen-validasi.',
 valDocXlsx: '📊 Buka / Unduh Bank Tantangan (.xlsx)',
 valDocDocx: '📘 Buka / Unduh Panduan & Validasi (.docx)'
});

Object.assign(I18N_FULL.su, {
 edNextListenBtn: '🎧 Langsung ka Soal Ngadangukeun',
 edTypeLabel: 'Tipe aktivitas (luyu sareng tampilan pamaén)',
 edSceneLabel: 'Situasi / carita panganteur soal',
 edAudioRecTitle: '🎙️ Rekaman Sora Soal (Gaganti Sora TTS)',
 edAudioRecDesc: 'Rekam langsung sora guru ngalangkungan mikrofon atawa unggah file rekaman (.mp3/.wav/.ogg/.webm) supados soal ngadangukeun langkung alami sareng luges.',
 edRecStartBtn: '🎙️ Rekam Sora',
 edRecStopBtn: '⏹️ Eureunkeun',
 edSpokenLabel: 'Téks cadangan (upami acan aya rekaman sora)',
 edRecordNote: 'Mode Rekaman Lisan: pamaén bakal ngucapkeun pituduh di luhur ngalangkungan mikrofon teras tiasa ngadangukeun deui rekamanana. Guru tiasa ogé nambihan rekaman conto sora di luhur.',
 edResetChallenge: '↩️ Pulihkeun Soal Bawaan',
 valDocsTitle: '📚 Dokumén Validasi Ahli & Materi (Aya dina Folder)',
 valDocsDesc: 'File bank 250 tantangan, 50 Buku Kecap, pituduh Basa Sunda Lemes, 7 pangkat, 31 lencana, sareng lembar validasi ahli parantos disimpen dina folder dokumen-validasi.',
 valDocXlsx: '📊 Buka / Unduh Bank Tantangan (.xlsx)',
 valDocDocx: '📘 Buka / Unduh Pituduh & Validasi (.docx)'
});

function syncChallengeEditorFieldVisibility(type){
 const t = type || 'choice';
 if($('chFieldChoice')) $('chFieldChoice').classList.toggle('hidden', !['choice','listen','dialogue'].includes(t));
 if($('chFieldTyping')) $('chFieldTyping').classList.toggle('hidden', t !== 'typing');
 if($('chFieldMatch')) $('chFieldMatch').classList.toggle('hidden', t !== 'match');
 if($('chFieldOrder')) $('chFieldOrder').classList.toggle('hidden', !['order','build'].includes(t));
 if($('chFieldRecordNote')) $('chFieldRecordNote').classList.toggle('hidden', t !== 'record');
 if($('chFieldSpoken')) $('chFieldSpoken').classList.toggle('hidden', t !== 'listen');
 const typeLabels = {
  choice: '✅ Pilihan Kontekstual',
  listen: '🎧 Simak Audio (Menyimak)',
  typing: '✍️ Isian Singkat (Mengetik)',
  match: '🔗 Menjodohkan Pasangan',
  order: '🔤 Susun Kalimah',
  build: '🔤 Bangun Kalimah',
  record: '🎙️ Rekaman Lisan',
  dialogue: '💬 Dialog'
 };
 if($('devChTypeBadge')) $('devChTypeBadge').textContent = typeLabels[t] || t;
}

loadChallengeEditor = function(){
 const customMap = localStorage.getItem('glCustomMapImage');
 if($('customMapPreview')){
  if(customMap){ $('customMapPreview').src = customMap; $('customMapPreview').style.display = 'block'; }
  else { $('customMapPreview').removeAttribute('src'); $('customMapPreview').style.display = 'none'; }
 }
 const sel = $('editChallengeLevel');
 if(sel){
  const bankArr = window.GL_CHALLENGE_BANK || [];
  sel.innerHTML = levels.map((l, i) => {
   const b = bankArr.find(x => Number(x.Level) === i + 1);
   const fokus = b ? (b['Fokus level'] || b['Fokus/Materi'] || l.name) : l.name;
   const wil = b ? b.Wilayah : (l.area || '');
   return `<option value="${i}">Level ${i+1} (${escapeLeague(wil)}) - ${escapeLeague(fokus)}</option>`;
  }).join('');
 }
 loadChallengeIndexes();
 const labels = JSON.parse(localStorage.getItem('glMapLabels') || '[]');
 if($('editMapLabels')) $('editMapLabels').value = labels.join('\n');
};

loadChallengeFields = function(){
 const i = Number($('editChallengeLevel')?.value) || 0;
 const j = Number($('editChallengeIndex')?.value) || 0;
 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 const item = edits[i + '-' + j] || {};
 const base = challengeBankEditorData(i, j);
 const effType = item.type || base.type || 'choice';
 if($('editChallengeType')) $('editChallengeType').value = ['choice','listen','typing','match','order','record'].includes(effType) ? effType : 'choice';
 if($('editChallengeScene')) $('editChallengeScene').value = item.scene || base.scene || '';
 if($('editChallengeSpoken')) $('editChallengeSpoken').value = item.spoken || base.spoken || '';
 if($('editChallengePrompt')) $('editChallengePrompt').value = item.prompt || base.prompt || '';
 if($('editChallengeAnswers')) $('editChallengeAnswers').value = (item.answers && item.answers.length ? item.answers : (base.answers || [])).join('\n');
 if($('editChallengeCorrect')) $('editChallengeCorrect').value = String((Number.isInteger(item.correct) ? item.correct : (base.correct || 0)) + 1);
 if($('editChallengeAccepted')) $('editChallengeAccepted').value = (item.accepted && item.accepted.length ? item.accepted : (base.accepted || [])).join('\n');
 if($('editChallengePairs')) $('editChallengePairs').value = (item.pairs && item.pairs.length ? item.pairs : (base.pairs || [])).map(x => x.join(' | ')).join('\n');
 if($('editChallengeWords')) $('editChallengeWords').value = (item.words && item.words.length ? item.words : (base.words || [])).join('\n');
 if($('editChallengeOrder')) $('editChallengeOrder').value = (item.correctOrder && item.correctOrder.length ? item.correctOrder : (base.correctOrder || [])).join('\n');
 if($('editChallengeExplanation')) $('editChallengeExplanation').value = item.explain || base.explain || '';
 const aud = JSON.parse(localStorage.getItem('glChallengeAudio') || '{}')[i + '-' + j];
 if($('editChallengeAudioPreview')){
  $('editChallengeAudioPreview').src = aud || '';
  delete $('editChallengeAudioPreview').dataset.pendingAudio;
 }
 if($('devChAudioBadge')){
  const su = currentLang() === 'su';
  $('devChAudioBadge').textContent = aud
   ? (su ? '🎙️ Rekaman guru aktip' : '🎙️ Rekaman guru aktif')
   : (effType === 'listen' ? (su ? '🔊 Nganggo TTS (acan aya rekaman)' : '🔊 Pakai TTS (belum ada rekaman)') : (su ? 'Audio opsional' : 'Audio opsional'));
 }
 if($('devRecStatus')) $('devRecStatus').textContent = '';
 if($('challengeEditMessage')) $('challengeEditMessage').textContent = '';
 syncChallengeEditorFieldVisibility(effType);
};

if($('editChallengeType')) $('editChallengeType').addEventListener('change', () => syncChallengeEditorFieldVisibility($('editChallengeType').value));

if($('saveChallengeEdit')) $('saveChallengeEdit').onclick = () => {
 const i = Number($('editChallengeLevel').value) || 0;
 const j = Number($('editChallengeIndex').value) || 0;
 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 const base = challengeBankEditorData(i, j);
 const selType = $('editChallengeType')?.value || base.type || 'choice';
 const answers = ($('editChallengeAnswers')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
 const accepted = ($('editChallengeAccepted')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
 const correct = Math.max(0, Number($('editChallengeCorrect')?.value || 1) - 1);
 if(['choice','listen'].includes(selType) && answers.length && correct >= answers.length){
  $('challengeEditMessage').textContent = currentLang()==='su' ? 'Nomor jawaban leres kedah luyu sareng jumlah pilihan.' : 'Nomor jawaban benar harus sesuai dengan jumlah pilihan.';
  return;
 }
 const pairs = ($('editChallengePairs')?.value || '').split(/\r?\n/).map(x => x.split('|').map(y => y.trim())).filter(x => x.length >= 2 && x[0] && x[1]).map(x => [x[0], x.slice(1).join(' | ')]);
 const words = ($('editChallengeWords')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
 const correctOrder = ($('editChallengeOrder')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
 edits[i + '-' + j] = {
  type: selType,
  scene: ($('editChallengeScene')?.value || '').trim(),
  spoken: ($('editChallengeSpoken')?.value || '').trim(),
  prompt: ($('editChallengePrompt')?.value || '').trim(),
  answers: ['choice','listen'].includes(selType) ? answers : [],
  correct: ['choice','listen'].includes(selType) ? correct : undefined,
  accepted: selType === 'typing' ? accepted : [],
  pairs: selType === 'match' ? pairs : [],
  words: selType === 'order' ? words : [],
  correctOrder: selType === 'order' ? correctOrder : [],
  explain: ($('editChallengeExplanation')?.value || '').trim()
 };
 localStorage.setItem('glChallengeEdits', JSON.stringify(edits));
 const pending = $('editChallengeAudioPreview')?.dataset.pendingAudio;
 if(pending){
  const aud = JSON.parse(localStorage.getItem('glChallengeAudio') || '{}');
  aud[i + '-' + j] = pending;
  try {
   localStorage.setItem('glChallengeAudio', JSON.stringify(aud));
   delete $('editChallengeAudioPreview').dataset.pendingAudio;
  } catch(e){
   $('challengeEditMessage').textContent = currentLang()==='su' ? 'Panyimpenan browser pinuh. Anggo rekaman langkung pondok (< 3 MB).' : 'Penyimpanan penuh. Gunakan rekaman lebih singkat (< 3 MB).';
   return;
  }
 }
 loadChallengeFields();
 $('challengeEditMessage').textContent = currentLang()==='su'
  ? `Parobahan Level ${i+1}, Tantangan ${j+1} parantos disimpen sareng langsung sinkron ka tampilan pamaén.`
  : `Perubahan Level ${i+1}, Tantangan ${j+1} tersimpan dan langsung sinkron ke tampilan pemain.`;
};

if($('resetChallengeEdit')) $('resetChallengeEdit').onclick = () => {
 const i = Number($('editChallengeLevel').value) || 0;
 const j = Number($('editChallengeIndex').value) || 0;
 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 delete edits[i + '-' + j];
 localStorage.setItem('glChallengeEdits', JSON.stringify(edits));
 loadChallengeFields();
 $('challengeEditMessage').textContent = currentLang()==='su' ? 'Soal dipulihkeun kana bank tantangan bawaan.' : 'Soal dipulihkan ke bank tantangan bawaan.';
};

// Built-in Microphone Recorder for Developer Listening Challenges
let devMediaRecorder = null, devRecChunks = [];
if($('devRecStartBtn')) $('devRecStartBtn').onclick = async () => {
 const su = currentLang() === 'su';
 try {
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
   $('devRecStatus').textContent = su ? 'Browser ieu teu ngarojong rekaman mikrofon.' : 'Browser ini tidak mendukung rekaman mikrofon.';
   return;
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  devRecChunks = [];
  devMediaRecorder = new MediaRecorder(stream);
  devMediaRecorder.ondataavailable = e => { if(e.data && e.data.size) devRecChunks.push(e.data); };
  devMediaRecorder.onstop = () => {
   stream.getTracks().forEach(t => t.stop());
   const blob = new Blob(devRecChunks, { type: devMediaRecorder.mimeType || 'audio/webm' });
   const r = new FileReader();
   r.onload = () => {
    $('editChallengeAudioPreview').src = r.result;
    $('editChallengeAudioPreview').dataset.pendingAudio = r.result;
    $('devRecStatus').textContent = su ? '✅ Rekaman sora siap! Klik "Simpen Tantangan" pikeun nerapkeun ka pamaén.' : '✅ Rekaman suara siap! Klik "Simpan Tantangan" untuk menerapkan ke pemain.';
   };
   r.readAsDataURL(blob);
   $('devRecStartBtn').disabled = false;
   $('devRecStopBtn').disabled = true;
  };
  devMediaRecorder.start();
  $('devRecStartBtn').disabled = true;
  $('devRecStopBtn').disabled = false;
  $('devRecStatus').textContent = su ? '🔴 Nuju ngarekam sora guru... klik Eureunkeun upami tos réngsé.' : '🔴 Sedang merekam suara guru... klik Hentikan jika sudah selesai.';
 } catch(err){
  $('devRecStatus').textContent = su ? 'Idin mikrofon ditolak atawa mikrofon teu kapanggih.' : 'Izin mikrofon ditolak atau mikrofon tidak ditemukan.';
 }
};
if($('devRecStopBtn')) $('devRecStopBtn').onclick = () => {
 if(devMediaRecorder && devMediaRecorder.state !== 'inactive') devMediaRecorder.stop();
};

// Quick jump to next Listening ("Simak audio") challenge across all 50 levels
if($('devNextListenBtn')) $('devNextListenBtn').onclick = () => {
 const curL = Number($('editChallengeLevel')?.value) || 0;
 const curJ = Number($('editChallengeIndex')?.value) || 0;
 const total = levels.length * 5;
 const startPos = curL * 5 + curJ + 1;
 for(let step = 0; step < total; step++){
  const pos = (startPos + step) % total;
  const lv = Math.floor(pos / 5), idx = pos % 5;
  const ch = challengeBankEditorData(lv, idx);
  if(ch && ch.type === 'listen'){
   $('editChallengeLevel').value = String(lv);
   loadChallengeIndexes();
   $('editChallengeIndex').value = String(idx);
   loadChallengeFields();
   return;
  }
 }
};


// ============================================================================
// UPGRADE V8.11: 9 DIVERSE ACTIVITY TYPES, 2D INTERLOCKING CROSSWORD (TTS),
// 5 SIMPAY REGION-FINALE TTS PUZZLES, & DETAILED DEVELOPER TTS STUDIO
// ============================================================================
Object.assign(I18N_FULL.id, {
 edNextTtsBtn: '🧩 Soal TTS',
 edDialogueTitle: '💬 Pengaturan Paguneman / Dialog',
 edSpeakerLabel: 'Tokoh pembicara',
 edLineLabel: 'Kalimat dialog tokoh',
 edSortTitle: '🗂️ Pengaturan Kelompokkan Kartu',
 edSortDesc: 'Masukkan kartu yang BENAR (masuk kategori) dan kartu PENGECOH (bukan kategori), satu kartu per baris.',
 edSortGoodLabel: 'Kartu benar / masuk kategori (satu per baris)',
 edSortBadLabel: 'Kartu pengecoh / bukan kategori (satu per baris)',
 edCwTitle: '🧩 Studio Teka-Teki Silang (TTS 2D Mendatar & Menurun)',
 edCwDesc: 'Atur cerita pengantar, durasi, batas bantuan huruf, dan daftar kata (2-10 nomor). Sistem otomatis menyusun papan silang 2D dan menampilkan pratinjaunya di bawah.',
 edCwStoryLabel: 'Cerita / studi kasus pengantar TTS',
 edCwTimeLabel: 'Waktu TTS (detik)',
 edCwHintsLabel: 'Maks. bantuan huruf',
 edCwListLabel: 'Daftar Nomor, Kata Kunci, Arah, & Petunjuk',
 edCwAddRowBtn: '➕ Tambah Nomor',
 edCwPreviewBtn: '🔄 Perbarui Pratinjau Papan 2D'
});

Object.assign(I18N_FULL.su, {
 edNextTtsBtn: '🧩 Soal TTS',
 edDialogueTitle: '💬 Pangaturan Paguneman / Dialog',
 edSpeakerLabel: 'Tokoh nu nyarios',
 edLineLabel: 'Kalimah paguneman tokoh',
 edSortTitle: '🗂️ Pangaturan Kelompokkeun Kartu',
 edSortDesc: 'Lebetkeun kartu anu LERES (lebet kategori) sareng kartu PANGECOH (sanes kategori), hiji kartu per baris.',
 edSortGoodLabel: 'Kartu leres / lebet kategori (hiji per baris)',
 edSortBadLabel: 'Kartu pangecoh / sanes kategori (hiji per baris)',
 edCwTitle: '🧩 Studio Teka-Teki Silang (TTS 2D Ngadatar & Nurun)',
 edCwDesc: 'Atur carita panganteur, durasi, wates pitulung aksara, sareng daptar kecap (2-10 nomor). Sistem otomatis nyusun papan silang 2D sareng mintonkeun pratinjauna.',
 edCwStoryLabel: 'Carita / studi kasus panganteur TTS',
 edCwTimeLabel: 'Waktos TTS (detik)',
 edCwHintsLabel: 'Maks. pitulung aksara',
 edCwListLabel: 'Daptar Nomor, Kecap Konci, Arah, & Pituduh',
 edCwAddRowBtn: '➕ Tambah Nomor',
 edCwPreviewBtn: '🔄 Apdét Pratinjau Papan 2D'
});

// 5 Simpay-grounded Boss Crossword (TTS) puzzles at the end of each region (Lv 10, 20, 30, 40, 50 - Tantangan 5)
const BUILTIN_CROSSWORDS = {
 '9-4': {
  story: 'Di gerbang ahir Desa Wening, Aki Jaya masihan prasasti batu anu eusina kecap-kecap kolot dina guguritan. Eusian papan Teka-Teki Silang ieu pikeun muka jalan ka Lembur Pamingpin!',
  time: 180,
  maxHints: 2,
  clues: [
   { answer: 'SAUYUNAN', direction: 'auto', clue: 'Hirup rukun babarengan dina masarakat Sunda (8 aksara)' },
   { answer: 'AGEMAN', direction: 'auto', clue: 'Harti kecap kolot pikeun kapercayaan atawa cekelan hirup (6 aksara)' },
   { answer: 'JALADRI', direction: 'auto', clue: 'Kecap puitis dina guguritan anu hartina lautan (7 aksara)' },
   { answer: 'KOMARA', direction: 'auto', clue: 'Wibawa atawa cahya kaagungan hiji pamingpin (6 aksara)' },
   { answer: 'SILOKA', direction: 'auto', clue: 'Papatah atawa perlambang anu ngandung harti jero (6 aksara)' }
  ]
 },
 '19-4': {
  story: 'Sateuacan ninggalkeun Lembur Pamingpin, Loka kedah ngabuktikeun yén anjeunna tos paham kana patokan dasar pupuh sareng guguritan. Lengkepan TTS ieu!',
  time: 210,
  maxHints: 2,
  clues: [
   { answer: 'GUGURITAN', direction: 'auto', clue: 'Karya sastra Sunda wangun ugeran anu maké patokan pupuh (9 aksara)' },
   { answer: 'WILANGAN', direction: 'auto', clue: 'Guru ... nyaéta jumlah engang dina unggal padalisan (8 aksara)' },
   { answer: 'WATEK', direction: 'auto', clue: 'Sipat atawa suasana rasa anu dipibanda ku hiji pupuh (5 aksara)' },
   { answer: 'TEMBANG', direction: 'auto', clue: 'Cara ngahaleuangkeun guguritan maké wirahma pupuh (7 aksara)' },
   { answer: 'GATRA', direction: 'auto', clue: 'Guru ... nyaéta jumlah padalisan dina unggal pada (5 aksara)' }
  ]
 },
 '29-4': {
  story: 'Di tepi Talaga Wening Asri, Loka manggihan catetan ngeunaan eusi, amanat, sareng sababaraha pupuh nu sering dipaké dina guguritan. Eusian sadaya kotak silangna!',
  time: 210,
  maxHints: 2,
  clues: [
   { answer: 'ASMARANDANA', direction: 'auto', clue: 'Pupuh anu watekna silih asih atawa birahi (11 aksara)' },
   { answer: 'AMANAT', direction: 'auto', clue: 'Pesen moral anu hayang ditepikeun ku pangarang guguritan (6 aksara)' },
   { answer: 'KINANTI', direction: 'auto', clue: 'Pupuh anu watekna nganti-nganti atawa miharep (7 aksara)' },
   { answer: 'MIJIL', direction: 'auto', clue: 'Pupuh anu watekna sedih atawa prihatin (5 aksara)' },
   { answer: 'DURMA', direction: 'auto', clue: 'Pupuh anu watekna ambek, sumanget, atawa perang (5 aksara)' }
  ]
 },
 '39-4': {
  story: 'Téh Laras di Lembur Larasati ngajak hidep nguji pangaweruh ngeunaan ragam pupuh Sekar Ageung jeung Sekar Alit ngaliwatan Teka-Teki Silang!',
  time: 240,
  maxHints: 2,
  clues: [
   { answer: 'DANGDANGGULA', direction: 'auto', clue: 'Pupuh Sekar Ageung anu watekna bungah, agung, jeung kabagjaan (12 aksara)' },
   { answer: 'JURUDEMUNG', direction: 'auto', clue: 'Pupuh Sekar Alit anu watekna bingung atawa kaduhung (10 aksara)' },
   { answer: 'PANGKUR', direction: 'auto', clue: 'Pupuh anu watekna nafsu, siap bajoang, atawa lumampah jauh (7 aksara)' },
   { answer: 'SINOM', direction: 'auto', clue: 'Pupuh Sekar Ageung anu watekna gumbira jeung pinuh ku kanyaah (5 aksara)' },
   { answer: 'PUCUNG', direction: 'auto', clue: 'Pupuh Sekar Alit anu sering dipaké pikeun piwuruk atawa tatarucingan (6 aksara)' }
  ]
 },
 '49-4': {
  story: 'Ujian pamungkas di Leuweung Pangaweruh! Rengsékeun Teka-Teki Silang Mahaguru ieu pikeun ngahontal gelar Jawara Guguritan Sunda.',
  time: 240,
  maxHints: 2,
  clues: [
   { answer: 'GUGURITAN', direction: 'auto', clue: 'Karangan puisi Sunda pondok anu dianggit maké aturan pupuh (9 aksara)' },
   { answer: 'PADALISAN', direction: 'auto', clue: 'Sebutan pikeun unggal jajar atawa baris dina hiji pada pupuh (9 aksara)' },
   { answer: 'ENGANG', direction: 'auto', clue: 'Suku kata anu diitung pikeun nangtukeun guru wilangan (6 aksara)' },
   { answer: 'SEKAR', direction: 'auto', clue: 'Pupuh dibagi jadi dua golongan: ... Ageung jeung ... Alit (5 aksara)' },
   { answer: 'LAGU', direction: 'auto', clue: 'Guru ... nyaéta sora vokal tungtung dina unggal padalisan (4 aksara)' }
  ]
 }
};

// Built-in Dialogue & Sort activity variations so all 9 types appear organically across regions
const BUILTIN_EXTRA_VARIATIONS = {
 '4-2': {
  type: 'dialogue',
  speaker: 'Aki Jaya',
  line: 'Wilujeng sumping, Loka! Upami urang badé naroskeun jalan ka sepuh di lembur, kecap bubuka naon anu pangmerenahna?',
  prompt: 'Pilih waleran paguneman anu sopan tur merenah pikeun ngawaler Aki Jaya:',
  answers: ['Punten, Aki. Dupi jalan ka balé désa palih mana?', 'Héy Aki, jalan ka balé désa di mana?', 'Cik tuduhkeun jalan ka balé désa ayeuna!'],
  correct: 0,
  explain: 'Kecap "Punten" sareng "Dupi" mangrupa conto tatakrama Basa Sunda Lemes nalika nyarios ka sepuh.'
 },
 '14-3': {
  type: 'sort',
  prompt: 'Kelompokkeun kartu! Pilih 4 pupuh anu kaasup golongan Pupuh Sekar Ageung (KSAD):',
  sortItems: [
   { text: 'Kinanti', ok: true },
   { text: 'Sinom', ok: true },
   { text: 'Asmarandana', ok: true },
   { text: 'Dangdanggula', ok: true },
   { text: 'Pucung', ok: false },
   { text: 'Balakbak', ok: false }
  ],
  explain: 'Pupuh Sekar Ageung jumlahna aya 4 (disingget KSAD): Kinanti, Sinom, Asmarandana, jeung Dangdanggula.'
 },
 '24-2': {
  type: 'dialogue',
  speaker: 'Téh Laras',
  line: 'Loka, numutkeun hidep, naon bédana watek Pupuh Sinom jeung Pupuh Mijil dina guguritan?',
  prompt: 'Pilih waleran paguneman anu leres pikeun ngajelaskeun ka Téh Laras:',
  answers: ['Sinom watekna gumbira/kanyaah, sedengkeun Mijil watekna sedih/prihatin.', 'Duanana sarua watekna ambek pikeun perang.', 'Sinom pikeun tatarucingan, Mijil pikeun heureuy.'],
  correct: 0,
  explain: 'Leres! Pupuh Sinom mibanda watek gumbira jeung pinuh kanyaah, ari Pupuh Mijil watekna sedih atawa prihatin.'
 },
 '34-3': {
  type: 'sort',
  prompt: 'Kelompokkeun kartu! Pilih 4 patokan/unsur penting dina nganalisis guguritan Sunda:',
  sortItems: [
   { text: 'Guru lagu', ok: true },
   { text: 'Guru wilangan', ok: true },
   { text: 'Watek pupuh', ok: true },
   { text: 'Amanat / eusi', ok: true },
   { text: 'Jumlah kaca buku', ok: false },
   { text: 'Warna sampul', ok: false }
  ],
  explain: 'Dina nganalisis guguritan, unsur utamana nyaéta guru lagu, guru wilangan, watek pupuh, jeung eusi/amanat.'
 }
};

// --- 2D INTERLOCKING CROSSWORD LAYOUT ALGORITHM ---
function buildCrosswordLayout(rawClues){
 const cleaned = (rawClues || []).map((c, idx) => ({
  origIdx: idx,
  answer: String(c.answer || '').toLocaleUpperCase('id').replace(/[^A-Z]/g, ''),
  direction: (c.direction === 'across' || c.direction === 'down') ? c.direction : 'auto',
  clue: String(c.clue || '').trim()
 })).filter(c => c.answer.length >= 2 && c.clue);

 if(!cleaned.length) return { rows: 0, cols: 0, grid: [], placed: [], uncrossedCount: 0 };

 // Sort longest first for dense interlocking while preserving original clue data
 const ordered = [...cleaned].sort((a, b) => b.answer.length - a.answer.length);
 const cellMap = new Map(); // "r,c" -> char
 const getCell = (r, c) => cellMap.get(r + ',' + c) || null;
 const setCell = (r, c, ch) => cellMap.set(r + ',' + c, ch);
 const placed = [];
 let uncrossedCount = 0;

 const canPlace = (word, r0, c0, dir) => {
  const dr = dir === 'down' ? 1 : 0, dc = dir === 'across' ? 1 : 0;
  // Must have empty cell immediately before start and immediately after end
  if(getCell(r0 - dr, c0 - dc) !== null) return -1;
  if(getCell(r0 + dr * word.length, c0 + dc * word.length) !== null) return -1;
  let intersections = 0;
  for(let k = 0; k < word.length; k++){
   const r = r0 + dr * k, c = c0 + dc * k;
   const existing = getCell(r, c);
   if(existing !== null){
    if(existing !== word[k]) return -1;
    intersections++;
   } else {
    // Check perpendicular neighbors so words don't accidentally glue side-by-side
    if(getCell(r + dc, c + dr) !== null) return -1;
    if(getCell(r - dc, c - dr) !== null) return -1;
   }
  }
  return intersections;
 };

 const commitWord = (item, r0, c0, dir) => {
  const dr = dir === 'down' ? 1 : 0, dc = dir === 'across' ? 1 : 0;
  for(let k = 0; k < item.answer.length; k++) setCell(r0 + dr * k, c0 + dc * k, item.answer[k]);
  placed.push({ ...item, row: r0, col: c0, dir });
 };

 // Place first word horizontally (unless explicitly 'down')
 const first = ordered[0];
 commitWord(first, 0, 0, first.direction === 'down' ? 'down' : 'across');

 let remaining = ordered.slice(1);
 for(let pass = 0; pass < 3 && remaining.length; pass++){
  const deferred = [];
  for(const item of remaining){
   const dirs = item.direction === 'auto' ? ['down', 'across'] : [item.direction];
   let best = null;
   for(const p of placed){
    for(let pi = 0; pi < p.answer.length; pi++){
     const pr = p.row + (p.dir === 'down' ? pi : 0);
     const pc = p.col + (p.dir === 'across' ? pi : 0);
     const ch = p.answer[pi];
     for(let ci = 0; ci < item.answer.length; ci++){
      if(item.answer[ci] !== ch) continue;
      for(const d of dirs){
       if(d === p.dir) continue;
       const r0 = d === 'down' ? pr - ci : pr;
       const c0 = d === 'across' ? pc - ci : pc;
       const cross = canPlace(item.answer, r0, c0, d);
       if(cross > 0){
        const score = cross * 20 - (Math.abs(r0) + Math.abs(c0));
        if(!best || score > best.score) best = { r0, c0, dir: d, score };
       }
      }
     }
    }
   }
   if(best) commitWord(item, best.r0, best.c0, best.dir);
   else deferred.push(item);
  }
  remaining = deferred;
 }
 for(const item of remaining){
  uncrossedCount++;
  let maxR = 0;
  for(const key of cellMap.keys()){ maxR = Math.max(maxR, Number(key.split(',')[0])); }
  commitWord(item, maxR + 2, 0, item.direction === 'down' ? 'down' : 'across');
 }

 // Normalize coordinates to (0, 0)
 let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity;
 for(const key of cellMap.keys()){
  const [r, c] = key.split(',').map(Number);
  if(r < minR) minR = r; if(r > maxR) maxR = r;
  if(c < minC) minC = c; if(c > maxC) maxC = c;
 }
 const rows = maxR - minR + 1, cols = maxC - minC + 1;
 placed.forEach(p => { p.row -= minR; p.col -= minC; });

 // Build grid cells
 const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => null));
 placed.forEach((p, idx) => {
  p.wordId = idx;
  for(let k = 0; k < p.answer.length; k++){
   const r = p.row + (p.dir === 'down' ? k : 0);
   const c = p.col + (p.dir === 'across' ? k : 0);
   if(!grid[r][c]) grid[r][c] = { char: p.answer[k], words: [], num: 0 };
   grid[r][c].words.push({ wordId: idx, dir: p.dir, pos: k });
  }
 });

 // Assign traditional crossword numbers (top-to-bottom, left-to-right)
 let nextNum = 1;
 for(let r = 0; r < rows; r++){
  for(let c = 0; c < cols; c++){
   const cell = grid[r][c];
   if(!cell) continue;
   const startsHere = placed.filter(p => p.row === r && p.col === c);
   if(startsHere.length){
    cell.num = nextNum;
    startsHere.forEach(p => { p.number = nextNum; });
    nextNum++;
   }
  }
 }
 placed.sort((a, b) => a.number - b.number || (a.dir === 'across' ? -1 : 1));
 return { rows, cols, grid, placed, uncrossedCount };
}

// --- UPGRADED INTERACTIVE 2D CROSSWORD PLAYER RENDERER ---
renderCrosswordChallenge = function(l, cw){
 const su = currentLang() === 'su';
 const layout = buildCrosswordLayout(cw.clues || []);
 if(!layout.placed.length){
  $('lessonContent').innerHTML = `<div class="record-box"><p>${su ? 'Papan TTS acan gaduh kecap anu valid.' : 'Papan TTS belum memiliki kata yang valid.'}</p></div>`;
  return;
 }
 const totalTime = Math.max(45, Number(cw.time) || defaultTimes.crossword || 180);
 let hintsLeft = Math.max(0, Number.isFinite(Number(cw.maxHints)) ? Number(cw.maxHints) : 2);
 let remaining = totalTime, started = false;
 let activeWordId = layout.placed[0].wordId;
 let activeCellKey = `${layout.placed[0].row},${layout.placed[0].col}`;

 const acrossList = layout.placed.filter(p => p.dir === 'across');
 const downList = layout.placed.filter(p => p.dir === 'down');

 const gridHtml = layout.grid.map((rowArr, r) => rowArr.map((cell, c) => {
  if(!cell) return `<div class="cw-2d-block" aria-hidden="true"></div>`;
  return `<div class="cw-2d-cell" data-cw-cell="${r},${c}">${cell.num ? `<span class="cw-2d-num">${cell.num}</span>` : ''}<input maxlength="1" data-cw-r="${r}" data-cw-c="${c}" aria-label="Baris ${r+1} Kolom ${c+1}" autocomplete="off" spellcheck="false"></div>`;
 }).join('')).join('');

 const renderClueCol = (title, items) => `<div class="cw-clue-col"><h4>${title}</h4>${
  items.length ? items.map(p => `<button type="button" class="cw-clue-btn" data-cw-word="${p.wordId}"><strong>${p.number}.</strong> ${safeReportText(p.clue)} <span class="small">(${p.answer.length})</span></button>`).join('')
               : `<p class="small">-</p>`
 }</div>`;

 $('lessonContent').innerHTML = `
  <section class="cw-story"><span class="cw-kicker">🧩 ${su ? 'Carita / Studi Kasus TTS' : 'Cerita / Studi Kasus TTS'}</span><p>${safeReportText(cw.story || (su ? 'Baca carita ieu kalawan taliti saméméh ngeusian Teka-Teki Silang.' : 'Baca cerita ini dengan saksama sebelum mengisi Teka-Teki Silang.'))}</p></section>
  <div class="cw-toolbar">
   <div><strong>${su ? 'Teka-Teki Silang 2D' : 'Teka-Teki Silang 2D'}</strong><br><small id="cwProgressMeta">0/${layout.placed.length} ${su ? 'kecap kaeusian' : 'kata terisi'}</small></div>
   <span class="cw-clock">⏱ <b id="cwTime">${formatTime(totalTime)}</b></span>
  </div>
  <button class="primary cw-start" id="cwStart" type="button">▶ ${su ? 'Mimitian Teka-Teki Silang' : 'Mulai Teka-Teki Silang'}</button>
  <div id="cwGame" class="hidden">
   <div class="cw-clue-panel" style="margin-bottom:8px">
    <div class="cw-clue-head"><b id="cwClueNumber"></b><span id="cwClueDirection"></span></div>
    <p id="cwClueText" style="margin:4px 0 2px"></p>
    <small id="cwClueLength"></small>
   </div>
   <div class="cw-2d-wrap"><div class="cw-2d-grid" style="grid-template-columns:repeat(${layout.cols},auto)">${gridHtml}</div></div>
   <div class="cw-clues-split">
    ${renderClueCol(su ? '➡️ Ngadatar (Mendatar)' : '➡️ Mendatar', acrossList)}
    ${renderClueCol(su ? '⬇️ Nurun (Menurun)' : '⬇️ Menurun', downList)}
   </div>
   <div class="cw-actions-bar">
    <button type="button" class="secondary" id="cwHintBtn">💡 ${su ? 'Buka 1 Aksara' : 'Buka 1 Huruf'} (${hintsLeft})</button>
    <button type="button" class="primary" id="cwCheck">✅ ${su ? 'Pariksa Sadaya Jawaban' : 'Periksa Semua Jawaban'}</button>
   </div>
  </div>`;

 const wordById = id => layout.placed.find(p => p.wordId === id) || layout.placed[0];
 const inputAt = (r, c) => $('lessonContent').querySelector(`input[data-cw-r="${r}"][data-cw-c="${c}"]`);
 const wordCells = w => Array.from({ length: w.answer.length }, (_, k) => [w.row + (w.dir === 'down' ? k : 0), w.col + (w.dir === 'across' ? k : 0)]);

 const updateHighlights = () => {
  const w = wordById(activeWordId);
  const wKeys = new Set(wordCells(w).map(([r, c]) => `${r},${c}`));
  $('lessonContent').querySelectorAll('.cw-2d-cell').forEach(el => {
   const k = el.dataset.cwCell;
   el.classList.toggle('active-word', wKeys.has(k));
   el.classList.toggle('active-cell', k === activeCellKey);
  });
  $('lessonContent').querySelectorAll('.cw-clue-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.cwWord) === w.wordId));
  $('cwClueNumber').textContent = (su ? 'Nomor ' : 'Nomor ') + w.number;
  $('cwClueDirection').textContent = w.dir === 'across' ? (su ? '➡️ Ngadatar' : '➡️ Mendatar') : (su ? '⬇️ Nurun' : '⬇️ Menurun');
  $('cwClueText').textContent = w.clue;
  $('cwClueLength').textContent = w.answer.length + (su ? ' aksara' : ' huruf');
 };

 const updateProgress = () => {
  let filledWords = 0;
  layout.placed.forEach(w => {
   const complete = wordCells(w).every(([r, c]) => (inputAt(r, c)?.value || '').trim().length === 1);
   if(complete) filledWords++;
   const btn = $('lessonContent').querySelector(`.cw-clue-btn[data-cw-word="${w.wordId}"]`);
   if(btn) btn.classList.toggle('solved', complete);
  });
  if($('cwProgressMeta')) $('cwProgressMeta').textContent = `${filledWords}/${layout.placed.length} ${su ? 'kecap kaeusian' : 'kata terisi'}`;
 };

 const focusWord = (wId, focusFirstEmpty=true) => {
  const w = wordById(wId);
  activeWordId = w.wordId;
  const cells = wordCells(w);
  const target = (focusFirstEmpty && cells.find(([r, c]) => !(inputAt(r, c)?.value || '').trim())) || cells[0];
  activeCellKey = `${target[0]},${target[1]}`;
  updateHighlights();
  inputAt(target[0], target[1])?.focus();
 };

 $('lessonContent').querySelectorAll('.cw-clue-btn').forEach(btn => {
  btn.onclick = () => { if(!answered) focusWord(Number(btn.dataset.cwWord), true); };
 });

 $('lessonContent').querySelectorAll('.cw-2d-cell input').forEach(inp => {
  const r = Number(inp.dataset.cwR), c = Number(inp.dataset.cwC);
  const key = `${r},${c}`;
  inp.addEventListener('click', () => {
   if(answered) return;
   const cell = layout.grid[r][c];
   if(activeCellKey === key && cell.words.length > 1){
    const other = cell.words.find(x => x.wordId !== activeWordId);
    if(other) activeWordId = other.wordId;
   } else if(!cell.words.some(x => x.wordId === activeWordId)){
    activeWordId = cell.words[0].wordId;
   }
   activeCellKey = key;
   updateHighlights();
  });
  inp.addEventListener('input', () => {
   if(answered) return;
   const clean = (inp.value || '').toLocaleUpperCase('id').replace(/[^A-Z]/g, '').slice(-1);
   inp.value = clean;
   inp.parentElement.classList.remove('ok', 'bad');
   updateProgress();
   if(clean){
    const w = wordById(activeWordId);
    const cells = wordCells(w);
    const pos = cells.findIndex(([rr, cc]) => rr === r && cc === c);
    if(pos >= 0 && pos + 1 < cells.length){
     const [nr, nc] = cells[pos + 1];
     activeCellKey = `${nr},${nc}`;
     updateHighlights();
     inputAt(nr, nc)?.focus();
    }
   }
  });
  inp.addEventListener('keydown', e => {
   if(answered) return;
   const w = wordById(activeWordId);
   const cells = wordCells(w);
   const pos = cells.findIndex(([rr, cc]) => rr === r && cc === c);
   if(e.key === 'Backspace' && !inp.value && pos > 0){
    e.preventDefault();
    const [pr, pc] = cells[pos - 1];
    const prevInp = inputAt(pr, pc);
    if(prevInp){ prevInp.value = ''; prevInp.parentElement.classList.remove('ok', 'bad'); prevInp.focus(); }
    activeCellKey = `${pr},${pc}`;
    updateHighlights();
    updateProgress();
   } else if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
    const dr = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    const dc = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const nextInp = inputAt(r + dr, c + dc);
    if(nextInp){
     e.preventDefault();
     activeCellKey = `${r+dr},${c+dc}`;
     const nCell = layout.grid[r+dr][c+dc];
     if(nCell && !nCell.words.some(x => x.wordId === activeWordId)) activeWordId = nCell.words[0].wordId;
     updateHighlights();
     nextInp.focus();
    }
   }
  });
 });

 if($('cwHintBtn')){
  $('cwHintBtn').disabled = hintsLeft <= 0;
  $('cwHintBtn').onclick = () => {
   if(answered || hintsLeft <= 0) return;
   const [ar, ac] = activeCellKey.split(',').map(Number);
   const cell = layout.grid[ar]?.[ac];
   const inp = inputAt(ar, ac);
   if(cell && inp){
    inp.value = cell.char;
    inp.parentElement.classList.add('ok');
    hintsLeft--;
    $('cwHintBtn').textContent = `💡 ${su ? 'Buka 1 Aksara' : 'Buka 1 Huruf'} (${hintsLeft})`;
    if(hintsLeft <= 0) $('cwHintBtn').disabled = true;
    updateProgress();
   }
  };
 }

 $('cwStart').onclick = () => {
  if(started) return;
  started = true;
  $('cwGame').classList.remove('hidden');
  $('cwStart').classList.add('hidden');
  clearInterval(timerId); timerId = null;
  if(window.__glCwClock) clearInterval(window.__glCwClock);
  window.__glCwClock = setInterval(() => {
   remaining--;
   if($('cwTime')) $('cwTime').textContent = formatTime(Math.max(0, remaining));
   if(remaining <= 0){
    clearInterval(window.__glCwClock); window.__glCwClock = null;
    if($('cwTime')) $('cwTime').textContent = su ? 'Waktos béak' : 'Waktu habis';
    $('cwCheck')?.click();
   }
  }, 1000);
  focusWord(layout.placed[0].wordId, true);
 };

 $('cwCheck').onclick = () => {
  if(!started || answered) return;
  if(window.__glCwClock){ clearInterval(window.__glCwClock); window.__glCwClock = null; }
  let allOk = true;
  for(let r = 0; r < layout.rows; r++){
   for(let c = 0; c < layout.cols; c++){
    const cell = layout.grid[r][c];
    if(!cell) continue;
    const inp = inputAt(r, c);
    const ok = (inp?.value || '').toLocaleUpperCase('id') === cell.char;
    inp?.parentElement.classList.toggle('ok', ok);
    inp?.parentElement.classList.toggle('bad', !ok);
    if(!ok) allOk = false;
   }
  }
  markDone(allOk);
 };
};

// Inject BUILTIN_CROSSWORDS & BUILTIN_EXTRA_VARIATIONS into challengeBankEditorData & challengeLevelData
const _v810BankEditorData = challengeBankEditorData;
challengeBankEditorData = function(levelIndex, bankIndex){
 const key = levelIndex + '-' + bankIndex;
 const base = _v810BankEditorData(levelIndex, bankIndex);
 if(BUILTIN_CROSSWORDS[key]){
  return { ...base, type: 'crossword', crossword: JSON.parse(JSON.stringify(BUILTIN_CROSSWORDS[key])) };
 }
 if(BUILTIN_EXTRA_VARIATIONS[key]){
  const v = JSON.parse(JSON.stringify(BUILTIN_EXTRA_VARIATIONS[key]));
  return { ...base, ...v };
 }
 return base;
};

const _v810ChallengeLevelData = challengeLevelData;
challengeLevelData = function(levelIndex, stageIndex){
 const key = challengeKeyFor(levelIndex, stageIndex);
 const base = _v810ChallengeLevelData(levelIndex, stageIndex);
 if(BUILTIN_CROSSWORDS[key]){
  return { ...base, type: 'crossword', crossword: JSON.parse(JSON.stringify(BUILTIN_CROSSWORDS[key])) };
 }
 if(BUILTIN_EXTRA_VARIATIONS[key]){
  const v = JSON.parse(JSON.stringify(BUILTIN_EXTRA_VARIATIONS[key]));
  return { ...base, ...v };
 }
 return base;
};

// Replaced by V8.12 Unified Single-Source-of-Truth renderChallenge
// --- DETAILED DEVELOPER TTS BUILDER & 9-TYPE SYNC ---
function renderCwBuilderRows(clues){
 const host = $('cwClueRows');
 if(!host) return;
 const list = (clues && clues.length) ? clues : [{ answer: 'GUGURITAN', direction: 'auto', clue: 'Karya sastra Sunda wangun ugeran maké pupuh' }, { answer: 'PUPUH', direction: 'auto', clue: 'Patokan tembang Sunda' }];
 host.innerHTML = list.map((c, idx) => `
  <div class="cw-builder-row" data-cw-row>
   <strong style="text-align:center">${idx+1}</strong>
   <input type="text" class="cw-in-ans" value="${safeReportText(c.answer || '')}" placeholder="KATA (tanpa spasi)">
   <select class="cw-in-dir">
    <option value="auto" ${(!c.direction||c.direction==='auto')?'selected':''}>Otomatis</option>
    <option value="across" ${c.direction==='across'?'selected':''}>Mendatar</option>
    <option value="down" ${c.direction==='down'?'selected':''}>Menurun</option>
   </select>
   <input type="text" class="cw-in-clue" value="${safeReportText(c.clue || '')}" placeholder="Petunjuk soal TTS">
   <button type="button" class="tiny cw-del-row" title="Hapus nomor">✕</button>
  </div>`).join('');
 host.querySelectorAll('.cw-del-row').forEach(btn => {
  btn.onclick = () => {
   if(host.querySelectorAll('[data-cw-row]').length <= 2) return;
   btn.closest('[data-cw-row]').remove();
   host.querySelectorAll('[data-cw-row] strong').forEach((s, k) => s.textContent = String(k + 1));
   renderDevCwPreview();
  };
 });
}

function collectCwBuilderClues(){
 const rows = [...document.querySelectorAll('#cwClueRows [data-cw-row]')];
 return rows.map(row => ({
  answer: (row.querySelector('.cw-in-ans')?.value || '').toLocaleUpperCase('id').replace(/[^A-Z]/g, ''),
  direction: row.querySelector('.cw-in-dir')?.value || 'auto',
  clue: (row.querySelector('.cw-in-clue')?.value || '').trim()
 })).filter(x => x.answer.length >= 2 && x.clue);
}

function renderDevCwPreview(){
 const box = $('devCwPreviewBoard'), st = $('devCwPreviewStatus');
 if(!box || !st) return;
 const clues = collectCwBuilderClues();
 if(clues.length < 2){
  st.textContent = currentLang()==='su' ? 'Minimal 2 kecap (tanpa spasi) + pituduh pikeun nyusun papan TTS 2D.' : 'Minimal 2 kata (tanpa spasi) + petunjuk untuk menyusun papan TTS 2D.';
  box.innerHTML = '';
  return;
 }
 const layout = buildCrosswordLayout(clues);
 st.textContent = `✅ Papan ${layout.cols}×${layout.rows} kotak · ${layout.placed.length} kata` + (layout.uncrossedCount ? ` (${layout.uncrossedCount} kata belum bersilangan, coba pakai kata berhuruf sama)` : ' · Semua kata saling bersilangan rapi!');
 box.innerHTML = `<div class="cw-prev-grid" style="grid-template-columns:repeat(${layout.cols},auto)">${
  layout.grid.map(row => row.map(cell => cell ? `<div class="cw-prev-cell">${cell.num ? `<b>${cell.num}</b>` : ''}${cell.char}</div>` : `<div class="cw-prev-cell blk"></div>`).join('')).join('')
 }</div>`;
}

if($('addCwRowBtn')) $('addCwRowBtn').onclick = () => {
 const cur = collectCwBuilderClues();
 if(document.querySelectorAll('#cwClueRows [data-cw-row]').length >= 10) return;
 cur.push({ answer: '', direction: 'auto', clue: '' });
 renderCwBuilderRows(cur);
};
if($('previewCwBtn')) $('previewCwBtn').onclick = renderDevCwPreview;

const _v810SyncFields = syncChallengeEditorFieldVisibility;
syncChallengeEditorFieldVisibility = function(type){
 _v810SyncFields(type);
 const t = type || 'choice';
 if($('chFieldDialogue')) $('chFieldDialogue').classList.toggle('hidden', t !== 'dialogue');
 if($('chFieldSort')) $('chFieldSort').classList.toggle('hidden', t !== 'sort');
 if($('chFieldCrossword')) $('chFieldCrossword').classList.toggle('hidden', t !== 'crossword');
 if($('chFieldAudio')) $('chFieldAudio').classList.toggle('hidden', t === 'crossword');
 if(t === 'crossword'){
  if($('devChTypeBadge')) $('devChTypeBadge').textContent = '🧩 Teka-Teki Silang (TTS 2D)';
  renderDevCwPreview();
 } else if(t === 'dialogue'){
  if($('devChTypeBadge')) $('devChTypeBadge').textContent = '💬 Paguneman / Dialog';
 } else if(t === 'sort'){
  if($('devChTypeBadge')) $('devChTypeBadge').textContent = '🗂️ Kelompokkan Kartu';
 }
};

const _v810LoadFields = loadChallengeFields;
loadChallengeFields = function(){
 _v810LoadFields();
 const i = Number($('editChallengeLevel')?.value) || 0;
 const j = Number($('editChallengeIndex')?.value) || 0;
 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 const item = edits[i + '-' + j] || {};
 const base = challengeBankEditorData(i, j);
 const effType = item.type || (item.crossword?.clues?.length ? 'crossword' : base.type) || 'choice';
 if($('editChallengeType')) $('editChallengeType').value = ['choice','dialogue','listen','typing','match','order','sort','record','crossword'].includes(effType) ? effType : 'choice';

 // Populate Dialogue fields
 if($('editDialogueSpeaker')) $('editDialogueSpeaker').value = item.speaker || base.speaker || 'Aki Jaya';
 if($('editDialogueLine')) $('editDialogueLine').value = item.line || base.line || '';

 // Populate Sort fields
 const sortItems = (item.sortItems && item.sortItems.length) ? item.sortItems : (base.sortItems || []);
 if($('editSortGood')) $('editSortGood').value = sortItems.filter(x => x.ok).map(x => x.text).join('\n');
 if($('editSortBad')) $('editSortBad').value = sortItems.filter(x => !x.ok).map(x => x.text).join('\n');

 // Populate Crossword (TTS) fields
 const cw = (item.crossword && item.crossword.clues && item.crossword.clues.length) ? item.crossword : (base.crossword || {});
 if($('editCwStory')) $('editCwStory').value = cw.story || '';
 if($('editCwTime')) $('editCwTime').value = String(cw.time || 180);
 if($('editCwHints')) $('editCwHints').value = String(Number.isFinite(Number(cw.maxHints)) ? cw.maxHints : 2);
 renderCwBuilderRows(cw.clues || []);
 syncChallengeEditorFieldVisibility(effType);
};

// Upgrade saveChallengeEdit to persist all 9 types including dialogue, sortItems, and detailed crossword!
if($('saveChallengeEdit')) $('saveChallengeEdit').onclick = () => {
 const i = Number($('editChallengeLevel').value) || 0;
 const j = Number($('editChallengeIndex').value) || 0;
 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 const base = challengeBankEditorData(i, j);
 const selType = $('editChallengeType')?.value || base.type || 'choice';
 const answers = ($('editChallengeAnswers')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
 const accepted = ($('editChallengeAccepted')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
 const correct = Math.max(0, Number($('editChallengeCorrect')?.value || 1) - 1);
 if(['choice','listen','dialogue'].includes(selType) && answers.length && correct >= answers.length){
  $('challengeEditMessage').textContent = currentLang()==='su' ? 'Nomor jawaban leres kedah luyu sareng jumlah pilihan.' : 'Nomor jawaban benar harus sesuai dengan jumlah pilihan.';
  return;
 }
 const pairs = ($('editChallengePairs')?.value || '').split(/\r?\n/).map(x => x.split('|').map(y => y.trim())).filter(x => x.length >= 2 && x[0] && x[1]).map(x => [x[0], x.slice(1).join(' | ')]);
 const words = ($('editChallengeWords')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
 const correctOrder = ($('editChallengeOrder')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);

 let sortItems = [];
 if(selType === 'sort'){
  const good = ($('editSortGood')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean).map(text => ({ text, ok: true }));
  const bad = ($('editSortBad')?.value || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean).map(text => ({ text, ok: false }));
  sortItems = [...good, ...bad];
  if(good.length < 1 || sortItems.length < 2){
   $('challengeEditMessage').textContent = currentLang()==='su' ? 'Lebetkeun minimal 1 kartu leres sareng 1 kartu pangecoh.' : 'Masukkan minimal 1 kartu benar dan 1 kartu pengecoh.';
   return;
  }
 }

 let crossword = null;
 if(selType === 'crossword'){
  const clues = collectCwBuilderClues();
  if(clues.length < 2){
   $('challengeEditMessage').textContent = currentLang()==='su' ? 'TTS merlukeun minimal 2 kecap konci (tanpa spasi) sareng pituduhna.' : 'TTS membutuhkan minimal 2 kata kunci (tanpa spasi) beserta petunjuknya.';
   return;
  }
  crossword = {
   story: ($('editCwStory')?.value || '').trim(),
   time: Math.max(45, Math.min(900, Number($('editCwTime')?.value) || 180)),
   maxHints: Math.max(0, Math.min(5, Number($('editCwHints')?.value) || 2)),
   clues
  };
 }

 edits[i + '-' + j] = {
  type: selType,
  scene: ($('editChallengeScene')?.value || '').trim(),
  spoken: ($('editChallengeSpoken')?.value || '').trim(),
  speaker: selType === 'dialogue' ? ($('editDialogueSpeaker')?.value || '').trim() : '',
  line: selType === 'dialogue' ? ($('editDialogueLine')?.value || '').trim() : '',
  prompt: ($('editChallengePrompt')?.value || '').trim(),
  answers: ['choice','listen','dialogue'].includes(selType) ? answers : [],
  correct: ['choice','listen','dialogue'].includes(selType) ? correct : undefined,
  accepted: selType === 'typing' ? accepted : [],
  pairs: selType === 'match' ? pairs : [],
  words: selType === 'order' ? words : [],
  correctOrder: selType === 'order' ? correctOrder : [],
  sortItems,
  crossword,
  explain: ($('editChallengeExplanation')?.value || '').trim()
 };
 localStorage.setItem('glChallengeEdits', JSON.stringify(edits));
 const pending = $('editChallengeAudioPreview')?.dataset.pendingAudio;
 if(pending){
  const aud = JSON.parse(localStorage.getItem('glChallengeAudio') || '{}');
  aud[i + '-' + j] = pending;
  try {
   localStorage.setItem('glChallengeAudio', JSON.stringify(aud));
   delete $('editChallengeAudioPreview').dataset.pendingAudio;
  } catch(e){
   $('challengeEditMessage').textContent = currentLang()==='su' ? 'Panyimpenan browser pinuh. Anggo rekaman langkung pondok (< 3 MB).' : 'Penyimpanan penuh. Gunakan rekaman lebih singkat (< 3 MB).';
   return;
  }
 }
 loadChallengeFields();
 $('challengeEditMessage').textContent = currentLang()==='su'
  ? `Parobahan Level ${i+1}, Tantangan ${j+1} (${selType}) parantos disimpen sareng sinkron ka pamaén.`
  : `Perubahan Level ${i+1}, Tantangan ${j+1} (${selType}) tersimpan dan sinkron ke pemain.`;
};

// Quick jump to next Crossword (TTS) challenge
if($('devNextTtsBtn')) $('devNextTtsBtn').onclick = () => {
 const curL = Number($('editChallengeLevel')?.value) || 0;
 const curJ = Number($('editChallengeIndex')?.value) || 0;
 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 const total = levels.length * 5;
 const startPos = curL * 5 + curJ + 1;
 for(let step = 0; step < total; step++){
  const pos = (startPos + step) % total;
  const lv = Math.floor(pos / 5), idx = pos % 5;
  const k = lv + '-' + idx;
  const ed = edits[k];
  const isTts = (ed && (ed.type === 'crossword' || ed.crossword?.clues?.length)) || (!ed && Boolean(BUILTIN_CROSSWORDS[k]));
  if(isTts){
   $('editChallengeLevel').value = String(lv);
   loadChallengeIndexes();
   $('editChallengeIndex').value = String(idx);
   loadChallengeFields();
   return;
  }
 }
};


// ============================================================================
// UPGRADE V8.12: SINGLE SOURCE OF TRUTH SYNC (PLAYER <-> DEVELOPER STUDIO)
// - Unified getResolvedChallenge(levelIndex, stageIndex) for stages 0..9
// - Unified renderChallenge() + startStageTimer() for all 9 activity types
// - Synced Map Region & Music Region preview/save/reset
// - Synced Level Info (Simpay names, real challenge list, Bloom, XP)
// - Instant "Uji Level Ini Sekarang" preview button & clean CMS footer
// ============================================================================
Object.assign(I18N_FULL.id, {
 edTestNowBtn: '▶️ Uji Level Ini Sekarang',
 lvSummaryLabel: 'Ringkasan tantangan aktif pada level ini (sinkron dengan permainan)'
});
Object.assign(I18N_FULL.su, {
 edTestNowBtn: '▶️ Uji Level Ieu Ayeuna',
 lvSummaryLabel: 'Ringkesan tantangan aktip dina level ieu (sinkron sareng kaulinan)'
});

const TYPE_BADGE_MAP = {
 choice: '✅ Pilihan kontekstual',
 dialogue: '💬 Paguneman / Dialog',
 listen: '🎧 Simak audio',
 typing: '✍️ Isian singkat',
 match: '🔗 Menjodohkan',
 order: '🔤 Susun kalimah',
 build: '🔤 Bangun kalimah',
 sort: '🗂️ Kelompokkan kartu',
 record: '🎙️ Rekaman lisan',
 crossword: '🧩 Teka-Teki Silang (TTS 2D)'
};

function syncLevelsFromSimpayBank(){
 const bankArr = window.GL_CHALLENGE_BANK || [];
 const levelEdits = JSON.parse(localStorage.getItem('glLevelEdits') || '{}');
 levels.forEach((lv, i) => {
  const b = bankArr.find(x => Number(x.Level) === i + 1);
  if(b && !levelEdits[i]?.name){
   lv.name = b['Fokus level'] || b['Fokus/Materi'] || lv.name;
  }
  if(!levelEdits[i]?.sourceTag){
   lv.sourceTag = 'Simpay Basa Sunda Kelas VIII (Pangajaran 3: Guguritan, hlm. 73-96)';
  }
 });
}

function getExtraStageTemplate(levelIndex, stageIndex){
 const vocab = window.GL_VOCAB_MASTER || [];
 const v = vocab[(levelIndex * 3 + stageIndex) % Math.max(1, vocab.length)] || { word: 'ageman', meaning: 'kepercayaan', example: 'Pancasila jadi ageman eusining nagri.' };
 const v2 = vocab[(levelIndex * 3 + stageIndex + 5) % Math.max(1, vocab.length)] || { word: 'komara', meaning: 'wibawa' };
 const v3 = vocab[(levelIndex * 3 + stageIndex + 11) % Math.max(1, vocab.length)] || { word: 'siloka', meaning: 'pepatah' };
 const v4 = vocab[(levelIndex * 3 + stageIndex + 17) % Math.max(1, vocab.length)] || { word: 'jaladri', meaning: 'lautan' };
 const cycle = ['choice', 'typing', 'match', 'dialogue', 'sort'];
 const t = cycle[(stageIndex - 5) % cycle.length];
 const baseLv = levels[levelIndex] || { area: regions[Math.floor(levelIndex/10)] || regions[0], name: 'Level ' + (levelIndex+1), xp: 20 };
 if(t === 'typing'){
  return { ...baseLv, type: 'typing', scene: `Latihan tambahan Level ${levelIndex+1}.`, prompt: `Ketik kecap Basa Sunda anu hartina “${v.meaning}”:`, accepted: [v.word.toLowerCase()], explain: `Kecap anu leres nyaéta “${v.word}” (${v.meaning}).` };
 }
 if(t === 'match'){
  return { ...baseLv, type: 'match', scene: `Latihan menjodohkan tambahan Level ${levelIndex+1}.`, prompt: 'Cocogkeun unggal kecap Sunda jeung hartina:', pairs: [[v.word, v.meaning], [v2.word, v2.meaning], [v3.word, v3.meaning]], explain: 'Sadaya pasangan kecap jeung hartina tos cocog!' };
 }
 if(t === 'dialogue'){
  return { ...baseLv, type: 'dialogue', speaker: 'Aki Jaya', line: `Loka, ari kecap “${v.word}” dina guguritan téh naon hartina?`, prompt: 'Pilih waleran paguneman anu leres:', answers: [`Hartina nyaéta ${v.meaning}, Aki.`, `Hartina nyaéta ${v2.meaning}, Aki.`, `Hartina nyaéta ${v3.meaning}, Aki.`], correct: 0, explain: `Leres! “${v.word}” hartina “${v.meaning}”.` };
 }
 if(t === 'sort'){
  return { ...baseLv, type: 'sort', scene: `Latihan mengelompokkan kartu Level ${levelIndex+1}.`, prompt: 'Pilih kartu anu kaasup unsur atawa pupuh dina guguritan Sunda:', sortItems: [{text:'Guru lagu',ok:true},{text:'Guru wilangan',ok:true},{text:'Watek pupuh',ok:true},{text:'Daftar harga',ok:false},{text:'Jadwal kereta',ok:false}], explain: 'Unsur guguritan ngawengku guru lagu, guru wilangan, jeung watek pupuh.' };
 }
 return { ...baseLv, type: 'choice', scene: `Latihan tambahan Level ${levelIndex+1}.`, prompt: `Naon harti kecap “${v.word}” dina guguritan Sunda?`, answers: [v.meaning, v2.meaning, v3.meaning, v4.meaning], correct: 0, explain: `Leres! “${v.word}” hartina “${v.meaning}”.` };
}

function getResolvedChallenge(levelIndex, stageIndex){
 const key = levelIndex + '-' + stageIndex;
 let base;
 if(stageIndex < 5){
  base = JSON.parse(JSON.stringify(levels[levelIndex] || levels[0]));
  base = applyBankChallenge(levelIndex, stageIndex, base);
  if(BUILTIN_CROSSWORDS[key]) base = { ...base, type: 'crossword', crossword: JSON.parse(JSON.stringify(BUILTIN_CROSSWORDS[key])) };
  else if(BUILTIN_EXTRA_VARIATIONS[key]) base = { ...base, ...JSON.parse(JSON.stringify(BUILTIN_EXTRA_VARIATIONS[key])) };
 } else {
  base = getExtraStageTemplate(levelIndex, stageIndex);
 }

 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 const custom = edits[key];
 if(custom){
  const merged = { ...base };
  if(custom.type) merged.type = custom.type;
  else if(custom.crossword?.clues?.length) merged.type = 'crossword';
  if(custom.scene) merged.scene = custom.scene;
  if(custom.spoken) merged.spoken = custom.spoken;
  if(custom.speaker) merged.speaker = custom.speaker;
  if(custom.line) merged.line = custom.line;
  if(custom.prompt) merged.prompt = custom.prompt;
  if(custom.explain) merged.explain = custom.explain;
  if(Array.isArray(custom.answers) && custom.answers.length){ merged.answers = custom.answers; delete merged.configError; delete merged.unsupportedActivity; }
  if(Number.isInteger(custom.correct)) merged.correct = custom.correct;
  if(Array.isArray(custom.accepted) && custom.accepted.length){ merged.accepted = custom.accepted; delete merged.configError; delete merged.unsupportedActivity; }
  if(Array.isArray(custom.pairs) && custom.pairs.length){ merged.pairs = custom.pairs; delete merged.configError; delete merged.unsupportedActivity; }
  if(Array.isArray(custom.words) && custom.words.length){ merged.words = custom.words; delete merged.configError; delete merged.unsupportedActivity; }
  if(Array.isArray(custom.correctOrder) && custom.correctOrder.length){ merged.correctOrder = custom.correctOrder; delete merged.configError; delete merged.unsupportedActivity; }
  if(Array.isArray(custom.sortItems) && custom.sortItems.length){ merged.sortItems = custom.sortItems; delete merged.configError; delete merged.unsupportedActivity; }
  if(custom.crossword && custom.crossword.clues && custom.crossword.clues.length){ merged.crossword = custom.crossword; delete merged.configError; delete merged.unsupportedActivity; }
  base = merged;
 }
 const t = base.type || 'choice';
 base.time = t === 'crossword' ? (Number(base.crossword?.time) || Number(defaultTimes.crossword) || 180) : (Number(defaultTimes[t]) || Number(base.time) || 45);
 return base;
}

challengeLevelData = (levelIndex, stageIndex) => getResolvedChallenge(levelIndex, stageIndex);
challengeBankEditorData = (levelIndex, bankIndex) => getResolvedChallenge(levelIndex, bankIndex);

// UNIFIED PLAYER RENDERER FOR ALL 9 ACTIVITY TYPES (100% SYNCED WITH DEVELOPER STUDIO!)
renderChallenge = function(){
 const key = current + '-' + challengeStage;
 const l = getResolvedChallenge(current, challengeStage);
 activeChallengeData = l;
 const totalSt = challengeCountForLevel(current);
 const su = currentLang() === 'su';
 $('lessonLocation').textContent = `${l.area} · Level ${current+1} · ${su ? 'Tantangan' : 'Tantangan'} ${challengeStage+1}/${totalSt}`;

 if(l.unsupportedActivity || l.type === 'unsupported'){
  $('lessonContent').innerHTML = `<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br><span class="badge">Aktivitas belum didukung</span></div></div><h2>${safeReportText(l.name)}</h2><div class="record-box"><p><strong>Tipe aktivitas belum didukung pada versi ini.</strong></p></div>`;
  answered = true; stagePassed = false; $('actionBtn').disabled = false; return;
 }
 if(l.configError && l.type !== 'crossword' && l.type !== 'record' && l.type !== 'sort'){
  $('lessonContent').innerHTML = `<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${l.area} · Tantangan ${challengeStage+1}</strong><br><span class="badge">Kesalahan konfigurasi</span></div></div><h2>${safeReportText(l.name)}</h2><div class="record-box"><p><strong>Tantangan belum siap dimainkan.</strong></p><p class="small">${safeReportText(l.configErrorReason || '')}</p></div>`;
  answered = true; stagePassed = false; $('actionBtn').disabled = false; return;
 }

 const stageDotsHtml = `<div class="stage-dots" aria-label="Progres tantangan">${Array.from({length:totalSt},(_,idx)=>{
  const cls = idx===challengeStage?'current':correctStages.has(idx)?'done':wrongStages.includes(idx)?'wrong':'';
  const lbl = correctStages.has(idx)?'✓':wrongStages.includes(idx)?'✕':(idx+1);
  return `<span class="stage-dot ${cls}">${lbl}</span>`;
 }).join('')}</div>`;

 if(l.type === 'crossword' && l.crossword?.clues?.length){
  renderCrosswordChallenge(l, l.crossword);
  $('lessonContent').insertAdjacentHTML('afterbegin', stageDotsHtml);
  return;
 }

 const iconMap = {choice:'✅',dialogue:'💬',match:'🔗',order:'🔤',typing:'✍️',listen:'🎧',record:'🎙️',build:'🔤',sort:'🗂️',crossword:'🧩'};
 let html = stageDotsHtml + `<div class="scene"><img src="./assets/mascot/maskot-loka.png" alt="Loka"><div><strong>${safeReportText(l.area)}</strong><br>${safeReportText(l.scene || 'Loka ngajak hidep ngaréngsékeun misi.')}<br><span class="badge">${activityNames[l.type] || l.type} · ${l.time || 45} detik</span></div></div><div class="challenge-art"><div class="art-icon">${iconMap[l.type] || '🧭'}</div><div><strong>${safeReportText(l.area)} · Tantangan ${challengeStage+1}</strong><span>${su ? 'Hayu, réngsékeun tangtangan ieu!' : 'Ayo, selesaikan tantangan ini!'}</span></div></div><h2>${safeReportText(l.name)}</h2>`;

 if(l.type === 'dialogue'){
  html += `<div class="dialogue-card"><div class="dlg-avatar">🗣️</div><div><div class="dlg-speaker">${safeReportText(l.speaker || 'Aki Jaya')}</div><p>“${safeReportText(l.line || l.scene || '')}”</p></div></div>`;
 }
 html += `<p class="prompt">${safeReportText(l.prompt)}</p>`;

 if(l.type === 'choice' || l.type === 'dialogue' || l.type === 'listen'){
  if(l.type === 'listen'){
   html += `<div class="record-box"><p><strong>${su ? 'Dangukeun kalawan taliti' : 'Dengarkan dengan saksama'}</strong></p><button class="primary" id="speakPrompt" type="button">🔊 ${su ? 'Dangukeun ungkara' : 'Dengarkan audio'}</button><p class="small">${su ? 'Hidep tiasa ngadangukeun deui saméméh milih jawaban.' : 'Kamu bisa memutar ulang audio sebelum menjawab.'}</p></div>`;
  }
  html += `<div class="choices">${(l.answers||[]).map((a,j)=>`<button class="choice" type="button" data-choice="${j}"><span class="choice-key">${String.fromCharCode(65+j)}</span><span>${safeReportText(a)}</span></button>`).join('')}</div>`;
 } else if(l.type === 'match'){
  const pairs = l.pairs || [];
  const rightOrder = pairs.map((p, i) => ({ text: p[1], i })).sort((a, b) => a.text.localeCompare(b.text));
  html += `<div class="match-grid">${pairs.map((p,i)=>`<button type="button" class="match-item" data-pair="${i}" data-side="0">${safeReportText(p[0])}</button>`).join('')}${rightOrder.map(r=>`<button type="button" class="match-item" data-pair="${r.i}" data-side="1">${safeReportText(r.text)}</button>`).join('')}</div>`;
 } else if(l.type === 'order' || l.type === 'build'){
  const words = [...(l.words || l.correctOrder || [])].sort(() => Math.random() - 0.5);
  html += `<div class="word-bank">${words.map(w=>`<button type="button" class="word-item" data-word="${safeReportText(w)}">${safeReportText(w)}</button>`).join('')}</div><p><strong>${su ? 'Susunan:' : 'Susunan:'}</strong> <span id="chosenWords">-</span></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="tiny" id="undoWord">↩ ${su ? 'Pupus kecap panungtung' : 'Hapus kata terakhir'}</button><button type="button" class="primary" id="checkOrder">✅ ${su ? 'Pariksa susunan' : 'Periksa susunan'}</button></div>`;
 } else if(l.type === 'typing'){
  html += `<div class="typing-box"><input id="typingInput" type="text" autocomplete="off" placeholder="${su ? 'Ketik jawaban hidep di dieu...' : 'Ketik jawabanmu di sini...'}"><button type="button" class="primary" id="checkTyping" style="margin-top:8px">✅ ${su ? 'Pariksa jawaban' : 'Periksa jawaban'}</button></div>`;
 } else if(l.type === 'sort'){
  const items = [...(l.sortItems || [])].sort(() => Math.random() - 0.5);
  l._renderedSortItems = items;
  html += `<div class="tile-grid">${items.map((it, idx) => `<button type="button" class="word-item" data-sort-idx="${idx}">${safeReportText(it.text)}</button>`).join('')}</div><button type="button" class="primary" id="checkCustomSort" style="margin-top:12px">✅ ${su ? 'Pariksa Pilihan Kartu' : 'Periksa Pilihan Kartu'}</button>`;
 } else if(l.type === 'record'){
  html += `<div class="record-box"><p><span class="rec-dot" id="recordDot"></span><strong id="recordStatus">${su ? 'Siap ngarekam sora hidep.' : 'Siap merekam suaramu.'}</strong></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="primary" id="recordStart">🎙️ ${su ? 'Mimitian Ngarekam' : 'Mulai Rekam'}</button><button type="button" class="secondary" id="recordStop" disabled>⏹️ ${su ? 'Eureunkeun' : 'Hentikan'}</button><button type="button" class="secondary" id="recordPlayback" disabled>▶️ ${su ? 'Dangukeun Rekaman' : 'Putar Rekaman'}</button></div></div>`;
 }

 $('lessonContent').innerHTML = html;

 if(l.type === 'choice' || l.type === 'dialogue' || l.type === 'listen'){
  if(l.type === 'listen' && $('speakPrompt')) $('speakPrompt').onclick = () => speak(l.spoken || l.prompt);
  $('lessonContent').querySelectorAll('[data-choice]').forEach(b => b.onclick = () => answerChoice(Number(b.dataset.choice), b));
 } else if(l.type === 'match'){
  matchFound = []; firstMatch = null;
  $('lessonContent').querySelectorAll('[data-pair]').forEach(b => b.onclick = () => selectMatch(b));
 } else if(l.type === 'order' || l.type === 'build'){
  orderChosen = [];
  $('lessonContent').querySelectorAll('[data-word]').forEach(b => b.onclick = () => chooseWord(b));
  $('undoWord').onclick = () => { if(answered) return; orderChosen.pop(); updateOrder(); $('lessonContent').querySelectorAll('[data-word]').forEach(b => b.classList.toggle('selected', orderChosen.includes(b.dataset.word))); };
  $('checkOrder').onclick = checkOrder;
 } else if(l.type === 'typing'){
  $('checkTyping').onclick = checkTyping;
  $('typingInput').addEventListener('keydown', e => { if(e.key === 'Enter') checkTyping(); });
 } else if(l.type === 'sort'){
  $('lessonContent').querySelectorAll('[data-sort-idx]').forEach(b => b.onclick = () => { if(!answered) b.classList.toggle('selected'); });
  $('checkCustomSort').onclick = () => {
   if(answered) return;
   const items = l._renderedSortItems || [];
   const picked = [...$('lessonContent').querySelectorAll('[data-sort-idx].selected')].map(b => Number(b.dataset.sortIdx));
   const expectedCount = items.filter(x => x.ok).length;
   markDone(picked.length === expectedCount && picked.every(idx => items[idx] && items[idx].ok));
  };
 } else if(l.type === 'record'){
  $('recordStart').onclick = startRecording;
  $('recordStop').onclick = stopRecording;
  $('recordPlayback').onclick = () => { if(recordedBlob) new Audio(URL.createObjectURL(recordedBlob)).play().catch(()=>{}); };
 }
 attachChallengeAudio(key);
};

// Sync startStageTimer with resolved challenge type (and pause outer timer on crossword since TTS has its own clock)
const _v811StartTimer = startStageTimer;
startStageTimer = function(){
 _v811StartTimer();
 if(activeChallengeData && activeChallengeData.type === 'crossword'){
  clearInterval(timerId); timerId = null;
  if($('timer')) $('timer').textContent = formatTime(Number(activeChallengeData.time) || 180);
 }
};

// Sync Tab 1 challenge index dropdown with exact activity badges + count!
loadChallengeIndexes = function(){
 const i = Number($('editChallengeLevel')?.value) || 0;
 const n = challengeCountForLevel(i);
 if($('editChallengeCount')) $('editChallengeCount').value = n;
 if($('editChallengeIndex')){
  const prev = Number($('editChallengeIndex').value) || 0;
  $('editChallengeIndex').innerHTML = Array.from({length: n}, (_, j) => {
   const ch = getResolvedChallenge(i, j);
   const badge = TYPE_BADGE_MAP[ch.type] || ch.type;
   return `<option value="${j}">Tantangan ${j+1} (${badge})</option>`;
  }).join('');
  $('editChallengeIndex').value = String(Math.min(prev, n - 1));
 }
 loadChallengeFields();
};

// Sync Tab 2 (Info Level & Waktu) with real Simpay levels & live challenge summary
const _v811LoadLevelEdit = loadLevelEdit;
loadLevelEdit = function(){
 syncLevelsFromSimpayBank();
 _v811LoadLevelEdit();
 const i = Number($('editLevel')?.value) || 0;
 const n = challengeCountForLevel(i);
 const box = $('devLevelChallengesSummary');
 if(box){
  const items = Array.from({length: n}, (_, j) => {
   const ch = getResolvedChallenge(i, j);
   return `<span><b>T${j+1}:</b> ${TYPE_BADGE_MAP[ch.type] || ch.type}</span>`;
  });
  box.innerHTML = `<strong>${n} Tantangan aktif:</strong><br>` + items.join(' · ');
 }
};

// Sync "Uji Level Ini Sekarang" button in Tab 1 -> jumps straight into playing the edited level!
if($('testEditedChallengeBtn')) $('testEditedChallengeBtn').onclick = () => {
 const i = Number($('editChallengeLevel')?.value) || 0;
 window.__glDeveloperMapPreview = true;
 startLevel(i);
};

// Sync Tab 3 (Peta Wilayah) & Tab 4 (Musik Wilayah) to explicitly target the selected region!
function syncMapRegionPreview(){
 const rIdx = Number($('mapRegionSelect')?.value) || 0;
 regionShown = rIdx;
 const prev = $('customMapPreview');
 if(prev){
  prev.src = mapFileForRegion(rIdx);
  prev.style.display = 'block';
  delete prev.dataset.pendingMap;
 }
}
function syncMusicRegionPreview(){
 const rIdx = Number($('musicRegionSelect')?.value) || 0;
 regionShown = rIdx;
 const custom = JSON.parse(localStorage.getItem('glCustomRegionMusic') || '{}')[rIdx];
 const builtIn = (REGION_AUDIO_TRACKS[rIdx] && REGION_AUDIO_TRACKS[rIdx][0]?.src) || '';
 const prev = $('customRegionMusicPreview');
 if(prev) prev.src = custom || builtIn;
 if($('regionMusicMessage')){
  const su = currentLang() === 'su';
  $('regionMusicMessage').textContent = custom
   ? (su ? `Ngagunakeun musik unggahan husus pikeun ${regions[rIdx]}.` : `Menggunakan musik unggahan khusus untuk ${regions[rIdx]}.`)
   : (su ? `Ngagunakeun musik Pupuh bawaan pikeun ${regions[rIdx]}.` : `Menggunakan musik Pupuh bawaan untuk ${regions[rIdx]}.`);
 }
}
if($('mapRegionSelect')) $('mapRegionSelect').addEventListener('change', syncMapRegionPreview);
if($('musicRegionSelect')) $('musicRegionSelect').addEventListener('change', syncMusicRegionPreview);

// Override save/reset Region Music & Custom Map to use selected region explicitly
if($('saveRegionMusic')) $('saveRegionMusic').onclick = () => {
 const rIdx = Number($('musicRegionSelect')?.value ?? regionShown) || 0;
 if(!pendingRegionMusic){ $('regionMusicMessage').textContent = currentLang()==='su' ? 'Pilih file musik heula.' : 'Pilih file musik terlebih dahulu.'; return; }
 try {
  const all = JSON.parse(localStorage.getItem('glCustomRegionMusic') || '{}');
  all[rIdx] = pendingRegionMusic;
  localStorage.setItem('glCustomRegionMusic', JSON.stringify(all));
  pendingRegionMusic = '';
  regionShown = rIdx;
  ensureMusic(true, rIdx);
  syncMusicRegionPreview();
  $('regionMusicMessage').textContent = currentLang()==='su' ? `Musik ${regions[rIdx]} parantos disimpen sareng langsung diputer.` : `Musik ${regions[rIdx]} berhasil disimpan dan langsung diterapkan.`;
 } catch(e){
  $('regionMusicMessage').textContent = 'Penyimpanan penuh. Gunakan file audio yang lebih kecil.';
 }
};
if($('resetRegionMusic')) $('resetRegionMusic').onclick = () => {
 const rIdx = Number($('musicRegionSelect')?.value ?? regionShown) || 0;
 const all = JSON.parse(localStorage.getItem('glCustomRegionMusic') || '{}');
 delete all[rIdx];
 localStorage.setItem('glCustomRegionMusic', JSON.stringify(all));
 pendingRegionMusic = '';
 regionShown = rIdx;
 ensureMusic(true, rIdx);
 syncMusicRegionPreview();
};

// Clean stale V18 100-level footer if previously cached in glCms
(function cleanStaleCms(){
 try {
  const raw = JSON.parse(localStorage.getItem('glCms') || '{}');
  if(raw.footer && /100 level|V18/i.test(raw.footer)){
   delete raw.footer;
   localStorage.setItem('glCms', JSON.stringify(raw));
  }
 } catch(e){}
})();

// Refresh Tab 1 dropdown labels after saving/resetting a challenge!
const _v811SaveCh = $('saveChallengeEdit')?.onclick;
if($('saveChallengeEdit') && _v811SaveCh){
 $('saveChallengeEdit').onclick = () => {
  _v811SaveCh();
  const prevIdx = Number($('editChallengeIndex')?.value) || 0;
  loadChallengeIndexes();
  if($('editChallengeIndex')) $('editChallengeIndex').value = String(prevIdx);
  loadChallengeFields();
  loadLevelEdit();
 };
}

const _v811OpenDev3 = openDeveloper;
openDeveloper = function(){
 syncLevelsFromSimpayBank();
 _v811OpenDev3();
 syncMapRegionPreview();
 syncMusicRegionPreview();
 loadLevelEdit();
};

syncLevelsFromSimpayBank();


// ============================================================================
// UPGRADE V8.13: LIVE RESPONSIVE PREVIEW (HP/TABLET/LAPTOP), FULL 50-LEVEL
// AUDIT SCANNER, QUICK EDIT/REMOVE, & ONLINE/PWA READINESS
// ============================================================================
Object.assign(I18N_FULL.id, {
 devNavAudit: '🔍 Pratinjau & Audit',
 tabAudit: '🔍 Pratinjau & Audit Semua',
 auditPreviewTitle: '📱💻 Pratinjau Tampilan Semua Layar (HP, Tablet, & Laptop)',
 auditPreviewDesc: 'Pilih ukuran layar dan buka pratinjau langsung untuk mengecek tata letak di HP, Tablet, atau Laptop sebelum dibagikan.',
 auditReloadBtn: '🔄 Muat Ulang Pratinjau',
 auditScanTitle: '🧪 Audit & Peta Seluruh 50 Level & Tantangan',
 auditScanDesc: 'Pindai semua soal untuk menemukan kesalahan konfigurasi, soal menyimak tanpa rekaman guru, atau soal yang ingin diperbaiki maupun dikurangi.',
 auditRunBtn: '🔍 Pindai Semua Soal',
 auditTotalLbl: 'Total soal aktif',
 auditOkLbl: '✅ Siap pakai',
 auditWarnLbl: '⚠️ Perlu catatan',
 auditErrLbl: '❌ Error konfigurasi',
 auditSearchPh: 'Cari soal, level, atau tipe...',
 auditFilterAll: 'Semua soal',
 auditFilterIssues: 'Hanya ⚠️ / ❌ bermasalah',
 auditFilterNoAudio: '🎧 Menyimak tanpa rekaman',
 auditFilterTts: '🧩 Hanya Teka-Teki Silang',
 auditFilterEdited: '✏️ Sudah diedit developer',
 auditRegAll: 'Semua 5 wilayah',
 auditExportBtn: '📥 Unduh Daftar Audit (CSV)'
});

Object.assign(I18N_FULL.su, {
 devNavAudit: '🔍 Pratinjau & Audit',
 tabAudit: '🔍 Pratinjau & Audit Sadaya',
 auditPreviewTitle: '📱💻 Pratinjau Tampilan Sadaya Layar (HP, Tablét, & Laptop)',
 auditPreviewDesc: 'Pilih ukuran layar pikeun mariksa tata letak dina HP, Tablét, atanapi Laptop saméméh disebarkeun.',
 auditReloadBtn: '🔄 Muat Ulang Pratinjau',
 auditScanTitle: '🧪 Audit & Péta Sadaya 50 Level & Tantangan',
 auditScanDesc: 'Pindai sadaya soal pikeun mendakan kasalahan konfigurasi, soal ngadangukeun tanpa rekaman guru, atanapi soal anu badé dirobah/dikurangan.',
 auditRunBtn: '🔍 Pindai Sadaya Soal',
 auditTotalLbl: 'Jumlah soal aktip',
 auditOkLbl: '✅ Siap dianggo',
 auditWarnLbl: '⚠️ Perlu catetan',
 auditErrLbl: '❌ Galat konfigurasi',
 auditSearchPh: 'Pilari soal, level, atanapi tipe...',
 auditFilterAll: 'Sadaya soal',
 auditFilterIssues: 'Mung ⚠️ / ❌ anu bermasalah',
 auditFilterNoAudio: '🎧 Ngadangukeun tanpa rekaman',
 auditFilterTts: '🧩 Mung Teka-Teki Silang',
 auditFilterEdited: '✏️ Parantos diédit developer',
 auditRegAll: 'Sadaya 5 wewengkon',
 auditExportBtn: '📥 Unduh Daptar Audit (CSV)'
});

function auditAllChallenges(){
 const edits = JSON.parse(localStorage.getItem('glChallengeEdits') || '{}');
 const audios = JSON.parse(localStorage.getItem('glChallengeAudio') || '{}');
 const rows = [];
 for(let lv = 0; lv < levels.length; lv++){
  const count = challengeCountForLevel(lv);
  const regIdx = Math.floor(lv / 10);
  for(let st = 0; st < count; st++){
   const key = lv + '-' + st;
   const ch = getResolvedChallenge(lv, st);
   const hasEdit = Boolean(edits[key]);
   const hasAudio = Boolean(audios[key]);
   let status = 'ok', note = 'Siap dimainkan';
   const t = ch.type || 'choice';

   if(ch.unsupportedActivity || t === 'unsupported'){
    status = 'err'; note = 'Tipe aktivitas belum didukung.';
   } else if(ch.configError && t !== 'crossword' && t !== 'record' && t !== 'sort'){
    status = 'err'; note = ch.configErrorReason || 'Kunci jawaban atau pilihan tidak valid.';
   } else if(['choice','dialogue','listen'].includes(t)){
    if(!Array.isArray(ch.answers) || ch.answers.length < 2){ status = 'err'; note = 'Pilihan jawaban kurang dari 2.'; }
    else if(!Number.isInteger(ch.correct) || ch.correct < 0 || ch.correct >= ch.answers.length){ status = 'err'; note = 'Nomor kunci jawaban di luar daftar pilihan.'; }
    else if(t === 'listen' && !hasAudio){ status = 'ok'; note = 'Siap (suara bawaan; opsional tambah rekaman guru)'; }
   } else if(t === 'typing'){
    if(!Array.isArray(ch.accepted) || !ch.accepted.length){ status = 'err'; note = 'Belum ada daftar jawaban teks yang diterima.'; }
   } else if(t === 'match'){
    if(!Array.isArray(ch.pairs) || ch.pairs.length < 2){ status = 'err'; note = 'Pasangan menjodohkan kurang dari 2.'; }
   } else if(t === 'order' || t === 'build'){
    if(!Array.isArray(ch.words) || ch.words.length < 2){ status = 'err'; note = 'Kartu kata susun kalimat kurang dari 2.'; }
   } else if(t === 'sort'){
    const items = ch.sortItems || [];
    if(items.length < 2 || !items.some(x => x.ok)){ status = 'err'; note = 'Kartu kategori belum lengkap (butuh minimal 1 benar & 1 pengecoh).'; }
   } else if(t === 'crossword'){
    const lay = buildCrosswordLayout(ch.crossword?.clues || []);
    if(lay.placed.length < 2){ status = 'err'; note = 'TTS membutuhkan minimal 2 kata valid.'; }
    else if(lay.uncrossedCount > 0){ status = 'warn'; note = `${lay.uncrossedCount} kata TTS belum bersilangan.`; }
    else { note = `Papan 2D ${lay.cols}×${lay.rows} (${lay.placed.length} kata bersilangan rapi)`; }
   }
   if(status === 'ok' && !String(ch.prompt || '').trim() && t !== 'crossword'){
    status = 'warn'; note = 'Teks instruksi soal masih kosong.';
   }
   rows.push({ lv, st, count, regIdx, area: regions[regIdx] || '', key, type: t, prompt: t === 'crossword' ? (ch.crossword?.story || 'Teka-Teki Silang 2D') : (ch.prompt || ''), status, note, hasEdit, hasAudio, ch });
  }
 }
 return rows;
}

function renderAuditDashboard(){
 const wrap = $('auditTableWrap');
 if(!wrap) return;
 const all = auditAllChallenges();
 const okCnt = all.filter(r => r.status === 'ok').length;
 const warnCnt = all.filter(r => r.status === 'warn').length;
 const errCnt = all.filter(r => r.status === 'err').length;
 if($('auditTotalCount')) $('auditTotalCount').textContent = String(all.length);
 if($('auditOkCount')) $('auditOkCount').textContent = String(okCnt);
 if($('auditWarnCount')) $('auditWarnCount').textContent = String(warnCnt);
 if($('auditErrCount')) $('auditErrCount').textContent = String(errCnt);

 const q = ($('auditSearchInput')?.value || '').trim().toLowerCase();
 const stFilter = $('auditStatusFilter')?.value || 'all';
 const regFilter = $('auditRegionFilter')?.value || 'all';

 let rows = all;
 if(regFilter !== 'all') rows = rows.filter(r => String(r.regIdx) === regFilter);
 if(stFilter === 'issues') rows = rows.filter(r => r.status !== 'ok');
 else if(stFilter === 'noaudio') rows = rows.filter(r => r.type === 'listen' && !r.hasAudio);
 else if(stFilter === 'tts') rows = rows.filter(r => r.type === 'crossword');
 else if(stFilter === 'edited') rows = rows.filter(r => r.hasEdit);
 if(q){
  rows = rows.filter(r => (`level ${r.lv+1}`).includes(q) || r.area.toLowerCase().includes(q) || r.type.toLowerCase().includes(q) || r.prompt.toLowerCase().includes(q) || r.note.toLowerCase().includes(q));
 }

 if(!rows.length){
  wrap.innerHTML = '<p class="small">Tidak ada soal yang cocok dengan filter audit ini.</p>';
  return;
 }

 wrap.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:12px">
  <thead><tr>
   <th style="text-align:left;padding:7px;border-bottom:1px solid var(--line)">Lokasi</th>
   <th style="text-align:left;padding:7px;border-bottom:1px solid var(--line)">Tipe</th>
   <th style="text-align:left;padding:7px;border-bottom:1px solid var(--line)">Cuplikan Soal</th>
   <th style="text-align:center;padding:7px;border-bottom:1px solid var(--line)">Status</th>
   <th style="text-align:left;padding:7px;border-bottom:1px solid var(--line)">Catatan Audit</th>
   <th style="text-align:left;padding:7px;border-bottom:1px solid var(--line)">Aksi</th>
  </tr></thead>
  <tbody>` + rows.map(r => {
   const pill = r.status === 'ok' ? '<span class="audit-pill ok">✅ Siap</span>' : r.status === 'warn' ? '<span class="audit-pill warn">⚠️ Catatan</span>' : '<span class="audit-pill err">❌ Error</span>';
   const shortP = safeReportText(r.prompt.slice(0, 72) + (r.prompt.length > 72 ? '...' : ''));
   const canReduce = r.count > 5 && r.st === r.count - 1;
   return `<tr>
    <td style="padding:7px;border-bottom:1px solid var(--line);white-space:nowrap"><strong>Lv ${r.lv+1} · T${r.st+1}</strong><br><span class="small">${safeReportText(r.area)}</span></td>
    <td style="padding:7px;border-bottom:1px solid var(--line);white-space:nowrap">${TYPE_BADGE_MAP[r.type] || r.type}${r.hasEdit ? '<br><span class="small">✏️ Diedit</span>' : ''}</td>
    <td style="padding:7px;border-bottom:1px solid var(--line)">${shortP}</td>
    <td style="padding:7px;border-bottom:1px solid var(--line);text-align:center">${pill}</td>
    <td style="padding:7px;border-bottom:1px solid var(--line)">${safeReportText(r.note)}</td>
    <td style="padding:7px;border-bottom:1px solid var(--line)">
     <div class="dev-table-actions">
      <button type="button" class="secondary" data-audit-prev="${r.lv}:${r.st}">👁️ Lihat</button>
      <button type="button" class="primary" data-audit-edit="${r.lv}:${r.st}">✏️ Edit</button>
      ${canReduce ? `<button type="button" data-audit-reduce="${r.lv}" style="background:#b83f36;color:#fff;border:0">🗑️ Kurangi</button>` : ''}
     </div>
    </td>
   </tr>`;
  }).join('') + `</tbody></table>`;

 wrap.querySelectorAll('[data-audit-edit]').forEach(btn => {
  btn.onclick = () => {
   const [lv, st] = btn.dataset.auditEdit.split(':').map(Number);
   document.querySelector('[data-studio-tab="challenges"]')?.click();
   if($('editChallengeLevel')) $('editChallengeLevel').value = String(lv);
   loadChallengeIndexes();
   if($('editChallengeIndex')) $('editChallengeIndex').value = String(st);
   loadChallengeFields();
   $('devSectionEditor')?.scrollIntoView({ behavior: 'smooth' });
  };
 });

 wrap.querySelectorAll('[data-audit-prev]').forEach(btn => {
  btn.onclick = () => {
   const [lv, st] = btn.dataset.auditPrev.split(':').map(Number);
   const r = all.find(x => x.lv === lv && x.st === st);
   const box = $('auditQuickPreview');
   if(!r || !box) return;
   const ch = r.ch;
   let detailHtml = '';
   if(r.type === 'crossword'){
    const lay = buildCrosswordLayout(ch.crossword?.clues || []);
    detailHtml = `<p><strong>Cerita:</strong> ${safeReportText(ch.crossword?.story || '')}</p><div class="cw-preview-wrap"><div class="cw-prev-grid" style="grid-template-columns:repeat(${lay.cols},auto)">${lay.grid.map(row => row.map(cell => cell ? `<div class="cw-prev-cell">${cell.num?`<b>${cell.num}</b>`:''}${cell.char}</div>` : '<div class="cw-prev-cell blk"></div>').join('')).join('')}</div></div>`;
   } else if(['choice','dialogue','listen'].includes(r.type)){
    detailHtml = `${r.type==='dialogue'?`<div class="dialogue-card"><div class="dlg-avatar">🗣️</div><div><div class="dlg-speaker">${safeReportText(ch.speaker||'Aki Jaya')}</div><p>“${safeReportText(ch.line||'')}”</p></div></div>`:''}<ul>${(ch.answers||[]).map((a, idx) => `<li>${idx===ch.correct?'✅ <strong>':''}${safeReportText(a)}${idx===ch.correct?'</strong>':''}</li>`).join('')}</ul>`;
   } else if(r.type === 'match'){
    detailHtml = `<ul>${(ch.pairs||[]).map(p => `<li>${safeReportText(p[0])} ⇄ ${safeReportText(p[1])}</li>`).join('')}</ul>`;
   } else if(r.type === 'sort'){
    detailHtml = `<ul>${(ch.sortItems||[]).map(it => `<li>${it.ok?'✅':'❌'} ${safeReportText(it.text)}</li>`).join('')}</ul>`;
   } else if(r.type === 'typing'){
    detailHtml = `<p><strong>Jawaban diterima:</strong> ${safeReportText((ch.accepted||[]).join(', '))}</p>`;
   } else if(r.type === 'order' || r.type === 'build'){
    detailHtml = `<p><strong>Urutan benar:</strong> ${safeReportText((ch.correctOrder||ch.words||[]).join(' '))}</p>`;
   }
   box.classList.remove('hidden');
   box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h4 style="margin:0">👁️ Pratinjau Level ${lv+1} · Tantangan ${st+1} (${TYPE_BADGE_MAP[r.type]||r.type})</h4><button type="button" class="tiny" id="closeAuditPrevBtn">Tutup</button></div>
    <p class="small">${safeReportText(ch.scene || '')}</p>
    <p><strong>${safeReportText(ch.prompt || '')}</strong></p>
    ${detailHtml}
    <p class="small"><strong>Pembahasan:</strong> ${safeReportText(ch.explain || '-')}</p>
    <div class="dev-action-row"><button type="button" class="primary" id="playAuditLevelBtn">▶️ Mainkan Level ${lv+1} Sekarang</button><button type="button" class="secondary" id="editAuditFromPrevBtn">✏️ Sunting Soal Ini</button></div>`;
   $('closeAuditPrevBtn').onclick = () => box.classList.add('hidden');
   $('playAuditLevelBtn').onclick = () => { window.__glDeveloperMapPreview = true; startLevel(lv); };
   $('editAuditFromPrevBtn').onclick = () => {
    box.classList.add('hidden');
    document.querySelector('[data-studio-tab="challenges"]')?.click();
    if($('editChallengeLevel')) $('editChallengeLevel').value = String(lv);
    loadChallengeIndexes();
    if($('editChallengeIndex')) $('editChallengeIndex').value = String(st);
    loadChallengeFields();
   };
   box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
 });

 wrap.querySelectorAll('[data-audit-reduce]').forEach(btn => {
  btn.onclick = () => {
   const lv = Number(btn.dataset.auditReduce);
   const counts = JSON.parse(localStorage.getItem('glChallengeCounts') || '{}');
   const cur = challengeCountForLevel(lv);
   if(cur <= 5) return;
   counts[lv] = cur - 1;
   localStorage.setItem('glChallengeCounts', JSON.stringify(counts));
   renderAuditDashboard();
   loadChallengeIndexes();
   loadLevelEdit();
  };
 });
}

function loadLivePreviewFrame(){
 const frame = $('devLivePreviewFrame');
 if(!frame) return;
 const baseHref = window.location.href.split('#')[0];
 const sep = baseHref.includes('?') ? '&' : '?';
 frame.src = baseHref + sep + 'preview=1&lang=' + currentLang();
}

document.querySelectorAll('[data-vp-size]').forEach(btn => {
 btn.onclick = () => {
  const size = btn.dataset.vpSize;
  document.querySelectorAll('[data-vp-size]').forEach(b => b.className = b.dataset.vpSize === size ? 'primary' : 'secondary');
  const frame = $('devLivePreviewFrame');
  if(frame){
   frame.style.width = size === '100%' ? '100%' : size + 'px';
   frame.style.height = size === '390' ? '640px' : '580px';
  }
 };
});
if($('reloadPreviewFrameBtn')) $('reloadPreviewFrameBtn').onclick = loadLivePreviewFrame;
if($('runFullAuditBtn')) $('runFullAuditBtn').onclick = renderAuditDashboard;
if($('auditSearchInput')) $('auditSearchInput').addEventListener('input', renderAuditDashboard);
if($('auditStatusFilter')) $('auditStatusFilter').addEventListener('change', renderAuditDashboard);
if($('auditRegionFilter')) $('auditRegionFilter').addEventListener('change', renderAuditDashboard);
if($('devNavAuditBtn')) $('devNavAuditBtn').onclick = e => {
 e.preventDefault();
 document.querySelector('[data-studio-tab="audit"]')?.click();
 $('devSectionEditor')?.scrollIntoView({ behavior: 'smooth' });
};
if($('auditExportIssuesBtn')) $('auditExportIssuesBtn').onclick = () => {
 const rows = [['Level','Wilayah','Tantangan','Tipe','Status','Catatan Audit','Cuplikan Soal']];
 auditAllChallenges().forEach(r => rows.push([r.lv+1, r.area, r.st+1, r.type, r.status.toUpperCase(), r.note, r.prompt]));
 const csv = '\ufeff' + rows.map(row => row.map(v => '"' + String(v??'').replace(/"/g,'""') + '"').join(',')).join('\r\n');
 const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})), a = document.createElement('a');
 a.href = url; a.download = 'Audit_Kualitas_Soal_Gumbara_Loka.csv'; a.click();
 setTimeout(() => URL.revokeObjectURL(url), 1500);
};

// Auto-run Audit & Load Preview when Tab 6 is opened
document.querySelector('[data-studio-tab="audit"]')?.addEventListener('click', () => {
 renderAuditDashboard();
 const frame = $('devLivePreviewFrame');
 if(frame && !frame.getAttribute('src')) loadLivePreviewFrame();
});

// Register PWA Service Worker safely when hosted online (https/localhost)
if('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)){
 navigator.serviceWorker.register('./sw.js').catch(() => {});
}


// ============================================================================
// UPGRADE V8.14: REAL-TIME MULTI-DEVICE CLOUD SYNC (SUPABASE REST)
// Syncs Accounts, Progress, Online Liga, Forgot Password, & Developer Reports
// across Phones, Tablets, and Laptops while keeping seamless offline fallback.
// ============================================================================
Object.assign(I18N_FULL.id, {
 authProtoNote: 'Mode Lokal: aktifkan koneksi Cloud Online di js/cloud-config.js atau Panel Developer agar akun, Liga, dan progres sinkron lintas HP, Tablet, & Laptop.',
 authOnlineNote: '☁️ Mode Online Aktif: Akun, progres belajar, dan Liga Gumbara Loka tersinkronisasi otomatis lintas perangkat (HP, Tablet, & Laptop).',
 devNavCloud: '☁️ Cloud Online',
 devCloudTitle: '☁️ Koneksi Cloud Online (Multi-Perangkat & Liga Online)',
 devCloudDesc: 'Hubungkan proyek Supabase gratis agar akun pemain, progres, Liga Gumbara Loka, permintaan lupa sandi, dan rekap raport kelas tersinkronisasi otomatis di semua HP, Tablet, dan Laptop. Untuk publikasi ke siswa, isi juga js/cloud-config.js sebelum unggah ke Netlify/GitHub Pages.',
 cloudUrlLabel: 'Supabase Project URL',
 cloudKeyLabel: 'Supabase Anon Public Key',
 cloudStatusLabel: 'Status koneksi saat ini',
 cloudSaveBtn: '💾 Simpan & Hubungkan',
 cloudTestBtn: '🧪 Uji Koneksi',
 cloudSyncBtn: '🔄 Sinkronkan Semua Data',
 cloudSqlBtn: '📋 Salin SQL Setup'
});

Object.assign(I18N_FULL.su, {
 authProtoNote: 'Mode Lokal: aktipkeun konéksi Cloud Online dina js/cloud-config.js atanapi Panel Developer supados akun, Liga, sareng kamajuan sinkron dina HP, Tablét, & Laptop.',
 authOnlineNote: '☁️ Mode Online Aktip: Akun, kamajuan diajar, sareng Liga Gumbara Loka otomatis sinkron dina sadaya perangkat (HP, Tablét, & Laptop).',
 devNavCloud: '☁️ Cloud Online',
 devCloudTitle: '☁️ Konéksi Cloud Online (Multi-Perangkat & Liga Online)',
 devCloudDesc: 'Sambungkeun proyék Supabase gratis supados akun pamaén, kamajuan, Liga Gumbara Loka, paménta hilap kecap sandi, sareng rekap raport kelas sinkron otomatis dina sadaya HP, Tablét, sareng Laptop.',
 cloudUrlLabel: 'Supabase Project URL',
 cloudKeyLabel: 'Supabase Anon Public Key',
 cloudStatusLabel: 'Status konéksi ayeuna',
 cloudSaveBtn: '💾 Simpen & Sambungkeun',
 cloudTestBtn: '🧪 Uji Konéksi',
 cloudSyncBtn: '🔄 Sinkronkeun Sadaya Data',
 cloudSqlBtn: '📋 Salin SQL Setup'
});

function refreshCloudStatusUI(){
 const cfg = window.GL_CLOUD ? window.GL_CLOUD.getCloudConfig() : { enabled: false };
 const su = currentLang() === 'su';
 const note = $('authCloudStatusNote');
 if(note){
  note.textContent = cfg.enabled ? tFull('authOnlineNote') : tFull('authProtoNote');
  note.style.borderColor = cfg.enabled ? '#2f8a4e' : '';
 }
 const badge = $('cloudStatusBadge');
 if(badge){
  badge.textContent = cfg.enabled
   ? (su ? `☁️ Aktip & Kahubung (${cfg.url})` : `☁️ Aktif & Terhubung (${cfg.url})`)
   : (su ? 'Mode Lokal (Cloud acan disambungkeun)' : 'Mode Lokal (Cloud belum dihubungkan)');
 }
 if($('cloudUrlInput') && !$('cloudUrlInput').value) $('cloudUrlInput').value = cfg.url || '';
 if($('cloudKeyInput') && !$('cloudKeyInput').value) $('cloudKeyInput').value = cfg.key || '';
}

const _v813ApplyLang = applyLanguage;
applyLanguage = function(lang){
 _v813ApplyLang(lang);
 refreshCloudStatusUI();
};

// 1. Push account snapshot to cloud automatically whenever saved
const _v813SaveSnap = saveAccountSnapshot;
saveAccountSnapshot = function(){
 _v813SaveSnap();
 const acc = activeAccount();
 if(acc && window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled){
  window.GL_CLOUD.pushAccount(acc);
 }
};

// 2. Pull cloud accounts before login/register so cross-device login works seamlessly
(function hookCloudAuth(){
 const form = $('authForm');
 if(!form) return;
 form.addEventListener('submit', async function cloudPreSync(e){
  if(!window.GL_CLOUD || !window.GL_CLOUD.getCloudConfig().enabled) return;
  if(form.dataset.cloudSyncedOnce === '1'){ delete form.dataset.cloudSyncedOnce; return; }
  e.preventDefault();
  e.stopImmediatePropagation();
  const su = currentLang() === 'su';
  if($('authMessage')) $('authMessage').textContent = su ? '☁️ Nuju nyinkronkeun akun online...' : '☁️ Menyinkronkan akun online...';
  await window.GL_CLOUD.pullAllAccounts();
  form.dataset.cloudSyncedOnce = '1';
  form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
 }, true);
})();

// 3. Pull all online players whenever Liga Gumbara Loka is opened!
const _v813OpenLb = openLeaderboard;
openLeaderboard = function(kind='global'){
 _v813OpenLb(kind);
 if(window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled){
  window.GL_CLOUD.pullAllAccounts().then(updated => {
   if(updated && $('leaderboardView') && !$('leaderboardView').classList.contains('hidden')) renderLeaderboard();
  });
 }
};

// 4. Pull all online players & forgot-password requests whenever Developer Panel opens or refreshes!
const _v813OpenDev4 = openDeveloper;
openDeveloper = function(){
 _v813OpenDev4();
 refreshCloudStatusUI();
 if(window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled){
  Promise.all([window.GL_CLOUD.pullAllAccounts(), window.GL_CLOUD.pullResetRequests()]).then(() => {
   renderPlayersDashboardWithStats();
   renderResetRequests();
  });
 }
};

if($('refreshPlayersBtn')) $('refreshPlayersBtn').addEventListener('click', () => {
 if(window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled){
  Promise.all([window.GL_CLOUD.pullAllAccounts(), window.GL_CLOUD.pullResetRequests()]).then(() => {
   renderPlayersDashboardWithStats();
   renderResetRequests();
  });
 }
});

// 5. Sync Forgot Password requests & Developer password resets to cloud
const _v813SaveReqs = saveResetRequests;
saveResetRequests = function(list){
 _v813SaveReqs(list);
 if(window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled && Array.isArray(list) && list.length){
  window.GL_CLOUD.pushResetRequest(list[0]);
 }
};

const _v813ResetPass = resetPlayerPasswordByDev;
resetPlayerPasswordByDev = function(username, reqId=null){
 _v813ResetPass(username, reqId);
 if(window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled){
  const acc = getAccounts()[username];
  if(acc) window.GL_CLOUD.pushAccount(acc);
  const req = getResetRequests().find(r => r.id === reqId || r.matchedUsername === username);
  if(req) window.GL_CLOUD.pushResetRequest(req);
 }
};

const _v813DelAcc = deletePlayerAccount;
deletePlayerAccount = function(username){
 const existedBefore = Boolean(getAccounts()[username]);
 _v813DelAcc(username);
 if(existedBefore && !getAccounts()[username] && window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled){
  window.GL_CLOUD.deleteAccountCloud(username);
 }
};

// 6. Wire Developer Cloud Configuration controls
if($('saveCloudCfgBtn')) $('saveCloudCfgBtn').onclick = async () => {
 if(!window.GL_CLOUD) return;
 const url = $('cloudUrlInput')?.value || '', key = $('cloudKeyInput')?.value || '';
 window.GL_CLOUD.saveCloudConfig(url, key);
 refreshCloudStatusUI();
 const res = await window.GL_CLOUD.testConnection();
 if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = (res.ok ? '✅ ' : '⚠️ ') + res.message;
 if(res.ok){
  await Promise.all([window.GL_CLOUD.pullAllAccounts(), window.GL_CLOUD.pullResetRequests()]);
  renderPlayersDashboardWithStats();
  renderResetRequests();
 }
};
if($('testCloudCfgBtn')) $('testCloudCfgBtn').onclick = async () => {
 if(!window.GL_CLOUD) return;
 const res = await window.GL_CLOUD.testConnection();
 if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = (res.ok ? '✅ ' : '⚠️ ') + res.message;
};
if($('syncCloudNowBtn')) $('syncCloudNowBtn').onclick = async () => {
 if(!window.GL_CLOUD || !window.GL_CLOUD.getCloudConfig().enabled){
  if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = '⚠️ Isi dan simpan Supabase URL + Anon Key terlebih dahulu.';
  return;
 }
 if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = '☁️ Menyinkronkan semua akun & permintaan reset...';
 const localAccs = Object.values(getAccounts());
 for(const a of localAccs) await window.GL_CLOUD.pushAccount(a);
 await Promise.all([window.GL_CLOUD.pullAllAccounts(), window.GL_CLOUD.pullResetRequests()]);
 renderPlayersDashboardWithStats();
 renderResetRequests();
 if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = `✅ Sinkronisasi selesai! Total ${Object.keys(getAccounts()).length} akun pemain tersinkron di cloud.`;
};
if($('copySqlBtn')) $('copySqlBtn').onclick = () => {
 const sqlSnippet = `create table if not exists public.gl_players (username text primary key, full_name text not null, display_name text not null, email text, pass_demo text not null, league_locality text default 'Lokal', server_group text default 'Wening-01', avatar jsonb, data jsonb default '{}'::jsonb, summary jsonb default '{}'::jsonb, created_at timestamptz default now(), last_seen timestamptz default now()); create table if not exists public.gl_reset_requests (id text primary key, identifier text not null, matched_username text, full_name text, email text, note text, status text default 'pending', temp_password text, created_at timestamptz default now(), resolved_at timestamptz); alter table public.gl_players enable row level security; alter table public.gl_reset_requests enable row level security; drop policy if exists "gl_players_all" on public.gl_players; create policy "gl_players_all" on public.gl_players for all using (true) with check (true); drop policy if exists "gl_reset_requests_all" on public.gl_reset_requests; create policy "gl_reset_requests_all" on public.gl_reset_requests for all using (true) with check (true);`;
 if(navigator.clipboard && navigator.clipboard.writeText){
  navigator.clipboard.writeText(sqlSnippet).then(() => {
   if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = '📋 SQL Setup Supabase tersalin! Tempel di Supabase -> SQL Editor -> Run (atau buka file supabase-setup.sql).';
  }).catch(() => {
   if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = 'Buka file supabase-setup.sql di folder Gumbara Loka lalu salin ke Supabase SQL Editor.';
  });
 } else {
  if($('cloudStatusMsg')) $('cloudStatusMsg').textContent = 'Buka file supabase-setup.sql di folder Gumbara Loka lalu salin ke Supabase SQL Editor.';
 }
};

// Background startup sync when Cloud Online is configured
setTimeout(() => {
 refreshCloudStatusUI();
 if(window.GL_CLOUD && window.GL_CLOUD.getCloudConfig().enabled){
  window.GL_CLOUD.pullAllAccounts().then(() => {
   if($('leaderboardView') && !$('leaderboardView').classList.contains('hidden')) renderLeaderboard();
  });
 }
}, 300);

// --- FINAL INITIALIZATION WITH URL ?lang= SUPPORT & FULL SYNCED TRANSLATION ---
(function initAppSynced(){
 try {
  const params = new URLSearchParams(window.location.search || '');
  const qLang = params.get('lang');
  if(qLang === 'su' || qLang === 'id') localStorage.setItem('glLanguage', qLang);
 } catch(e){}
 const savedLang = localStorage.getItem('glLanguage') || 'id';
 const existingAccount = activeAccount();
 if(existingAccount){
  loadAccountSnapshot(existingAccount);
  levelTotal = 50; buildLevels(50);
  completed = JSON.parse(localStorage.getItem('glCompleted')||'[]').filter(n => Number.isInteger(n) && n>=0 && n<50);
  unlocked = nextSequentialUnlock(completed);
  localStorage.setItem('glLevelTotal','50');
  save();
  updateAccountUI();
  renderHome();
  showHome();
  if(localStorage.getItem('glMusic') !== 'off') bindMusicGestureUnlock();
 } else {
  clearUnownedProgress();
  updateAccountUI();
  setAuthMode('login');
  showAuth();
 }
 applyLanguage(localStorage.getItem('glLanguage') || savedLang);
 renderForgotDevContact();
 updateResetReqBadge();
})();
