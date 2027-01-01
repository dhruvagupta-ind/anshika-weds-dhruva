/** Anshika & Dhruva wedding website. Data lives in the Sheet this script creates; the page is loaded from GitHub. */
var TZ = 'Asia/Kolkata';
var PAGE_URL = 'https://raw.githubusercontent.com/dhruvagupta-ind/anshika-weds-dhruva/main/index.html';
var EVH = ['Key','Show','Date_EN','Date_HI','Time_EN','Time_HI','Tag_EN','Tag_HI','Name_EN','Name_HI','Venue_EN','Venue_HI','Dress_EN','Dress_HI','Wear_EN','Wear_HI','Palette','ISO'];
var SEED = {
  Settings: [['Key','Value'],['wedding_iso','2027-02-16T16:00:00+05:30'],['fort_map','https://maps.google.com/?q=Dadhikar+Fort+Alwar'],['banner_en',''],['banner_hi',''],['aadhaar_folder_id',''],['wish_video_folder_id','']],
  Events: [EVH,
    ['haldi','yes','Mon, 15 Feb 2027','सोमवार, 15 फ़रवरी 2027','11:30 AM IST','सुबह 11:30 बजे (भारतीय समय)','Turmeric, flowers & laughter','हल्दी, फूल और खिलखिलाहट','Sunshine Splash Haldi Ceremony','सनशाइन स्प्लैश हल्दी समारोह','Pool Side, Fort Dadhikar','पूल साइड, दधिकर किला','Sunshine Yellow','सुनहरा पीला','Yellow or mustard kurtas and light lehengas. Wear clothes you are happy to get haldi on.','पीले या सरसों रंग के कुर्ते और हल्के लहंगे। ऐसे वस्त्र पहनें जिन पर हल्दी लगने से आपको आपत्ति न हो।','#F7C948,#F4A300,#FFF3B0','2027-02-15T11:30:00+05:30'],
    ['tilak','yes','Mon, 15 Feb 2027','सोमवार, 15 फ़रवरी 2027','4:00 PM IST','शाम 4:00 बजे (भारतीय समय)','Honouring the groom-to-be','भावी वर का मान-सम्मान','The Royal Blessings (Tilak Ceremony)','राजसी आशीर्वाद (तिलक समारोह)','The Lawn, Fort Dadhikar','लॉन, दधिकर किला','Traditional festive','पारंपरिक उत्सव परिधान','Classic kurta-pyjama, sarees and suits in warm festive shades.','पारंपरिक कुर्ता-पायजामा, साड़ी व सूट, गरम उत्सवी रंगों में।','#C0392B,#E67E22,#F5CBA7','2027-02-15T16:00:00+05:30'],
    ['ring','yes','Mon, 15 Feb 2027','सोमवार, 15 फ़रवरी 2027','7:00 PM IST','शाम 7:00 बजे (भारतीय समय)','A night of sparkle','जगमगाती रात','The Promise Affair Engagement (Ring Ceremony)','द प्रॉमिस अफ़ेयर सगाई (अंगूठी समारोह)','The Lawn, Fort Dadhikar','लॉन, दधिकर किला','Glitter & Glamour','चमक-दमक','Sequins, shimmer, bandhgalas and cocktail sarees. Go all out.','सितारे, चमकदार वस्त्र, बंदगला और कॉकटेल साड़ियाँ। खुलकर सजें।','#1C1C3C,#C9A227,#E8E8E8','2027-02-15T19:00:00+05:30'],
    ['wedding','yes','Tue, 16 Feb 2027','मंगलवार, 16 फ़रवरी 2027','4:00 PM IST','शाम 4:00 बजे (भारतीय समय)','Forever begins','सात फेरे, सात वचन','The Golden Hour Wedding Ceremony','द गोल्डन आवर विवाह समारोह','Fort Dadhikar','दधिकर किला','Ethnic Pastels','पेस्टल पारंपरिक','Soft pastel sherwanis, kurtas, lehengas and sarees. Safas are arranged for the baraat.','हल्के पेस्टल रंग की शेरवानी, कुर्ते, लहंगे और साड़ियाँ। बारात के लिए साफ़े की व्यवस्था है।','#F8C8DC,#C7E9D5,#E6E0F8','2027-02-16T16:00:00+05:30']],
  Story: [['Order','Date_EN','Date_HI','Title_EN','Title_HI','Text_EN','Text_HI'],
    [1,'Gurgaon','गुरुग्राम','Two worlds collide','दो राहें मिलीं','A regular evening with friends in Gurgaon. Anshul brought along his sister, Anshika. Dhruva was not ready for what happened next.','गुरुग्राम में दोस्तों के साथ एक सामान्य-सी शाम। अंशुल अपनी बहन अंशिका को साथ लाए, और ध्रुव के लिए वह शाम सामान्य नहीं रही।'],
    [2,'Then','फिर','A friendship blooms','मित्रता खिली','Shared friends turned into long conversations, and long conversations turned into the best part of every day.','साझे मित्रों से शुरू हुई बातें लंबी बातचीत बनीं, और वही बातचीत हर दिन का सबसे सुंदर पल।'],
    [3,'Then','फिर','Families say yes','परिवारों की स्वीकृति','Two families, one big blessing. The Guptas came together, and a new story began.','दो परिवार, एक बड़ा आशीर्वाद। दोनों गुप्ता परिवार एक हुए, और एक नई कहानी शुरू हुई।'],
    [4,'16 Feb 2027','16 फ़रवरी 2027','Forever, at Dadhikar','सदा के लिए, दधिकर में','Under an eleven-century-old fort in the Aravallis, we begin forever. We would love you there.','अरावली की गोद में ग्यारह सौ वर्ष पुराने किले में हमारे जीवन का नया अध्याय आरंभ होगा। आपकी उपस्थिति हमारा सौभाग्य होगी।']],
  Love: [['Who','Text_EN','Text_HI'],['dhruva','Dhruva loves the caring nature of Anshika.','ध्रुव को अंशिका का ख़याल रखने वाला स्वभाव बहुत प्रिय है।'],['anshika','Anshika loves the name Dhruva.','अंशिका को ध्रुव नाम बहुत प्रिय है।']],
  Gallery: [['PhotoDriveId','Show']],
  Contacts: [['Side_EN','Side_HI','Name_EN','Name_HI','Phone'],["Groom's family",'वर पक्ष','Shri Dinesh Gupta','श्री दिनेश गुप्ता','919417282177'],["Bride's family",'वधू पक्ष','Shri Anil Gupta (JTC family)','श्री अनिल गुप्ता (जेटीसी परिवार)','919839171772']],
  FAQ: [['Q_EN','Q_HI','A_EN','A_HI'],
    ['Where do I stay?','मैं कहाँ ठहरूँगा/ठहरूँगी?','The family arranges stays for outstation guests. Send your RSVP with Aadhaar and we will share your room details.','बाहर से आने वाले अतिथियों के ठहरने की व्यवस्था परिवार कर रहा है। आधार सहित उत्तर भेजें, कमरे का विवरण हम भेजेंगे।'],
    ['When should I arrive?','मुझे कब पहुँचना चाहिए?','Please reach Fort Dadhikar between 10 AM and 2:30 PM on 15 Feb. Haldi starts at 11:30 sharp.','कृपया 15 फ़रवरी को सुबह 10 से दोपहर 2:30 के बीच दधिकर किला पहुँचें। हल्दी ठीक 11:30 बजे आरंभ होगी।'],
    ['Gifts?','उपहार?','Your presence and blessings are our gift. No gifts please.','आपकी उपस्थिति और आशीर्वाद ही हमारा उपहार है। कृपया उपहार न लाएँ।']],
  Stay: [['Phone','Status_EN','Status_HI','Note_EN','Note_HI']],
  Visitors: [['Time','Name','Phone','Side']],
  RSVP: [['Time','Name','Phone','Side','Haldi','Tilak','Ring','Wedding','Members','Member names','Food','Note']],
  Aadhaar: [['Time','Family (name)','Family phone','Member','Files (private Drive links)','Consent']],
  Travel: [['Time','Name','Phone','Arrival date','Arrival time','Mode','Pickup','Notes']],
  Wishes: [['Time','Name','Text','VideoDriveId','Show']]
};

function ss_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  var s = SpreadsheetApp.create('Anshika & Dhruva – Wedding website data'); p.setProperty('SHEET_ID', s.getId()); return s;
}
function setup() {
  var ss = ss_();
  Object.keys(SEED).forEach(function (n) {
    if (ss.getSheetByName(n)) return;
    var sh = ss.insertSheet(n), rows = SEED[n];
    sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
    sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold').setBackground('#F3E5C0'); sh.setFrozenRows(1);
  });
  var first = ss.getSheetByName('Sheet1'); if (first && ss.getSheets().length > 1) ss.deleteSheet(first);
  var s = settings_();
  if (!s.aadhaar_folder_id) setSetting_('aadhaar_folder_id', DriveApp.createFolder('Wedding – Aadhaar (PRIVATE, delete after wedding)').getId());
  if (!s.wish_video_folder_id) { var f = DriveApp.createFolder('Wedding – Guest video wishes'); f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); setSetting_('wish_video_folder_id', f.getId()); }
  PropertiesService.getScriptProperties().setProperty('READY', '1');
  return ss.getUrl();
}
function doGet(e) {
  if (e && e.parameter && e.parameter.api) { var ar = []; try { ar = JSON.parse(e.parameter.args || '[]'); } catch (x) {} return api_(e.parameter.api, ar); }
  if (!PropertiesService.getScriptProperties().getProperty('READY')) setup();
  var c = CacheService.getScriptCache(), html = (e && e.parameter && e.parameter.fresh) ? null : c.get('page');
  if (!html) { html = UrlFetchApp.fetch(PAGE_URL + '?t=' + Date.now()).getContentText(); try { c.put('page', html, 300); } catch (x) {} }
  return HtmlService.createHtmlOutput(html).setTitle('Anshika & Dhruva · 15–16 Feb 2027 · Fort Dadhikar')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function table_(n) {
  var sh = ss_().getSheetByName(n); if (!sh || sh.getLastRow() < 2) return [];
  var v = sh.getDataRange().getValues(), h = v.shift();
  return v.filter(function (r) { return r.join('') !== ''; }).map(function (r) { var o = {}; h.forEach(function (k, i) { o[k] = r[i] instanceof Date ? Utilities.formatDate(r[i], TZ, 'yyyy-MM-dd') : r[i]; }); return o; });
}
function settings_() { var o = {}; table_('Settings').forEach(function (r) { o[r.Key] = String(r.Value); }); return o; }
function setSetting_(k, v) { var sh = ss_().getSheetByName('Settings'), d = sh.getDataRange().getValues(); for (var i = 1; i < d.length; i++) if (d[i][0] === k) { sh.getRange(i + 1, 2).setValue(v); return; } sh.appendRow([k, v]); }
function yes_(v) { v = String(v).toLowerCase().trim(); return v !== 'no' && v !== ''; }
function phone_(p) { return String(p || '').replace(/\D/g, '').slice(-10); }
function clean_(v, n) { v = String(v == null ? '' : v).slice(0, n || 500).trim(); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function now_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); }
function append_(n, row) { var l = LockService.getScriptLock(); l.waitLock(20000); try { ss_().getSheetByName(n).appendRow(row); } finally { l.releaseLock(); } }
function need_(g) { if (!g || !clean_(g.name, 80) || phone_(g.phone).length < 10) throw new Error('Please enter your name and a 10-digit mobile number.'); }

function getData() {
  var s = settings_(); delete s.aadhaar_folder_id; delete s.wish_video_folder_id;
  return { settings: s, events: table_('Events').filter(function (r) { return yes_(r.Show); }), story: table_('Story').sort(function (a, b) { return a.Order - b.Order; }),
    love: table_('Love'), gallery: table_('Gallery').filter(function (r) { return r.PhotoDriveId && yes_(r.Show || 'yes'); }), contacts: table_('Contacts'), faq: table_('FAQ'), wishes: getWishes() };
}
function getWishes() { return table_('Wishes').filter(function (r) { return yes_(r.Show || 'yes'); }).reverse().slice(0, 150).map(function (r) { return { name: r.Name, text: r.Text, video: r.VideoDriveId || '' }; }); }
function register(g) {
  need_(g); append_('Visitors', [now_(), clean_(g.name, 80), "'" + phone_(g.phone), clean_(g.side, 40)]);
  var me = phone_(g.phone), hit = table_('Stay').filter(function (r) { return phone_(r.Phone) === me; })[0];
  return { stay: hit ? { en: hit.Status_EN, hi: hit.Status_HI, noteEn: hit.Note_EN, noteHi: hit.Note_HI } : null,
    aadhaarDone: table_('Aadhaar').some(function (r) { return phone_(r['Family phone']) === me; }) };
}
/** Aadhaar files go to a PRIVATE Drive folder; only links go in the Sheet. */
function submitRsvp(g, r) {
  need_(g); var mem = (r.members || []).slice(0, 15);
  if (!mem.length) throw new Error('Add at least one member.');
  mem.forEach(function (m) { if (!clean_(m.name, 80)) throw new Error('Please enter the name of every member.'); if (!m.files || !m.files.length) throw new Error('Please upload the Aadhaar card of every member.'); });
  var folder = DriveApp.getFolderById(settings_().aadhaar_folder_id), t = now_(), ph = phone_(g.phone);
  mem.forEach(function (m) {
    var links = m.files.slice(0, 3).map(function (f, j) {
      if (!/^(image\/(jpeg|png|webp|heic|heif)|application\/pdf)$/.test(f.type)) throw new Error('Only photos or PDF please.');
      var b = Utilities.base64Decode(f.data); if (b.length > 5 * 1024 * 1024) throw new Error('Each file must be under 5 MB.');
      return folder.createFile(Utilities.newBlob(b, f.type, ph + '_' + clean_(m.name, 40) + '_' + (j + 1) + '_' + clean_(f.name, 50))).getUrl();
    });
    append_('Aadhaar', [t, clean_(g.name, 80), "'" + ph, clean_(m.name, 80), links.join('\n'), 'Yes']);
  });
  var ev = ['haldi', 'tilak', 'ring', 'wedding'].map(function (k) { return clean_(r.events && r.events[k], 5); });
  append_('RSVP', [t, clean_(g.name, 80), "'" + ph, clean_(g.side, 40)].concat(ev).concat([mem.length, mem.map(function (m) { return clean_(m.name, 80); }).join(', '), clean_(r.food, 30), clean_(r.note, 500)]));
  return true;
}
function submitTravel(g, r) { need_(g); append_('Travel', [now_(), clean_(g.name, 80), "'" + phone_(g.phone), clean_(r.date, 20), clean_(r.time, 10), clean_(r.mode, 20), clean_(r.pickup, 5), clean_(r.notes, 200)]); return true; }
function postWish(g, text, video) {
  need_(g); text = clean_(text, 600); var vid = '';
  if (video && video.data) {
    if (!/^video\//.test(video.type)) throw new Error('Please choose a video file.');
    var b = Utilities.base64Decode(video.data); if (b.length > 25 * 1024 * 1024) throw new Error('Video must be under 25 MB.');
    vid = DriveApp.getFolderById(settings_().wish_video_folder_id).createFile(Utilities.newBlob(b, video.type, clean_(g.name, 40) + '_' + Date.now() + '_' + clean_(video.name, 60))).getId();
  }
  if (!text && !vid) throw new Error('Write a wish or add a video.');
  append_('Wishes', [now_(), clean_(g.name, 80), text, vid, 'yes']); return getWishes();
}


/** Reception RSVP (18 Feb, Sohi Banquets); Aadhaar for stay goes to the PRIVATE folder */
function submitReception(g, r) {
  need_(g); r = r || {}; var ss = ss_(), sh = ss.getSheetByName('Reception RSVP'), t = now_(), ph = phone_(g.phone);
  if (!sh) { sh = ss.insertSheet('Reception RSVP'); sh.appendRow(['Time', 'Name', 'Phone', 'Attending', 'Guests', 'Guest names', 'Food', 'Stay needed', 'Stay people', 'Note']); sh.getRange(1, 1, 1, 10).setFontWeight('bold').setBackground('#F3E5C0'); sh.setFrozenRows(1); }
  var mem = r.stay === 'Yes' ? (r.members || []).slice(0, 20) : [];
  if (r.stay === 'Yes') {
    if (!mem.length) throw new Error('Please add each person who needs the stay.');
    mem.forEach(function (m) { if (!clean_(m.name, 80)) throw new Error('Please enter the name of every person who needs the stay.'); if (!m.files || !m.files.length) throw new Error('Please upload the Aadhaar card of every person who needs the stay.'); });
    var folder = DriveApp.getFolderById(settings_().aadhaar_folder_id);
    mem.forEach(function (m) {
      var links = m.files.slice(0, 3).map(function (f, k) {
        if (!/^(image\/(jpeg|png|webp|heic|heif)|application\/pdf)$/.test(f.type)) throw new Error('Only photos or PDF please.');
        var b = Utilities.base64Decode(f.data); if (b.length > 5 * 1024 * 1024) throw new Error('Each file must be under 5 MB.');
        return folder.createFile(Utilities.newBlob(b, f.type, 'RECEPTION_' + ph + '_' + clean_(m.name, 40) + '_' + (k + 1) + '_' + clean_(f.name, 50))).getUrl();
      });
      append_('Aadhaar', [t, clean_(g.name, 80) + ' (Reception)', "'" + ph, clean_(m.name, 80), links.join('\n'), 'Yes']);
    });
  }
  append_('Reception RSVP', [t, clean_(g.name, 80), "'" + ph, clean_(r.attending, 5), Math.max(0, Math.min(20, +r.count || 0)), clean_(r.names, 300), clean_(r.food, 30), r.stay === 'Yes' ? 'Yes' : 'No', mem.length, clean_(r.note, 500)]);
  return true;
}

/* JSON API for the static GitHub Pages site */
var API_ = { getData: getData, getWishes: getWishes, register: register, submitRsvp: submitRsvp, submitTravel: submitTravel, postWish: postWish, submitReception: submitReception };
function api_(fn, args) { var out;
  try { if (!PropertiesService.getScriptProperties().getProperty('READY')) setup(); if (!API_[fn]) throw new Error('Unknown call'); out = { ok: true, data: API_[fn].apply(null, args || []) }; }
  catch (err) { out = { ok: false, error: (err && err.message) || String(err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON); }
function doPost(e) { var b = {}; try { b = JSON.parse(e.postData.contents); } catch (x) {} return api_(b.fn, b.args); }
