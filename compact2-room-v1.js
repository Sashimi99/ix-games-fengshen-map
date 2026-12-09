/* ix-shared-ui:start */
if (!document.getElementById("ix-site-design")) document.head.insertAdjacentHTML("beforeend", "<style id=\"ix-site-design\">\n:root {\n  --ix-ink:#19354a;\n  --ix-muted:#63788b;\n  --ix-line:#dce6ed;\n  --ix-primary:#087f84;\n  --ix-border:#bdcfdf;\n  --ix-focus:#145ca3;\n  --ix-danger:#a62d3c;\n  --ix-nav-ink:#75b3c6;\n  --ix-nav-active:#fff;\n  --ix-font:\"Microsoft JhengHei\",\"Noto Sans TC\",system-ui,sans-serif;\n  --ix-room-max:1400px;\n  --ix-gutter:28px;\n  --ix-check-column:70px;\n  --ix-name-column:216px;\n  --ix-note-column:236px;\n  --ix-control-radius:6px;\n  --ix-control-height:39px;\n  --ix-result-margin:80px;\n  --ink:var(--ix-ink);--muted:var(--ix-muted);--line:var(--ix-line);--teal:var(--ix-primary);\n}\n@media(max-width:1024px) {\n  :root{--ix-gutter:16px;--ix-name-column:clamp(130px,24vw,216px);--ix-note-column:clamp(130px,23vw,236px)}\n}\n@media(max-width:600px) {:root{--ix-gutter:12px}}\n\n.ix-room-head{background:#f3f6f9;color:var(--ix-ink);margin:0 0 18px;min-width:0;overflow-wrap:anywhere}\n.ix-room-head > h1{font-size:28px;font-weight:600;line-height:1.3;color:var(--ix-ink);margin:0}\n.ix-room-head > p{font-size:14px;line-height:1.5;color:var(--ix-muted);margin:8px 0 0}\n:is(body > header,#guide-room,#yaiba-room) > .ix-room-head{padding:30px var(--ix-gutter) 18px;margin:0}\nbody > header{background:#f3f6f9;padding:0}\n@media(max-width:1024px) {\n  :is(body > header,#guide-room,#yaiba-room) > .ix-room-head{padding-top:70px}\n}\n@media(max-width:700px) {.ix-room-head > h1{font-size:22px}}\n\n:is(#game-drawer .room-button,#room.ix-sidebar-link){\n  color:var(--ix-nav-ink);font-size:14px;font-weight:400\n}\n:is(#game-drawer .room-button,#room.ix-sidebar-link)[aria-current=page]{\n  color:var(--ix-nav-active);font-weight:700\n}\n.ix-sidebar-link:focus-visible{outline:2px solid var(--ix-nav-ink);outline-offset:-2px}\n\nsection.ix-tool{\n  margin-left:var(--sidebar-width,0px);padding:30px var(--ix-gutter);\n  width:auto;max-width:var(--ix-room-max);min-width:0;color:var(--ix-ink)\n}\n.ix-tool-file{\n  display:grid;grid-template-columns:110px minmax(0,1fr) minmax(0,240px);align-items:center;\n  gap:12px;border:1px solid var(--ix-line);border-radius:8px;padding:12px;background:#fff\n}\n.ix-tool-file + .ix-tool-file:not([hidden]){margin-top:10px}\n.ix-tool-file input[type=file]{width:100%;min-width:0;max-width:100%;border:0;padding:0;background:transparent}\n.ix-tool-file input::file-selector-button{\n  font:inherit;padding:7px 12px;border:1px solid var(--ix-border);border-radius:var(--ix-control-radius);\n  background:#f3f7fc;color:#214766;margin-right:8px;cursor:pointer\n}\n.ix-tool-file [role=status]{min-width:0;overflow-wrap:anywhere}\n.ix-tool-privacy{background:#e8f3f4;border-left:3px solid var(--ix-primary);padding:12px 15px;margin:18px 0}\n.ix-tool-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:14px 0}\n.ix-tool-actions button{\n  font:inherit;min-height:var(--ix-control-height);padding:8px 14px;border:1px solid #cbdbe5;\n  border-radius:7px;background:#fff;color:var(--ix-ink);cursor:pointer\n}\n.ix-tool-actions button:disabled{cursor:default}\n.ix-tool-actions button.ix-tool-apply{\n  flex:none;width:126px;min-height:56px;padding:11px 20px;\n  border-color:var(--ix-primary);background:var(--ix-primary);color:#fff;font-size:17px;font-weight:700\n}\n.ix-tool-actions button.ix-tool-apply:not(:disabled):hover{background:#05666a}\n.ix-tool-actions button.ix-tool-apply:disabled{opacity:1;background:#d9e1eb;color:#4b6075;border-color:#c6d0dd}\n\n.ix-tool-table{width:100%;table-layout:fixed;border-collapse:collapse;text-align:left}\n.ix-tool-table thead{font-size:12px;color:#506b7e;background:#eaf1f6}\n.ix-tool-table :is(th,td){overflow-wrap:anywhere}\n.ix-tool-table :is(thead > tr,tbody > tr:not(:has(> td[colspan]))) > :is(th,td){\n  box-sizing:border-box;padding:11px 13px;text-align:left;vertical-align:middle;\n  border-bottom:1px solid #e9eff4\n}\n.ix-tool-table tbody > tr:nth-child(even){background:#f7fafc}\n.ix-tool-table thead > tr > th:first-child{width:var(--ix-check-column)}\n.ix-tool-table thead > tr > th:nth-child(2){width:var(--ix-name-column)}\n.ix-tool-table thead > tr > th:nth-child(4){width:var(--ix-note-column)}\n.ix-tool-table tbody > tr:not(:has(> td[colspan])) > td{font-size:15px}\n.ix-tool-table tbody > tr > td:nth-child(2){font-weight:600}\n.ix-tool-table tbody > tr > td:first-child > label{display:block;min-height:0}\n.ix-tool-table tbody > tr > td:first-child input[type=checkbox]{\n  width:18px;height:18px;min-height:0;padding:0;vertical-align:middle;accent-color:#245c91\n}\n.ix-tool-table:not([data-ix-notes]) :is(th,td):nth-child(4){display:none}\n.ix-tool [data-download-links]{scroll-margin-block:var(--ix-result-margin) 16px}\n\n@media(max-width:1024px) {\n  section.ix-tool{margin-left:0;padding:70px var(--ix-gutter) 22px}\n}\n@media(max-width:600px) {\n  .ix-tool-file{grid-template-columns:minmax(0,1fr)}\n  .ix-tool-table tbody > tr:not(:has(> td[colspan])) > td{\n    display:block;width:auto;padding:4px 0;border:0;text-align:left;font-size:14px\n  }\n  .ix-tool-table tbody > tr:not(:has(> td[colspan])) > td::before{display:none}\n  .ix-tool-table tbody > tr:not(:has(> td[colspan])) > td:first-child{float:right;margin-inline-start:10px}\n  .ix-tool-table tbody > tr > td:nth-child(2){margin-bottom:6px}\n  .ix-tool-table tbody > tr > td:nth-child(4):empty{display:none}\n}\n\n.ix-tool .ix-disclosure{margin-top:10px;background:#fff;border:1px solid var(--ix-line);border-radius:8px;padding:6px 12px}\n.ix-tool .ix-disclosure > summary{min-height:38px;padding:8px 0;cursor:pointer;font-weight:600;color:var(--ix-focus)}\n.ix-tool .ix-disclosure > summary::marker{color:var(--ix-focus)}\n.ix-tool :is(.ix-disclosure > summary,.ix-text-actions button):focus:not(:focus-visible){outline:none}\n.ix-tool :is(.ix-disclosure > summary,.ix-text-actions button):focus-visible{outline:2px solid var(--ix-focus);outline-offset:2px}\n.ix-tool .ix-number{position:relative;justify-self:start}\n.ix-tool .ix-number input{\n  display:block;width:calc(var(--ix-number-digits,var(--c2-digits,8)) * 1ch + 65px);\n  height:42px;text-align:right;font-variant-numeric:tabular-nums;padding-inline:10px 54px\n}\n.ix-tool .ix-number-actions{position:absolute;inset-inline-end:7px;top:50%;transform:translateY(-50%);display:grid;width:36px}\n.ix-tool .ix-number-actions button{\n  display:grid;place-items:center;height:20px;min-height:0;width:100%;padding:0;border:0;\n  background:transparent;color:var(--ix-focus);font:700 12px/1 var(--ix-font);cursor:pointer\n}\n.ix-tool .ix-text-actions{display:inline-flex;flex:none;align-items:center;gap:12px}\n.ix-tool .ix-text-actions button{min-height:28px;padding:0;border:0;background:transparent;color:var(--ix-focus);font:inherit;font-size:.85em;cursor:pointer}\n.ix-tool :is(.ix-number-actions,.ix-text-actions) button:last-child{color:var(--ix-danger)}\n.ix-tool .ix-number-actions button:focus-visible{outline:0;text-decoration:underline}\n.ix-tool .ix-result-select{background-color:#FFF3DF;border-color:#E2C79A}\n.ix-tool .ix-result-select:focus{border-color:#BD8B40;outline:none;box-shadow:none}\n@media(forced-colors:active){.ix-tool .ix-result-select:focus-visible{border-color:Highlight}}\n\r\n\n</style>");
(() => {
  if (globalThis.IxUI) return;
  const watchOptions = root => {
    const updateNotes = () => {
      const hasContent = [...root.querySelectorAll('tbody tr:not([hidden]) > td:nth-child(4)')]
        .some(cell => cell.textContent.trim() !== '');
      root.toggleAttribute('data-ix-notes', hasContent);
    };
    updateNotes();
    new MutationObserver(updateNotes).observe(root, {
      childList:true, characterData:true, subtree:true, attributes:true, attributeFilter:['hidden'],
    });
  };

  function register(root = document) {
    for (const table of root.querySelectorAll('.ix-tool-table:not([data-ix-ui-ready])')) {
      table.setAttribute('data-ix-ui-ready','');
      watchOptions(table);
    }
  }

  const showResult = (target, block = 'nearest') =>
    target.scrollIntoView({behavior:'smooth', block, inline:'nearest'});

  document.addEventListener('click', event => {
    const drawer = document.getElementById('game-drawer');
    const nav = event.target.closest('.room-button');
    if (drawer?.contains(nav)) {
      const destination = nav.dataset.ixRoomTarget && document.getElementById(nav.dataset.ixRoomTarget);
      for (const page of document.querySelectorAll('[data-ix-custom-room]')) page.hidden = page !== destination;
      if (destination) {
        destination.setAttribute('data-ix-custom-room','');
        destination.setAttribute('data-ix-room','');
        document.querySelector('body > header')?.setAttribute('hidden','');
        for (const room of document.querySelectorAll('[data-ix-room]')) room.hidden = room !== destination;
        destination.hidden = false;
        document.body.classList.remove('drawer-open');
        document.getElementById('mobile-menu-toggle')?.setAttribute('aria-expanded','false');
        window.scrollTo(0,0);
      }
      for (const other of drawer.querySelectorAll('.room-button[aria-current]')) other.removeAttribute('aria-current');
      nav.setAttribute('aria-current','page');
    }
    const button = event.target.closest('button[data-ix-batch]');
    const room = button?.closest('.ix-tool');
    if (!room) return;
    for (const input of room.querySelectorAll('input[type=checkbox][data-ix-batch-option]:enabled')) {
      if (input.closest('[hidden]') || input.checked === (button.dataset.ixBatch === 'all')) continue;
      input.checked = button.dataset.ixBatch === 'all';
      input.dispatchEvent(new Event('change',{bubbles:true}));
    }
  });

  globalThis.IxUI = Object.freeze({register,showResult});
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',() => register(),{once:true});
  else register();
})();


/* ix-shared-ui:end */
(() => {
if (document.getElementById('compact2-mod-tool')) return;
document.body.insertAdjacentHTML("beforeend", "<style>\n\nhtml:has(#compact2-mod-tool:not([hidden])){overflow-anchor:none}\n#compact2-mod-tool[hidden],#compact2-mod-tool [hidden]{display:none!important}\n\n\n\n:is(#compact-mod-tool .c2-file,#compact2-mod-tool) input[type=file]{width:100%;min-width:0;border:0;padding:0;background:transparent}\n:is(#compact-mod-tool .c2-file,#compact2-mod-tool) input::file-selector-button{font:inherit;padding:7px 12px;border:1px solid #bdcfdf;border-radius:6px;background:#f3f7fc;color:#214766;margin-right:8px;cursor:pointer}\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n#compact2-mod-tool .c2-config{background:#f6f9fc;white-space:normal;padding:12px}\n#compact2-mod-tool .c2-config label{display:grid;gap:4px;font-weight:600;min-width:0}\n#compact2-mod-tool .c2-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px 14px;margin:10px 0}\n#compact2-mod-tool select{width:100%;min-width:0;min-height:42px}\n\n\n\n\n\n\n#compact2-mod-tool .c2-numbers{grid-template-columns:repeat(auto-fit,minmax(min(100%,146px),1fr))}\n#compact2-mod-tool .c2-number-field{display:grid;align-content:start;gap:4px;min-width:0}\n\n\n\n\n\n#compact2-mod-tool .c2-inline{display:flex!important;gap:8px;align-items:center;min-height:44px}\n#compact2-mod-tool .c2-event-group{min-width:0;border:0;margin:8px 0 16px;padding:0}\n#compact2-mod-tool .c2-event-group legend{font-weight:700}\n#compact2-mod-tool .c2-event-group small{display:block;margin:0 0 6px 27px;color:#526679;overflow-wrap:anywhere}\n#compact2-mod-tool .c2-hidden-heading{display:inline-flex;max-width:100%;flex-wrap:wrap;align-items:center;gap:2px 24px;vertical-align:middle}\n\n\n\n\n\n#compact2-mod-tool #c2-hidden-options .c2-event-choice{gap:6px}\n#compact2-mod-tool .c2-event-choice + small{margin-top:6px}\n\n#compact2-mod-tool #c2-download{background:var(--teal);color:#fff;border-color:var(--teal);font-weight:700;padding:10px 16px;text-decoration:none;border-radius:6px}\n\n#compact2-mod-tool #c2-errors{color:#a12f40;white-space:pre-wrap}\n#compact2-mod-tool #c2-results{scroll-margin-block:80px 16px;padding:10px 0}\n#compact2-mod-tool .c2-downloads{display:flex;align-items:center;gap:8px 16px;flex-wrap:wrap}\n#compact2-mod-tool .c2-downloads p{margin:0;color:#7b8994;font-size:.85em}\n\n\n@media(max-width:600px){#compact2-mod-tool #c2-settings td::before{display:none}#compact2-mod-tool #c2-transfer-settings{flex:1;min-width:0}}\n</style>\n<section id=\"compact2-mod-tool\" hidden aria-label=\"COMPACT 2 檔案改造室\" class=\"ix-tool\" data-ix-room>\n  <div class=\"ix-room-head\"><h1>COMPACT 2 檔案改造室</h1><p>選取原始日版遊戲檔案、勾選項目，產生專屬的遊戲。</p></div>\n  <div class=\"ix-tool-file c2-file\"><label for=\"c2-rom\">遊戲檔案</label><input id=\"c2-rom\" type=\"file\" accept=\".ws\"><span id=\"c2-rom-info\" role=\"status\">尚未選取</span></div>\n  <div class=\"ix-tool-privacy\">檔案只在你的瀏覽器內處理，不會上傳到伺服器。原始檔案完整保留。</div>\n  <div class=\"ix-tool-actions cmod-actions\"><button type=\"button\" id=\"c2-all\">全部勾選</button><button type=\"button\" id=\"c2-none\">全部取消</button></div>\n  <div class=\"tablewrap\"><table class=\"ix-tool-table\"><thead><tr><th scope=\"col\">選取</th><th scope=\"col\">項目</th><th scope=\"col\">修改說明</th></tr></thead><tbody>\n    <tr class=\"compact-basic-option\"><td><label class=\"c2-check\"><input type=\"checkbox\" data-c2-option=\"spirit\" aria-labelledby=\"c2-spirit\"></label></td><td id=\"c2-spirit\">精神消耗 1 SP</td><td>全部精神指令的消耗固定為 1 SP。</td></tr>\n    <tr class=\"compact-basic-option\"><td><label class=\"c2-check\"><input type=\"checkbox\" data-c2-option=\"free\" aria-labelledby=\"c2-free\"></label></td><td id=\"c2-free\">改造免費</td><td>所有改造費用歸零。</td></tr>\n    \n    <tr class=\"compact-basic-option\"><td><label class=\"c2-check\"><input type=\"checkbox\" data-c2-option=\"optimize\" aria-labelledby=\"c2-optimize\"></label></td><td id=\"c2-optimize\">主角能力最佳化</td><td>不受主機姓名及性別影響，固定獲得原版最大能力補正。</td></tr>\n    <tr id=\"c2-transfer-row\" hidden><td><label class=\"c2-check\"><input type=\"checkbox\" id=\"c2-transfer\" aria-labelledby=\"c2-transfer-title\" aria-controls=\"c2-settings\"></label></td><td id=\"c2-transfer-title\">資料繼承</td><td>自訂繼承內容/匯入通關記錄</td></tr>\n    <tr id=\"c2-settings\" hidden><td colspan=\"3\" class=\"c2-config\">\n      <details id=\"c2-transfer-settings\" class=\"ix-disclosure\"><summary>資料繼承設定</summary>\n      <div class=\"c2-grid\">\n        <label>繼承模式<select id=\"c2-mode\"><option value=\"import\">匯入通關紀錄</option><option value=\"edit\">匯入紀錄後自訂</option><option value=\"custom\" selected>自訂繼承內容</option></select></label>\n        <label>繼承來源<select id=\"c2-source\"><option value=\"first\">第1部</option></select></label>\n      </div>\n      <div id=\"c2-sram\" class=\"c2-grid\">\n        <label id=\"c2-file1-label\">第1部通關 SRAM<input type=\"file\" id=\"c2-file1\" accept=\".srm,.sav\"><select id=\"c2-slot1\" aria-label=\"第1部通關格\" hidden></select></label>\n        <label id=\"c2-file2-label\">第2部通關 SRAM<input type=\"file\" id=\"c2-file2\" accept=\".srm,.sav\"><select id=\"c2-slot2\" aria-label=\"第2部通關格\" hidden></select></label>\n      </div>\n      <p id=\"c2-source-note\" class=\"muted\" hidden>請選擇已繼承第1部的第2部通關紀錄。第1部存檔可選填核對格式。</p>\n      <p id=\"c2-synthetic-note\" class=\"muted\" hidden>本模式使用原版彙整格式建立合成紀錄。</p>\n      <div id=\"c2-custom\" hidden>\n        <details class=\"ix-disclosure\"><summary>基本繼承資料</summary>\n          <div id=\"c2-numbers\" class=\"c2-grid c2-numbers\"></div>\n        </details>\n        <details class=\"ix-disclosure\"><summary>強化零件</summary><div id=\"c2-parts\" class=\"c2-grid c2-numbers\"></div></details>\n      </div>\n        <details id=\"c2-hidden\" hidden class=\"ix-disclosure\">\n          <summary aria-labelledby=\"c2-hidden-title\"><span class=\"c2-hidden-heading\"><span id=\"c2-hidden-title\">隱藏要素及事件設定</span><span class=\"ix-text-actions c2-hidden-actions\" id=\"c2-hidden-actions\">\n            <button type=\"button\" id=\"c2-hidden-all\" aria-label=\"隱藏要素及事件設定・全選\">全選</button>\n            <button type=\"button\" id=\"c2-hidden-none\" aria-label=\"隱藏要素及事件設定・全取消\">全取消</button>\n          </span></span></summary>\n          <div id=\"c2-hidden-options\"></div>\n        </details>\n      </details>\n    </td></tr>\n  </tbody></table></div>\n  <p id=\"c2-errors\" role=\"alert\" hidden></p>\n  <div class=\"ix-tool-actions cmod-actions\"><button type=\"button\" id=\"c2-apply\" disabled class=\"ix-tool-apply\">改造</button><span id=\"c2-status\" role=\"status\">請選取遊戲檔案。</span></div>\n  <div id=\"c2-results\" hidden><h2>改造完成</h2><div class=\"c2-downloads\"><a id=\"c2-download\" download>下載遊戲檔案</a><p>原始檔案已保留。</p></div></div>\n</section>\r\n");
// ROM SHA-256 and offsets derived from the accompanying original ROMs.
const LAYOUTS = [
  {
    "part": 1,
    "original": "fec0f1c16c2892d41c00655e498b1373b21eca0c1bd2ee33c37ae42e2a8e5588",
    "optimized": "420a164268b04d9da0f6bfc7e22781c336bd87f687aba9eabd048fb8c9ecba82",
    "abilityEdits": [
      [
        4170257,
        "33 C9 8A CC",
        "B5 2A EB 19"
      ],
      [
        4170295,
        "36 02 06 4C 09",
        "04 01 90 90 90"
      ],
      [
        4170353,
        "33 C9 8A CC",
        "B5 2A EB 19"
      ],
      [
        4170391,
        "36 02 06 4C 09",
        "04 02 90 90 90"
      ]
    ],
    "basicEdits": {
      "spirit": [
        [
          3612673,
          "0101050a0f0f1414191e1e141e1e28282d282828324632465046465a6450",
          "010101010101010101010101010101010101010101010101010101010101"
        ]
      ],
      "unit": [
        [
          4028072,
          "d007a00f7017401f10275046204ea8613075b888e803dc05dc05d007d00788131027983a204e30758813401f1027e02e983a204ec05d606d007d8890b80b8813401f1027983ad85978693075007de880e803dc05dc05d007d00788131027102710271027",
          "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
        ]
      ],
      "weapon": [
        [
          4028942,
          "d007a00f7017401f1027b0369065b888409cc8afa00f401fe02e803e204ec05d7094c8afd8d6e8fd88131027983a204ea861b88850c360ea70118038",
          "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
        ]
      ],
      "boost": [
        [
          4031168,
          "c800900158022003e803b004780540060807d0070a141e2832465a6e8296",
          "f401e803dc05d007c409b80bac0da00f9411881314283c5064788ca0b4c8"
        ],
        [
          4142611,
          "6400c8002c019001f4018a022003b6034c04140505000a000f00140019001e00230028002d0032000a0014001e002800320046005a006e0082009600",
          "f401e803dc05d007c409b80bac0da00f94118813320064009600c800fa002c015e019001c201f401320064009600c800fa002c015e019001c201f401"
        ],
        [
          4167928,
          "6400c8005e01f4018a022003b6034c041405dc056400c8005e01f4018a022003e803b0047805a4066400c8005e01f401bc0284034c04140540066c07c800900158022003e803b00414057805dc05",
          "f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f9411"
        ],
        [
          4027449,
          "32e42e8a0403c1",
          "8bc105f4019090"
        ],
        [
          4027875,
          "33c92e8a0c03c1",
          "05f40190909090"
        ],
        [
          4027316,
          "0a0a0a0a0a141414141405050505050505050505",
          "1414141414141414141432323232323232323232"
        ],
        [
          4027346,
          "0a0a0a0a0a1414141414",
          "32323232323232323232"
        ],
        [
          4029002,
          "32324b4b4b4b4b4b646432324b4b4b4b6464649632324b4b646464649696",
          "fafafafafafafafafafafafafafafafafafafafafafafafafafafafafafa"
        ]
      ]
    },
    "sram": {
      "headers": [
        16458,
        32132
      ],
      "slots": [
        31976,
        32015,
        32054,
        32093
      ],
      "signature": 123,
      "type": 3
    }
  },
  {
    "part": 2,
    "original": "c74b141ad348c5ddf4dcf3df4eefeadf18a808ea756b8b296b5250ce2e9b171b",
    "optimized": "4652c7e84c4052ed3145d329582131973d6db80ebfc56f16b0301006dc7b444c",
    "abilityEdits": [
      [
        4171171,
        "33 C9 8A CC",
        "B5 2A EB 19"
      ],
      [
        4171209,
        "36 02 06 4F 09",
        "04 01 90 90 90"
      ],
      [
        4171267,
        "33 C9 8A CC",
        "B5 2A EB 19"
      ],
      [
        4171305,
        "36 02 06 4F 09",
        "04 02 90 90 90"
      ]
    ],
    "basicEdits": {
      "spirit": [
        [
          3612673,
          "0101050a0f0f1414191e1e141e1e28282d282828324632465046465a6450",
          "010101010101010101010101010101010101010101010101010101010101"
        ]
      ],
      "unit": [
        [
          4028072,
          "d007a00f7017401f10275046204ea8613075b888e803dc05dc05d007d00788131027983a204e30758813401f1027e02e983a204ec05d606d007d8890b80b8813401f1027983ad85978693075007de880e803dc05dc05d007d00788131027102710271027",
          "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
        ]
      ],
      "weapon": [
        [
          4028946,
          "d007a00f7017401f1027b0369065b888409cc8afa00f401fe02e803e204ec05d7094c8afd8d6e8fd88131027983a204ea861b88850c360ea70118038",
          "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
        ]
      ],
      "boost": [
        [
          4031200,
          "c800900158022003e803b004780540060807d0070a141e2832465a6e8296",
          "f401e803dc05d007c409b80bac0da00f9411881314283c5064788ca0b4c8"
        ],
        [
          4142663,
          "6400c8002c019001f4018a022003b6034c04140505000a000f00140019001e00230028002d0032000a0014001e002800320046005a006e0082009600",
          "f401e803dc05d007c409b80bac0da00f94118813320064009600c800fa002c015e019001c201f401320064009600c800fa002c015e019001c201f401"
        ],
        [
          4168842,
          "6400c8005e01f4018a022003b6034c041405dc056400c8005e01f4018a022003e803b0047805a4066400c8005e01f401bc0284034c04140540066c07c800900158022003e803b00414057805dc05",
          "f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f9411"
        ],
        [
          4027449,
          "32e42e8a0403c1",
          "8bc105f4019090"
        ],
        [
          4027875,
          "33c92e8a0c03c1",
          "05f40190909090"
        ],
        [
          4027316,
          "0a0a0a0a0a141414141405050505050505050505",
          "1414141414141414141432323232323232323232"
        ],
        [
          4027346,
          "0a0a0a0a0a1414141414",
          "32323232323232323232"
        ],
        [
          4029006,
          "32324b4b4b4b4b4b646432324b4b4b4b6464649632324b4b646464649696",
          "fafafafafafafafafafafafafafafafafafafafafafafafafafafafafafa"
        ]
      ]
    },
    "sram": {
      "headers": [
        13287,
        29732
      ],
      "slots": [
        29576,
        29615,
        29654,
        29693
      ],
      "signature": 123,
      "type": 6
    },
    "hook": {
      "at": 4049068,
      "before": "9abc9f00d0",
      "after": "9a00f000d0",
      "cave": 4059136,
      "code": "f85153e810003d02007503f9eb0533c0e82c005b59cb5256b90100be0600eb17538bdee83a005bb802003bd37505b80000eb0983c6064183f90776e45e5ac351525356bb000083c306e2fb438bf2b90500e80c008914434646e2f65e5b5a59c353d1e32e8b9780f033c05bc3"
    }
  },
  {
    "part": 3,
    "original": "aba392f0c89ced399fbc3fa2bda2816cf14465761c3dc67fda7451504656b803",
    "optimized": "8efefbd9c6f04fc6550a6ffb6d4f1d029f6f375ba46cb7c29787a91c2677c992",
    "abilityEdits": [
      [
        4171375,
        "33 C9 8A CC",
        "B5 2A EB 19"
      ],
      [
        4171413,
        "36 02 06 4F 09",
        "04 01 90 90 90"
      ],
      [
        4171471,
        "33 C9 8A CC",
        "B5 2A EB 19"
      ],
      [
        4171509,
        "36 02 06 4F 09",
        "04 02 90 90 90"
      ]
    ],
    "basicEdits": {
      "spirit": [
        [
          3612673,
          "0101050a0f0f1414191e1e141e1e28282d282828324632465046465a6450",
          "010101010101010101010101010101010101010101010101010101010101"
        ]
      ],
      "unit": [
        [
          4027880,
          "d007a00f7017401f10275046204ea8613075b888e803dc05dc05d007d00788131027983a204e30758813401f1027e02e983a204ec05d606d007d8890b80b8813401f1027983ad85978693075007de880e803dc05dc05d007d00788131027102710271027",
          "00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
        ]
      ],
      "weapon": [
        [
          4028754,
          "d007a00f7017401f1027b0369065b888409cc8afa00f401fe02e803e204ec05d7094c8afd8d6e8fd88131027983a204ea861b88850c360ea70118038",
          "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
        ]
      ],
      "boost": [
        [
          4031008,
          "c800900158022003e803b004780540060807d0070a141e2832465a6e8296",
          "f401e803dc05d007c409b80bac0da00f9411881314283c5064788ca0b4c8"
        ],
        [
          4142697,
          "6400c8002c019001f4018a022003b6034c04140505000a000f00140019001e00230028002d0032000a0014001e002800320046005a006e0082009600",
          "f401e803dc05d007c409b80bac0da00f94118813320064009600c800fa002c015e019001c201f401320064009600c800fa002c015e019001c201f401"
        ],
        [
          4169046,
          "6400c8005e01f4018a022003b6034c041405dc056400c8005e01f4018a022003e803b0047805a4066400c8005e01f401bc0284034c04140540066c07c800900158022003e803b00414057805dc05",
          "f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f94118813f401e803dc05d007c409b80bac0da00f9411"
        ],
        [
          4027257,
          "32e42e8a0403c1",
          "8bc105f4019090"
        ],
        [
          4027683,
          "33c92e8a0c03c1",
          "05f40190909090"
        ],
        [
          4027124,
          "0a0a0a0a0a141414141405050505050505050505",
          "1414141414141414141432323232323232323232"
        ],
        [
          4027154,
          "0a0a0a0a0a1414141414",
          "32323232323232323232"
        ],
        [
          4028814,
          "32324b4b4b4b4b4b646432324b4b4b4b6464649632324b4b646464649696",
          "fafafafafafafafafafafafafafafafafafafafafafafafafafafafafafa"
        ],
        [
          4034476,
          "2e8b0c03c1",
          "e831619090"
        ],
        [
          4034778,
          "2e8b0c03c1",
          "e803609090"
        ],
        [
          4034497,
          "05d007",
          "e82761"
        ],
        [
          4034545,
          "05f401",
          "e80061"
        ],
        [
          4034553,
          "05e803",
          "e80161"
        ],
        [
          4034561,
          "05dc05",
          "e80261"
        ],
        [
          4059360,
          "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
          "2e8b0c03c17303b8ffffc305d0077303b8ffffc305f4017303b8ffffc305e8037303b8ffffc305dc057303b8ffffc3"
        ]
      ]
    },
    "hook": {
      "at": 4048793,
      "before": "9a029f00d0",
      "after": "9a00f000d0",
      "cave": 4059136,
      "code": "f85153e810003d02007503f9eb0533c0e82c005b59cb5256b90100be0600eb17538bdee83a005bb802003bd37505b80000eb0983c6064183f90776e45e5ac351525356bb000083c306e2fb438bf2b90500e80c008914434646e2f65e5b5a59c353d1e32e8b9780f033c05bc3"
    }
  }
];

// Byte-only COMPACT 2 tooling. Uses Web Crypto, available in browser secure contexts.
const ROM_SIZE = 0x400000;
const SRAM_SIZE = 0x8000;
const IMAGE_SIZE = 96;
const TRANSFER_KEY = 14;
const IMAGE_OFFSET = 0x80;
const SIGNATURE_OFFSET = 0x70;
const SIGNATURE = Uint8Array.of(0x43, 0x32, 0x53, 0x41, 0x56, 0x45, 0x31, 0);
const SECTION_SIZE = IMAGE_OFFSET + IMAGE_SIZE;

class Compact2Error extends Error {
  constructor(code, message) {
    super(message);
    this.name = "Compact2Error";
    this.code = code;
  }
}

function requireThat(condition, code, message) {
  if (!condition) throw new Compact2Error(code, message);
}

function bytes(input) {
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  requireThat(input instanceof Uint8Array, "INPUT_TYPE", "請提供 Uint8Array 或 ArrayBuffer");
  return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
}

const hex = (s) => Uint8Array.from(s.replaceAll(" ", "").match(/../g), (pair) => parseInt(pair, 16));
const u16 = (a, offset) => a[offset] | (a[offset + 1] << 8);
const put16 = (a, offset, value) => { a[offset] = value; a[offset + 1] = value >>> 8; };
const has = (a, offset, expected) => expected.every((byte, i) => a[offset + i] === byte);
const wordSum = (a, start, end) => {
  let sum = 0;
  for (let i = start; i < end; i += 2) sum = (sum + u16(a, i)) & 0xffff;
  return sum;
};
const byteSum = (a, end = a.length) => {
  let sum = 0;
  for (let i = 0; i < end; i++) sum = (sum + a[i]) & 0xffff;
  return sum;
};

function checkFields(sram, layout) {
  const [head, tail] = layout.headers;
  if (u16(sram, head) !== layout.signature || u16(sram, tail) !== layout.signature) return false;
  // Native global checksum iterates whole 16-byte groups including the last partial group.
  const start = head + 4;
  const end = start + Math.ceil((tail - start - 16) / 16) * 16;
  const stored = u16(sram, head + 2);
  return stored === u16(sram, tail + 2) && stored === wordSum(sram, start, end);
}

function identifySRAM(input) {
  const data = bytes(input);
  requireThat(data.length === SRAM_SIZE, "SRAM_LENGTH", "需提供完整 32 KiB 的原始卡匣 SRAM");
  const found = LAYOUTS.filter(({ sram }) => sram && checkFields(data, sram));
  requireThat(found.length === 1, "SRAM_VERSION", "無法辨識第 1 或第 2 部的有效 SRAM 標記與校驗碼");
  const [{ part, sram }] = found;
  const slots = sram.slots.map((offset, i) => {
    const marker = u16(data, offset + 35);
    const cleared = marker === sram.signature && wordSum(data, offset, offset + 33) === u16(data, offset + 37);
    return { slot: i + 1, offset, marker, cleared };
  });
  return { part, slots };
}

function readClearSave(input, { part: expected, slot } = {}) {
  const data = bytes(input);
  const { part, slots } = identifySRAM(data);
  requireThat(expected === undefined || expected === part, "WRONG_PART", `SRAM 屬於第 ${part} 部`);
  const selected = slot === undefined ? slots.find((entry) => entry.cleared)
    : slots.find((entry) => entry.slot === slot && entry.cleared);
  requireThat(selected, "NO_CLEAR", "指定位置沒有有效通關紀錄");
  return { part, slot: selected.slot, data: data.slice(selected.offset + 26, selected.offset + 35) };
}

function transferSlot(image) {
  for (let slot = 1; slot <= 7; slot++) {
    if (u16(image, slot * 12) === TRANSFER_KEY) return slot;
  }
  return 0;
}

function buildTransferImage(clear, initial = new Uint8Array(IMAGE_SIZE)) {
  const data = bytes(clear.data);
  requireThat((clear.part === 1 || clear.part === 2) && data.length === 9,
    "CLEAR_LAYOUT", "通關記錄需為第 1 或第 2 部的九位元組資料");
  const source = bytes(initial);
  requireThat(source.length === IMAGE_SIZE, "TRANSFER_LENGTH", "傳送區必須為 96 位元組");
  const image = source.slice();
  let slot = transferSlot(image);
  if (slot === 0) {
    slot = 1;
    for (let candidate = 2; candidate <= 7; candidate++) {
      if (image[candidate - 1] > image[slot - 1]) slot = candidate;
    }
  }
  const offset = slot * 12;
  put16(image, offset, TRANSFER_KEY);
  image[offset + 2] = clear.part * 3;
  image.set(data, offset + 3);
  if (image.subarray(0, 7).every((age) => age === 0)) image.fill(6, 0, 7);
  const age = image[slot - 1];
  if (age !== 0) {
    for (let i = 0; i < 7; i++) {
      if (i === slot - 1) image[i] = 0;
      else {
        if (image[i] <= age) image[i] = (image[i] + 1) & 0xff;
        if (image[i] >= 7) image[i] = 6;
      }
    }
  }
  return image;
}

function inspectTransferImage(input) {
  const data = bytes(input);
  const slot = data.length === IMAGE_SIZE ? transferSlot(data) : 0;
  const type = slot ? data[slot * 12 + 2] : 0;
  requireThat(type === 3 || type === 6, "TRANSFER_RECORD", "缺少有效 COMPACT 2 傳送記錄");
  return { part: type / 3, slot };
}

function selectClearForTarget(target, { part1, part2, slot1, slot2 } = {}) {
  requireThat(target === 2 || target === 3, "INVALID_TARGET", "繼承的目標 ROM 須為第 2 或第 3 部");
  const first = part1 == null ? null : readClearSave(part1, { part: 1, slot: slot1 });
  const second = part2 == null ? null : readClearSave(part2, { part: 2, slot: slot2 });
  if (target === 2) {
    requireThat(first && !second, "INVALID_SOURCES", "第 2 部只接收第 1 部通關紀錄");
    return first;
  }
  requireThat(first || second, "INVALID_SOURCES", "請提供至少一部前作的通關 SRAM");
  if (first && second) {
    requireThat((second.data[4] & 0x80) !== 0, "NO_NATIVE_MERGE",
      "第 2 部這筆通關記錄未繼承第 1 部，原版沒有合併兩份獨立記錄的規則");
  }
  return second ?? first;
}

function romChecksum(input) {
  const rom = bytes(input);
  requireThat(rom.length === ROM_SIZE, "ROM_LENGTH", "ROM 必須是本專案支援的 4 MiB 映像");
  return byteSum(rom, ROM_SIZE - 2);
}

async function digest(a) {
  const buffer = await globalThis.crypto.subtle.digest("SHA-256", a);
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}

function readEmbedded(rom, layout) {
  const spec = layout.hook;
  const isOriginalCall = has(rom, spec.at, hex(spec.before));
  const section = rom.subarray(spec.cave, spec.cave + SECTION_SIZE);
  if (isOriginalCall) {
    requireThat(section.every((byte) => byte === 0xff), "ROM_PATCH", "ROM 保留區已有其他資料");
    return null;
  }
  const code = hex(spec.code);
  const gapIsFree = (start, end) => section.subarray(start, end).every((b) => b === 0xff);
  requireThat(has(rom, spec.at, hex(spec.after)) && has(section, 0, code) &&
    has(section, SIGNATURE_OFFSET, SIGNATURE) && gapIsFree(code.length, SIGNATURE_OFFSET) &&
    gapIsFree(SIGNATURE_OFFSET + 10, IMAGE_OFFSET), "ROM_PATCH", "繼承補丁識別或程式位元組不符");
  const image = section.slice(IMAGE_OFFSET);
  requireThat(u16(section, SIGNATURE_OFFSET + 8) === byteSum(image),
    "ROM_TRANSFER_CHECKSUM", "內嵌傳送資料校驗碼不符");
  const { part } = inspectTransferImage(image);
  requireThat(layout.part === 3 || part === 1, "INVALID_SOURCES", "此 ROM 不支援內嵌的前作資料");
  return image;
}

async function identifyROM(input) {
  const rom = bytes(input);
  requireThat(rom.length === ROM_SIZE, "ROM_LENGTH", "ROM 必須是 4 MiB 的 WonderSwan 映像");
  requireThat(u16(rom, ROM_SIZE - 2) === romChecksum(rom), "ROM_CHECKSUM", "卡匣校驗碼不符");
  const part = new Map([[3,1], [6,2], [7,3]]).get(rom[ROM_SIZE - 8]);
  requireThat(part, "ROM_VERSION", "未辨識的 COMPACT 2 ROM 版本");
  const layout = LAYOUTS[part - 1];
  const embedded = layout.hook ? readEmbedded(rom, layout) : null;
  const normalized = rom.slice();
  if (embedded) {
    const { at, before, cave } = layout.hook;
    normalized.set(hex(before), at);
    normalized.fill(0xff, cave, cave + SECTION_SIZE);
  }
  const basicMods = [];
  for (const [id, edits] of Object.entries(layout.basicEdits)) {
    const originalGroup = edits.every(([offset, before]) => has(normalized, offset, hex(before)));
    if (originalGroup) continue;
    requireThat(edits.every(([offset, , after]) => has(normalized, offset, hex(after))),
      "ROM_PATCH", "有不完整或未知的基本改造");
    basicMods.push(id);
    for (const [offset, before] of edits) normalized.set(hex(before), offset);
  }
  finish(normalized);
  const hash = await digest(normalized);
  requireThat(hash === layout.original || hash === layout.optimized, "ROM_VERSION", "ROM SHA-256 與支援版本不符");
  return { part, sha256Base: hash, optimized: hash === layout.optimized, basicMods,
           embedded: embedded ? { ...inspectTransferImage(embedded), image: embedded } : null };
}

function finish(rom) {
  put16(rom, ROM_SIZE - 2, romChecksum(rom));
  return rom;
}

async function applyBasicMods(input, options) {
  const status = await identifyROM(input);
  const rom = bytes(input).slice();
  const groups = LAYOUTS[status.part - 1].basicEdits;
  for (const option of new Set(options)) {
    requireThat(Object.hasOwn(groups, option), "UNKNOWN_OPTION", "不支援的基本改造項目");
    for (const [offset, , after] of groups[option]) rom.set(hex(after), offset);
  }
  return finish(rom);
}

async function applyProtagonistOptimization(input) {
  const status = await identifyROM(input);
  const rom = bytes(input).slice();
  if (!status.optimized) {
    for (const [offset, before, after] of LAYOUTS[status.part - 1].abilityEdits) {
      requireThat(has(rom, offset, hex(before)), "ROM_PATCH", "主角能力原始位元組不符");
      rom.set(hex(after), offset);
    }
  }
  return finish(rom);
}

async function embedTransferImage(input, image) {
  const status = await identifyROM(input);
  const payload = bytes(image);
  const { part } = inspectTransferImage(payload);
  requireThat(status.part === 3 || (status.part === 2 && part === 1),
    "INVALID_TARGET", "這份傳送資料與目標 ROM 不相容");
  const { cave, at, after, code } = LAYOUTS[status.part - 1].hook;
  const rom = bytes(input).slice();
  rom.set(hex(after), at);
  rom.set(hex(code), cave);
  rom.set(SIGNATURE, cave + SIGNATURE_OFFSET);
  put16(rom, cave + SIGNATURE_OFFSET + 8, byteSum(payload));
  rom.set(payload, cave + IMAGE_OFFSET);
  return finish(rom);
}

async function buildInheritedROM(input, sources, { optimize = false } = {}) {
  const status = await identifyROM(input);
  const clear = selectClearForTarget(status.part, sources);
  const image = buildTransferImage(clear);
  const embedded = await embedTransferImage(input, image);
  return optimize ? applyProtagonistOptimization(embedded) : embedded;
}

const transferBit = bit => ({offset: 5 + ((bit - 0xc0) >> 3), mask: 1 << (bit & 7), active: true});
const bits = (...ids) => ids.map(transferBit);
const first = ["first"];
const firstInThird = ["first", "both"];
const secondInThird = ["second", "both"];
const target = (part, sources, timing, description, extra = {}) => ({part, sources, timing, description, ...extra});
const group = (id, title) => ({group: {id, title}});
const puru = group("puru", "プル姉妹");
const gato = group("gato", "ガトー／サイコガンダム");
const dangaioh = group("dangaioh", "ダンガイオー相關成果");
const conflict = (ids, message) => ({part: 3, events: bits(...ids), message});

const firstPartRoster = [
  ["galaria", "ビアレス（ガラリア）", "role", 3, 0x3a378f, 0x3909f7],
  ["rosamia", "ギャプラン（ロザミア）", "role", 4, 0x3a3c31, 0x3909e9],
  ["todd", "ビアレス（トッド）", "role", 5, 0x3a4a11, 0x390a05],
  ["kaempfer", "ケンプファー", "unit", 9, 0x3a5a3d, 0x390a3a],
  ["mp-great", "量産型グレート", "unit", 11, 0x3ad335, 0x390a5b],
  ["minerva", "ミネルバX", "unit", 12, 0x3ad37d, 0x390a50],
  ["full-armor", "フルアーマーガンダム", "unit", 14, 0x3add31, 0x390a2f],
  ["apsalus", "アプサラス（アイナ）", "role", 15, 0x3a7de7, 0x3909cd],
  ["gouf-custom", "グフカスタム（ノリス）", "role", 16, 0x3a7ead, 0x3909db],
  ["texas-mack", "テキサスマック（ジャック／メリー）", "role", 17, 0x3a842e, 0x390a13],
  ["psyco", "サイコガンダム", "unit", 22, 0x3ab0c9, 0x390a24],
].map(([id, label, category, bit, producer, consumer]) => ({
  id, label, category,
  events: [{offset: 5 + (bit >> 3), mask: 1 << (bit & 7), active: true}],
  targets: [
    id === "full-armor"
      ? {part: 2, sources: ["first"], timing: "第2部 Scene 5-4 開始前",
        description: "第2部「運命の男たち」開始前取得高機動型ザク。本項同時保留第1部成果，供第3部開場登錄フルアーマーガンダム。"}
      : {part: 2, sources: ["first"], category: "carry", timing: "第2部開場轉存",
        description: "開場將前作成果保留供第3部繼承。"},
    {part: 3, sources: ["first", "both"], timing: "第3部開場名冊",
      description: "原版開場將這項第1部成果登錄至我方名冊。",
      ...(id === "psyco" ? gato : {})},
  ],
  producer, consumer,
  conflicts: [], prerequisites: [],
  review: id === "psyco" ? {
    part: 3,
    events: [{offset: 7, mask: 0x20, active: true}, {offset: 8, mask: 0x04, active: true}],
    message: "ガトー與サイコガンダム的新設定須擇一。",
  } : null,
  verification: "第1部寫入指令、第2部轉存與第3部開場名冊",
}));

const HIDDEN_TRANSFERS = Object.freeze([
  ...firstPartRoster,
  {id: "bandock", label: "マジンガーチーム改造済み", category: "unit",
    events: [{offset: 5, mask: 0x04, active: true}],
    targets: [{part: 2, sources: ["first"], timing: "「怒りの魔神」加入時",
      description: "帶入第1部擊墜バンドック的成果。第2部「怒りの魔神」加入時，機體改造2段、武器1段。「果てしなき戦いの道」過關時另發放 V-UPユニット 1 個。"}],
    producer: [0x3a1a81, 0x3a1b31], consumer: [0x3a1fc7, 0x3a1ff6, 0x3a4153],
    conflicts: [], prerequisites: [], verification: "兩組出場隊伍的改造預設及原版零件庫存差分"},
  {id: "aggressive-beast", label: "ダンクーガ（アグレッシブ・ビースト）", category: "unit",
    events: [{offset: 5, mask: 0x02, active: true}],
    targets: [{part: 2, sources: ["first"], timing: "第2部 Scene 4",
      description: "承接第1部離隊前將ダンクーガ各項機體能力與全部武器至少改造一段的成果。第2部使用搭載アグレッシブ・ビースト的原版機體版本。"}],
    producer: 0x3905c2, consumer: [0x391f33, 0x3a74c0, 0x3aa63b],
    conflicts: [], prerequisites: [], verification: "原版改造門檻、跨篇轉存、武器表與部署名冊差分"},
  {id: "dangaioh", label: "ダンガイオー（スパイラルナックル）", category: "unit",
    events: [{offset: 8, mask: 0x02, active: true}],
    targets: [{part: 3, sources: ["second", "both"], timing: "第3部開場名冊",
      description: "承接第2部的武裝成果。第3部開場的ダンガイオー配有スパイラルナックル，沿用原版四名駕駛員。", ...dangaioh}],
    producer: 0x3a5248, consumer: 0x39091f,
    conflicts: [], prerequisites: [],
    review: {part: 3, events: [{offset: 8, mask: 0x01, active: true}],
      message: "紀錄已有シャザーラ事件旗標。與追加武裝的後續劇情相容性尚未驗證。"},
    verification: "第2部寫入腳本及第3部兩分支的名冊與機體資料"},
  {id: "char", label: "逆襲のシャア編", category: "stage",
    events: [{offset: 8, mask: 0x40, active: true}, {offset: 8, mask: 0x80, active: true}],
    targets: [{part: 3, sources: ["both"], timing: "第3部第30關結束",
      description: "設定兩項前作分支旗標，開場也會登錄ライネック。第30關結束時仍須符合累計777回合以下。"}],
    producer: [0x390443, 0x39334d], consumer: 0x3fc0fc,
    conflicts: [], prerequisites: [], verification: "原版關卡分支的雙旗標及回合邊界"},
  {id: "mazinger-team", label: "マジンガー隊伍分配", category: "route", events: bits(0xc0),
    choices: {on: "マジンガーZ隊", off: "グレートマジンガー隊"},
    targets: [
      target(2, first, "怒りの魔神", "選擇加入第2部宇宙隊的隊伍。轉存至第3部時，另一隊會成為開場地上隊。"),
      target(3, firstInThird, "第3部開場", "選擇第2部宇宙隊的成果。第3部開場地上隊由另一隊登場。"),
    ]},
  {id: "aura-route", label: "聖戰士隱藏機體", category: "route", events: bits(0xc6),
    choices: {on: "ズワウス", off: "サーバイン"},
    targets: [
      target(2, first, "第2部開場轉存", "保留第1部的選擇供第3部使用。", {category: "carry"}),
      target(3, firstInThird, "第3部開場與隱藏機體事件",
        "兩條分支皆可取得シルキー＝マウ。這個選擇也會改變開場聖戰士隊伍。"),
    ]},
  {id: "ple", label: "エルピー＝プル", category: "role", events: bits(0xc8),
    targets: [
      target(2, first, "第2部開場及後續說得", "承接第1部的加入成果。原版會略過プルツー的說得事件，並將エルピー＝プル的成果轉存至第3部。"),
      target(3, firstInThird, "第3部暫存名冊與 Scene 5", "登錄エルピー＝プル與ドーベン・ウルフ。", puru),
    ],
    review: conflict([0xdb], "エルピー＝プル與プルツー的新設定須擇一。")},
  {id: "ple-two", label: "プルツー", category: "role", events: bits(0xdb),
    targets: [target(3, secondInThird, "第3部暫存名冊與 Scene 5", "登錄プルツー與キュベレイMk-II。", puru)],
    review: conflict([0xc8], "エルピー＝プル與プルツー的新設定須擇一。")},
  {id: "gp02", label: "GP-02Aサイサリス取得條件", category: "unit", events: bits(0xd7),
    targets: [
      target(2, first, "第2部開場轉存", "保留第1部的條件供第3部使用。", {category: "carry"}),
      target(3, firstInThird, "マーズ・アタック", "繼承雪山事件成果，仍須在「マーズ・アタック」以シロー完成指定擊墜。"),
    ]},
  {id: "gato", label: "ノイエ・ジール（ガトー）", category: "unit", events: bits(0xd5, 0xda),
    disableEvents: bits(0xda),
    targets: [target(3, ["both"], "ジオンの残光", "補足兩項前作條件。先通過「宇宙の道標」，再於「ジオンの残光」由クワトロ說得，下一回合由コウ說得。", gato)],
    review: conflict([0xd6], "ガトー與サイコガンダム的新設定須擇一。")},
  {id: "shazara", label: "アイザム・ザ・サード（シャザーラ）", category: "unit", events: bits(0xd8),
    targets: [target(3, secondInThird, "第3部 Scene 2-2", "承接第2部說得成果，使シャザーラ參與原版增援事件，後續依劇情離隊。", dangaioh)],
    review: conflict([0xd9], "シャザーラ與ダンガイオー追加武裝的新設定須擇一。")},
  {id: "zeong", label: "ジオング", category: "unit", events: bits(0xdd),
    targets: [target(3, secondInThird, "第3部 Scene 1 最終話", "承接第2部的擊墜成果，依原版劇情將ジオング登錄名冊。")]},
  {id: "kina-koron", label: "ジンギマークII（キナ／コロン）", category: "role", events: bits(0xdc),
    targets: [target(3, secondInThird, "第3部 Scene 1 與 Scene 3", "承接第2部說得成果，啟用兄妹的原版我方部署。")]},
  {id: "outer-route", label: "第2部 Scene 5 的 B 路線", category: "stage", events: bits(0xcd),
    targets: [target(2, first, "第2部 Scene 5", "選用原版 B 路線的三個關卡與對應通關獎勵。")]},
  {id: "tobikage", label: "飛影チーム提前登場", category: "route", events: bits(0xd2),
    targets: [target(2, first, "策謀の宙域", "黒獅子、鳳雷鷹、爆竜會在「策謀の宙域」開場登場。此關屬於 Scene 5 的 A 路線，選用 B 路線時不會發生。")]},
  {id: "gp02-defeated", label: "GP02 擊墜紀錄", category: "route", events: bits(0xc7),
    targets: [target(2, first, "悪夢、再来", "帶入第1部「強襲」的擊墜結果，使ガトー搭乘的 GP02 不在「悪夢、再来」增援。第3部的 GP-02A 取得前置另由雪山事件決定。")]},
]);

function availableHidden(part, source) {
  return HIDDEN_TRANSFERS.flatMap(option => option.targets
    .filter(target => target.part === part && target.sources.includes(source))
    .map(target => ({...option, ...target})));
}

function readHidden(data, option) {
  const enabled = option.events.filter(({offset, mask, active}) =>
    Boolean(data[offset] & mask) === active).length;
  if (enabled === option.events.length) return "on";
  return enabled ? "partial" : "off";
}

function hiddenConcern(data, option) {
  const review = option.review;
  return review?.part === option.part && readHidden(data, review) === "on" ? review.message : "";
}

function writeHidden(data, part, source, edits) {
  const options = new Map(availableHidden(part, source).map(option => [option.id, option]));
  const next = data.slice();
  const newlyEnabled = [];
  for (const [id, enabled] of Object.entries(edits)) {
    if (enabled === undefined) continue;
    const option = options.get(id);
    if (!option || typeof enabled !== "boolean") {
      throw new Compact2Error("FLAG_DEPENDENCY", "隱藏要素設定與本篇章或繼承來源不相容");
    }
    if (enabled && readHidden(data, option) !== "on") newlyEnabled.push(option);
    for (const {offset, mask, active} of enabled ? option.events : option.disableEvents ?? option.events) {
      next[offset] = enabled === active ? next[offset] | mask : next[offset] & ~mask;
    }
  }
  for (const option of newlyEnabled) {
    const concern = hiddenConcern(next, option);
    if (concern) throw new Compact2Error("FLAG_REVIEW", concern);
  }
  data.set(next);
}

// Listed in the native low-to-high 3-bit packing order.
const TRANSFER_PARTS = Object.freeze([
  { id: 0x13, label: "V-UPユニット" },
  { id: 0x11, label: "超合金ニューZ" },
  { id: 0x0d, label: "ハロ" },
  { id: 0x0c, label: "高性能レーダー" },
  { id: 0x07, label: "精神エナジー装置" },
]);

const TRANSFER_NUMBERS = Object.freeze({
  turns: Object.freeze({min: 0, max: 999, step: 1, label: "累計回合"}),
  funds: Object.freeze({min: 0, max: 5115000, step: 5000, label: "繼承資金"}),
  exp: Object.freeze({min: 0, max: 7500, step: 500, label: "額外起始 EXP"}),
  item: Object.freeze({min: 0, max: 7, step: 1}),
});

function check(ok, code, message) {
  if (!ok) throw new Compact2Error(code, message);
}

function number(value, {min, max, step, label}) {
  check(Number.isInteger(value) && value >= min && value <= max && (value - min) % step === 0,
    "FIELD_RANGE", `${label}須在 ${min.toLocaleString("en-US")}–${max.toLocaleString("en-US")} 內，每格 ${step.toLocaleString("en-US")}`);
  return value / step;
}

function checkSource(target, source) {
  check((target === 2 && source === "first") ||
    (target === 3 && ["first", "second", "both"].includes(source)),
  "INVALID_SOURCES", "繼承來源與選取的遊戲篇章不相容");
}

function decodeClearFields(clear, target) {
  const d = clear.data;
  check(d?.length === 9, "CLEAR_LAYOUT", "通關資料須為九位元組");
  const source = clear.part === 1 ? "first" : (d[4] & 0x80) ? "both" : "second";
  checkSource(target, source);
  const items = d[3] | ((d[4] & 0x7f) << 8);
  const funds = (((d[1] >> 2) | ((d[2] & 15) << 6))) * 5000;
  const baseFunds = target === 3 && source !== "both" ? 500000 : 0;
  const hiddenOptions = availableHidden(target, source);
  const states = hiddenOptions.map(option => [option.id, readHidden(d, option)]);
  return {
    source, turns: d[0] | ((d[1] & 3) << 8), funds, baseFunds,
    initialFunds: target === 3 ? funds + baseFunds : null,
    exp: (d[2] >> 4) * 500,
    items: TRANSFER_PARTS.map((_, i) => (items >> (i * 3)) & 7),
    hidden: Object.fromEntries(states.map(([id, state]) => [id, state === "on"])),
    hiddenStates: Object.fromEntries(states),
    hiddenConcerns: Object.fromEntries(hiddenOptions.map(option => [option.id, hiddenConcern(d, option)])),
  };
}

// Copy an imported record before touching the requested fields, including any unknown events.
function editClearFields(target, source, fields, existing = null) {
  checkSource(target, source);
  const first = source === "first";
  if (existing) {
    check(decodeClearFields(existing, target).source === source,
      "INVALID_SOURCES", "匯入紀錄的前作來源與選項不符");
  }
  const data = existing?.data.slice() ?? new Uint8Array(9);
  const turns = number(fields.turns, TRANSFER_NUMBERS.turns);
  const funds = number(fields.funds, TRANSFER_NUMBERS.funds);
  const exp = number(fields.exp, TRANSFER_NUMBERS.exp);
  check(fields.items?.length === 5, "FIELD_RANGE", "請設定五種強化零件");
  const items = fields.items.reduce((bits, count, i) =>
    bits | (number(count, {...TRANSFER_NUMBERS.item, label: TRANSFER_PARTS[i].label}) << (3 * i)), 0);
  data[0] = turns;
  data[1] = (turns >> 8) | (funds << 2);
  data[2] = (funds >> 6) | (exp << 4);
  data[3] = items;
  const sourceFlag = existing ? existing.data[4] & 0x80 : (source === "second" ? 0 : 0x80);
  data[4] = (items >> 8) | sourceFlag;
  writeHidden(data, target, source, fields.hidden ?? {});
  return { part: first ? 1 : 2, slot: existing?.slot ?? null, data };
}

async function buildCustomInheritedROM(input, { mode, sources, source, fields }) {
  const { part } = await identifyROM(input);
  check(["import", "edit", "custom"].includes(mode), "INVALID_MODE", "請選擇繼承模式");
  const imported = mode === "custom" ? null : selectClearForTarget(part, sources);
  if (mode === "import" && source !== undefined) {
    check(decodeClearFields(imported, part).source === source,
      "INVALID_SOURCES", "匯入紀錄的前作來源與選項不符");
  }
  const clear = mode === "import" ? imported : editClearFields(part, source, fields, imported);
  return embedTransferImage(input, buildTransferImage(clear));
}

function compactModName(name) {
  const match = /^(.*)(\.[^.]+)$/.exec(name);
  if (!match) return name + " (Mod)";
  const stem = match[1].replace(/ \(Mod(?: \d{14})?\)$/i, "");
  return stem + " (Mod)" + match[2];
}

globalThis.ixCompactModName = compactModName;

// Recognize previous COMPACT downloads so the room can generate a new name
// on a second pass. Only complete groups made by the existing room qualify.
globalThis.ixIdentifyCompactDownload = async (data, groups, expectedHash) => {
  const end = data.length - 2;
  if (u16(data, end) !== byteSum(data, end)) return false;
  const normalized = data.slice();
  const matches = (group, key) => group.every(patch => has(data, patch.o, hex(patch[key])));
  for (const group of Object.values(groups)) {
    if (matches(group, 'e')) continue;
    if (!matches(group, 'v')) return false;
    for (const {o, e} of group) normalized.set(hex(e), o);
  }
  put16(normalized, end, byteSum(normalized, end));
  return await digest(normalized) === expectedHash;
};

(() => {
  const room = document.getElementById('compact2-mod-tool');
  const field = name => document.getElementById('c2-' + name);
  const options = [...room.querySelectorAll('[data-c2-option]:not([data-c2-option="boost"])')];
  const transfer = field('transfer');
  const mode = field('mode');
  const source = field('source');
  const disclosures = [...field('transfer-settings').querySelectorAll('details'), field('transfer-settings')];
  const names = ['地上激動篇', '宇宙激震篇', '銀河決戰篇'];
  const sources = [null, null];
  const fileRevisions = [0, 0];
  const formatNumber = new Intl.NumberFormat('en-US').format;
  const numericKeys = ['turns', 'funds', 'exp'];
  const digits = formatNumber(TRANSFER_NUMBERS.funds.max).length;
  const counts = TRANSFER_PARTS.map(({label}, index) =>
    addNumber(field('parts'), 'part-' + (index + 1), {...TRANSFER_NUMBERS.item, label}));
  for (const key of numericKeys) addNumber(field('numbers'), key, TRANSFER_NUMBERS[key]);
  const hiddenCategories = [
    ['unit', '隱藏機體'], ['role', '隱藏角色與搭乘機體'], ['stage', '隱藏關卡'],
    ['route', '路線及劇情事件'], ['carry', '保留供第3部繼承'],
  ];
  const hiddenOutcomeOrder = ['gato', 'psyco', 'ple', 'ple-two', 'shazara', 'dangaioh'];
  const hiddenOutcomeLabels = {gato: 'ガトー（加入前置）', dangaioh: 'スパイラルナックル'};
  const hiddenOutcomeDescriptions = {
    gato: '滿足前作繼承條件。第3部先通過「宇宙の道標」，再於「ジオンの残光」由クワトロ說得，下一回合由コウ說得。',
    psyco: '第3部開場取得サイコガンダム。',
    ple: '第3部依劇情將エルピー＝プル與ドーベン・ウルフ轉為我方。',
    'ple-two': '第3部依劇情將プルツー與キュベレイMk-II轉為我方。',
    shazara: '第3部 Scene 2-2 由シャザーラ駕駛アイザム・ザ・サード增援，之後依劇情離隊。',
    dangaioh: '第3部開場為ダンガイオー追加武裝スパイラルナックル。',
  };
  const hiddenEdits = new Map();
  const hiddenControls = new Map();
  const hiddenSelections = [];
  let hiddenKey = '';
  let game = null;
  let romRevision = 0;
  let revision = 0;
  let objectURL;
  let error = '';
  let busy = false;

  function readNumber(input) {
    if (!/^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(input.value)) return NaN;
    const value = Number(input.value.replaceAll(',', ''));
    return Number.isSafeInteger(value) ? value : NaN;
  }

  function addNumber(parent, id, {label, min, max}) {
    const row = Object.assign(document.createElement('div'), {className: 'c2-number-field'});
    const box = Object.assign(document.createElement('div'), {className: 'ix-number c2-number'});
    const actions = Object.assign(document.createElement('div'), {className: 'ix-number-actions c2-number-actions'});
    const input = Object.assign(document.createElement('input'), {
      type: 'text', inputMode: 'numeric', id: 'c2-' + id, value: formatNumber(min), autocomplete: 'off',
    });
    const title = Object.assign(document.createElement('label'), {htmlFor: input.id, textContent: label});
    box.style.setProperty('--c2-digits', digits);
    for (const [caption, value] of [['MAX', max], ['MIN', min]]) {
      const button = Object.assign(document.createElement('button'), {type: 'button', textContent: caption});
      button.setAttribute('aria-label', caption + ' ' + label);
      button.addEventListener('click', () => {
        input.value = formatNumber(value);
        numberChanged();
      });
      actions.append(button);
    }
    input.addEventListener('input', numberChanged);
    input.addEventListener('blur', () => {
      const value = readNumber(input);
      if (!Number.isNaN(value)) input.value = formatNumber(value);
    });
    box.append(input, actions);
    row.append(title, box);
    parent.append(row);
    return input;
  }

  function numberChanged() {
    preserveViewport(() => { invalidate(); refresh(); });
  }

  function preserveViewport(update) {
    const x = window.scrollX;
    const y = window.scrollY;
    update();
    const root = document.scrollingElement;
    const limit = Math.max(0, root.scrollHeight - root.clientHeight);
    const nextY = Math.min(y, limit);
    if (window.scrollX !== x || window.scrollY !== nextY) {
      window.scrollTo({left: x, top: nextY, behavior: 'instant'});
    }
  }

  for (const disclosure of disclosures) {
    disclosure.querySelector('summary').addEventListener('click', event => {
      event.preventDefault();
      preserveViewport(() => { disclosure.open = !disclosure.open; });
    });
  }

  for (const [id, enabled] of [['hidden-all', true], ['hidden-none', false]]) {
    field(id)?.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      preserveViewport(() => {
        const routeB = hiddenControls.get('outer-route')?.input.checked;
        const favoursRouteA = hiddenControls.has('tobikage') && !routeB;
        const changed = [...hiddenControls.values()].filter(({input, option}) =>
          !input.matches(':disabled') && (!enabled || option.review?.part !== option.part) &&
          (!enabled || !(routeB && option.id === 'tobikage') &&
            !(favoursRouteA && option.id === 'outer-route')) &&
          (input.checked !== enabled || input.indeterminate));
        if (!changed.length) return;
        changed.forEach(({option}) => setHiddenCheckbox(option.id, enabled));
        invalidate();
        refresh();
      });
    });
  }

  function invalidate() {
    revision++;
    field('results').hidden = true;
    field('download').removeAttribute('href');
    if (objectURL) URL.revokeObjectURL(objectURL);
    objectURL = undefined;
  }

  function sourceFiles() {
    const kind = source.value;
    const useFirst = kind !== 'second';
    const useSecond = kind !== 'first';
    for (const index of [0, 1]) {
      if ((index === 0 ? useFirst : useSecond) && sources[index]?.error) {
        throw sources[index].error;
      }
    }
    return {
      part1: useFirst ? sources[0]?.data : undefined,
      part2: useSecond ? sources[1]?.data : undefined,
      slot1: Number(field('slot1').value) || undefined,
      slot2: Number(field('slot2').value) || undefined,
    };
  }

  function importedClear(files = sourceFiles()) {
    if (!(source.value === 'first' ? files.part1 : files.part2)) {
      throw Error(source.value === 'first' ? '請選擇第1部通關 SRAM。' : '請選擇第2部通關 SRAM。');
    }
    const clear = selectClearForTarget(game.info.part, files);
    const values = decodeClearFields(clear, game.info.part);
    if (values.source !== source.value) {
      throw Error(values.source === 'both'
        ? '此第2部紀錄已繼承第1部。請選擇「第1部＋第2部」。'
        : '請選擇已繼承第1部的第2部通關紀錄。');
    }
    return clear;
  }

  function fill(values = {}, originalClear = null) {
    for (const key of numericKeys) field(key).value = formatNumber(values[key] ?? TRANSFER_NUMBERS[key].min);
    counts.forEach((input, index) => {
      input.value = formatNumber(values.items?.[index] ?? TRANSFER_NUMBERS.item.min);
    });
    hiddenEdits.clear();
    const part = game?.info.part;
    let states = values.hiddenStates;
    if (!states && part > 1) {
      const initial = editClearFields(part, source.value, {
        turns: TRANSFER_NUMBERS.turns.min, funds: TRANSFER_NUMBERS.funds.min,
        exp: TRANSFER_NUMBERS.exp.min, items: counts.map(() => TRANSFER_NUMBERS.item.min),
      });
      states = decodeClearFields(initial, part).hiddenStates;
    }
    updateHidden(states ?? {}, values.hiddenConcerns ?? {}, originalClear);
  }

  function updateHidden(states, concerns, originalClear) {
    const key = game ? game.info.part + '/' + source.value : '';
    if (key !== hiddenKey) {
      hiddenKey = key;
      hiddenControls.clear();
      hiddenSelections.length = 0;
      const contents = field('hidden-options');
      contents.replaceChildren();
      const options = game ? availableHidden(game.info.part, source.value) : [];
      for (const [category, title] of hiddenCategories) {
        const matching = options.filter(option => option.category === category);
        if (!matching.length) continue;
        const group = document.createElement('fieldset');
        group.className = 'c2-event-group';
        const legend = document.createElement('legend');
        legend.textContent = title;
        group.append(legend);
        const rendered = new Set();
        for (const option of matching) {
          if (option.group) {
            if (rendered.has(option.group.id)) continue;
            rendered.add(option.group.id);
            const members = matching.filter(item => item.group?.id === option.group.id);
            const title = members.length === 1 ? members[0].label :
              option.group.id === 'puru' ? 'プル／プルツー' : option.group.title;
            addHiddenSelection(group, 'group-' + option.group.id, title, members);
            continue;
          }
          if (option.choices) {
            addHiddenSelection(group, option.id, option.label, [option], option.choices);
            continue;
          }
          const label = document.createElement('label');
          label.className = 'c2-inline';
          const input = document.createElement('input');
          input.type = 'checkbox';
          input.id = 'c2-event-' + option.id;
          const description = document.createElement('small');
          description.id = input.id + '-description';
          input.setAttribute('aria-describedby', description.id);
          label.append(input, document.createTextNode(option.label));
          group.append(label, description);
          hiddenControls.set(option.id, {input, description, option, concern: ''});
          input.addEventListener('change', () => {
            setHiddenCheckbox(option.id, input.checked);
            invalidate();
            refresh();
          });
        }
        contents.append(group);
      }
    }
    const readOnly = mode.value === 'import';
    for (const [id, control] of hiddenControls) {
      control.input.disabled = readOnly;
      control.concern = concerns[id] ?? '';
      resetHiddenControl(id, states[id] ?? 'off');
    }
    for (const selection of hiddenSelections) selection.reset(states, originalClear);
    field('hidden-actions').hidden = readOnly;
    field('hidden').hidden = (!hiddenControls.size && !hiddenSelections.length) || (readOnly && !originalClear);
  }

  function addHiddenSelection(container, id, title, members, choices) {
    const label = document.createElement('label');
    const input = document.createElement('select');
    const description = document.createElement('small');
    const outcomes = new Map();
    let original;
    let originalGlemySurvived = false;
    label.className = 'c2-event-choice';
    input.classList.add('ix-result-select');
    input.id = 'c2-event-' + id;
    description.id = input.id + '-description';
    input.setAttribute('aria-describedby', description.id);
    description.setAttribute('aria-live', 'polite');
    if (choices) {
      const mazinger = id === 'mazinger-team';
      if (mazinger) title += '（宇宙隊）';
      for (const value of mazinger ? ['on', 'off'] : ['off', 'on']) {
        const name = choices[value];
        const result = mazinger
          ? game.info.part === 2
            ? '第2部「怒りの魔神」由' + name + '加入宇宙隊。'
            : '繼承的宇宙隊為' + name + '，第3部開場地上隊為' +
              choices[value === 'on' ? 'off' : 'on'] + '。'
          : game.info.part === 2
            ? '轉存' + name + '的分支，供第3部繼承。'
            : '影響開場聖戰士隊伍，於「海と大地を貫いたとき」取得' + name + '及シルキー＝マウ。';
        outcomes.set(value, {name, result});
      }
    } else {
      const single = members.length === 1;
      outcomes.set('none', {
        name: single ? '未達成' : '皆未達成',
        result: single ? '不帶入此項前作成果。' : '不帶入上述前作成果。',
      });
      for (const key of hiddenOutcomeOrder) {
        const member = members.find(option => option.id === key);
        if (member) outcomes.set(key, {
          name: hiddenOutcomeLabels[key] ?? member.label,
          result: hiddenOutcomeDescriptions[key],
        });
      }
    }
    label.append(document.createTextNode(title), input);
    container.append(label, description);
    const describe = () => {
      const keepsGlemy = originalGlemySurvived && input.value !== 'gato';
      description.textContent = input.selectedOptions[0].dataset.result +
        (keepsGlemy ? '保留原紀錄中的グレミー生存事件。' : '');
    };
    hiddenSelections.push({reset(states, originalClear) {
      const hasOriginal = originalClear !== null;
      // The Gato dropdown can clear DA and D6. Both actions preserve the independent D5 bit.
      originalGlemySurvived = id === 'group-gato' && Boolean(originalClear?.data[7] & 0x20);
      const active = [...outcomes.keys()].filter(key => states[key] === 'on');
      const partial = members.filter(member => states[member.id] === 'partial');
      const special = active.length > 1 || partial.length > 0;
      const initial = choices ? (states[id] === 'on' ? 'on' : 'off') :
        special ? '' : active[0] ?? 'none';
      original = hasOriginal ? initial : undefined;
      input.disabled = mode.value === 'import';
      input.replaceChildren();
      const add = (value, {name, result}) => {
        const option = new Option(name + (value === original ? '（原紀錄）' : ''), value);
        option.dataset.result = result;
        input.add(option);
      };
      if (hasOriginal && special) {
        const names = active.map(key => outcomes.get(key).name)
          .concat(partial.map(({id, label}) => (id === 'gato' ? 'ガトー' : label) + '（部分條件）'));
        add('', {
          name: partial.length ? (active.length ? '成果與部分條件' : '部分條件') : '共存成果',
          result: '依原紀錄保留' + names.join('、') + '。',
        });
      }
      for (const [value, outcome] of outcomes) {
        if (!input.disabled || value === initial) add(value, outcome);
      }
      input.value = initial;
      if (input.selectedOptions.length) describe();
    }});
    input.addEventListener('change', () => {
      for (const {id} of members) {
        if (input.value === original) hiddenEdits.delete(id);
        else hiddenEdits.set(id, choices ? input.value === 'on' : input.value === id);
      }
      describe();
      invalidate();
      refresh();
    });
  }

  function resetHiddenControl(id, state) {
    const {input, description, option, concern} = hiddenControls.get(id);
    input.checked = state === 'on';
    input.indeterminate = state === 'partial';
    const partial = input.indeterminate ? '原紀錄只符合部分條件。' : '';
    description.textContent = [option.description, partial, concern].filter(Boolean).join(' ');
  }

  function setHiddenCheckbox(id, enabled) {
    hiddenEdits.set(id, enabled);
    resetHiddenControl(id, enabled ? 'on' : 'off');
  }

  function resetFields() {
    if (game && transfer.checked && mode.value !== 'custom') {
      try {
        const clear = importedClear();
        fill(decodeClearFields(clear, game.info.part), clear);
        return;
      } catch { /* Refresh displays the source error. */ }
    }
    fill();
  }

  function prepareTransfer() {
    const direct = mode.value === 'custom';
    const files = direct ? undefined : sourceFiles();
    const imported = direct ? null : importedClear(files);
    const fields = {
      turns: readNumber(field('turns')),
      funds: readNumber(field('funds')),
      exp: readNumber(field('exp')),
      items: counts.map(readNumber),
      hidden: Object.fromEntries(hiddenEdits),
    };
    if (mode.value !== 'import') editClearFields(game.info.part, source.value, fields, imported);
    return {mode: mode.value, source: source.value, sources: files, fields};
  }

  function refresh() {
    const part = game?.info.part ?? 0;
    const active = part > 1 && transfer.checked;
    const custom = mode.value === 'custom';
    field('transfer-row').hidden = part < 2;
    field('settings').hidden = part < 2;
    field('sram').hidden = custom;
    field('file1-label').hidden = source.value === 'second';
    field('file2-label').hidden = source.value === 'first';
    field('source-note').hidden = custom || source.value !== 'both';
    field('synthetic-note').hidden = !custom || source.value !== 'both';
    field('custom').hidden = mode.value === 'import';
    let problem = error;
    if (active && !problem) {
      try { prepareTransfer(); }
      catch (failure) { problem = failure.message; }
    }
    field('errors').textContent = problem;
    field('errors').hidden = !problem;
    const selected = options.some(option => option.checked) || active;
    field('apply').disabled = busy || !game || !selected || Boolean(problem);
    field('status').textContent = busy ? '正在處理…' :
      !game ? '請選取遊戲檔案。' : selected ? '請確認要套用的項目。' : '請選取改造項目。';
  }

  function reset() {
    game = null;
    busy = false;
    error = '';
    options.forEach(input => { input.checked = false; });
    transfer.checked = false;
    disclosures.forEach(disclosure => { disclosure.open = false; });
    mode.value = 'custom';
    source.replaceChildren(new Option('第1部', 'first'));
    for (const index of [0, 1]) {
      fileRevisions[index]++;
      sources[index] = null;
      field('file' + (index + 1)).value = '';
      const select = field('slot' + (index + 1));
      select.replaceChildren();
      select.hidden = true;
    }
    fill();
    invalidate();
    refresh();
  }

  field('rom').addEventListener('change', async event => {
    const file = event.target.files[0];
    const request = ++romRevision;
    reset();
    field('rom-info').textContent = file ? '正在辨識…' : '尚未選取';
    if (!file) return;
    try {
      if (file.size !== 0x400000) throw Error('請選擇支援的 4 MiB COMPACT 2 日版遊戲檔案。');
      const data = new Uint8Array(await file.arrayBuffer());
      const info = await identifyROM(data);
      if (request !== romRevision) return;
      game = {data, info, name: file.name};
      const installed = [...info.basicMods, ...(info.optimized ? ['optimize'] : [])]
        .filter(id => !['boost', 'unit', 'weapon'].includes(id)).map(id => field(id).textContent);
      const freeUnit = info.basicMods.includes('unit');
      const freeWeapon = info.basicMods.includes('weapon');
      if (freeUnit || freeWeapon) {
        installed.push(field('free').textContent + (freeUnit && freeWeapon ? '' : freeUnit ? '（僅機體）' : '（僅武器）'));
      }
      if (info.embedded) installed.push('資料繼承');
      field('rom-info').textContent = `第${info.part}部：${names[info.part - 1]}・${installed.length ? '已套用 ' + installed.join('、') : (info.basicMods.length ? '已改造' : '原版')}`;
      if (info.part === 3) {
        source.add(new Option('第2部', 'second'));
        source.add(new Option('第1部＋第2部', 'both'));
        source.value = 'both';
      }
      resetFields();
    } catch (failure) {
      if (request !== romRevision) return;
      field('rom-info').textContent = '辨識失敗';
      error = failure.message;
    }
    refresh();
  });

  for (const index of [0, 1]) {
    const part = index + 1;
    const select = field('slot' + part);
    field('file' + part).addEventListener('change', async event => {
      const file = event.target.files[0];
      const request = ++fileRevisions[index];
      sources[index] = null;
      select.replaceChildren();
      select.hidden = true;
      invalidate();
      refresh();
      if (file) {
        try {
          if (file.size !== 0x8000) throw Error('請選擇完整 32 KiB 的通關 SRAM。');
          const data = new Uint8Array(await file.arrayBuffer());
          if (request !== fileRevisions[index]) return;
          const info = identifySRAM(data);
          if (info.part !== part) throw Error(`此 SRAM 屬於第${info.part}部，請放入對應欄位。`);
          const slots = info.slots.filter(slot => slot.cleared);
          if (!slots.length) throw Error(`第${part}部 SRAM 沒有有效通關紀錄。`);
          for (const {slot} of slots) select.add(new Option(`通關紀錄 ${slot}`, slot));
          select.hidden = false;
          sources[index] = {data};
        } catch (failure) {
          if (request !== fileRevisions[index]) return;
          sources[index] = {error: failure};
        }
      }
      resetFields();
      refresh();
    });
    select.addEventListener('change', () => { invalidate(); resetFields(); refresh(); });
  }

  for (const input of [mode, source]) {
    input.addEventListener('change', () => preserveViewport(() => {
      invalidate();
      resetFields();
      refresh();
    }));
  }
  for (const input of [...options, transfer]) {
    input.addEventListener('change', () => {
      if (input === transfer && transfer.checked && mode.value !== 'custom') resetFields();
      invalidate();
      refresh();
    });
  }
  field('all').addEventListener('click', () => {
    options.forEach(input => { input.checked = true; });
    invalidate();
    refresh();
  });
  field('none').addEventListener('click', () => {
    options.forEach(input => { input.checked = false; });
    transfer.checked = false;
    invalidate();
    refresh();
  });

  field('apply').addEventListener('click', async () => {
    if (field('apply').disabled) return;
    invalidate();
    const request = revision;
    const rom = romRevision;
    const {data, name} = game;
    const selected = options.filter(input => input.checked).flatMap(input => {
      const id = input.dataset.c2Option;
      return id === 'free' ? ['unit', 'weapon'] : [id];
    });
    let applied = false;
    try {
      const inheritance = transfer.checked ? prepareTransfer() : null;
      busy = true;
      refresh();
      let result = await applyBasicMods(data, selected.filter(id => id !== 'optimize'));
      if (selected.includes('optimize')) result = await applyProtagonistOptimization(result);
      if (inheritance) result = await buildCustomInheritedROM(result, inheritance);
      if (request !== revision) return;
      objectURL = URL.createObjectURL(new Blob([result], {type: 'application/octet-stream'}));
      const link = field('download');
      link.href = objectURL;
      link.download = compactModName(name);
      field('results').hidden = false;
      globalThis.IxUI.showResult(field('results'));
      applied = true;
    } catch (failure) {
      if (request === revision) error = failure.message;
    } finally {
      if (rom === romRevision) {
        busy = false;
        refresh();
        if (applied) field('status').textContent = '改造完成。';
      }
    }
  });

  const drawer = document.getElementById('game-drawer');
  const nav = document.createElement('button');
  Object.assign(nav, {type: 'button', className: 'room-button', id: 'compact2-mod-open',
    textContent: 'COMPACT 2 檔案改造室'});
  document.getElementById('compact-mod-open').after(nav);
  drawer.addEventListener('click', event => {
    const button = event.target.closest('.room-button');
    if (!button) return;
    room.hidden = button !== nav;
    if (room.hidden) return;
    document.querySelectorAll('body>header,body>main,#guide-room,#compact-mod-tool,#senkaiden-guide-room,#ws-tool,#yaiba-room,#yaiba-mod-room')
      .forEach(section => { section.hidden = true; });
    drawer.querySelectorAll('[aria-current]').forEach(item => item.removeAttribute('aria-current'));
    nav.setAttribute('aria-current', 'page');
    document.body.classList.remove('drawer-open');
    document.getElementById('mobile-menu-toggle')?.setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
  });
})();

})();

IxUI.register();
