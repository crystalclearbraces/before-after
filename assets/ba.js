/* Crystal Clear · قبل وبعد — before/after video, built on the device.
   No network calls, no storage, no upload: photos live in memory only and are
   dropped the moment the video is rendered. */
(function () {
  "use strict";

  var LANGS = ["ar", "en", "fr", "de", "zh", "ms"];

  var T = {
    ar: {
      title: "وريهم الفرق",
      sub: "حطّي صورتين، وخدي فيديو قبل وبعد جاهز على طول.",
      share_text: "صورتين، وفيديو قبل وبعد على طول. #وريهم_الفرق",
      privacy: "صورك مش بتطلع من موبايلك، ومفيش حاجة بتترفع.",
      autodelete: "أول ما الفيديو يخلص، الصور بتتشال من الصفحة.",
      trial: "نسخة تجريبية",
      lang_label: "اللغة",
      slot_before: "قبل",
      slot_after: "بعد",
      slot_empty: "دوسي تختاري صورة",
      slot_helper: "من الكاميرا أو من صور الموبايل",
      slot_hint: "لو الصورة مش في النص، اسحبيها فوق أو تحت.",
      btn_change: "غيّري",
      btn_remove: "امسحي",
      btn_swap: "بدّلي قبل وبعد",
      rendering_t: "بنجهّز الفيديو…",
      rendering_p: "سيب الصفحة مفتوحة لحد ما يخلص.",
      done_t: "الفيديو جاهز",
      done_p: "نزّليه أو شاركيه. لو قفلت الصفحة، الفيديو بيروح.",
      cleared: "الصور اتشالت من الصفحة.",
      btn_download: "نزّلي الفيديو",
      btn_share: "شاركيه",
      btn_again: "اعملي واحد تاني",
      btn_render: "اعملي الفيديو",
      share_fallback: "الفيديو اتنزّل، تقدري تشاركيه من الاستوديو.",
      err_photo: "مش قادرين نقرا الصورة دي. جرّبي صورة تانية.",
      err_render: "المتصفح ده مش بيدعم تسجيل الفيديو. جرّبي تحديث الصفحة أو متصفح تاني.",
      err_share: "المشاركة مش شغالة هنا، والفيديو اتنزّل بدالها.",
      err_empty: "الفيديو طلع فاضي. جرّبي تاني.",
      footer_clinic: "تواصلي مع العيادة",
      video_title: "صورك مع الألاينر",
      video_brand: "كريستال كلير",
      video_end1: "صورك بتفضل على موبايلك",
      video_end2: "مفيش حاجة بتترفع",
      pill_before: "قبل",
      pill_after: "بعد"
    },
    en: {
      title: "Show them the difference",
      sub: "Two photos in, a before/after video out.",
      share_text: "Two photos in, a before/after video out. #وريهم_الفرق",
      privacy: "Your photos never leave your phone. Nothing is uploaded.",
      autodelete: "The moment the video is ready, the photos are cleared from this page.",
      trial: "Trial version",
      lang_label: "Language",
      slot_before: "Before",
      slot_after: "After",
      slot_empty: "Tap to choose a photo",
      slot_helper: "From your camera or your photos",
      slot_hint: "If the photo is off-centre, drag it up or down.",
      btn_change: "Change",
      btn_remove: "Remove",
      btn_swap: "Swap before and after",
      rendering_t: "Making your video…",
      rendering_p: "Keep this page open until it finishes.",
      done_t: "Your video is ready",
      done_p: "Save or share it. If you close the page, the video is gone.",
      cleared: "The photos have been cleared from this page.",
      btn_download: "Save the video",
      btn_share: "Share",
      btn_again: "Make another",
      btn_render: "Make the video",
      share_fallback: "The video was saved. You can share it from your gallery.",
      err_photo: "We could not read that photo. Try another one.",
      err_render: "This browser cannot record video. Try reloading the page or another browser.",
      err_share: "Sharing is not available here, so the video was saved instead.",
      err_empty: "The video came out empty. Try again.",
      footer_clinic: "Talk to the clinic",
      video_title: "Your aligner photos",
      video_brand: "Crystal Clear",
      video_end1: "Your photos stay on your phone",
      video_end2: "Nothing is uploaded",
      pill_before: "Before",
      pill_after: "After"
    },
    fr: {
      title: "Montre-leur la différence",
      sub: "Deux photos, et la vidéo avant/après est prête.",
      share_text: "Deux photos, une vidéo avant/après tout de suite. #وريهم_الفرق",
      privacy: "Tes photos ne quittent pas ton téléphone. Rien n'est envoyé.",
      autodelete: "Dès que la vidéo est prête, les photos sont effacées de cette page.",
      trial: "Version d'essai",
      lang_label: "Langue",
      slot_before: "Avant",
      slot_after: "Après",
      slot_empty: "Touche pour choisir une photo",
      slot_helper: "Depuis l'appareil photo ou tes photos",
      slot_hint: "Si la photo est mal centrée, fais-la glisser vers le haut ou le bas.",
      btn_change: "Changer",
      btn_remove: "Supprimer",
      btn_swap: "Inverser avant et après",
      rendering_t: "On prépare ta vidéo…",
      rendering_p: "Garde cette page ouverte jusqu'à la fin.",
      done_t: "Ta vidéo est prête",
      done_p: "Enregistre-la ou partage-la. Si tu fermes la page, elle est perdue.",
      cleared: "Les photos ont été effacées de cette page.",
      btn_download: "Enregistrer la vidéo",
      btn_share: "Partager",
      btn_again: "En faire une autre",
      btn_render: "Créer la vidéo",
      share_fallback: "La vidéo a été enregistrée. Tu peux la partager depuis ta galerie.",
      err_photo: "Impossible de lire cette photo. Essaie-en une autre.",
      err_render: "Ce navigateur ne peut pas enregistrer de vidéo. Recharge la page ou essaie un autre navigateur.",
      err_share: "Le partage n'est pas disponible ici, la vidéo a été enregistrée à la place.",
      err_empty: "La vidéo est vide. Réessaie.",
      footer_clinic: "Parler à la clinique",
      video_title: "Tes photos d'aligneur",
      video_brand: "Crystal Clear",
      video_end1: "Tes photos restent sur ton téléphone",
      video_end2: "Rien n'est envoyé",
      pill_before: "Avant",
      pill_after: "Après"
    },
    de: {
      title: "Zeig ihnen den Unterschied",
      sub: "Zwei Fotos rein, ein Vorher-nachher-Video raus.",
      share_text: "Zwei Fotos rein, sofort ein Vorher-nachher-Video. #وريهم_الفرق",
      privacy: "Deine Fotos verlassen dein Handy nicht. Nichts wird hochgeladen.",
      autodelete: "Sobald das Video fertig ist, werden die Fotos von dieser Seite gelöscht.",
      trial: "Testversion",
      lang_label: "Sprache",
      slot_before: "Vorher",
      slot_after: "Nachher",
      slot_empty: "Tippen, um ein Foto zu wählen",
      slot_helper: "Aus der Kamera oder deinen Fotos",
      slot_hint: "Wenn das Foto nicht mittig ist, zieh es nach oben oder unten.",
      btn_change: "Ändern",
      btn_remove: "Löschen",
      btn_swap: "Vorher und nachher tauschen",
      rendering_t: "Dein Video entsteht…",
      rendering_p: "Lass diese Seite offen, bis es fertig ist.",
      done_t: "Dein Video ist fertig",
      done_p: "Speichere oder teile es. Wenn du die Seite schließt, ist es weg.",
      cleared: "Die Fotos wurden von dieser Seite gelöscht.",
      btn_download: "Video speichern",
      btn_share: "Teilen",
      btn_again: "Noch eins machen",
      btn_render: "Video erstellen",
      share_fallback: "Das Video wurde gespeichert. Du kannst es aus deiner Galerie teilen.",
      err_photo: "Dieses Foto konnten wir nicht lesen. Versuch ein anderes.",
      err_render: "Dieser Browser kann kein Video aufnehmen. Lade die Seite neu oder nimm einen anderen Browser.",
      err_share: "Teilen geht hier nicht, das Video wurde stattdessen gespeichert.",
      err_empty: "Das Video ist leer. Versuch es noch einmal.",
      footer_clinic: "Mit der Praxis sprechen",
      video_title: "Deine Aligner-Fotos",
      video_brand: "Crystal Clear",
      video_end1: "Deine Fotos bleiben auf deinem Handy",
      video_end2: "Nichts wird hochgeladen",
      pill_before: "Vorher",
      pill_after: "Nachher"
    },
    zh: {
      title: "让他们看到区别",
      sub: "两张照片，马上生成前后对比视频。",
      share_text: "两张照片，马上生成前后对比视频。#وريهم_الفرق",
      privacy: "照片不会离开你的手机，也不会上传任何内容。",
      autodelete: "视频做好后，照片会立刻从本页清除。",
      trial: "试用版",
      lang_label: "语言",
      slot_before: "之前",
      slot_after: "之后",
      slot_empty: "点按选择照片",
      slot_helper: "从相机或相册选一张",
      slot_hint: "如果照片没居中，可以上下拖动。",
      btn_change: "更换",
      btn_remove: "删除",
      btn_swap: "交换之前和之后",
      rendering_t: "正在生成视频…",
      rendering_p: "请保持此页面打开，直到完成。",
      done_t: "视频已准备好",
      done_p: "保存或分享。关闭页面后视频就没有了。",
      cleared: "照片已从本页清除。",
      btn_download: "保存视频",
      btn_share: "分享",
      btn_again: "再做一次",
      btn_render: "生成视频",
      share_fallback: "视频已保存，可以从相册里分享。",
      err_photo: "读不到这张照片，换一张试试。",
      err_render: "这个浏览器不支持录制视频。请刷新页面或换一个浏览器。",
      err_share: "这里无法分享，视频已改为保存。",
      err_empty: "视频是空的，请再试一次。",
      footer_clinic: "联系诊所",
      video_title: "你的牙套照片",
      video_brand: "Crystal Clear",
      video_end1: "照片留在你的手机里",
      video_end2: "不会上传任何东西",
      pill_before: "之前",
      pill_after: "之后"
    },
    ms: {
      title: "Tunjukkan bezanya",
      sub: "Dua gambar masuk, video sebelum/selepas terus keluar.",
      share_text: "Dua gambar masuk, video sebelum/selepas terus siap. #وريهم_الفرق",
      privacy: "Gambar anda tidak keluar dari telefon. Tiada apa dimuat naik.",
      autodelete: "Sebaik video siap, gambar dipadam dari halaman ini.",
      trial: "Versi percubaan",
      lang_label: "Bahasa",
      slot_before: "Sebelum",
      slot_after: "Selepas",
      slot_empty: "Ketik untuk pilih gambar",
      slot_helper: "Dari kamera atau galeri foto",
      slot_hint: "Kalau gambar tak di tengah, tarik ke atas atau ke bawah.",
      btn_change: "Tukar",
      btn_remove: "Padam",
      btn_swap: "Tukar sebelum dan selepas",
      rendering_t: "Video anda sedang disediakan…",
      rendering_p: "Biarkan halaman ini terbuka sehingga siap.",
      done_t: "Video anda sudah siap",
      done_p: "Simpan atau kongsi. Kalau halaman ditutup, video hilang.",
      cleared: "Gambar telah dipadam dari halaman ini.",
      btn_download: "Simpan video",
      btn_share: "Kongsi",
      btn_again: "Buat satu lagi",
      btn_render: "Buat video",
      share_fallback: "Video telah disimpan. Anda boleh kongsikannya dari galeri.",
      err_photo: "Kami tidak dapat membaca gambar ini. Cuba gambar lain.",
      err_render: "Pelayar ini tidak boleh merakam video. Muat semula halaman atau guna pelayar lain.",
      err_share: "Perkongsian tidak tersedia di sini, video telah disimpan.",
      err_empty: "Video itu kosong. Cuba lagi.",
      footer_clinic: "Hubungi klinik",
      video_title: "Gambar aligner anda",
      video_brand: "Crystal Clear",
      video_end1: "Gambar anda kekal di telefon",
      video_end2: "Tiada apa dimuat naik",
      pill_before: "Sebelum",
      pill_after: "Selepas"
    }
  };

  var LANG_KEY = "cc_ba_lang";
  var W = 720, H = 1280, FPS = 24;
  /* timeline: title · one photo · soft wipe to the other · side by side · end card */
  var T_TITLE = 1.0, T_WIPE0 = 2.4, T_WIPE1 = 3.3, T_STACK = 4.5, T_END = 7.1;
  var TOTAL = 8.9;
  var FRAMES = Math.round(TOTAL * FPS);
  var CARDW = 660, STRIPH = 372, GAP = 8, CARDH = STRIPH * 2 + GAP;
  var CARDX = (W - CARDW) / 2, CARDY = 640 - CARDH / 2;
  var SW = 640, SH = 820, SX = (W - SW) / 2, SY = 236;

  /* the clinic mark, drawn into the video */
  var LOGO = new Image(), LOGO_OK = false;
  LOGO.onload = function () { LOGO_OK = true; };
  LOGO.src = "assets/logo.png";

  var state = {
    lang: "ar",
    photos: { before: null, after: null },
    rendering: false,
    cancel: false,
    failed: false,
    blob: null,
    url: null,
    ext: "mp4",
    timer: 0,
    drag: null
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var t = function (k) { return (T[state.lang] && T[state.lang][k]) || T.ar[k] || k; };

  /* ---------------- language ---------------- */
  function paintStatic() {
    var L = T[state.lang] || T.ar;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = L.title + " · " + L.video_brand;
    $$("[data-i]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i")); });
    $("#lang").value = state.lang;
    // labels that carry the state of the slots
    $$("[data-slot]").forEach(function (s) {
      var slot = s.getAttribute("data-slot");
      var drop = $('[data-act="pick"][data-slot="' + slot + '"]');
      var ph = state.photos[slot];
      if (drop) drop.setAttribute("aria-label", (slot === "before" ? L.slot_before : L.slot_after) + " — " + (ph ? L.btn_change : L.slot_empty));
    });
    paintSlotButtons();
  }

  function paintSlotButtons() {
    $$("[data-act='change']").forEach(function (b) { b.hidden = !state.photos[b.getAttribute("data-slot")] || state.rendering; });
    $$("[data-act='remove']").forEach(function (b) { b.hidden = !state.photos[b.getAttribute("data-slot")] || state.rendering; });
    var both = !!(state.photos.before && state.photos.after);
    $("#swap").hidden = !both || state.rendering;
    $("#hint").hidden = !(state.photos.before || state.photos.after) || state.rendering;
  }

  function setLang(l) {
    if (LANGS.indexOf(l) < 0) l = "ar";
    state.lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* private mode */ }
    paintStatic();
  }

  /* ---------------- photos ---------------- */
  function loadPhoto(file) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
          if (!w || !h) throw new Error("empty");
          var max = 1600;
          var s = Math.min(1, max / Math.max(w, h));
          var c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(w * s));
          c.height = Math.max(1, Math.round(h * s));
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          URL.revokeObjectURL(url);
          res({ src: c, w: c.width, h: c.height, offset: 0.5 });
        } catch (e) { URL.revokeObjectURL(url); rej(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error("decode")); };
      img.src = url;
    });
  }

  function cover(imgW, imgH, boxW, boxH, offset) {
    var s = Math.max(boxW / imgW, boxH / imgH);
    var dw = imgW * s, dh = imgH * s;
    return { dw: dw, dh: dh, dx: (boxW - dw) / 2, dy: -(dh - boxH) * offset };
  }

  function drawPreview(slot) {
    var pv = $('[data-pv="' + slot + '"]');
    var ph = state.photos[slot];
    var box = pv.getBoundingClientRect();
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var bw = Math.max(1, Math.round(box.width)), bh = Math.max(1, Math.round(box.height));
    pv.width = Math.round(bw * dpr);
    pv.height = Math.round(bh * dpr);
    var ctx = pv.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, pv.width, pv.height);
    var drop = $('.drop[data-slot="' + slot + '"]');
    if (!ph) { drop.classList.remove("has"); pv.dataset.slack = "0"; return; }
    drop.classList.add("has");
    ctx.scale(dpr, dpr);
    var g = cover(ph.w, ph.h, bw, bh, ph.offset);
    ctx.drawImage(ph.src, g.dx, g.dy, g.dw, g.dh);
    pv.dataset.slack = String(Math.max(0, g.dh - bh));
  }

  function drawAll() { drawPreview("before"); drawPreview("after"); }

  function setPhoto(slot, file) {
    clearErr();
    return loadPhoto(file).then(function (ph) {
      state.photos[slot] = ph;
      state.failed = false;
      drawPreview(slot);
      paintSlotButtons();
      dropVideo();
      scheduleAuto();
    }).catch(function () {
      showErr(t("err_photo"));
    });
  }

  function removePhoto(slot) {
    state.photos[slot] = null;
    drawPreview(slot);
    paintSlotButtons();
    dropVideo();
    cancelTimer();
    if (state.rendering) state.cancel = true;
  }

  function swapPhotos() {
    var b = state.photos.before;
    state.photos.before = state.photos.after;
    state.photos.after = b;
    drawAll();
    paintSlotButtons();
    dropVideo();
    scheduleAuto();
  }

  /* ---------------- render ---------------- */
  function cancelTimer() { if (state.timer) { clearTimeout(state.timer); state.timer = 0; } }

  function scheduleAuto() {
    cancelTimer();
    if (state.failed || state.rendering) return;
    if (!state.photos.before || !state.photos.after) return;
    state.timer = setTimeout(function () { state.timer = 0; render(); }, 1200);
  }

  function pickMime() {
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return null;
    var list = ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm"];
    for (var i = 0; i < list.length; i++) {
      try { if (MediaRecorder.isTypeSupported(list[i])) return list[i]; } catch (e) { /* keep looking */ }
    }
    return null;
  }

  function bg(ctx) {
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#f6f3fd"); g.addColorStop(1, "#e8f4fd");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var blobs = [[150, 210, 300, "rgba(146,201,242,0.26)"], [610, 470, 330, "rgba(255,199,222,0.20)"],
                 [120, 1060, 340, "rgba(190,178,240,0.20)"], [600, 1170, 280, "rgba(146,201,242,0.18)"]];
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      var rg = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]);
      rg.addColorStop(0, b[3]); rg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    }
  }

  function roundRect(ctx, x0, y0, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x0 + r, y0);
    ctx.arcTo(x0 + w, y0, x0 + w, y0 + h, r);
    ctx.arcTo(x0 + w, y0 + h, x0, y0 + h, r);
    ctx.arcTo(x0, y0 + h, x0, y0, r);
    ctx.arcTo(x0, y0, x0 + w, y0, r);
    ctx.closePath();
  }

  function font(ctx, weight, size) { ctx.font = weight + " " + size + 'px Cairo, "Segoe UI", Tahoma, sans-serif'; }

  function fit(ctx, text, maxW, weight, size, min) {
    min = min || 20;
    font(ctx, weight, size);
    var w = ctx.measureText(text).width;
    if (w > maxW) { size = Math.max(min, Math.floor(size * maxW / w)); font(ctx, weight, size); }
    return size;
  }

  function strip(ctx, ph, x0, y0, w, h, r) {
    if (!ph || !ph.src) return;
    ctx.save();
    roundRect(ctx, x0, y0, w, h, r); ctx.clip();
    var g = cover(ph.w, ph.h, w, h, ph.offset);
    ctx.drawImage(ph.src, x0 + g.dx, y0 + g.dy, g.dw, g.dh);
    ctx.restore();
  }

  function pill(ctx, text, x0, y0, h) {
    font(ctx, 800, 26);
    var w = Math.round(ctx.measureText(text).width) + 40;
    ctx.save();
    ctx.globalAlpha = 0.94; ctx.fillStyle = "#ffffff";
    roundRect(ctx, x0 - w, y0, w, h, h / 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#12344d"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, x0 - w / 2, y0 + h / 2 + 1);
    ctx.restore();
  }

  function shadowCard(ctx, x0, y0, w, h, r) {
    ctx.save();
    ctx.shadowColor = "rgba(18,52,77,0.22)"; ctx.shadowBlur = 48; ctx.shadowOffsetY = 20;
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, x0, y0, w, h, r); ctx.fill();
    ctx.restore();
  }

  function photoIn(ctx, ph, x0, y0, w, h, zoom) {
    if (!ph || !ph.src) return;
    var g = cover(ph.w, ph.h, w, h, ph.offset);
    ctx.save();
    if (zoom && zoom !== 1) {
      var cx = x0 + w / 2, cy = y0 + h / 2;
      ctx.translate(cx, cy); ctx.scale(zoom, zoom); ctx.translate(-cx, -cy);
    }
    ctx.drawImage(ph.src, x0 + g.dx, y0 + g.dy, g.dw, g.dh);
    ctx.restore();
  }

  /* one photo in a card, then the other dissolving in from the top behind a soft edge */
  function wipeScene(ctx, A, B, p, zoom) {
    shadowCard(ctx, SX, SY, SW, SH, 34);
    ctx.save();
    roundRect(ctx, SX, SY, SW, SH, 34); ctx.clip();
    photoIn(ctx, A, SX, SY, SW, SH, zoom);
    if (p > 0) {
      var N = 44, bh = SH / N, front = SY + SH * p, soft = SH * 0.16;
      for (var i = 0; i < N; i++) {
        var top = SY + i * bh;
        var a = Math.min(1, Math.max(0, (front - top) / soft));
        if (a <= 0) continue;
        ctx.save();
        ctx.beginPath(); ctx.rect(SX, top, SW, bh + 0.8); ctx.clip();
        ctx.globalAlpha = a;
        photoIn(ctx, B, SX, SY, SW, SH, zoom);
        ctx.restore();
      }
      ctx.save();
      var lg = ctx.createLinearGradient(0, front - 96, 0, front + 16);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(0.78, "rgba(255,255,255,0.28)");
      lg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = lg; ctx.fillRect(SX, front - 96, SW, 112);
      ctx.restore();
    }
    ctx.restore();
  }

  /* the clinic mark sits on a white badge so it reads on any background */
  function brandMark(ctx, cx, y, w, alpha) {
    var h = LOGO_OK ? w * LOGO.naturalHeight / LOGO.naturalWidth : Math.round(w * 0.34);
    var pad = Math.round(w * 0.075) + 6;
    var bx = cx - w / 2 - pad, by = y - pad, bw = w + pad * 2, bh = h + pad * 2;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = "rgba(18,52,77,0.16)"; ctx.shadowBlur = 34; ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#ffffff";
    roundRect(ctx, bx, by, bw, bh, Math.min(30, bh / 2)); ctx.fill();
    ctx.shadowColor = "rgba(0,0,0,0)"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    if (LOGO_OK) {
      ctx.drawImage(LOGO, cx - w / 2, y, w, h);
    } else {
      font(ctx, 800, Math.round(w / 5.4));
      ctx.fillStyle = "#12344d"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("Crystal Clear", cx, y + h / 2);
    }
    ctx.restore();
  }

  function chevron(ctx, cx, cy, r) {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(18,52,77,0.10)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = "#4d9fdc"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cx - 9, cy - 4); ctx.lineTo(cx, cy + 5); ctx.lineTo(cx + 9, cy - 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawFrame(ctx, time, L, A, B) {
    var rtl = state.lang === "ar";
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.direction = rtl ? "rtl" : "ltr";
    ctx.textBaseline = "alphabetic";
    bg(ctx);

    if (time < T_TITLE) {
      /* title card */
      var kin = Math.min(1, time / 0.4), kout = Math.min(1, (T_TITLE - time) / 0.3);
      var a1 = Math.min(kin, kout);
      brandMark(ctx, W / 2, 360, 300, a1);
      ctx.globalAlpha = a1;
      ctx.textAlign = "center";
      fit(ctx, L.video_title, 600, 800, 52, 30);
      ctx.fillStyle = "#12344d";
      ctx.fillText(L.video_title, W / 2, 730);
    } else if (time < T_STACK) {
      /* one photo, then the soft wipe into the other */
      var p = time < T_WIPE0 ? 0 : Math.min(1, (time - T_WIPE0) / (T_WIPE1 - T_WIPE0));
      var ease = p * p * (3 - 2 * p);                       /* smoothstep */
      var zoom = 1 + 0.035 * Math.min(1, (time - T_TITLE) / (T_STACK - T_TITLE));
      wipeScene(ctx, A, B, ease, zoom);
      /* the label changes hands as the wipe passes */
      var aBefore = 1 - Math.min(1, ease * 2.6);
      if (aBefore > 0.02) {
        ctx.save(); ctx.globalAlpha = aBefore;
        pill(ctx, L.pill_before, SX + SW - 26, SY + 26, 52);
        ctx.restore();
      }
      if (ease > 0.02) {
        ctx.save(); ctx.globalAlpha = Math.min(1, ease * 2.6);
        pill(ctx, L.pill_after, SX + SW - 26, SY + 26, 52);
        ctx.restore();
      }
    } else if (time < T_END) {
      /* side by side, the two strips arriving one after the other */
      var tt = time - T_STACK, span = T_END - T_STACK;
      var kA = Math.min(1, tt / 0.45);
      var kB = Math.max(0, Math.min(1, (tt - 0.18) / 0.45));
      var zoom2 = 1 + 0.03 * (tt / span);
      shadowCard(ctx, CARDX, CARDY, CARDW, CARDH, 34);
      ctx.save();
      roundRect(ctx, CARDX, CARDY, CARDW, CARDH, 34); ctx.clip();
      ctx.save();
      ctx.globalAlpha = kA;
      ctx.translate(0, (1 - kA) * -18);
      var mx = CARDX + CARDW / 2, my = CARDY + CARDH / 2;
      ctx.translate(mx, my); ctx.scale(zoom2, zoom2); ctx.translate(-mx, -my);
      photoIn(ctx, A, CARDX, CARDY, CARDW, STRIPH, 1);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = kB;
      ctx.translate(0, (1 - kB) * 18);
      ctx.translate(mx, my); ctx.scale(zoom2, zoom2); ctx.translate(-mx, -my);
      photoIn(ctx, B, CARDX, CARDY + STRIPH + GAP, CARDW, STRIPH, 1);
      ctx.restore();
      ctx.restore();
      ctx.fillStyle = "rgba(18,52,77,0.10)";
      ctx.fillRect(CARDX, CARDY + STRIPH, CARDW, GAP);
      pill(ctx, L.pill_before, CARDX + CARDW - 24, CARDY + 24, 50);
      pill(ctx, L.pill_after, CARDX + CARDW - 24, CARDY + STRIPH + GAP + 24, 50);
      chevron(ctx, CARDX + CARDW / 2, CARDY + STRIPH + GAP / 2, 26);
      brandMark(ctx, W / 2, CARDY + CARDH + 44, 168, Math.min(1, tt / 0.6));
    } else {
      /* end card: the mark, the name, and a clean fade out */
      var e = time - T_END, espan = TOTAL - T_END;
      var fadeOut = Math.min(1, Math.max(0, (time - (TOTAL - 0.55)) / 0.55));
      var k1 = Math.min(1, e / 0.45), k2 = Math.max(0, Math.min(1, (e - 0.2) / 0.45));
      ctx.save();
      ctx.globalAlpha = 1 - fadeOut;
      brandMark(ctx, W / 2, 356, 316, k1);
      ctx.globalAlpha = (1 - fadeOut) * k2;
      ctx.textAlign = "center";
      fit(ctx, L.title, 600, 900, 58, 32);
      ctx.fillStyle = "#12344d";
      ctx.fillText(L.title, W / 2, 700);
      fit(ctx, L.video_end1, 600, 700, 30, 22);
      ctx.fillStyle = "#4d9fdc";
      ctx.fillText(L.video_end1, W / 2, 762);
      fit(ctx, L.video_end2, 600, 700, 30, 22);
      ctx.fillStyle = "#6b7280";
      ctx.fillText(L.video_end2, W / 2, 806);
      ctx.restore();
      if (fadeOut > 0) {
        ctx.save();
        ctx.globalAlpha = fadeOut;
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
    }
  }

  function setPct(p) {
    p = Math.max(0, Math.min(100, Math.round(p)));
    $("#pct").textContent = p + "%";
    $("#bar").style.width = p + "%";
  }

  function render() {
    if (state.rendering) return;
    if (!state.photos.before || !state.photos.after) return;
    var mime = pickMime();
    if (!mime) {
      state.failed = true;
      showErr(t("err_render"));
      $("#renderbtn").hidden = false;
      return;
    }
    clearErr();
    state.rendering = true;
    state.cancel = false;
    $("#renderbtn").hidden = true;
    $("#prog").hidden = false;
    $("#result").hidden = true;
    setPct(0);
    paintSlotButtons();
    document.body.classList.add("busy");

    var A = state.photos.before, B = state.photos.after;
    var cv = $("#stage");
    var ctx = cv.getContext("2d");
    var stream, rec;
    try {
      stream = cv.captureStream(FPS);
      rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 5000000 });
    } catch (e) {
      state.rendering = false;
      state.failed = true;
      $("#prog").hidden = true;
      showErr(t("err_render"));
      $("#renderbtn").hidden = false;
      paintSlotButtons();
      return;
    }

    var chunks = [];
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    var L = T[state.lang] || T.ar;
    var f = 0, t0 = performance.now(), timer = 0;

    rec.onstop = function () {
      if (timer) { clearTimeout(timer); timer = 0; }
      try { stream.getTracks().forEach(function (tr) { tr.stop(); }); } catch (e) { /* ignore */ }
      state.rendering = false;
      $("#prog").hidden = true;
      document.body.classList.remove("busy");
      paintSlotButtons();

      if (state.cancel) { state.cancel = false; return; }

      var blob = new Blob(chunks, { type: mime });
      if (!blob.size) { state.failed = true; showErr(t("err_empty")); $("#renderbtn").hidden = false; return; }

      state.blob = blob;
      state.ext = mime.indexOf("mp4") >= 0 ? "mp4" : "webm";
      if (state.url) { URL.revokeObjectURL(state.url); state.url = null; }
      state.url = URL.createObjectURL(blob);

      var v = $("#video");
      v.src = state.url;
      try { v.play().catch(function () { /* needs a tap */ }); } catch (e) { /* ignore */ }

      var dl = $("#dl");
      dl.href = state.url;
      dl.download = "crystal-clear-before-after." + state.ext;
      dl.hidden = false;
      $("#share").hidden = false;
      $("#result").hidden = false;
      $("#cleared").hidden = false;

      clearPhotos();          /* the photos are gone the moment the video exists */
      $("#slots").hidden = true;
      setIntroCompact(true);
      paintStatic();
      try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { /* ignore */ }
    };

    function step() {
      if (state.cancel) { try { rec.stop(); } catch (e) { /* ignore */ } return; }
      drawFrame(ctx, f / FPS, L, A, B);
      if (f % 3 === 0) setPct((f / FRAMES) * 100);
      f++;
      if (f >= FRAMES) { setPct(100); try { rec.stop(); } catch (e) { /* ignore */ } return; }
      var target = t0 + f * (1000 / FPS);
      timer = setTimeout(function () { requestAnimationFrame(step); }, Math.max(0, target - performance.now()));
    }

    try { rec.start(100); } catch (e) {
      state.rendering = false;
      state.failed = true;
      $("#prog").hidden = true;
      showErr(t("err_render"));
      $("#renderbtn").hidden = false;
      paintSlotButtons();
      return;
    }
    step();
  }

  /* ---------------- clearing ---------------- */
  function clearPhotos() {
    state.photos.before = null;
    state.photos.after = null;
    $$(".pv").forEach(function (pv) {
      var c = pv.getContext("2d");
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, pv.width, pv.height);
      pv.dataset.slack = "0";
    });
    $$(".drop").forEach(function (d) { d.classList.remove("has"); });
    $$(".file").forEach(function (i) { i.value = ""; });
    paintSlotButtons();
  }

  function setIntroCompact(on) {
    var p = $(".intro .privacy"), a = $(".intro .autodel");
    if (p) p.hidden = on;
    if (a) a.hidden = on;
  }

  function dropVideo() {
    cancelTimer();
    if (state.url) { URL.revokeObjectURL(state.url); state.url = null; }
    state.blob = null;
    var v = $("#video");
    v.pause();
    v.removeAttribute("src");
    v.load();
    $("#result").hidden = true;
    $("#dl").hidden = true;
    $("#share").hidden = true;
    $("#cleared").hidden = true;
    setPct(0);
  }

  function reset() {
    cancelTimer();
    state.cancel = true;
    state.failed = false;
    dropVideo();
    clearPhotos();
    $("#slots").hidden = false;
    setIntroCompact(false);
    $("#renderbtn").hidden = true;
    clearErr();
    $("#note").textContent = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- share / download ---------------- */
  function shareVideo() {
    var blob = state.blob;
    if (!blob) return;
    var name = "crystal-clear-before-after." + state.ext;
    var file;
    try { file = new File([blob], name, { type: blob.type }); }
    catch (e) { file = null; }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: t("title"), text: t("share_text") })
        .catch(function (err) {
          if (err && err.name === "AbortError") return;
          $("#dl").click();
          $("#note").textContent = t("err_share");
        });
      return;
    }
    $("#dl").click();
    $("#note").textContent = t("share_fallback");
  }

  /* ---------------- messages ---------------- */
  function showErr(msg) { $("#err").textContent = msg; }
  function clearErr() { $("#err").textContent = ""; }

  /* ---------------- wiring ---------------- */
  function boot() {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) { saved = null; }
    state.lang = LANGS.indexOf(saved) >= 0 ? saved : "ar";
    paintStatic();

    $("#lang").onchange = function () { setLang(this.value); };

    $$("[data-act='pick']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slot = btn.getAttribute("data-slot");
        if (state.photos[slot] || state.rendering) return;
        $('[data-file="' + slot + '"]').click();
      });
    });
    $$("[data-act='change']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (state.rendering) return;
        $('[data-file="' + btn.getAttribute("data-slot") + '"]').click();
      });
    });
    $$("[data-act='remove']").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (state.rendering) { state.cancel = true; }
        removePhoto(btn.getAttribute("data-slot"));
      });
    });
    $$("[data-file]").forEach(function (inp) {
      inp.addEventListener("change", function () {
        var slot = inp.getAttribute("data-file");
        var file = inp.files && inp.files[0];
        if (!file) return;
        setPhoto(slot, file);
      });
    });

    $("#swap").addEventListener("click", function () { if (!state.rendering) swapPhotos(); });
    $("#again").addEventListener("click", reset);
    $("#renderbtn").addEventListener("click", function () { state.failed = false; render(); });
    $("#share").addEventListener("click", shareVideo);

    /* drag a photo up or down to frame it */
    $$(".pv").forEach(function (pv) {
      pv.addEventListener("pointerdown", function (e) {
        var slot = pv.getAttribute("data-pv");
        var ph = state.photos[slot];
        if (!ph || state.rendering) return;
        var slack = parseFloat(pv.dataset.slack || "0");
        if (slack < 2) return;
        var startY = e.clientY, startOff = ph.offset;
        state.drag = true;
        try { pv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        var move = function (ev) {
          ph.offset = Math.min(1, Math.max(0, startOff - (ev.clientY - startY) / slack));
          drawPreview(slot);
          cancelTimer();
        };
        var up = function () {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          window.removeEventListener("pointercancel", up);
          state.drag = false;
          scheduleAuto();
        };
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerup", up);
        window.addEventListener("pointercancel", up);
      });
    });

    window.addEventListener("resize", function () { drawAll(); });
    window.addEventListener("pagehide", function () {
      if (state.url) { URL.revokeObjectURL(state.url); state.url = null; }
      state.photos.before = null;
      state.photos.after = null;
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
