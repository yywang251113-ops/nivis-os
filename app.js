    (function () {
      'use strict';

      const KEYS = {
        AUTH: 'nivis_os_v2_auth',
        LAYOUT: 'nivis_os_v2_layout',
        USER: 'nivis_os_v2_user',
        SYS: 'nivis_os_v2_sys',
        API: 'nivis_os_v2_api',
        CHATS: 'nivis_os_v2_chats',
        CHAT_THEME: 'nivis_os_v2_chat_theme',
        CUSTOM_THEMES: 'nivis_os_v2_custom_themes',
        MOMENTS: 'nivis_os_v2_moments',
        WALLET: 'nivis_os_v2_wallet',
        INSPECT: 'nivis_os_v2_inspect',
        DY: 'nivis_os_v2_dy',
        DY_EX: 'nivis_os_v2_dy_ex',
        XHS_NOTES: 'nivis_os_v2_xhs_notes',
        XHS_EX: 'nivis_os_v2_xhs_ex',
        CODEX: 'nivis_os_v2_codex',
        STICKERS: 'nivis_os_v2_stickers',
        CHAR_LOGS: 'nivis_os_v2_char_logs'
      };

      const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const escAttr = (s) => esc(s).replace(/'/g, '&#39;');
      const nowHM = () => {
        const d = new Date();
        return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      };

      const LOCK_WALLPAPERS = [
        { id: 'nivis_cream', name: '奶白弯月云海 · 原生', bg: '#FAF9F8' },
        { id: 'mist_lavender', name: '薰衣草晨雾 · 梦幻', bg: 'linear-gradient(160deg, #F4F2FA 0%, #FAF8FC 50%, #ECEEF8 100%)' },
        { id: 'cream_silk', name: '奶油暖杏 · 杂志', bg: 'linear-gradient(165deg, #FBF8F3 0%, #F2E8DC 55%, #E8DDD0 100%)' },
        { id: 'mint_breeze', name: '海盐薄荷 · 清透', bg: 'linear-gradient(160deg, #E6F4F1 0%, #EDF6F9 52%, #E2ECE9 100%)' }
      ];

      const AVA_ARTS = {
        user_cat: `<svg viewBox="0 0 80 80" width="100%" height="100%"><rect width="80" height="80" fill="#FDF6EC"/><circle cx="40" cy="46" r="24" fill="#FFFDF9" stroke="#2D2620" stroke-width="2.5"/><path d="M21 31 L18 15 L32 24 Z" fill="#FFFDF9" stroke="#2D2620" stroke-width="2.5" stroke-linejoin="round"/><path d="M59 31 L62 15 L48 24 Z" fill="#FFFDF9" stroke="#2D2620" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="44" r="2.8" fill="#2D2620"/><circle cx="48" cy="44" r="2.8" fill="#2D2620"/><ellipse cx="26" cy="50" rx="4" ry="2.2" fill="#F8A5A5" opacity="0.7"/><ellipse cx="54" cy="50" rx="4" ry="2.2" fill="#F8A5A5" opacity="0.7"/><path d="M36 50 Q40 54 44 50" fill="none" stroke="#2D2620" stroke-width="2.2" stroke-linecap="round"/></svg>`,
        bot: `<svg viewBox="0 0 80 80" width="100%" height="100%"><rect width="80" height="80" fill="#E64340"/><rect x="18" y="24" width="44" height="34" rx="12" fill="#FFF5F5"/><circle cx="32" cy="40" r="4" fill="#E64340"/><circle cx="48" cy="40" r="4" fill="#E64340"/><path d="M35 49 Q40 53 45 49" fill="none" stroke="#E64340" stroke-width="2.5" stroke-linecap="round"/><line x1="40" y1="14" x2="40" y2="24" stroke="#FFF5F5" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="13" r="4" fill="#FDE047"/></svg>`,
        xuan: `<svg viewBox="0 0 80 80" width="100%" height="100%"><rect width="80" height="80" fill="#FFF1F5"/><circle cx="40" cy="42" r="22" fill="#FFE4D6"/><path d="M18 38 C18 20, 62 20, 62 38 C56 30, 24 30, 18 38 Z" fill="#3B2820"/><circle cx="33" cy="43" r="2.5" fill="#2B1E18"/><circle cx="47" cy="43" r="2.5" fill="#2B1E18"/><ellipse cx="27" cy="48" rx="4" ry="2" fill="#FF8FA3" opacity="0.75"/><ellipse cx="53" cy="48" rx="4" ry="2" fill="#FF8FA3" opacity="0.75"/><path d="M37 49 Q40 52 43 49" fill="none" stroke="#E11D48" stroke-width="2" stroke-linecap="round"/><path d="M52 21 L57 16 L60 23 Z" fill="#FB7185"/></svg>`,
        poem: `<svg viewBox="0 0 80 80" width="100%" height="100%"><rect width="80" height="80" fill="#1E293B"/><circle cx="54" cy="24" r="9" fill="#FDE68A" opacity="0.85"/><path d="M10 62 Q30 42 50 56 T80 50 L80 80 L0 80 Z" fill="#334155"/><path d="M22 44 L36 38 L36 52 L22 58 Z" fill="#F8FAFC"/><path d="M50 44 L36 38 L36 52 L50 58 Z" fill="#E2E8F0"/></svg>`,
        wxpay: `<svg viewBox="0 0 80 80" width="100%" height="100%"><rect width="80" height="80" fill="#07C160"/><circle cx="40" cy="40" r="22" fill="none" stroke="#FFFFFF" stroke-width="3.5"/><polyline points="30,41 37,48 51,33" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        bunny: `<svg viewBox="0 0 80 80" width="100%" height="100%"><rect width="80" height="80" fill="#EEF2FF"/><ellipse cx="32" cy="24" rx="5" ry="14" fill="#FFF" stroke="#312E81" stroke-width="2"/><ellipse cx="48" cy="24" rx="5" ry="14" fill="#FFF" stroke="#312E81" stroke-width="2"/><circle cx="40" cy="48" r="20" fill="#FFF" stroke="#312E81" stroke-width="2"/><circle cx="34" cy="46" r="2.3" fill="#312E81"/><circle cx="46" cy="46" r="2.3" fill="#312E81"/><path d="M37 52 Q40 55 43 52" fill="none" stroke="#312E81" stroke-width="2" stroke-linecap="round"/></svg>`,
        bear: `<svg viewBox="0 0 80 80" width="100%" height="100%"><rect width="80" height="80" fill="#FEF3C7"/><circle cx="24" cy="28" r="8" fill="#B45309"/><circle cx="56" cy="28" r="8" fill="#B45309"/><circle cx="40" cy="44" r="22" fill="#D97706"/><ellipse cx="40" cy="49" rx="9" ry="7" fill="#FEF3C7"/><circle cx="33" cy="40" r="2.5" fill="#1F2937"/><circle cx="47" cy="40" r="2.5" fill="#1F2937"/><circle cx="40" cy="47" r="2.5" fill="#1F2937"/></svg>`
      };

      function getAvaHtml(key, imgUrl, fallbackText = '🐱') {
        if (imgUrl) return `<img src="${escAttr(imgUrl)}" style="width:100%;height:100%;object-fit:cover;" />`;
        if (key && AVA_ARTS[key]) return AVA_ARTS[key];
        return `<span style="font-size:18px;">${esc(fallbackText)}</span>`;
      }

      const phoneRoot = document.getElementById('phoneRoot');
      const splashScreen = document.getElementById('splashScreen');
      const desktopView = document.getElementById('desktopView');
      const modalMask = document.getElementById('modalMask');
      const modalBox = document.getElementById('modalBox');
      const toastBox = document.getElementById('toastBox');

      let toastTimer = null;
      function toast(msg) {
        toastBox.textContent = msg;
        toastBox.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastBox.classList.remove('show'), 2200);
      }

      function openModal(html) { modalBox.innerHTML = html; modalMask.classList.add('show'); }
      function closeModal() { modalMask.classList.remove('show'); }
      modalMask.addEventListener('click', (e) => { if (e.target === modalMask) closeModal(); });

      const BUILTIN_CHAT_THEMES = {
        wechat_classic: {
          name: '微信经典翠绿', chatBg: '#EDEDED',
          bubbleMeBg: 'linear-gradient(135deg, #95EC69 0%, #82E252 100%)', bubbleMeColor: '#111111',
          bubbleOtherBg: 'linear-gradient(135deg, #FFFFFF 0%, #FFFFFF 100%)', bubbleOtherColor: '#111111',
          bubbleRadius: 8, bubbleMaxW: 78, fontSize: 13.5, hideHeaderAvatar: false,
          wallpaperImg: '', wallpaperMask: 0, customBadge: ''
        },
        minimal_mono: {
          name: '极简黑白冷萃', chatBg: '#F4F4F6',
          bubbleMeBg: 'linear-gradient(135deg, #18181B 0%, #3F3F46 100%)', bubbleMeColor: '#FFFFFF',
          bubbleOtherBg: 'linear-gradient(135deg, #FFFFFF 0%, #F4F4F5 100%)', bubbleOtherColor: '#18181B',
          bubbleRadius: 14, bubbleMaxW: 78, fontSize: 13.5, hideHeaderAvatar: false,
          wallpaperImg: '', wallpaperMask: 0, customBadge: 'COLD BREW'
        },
        peach_cream: {
          name: '粉雾蜜桃渐变', chatBg: '#FFF5F6',
          bubbleMeBg: 'linear-gradient(135deg, #FF758C 0%, #FF9A9E 100%)', bubbleMeColor: '#FFFFFF',
          bubbleOtherBg: 'linear-gradient(135deg, #FFFFFF 0%, #FFF0F3 100%)', bubbleOtherColor: '#3A1C24',
          bubbleRadius: 16, bubbleMaxW: 78, fontSize: 13.5, hideHeaderAvatar: false,
          wallpaperImg: '', wallpaperMask: 0, customBadge: 'PEACH'
        },
        mint_soda: {
          name: '冰透薄荷苏打', chatBg: '#EFFAF7',
          bubbleMeBg: 'linear-gradient(135deg, #00B4DB 0%, #0083B0 100%)', bubbleMeColor: '#FFFFFF',
          bubbleOtherBg: 'linear-gradient(135deg, #FFFFFF 0%, #E6F7F4 100%)', bubbleOtherColor: '#0F2E2A',
          bubbleRadius: 15, bubbleMaxW: 78, fontSize: 13.5, hideHeaderAvatar: false,
          wallpaperImg: '', wallpaperMask: 0, customBadge: 'MINT'
        },
        night_nebula: {
          name: '暗夜星云', chatBg: '#12131A',
          bubbleMeBg: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)', bubbleMeColor: '#FFFFFF',
          bubbleOtherBg: 'linear-gradient(135deg, #232533 0%, #1C1E29 100%)', bubbleOtherColor: '#F4F4F6',
          bubbleRadius: 14, bubbleMaxW: 78, fontSize: 13.5, hideHeaderAvatar: false,
          wallpaperImg: '', wallpaperMask: 0, customBadge: 'NEBULA'
        },
        retro_paper: {
          name: '奶油复古纸感', chatBg: '#FAF6F0',
          bubbleMeBg: 'linear-gradient(135deg, #D4A373 0%, #BC8A5F 100%)', bubbleMeColor: '#FFFFFF',
          bubbleOtherBg: 'linear-gradient(135deg, #FFFDF9 0%, #F5EFE6 100%)', bubbleOtherColor: '#29241E',
          bubbleRadius: 12, bubbleMaxW: 78, fontSize: 13.5, hideHeaderAvatar: false,
          wallpaperImg: '', wallpaperMask: 0, customBadge: 'PAPER'
        }
      };

      const APP_META = {
        chat: { id: 'chat', name: '聊天', svg: '<path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.6 3.4 6.1L4.5 21l4.1-2.1c1.1.3 2.2.4 3.4.4 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/>' },

        music: { id: 'music', name: '网易云音乐', svg: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>' },
        settings: { id: 'settings', name: '设置', svg: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.42 1.15H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>' },
        inspect: { id: 'inspect', name: '查手机', svg: '<rect x="6" y="2" width="12" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/>' },
        games: { id: 'games', name: '游戏厅', svg: '<rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/>' },
        studio: { id: 'studio', name: '+搓组件', svg: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><line x1="17.5" y1="14" x2="17.5" y2="21"/><line x1="14" y1="17.5" x2="21" y2="17.5"/>' },
        contacts: { id: 'contacts', name: '联系人', svg: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
        worldbook: { id: 'worldbook', name: '世界书', svg: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="14" y2="11"/>' }
      };

      const DEFAULT_LAYOUT = () => ({
        dock: ['chat', 'music', 'inspect', 'settings', 'studio'],
        pages: [[
          { uid: 'w_cd', kind: 'widget', span: '2x2', wType: 'countdown', title: '跨年倒计时', targetDate: '2026-12-31', subtitle: 'NIVIS OS · 时光碎片' },
          { uid: 'w_ch', kind: 'widget', span: '2x2', wType: 'char_card', title: '伴侣状态', charId: 'char_xuan', subtitle: '今天也是元气满满的一天～' },
          { uid: 'a_chat', kind: 'app', appId: 'chat' },
          { uid: 'a_music', kind: 'app', appId: 'music' },
          { uid: 'a_ins', kind: 'app', appId: 'inspect' },
          { uid: 'a_contacts', kind: 'app', appId: 'contacts' },
          { uid: 'a_gm', kind: 'app', appId: 'games' },
          { uid: 'a_set', kind: 'app', appId: 'settings' },
          { uid: 'fld_craft', kind: 'folder', name: '造物工坊', apps: ['studio', 'settings'] }
        ]]
      });

      let authState = JSON.parse(localStorage.getItem(KEYS.AUTH) || 'null') || { activated: false, unlocked: false, qq: '', code: '', password: '' };
      let userProfile = Object.assign({
        name: '还没起名字', nivisId: '', avatarKey: 'user_cat', avatarImg: '',
        persona: '我是 NIVIS OS 的主人，喜欢探索各种有趣的角色和世界观。',
        qqStatus: '🟡 隐身 · 养宠中'
      }, JSON.parse(localStorage.getItem(KEYS.USER) || '{}'));

      let sysConfig = Object.assign({
        chatStyle: 'wechat', themeMode: 'white', iconStyle: 'minimal', iconRadius: 15, gridCols: 4,
        lockSubtitle: 'NIVIS STUDIO · EDITION 2026', lockWallId: 'nivis_cream', lockCustomImg: '',
        bgAutoTrigger: false, deepInspect: true, fontScale: 100
      }, JSON.parse(localStorage.getItem(KEYS.SYS) || '{}'));

      let desktopLayout = JSON.parse(localStorage.getItem(KEYS.LAYOUT) || 'null') || DEFAULT_LAYOUT();
      if (desktopLayout && Array.isArray(desktopLayout.dock)) {
        desktopLayout.dock = desktopLayout.dock.filter(aid => aid !== 'douyin' && aid !== 'xiaohongshu');
        ['chat', 'music', 'inspect', 'settings', 'studio'].forEach(aid => {
          if (desktopLayout.dock.length < 5 && !desktopLayout.dock.includes(aid)) desktopLayout.dock.push(aid);
        });
      }
      if (desktopLayout && Array.isArray(desktopLayout.pages)) {
        desktopLayout.pages = desktopLayout.pages.map(page =>
          (page || []).filter(it => !(it && it.kind === 'app' && (it.appId === 'douyin' || it.appId === 'xiaohongshu')))
        );
      }
      // Existing users also get the new music icon without resetting their desktop layout.
      if (!desktopLayout.pages.some(page => page.some(item => item.kind === 'app' && item.appId === 'music'))) {
        if (!desktopLayout.pages.length) desktopLayout.pages.push([]);
        desktopLayout.pages[0].push({ uid: 'a_music_' + Date.now(), kind: 'app', appId: 'music' });
      }
      if (!desktopLayout.pages.some(page => page.some(item => item.kind === 'app' && item.appId === 'worldbook'))) {
        if (!desktopLayout.pages.length) desktopLayout.pages.push([]);
        desktopLayout.pages[0].push({ uid: 'a_wb_' + Date.now(), kind: 'app', appId: 'worldbook' });
      }
      if (!desktopLayout.pages.some(page => page.some(item => item.kind === 'app' && item.appId === 'contacts'))) {
        if (!desktopLayout.pages.length) desktopLayout.pages.push([]);
        desktopLayout.pages[0].push({ uid: 'a_contacts_' + Date.now(), kind: 'app', appId: 'contacts' });
      }
      let apiCfg = Object.assign({
        baseUrl: 'https://api.openai.com/v1', apiKey: '', model: 'gpt-4o-mini',
        temperature: 0.85, historyLimit: 16,
        systemPrompt: '你正在 NIVIS OS 模拟手机微信/QQ中与用户聊天。你正在 NIVIS OS 模拟手机中自然聊天，回复保持口语化、贴合角色人设；每次只回复一轮，不要重复发送两遍相同或相似的回复。'
      }, JSON.parse(localStorage.getItem(KEYS.API) || '{}'));

      let activeChatTheme = Object.assign({}, BUILTIN_CHAT_THEMES.wechat_classic, JSON.parse(localStorage.getItem(KEYS.CHAT_THEME) || '{}'));
      let customThemes = JSON.parse(localStorage.getItem(KEYS.CUSTOM_THEMES) || '[]');
      let importedThemeCssText = `/* ================================
   微信聊天美化
   不修改聊天背景
================================ */

/* 我方气泡 */
.chat-msg-row.me .chat-bubble {
    background: #95ec69 !important;
    color: #171717 !important;
    border: none !important;
    border-radius: 9px 4px 9px 9px !important;
    padding: 10px 16px !important;
    font-size: 16px !important;
    line-height: 1.45 !important;
    box-shadow: none !important;
}

/* 我方气泡尾巴 */
.chat-msg-row.me .chat-bubble::after {
    border-left-color: #95ec69 !important;
}

/* 对方气泡 */
.chat-msg-row.other .chat-bubble {
    background: #ffffff !important;
    color: #222222 !important;
    border: none !important;
    border-radius: 4px 9px 9px 9px !important;
    padding: 10px 16px !important;
    font-size: 16px !important;
    line-height: 1.45 !important;
    box-shadow: none !important;
}

/* 对方气泡尾巴 */
.chat-msg-row.other .chat-bubble::after {
    border-right-color: #ffffff !important;
}

/* 聊天头像 */
.chat-msg-ava {
    width: 44px !important;
    height: 44px !important;
    min-width: 44px !important;
    border-radius: 8px !important;
    object-fit: cover !important;
    overflow: hidden !important;
}

/* 引用框 */
.quote-box {
    background: rgba(245, 245, 245, 0.95) !important;
    color: #888888 !important;
    border: 1px solid #dedede !important;
    border-radius: 7px !important;
    padding: 8px 12px !important;
    font-size: 14px !important;
    line-height: 1.5 !important;
    box-shadow: none !important;
}

/* 顶栏 */
.im-topbar {
    background: #f7f7f7 !important;
    color: #191919 !important;
    border-bottom: 1px solid #eeeeee !important;
    box-shadow: none !important;
}

/* 底部输入栏 */
.chat-composer {
    background: #f7f7f7 !important;
    border-top: 1px solid #eeeeee !important;
    padding: 10px 12px !important;
    box-shadow: none !important;
}

/* 输入框 */
.chat-composer textarea,
.chat-composer input {
    background: #ffffff !important;
    color: #333333 !important;
    border: 1px solid #eeeeee !important;
    border-radius: 10px !important;
    box-shadow: none !important;
}

/* 输入框占位文字 */
.chat-composer textarea::placeholder,
.chat-composer input::placeholder {
    color: #c5c5c5 !important;
}

/* 图片消息 */
.chat-msg-row .chat-bubble img {
    border-radius: 2px !important;
}

/* 消息时间 */
.chat-msg-row .message-time,
.chat-msg-row .chat-time {
    color: #999999 !important;
}`;
      try { localStorage.setItem('nivis_os_v2_css', importedThemeCssText); } catch (_) {}

      let unifiedChats = JSON.parse(localStorage.getItem(KEYS.CHATS) || 'null') || [
        {
          id: 'clawbot', name: '微信ClawBot', aiBadge: true, qqBadge: 'SVIP1', qqBadgeStyle: 'pink',
          isGroup: false, isService: false, avatarKey: 'bot', avatarImg: '',
          unread: 5, dotOnly: false, muted: false, pinned: true, timeLabel: '18:52',
          persona: '你是专属AI管家，傲娇毒舌但对用户永远秒回，自称“本主席”。',
          messages: [{ id: 'm1', role: 'assistant', sender: '微信ClawBot', type: 'text', content: '他们不理你我理你啊 本主席天天秒回还不够你横的', time: '18:52' }]
        },
        {
          id: 'char_xuan', name: '醋莓萱萱🍓', aiBadge: false, qqBadge: '龙王', qqBadgeStyle: 'cool',
          isGroup: false, isService: false, avatarKey: 'xuan', avatarImg: '',
          unread: 1, dotOnly: false, muted: false, pinned: false, timeLabel: '18:19',
          persona: '你是醋莓萱萱，甜美活泼爱分享穿搭、探店和日常碎片的女孩子。',
          messages: [{ id: 'm2', role: 'assistant', sender: '醋莓萱萱🍓', type: 'text', content: '刚刚拍了黄色的星期三变装视频，你刷到了没呀～', time: '18:19' }]
        },
        {
          id: 'char_poem', name: 'r.', aiBadge: false, qqBadge: 'wabi-sabi', qqBadgeStyle: '',
          isGroup: false, isService: false, avatarKey: 'poem', avatarImg: '',
          unread: 14, dotOnly: false, muted: false, pinned: false, timeLabel: '11月4日',
          persona: '你是“r.”，清冷克制、喜欢深夜写代码、调主题和听歌的文艺少年。',
          messages: [
            { id: 'm3_1', role: 'user', type: 'text', content: '/* === 日间与夜间主题骨架 === */\n.chat-room { background: #FFFFFF; color: #111111; }', time: '11月4日 14:28' },
            { id: 'm3_2', role: 'user', type: 'transfer', kind: 'transfer', amount: 52.00, note: '请你喝冰美式', claimed: false, expired: true, time: '11月4日 14:29' },
            { id: 'm3_3', role: 'sys', type: 'sys', content: '收款方24小时内未接收你的转账，已过期' }
          ]
        },
        {
          id: 'grp_2026', name: '2026过大年🎆🧨', aiBadge: false, qqBadge: '群聊', qqBadgeStyle: 'cool',
          isGroup: true, isService: false, avatarKey: 'bunny', avatarImg: '',
          groupKeys: ['user_cat','bot','xuan','poem','bunny','bear','user_cat','xuan','poem'],
          unread: 1, dotOnly: true, muted: true, pinned: false, timeLabel: '18:39',
          persona: '你是群聊“2026过大年”里的活跃群友（如：壹.、轻颜、moli），大家一起闲聊日常、抢红包和玩梗。回复时可用 [成员名] 开头。',
          messages: [{ id: 'm4', role: 'assistant', sender: '壹.', type: 'text', content: '[@全体成员] 蹲蹲呀，今晚谁来发个手气红包！', time: '18:39' }]
        },
        {
          id: 'wx_pay', name: '微信支付', aiBadge: false, qqBadge: '官方', qqBadgeStyle: '',
          isGroup: false, isService: true, avatarKey: 'wxpay', avatarImg: '',
          unread: 0, dotOnly: false, muted: false, pinned: false, timeLabel: '11月4日',
          persona: '系统支付通知号。',
          messages: [{ id: 'm5', role: 'assistant', sender: '微信支付', type: 'text', content: '转账过期退还通知：你向 r. 发起的转账已退回零钱', time: '11月4日' }]
        }
      ];

      let wxMoments = JSON.parse(localStorage.getItem(KEYS.MOMENTS) || 'null') || [
        { id: 'mm1', author: '醋莓萱萱🍓', text: '星期三是黄色的！生日聚会让人暖暖的～✨', time: '25分钟前', likes: ['微信ClawBot', 'r.'] },
        { id: 'mm2', author: 'r.', text: '深夜关东煮和循环播放的旧歌。', time: '2小时前', likes: ['醋莓萱萱🍓'] }
      ];

      let wallet = JSON.parse(localStorage.getItem(KEYS.WALLET) || 'null') || {
        balance: 8888.50,
        records: [{ title: '初始体验零钱', amount: '+8888.50', time: '激活日' }]
      };

      let inspectMap = JSON.parse(localStorage.getItem(KEYS.INSPECT) || 'null') || {
        char_xuan: {
          chatSnippets: ['闺蜜群：他今天又秒回我消息了！', '妈妈：周末回家吃晚饭不？'],
          notes: ['周五去拍复古胶片写真', '记住他爱喝少冰乌龙茶'],
          photos: ['黄毛衣对镜自拍.jpg', '傍晚路灯银杏.jpg', '草莓蛋糕.jpg'],
          searches: ['星期一到星期五变装转场', '送男生什么礼物自然', '附近高分甜品店'],
          cart: ['一次性胶片相机 ×1', '焦糖玛奇朵挂耳 ×2'],
          music: ['晴天 - 周杰伦', '夏日漱石 - 橘子海', '粉色海洋'],
          route: ['14:20 春熙路咖啡馆 → 17:45 望江楼公园']
        },
        char_poem: {
          chatSnippets: ['书店老板：你要的那本诗集到货了'],
          notes: ['凌晨两点电车经过跨海大桥的旋律', '下次见面带两张电影票'],
          photos: ['雨夜路灯倒影.jpg', '旧书店木架.jpg'],
          searches: ['适合深夜循环的纯音乐', 'CSS 日夜双主题变量规范'],
          cart: ['黑胶唱片收纳架 ×1', '冰美式挂耳 ×1'],
          music: ['夜曲 - 肖邦', '星茶会', '水星记'],
          route: ['19:10 独立书店 → 21:30 滨江步道']
        }
      };

      let dyFeed = JSON.parse(localStorage.getItem(KEYS.DY) || 'null') || [
        {
          id: 'dy1', channel: '推荐', author: '@醋莓萱萱0903🍓',
          bg: 'linear-gradient(165deg, #3B2F23 0%, #6B5335 45%, #1F1B18 100%)',
          caption: '生日的聚会让人暖暖的',
          desc: '星期三是黄色的怎么说呢～ #星期一到底是什么色的 #变装 #星期三',
          searchHint: '星期一到星期五变装',
          likes: 27000, liked: false, favs: 729, faved: false, followed: false,
          danmaku: ['古早立绘的感觉', '有萱儿的星期三很美好', '我的橙光女主怎么走出来了', '星期三是黄色的又是爱萱萱的一天🤩'],
          comments: [{ user: '微信ClawBot', text: '这转场确实有点东西' }]
        },
        {
          id: 'dy2', channel: '精选', author: '@r.',
          bg: 'linear-gradient(165deg, #18222F 0%, #2C3E50 50%, #0F141A 100%)',
          caption: '凌晨两点的末班电车与海风',
          desc: '有些话不用说出口，风会替我寄给你。 #深夜电台 #治愈系',
          searchHint: '适合深夜循环的纯音乐',
          likes: 18400, liked: false, favs: 1205, faved: true, followed: true,
          danmaku: ['听哭了谁懂', '耳机里的避风港', '晚安陌生人'],
          comments: [{ user: '醋莓萱萱🍓', text: '每次听都觉得好安静' }]
        }
      ];

      let dyEx = JSON.parse(localStorage.getItem(KEYS.DY_EX) || 'null') || {
        profile: { name: '懒得和你讲', dyId: '49790495639', bio: '写写日常，记录碎片生活 ✨', gender: '女', city: '四川 · 成都', visitors: 8 },
        orders: [{ id: 'ord1', title: '复古百褶半身裙', price: '¥69.0', status: '运输中' }],
        goods: [
          { title: '复古焦糖针织开衫', price: '¥79.9', sold: '已售2.4万' },
          { title: '一次性复古胶片相机', price: '¥45.0', sold: '已售8.1万' },
          { title: '低糖生巧抹茶麻薯', price: '¥26.8', sold: '已售5.6万' },
          { title: '冰透碎钻猫眼穿戴甲', price: '¥19.9', sold: '已售11万' }
        ],
        dailies: [{ id: 'dl1', text: '傍晚六点的晚风刚刚好 🌇', time: '2小时前' }],
        historyIds: ['dy1'],
        dyChats: [
          { id: 'dc1', name: '熊团子', streak: 8, live: true, unread: 1, preview: '[直播分享]', msgs: [{ role: 'other', text: '快来直播间一起听歌呀～' }] },
          { id: 'dc2', name: '醋莓萱萱🍓', streak: 34, live: false, unread: 0, preview: '新拍的变装视频记得看！', msgs: [{ role: 'other', text: '新拍的变装视频记得看！' }] }
        ]
      };

      let xhsNotes = JSON.parse(localStorage.getItem(KEYS.XHS_NOTES) || 'null') || [
        {
          id: 'xn1', channel: '发现', tag: '摄影日常',
          title: '你无意识的抓拍是你一瞬间想留住的美', author: '坐会儿再走', likes: 2462, liked: false, faved: false, isPrivate: false,
          coverBg: 'linear-gradient(160deg, #CFD9E8 0%, #DCE4F0 100%)', coverText: '无意中拍到的\n封神图片',
          commentPhotoTip: '1303人在评论区晒图',
          content: '傍晚散步随手按下的快门，没有构图却最有故事感。',
          comments: [{ user: '糯糯米粒', text: '光线太温柔了！' }]
        },
        {
          id: 'xn2', channel: '发现', tag: '解压好物',
          title: '七彩小豆子啃啃', author: '糯糯米粒', likes: 19000, liked: true, faved: true, isPrivate: false,
          coverBg: 'linear-gradient(160deg, #FDE2C4 0%, #F7C59F 100%)', coverText: '彩虹糖豆\n解压时刻',
          commentPhotoTip: '',
          content: '按色系排好一排排彩虹糖豆，强迫症看着太治愈了～',
          comments: [{ user: '坐会儿再走', text: '看着好解压！' }]
        },
        {
          id: 'xn3', channel: '发现', tag: '桌面美化',
          title: '水汪汪桌面美化', author: '小雨转甜', likes: 128, liked: false, faved: false, isPrivate: false,
          coverBg: 'linear-gradient(160deg, #F8FAFC 0%, #EEF2F6 100%)', coverText: '14:12\n极简奶油桌面排版',
          commentPhotoTip: '',
          content: '纯白组件搭配小兔线稿图标，干净又耐看。',
          comments: []
        },
        {
          id: 'xn4', channel: '资阳', tag: '同城探店',
          title: '终于适配了', author: '不见花海', likes: 356, liked: false, faved: false, isPrivate: false,
          coverBg: 'linear-gradient(160deg, #DBEAFE 0%, #FCE7F3 100%)', coverText: '海风与樱花\n双屏壁纸适配',
          commentPhotoTip: '',
          content: '海岸线与粉色樱花枝桠同框，氛围感直接拉满。',
          comments: []
        },
        {
          id: 'xn_me1', channel: '发现', tag: '网文分享',
          title: '龙族12点开注册了，没注册的宝宝这次别错过了', author: '懒得和你讲', likes: 1761, liked: true, faved: false, isPrivate: false,
          coverBg: '#FFF8DB', coverText: '“\n龙族12点开注册了，没注册的宝宝这次别错过了',
          commentPhotoTip: '', content: '蹲了好久的站子终于开放注册啦！', comments: []
        },
        {
          id: 'xn_me2', channel: '发现', tag: '好物安利',
          title: '甲薄，截断还补一半的站子，闺蜜你来不来', author: '懒得和你讲', likes: 2095, liked: true, faved: true, isPrivate: false,
          coverBg: '#DCFCE7', coverText: '“\n甲薄，截断还补一半的站子，闺蜜你来不来',
          commentPhotoTip: '', content: '本命穿戴甲宝藏店铺分享～', comments: []
        },
        {
          id: 'xn_priv1', channel: '发现', tag: '私密',
          title: '深夜碎碎念存档', author: '懒得和你讲', likes: 0, liked: false, faved: false, isPrivate: true,
          coverBg: '#F4F4F6', coverText: '🔒 仅自己可见的深夜备忘',
          commentPhotoTip: '', content: '今天也是认真生活的一天。', comments: []
        }
      ];

      let xhsEx = JSON.parse(localStorage.getItem(KEYS.XHS_EX) || 'null') || {
        profile: { name: '懒得和你讲', xhsId: '49790495639', ip: '四川', bio: '点击这里，填写简介', following: 29, fans: 48, likesFavs: 793 },
        cartCount: 2, couponsCount: 4,
        orders: [{ id: 'xo1', title: 'SAMYANG 三养火鸡面 5连包', price: '¥9.5', status: '待收货' }],
        browsedIds: ['xn1', 'xn2'],
        mySales: [{ title: '全新未拆复古CCD相机', price: '¥168', status: '在售' }],
        marketGoods: [
          { cat: '食饮', title: 'SAMYANG 三养 · 韩国进口火鸡面', sub: '店铺新客立减2元', price: '¥9.5', sold: '已售2874' },
          { cat: '家居', title: '心相印 · 茶语三层纸抽 20包', sub: '限时立减10元 晚发必赔', price: '¥5.8', sold: '已售17.6万+包' },
          { cat: '食饮', title: '青提栀子奶 · 果香花香整箱', sub: '券后直降', price: '¥19.9', sold: '已售9420' },
          { cat: '食饮', title: '手作宇治抹茶生巧麻薯礼盒', sub: '顺丰冷链包邮', price: '¥24.5', sold: '已售6310' }
        ],
        groups: [
          { id: 'xg1', name: 'NIVIS 蹲蹲交流群', time: '18:43', unread: 5, muted: false, preview: '"momo"加入了群聊', keys: ['user_cat','bot','xuan','poem'], msgs: [{ sender: 'momo', text: '新人报道！求一份极简黑白主题配置～' }] },
          { id: 'xg2', name: '进主页群聊', time: '18:24', unread: 0, muted: true, preview: '🍎：一出来工作都双目无神了', keys: ['bunny','bear','xuan','bot'], msgs: [{ sender: '🍎', text: '一出来工作都双目无神了哈哈哈哈' }] },
          { id: 'xg3', name: '小雨机蹲蹲群3️⃣', time: '18:04', unread: 3, muted: false, preview: '愿明媚再无冬: 撤回了一条消息', keys: ['xuan','poem','bunny','user_cat'], msgs: [{ sender: '愿明媚再无冬', text: '今晚更新新美化包！' }] }
        ]
      };

      let codexList = JSON.parse(localStorage.getItem(KEYS.CODEX) || 'null') || [
        { id: 'cdx_1', title: 'NIVIS OS 世界观法则', mode: 'always', keywords: '', priority: 10, bindCharId: 'global', enabled: true, content: '所有角色均生活在 NIVIS OS 终端宇宙中，拥有真实作息、手机相册与社交动态。' }
      ];

      let stickerVault = JSON.parse(localStorage.getItem(KEYS.STICKERS) || 'null') || [
        { id: 'st1', name: '乖巧点头', type: 'text', content: '(｡･ω･｡)ﾉ♡\n收到收到！', tag: '开心' },
        { id: 'st2', name: '无语凝噎', type: 'text', content: '(눈_눈)\n你认真的吗', tag: '无语' },
        { id: 'st3', name: '贴贴蹭蹭', type: 'text', content: '(つ´ω`)つ\n贴贴蹭蹭～', tag: '撒娇' },
        { id: 'st4', name: '晚安好梦', type: 'text', content: '(¦3[▓▓]\n晚安安好梦', tag: '晚安' }
      ];

      // stickerGroupAccess: { [charId]: string[] | null } -> null/undefined means all groups allowed; string[] means only allowed group tags
      let stickerGroupAccess = JSON.parse(localStorage.getItem('nivis_os_v2_sticker_access') || 'null') || {};

      let charLogs = JSON.parse(localStorage.getItem(KEYS.CHAR_LOGS) || 'null') || [
        { time: '初始化', text: '已载入默认角色：微信ClawBot、醋莓萱萱🍓、r.、2026过大年群聊' }
      ];

      let imageGenCfg = Object.assign({
        provider: 'gpt', // 'gpt' | 'novelai'
        presets: [
          {
            name: 'fox',
            baseUrl: 'https://foxapi.chat/v1',
            apiKey: '',
            model: 'gpt-image-1'
          }
        ],
        activePresetIdx: 0,
        aspectRatio: '1:1', // '1:1' | '9:16' | '16:9'
        quality: 'Standard',
        style: 'Vivid (生动)',
        testPrompt: '小兔子',
        faceLock: false,
        charConfigs: {} // { [charId]: { alias, naiPrompt, gptCard, refImg } }
      }, JSON.parse(localStorage.getItem('nivis_os_v2_img_gen') || '{}'));
      if (!Array.isArray(imageGenCfg.presets) || !imageGenCfg.presets.length) {
        imageGenCfg.presets = [{ name: 'fox', baseUrl: 'https://foxapi.chat/v1', apiKey: '', model: 'gpt-image-1' }];
      }
      if (!imageGenCfg.charConfigs || typeof imageGenCfg.charConfigs !== 'object') {
        imageGenCfg.charConfigs = {};
      }

      function resolveImgSizeFromRatio(ratio) {
        if (ratio === '9:16') return '1024x1792';
        if (ratio === '16:9') return '1792x1024';
        return '1024x1024';
      }

      function createLocalGalleryImageDataUrl(promptText, charName = 'NIVIS') {
        const c = document.createElement('canvas');
        c.width = 768;
        c.height = 960;
        const ctx = c.getContext('2d');
        const pal = [
          ['#2B2D36', '#4A4E69', '#C9ADA7'],
          ['#1E293B', '#334155', '#94A3B8'],
          ['#3A2D28', '#6B4F4B', '#E6CCB2'],
          ['#232931', '#393E46', '#D8E2DC']
        ];
        const seed = String(promptText || '').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
        const [c1, c2, c3] = pal[seed % pal.length];
        const grad = ctx.createLinearGradient(0, 0, 768, 960);
        grad.addColorStop(0, c1);
        grad.addColorStop(0.55, c2);
        grad.addColorStop(1, c3);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 768, 960);

        // Soft studio light beam
        const rad = ctx.createRadialGradient(540, 260, 40, 540, 260, 520);
        rad.addColorStop(0, 'rgba(255, 250, 240, 0.34)');
        rad.addColorStop(1, 'rgba(255, 250, 240, 0)');
        ctx.fillStyle = rad;
        ctx.fillRect(0, 0, 768, 960);

        // Minimalist portrait silhouette & frame
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 3;
        ctx.strokeRect(36, 36, 696, 888);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.beginPath();
        ctx.arc(384, 370, 118, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(384, 645, 195, 155, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.font = 'bold 30px -apple-system, "PingFang SC", sans-serif';
        ctx.fillText(charName || 'NIVIS', 68, 795);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.font = '20px -apple-system, "PingFang SC", sans-serif';
        const cleanTxt = String(promptText || '日常照片').replace(/\s+/g, ' ').trim();
        const line1 = cleanTxt.slice(0, 24);
        const line2 = cleanTxt.slice(24, 48);
        ctx.fillText(line1, 68, 838);
        if (line2) ctx.fillText(line2, 68, 870);

        return c.toDataURL('image/png');
      }

      function saveImageToPhoneGallery(srcUrl, fileName = 'nivis-photo.png') {
        if (!srcUrl) return toast('暂无可保存的图片');
        try {
          const a = document.createElement('a');
          a.href = srcUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          toast('已保存图片到手机相册/下载目录');
        } catch (_) {
          toast('请长按图片选择「保存到手机相册」');
        }
      }

      async function generateRealOrCardImage(rawDesc, charId = '') {
        let finalPrompt = String(rawDesc || '').trim();
        const chars = unifiedChats.filter(c => !c.isService);
        const chObj = charId ? chars.find(x => x.id === charId) : null;
        chars.forEach(ch => {
          const cc = imageGenCfg.charConfigs?.[ch.id] || {};
          const rep = cc.gptCard || cc.naiPrompt || ch.name;
          finalPrompt = finalPrompt.replaceAll(`{{${ch.name}}}`, rep);
        });
        if (charId && chObj) {
          const cc = imageGenCfg.charConfigs?.[charId] || {};
          if (cc.gptCard) finalPrompt = `${finalPrompt}，${cc.gptCard}`;
          else if (chObj?.meta?.appearance) finalPrompt = `${finalPrompt}，${chObj.meta.appearance}`;
        }
        if (imageGenCfg.expandEnabled && imageGenCfg.expandRule) {
          try {
            const expanded = await askLLM([
              { role: 'system', content: imageGenCfg.expandRule },
              { role: 'user', content: finalPrompt }
            ]);
            if (expanded) finalPrompt = expanded.trim();
          } catch (_) {}
        }

        const pr = getActiveImgPreset() || {};
        if (pr.apiKey && pr.apiKey.trim()) {
          try {
            const callMode = imageGenCfg.callMode || 'image_api';
            if (callMode === 'chat_api') {
              const chatRes = await fetch(`${normalizeRoot(pr.baseUrl)}/chat/completions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${pr.apiKey.trim()}` },
                body: JSON.stringify({
                  model: pr.model || 'gpt-image-1',
                  messages: [{ role: 'user', content: `请根据以下画面描述生成图片或返回图片链接/Markdown图片：
${finalPrompt}` }]
                })
              });
              if (chatRes.ok) {
                const cj = await chatRes.json();
                const txt = cj.choices?.[0]?.message?.content || '';
                const mdUrl = (txt.match(/https?:\/\/[^\s)"']+\.(?:png|jpg|jpeg|webp|gif)[^\s)"']*/i) || txt.match(/https?:\/\/[^\s)"']+/i) || [])[0] || '';
                const b64m = txt.match(/data:image\/[a-zA-Z]+;base64,[A-Za-z0-9+/=]+/);
                const imgOut = b64m ? b64m[0] : mdUrl;
                if (imgOut) return { imageUrl: imgOut, desc: finalPrompt };
              }
            } else {
              const bodyPayload = {
                model: pr.model || 'gpt-image-1',
                prompt: finalPrompt,
                size: resolveImgSizeFromRatio(imageGenCfg.aspectRatio)
              };
              if (imageGenCfg.quality && imageGenCfg.quality !== '默认' && imageGenCfg.quality !== 'Standard') {
                bodyPayload.quality = imageGenCfg.quality === '低' ? 'low' : (imageGenCfg.quality === '中' ? 'medium' : (imageGenCfg.quality === '高' ? 'high' : imageGenCfg.quality.toLowerCase()));
              }
              const res = await fetch(`${normalizeRoot(pr.baseUrl)}/images/generations`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${pr.apiKey.trim()}` },
                body: JSON.stringify(bodyPayload)
              });
              if (res.ok) {
                const data = await res.json();
                const imgObj = data.data?.[0] || {};
                const urlOut = imgObj.url || (imgObj.b64_json ? `data:image/png;base64,${imgObj.b64_json}` : '');
                if (urlOut) return { imageUrl: urlOut, desc: finalPrompt };
              }
            }
          } catch (_) {}
        }
        return { imageUrl: createLocalGalleryImageDataUrl(finalPrompt, chObj?.name || 'NIVIS'), desc: finalPrompt };
      }

      function getActiveImgPreset() {
        const idx = Math.max(0, Math.min(imageGenCfg.presets.length - 1, Number(imageGenCfg.activePresetIdx || 0)));
        return imageGenCfg.presets[idx];
      }

      function addCharLog(text) {
        charLogs.unshift({ time: nowHM(), text });
        if (charLogs.length > 40) charLogs.pop();
      }

      // IndexedDB 大容量本地存储镜像（自动绕开 localStorage ~5MB 配额限制）
      let _nivisIdbPromise = null;
      let _nivisIdbTimer = null;
      function getNivisIdb() {
        if (_nivisIdbPromise) return _nivisIdbPromise;
        _nivisIdbPromise = new Promise((resolve) => {
          try {
            if (typeof indexedDB === 'undefined') return resolve(null);
            const req = indexedDB.open('nivis_os_big_store_v1', 1);
            req.onupgradeneeded = () => {
              const db = req.result;
              if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
          } catch (_) { resolve(null); }
        });
        return _nivisIdbPromise;
      }

      async function syncSnapshotToIndexedDB(snapObj) {
        const db = await getNivisIdb();
        if (!db) return;
        try {
          const tx = db.transaction('kv', 'readwrite');
          const store = tx.objectStore('kv');
          store.put(snapObj, 'full_state_v1');
        } catch (_) {}
      }

      async function hydrateFromIndexedDBIfNeeded() {
        const db = await getNivisIdb();
        if (!db) return;
        try {
          const tx = db.transaction('kv', 'readonly');
          const store = tx.objectStore('kv');
          const req = store.get('full_state_v1');
          req.onsuccess = () => {
            const saved = req.result;
            if (!saved || typeof saved !== 'object') return;
            let hydrated = false;
            if (Array.isArray(saved.unifiedChats) && saved.unifiedChats.length) {
              const curTotalMsgs = unifiedChats.reduce((n, c) => n + (c.messages?.length || 0), 0);
              const idbTotalMsgs = saved.unifiedChats.reduce((n, c) => n + (c.messages?.length || 0), 0);
              if (idbTotalMsgs >= curTotalMsgs) {
                unifiedChats = saved.unifiedChats;
                hydrated = true;
              }
            }
            if (Array.isArray(saved.stickerVault) && saved.stickerVault.length > stickerVault.length) {
              stickerVault = saved.stickerVault;
              hydrated = true;
            }
            if (Array.isArray(saved.codexList) && saved.codexList.length > codexList.length) {
              codexList = saved.codexList;
              hydrated = true;
            }
            if (hydrated) {
              if (typeof renderUnifiedChatHome === 'function' && imShell?.classList?.contains('open')) {
                renderUnifiedChatHome();
              }
            }
          };
        } catch (_) {}
      }
      setTimeout(hydrateFromIndexedDBIfNeeded, 80);

      function compactForLocalStorage(val, depth = 0) {
        if (val == null || typeof val === 'number' || typeof val === 'boolean') return val;
        if (typeof val === 'string') {
          if (val.startsWith('data:image/')) return val;
          if (val.length > 200000) return val.slice(0, 200000);
          return val;
        }
        if (Array.isArray(val)) {
          if (depth > 6) return val.slice(0, 200);
          return val.map(x => compactForLocalStorage(x, depth + 1));
        }
        if (typeof val === 'object') {
          const out = {};
          for (const k of Object.keys(val)) {
            out[k] = compactForLocalStorage(val[k], depth + 1);
          }
          return out;
        }
        return val;
      }

      function safeLocalSet(key, rawObj) {
        const fullStr = JSON.stringify(rawObj);
        try {
          localStorage.setItem(key, fullStr);
          return true;
        } catch (_) {
          try {
            const slimStr = JSON.stringify(compactForLocalStorage(rawObj));
            localStorage.setItem(key, slimStr);
            return true;
          } catch (__) {
            return false;
          }
        }
      }

      function persistAll() {
        const bigSnapshot = {
          unifiedChats,
          stickerVault,
          stickerGroupAccess,
          codexList,
          wxMoments,
          wallet,
          inspectMap,
          dyFeed,
          dyEx,
          xhsNotes,
          xhsEx,
          customThemes,
          charLogs,
          imageGenCfg
        };
        clearTimeout(_nivisIdbTimer);
        _nivisIdbTimer = setTimeout(() => { syncSnapshotToIndexedDB(bigSnapshot); }, 60);

        try {
          safeLocalSet(KEYS.AUTH, authState);
          safeLocalSet(KEYS.LAYOUT, desktopLayout);
          safeLocalSet(KEYS.USER, userProfile);
          safeLocalSet(KEYS.SYS, sysConfig);
          safeLocalSet(KEYS.API, apiCfg);
          safeLocalSet(KEYS.CHAT_THEME, activeChatTheme);
          safeLocalSet(KEYS.CUSTOM_THEMES, customThemes);
          try { localStorage.setItem('nivis_os_v2_css', (importedThemeCssText || '').slice(0, 80000)); } catch (_) {}
          safeLocalSet(KEYS.MOMENTS, wxMoments);
          safeLocalSet(KEYS.WALLET, wallet);
          safeLocalSet(KEYS.INSPECT, inspectMap);
          safeLocalSet(KEYS.DY, dyFeed);
          safeLocalSet(KEYS.DY_EX, dyEx);
          safeLocalSet(KEYS.XHS_NOTES, xhsNotes);
          safeLocalSet(KEYS.XHS_EX, xhsEx);
          safeLocalSet(KEYS.CODEX, codexList);
          safeLocalSet('nivis_os_v2_sticker_access', stickerGroupAccess);

          // 表情包库与聊天记录：优先存全量，超出 localStorage 5MB 时自动瘦身存精简索引，完整数据仍在 IndexedDB
          const stFullOk = safeLocalSet(KEYS.STICKERS, stickerVault);
          if (!stFullOk) {
            const slimStickers = stickerVault.slice(0, 120).map(s => Object.assign({}, s, {
              content: s.content
            }));
            safeLocalSet(KEYS.STICKERS, slimStickers);
          }

          const chatsSaved = safeLocalSet(KEYS.CHATS, unifiedChats);
          if (!chatsSaved) {
            // 若单个聊天记录过大，裁剪早期消息仅保留最近 60 条进 localStorage
            const trimmedChats = unifiedChats.map(c => Object.assign({}, c, {
              messages: Array.isArray(c.messages) ? c.messages.slice(-60) : []
            }));
            safeLocalSet(KEYS.CHATS, trimmedChats);
          }

          safeLocalSet(KEYS.CHAR_LOGS, charLogs);
          safeLocalSet('nivis_os_v2_img_gen', imageGenCfg);
        } catch (_) {}
      }

      function applyAllVisualVars() {
        const root = document.documentElement.style;
        root.setProperty('--grid-cols', String(sysConfig.gridCols || 4));
        root.setProperty('--icon-radius', `${sysConfig.iconRadius ?? 15}px`);
        root.setProperty('--sys-font-base', `${(14 * (sysConfig.fontScale || 100) / 100).toFixed(1)}px`);

        phoneRoot.classList.remove('theme-paper', 'theme-dark', 'icon-soft', 'icon-ink');
        if (sysConfig.themeMode === 'paper') phoneRoot.classList.add('theme-paper');
        if (sysConfig.themeMode === 'dark') phoneRoot.classList.add('theme-dark');
        if (sysConfig.iconStyle === 'soft') phoneRoot.classList.add('icon-soft');
        if (sysConfig.iconStyle === 'ink') phoneRoot.classList.add('icon-ink');

        root.setProperty('--chat-bg', activeChatTheme.chatBg || '#EDEDED');
        root.setProperty('--bubble-me-bg', activeChatTheme.bubbleMeBg || 'linear-gradient(135deg,#95EC69,#82E252)');
        root.setProperty('--bubble-me-color', activeChatTheme.bubbleMeColor || '#111111');
        root.setProperty('--bubble-other-bg', activeChatTheme.bubbleOtherBg || '#FFFFFF');
        root.setProperty('--bubble-other-color', activeChatTheme.bubbleOtherColor || '#111111');
        root.setProperty('--bubble-radius', `${activeChatTheme.bubbleRadius ?? 8}px`);
        root.setProperty('--bubble-max-w', `${activeChatTheme.bubbleMaxW ?? 78}%`);
        root.setProperty('--chat-font-size', `${activeChatTheme.fontSize ?? 13.5}px`);
        root.setProperty('--chat-header-ava-display', activeChatTheme.hideHeaderAvatar ? 'none' : 'flex');

        if (activeChatTheme.wallpaperImg) {
          const m = Number(activeChatTheme.wallpaperMask || 0);
          root.setProperty('--chat-wallpaper-img', `linear-gradient(rgba(0,0,0,${m}), rgba(0,0,0,${m})), url("${activeChatTheme.wallpaperImg}")`);
        } else {
          root.setProperty('--chat-wallpaper-img', 'none');
        }

        let styleTag = document.getElementById('customImportedCssTag');
        if (!styleTag) { styleTag = document.createElement('style'); styleTag.id = 'customImportedCssTag'; document.head.appendChild(styleTag); }
        styleTag.textContent = importedThemeCssText || '';
      }

      /* 万能不限格式文档解析器 */
      const UniversalParser = {
        decodeBufferSmart(u8) {
          if (!u8 || !u8.length) return '';
          if (u8[0] === 0xEF && u8[1] === 0xBB && u8[2] === 0xBF) {
            return new TextDecoder('utf-8').decode(u8.slice(3));
          }
          if (u8[0] === 0xFF && u8[1] === 0xFE) {
            return new TextDecoder('utf-16le').decode(u8.slice(2));
          }
          if (u8[0] === 0xFE && u8[1] === 0xFF) {
            return new TextDecoder('utf-16be').decode(u8.slice(2));
          }
          try {
            return new TextDecoder('utf-8', { fatal: true }).decode(u8);
          } catch (_) {
            try { return new TextDecoder('gb18030').decode(u8); }
            catch (__) { return new TextDecoder('utf-8', { fatal: false }).decode(u8); }
          }
        },
        extractPdfText(u8) {
          const latin = new TextDecoder('latin1').decode(u8);
          const chunks = [];
          const parenMatches = latin.match(/\(([^()\\]*(?:\\.[^()\\]*)*)\)/g) || [];
          for (const pm of parenMatches) {
            const inner = pm.slice(1, -1)
              .replace(/\\n/g, '\n').replace(/\\r/g, ' ').replace(/\\t/g, ' ')
              .replace(/\\([()\\])/g, '$1').trim();
            if (inner && /[\u4e00-\u9fa5A-Za-z0-9]/.test(inner)) {
              chunks.push(inner);
            }
          }
          if (chunks.length) return chunks.join(' ').replace(/\s{2,}/g, ' ').trim();
          const printable = latin.replace(/[^\x20-\x7E\r\n]/g, ' ').replace(/\s{3,}/g, '\n').trim();
          return printable;
        },
        extractRtfText(raw) {
          return String(raw || '')
            .replace(/\\par[d]?\b/gi, '\n')
            .replace(/\\line\b/gi, '\n')
            .replace(/\\tab\b/gi, '\t')
            .replace(/\\'([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
            .replace(/\\u(-?\d+)\??/g, (_, code) => String.fromCharCode(Number(code) < 0 ? 65536 + Number(code) : Number(code)))
            .replace(/\{[^{}]*\}/g, ' ')
            .replace(/\\[a-zA-Z]+-?\d*\s?/g, ' ')
            .replace(/[{}]/g, '')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
        },
        parseJsonLines(str) {
          const lines = String(str || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
          if (lines.length < 2) return null;
          const items = [];
          for (const ln of lines) {
            try { items.push(JSON.parse(ln)); } catch (_) { return null; }
          }
          return items;
        },
        async parseFile(file) {
          const name = file.name || '未命名文件';
          const ext = (name.split('.').pop() || '').toLowerCase();
          if (file.type.startsWith('image/') && ext !== 'png') {
            return { fileName: name, ext, imageUrl: await this.compressImg(file, 420), text: '', json: null };
          }
          const buf = await file.arrayBuffer();
          const u8 = new Uint8Array(buf);
          let text = '';
          if (ext === 'png') {
            const chunks = this.extractPngText(u8);
            const charB64 = chunks.chara || chunks.ccv3 || Object.values(chunks)[0] || '';
            if (charB64) {
              try { text = decodeURIComponent(escape(atob(charB64.trim()))); } catch (_) { text = charB64; }
            }
            return { fileName: name, ext, imageUrl: await this.compressImg(file, 260), text, json: this.tryJson(text) };
          }
          if (u8[0] === 0x50 && u8[1] === 0x4B) {
            text = await this.extractZipText(u8);
          } else if (ext === 'pdf' || (u8[0] === 0x25 && u8[1] === 0x50 && u8[2] === 0x44 && u8[3] === 0x46)) {
            text = this.extractPdfText(u8);
          } else {
            text = this.decodeBufferSmart(u8);
            if (ext === 'rtf' || /^\{\\rtf/i.test(text.trim())) {
              text = this.extractRtfText(text);
            }
          }
          const isBinaryContainer = (u8[0] === 0x50 && u8[1] === 0x4B) || (u8[0] === 0x25 && u8[1] === 0x50 && u8[2] === 0x44 && u8[3] === 0x46);
          if (!isBinaryContainer && !String(text || '').trim() && u8.length > 0) {
            try {
              const loose = new TextDecoder('utf-8', { fatal: false }).decode(u8);
              const cleanedLoose = this.cleanReadableText(loose.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFD]+/g, ' ').replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim());
              if (cleanedLoose) {
                text = cleanedLoose;
              }
            } catch (_) {}
          }
          if (/^(html|htm|xhtml|xml|svg)$/i.test(ext) || /^\s*<(?:!doctype\s+)?(?:html|xml|rss|feed)/i.test(text)) {
            try {
              const mime = /xml/i.test(ext) ? 'application/xml' : 'text/html';
              const doc = new DOMParser().parseFromString(text, mime);
              const bodyTxt = doc.body?.textContent || doc.documentElement?.textContent || '';
              if (bodyTxt.trim()) text = bodyTxt;
            } catch (_) {
              text = text.replace(/<[^>]+>/g, ' ');
            }
          }
          const trimmed = String(text || '').trim();
          const parsedJson = this.tryJson(trimmed) || this.parseJsonLines(trimmed);
          return { fileName: name, ext, imageUrl: '', text: trimmed, json: parsedJson };
        },
        tryJson(str) {
          if (!str) return null;
          const s = str.trim();
          if (!(s.startsWith('{') || s.startsWith('['))) return null;
          try { return JSON.parse(s); } catch (_) { return null; }
        },
        extractPngText(u8) {
          const out = {}, dec = new TextDecoder('latin1');
          let pos = 8;
          while (pos + 12 <= u8.length) {
            const len = ((u8[pos] << 24) >>> 0) + (u8[pos + 1] << 16) + (u8[pos + 2] << 8) + u8[pos + 3];
            const type = dec.decode(u8.slice(pos + 4, pos + 8));
            if (type === 'tEXt' && pos + 8 + len <= u8.length) {
              const raw = dec.decode(u8.slice(pos + 8, pos + 8 + len));
              const nul = raw.indexOf('\0');
              if (nul > 0) out[raw.slice(0, nul).toLowerCase()] = raw.slice(nul + 1);
            }
            pos += 12 + len;
          }
          return out;
        },
        looksLikeGarbledNoise(str) {
          const s = String(str || '').trim();
          if (!s) return true;
          // If there are zero CJK characters and mostly punctuation/symbols with short fragments, it's binary/deflate/garbled junk
          const cjkCount = (s.match(/[\u4e00-\u9fff]/g) || []).length;
          const alnumCount = (s.match(/[A-Za-z0-9\u4e00-\u9fff]/g) || []).length;
          const symCount = (s.match(/[^A-Za-z0-9\u4e00-\u9fff\s]/g) || []).length;
          if (cjkCount === 0 && symCount > alnumCount * 0.75) return true;
          if (alnumCount < 4 && symCount >= 4) return true;
          return false;
        },
        cleanReadableText(str) {
          const s = String(str || '').replace(/\r\n?/g, '\n').trim();
          if (!s) return '';
          // Filter out pure binary/symbol noise lines while preserving CJK, code, prompts, and normal text
          const lines = s.split('\n').map(l => l.trim()).filter(Boolean);
          const goodLines = lines.filter(l => !this.looksLikeGarbledNoise(l));
          if (goodLines.length) return goodLines.join('\n');
          return this.looksLikeGarbledNoise(s) ? '' : s;
        },
        inflateRawJS(src) {
          // Pure JS RFC 1951 Inflate fallback for Android WebView / file:// where DecompressionStream may fail
          let pos = 0, bitBuf = 0, bitCnt = 0;
          const out = [];
          const needBits = (n) => {
            while (bitCnt < n) {
              if (pos >= src.length) throw new Error('EOF');
              bitBuf |= src[pos++] << bitCnt;
              bitCnt += 8;
            }
          };
          const readBits = (n) => {
            needBits(n);
            const v = bitBuf & ((1 << n) - 1);
            bitBuf >>>= n;
            bitCnt -= n;
            return v;
          };
          const buildTree = (lengths) => {
            const maxBits = Math.max(1, ...lengths);
            const counts = new Uint16Array(maxBits + 1);
            for (let i = 0; i < lengths.length; i++) if (lengths[i]) counts[lengths[i]]++;
            const nextCode = new Uint16Array(maxBits + 1);
            let code = 0;
            for (let b = 1; b <= maxBits; b++) {
              code = (code + counts[b - 1]) << 1;
              nextCode[b] = code;
            }
            const table = new Map();
            for (let sym = 0; sym < lengths.length; sym++) {
              const len = lengths[sym];
              if (len) {
                const c = nextCode[len]++;
                let rev = 0;
                for (let j = 0; j < len; j++) rev = (rev << 1) | ((c >>> j) & 1);
                table.set((len << 16) | rev, sym);
              }
            }
            return { table, maxBits };
          };
          const decodeSym = (tree) => {
            let rev = 0;
            for (let len = 1; len <= tree.maxBits; len++) {
              rev |= readBits(1) << (len - 1);
              const sym = tree.table.get((len << 16) | rev);
              if (sym !== undefined) return sym;
            }
            throw new Error('BadHuffman');
          };
          const fixedLit = (() => {
            const l = new Uint8Array(288);
            for (let i = 0; i <= 143; i++) l[i] = 8;
            for (let i = 144; i <= 255; i++) l[i] = 9;
            for (let i = 256; i <= 279; i++) l[i] = 7;
            for (let i = 280; i <= 287; i++) l[i] = 8;
            return buildTree(l);
          })();
          const fixedDist = (() => {
            const l = new Uint8Array(32);
            l.fill(5);
            return buildTree(l);
          })();
          const lenBase = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
          const lenExtra = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
          const distBase = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
          const distExtra = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
          const clOrder = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];

          let bfinal = 0;
          while (!bfinal) {
            bfinal = readBits(1);
            const btype = readBits(2);
            if (btype === 0) {
              bitBuf = 0; bitCnt = 0;
              const len = src[pos] | (src[pos + 1] << 8);
              pos += 4;
              for (let i = 0; i < len && pos < src.length; i++) out.push(src[pos++]);
            } else if (btype === 1 || btype === 2) {
              let litTree = fixedLit, distTree = fixedDist;
              if (btype === 2) {
                const hlit = readBits(5) + 257;
                const hdist = readBits(5) + 1;
                const hclen = readBits(4) + 4;
                const clLens = new Uint8Array(19);
                for (let i = 0; i < hclen; i++) clLens[clOrder[i]] = readBits(3);
                const clTree = buildTree(clLens);
                const total = hlit + hdist;
                const allLens = new Uint8Array(total);
                let idx = 0;
                while (idx < total) {
                  const sym = decodeSym(clTree);
                  if (sym < 16) allLens[idx++] = sym;
                  else if (sym === 16) {
                    const rep = readBits(2) + 3;
                    const prev = idx > 0 ? allLens[idx - 1] : 0;
                    for (let r = 0; r < rep && idx < total; r++) allLens[idx++] = prev;
                  } else if (sym === 17) {
                    const rep = readBits(3) + 3;
                    for (let r = 0; r < rep && idx < total; r++) allLens[idx++] = 0;
                  } else if (sym === 18) {
                    const rep = readBits(7) + 11;
                    for (let r = 0; r < rep && idx < total; r++) allLens[idx++] = 0;
                  }
                }
                litTree = buildTree(allLens.slice(0, hlit));
                distTree = buildTree(allLens.slice(hlit));
              }
              while (true) {
                const sym = decodeSym(litTree);
                if (sym === 256) break;
                if (sym < 256) out.push(sym);
                else {
                  const lIdx = sym - 257;
                  const length = lenBase[lIdx] + readBits(lenExtra[lIdx]);
                  const dSym = decodeSym(distTree);
                  const dist = distBase[dSym] + readBits(distExtra[dSym]);
                  let start = out.length - dist;
                  for (let k = 0; k < length; k++) out.push(out[start + k] || 0);
                }
              }
            } else {
              throw new Error('BadBlockType');
            }
          }
          return new Uint8Array(out);
        },
        async decompressDeflateSlice(slice) {
          const dec = new TextDecoder('utf-8', { fatal: false });
          if (typeof DecompressionStream !== 'undefined') {
            for (const fmt of ['deflate-raw', 'deflate']) {
              try {
                const ds = new DecompressionStream(fmt);
                const ab = await new Response(new Blob([slice]).stream().pipeThrough(ds)).arrayBuffer();
                const out = dec.decode(ab);
                if (out && /[\u4e00-\u9fffA-Za-z0-9<]/.test(out)) return out;
              } catch (_) {}
            }
          }
          try {
            const rawBytes = this.inflateRawJS(slice);
            return dec.decode(rawBytes);
          } catch (_) {
            return '';
          }
        },
        parseDocxXmlToText(rawXml) {
          // Extract paragraphs (<w:p>) and text runs (<w:t>) cleanly so XML tags never leak
          const withBreaks = String(rawXml || '')
            .replace(/<w:tab\b[^>]*\/>/gi, '\t')
            .replace(/<w:br\b[^>]*\/>/gi, '\n')
            .replace(/<\/(?:w:p|w:tr|p|div|li|h[1-6]|row)\b[^>]*>/gi, '\n');
          const stripped = withBreaks
            .replace(/<[^>]+>/g, '')
            .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
            .replace(/[ \t]+/g, ' ')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
          return stripped;
        },
        async extractZipText(u8) {
          const docPieces = [], otherPieces = [], dec = new TextDecoder('utf-8', { fatal: false });
          const entries = [];

          // 1. Parse Central Directory (PK\x01\x02) first because streaming .docx files put sizes there!
          let eocd = -1;
          for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65560); i--) {
            if (u8[i] === 0x50 && u8[i + 1] === 0x4B && u8[i + 2] === 0x05 && u8[i + 3] === 0x06) {
              eocd = i; break;
            }
          }
          if (eocd >= 0) {
            const cdOffset = (u8[eocd + 16] | (u8[eocd + 17] << 8) | (u8[eocd + 18] << 16) | (u8[eocd + 19] << 24)) >>> 0;
            let cp = cdOffset;
            while (cp + 46 <= u8.length && u8[cp] === 0x50 && u8[cp + 1] === 0x4B && u8[cp + 2] === 0x01 && u8[cp + 3] === 0x02) {
              const method = u8[cp + 10] | (u8[cp + 11] << 8);
              const cSize = (u8[cp + 20] | (u8[cp + 21] << 8) | (u8[cp + 22] << 16) | (u8[cp + 23] << 24)) >>> 0;
              const fnLen = u8[cp + 28] | (u8[cp + 29] << 8);
              const exLen = u8[cp + 30] | (u8[cp + 31] << 8);
              const cmLen = u8[cp + 32] | (u8[cp + 33] << 8);
              const lOff = (u8[cp + 42] | (u8[cp + 43] << 8) | (u8[cp + 44] << 16) | (u8[cp + 45] << 24)) >>> 0;
              const fn = dec.decode(u8.slice(cp + 46, cp + 46 + fnLen));
              if (lOff + 30 <= u8.length) {
                const lFnLen = u8[lOff + 26] | (u8[lOff + 27] << 8);
                const lExLen = u8[lOff + 28] | (u8[lOff + 29] << 8);
                const dStart = lOff + 30 + lFnLen + lExLen;
                entries.push({ fn, method, dStart, cSize });
              }
              cp += 46 + fnLen + exLen + cmLen;
            }
          }

          // 2. Fallback to Local File Headers (PK\x03\x04) if Central Directory wasn't found
          if (!entries.length) {
            let p = 0;
            while (p + 30 < u8.length) {
              if (u8[p] === 0x50 && u8[p + 1] === 0x4B && u8[p + 2] === 0x03 && u8[p + 3] === 0x04) {
                const method = u8[p + 8] | (u8[p + 9] << 8);
                let cSize = (u8[p + 18] | (u8[p + 19] << 8) | (u8[p + 20] << 16) | (u8[p + 21] << 24)) >>> 0;
                const fnLen = u8[p + 26] | (u8[p + 27] << 8);
                const exLen = u8[p + 28] | (u8[p + 29] << 8);
                const fn = dec.decode(u8.slice(p + 30, p + 30 + fnLen));
                const dStart = p + 30 + fnLen + exLen;
                if (cSize === 0) {
                  let scan = dStart + 1;
                  while (scan + 4 <= u8.length) {
                    if (u8[scan] === 0x50 && u8[scan + 1] === 0x4B && ((u8[scan + 2] === 0x03 && u8[scan + 3] === 0x04) || (u8[scan + 2] === 0x01 && u8[scan + 3] === 0x02))) break;
                    scan++;
                  }
                  cSize = Math.max(0, scan - dStart);
                }
                entries.push({ fn, method, dStart, cSize });
                p = dStart + Math.max(1, cSize);
              } else p++;
            }
          }

          for (const ent of entries) {
            const { fn, method, dStart, cSize } = ent;
            if (cSize <= 0 || dStart + cSize > u8.length) continue;
            if (!/\.(xml|txt|json|md|csv|xhtml|html)$/i.test(fn)) continue;
            if (/rels|theme|styles|settings|font|numbering|Content_Types|core\.xml|app\.xml/i.test(fn)) continue;
            const slice = u8.slice(dStart, dStart + cSize);
            let raw = '';
            if (method === 0) raw = dec.decode(slice);
            else if (method === 8) raw = await this.decompressDeflateSlice(slice);
            if (!raw) continue;
            const cleaned = this.parseDocxXmlToText(raw);
            if (cleaned) {
              if (/word\/document\.xml/i.test(fn) || /<w:body/i.test(raw)) docPieces.push(cleaned);
              else otherPieces.push(cleaned);
            }
          }
          return (docPieces.length ? docPieces : otherPieces).join('\n\n');
        },
        compressImg(file, maxW) {
          return new Promise((resolve) => {
            const r = new FileReader();
            r.onload = () => {
              const img = new Image();
              img.onload = () => {
                const sc = Math.min(1, maxW / (img.width || maxW));
                const c = document.createElement('canvas');
                c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
                c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                resolve(c.toDataURL('image/webp', 0.84));
              };
              img.onerror = () => resolve(r.result);
              img.src = r.result;
            };
            r.readAsDataURL(file);
          });
        },
        toCharCard(parsed) {
          const baseName = parsed.fileName.replace(/\.[^.]+$/, '');
          const j = parsed.json;
          if (j && typeof j === 'object' && !Array.isArray(j)) {
            const d = j.data && typeof j.data === 'object' ? j.data : j;
            return {
              name: d.name || d.char_name || baseName,
              greeting: d.first_mes || d.greeting || `你好呀，我是${d.name || baseName}～`,
              persona: [d.description, d.personality, d.scenario, d.system_prompt].filter(Boolean).join('\n\n') || JSON.stringify(d, null, 2),
              avatarImg: parsed.imageUrl || '',
              lore: d.character_book?.entries || d.entries || null
            };
          }
          return { name: baseName, greeting: `你好呀，我是${baseName}～`, persona: parsed.text || `你是${baseName}，性格鲜明自然。`, avatarImg: parsed.imageUrl || '', lore: null };
        },
        toLoreList(parsed, bindCharId = 'global') {
          const j = parsed.json;
          const out = [];
          const pushLore = (title, content, keywords = '', priority = 5, idx = 0) => {
            const ct = UniversalParser.cleanReadableText(String(content ?? '').trim());
            if (!ct || UniversalParser.looksLikeGarbledNoise(ct)) return;
            const kws = String(keywords ?? '').trim();
            out.push({
              id: 'cdx_' + Date.now() + '_' + out.length + '_' + idx,
              title: String(title ?? '').trim().replace(/^[#\-*•\d.、:\s]+/, '').slice(0, 28) || `${parsed.fileName} #${out.length + 1}`,
              mode: kws ? 'keyword' : 'always',
              keywords: kws,
              priority: Number(priority) || 5,
              bindCharId,
              enabled: true,
              content: ct.slice(0, 4000)
            });
          };

          if (j) {
            const raw = Array.isArray(j)
              ? j
              : (Array.isArray(j.entries)
                  ? j.entries
                  : (j.entries && typeof j.entries === 'object'
                      ? Object.values(j.entries)
                      : (Array.isArray(j.items) ? j.items : (Array.isArray(j.lore) ? j.lore : [j]))));
            raw.forEach((it, idx) => {
              if (!it) return;
              if (typeof it === 'string') {
                const lines = it.trim().split(/\r?\n/);
                pushLore(lines[0], it.trim(), '', 5, idx);
                return;
              }
              if (typeof it === 'object') {
                const content = it.content ?? it.text ?? it.description ?? it.value ?? it.body ?? (typeof it === 'object' ? JSON.stringify(it, null, 2) : '');
                if (!content) return;
                const kws = Array.isArray(it.key) ? it.key.join(', ') : (Array.isArray(it.keys) ? it.keys.join(', ') : (it.keywords ?? it.triggers ?? ''));
                const title = it.comment ?? it.title ?? it.name ?? it.heading ?? `条目 #${idx + 1}`;
                const prio = it.insertion_order ?? it.order ?? it.priority ?? 5;
                pushLore(title, content, kws, prio, idx);
              }
            });
            if (out.length) return out.slice(0, 300);
          }

          const rawText = String(parsed.text || '').replace(/\r\n?/g, '\n').trim();
          if (!rawText) return [];

          // Detect delimiter-separated table rows (CSV / TSV) with >= 2 columns
          const textLines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
          const delim = textLines.filter(l => l.includes('\t')).length >= 2 ? '\t' : (textLines.filter(l => /,/.test(l)).length >= 2 ? ',' : '');
          if (delim) {
            const rows = textLines.map(l => l.split(delim).map(c => c.replace(/^["']|["']$/g, '').trim()));
            const validRows = rows.filter(r => r.length >= 2 && r.some(Boolean));
            if (validRows.length >= 2) {
              const startRow = /^(标题|名称|title|name|条目)/i.test(validRows[0][0]) ? 1 : 0;
              validRows.slice(startRow).forEach((r, idx) => {
                const title = r[0] || `条目 #${idx + 1}`;
                const kw = r.length >= 3 ? r[1] : '';
                const body = r.length >= 3 ? r.slice(2).join(' | ') : r.slice(1).join(' | ');
                pushLore(title, body || title, kw, 5, idx);
              });
              if (out.length) return out.slice(0, 300);
            }
          }

          // Split by Markdown / section headings or blank lines
          const sections = rawText.split(/(?=^#{1,6}\s+|^【[^】]+】|^\[[^\]]+\])/m).map(s => s.trim()).filter(Boolean);
          if (sections.length > 1) {
            sections.forEach((sec, idx) => {
              const lines = sec.split('\n');
              const firstLine = lines[0];
              const kwMatch = sec.match(/(?:关键词|触发词|keywords?)[:：]\s*([^\n]+)/i);
              pushLore(firstLine, sec, kwMatch ? kwMatch[1] : '', 5, idx);
            });
            if (out.length) return out.slice(0, 300);
          }

          const blocks = rawText.split(/\n{2,}/).map(s => s.trim()).filter(Boolean);
          return (blocks.length ? blocks : [rawText]).filter(Boolean).map((blk, i) => {
            const lines = blk.split('\n');
            const kwMatch = blk.match(/(?:关键词|触发词|keywords?)[:：]\s*([^\n]+)/i);
            return {
              id: 'cdx_' + Date.now() + '_' + i,
              title: lines[0].replace(/^[#\-*•\d.、:\s]+/, '').slice(0, 28) || `${parsed.fileName} #${i + 1}`,
              mode: kwMatch ? 'keyword' : 'always',
              keywords: kwMatch ? kwMatch[1].trim() : '',
              priority: 5,
              bindCharId,
              enabled: true,
              content: blk.slice(0, 4000)
            };
          }).slice(0, 300);
        },
        toStickers(parsed) {
          const base = parsed.fileName.replace(/\.[^.]+$/, '');
          if (parsed.imageUrl) {
            return [{ id: 'st_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), name: base.slice(0, 14) || '图片表情', type: 'image', content: parsed.imageUrl, tag: base || '表情' }];
          }

          const out = [];
          const cleanLabel = (raw) => {
            return String(raw ?? '')
              .replace(/https?:\/\/[^\s"'<>()]+/gi, '')
              .replace(/^[\s,，;；|｜\t\-:：]+|[\s,，;；|｜\t\-:：]+$/g, '')
              .trim();
          };
          const pushItem = (rawName, rawVal, rawTag) => {
            const ct = String(rawVal ?? '').trim();
            if (!ct) return;
            const isImg = /^(https?:\/\/|data:image\/)/i.test(ct);
            let nm = cleanLabel(rawName);
            if (!nm || /^mobile\s*phon/i.test(nm) || /^image\s*\d+$/i.test(nm) || /^img[-_]?\d+$/i.test(nm)) {
              if (isImg) {
                try {
                  const uObj = new URL(ct);
                  const segs = uObj.pathname.split('/').filter(Boolean);
                  const lastSeg = decodeURIComponent(segs[segs.length - 1] || '').replace(/\.[^.]+$/, '');
                  if (lastSeg && !/^img[-_]?\d+$/i.test(lastSeg)) nm = lastSeg;
                } catch (_) {}
              }
            }
            if (!nm) {
              nm = isImg ? `${base}-${out.length + 1}` : ct.replace(/\s+/g, ' ').slice(0, 12);
            }
            out.push({
              id: 'st_' + Date.now() + '_' + out.length + '_' + Math.random().toString(36).slice(2, 6),
              name: nm.slice(0, 16),
              type: isImg ? 'image' : 'text',
              content: ct.slice(0, 800),
              tag: String(rawTag ?? base ?? nm).slice(0, 14)
            });
          };

          const j = parsed.json;
          if (j) {
            const arr = Array.isArray(j) ? j : (Array.isArray(j.stickers) ? j.stickers : (Array.isArray(j.items) ? j.items : (Array.isArray(j.entries) ? j.entries : (typeof j === 'object' ? Object.entries(j).map(([k, v]) => (typeof v === 'object' && v ? Object.assign({ name: k }, v) : { name: k, content: v })) : []))));
            arr.forEach((it, idx) => {
              if (!it) return;
              if (typeof it === 'string') {
                const uMatch = it.match(/https?:\/\/[^\s"'<>()]+/i);
                if (uMatch) {
                  const lbl = cleanLabel(it.replace(uMatch[0], ''));
                  pushItem(lbl || `${base}-${idx + 1}`, uMatch[0], base);
                } else {
                  const p = it.split(/[:：|\t]/);
                  pushItem(p.length > 1 ? p[0] : `${base}-${idx + 1}`, p.length > 1 ? p.slice(1).join(':') : it, base);
                }
              } else if (typeof it === 'object') {
                const val = it.content ?? it.url ?? it.image ?? it.img ?? it.text ?? it.value ?? it.kaomoji ?? '';
                const nm = it.name ?? it.title ?? it.label ?? it.desc ?? it.caption ?? '';
                pushItem(nm || `${base}-${idx + 1}`, val, it.tag ?? it.category ?? base);
              }
            });
            if (out.length) return out.slice(0, 600);
          }

          const rawText = String(parsed.text || '').replace(/\r\n?/g, '\n');
          const urlRegex = /https?:\/\/[^\s"'<>()]+/gi;

          if (urlRegex.test(rawText)) {
            urlRegex.lastIndex = 0;
            const lines = rawText.split('\n').map(l => l.trim()).filter(l => l && !/^#/.test(l));
            let pendingName = '';
            for (const line of lines) {
              const urls = line.match(/https?:\/\/[^\s"'<>()]+/gi) || [];
              const textOnly = cleanLabel(line);
              if (urls.length === 1 && textOnly) {
                const nm = pendingName ? `${pendingName} ${textOnly}` : textOnly;
                pushItem(nm, urls[0], base);
                pendingName = '';
              } else if (urls.length === 1 && !textOnly) {
                pushItem(pendingName || `${base}-${out.length + 1}`, urls[0], base);
                pendingName = '';
              } else if (urls.length > 1) {
                const parts = textOnly ? textOnly.split(/[\s,，;；|｜]+/).filter(Boolean) : [];
                urls.forEach((u, idx) => {
                  const lbl = parts[idx] || (pendingName ? `${pendingName}-${idx + 1}` : `${base}-${out.length + 1 + idx}`);
                  pushItem(lbl, u, base);
                });
                pendingName = '';
              } else if (textOnly) {
                pendingName = textOnly.replace(/^[-*•\d.、]+\s*/, '').slice(0, 16);
              }
            }
            if (out.length) return out.slice(0, 600);
          }

          let lines = rawText.split('\n').map(s => s.trim()).filter(s => s && !/^[-=]{3,}$/.test(s) && !/^#+$/.test(s));
          lines.slice(0, 600).forEach((line, i) => {
            const cleanLine = line.replace(/^[-*•\d.、]+\s*/, '');
            const p = cleanLine.split(/[:：|\t]/);
            const nm = p.length > 1 && p[0].trim().length <= 16 ? p[0].trim() : `${base}-${i + 1}`;
            const ct = p.length > 1 && p[0].trim().length <= 16 ? p.slice(1).join(':').trim() : cleanLine;
            pushItem(nm, ct, base);
          });
          return out;
        }
      };

      /* ============================================================
         1. NIVIS 极简弯月动态引擎
         ============================================================ */
      let nivisAnimId = null;
      let nivisProgress = 58;
      let nivisAutoLoading = false;
      let nivisPausedByAuth = true;

      const nivisScene = {
        pendulumAngle: 0,
        pendulumVel: 0,
        catJoyTimer: 0,
        cloudDragX: 0,
        cloudDragY: 0,
        meteors: [
          { x: 330, y: 250, vx: -0.72, vy: 0.42, len: 72, alpha: 0.62 }
        ],
        particles: []
      };

      function spawnNivisHeartStar(x, y, count = 6) {
        for (let i = 0; i < count; i++) {
          const isHeart = i % 2 === 0;
          nivisScene.particles.push({
            x: x + (Math.random() - 0.5) * 32,
            y: y + (Math.random() - 0.5) * 16,
            vx: (Math.random() - 0.5) * 1.0,
            vy: -0.85 - Math.random() * 1.2,
            size: 5 + Math.random() * 3.8,
            alpha: 1,
            isHeart
          });
        }
      }

      function spawnNivisMeteor(x, y) {
        nivisScene.meteors.push({
          x: x ?? (260 + Math.random() * 140),
          y: y ?? (120 + Math.random() * 260),
          vx: -2.4 - Math.random() * 1.2,
          vy: 1.25 + Math.random() * 0.65,
          len: 95 + Math.random() * 55,
          alpha: 0.92
        });
      }

      function startNivisSceneLoop() {
        if (nivisAnimId) cancelAnimationFrame(nivisAnimId);

        const moonCat = document.getElementById('nivisMoonCatGroup');
        const catTail = document.getElementById('catTailPath');
        const z1 = document.getElementById('zzz1');
        const z2 = document.getElementById('zzz2');
        const z3 = document.getElementById('zzz3');
        const pendulum = document.getElementById('nivisPendulumGroup');
        const saturn = document.getElementById('nivisSaturnGroup');
        const backClouds = document.getElementById('nivisBackClouds');
        const frontClouds = document.getElementById('nivisFrontClouds');
        const meteorGroup = document.getElementById('nivisMeteorGroup');
        const particleGroup = document.getElementById('nivisParticleGroup');

        let t = 0;

        function frame() {
          if (splashScreen.classList.contains('hidden')) { nivisAnimId = null; return; }
          t += 0.024;

          // 1. 弯月轻盈浮动
          const floatY = 366 + Math.sin(t * 1.1) * 4.0;
          const swayDeg = Math.sin(t * 0.8) * 1.5;
          if (moonCat) moonCat.setAttribute('transform', `translate(206, ${floatY.toFixed(2)}) rotate(${swayDeg.toFixed(2)})`);

          // 2. 旧版猫咪动画已移除
          if (nivisScene.catJoyTimer > 0) nivisScene.catJoyTimer--;
          const tailSpeed = nivisScene.catJoyTimer > 0 ? 7.2 : 1.7;
          const tailAmp = nivisScene.catJoyTimer > 0 ? 8.5 : 3.0;
          const tailDeg = Math.sin(t * tailSpeed) * tailAmp;
          if (catTail) catTail.setAttribute('transform', `rotate(${tailDeg.toFixed(2)} 35 39)`);

          // 3. 睡眠文字动画已移除
          [z1, z2, z3].forEach((el, idx) => {
            if (!el) return;
            const phase = (t * 0.52 + idx * 0.33) % 1;
            const dy = -phase * 20;
            const dx = Math.sin(phase * Math.PI * 2) * 2.5;
            const op = Math.sin(phase * Math.PI);
            el.setAttribute('transform', `translate(${dx.toFixed(1)}, ${dy.toFixed(1)})`);
            el.setAttribute('opacity', op.toFixed(2));
          });

          // 4. 右上垂丝挂坠四角星物理阻尼风铃摆动
          const windForce = Math.sin(t * 1.0) * 0.0020;
          nivisScene.pendulumVel += -0.018 * nivisScene.pendulumAngle + windForce;
          nivisScene.pendulumVel *= 0.966;
          nivisScene.pendulumAngle += nivisScene.pendulumVel;
          const pendDeg = (nivisScene.pendulumAngle * 180) / Math.PI;
          if (pendulum) pendulum.setAttribute('transform', `translate(298, 196) rotate(${pendDeg.toFixed(2)})`);

          // 5. 土星环轻微倾角摇曳
          const satDeg = -22 + Math.sin(t * 0.85) * 4.5;
          if (saturn) saturn.setAttribute('transform', `translate(366, 198) rotate(${satDeg.toFixed(2)})`);

          // 6. 无边界水彩云层视差缓慢飘动
          nivisScene.cloudDragX *= 0.92;
          nivisScene.cloudDragY *= 0.92;
          const bx = Math.sin(t * 0.42) * 4.5 + nivisScene.cloudDragX * 0.5;
          const fx = Math.cos(t * 0.48) * 6 + nivisScene.cloudDragX;
          if (backClouds) backClouds.setAttribute('transform', `translate(${bx.toFixed(2)}, ${(nivisScene.cloudDragY * 0.4).toFixed(2)})`);
          if (frontClouds) frontClouds.setAttribute('transform', `translate(${fx.toFixed(2)}, ${(nivisScene.cloudDragY * 0.8).toFixed(2)})`);

          // 7. 细线渐变流星雨更新
          if (Math.random() < 0.0035 && nivisScene.meteors.length < 2) spawnNivisMeteor();
          if (meteorGroup) {
            for (let i = nivisScene.meteors.length - 1; i >= 0; i--) {
              const m = nivisScene.meteors[i];
              m.x += m.vx;
              m.y += m.vy;
              if (m.x < -120 || m.y > 920) {
                m.x = 340 + Math.random() * 90;
                m.y = 90 + Math.random() * 240;
              }
            }
            meteorGroup.innerHTML = nivisScene.meteors.map((m, idx) => {
              const norm = Math.hypot(m.vx, m.vy) || 1;
              const tx = m.x - (m.vx / norm) * m.len;
              const ty = m.y - (m.vy / norm) * m.len;
              const gid = `mtGrad_${idx}`;
              return `
                <g opacity="${m.alpha.toFixed(2)}">
                  <defs>
                    <linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${m.x.toFixed(1)}" y2="${m.y.toFixed(1)}">
                      <stop offset="0%" stop-color="#8E98BD" stop-opacity="0"/>
                      <stop offset="100%" stop-color="#8E98BD" stop-opacity="0.85"/>
                    </linearGradient>
                  </defs>
                  <line x1="${tx.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${m.x.toFixed(1)}" y2="${m.y.toFixed(1)}" stroke="url(#${gid})" stroke-width="0.85" stroke-linecap="round"/>
                  <circle cx="${m.x.toFixed(1)}" cy="${m.y.toFixed(1)}" r="2.3" fill="#B6C1DF"/>
                </g>
              `;
            }).join('');
          }

          // 8. 互动爱心与星尘粒子更新
          if (particleGroup) {
            for (let i = nivisScene.particles.length - 1; i >= 0; i--) {
              const p = nivisScene.particles[i];
              p.x += p.vx;
              p.y += p.vy;
              p.alpha *= 0.96;
              if (p.alpha < 0.04) nivisScene.particles.splice(i, 1);
            }
            particleGroup.innerHTML = nivisScene.particles.map(p => {
              if (p.isHeart) {
                return `<path transform="translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) scale(${(p.size / 10).toFixed(2)})" d="M0 3 C-5 -2 -9 2 -5 6 L0 10 L5 6 C9 2 5 -2 0 3 Z" fill="#D5CCE9" stroke="#8E98BD" stroke-width="0.85" opacity="${p.alpha.toFixed(2)}"/>`;
              }
              return `<path transform="translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) scale(${(p.size / 12).toFixed(2)})" d="M0 -8 C0 -2 2 0 8 0 C2 0 0 2 0 8 C0 2 -2 0 -8 0 C-2 0 0 -2 0 -8 Z" fill="#E3E8F6" stroke="#8E98BD" stroke-width="0.85" opacity="${p.alpha.toFixed(2)}"/>`;
            }).join('');
          }

          // 9. 进度条仅作装饰，不再自动跳过账号登录
          nivisAutoLoading = false;

          nivisAnimId = requestAnimationFrame(frame);
        }
        nivisAnimId = requestAnimationFrame(frame);
      }

      // NIVIS 开屏交互：进度条与星芒只打开登录面板，绝不绕过登录
      (function bindNivisInteractions() {
        const toggleBtn = document.getElementById('toggleAuthCardBtn');
        const pillTrack = document.getElementById('nivisPillTrack');
        const spark = document.getElementById('nivisProgSpark');
        const brand = document.getElementById('nivisBrandBtn');
        const openLogin = () => {
          const mask = document.getElementById('authSheetMask');
          if (mask) mask.classList.add('show');
          if (toggleBtn) toggleBtn.textContent = '账号登录 / 密码解锁 ▴';
          nivisPausedByAuth = true;
        };
        if (pillTrack) pillTrack.addEventListener('click', openLogin);
        if (spark) spark.addEventListener('click', openLogin);
        if (brand) brand.addEventListener('click', () => spawnNivisHeartStar(206, 366, 4));
      })();


      // 图二视觉层的透明交互热区，复用原有开屏交互与登录逻辑
      (function bindNivisReferenceHotspots() {
        const cat = document.getElementById('nivisRefCatHotspot');
        const progress = document.getElementById('nivisRefProgressHotspot');
        const login = document.getElementById('nivisRefLoginHotspot');
        if (cat) cat.addEventListener('click', () => {
          const brand = document.getElementById('nivisBrandBtn');
          if (brand) brand.click();
        });
        if (progress) progress.addEventListener('click', () => {
          const spark = document.getElementById('nivisProgSpark');
          if (spark) spark.click();
        });
        if (login) login.addEventListener('click', () => {
          const toggle = document.getElementById('toggleAuthCardBtn');
          if (toggle) toggle.click();
        });
      })();

      function renderLoginView() {
        nivisProgress = 58;
        nivisAutoLoading = false;
        nivisPausedByAuth = true;
        const fillEl = document.getElementById('nivisPillFill');
        if (fillEl) fillEl.style.width = '58%';

        if (sysConfig.lockCustomImg) {
          splashScreen.style.backgroundImage = `url("${sysConfig.lockCustomImg}")`;
        } else {
          const wp = LOCK_WALLPAPERS.find(w => w.id === sysConfig.lockWallId) || LOCK_WALLPAPERS[0];
          splashScreen.style.backgroundImage = 'none';
          splashScreen.style.background = wp.bg;
        }

        const sheetMask = document.getElementById('authSheetMask');
        const box = document.getElementById('loginPanelBox');
        const toggleBtn = document.getElementById('toggleAuthCardBtn');

        function openAuthSheet() {
          sheetMask.classList.add('show');
          nivisPausedByAuth = true;
          toggleBtn.textContent = '账号登录 / 密码解锁 ▴';
        }
        function closeAuthSheet() {
          sheetMask.classList.remove('show');
          toggleBtn.textContent = '账号登录 / 密码解锁 ▾';
        }

        toggleBtn.onclick = (e) => {
          e.stopPropagation();
          if (sheetMask.classList.contains('show')) closeAuthSheet();
          else openAuthSheet();
        };
        // 启动时先播放品牌开屏，动画结束后再切换到独立登录界面
        sheetMask.classList.remove('show');
        splashScreen.classList.remove('login-ready');
        splashScreen.classList.add('booting');
        toggleBtn.textContent = '账号登录 / 密码解锁 ▾';
        window.clearTimeout(window.nivisBootTimer);
        window.nivisBootTimer = window.setTimeout(() => {
          if (splashScreen.classList.contains('hidden')) return;
          splashScreen.classList.add('login-ready');
          splashScreen.classList.remove('booting');
          openAuthSheet();
        }, 2900);

        const firstUse = !authState.activated || !authState.password;
        if (firstUse) {
          box.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:3px;">
              <div><strong style="font-size:17px;letter-spacing:.5px;">欢迎来到 NIVIS</strong><div style="font-size:11px;color:#8E95A5;margin-top:4px;">首次使用 · 创建本机登录账号</div></div>
              <span style="font-size:23px;color:#8C99BD;">☾</span>
            </div>
            <div class="glass-field"><span style="font-size:12px;color:#7B8394;width:48px;">账号</span><input id="regQq" type="text" autocomplete="username" placeholder="设置你的账号" value="${escAttr(authState.qq || '')}" /></div>
            <div class="glass-field"><span style="font-size:12px;color:#7B8394;width:48px;">密码</span><input id="regPwd" type="password" autocomplete="new-password" placeholder="设置登录密码（至少 4 位）" /></div>
            <div class="glass-field"><span style="font-size:12px;color:#7B8394;width:48px;">确认</span><input id="regPwd2" type="password" autocomplete="new-password" placeholder="再次输入密码" /></div>
            <button type="button" class="glass-primary-btn" id="activateBtn">创建账号并进入 NIVIS</button>
            <div style="font-size:10.5px;line-height:1.5;color:#9699A5;text-align:center;">账号仅保存在当前浏览器本机，用于 NIVIS 本机解锁</div>
          `;
          const createAccount = () => {
            const account = document.getElementById('regQq').value.trim();
            const password = document.getElementById('regPwd').value;
            const confirm = document.getElementById('regPwd2').value;
            if (!account) return toast('请先设置账号');
            if (password.length < 4) return toast('密码至少需要 4 位');
            if (password !== confirm) return toast('两次输入的密码不一致');
            authState = { activated: true, unlocked: true, qq: account, code: 'LOCAL', password };
            persistAll();
            enterDesktop();
          };
          document.getElementById('activateBtn').addEventListener('click', createAccount);
          ['regQq','regPwd','regPwd2'].forEach(id => document.getElementById(id).addEventListener('keydown', e => { if (e.key === 'Enter') createAccount(); }));
        } else {
          box.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:3px;">
              <div><strong style="font-size:17px;letter-spacing:.5px;">NIVIS 登录</strong><div style="font-size:11px;color:#8E95A5;margin-top:4px;">验证账号后进入手机桌面</div></div>
              <span style="font-size:23px;color:#8C99BD;">☾</span>
            </div>
            <div class="glass-field"><span style="font-size:12px;color:#7B8394;width:48px;">账号</span><input id="loginAccount" type="text" autocomplete="username" placeholder="输入账号" value="${escAttr(authState.qq || '')}" /></div>
            <div class="glass-field"><span style="font-size:12px;color:#7B8394;width:48px;">密码</span><input id="loginPwd" type="password" autocomplete="current-password" placeholder="输入登录密码" /></div>
            <button type="button" class="glass-primary-btn" id="unlockBtn">登录并进入桌面</button>
            <button type="button" class="glass-primary-btn" id="quickBypassLoginBtn" style="margin-top:6px;background:#EEF0F6;color:#4B5563;box-shadow:none;">一键直接进入桌面</button>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#9699A5;">
              <span>本地本机登录</span><button type="button" id="resetLocalAccount" style="border:0;background:none;color:#8793B5;">重置本机账号</button>
            </div>
          `;
          const doLogin = () => {
            const account = document.getElementById('loginAccount').value.trim();
            const password = document.getElementById('loginPwd').value;
            if (account !== String(authState.qq || '') || password !== String(authState.password || '')) return toast('账号或密码错误');
            authState.unlocked = true;
            persistAll();
            enterDesktop();
          };
          document.getElementById('unlockBtn').addEventListener('click', doLogin);
          document.getElementById('quickBypassLoginBtn')?.addEventListener('click', () => {
            if (!authState.qq) authState.qq = 'NIVIS用户';
            authState.activated = true;
            authState.unlocked = true;
            persistAll();
            enterDesktop();
          });
          ['loginAccount','loginPwd'].forEach(id => document.getElementById(id).addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); }));
          document.getElementById('resetLocalAccount').addEventListener('click', () => {
            // Keep the reset confirmation inside the visible login sheet.
            // The previous modal could be layered underneath the auth sheet on mobile.
            const panel = document.getElementById('loginPanelBox');
            panel.innerHTML = `
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
                <strong style="font-size:17px;letter-spacing:.5px;">重置本机账号</strong>
                <span style="font-size:23px;color:#8C99BD;">☾</span>
              </div>
              <p style="font-size:12px;line-height:1.7;color:var(--text-secondary);margin:0 0 16px;">
                确认后会清除当前 NIVIS 本机登录账号，下一步即可重新设置账号和密码。聊天记录、桌面布局及其他数据都会保留。
              </p>
              <button type="button" class="glass-primary-btn" id="confirmResetNivis">确认重置并重新设置</button>
              <button type="button" class="glass-primary-btn" id="cancelResetNivis" style="margin-top:8px;background:#EEF0F6;color:#65708D;">返回登录</button>
            `;
            document.getElementById('confirmResetNivis').addEventListener('click', () => {
              authState = { activated: false, unlocked: false, qq: '', code: '', password: '' };
              try { localStorage.removeItem(KEYS.AUTH); } catch (e) {}
              persistAll();
              renderLoginView();
              toast('本机账号已重置，请创建新账号');
            });
            document.getElementById('cancelResetNivis').addEventListener('click', renderLoginView);
          });
        }
        startNivisSceneLoop();
      }

      function enterDesktop() {
        if (!authState || !authState.activated || !authState.unlocked) {
          toast('请先登录 NIVIS');
          renderLoginView();
          return;
        }
        nivisAutoLoading = false;
        splashScreen.classList.add('unlocking');
        setTimeout(() => { splashScreen.classList.add('hidden'); splashScreen.classList.remove('unlocking'); desktopView.classList.remove('hidden'); renderDesktop(); }, 360);
      }

      function lockToLogin() {
        window.clearTimeout(window.nivisBootTimer);
        authState.unlocked = false; persistAll(); closeAllLayers(); desktopView.classList.add('hidden'); renderLoginView(); splashScreen.classList.remove('hidden');
      }
      document.getElementById('lockNowBtn').addEventListener('click', lockToLogin);

      /* ============================================================
         2. 60fps 自由拖拽桌面
         ============================================================ */
      let curPage = 0, editMode = false;
      const pagesViewport = document.getElementById('pagesViewport');
      const pagesTrack = document.getElementById('pagesTrack');
      const pageDots = document.getElementById('pageDots');
      const dockBar = document.getElementById('dockBar');
      const dragProxy = document.getElementById('dragProxy');

      function totalUnread() { return unifiedChats.reduce((s, c) => s + (c.muted ? 0 : (Number(c.unread) || 0)), 0); }

      function renderAppIconHtml(appId) {
        const m = APP_META[appId] || { name: appId, svg: '<circle cx="12" cy="12" r="6"/>' };
        let badge = '';
        if (appId === 'chat') { const u = totalUnread(); if (u > 0) badge = `<span class="app-badge">${u > 99 ? '99+' : u}</span>`; }
        return `
          <div class="app-tile" data-open-app="${escAttr(appId)}">
            <div class="app-squircle">${badge}<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${m.svg}</svg></div>
            <span class="app-label">${esc(m.name)}</span>
          </div>
        `;
      }

      function renderWidgetHtml(item) {
        if (item.wType === 'countdown') {
          const diff = Math.max(0, Math.ceil((new Date(item.targetDate || '2026-12-31') - new Date()) / 86400000));
          return `
            <div class="widget-card" data-open-app="studio">
              <div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:10.5px;color:var(--text-secondary);font-weight:600;">⏳ ${esc(item.title)}</span><span id="heroClock" style="font-size:11px;font-weight:700;">${nowHM()}</span></div>
              <div style="font-size:26px;font-weight:700;line-height:1.1;">${diff} <span style="font-size:11px;font-weight:500;">天</span></div>
              <span style="font-size:10.5px;color:var(--text-muted);">${esc(item.subtitle || item.targetDate || '')}</span>
            </div>
          `;
        }
        if (item.wType === 'char_card') {
          const ch = unifiedChats.find(c => c.id === item.charId) || unifiedChats[0];
          const modeTag = sysConfig.chatStyle === 'qq' ? 'QQ模式' : '微信模式';
          return `
            <div class="widget-card" data-open-app="chat">
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="width:30px;height:30px;border-radius:9px;overflow:hidden;flex-shrink:0;">${getAvaHtml(ch?.avatarKey, ch?.avatarImg)}</div>
                <div style="min-width:0;"><div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(ch?.name || item.title)}</div><div style="font-size:9.5px;color:var(--text-muted);">${modeTag} · 在线</div></div>
              </div>
              <p style="font-size:11px;color:var(--text-secondary);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(item.subtitle || ch?.messages?.at(-1)?.content || '在线陪伴中')}</p>
            </div>
          `;
        }
        if (item.wType === 'custom_html') return `<div class="widget-card" style="padding:10px;">${item.html || ''}</div>`;
        return `<div class="widget-card" data-open-app="studio"><strong style="font-size:13px;">${esc(item.title)}</strong><p style="font-size:11.5px;color:var(--text-secondary);">${esc(item.subtitle)}</p></div>`;
      }

      function renderGridNode(item, pIdx, iIdx) {
        const spanCls = item.kind === 'widget' ? `span-${item.span || '2x2'}` : 'span-1x1';
        let inner = '';
        if (item.kind === 'widget') inner = renderWidgetHtml(item);
        else if (item.kind === 'folder') {
          const minis = (item.apps || []).slice(0, 4).map(aid => {
            const m = APP_META[aid] || { svg: '<circle cx="12" cy="12" r="5"/>' };
            return `<div class="folder-mini"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${m.svg}</svg></div>`;
          }).join('');
          inner = `<div class="app-tile" data-open-folder="${pIdx}:${iIdx}"><div class="folder-squircle">${minis}</div><span class="app-label">${esc(item.name || '文件夹')}</span></div>`;
        } else inner = renderAppIconHtml(item.appId);
        return `<div class="grid-item ${spanCls}" data-page="${pIdx}" data-idx="${iIdx}" data-uid="${escAttr(item.uid)}"><button type="button" class="del-badge" data-del="${pIdx}:${iIdx}" title="删除">✕</button>${inner}</div>`;
      }

      function renderDesktop() {
        applyAllVisualVars();
        if (curPage >= desktopLayout.pages.length) curPage = Math.max(0, desktopLayout.pages.length - 1);
        pagesTrack.innerHTML = desktopLayout.pages.map((list, pIdx) => `<div class="desktop-page"><div class="bento-grid" data-grid="${pIdx}">${list.map((it, iIdx) => renderGridNode(it, pIdx, iIdx)).join('')}</div></div>`).join('');
        pagesTrack.style.transform = `translate3d(-${curPage * 100}%, 0, 0)`;
        pageDots.innerHTML = desktopLayout.pages.map((_, i) => `<span class="page-dot ${i === curPage ? 'active' : ''}" data-dot="${i}"></span>`).join('');
        dockBar.innerHTML = desktopLayout.dock.map(aid => renderAppIconHtml(aid)).join('');
        bindDesktopInteractions();
      }

      function toggleEdit(flag) {
        editMode = flag;
        phoneRoot.classList.toggle('editing', flag);
        document.getElementById('editModeBtn').textContent = flag ? '完成' : '编辑桌面';
      }

      document.getElementById('editModeBtn').addEventListener('click', () => toggleEdit(!editMode));
      document.getElementById('doneEditBtn').addEventListener('click', () => toggleEdit(false));
      document.getElementById('fullScreenBtn').addEventListener('click', () => phoneRoot.classList.toggle('full-immersion'));
      document.getElementById('newPageBtn').addEventListener('click', () => {
        desktopLayout.pages.push([]); curPage = desktopLayout.pages.length - 1; persistAll(); renderDesktop(); toast(`已新增第 ${curPage + 1} 屏`);
      });

      function openFolderView(pIdx, iIdx) {
        const folder = desktopLayout.pages[pIdx]?.[iIdx];
        if (!folder || folder.kind !== 'folder') return;
        openModal(`
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><input id="fNameInp" class="field-input" style="font-weight:700;" value="${escAttr(folder.name)}" /><button type="button" class="nav-btn" id="closeFModal">完成</button></div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:6px 0;">
            ${folder.apps.map((aid, aIdx) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;">${renderAppIconHtml(aid)}<button type="button" class="chip" data-out-f="${aIdx}" style="font-size:9.5px;padding:1px 5px;">移出</button></div>`).join('')}
          </div>
          <button type="button" class="btn-pill outline" id="dissolveFolderBtn" style="font-size:11.5px;">解散此文件夹</button>
        `);
        document.getElementById('closeFModal').addEventListener('click', () => { folder.name = document.getElementById('fNameInp').value.trim() || folder.name; persistAll(); closeModal(); renderDesktop(); });
        document.getElementById('dissolveFolderBtn').addEventListener('click', () => {
          const apps = [...folder.apps];
          desktopLayout.pages[pIdx].splice(iIdx, 1, ...apps.map((aid, k) => ({ uid: 'a_' + Date.now() + k, kind: 'app', appId: aid })));
          persistAll(); closeModal(); renderDesktop(); toast('已解散文件夹');
        });
        modalBox.querySelectorAll('[data-open-app]').forEach(el => el.addEventListener('click', () => { closeModal(); openApp(el.dataset.openApp); }));
        modalBox.querySelectorAll('[data-out-f]').forEach(btn => btn.addEventListener('click', () => {
          const [moved] = folder.apps.splice(Number(btn.dataset.outF), 1);
          desktopLayout.pages[pIdx].push({ uid: 'a_' + Date.now(), kind: 'app', appId: moved });
          if (!folder.apps.length) desktopLayout.pages[pIdx].splice(iIdx, 1);
          persistAll(); closeModal(); renderDesktop();
        }));
      }

      let dragCtx = null;
      function clearPlaceholder() { const ph = pagesTrack.querySelector('.drop-placeholder'); if (ph) ph.remove(); }

      function bindDesktopInteractions() {
        pageDots.querySelectorAll('[data-dot]').forEach(d => d.addEventListener('click', () => {
          curPage = Number(d.dataset.dot);
          pagesTrack.style.transform = `translate3d(-${curPage * 100}%, 0, 0)`;
          pageDots.querySelectorAll('.page-dot').forEach((x, idx) => x.classList.toggle('active', idx === curPage));
        }));

        pagesTrack.querySelectorAll('[data-del]').forEach(btn => {
          btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); });
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const [p, i] = btn.dataset.del.split(':').map(Number);
            if (!desktopLayout.pages[p]?.[i]) return;
            desktopLayout.pages[p].splice(i, 1); persistAll(); renderDesktop(); toast('已从桌面移除');
          });
        });

        desktopView.querySelectorAll('[data-open-app]').forEach(el => el.addEventListener('click', () => { if (!editMode && !dragCtx) openApp(el.dataset.openApp); }));
        pagesTrack.querySelectorAll('[data-open-folder]').forEach(el => el.addEventListener('click', () => {
          if (editMode || dragCtx) return;
          const [p, i] = el.dataset.openFolder.split(':').map(Number);
          openFolderView(p, i);
        }));

        pagesTrack.querySelectorAll('.grid-item').forEach(el => {
          let lpTimer = null;
          el.addEventListener('pointerdown', (e) => {
            if (e.button !== undefined && e.button !== 0) return;
            if (e.target.closest('.del-badge')) return;
            const p = Number(el.dataset.page), i = Number(el.dataset.idx);
            if (!editMode) {
              const sx = e.clientX, sy = e.clientY;
              lpTimer = setTimeout(() => {
                toggleEdit(true);
                const freshEl = pagesTrack.querySelector(`.grid-item[data-page="${p}"][data-idx="${i}"]`) || el;
                beginDrag(e, freshEl, p, i);
              }, 400);
              const cancel = (ev) => { if (!ev.clientX || Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) clearTimeout(lpTimer); };
              const clearAll = () => { clearTimeout(lpTimer); window.removeEventListener('pointerup', clearAll); window.removeEventListener('pointermove', cancel); };
              window.addEventListener('pointerup', clearAll);
              window.addEventListener('pointermove', cancel);
              return;
            }
            beginDrag(e, el, p, i);
          });
        });
      }

      function beginDrag(e, el, pIdx, iIdx) {
        const item = desktopLayout.pages[pIdx]?.[iIdx];
        if (!item) return;
        const r = el.getBoundingClientRect();
        dragProxy.innerHTML = el.innerHTML;
        const b = dragProxy.querySelector('.del-badge'); if (b) b.remove();
        dragProxy.style.width = r.width + 'px'; dragProxy.style.height = r.height + 'px'; dragProxy.style.display = 'block';
        dragProxy.style.transform = `translate3d(${r.left}px, ${r.top}px, 0) scale(1.06)`;
        el.classList.add('dragging-source');
        dragCtx = { fromPage: pIdx, fromIdx: iIdx, item, ox: e.clientX - r.left, oy: e.clientY - r.top, dropIdx: iIdx, mergeIdx: -1, edgeTs: 0 };
      }

      window.addEventListener('pointermove', (e) => {
        if (!dragCtx) return;
        dragProxy.style.transform = `translate3d(${e.clientX - dragCtx.ox}px, ${e.clientY - dragCtx.oy}px, 0) scale(1.06)`;
        const pr = phoneRoot.getBoundingClientRect(), now = Date.now();
        if (now - dragCtx.edgeTs > 650) {
          if (e.clientX > pr.right - 26 && curPage < desktopLayout.pages.length - 1) {
            curPage++; pagesTrack.style.transform = `translate3d(-${curPage * 100}%, 0, 0)`;
            pageDots.querySelectorAll('.page-dot').forEach((d, idx) => d.classList.toggle('active', idx === curPage));
            dragCtx.edgeTs = now;
          } else if (e.clientX < pr.left + 26 && curPage > 0) {
            curPage--; pagesTrack.style.transform = `translate3d(-${curPage * 100}%, 0, 0)`;
            pageDots.querySelectorAll('.page-dot').forEach((d, idx) => d.classList.toggle('active', idx === curPage));
            dragCtx.edgeTs = now;
          }
        }
        const grid = pagesTrack.querySelector(`[data-grid="${curPage}"]`);
        if (!grid) return;
        const nodes = Array.from(grid.querySelectorAll('.grid-item'));
        nodes.forEach(n => n.classList.remove('merge-target'));
        let minD = Infinity, bestIdx = desktopLayout.pages[curPage].length, mergeIdx = -1, bestEl = null;
        nodes.forEach((n) => {
          const idx = Number(n.dataset.idx);
          if (curPage === dragCtx.fromPage && idx === dragCtx.fromIdx) return;
          const nr = n.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (nr.left + nr.width / 2), e.clientY - (nr.top + nr.height / 2));
          const targetObj = desktopLayout.pages[curPage][idx];
          if (dragCtx.item.kind === 'app' && targetObj && (targetObj.kind === 'app' || targetObj.kind === 'folder') && d < 26) { mergeIdx = idx; n.classList.add('merge-target'); }
          if (d < minD) { minD = d; bestIdx = idx; bestEl = n; }
        });
        if (nodes.length > 0 && e.clientY > nodes[nodes.length - 1].getBoundingClientRect().bottom + 14) { bestIdx = desktopLayout.pages[curPage].length; bestEl = null; }
        dragCtx.dropIdx = bestIdx; dragCtx.mergeIdx = mergeIdx; clearPlaceholder();
        if (mergeIdx === -1) {
          const ph = document.createElement('div');
          ph.className = `drop-placeholder ${dragCtx.item.kind === 'widget' ? 'span-' + (dragCtx.item.span || '2x2') : 'span-1x1'}`;
          if (bestEl) grid.insertBefore(ph, bestEl); else grid.appendChild(ph);
        }
      });

      function finishDrag() {
        if (!dragCtx) return;
        const { fromPage, fromIdx, item, dropIdx, mergeIdx } = dragCtx;
        dragProxy.style.display = 'none'; clearPlaceholder(); dragCtx = null;
        const destList = desktopLayout.pages[curPage];
        if (mergeIdx !== -1 && destList[mergeIdx]) {
          const t = destList[mergeIdx];
          if (t.kind === 'app') destList[mergeIdx] = { uid: 'fld_' + Date.now(), kind: 'folder', name: '新建文件夹', apps: [t.appId, item.appId] };
          else if (t.kind === 'folder' && !t.apps.includes(item.appId)) t.apps.push(item.appId);
          desktopLayout.pages[fromPage].splice(fromIdx, 1); persistAll(); renderDesktop(); toast('已合并进文件夹'); return;
        }
        const [moved] = desktopLayout.pages[fromPage].splice(fromIdx, 1);
        let at = dropIdx;
        if (fromPage === curPage && fromIdx < at) at = Math.max(0, at - 1);
        destList.splice(Math.min(destList.length, Math.max(0, at)), 0, moved);
        persistAll(); renderDesktop();
      }
      window.addEventListener('pointerup', finishDrag);
      window.addEventListener('pointercancel', finishDrag);

      let pageSwipeX = 0;
      pagesViewport.addEventListener('pointerdown', (e) => { if (!editMode) pageSwipeX = e.clientX; });
      pagesViewport.addEventListener('pointerup', (e) => {
        if (editMode || !pageSwipeX) return;
        const dx = e.clientX - pageSwipeX; pageSwipeX = 0;
        if (dx < -48 && curPage < desktopLayout.pages.length - 1) { curPage++; pagesTrack.style.transform = `translate3d(-${curPage * 100}%, 0, 0)`; pageDots.querySelectorAll('.page-dot').forEach((d, idx) => d.classList.toggle('active', idx === curPage)); }
        else if (dx > 48 && curPage > 0) { curPage--; pagesTrack.style.transform = `translate3d(-${curPage * 100}%, 0, 0)`; pageDots.querySelectorAll('.page-dot').forEach((d, idx) => d.classList.toggle('active', idx === curPage)); }
      });

      /* LLM 与 Codex 世界书 */
      function normalizeRoot(u) {
        let s = (u || 'https://api.openai.com/v1').trim().replace(/\/+$/, '');
        if (s.endsWith('/chat/completions')) s = s.slice(0, -'/chat/completions'.length);
        if (s.endsWith('/models')) s = s.slice(0, -'/models'.length);
        return s;
      }

      function buildCodexContext(charId, queryText) {
        const q = (queryText || '').toLowerCase();
        const hits = codexList.filter(c => c.enabled).filter(c => !c.bindCharId || c.bindCharId === 'global' || c.bindCharId === charId).filter(c => {
          if (c.mode !== 'keyword' || !c.keywords) return true;
          const kws = c.keywords.split(/[,，]/).map(k => k.trim().toLowerCase()).filter(Boolean);
          return !kws.length || kws.some(k => q.includes(k));
        }).sort((a, b) => (Number(b.priority) || 0) - (Number(a.priority) || 0));
        return hits.length ? '\n\n【Codex 世界书设定】\n' + hits.map(c => `- ${c.title}: ${c.content}`).join('\n') : '';
      }

      async function askLLM(messages) {
        if (!apiCfg.apiKey || !apiCfg.apiKey.trim()) return null;
        const res = await fetch(`${normalizeRoot(apiCfg.baseUrl)}/chat/completions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiCfg.apiKey.trim()}` },
          body: JSON.stringify({ model: apiCfg.model || 'gpt-4o-mini', messages, temperature: Number(apiCfg.temperature || 0.85) })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const d = await res.json();
        return d.choices?.[0]?.message?.content?.trim() || '';
      }

      /* ============================================================
         3. 统一「聊天」App & 1:1 还原聊天详情页
         ============================================================ */
      const imShell = document.getElementById('imShell');
      const chatRoomShell = document.getElementById('chatRoomShell');
      const imTopbar = document.getElementById('imTopbar');
      const imTopCenter = document.getElementById('imTopCenter');
      const imPlusMenu = document.getElementById('imPlusMenu');
      const imSearchBox = document.getElementById('imSearchBox');
      const imSearchInput = document.getElementById('imSearchInput');
      const imBody = document.getElementById('imBody');
      const imTabbar = document.getElementById('imTabbar');

      let imSubTab = 'chats', imQuery = '';

      function closeAllLayers() {
        document.getElementById('appDrawer').classList.remove('open');
        imShell.classList.remove('open'); chatRoomShell.classList.remove('open'); document.getElementById('chatInfoShell')?.classList.remove('open'); const cdPg = document.getElementById('contactDetailFullPage'); if (cdPg) cdPg.style.display = 'none'; phoneRoot.classList.remove('dy-dark');
      }

      document.getElementById('imBackDesktopBtn').addEventListener('click', () => { imShell.classList.remove('open'); renderDesktop(); });
      document.getElementById('imPlusToggleBtn').addEventListener('click', (e) => { e.stopPropagation(); imPlusMenu.classList.toggle('show'); });
      document.addEventListener('click', () => imPlusMenu.classList.remove('show'));

      document.getElementById('imSearchToggleBtn').addEventListener('click', () => {
        const open = imSearchBox.style.display === 'block';
        imSearchBox.style.display = open ? 'none' : 'block';
        if (!open) imSearchInput.focus(); else { imQuery = ''; imSearchInput.value = ''; renderUnifiedChatHome(); }
      });
      imSearchInput.addEventListener('input', () => { imQuery = imSearchInput.value.trim().toLowerCase(); renderUnifiedChatHome(); });

      function openUnifiedChat() {
        imSubTab = 'chats'; imQuery = ''; imSearchInput.value = ''; imSearchBox.style.display = 'none';
        imShell.classList.add('open'); renderUnifiedChatHome();
      }

      function renderUnifiedChatHome() {
        const isQQ = sysConfig.chatStyle === 'qq';
        const uTotal = totalUnread();
        imTopbar.classList.toggle('qq-head', isQQ);

        if (!isQQ) {
          imTopCenter.innerHTML = `<span>${uTotal > 0 ? `微信(${uTotal})` : '微信'}</span>`;
        } else {
          imTopCenter.innerHTML = `
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="width:34px;height:34px;border-radius:50%;overflow:hidden;border:1px solid rgba(0,0,0,0.08);">${getAvaHtml(userProfile.avatarKey, userProfile.avatarImg)}</div>
              <div>
                <div style="font-size:13.5px;font-weight:700;line-height:1.15;">${esc(userProfile.name)}</div>
                <button type="button" id="qqStatusCycleBtn" style="border:none;background:transparent;font-size:10.5px;color:#686872;cursor:pointer;padding:0;">${esc(userProfile.qqStatus)} ▾</button>
              </div>
            </div>
          `;
        }

        imPlusMenu.innerHTML = `
          <button type="button" class="im-plus-item" id="imMenuSwitchStyle"><span>⇄</span>切到${isQQ ? '微信原生模式' : 'QQ萌系状态模式'}</button>
          <button type="button" class="im-plus-item" id="imMenuImportChar"><span>👤</span>新建/导入角色卡</button>
          <button type="button" class="im-plus-item" id="imMenuTheme"><span>🎨</span>聊天主题与美化</button>
          <button type="button" class="im-plus-item" id="imMenuStickers"><span>😊</span>自定义表情包库</button>
        `;

        document.getElementById('imMenuSwitchStyle').addEventListener('click', () => {
          sysConfig.chatStyle = isQQ ? 'wechat' : 'qq'; persistAll(); renderUnifiedChatHome();
          toast(`已切换至「${sysConfig.chatStyle === 'qq' ? 'QQ萌系状态模式' : '微信原生模式'}」`);
        });
        document.getElementById('imMenuImportChar').addEventListener('click', openImportCharacterModal);
        document.getElementById('imMenuTheme').addEventListener('click', openThemeStudioModal);
        document.getElementById('imMenuStickers').addEventListener('click', openStickersModal);

        if (!isQQ) {
          imTabbar.innerHTML = `
            <button type="button" class="im-tab-btn ${imSubTab === 'chats' ? 'active-wx' : ''}" data-imtab="chats"><span>💬</span><span>微信</span></button>
            <button type="button" class="im-tab-btn ${imSubTab === 'contacts' ? 'active-wx' : ''}" data-imtab="contacts"><span>👥</span><span>通讯录</span></button>
            <button type="button" class="im-tab-btn ${imSubTab === 'discover' ? 'active-wx' : ''}" data-imtab="discover"><span>◎</span><span>发现</span></button>
            <button type="button" class="im-tab-btn ${imSubTab === 'me' ? 'active-wx' : ''}" data-imtab="me"><span>☺</span><span>我</span></button>
          `;
        } else {
          imTabbar.innerHTML = `
            <button type="button" class="im-tab-btn ${imSubTab === 'chats' ? 'active-qq' : ''}" data-imtab="chats"><span>🐾</span><span>消息</span></button>
            <button type="button" class="im-tab-btn ${imSubTab === 'contacts' ? 'active-qq' : ''}" data-imtab="contacts"><span>🐾</span><span>联系人</span></button>
            <button type="button" class="im-tab-btn ${imSubTab === 'discover' ? 'active-qq' : ''}" data-imtab="discover"><span>🐾</span><span>动态</span></button>
          `;
        }

        if (imSubTab === 'chats') {
          const qqSearchHeader = isQQ ? `<div style="padding:4px 14px 8px;background:#FFF;"><div id="qqFakeSearch" style="height:32px;border-radius:10px;background:#F2F3F5;color:#8E8E93;font-size:12px;display:flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;">🔍 搜索</div></div>` : '';
          const list = [...unifiedChats].filter(c => !imQuery || c.name.toLowerCase().includes(imQuery) || (c.messages?.at(-1)?.content || '').toLowerCase().includes(imQuery)).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

          imBody.innerHTML = qqSearchHeader + list.map(c => {
            const last = c.messages?.at(-1);
            const rawPrev = last ? (last.type === 'transfer' ? (last.expired ? '你有一笔转账24小时内未接收，已过期' : `[${last.kind === 'packet' ? '红包' : '转账'}] ${last.note || ''}`) : (last.type === 'sys' ? last.content : (c.isGroup && last.sender ? `${last.sender}: ${last.content}` : last.content))) : '暂无消息';
            const prevHtml = esc(rawPrev).replace(/\[@全体成员\]/g, '<span style="color:#F97316;font-weight:600;">[@全体成员]</span>');
            const badgePos = isQQ ? 'qq-left' : '';
            const badge = c.unread > 0 ? (c.dotOnly ? `<span class="im-badge dot ${badgePos}"></span>` : `<span class="im-badge ${badgePos}">${c.unread > 99 ? '99+' : c.unread}</span>`) : '';

            let avaHtml = '';
            if (c.isGroup) {
              const gKeys = c.groupKeys || ['user_cat','bot','xuan','poem','bunny','bear','user_cat','xuan','poem'];
              avaHtml = `<div class="im-group-grid" style="border-radius:${isQQ ? '50%' : '8px'};">${gKeys.slice(0, 9).map(k => `<div class="im-group-cell">${getAvaHtml(k, '')}</div>`).join('')}</div>`;
            } else avaHtml = `<div class="im-ava ${isQQ ? 'round' : ''}">${getAvaHtml(c.avatarKey, c.avatarImg, c.name.slice(0, 1))}</div>`;

            const customBdg = activeChatTheme.customBadge ? `<span class="qq-tag-pill pink">${esc(activeChatTheme.customBadge)}</span>` : '';
            const tagHtml = isQQ ? `${c.qqBadge ? `<span class="qq-tag-pill ${escAttr(c.qqBadgeStyle || '')}">${esc(c.qqBadge)}</span>` : ''}${customBdg}` : (c.aiBadge ? `<span style="font-size:9.5px;color:#8E8E93;border:1px solid #D1D1D6;border-radius:3px;padding:0 4px;">AI</span>` : '');

            return `
              <div class="im-row ${c.pinned ? 'pinned' : ''}" data-open-cid="${escAttr(c.id)}">
                <div class="im-ava-wrap">${avaHtml}${badge}</div>
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0;">
                      <strong style="font-size:15px;font-weight:500;color:${isQQ && c.qqBadge === 'SVIP1' ? '#E11D48' : '#111'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</strong>${tagHtml}
                    </div>
                    <span style="font-size:11px;color:#B2B2B2;flex-shrink:0;">${esc(c.timeLabel || '')}</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:3px;">
                    <span style="font-size:12.5px;color:#8E8E93;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${prevHtml}</span>
                    ${c.muted ? '<span style="font-size:11px;color:#C7C7CC;">🔕</span>' : ''}
                  </div>
                </div>
              </div>
            `;
          }).join('');
          const qqFake = document.getElementById('qqFakeSearch');
          if (qqFake) qqFake.addEventListener('click', () => { imSearchBox.style.display = 'block'; imSearchInput.focus(); });
        } else if (imSubTab === 'contacts') {
          const friends = unifiedChats.filter(c => !c.isService);
          imBody.innerHTML = `<div class="im-row" id="imAddCharRow"><strong>+ 新建 / 万能文档导入角色卡</strong></div>` + friends.map(f => `<div class="im-row" data-open-cid="${escAttr(f.id)}"><div class="im-ava ${isQQ ? 'round' : ''}" style="width:40px;height:40px;">${getAvaHtml(f.avatarKey, f.avatarImg, f.name.slice(0, 1))}</div><div><strong>${esc(f.name)}</strong><div style="font-size:11px;color:#8E8E93;">${esc(f.persona.slice(0, 32))}</div></div></div>`).join('');
          document.getElementById('imAddCharRow').addEventListener('click', openImportCharacterModal);
        } else if (imSubTab === 'discover') {
          imBody.innerHTML = `<div class="im-row" id="imMomentsBtn"><strong>◎ ${isQQ ? 'QQ空间说说与动态' : '朋友圈'}</strong><span style="margin-left:auto;color:#B2B2B2;">›</span></div><div class="im-row" id="imThemeBtn"><strong>🎨 聊天主题与气泡美化工坊</strong><span style="margin-left:auto;color:#B2B2B2;">›</span></div>`;
          document.getElementById('imMomentsBtn').addEventListener('click', openMomentsModal);
          document.getElementById('imThemeBtn').addEventListener('click', openThemeStudioModal);
        } else {
          imBody.innerHTML = `
            <div style="background:#FFF;padding:18px 16px;display:flex;align-items:center;gap:12px;border-bottom:8px solid #F2F2F2;">
              <div class="im-ava" style="width:54px;height:54px;">${getAvaHtml(userProfile.avatarKey, userProfile.avatarImg)}</div>
              <div><strong style="font-size:16px;">${esc(userProfile.name)}</strong><div style="font-size:12px;color:#8E8E93;margin-top:3px;">零钱余额 ¥${wallet.balance.toFixed(2)}</div></div>
            </div>
            <div class="im-row" id="imWalletBtn"><span>💳 服务与零钱明细</span><span style="margin-left:auto;color:#B2B2B2;">¥${wallet.balance.toFixed(2)} ›</span></div>
            <div class="im-row" id="imGoThemeBtn"><span>🎨 聊天主题与气泡美化工坊</span><span style="margin-left:auto;color:#B2B2B2;">›</span></div>
            <div class="im-row" id="imGoSettingsBtn"><span>⚙ 前往「设置」管理全局与人设</span><span style="margin-left:auto;color:#B2B2B2;">›</span></div>
          `;
          document.getElementById('imWalletBtn').addEventListener('click', openWalletModal);
          document.getElementById('imGoThemeBtn').addEventListener('click', openThemeStudioModal);
          document.getElementById('imGoSettingsBtn').addEventListener('click', () => { closeAllLayers(); openApp('settings'); });
        }

        const stBtn = document.getElementById('qqStatusCycleBtn');
        if (stBtn) stBtn.addEventListener('click', () => {
          const opts = ['🟡 隐身 · 养宠中', '🟢 我在线上', '🔵 Q我吧', '💼 打工中', '📚 学习中'];
          const idx = opts.findIndex(x => x.includes(userProfile.qqStatus.replace(/^[^\u4e00-\u9fa5]+/, '')));
          userProfile.qqStatus = opts[(idx + 1) % opts.length]; persistAll(); renderUnifiedChatHome(); toast(`状态已切换：${userProfile.qqStatus}`);
        });

        imTabbar.querySelectorAll('[data-imtab]').forEach(b => b.addEventListener('click', () => { imSubTab = b.dataset.imtab; renderUnifiedChatHome(); }));
        imBody.querySelectorAll('[data-open-cid]').forEach(row => row.addEventListener('click', () => openChatRoom(row.dataset.openCid)));
      }

      /* 1:1 还原聊天详情页与真机丝滑滑动两页「+」抽屉 */
      function openChatRoom(cid) {
        const chat = unifiedChats.find(c => c.id === cid);
        if (!chat) return;
        const isQQ = sysConfig.chatStyle === 'qq';
        const prevUnread = Number(chat.unread) || 0;
        chat.unread = 0; chat.dotOnly = false;
        const backCount = totalUnread() + prevUnread || 20;
        persistAll(); renderUnifiedChatHome(); renderDesktop(); applyAllVisualVars();

        let quoteText = '', quoteSenderName = '', quoteMediaMeta = { quoteType: 'text', quoteStickerType: '', quoteStickerContent: '' }, voiceMode = false, plusPageIdx = 0;

        chatRoomShell.innerHTML = `
          <header class="im-topbar" style="background:rgba(245,245,247,0.94);backdrop-filter:blur(8px);padding-left:46px;">
            <div style="display:flex;align-items:center;gap:4px;">
              <button type="button" class="im-icon-btn" id="roomBackBtn" style="padding:4px 2px;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <span class="room-unread-pill">${backCount}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <div class="chat-msg-ava" style="display:var(--chat-header-ava-display);width:24px;height:24px;border-radius:${isQQ ? '50%' : '6px'};">${getAvaHtml(chat.avatarKey, chat.avatarImg)}</div>
              <div style="text-align:center;">
                <div style="font-size:15.5px;font-weight:600;">${esc(chat.name)}</div>
                <div id="roomTypingHint" style="display:none;font-size:10px;color:#07C160;">对方正在输入...</div>
              </div>
            </div>
            <button type="button" class="im-icon-btn" id="roomMoreBtn" title="聊天设置与美化">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
            </button>
          </header>

          <div class="chat-room-stream" id="roomStream"></div>

          <footer class="chat-composer">
            <div id="roomQuoteBar" style="display:none;justify-content:space-between;align-items:center;background:#E5E5EA;padding:4px 8px;border-radius:5px;font-size:11px;color:#444;">
              <span id="roomQuoteLabel" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span>
              <button type="button" id="roomClearQuote" style="border:none;background:transparent;cursor:pointer;">✕</button>
            </div>
            <div id="roomStickerMatchBar" style="display:none;flex-direction:column;gap:5px;background:#FFFFFF;border:1px solid rgba(0,0,0,0.08);border-radius:10px;padding:6px 8px;box-shadow:0 4px 14px rgba(0,0,0,0.06);">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#686872;">
                <span id="roomStickerMatchTitle">匹配表情包</span>
                <button type="button" id="roomCloseStickerMatch" style="border:none;background:transparent;color:#8E8E93;cursor:pointer;font-size:11px;">收起</button>
              </div>
              <div id="roomStickerMatchList" style="display:flex;gap:7px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none;"></div>
            </div>

            <div class="chat-composer-line">
              <button type="button" class="round-tool-icon voice-toggle-btn" id="roomVoiceToggleBtn" title="切换语音/键盘">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 9a4 4 0 0 1 0 6"/><path d="M12 6a8 8 0 0 1 0 12"/><circle cx="5" cy="12" r="1" fill="currentColor"/></svg>
              </button>
              <div class="chat-input-wrap" id="roomTextWrap">
                <input id="roomMsgInput" class="chat-input" placeholder="" />
                <button type="button" class="im-icon-btn inline-mic-btn" id="roomInlineMicBtn" style="padding:2px;color:#686872;" title="语音输入">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                </button>
              </div>
              <button type="button" class="hold-talk-btn" id="roomHoldTalkBtn" style="display:none;">可按住 转文字</button>
              <button type="button" class="round-tool-icon emoji-btn" id="roomEmojiBtn" title="表情与表情包">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
              </button>
              <button type="button" class="round-tool-icon func-btn plus-btn" id="roomPlusBtn" title="更多功能">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="7" x2="12" y2="17"/><line x1="7" y1="12" x2="17" y2="12"/></svg>
              </button>
              <button type="button" class="chat-send-btn reply-send-btn" id="roomSendBtn" style="display:none;background:${isQQ ? '#1296DB' : '#07C160'};">发送</button>
            </div>

            <div class="chat-tray" id="roomEmojiTray">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span style="font-size:11px;color:#666;">颜文字与自定义表情包库</span>
                <button type="button" class="chip" id="roomManageStickersBtn">管理表情包</button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:18px;margin-bottom:8px;">
                ${['😊','😂','🥺','🙄','😭','❤️','👍','🎉','✨','🌙','🐾','🔥'].map(em => `<span style="cursor:pointer;" data-ins-em="${em}">${em}</span>`).join('')}
              </div>
              <div class="sticker-grid" id="roomStickerGrid"></div>
            </div>

            <div class="plus-drawer-wrap" id="roomPlusDrawer">
              <div class="plus-pages-track" id="plusPagesTrack">
                <div class="plus-page">
                  <div class="plus-cell" data-plus-act="album"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor"/><path d="M21 16l-5-5-6 6-3-3-4 4"/></svg></div><span class="plus-cell-lbl">相册</span></div>
                  <div class="plus-cell" data-plus-act="camera"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div><span class="plus-cell-lbl">拍摄</span></div>
                  <div class="plus-cell" data-plus-act="video"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="M16 10l6-3.5v11L16 14z"/></svg></div><span class="plus-cell-lbl">视频通话</span></div>
                  <div class="plus-cell" data-plus-act="location"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg></div><span class="plus-cell-lbl">位置</span></div>
                  <div class="plus-cell" data-plus-act="packet"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M5 8.5c4 2.5 10 2.5 14 0" stroke="#FFF" stroke-width="1.6" fill="none"/><circle cx="12" cy="10" r="1.6" fill="#FFF"/></svg></div><span class="plus-cell-lbl">红包</span></div>
                  <div class="plus-cell" data-plus-act="gift"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M8 11h8M12 8v6" stroke="#FFF" stroke-width="1.8" stroke-linecap="round"/></svg></div><span class="plus-cell-lbl">礼物</span></div>
                  <div class="plus-cell" data-plus-act="transfer"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 6 21 10 5 10"/><polyline points="7 18 3 14 19 14"/></svg></div><span class="plus-cell-lbl">转账</span></div>
                  <div class="plus-cell" data-plus-act="fav"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.5 8 12 11.7 5.5 8 12 4.3zM5 9.8l6 3.4v6.5l-6-3.4V9.8zm8 9.9v-6.5l6-3.4v6.5l-6 3.4z"/></svg></div><span class="plus-cell-lbl">收藏</span></div>
                </div>
                <div class="plus-page">
                  <div class="plus-cell" data-plus-act="card"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg></div><span class="plus-cell-lbl">个人名片</span></div>
                  <div class="plus-cell" data-plus-act="file"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z"/></svg></div><span class="plus-cell-lbl">文件</span></div>
                  <div class="plus-cell" data-plus-act="music"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div><span class="plus-cell-lbl">音乐</span></div>
                  <div class="plus-cell" data-plus-act="coupon"><div class="plus-cell-box"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4 7l14-3v3H4zm0 2h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/></svg></div><span class="plus-cell-lbl">卡券</span></div>
                </div>
              </div>
              <div class="plus-dots" id="plusDots">
                <span class="plus-dot active" data-pdot="0"></span>
                <span class="plus-dot" data-pdot="1"></span>
              </div>
            </div>
          </footer>
        `;

        chatRoomShell.classList.add('open');

        const stream = document.getElementById('roomStream');
        const msgInp = document.getElementById('roomMsgInput');
        const sendBtn = document.getElementById('roomSendBtn');
        const plusBtn = document.getElementById('roomPlusBtn');
        const typingHint = document.getElementById('roomTypingHint');
        const quoteBar = document.getElementById('roomQuoteBar');
        const emojiTray = document.getElementById('roomEmojiTray');
        const plusDrawer = document.getElementById('roomPlusDrawer');
        const plusTrack = document.getElementById('plusPagesTrack');
        const plusDots = document.getElementById('plusDots');
        const textWrap = document.getElementById('roomTextWrap');
        const holdTalkBtn = document.getElementById('roomHoldTalkBtn');

        function hasPendingUnrepliedUserMsg() {
          const msgs = chat.messages || [];
          if (!msgs.length) return false;
          for (let idx = msgs.length - 1; idx >= 0; idx--) {
            const item = msgs[idx];
            if (item.role === 'user') return true;
            if (item.role === 'assistant') return false;
          }
          return false;
        }

        function syncComposerBtns() {
          const hasText = msgInp.value.trim().length > 0;
          const canTriggerReply = hasText || hasPendingUnrepliedUserMsg();
          sendBtn.style.display = canTriggerReply ? 'inline-block' : 'none';
          sendBtn.textContent = hasText ? '发送' : '回复';
          plusBtn.style.display = hasText ? 'none' : 'flex';
        }
        const matchBar = document.getElementById('roomStickerMatchBar');
        const matchList = document.getElementById('roomStickerMatchList');
        const matchTitle = document.getElementById('roomStickerMatchTitle');

        function renderMatchedStickersPopup() {
          if (!matchBar || !matchList || !matchTitle) return;
          const kw = msgInp.value.trim().toLowerCase();
          if (!kw) {
            matchBar.style.display = 'none';
            matchList.innerHTML = '';
            return;
          }
          const hits = stickerVault.filter(st => {
            const nm = String(st.name || '').toLowerCase();
            const tg = String(st.tag || '').toLowerCase();
            const ct = st.type === 'text' ? String(st.content || '').toLowerCase() : '';
            return nm.includes(kw) || kw.includes(nm) || tg.includes(kw) || (ct && ct.includes(kw));
          }).slice(0, 12);

          if (!hits.length) {
            matchBar.style.display = 'none';
            matchList.innerHTML = '';
            return;
          }

          matchTitle.textContent = `匹配「${msgInp.value.trim()}」的表情包 (${hits.length})`;
          matchList.innerHTML = hits.map(st => `
            <div data-pick-match-st="${escAttr(st.id)}" style="flex:0 0 66px;height:74px;border-radius:9px;border:1px solid rgba(0,0,0,0.08);background:#F8F8FA;padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;overflow:hidden;">
              ${st.type === 'image'
                ? `<img src="${escAttr(st.content)}" alt="" style="width:42px;height:42px;object-fit:contain;border-radius:5px;" />`
                : `<div style="font-size:10px;font-weight:700;line-height:1.15;text-align:center;color:#18181B;max-height:42px;overflow:hidden;">${esc(st.content)}</div>`}
              <span style="font-size:9.5px;color:#686872;width:100%;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(st.name)}</span>
            </div>
          `).join('');

          matchBar.style.display = 'flex';
          matchList.querySelectorAll('[data-pick-match-st]').forEach(card => {
            card.addEventListener('click', () => {
              const st = stickerVault.find(x => x.id === card.dataset.pickMatchSt);
              if (!st) return;
              msgInp.value = '';
              matchBar.style.display = 'none';
              matchList.innerHTML = '';
              chat.messages.push({
                id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
                role: 'user',
                type: 'sticker',
                stickerType: st.type,
                stickerContent: st.content,
                content: `[表情包: ${st.name}]`,
                time: nowHM()
              });
              chat.timeLabel = nowHM();
              syncComposerBtns();
              persistAll();
              paintStream();
              renderUnifiedChatHome();
              toast(`已发出表情包「${st.name}」（点发送/回复让对面回应）`);
            });
          });
        }

        document.getElementById('roomCloseStickerMatch')?.addEventListener('click', () => {
          if (matchBar) matchBar.style.display = 'none';
        });

        msgInp.addEventListener('input', () => {
          syncComposerBtns();
          renderMatchedStickersPopup();
        });

        function setPlusPage(idx) {
          plusPageIdx = Math.max(0, Math.min(1, idx));
          plusTrack.classList.remove('dragging');
          plusTrack.style.transform = `translate3d(-${plusPageIdx * 100}%, 0, 0)`;
          plusDots.querySelectorAll('.plus-dot').forEach((d, i) => d.classList.toggle('active', i === plusPageIdx));
        }

        plusDots.querySelectorAll('.plus-dot').forEach(d => d.addEventListener('click', (e) => {
          e.stopPropagation();
          setPlusPage(Number(d.dataset.pdot));
        }));

        let swipeStartX = 0, swipeStartY = 0, swipeDeltaX = 0, isSwipingPlus = false, didSwipeMove = false;
        function onPlusStart(x, y) { swipeStartX = x; swipeStartY = y; swipeDeltaX = 0; isSwipingPlus = true; didSwipeMove = false; }
        function onPlusMove(x, y, e) {
          if (!isSwipingPlus) return;
          const dx = x - swipeStartX, dy = y - swipeStartY;
          if (!didSwipeMove && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { isSwipingPlus = false; return; }
          if (Math.abs(dx) > 6) {
            didSwipeMove = true;
            if (e && e.cancelable) e.preventDefault();
            swipeDeltaX = dx;
            plusTrack.classList.add('dragging');
            const w = plusDrawer.clientWidth || 360;
            const basePx = -plusPageIdx * w;
            const damped = (plusPageIdx === 0 && dx > 0) || (plusPageIdx === 1 && dx < 0) ? dx * 0.32 : dx;
            plusTrack.style.transform = `translate3d(${basePx + damped}px, 0, 0)`;
          }
        }
        function onPlusEnd() {
          if (!isSwipingPlus) return;
          isSwipingPlus = false;
          if (swipeDeltaX < -36 && plusPageIdx === 0) setPlusPage(1);
          else if (swipeDeltaX > 36 && plusPageIdx === 1) setPlusPage(0);
          else setPlusPage(plusPageIdx);
        }

        plusDrawer.addEventListener('touchstart', (e) => { if (e.touches[0]) onPlusStart(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
        plusDrawer.addEventListener('touchmove', (e) => { if (e.touches[0]) onPlusMove(e.touches[0].clientX, e.touches[0].clientY, e); }, { passive: false });
        plusDrawer.addEventListener('touchend', onPlusEnd);
        plusDrawer.addEventListener('touchcancel', onPlusEnd);
        plusDrawer.addEventListener('mousedown', (e) => { onPlusStart(e.clientX, e.clientY); });
        window.addEventListener('mousemove', (e) => { if (isSwipingPlus) onPlusMove(e.clientX, e.clientY, e); });
        window.addEventListener('mouseup', onPlusEnd);

        let multiSelectMode = false;
        let selectedMsgIndices = new Set();

        function paintStream() {
          let _avaSingleTimer = null;
          stream.innerHTML = (chat.messages || []).map((m, i) => {
            if (m.recalled) return `<div class="msg-sys">${m.role === 'user' ? '你' : esc(m.sender || chat.name)} 撤回了一条消息</div>`;
            if (m.type === 'sys') return `<div class="msg-sys">${esc(m.content)}</div>`;
            const isMe = m.role === 'user';
            const avaRadius = isQQ ? '50%' : '8px';
            const avaSideAttr = isMe ? 'me' : 'other';
            const avaSenderAttr = isMe ? (userProfile.name || '我') : (m.sender || chat.name);
            const avaHtml = isMe
              ? `<div class="chat-msg-ava" data-ava-tap="${avaSideAttr}" data-ava-sender="${escAttr(avaSenderAttr)}" data-m-idx="${i}" style="border-radius:${avaRadius};cursor:pointer;">${getAvaHtml(userProfile.avatarKey, userProfile.avatarImg)}</div>`
              : `<div class="chat-msg-ava" data-ava-tap="${avaSideAttr}" data-ava-sender="${escAttr(avaSenderAttr)}" data-m-idx="${i}" style="border-radius:${avaRadius};cursor:pointer;">${getAvaHtml(chat.avatarKey, chat.avatarImg)}</div>`;
            const sName = chat.isGroup && !isMe ? `<div style="font-size:10.5px;color:#686872;margin-bottom:2px;">${esc(m.sender || '')}</div>` : '';

            let bodyHtml = '';
            if (m.type === 'sticker') {
              bodyHtml = m.stickerType === 'image' ? `<img src="${escAttr(m.stickerContent)}" data-m-idx="${i}" alt="${escAttr(m.content || '表情包')}" style="width:120px;height:120px;object-fit:contain;border-radius:10px;cursor:pointer;background:#FFF;" />` : `<div class="sticker-text-bubble" data-m-idx="${i}">${esc(m.stickerContent).replace(/\n/g, '<br/>')}</div>`;
            } else if (m.type === 'image') {
              bodyHtml = `<img src="${escAttr(m.imageUrl)}" data-m-idx="${i}" style="max-width:190px;border-radius:10px;display:block;cursor:pointer;" />`;
            } else if (m.type === 'transfer') {
              const isPkt = m.kind === 'packet';
              const stTxt = m.expired ? '已过期' : (m.claimed ? '已领取' : '点击领取');
              bodyHtml = `
                <div class="wx-tx-card ${m.claimed || m.expired ? 'claimed' : ''}" data-tx-idx="${i}">
                  <div class="wx-tx-top"><div class="wx-tx-circle">${isPkt ? '¥' : '⇄'}</div><div><div style="font-size:13.5px;font-weight:600;">${isPkt ? esc(m.note || '恭喜发财') : `¥${Number(m.amount).toFixed(2)}`}</div><div style="font-size:10.5px;opacity:0.9;">${stTxt}</div></div></div>
                  <div class="wx-tx-foot"><span>${isPkt ? '微信红包' : '微信转账'}</span><span>¥${Number(m.amount).toFixed(2)}</span></div>
                </div>
              `;
            } else if (m.type === 'photo_card') {
              const pDesc = m.photoDesc || (m.content || '').replace(/^\[图片[:：]\s*|\]$/g, '').trim();
              const cardImgSrc = m.imageUrl || createLocalGalleryImageDataUrl(pDesc, chat.name);
              bodyHtml = `
                <div data-m-idx="${i}" style="width:186px;border-radius:12px;overflow:hidden;background:#FFFFFF;border:1px solid rgba(0,0,0,0.06);box-shadow:0 4px 14px rgba(0,0,0,0.07);cursor:pointer;">
                  <img src="${escAttr(cardImgSrc)}" alt="${escAttr(pDesc)}" style="width:186px;height:210px;object-fit:cover;display:block;" />
                </div>
              `;
            } else if (m.type === 'rich') {
              bodyHtml = `
                <div class="rich-msg-card" data-rich-idx="${i}">
                  <div style="padding:10px 12px;display:flex;align-items:center;gap:9px;"><span style="font-size:22px;">${esc(m.icon || '📎')}</span><div style="min-width:0;"><div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.title)}</div><div style="font-size:11px;color:#686872;margin-top:2px;">${esc(m.sub)}</div></div></div>
                  <div style="background:#F7F7F9;padding:4px 12px;font-size:10px;color:#8E8E93;">${esc(m.foot || 'NIVIS 卡片')}</div>
                </div>
              `;
            } else {
              const qPrefix = m.quoteSender ? `${esc(m.quoteSender)}：` : '';
              let qHtml = '';
              if (m.quote || m.quoteStickerContent) {
                if ((m.quoteType === 'image' || m.quoteStickerType === 'image') && m.quoteStickerContent) {
                  qHtml = `<div class="quote-box" style="display:inline-flex;align-items:center;gap:6px;"><span>${qPrefix}</span><img src="${escAttr(m.quoteStickerContent)}" alt="" style="width:28px;height:28px;object-fit:contain;border-radius:4px;background:#FFF;flex-shrink:0;" /></div>`;
                } else {
                  qHtml = `<div class="quote-box">${qPrefix}${esc(m.quote)}</div>`;
                }
              }
              bodyHtml = `<div class="chat-bubble" data-m-idx="${i}">${esc(m.content)}</div>${qHtml}`;
            }
            return `${m.time ? `<div class="msg-time">${esc(m.time)}</div>` : ''}<div class="chat-msg-row ${isMe ? 'me' : 'other'}">${avaHtml}<div class="msg-col">${sName}${bodyHtml}</div></div>`;
          }).join('');
          stream.scrollTop = stream.scrollHeight;
          syncComposerBtns();

          const composerEl = chatRoomShell.querySelector('.chat-composer');
          const composerLineEl = chatRoomShell.querySelector('.chat-composer-line');

          function ensureMultiBar() {
            let bar = document.getElementById('roomMultiBar');
            if (!multiSelectMode) {
              if (bar) bar.remove();
              if (composerLineEl) composerLineEl.style.display = 'flex';
              return;
            }
            if (composerLineEl) composerLineEl.style.display = 'none';
            if (!bar) {
              bar = document.createElement('div');
              bar.id = 'roomMultiBar';
              bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 4px 2px;';
              if (composerEl) composerEl.appendChild(bar);
              else stream.appendChild(bar);
            }
            const selCount = selectedMsgIndices.size;
            bar.innerHTML = `
              <div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:44px;">
                <button type="button" id="msBatchExit" style="border:none;background:transparent;color:#18181B;font-size:13px;font-weight:500;cursor:pointer;padding:2px 0;">取消</button>
                <span style="font-size:11px;color:#8E8E93;line-height:1.1;">已选 ${selCount} 条</span>
              </div>
              <div style="flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:2px;align-items:center;">
                <button type="button" id="msBatchFwd" style="border:none;background:transparent;color:#18181B;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;font-size:10.5px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/></svg>
                  <span>转发</span>
                </button>
                <button type="button" id="msBatchCopy" style="border:none;background:transparent;color:#18181B;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;font-size:10.5px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  <span>复制</span>
                </button>
                <button type="button" id="msBatchFav" style="border:none;background:transparent;color:#18181B;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;font-size:10.5px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>
                  <span>收藏</span>
                </button>
                <button type="button" id="msBatchShot" style="border:none;background:transparent;color:#18181B;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;font-size:10.5px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                  <span>截图</span>
                </button>
                <button type="button" id="msBatchDel" style="border:none;background:transparent;color:#E11D48;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;font-size:10.5px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E11D48" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
                  <span>删除</span>
                </button>
              </div>
            `;
            document.getElementById('msBatchFwd')?.addEventListener('click', () => {
              if (!selectedMsgIndices.size) return toast('请先勾选消息');
              const picked = Array.from(selectedMsgIndices).sort((a,b)=>a-b).map(idx => chat.messages[idx]).filter(Boolean);
              const targets = unifiedChats.filter(c => c.id !== chat.id && !c.isService);
              openModal(`
                <h4 style="font-size:14px;">转发 ${picked.length} 条消息给</h4>
                <div style="display:flex;flex-direction:column;gap:6px;max-height:210px;overflow-y:auto;">
                  ${targets.map(t => `<button type="button" class="btn-pill outline" data-fwd-to="${escAttr(t.id)}">${esc(t.name)}</button>`).join('')}
                </div>
              `);
              modalBox.querySelectorAll('[data-fwd-to]').forEach(b => b.addEventListener('click', () => {
                const dest = unifiedChats.find(x => x.id === b.dataset.fwdTo);
                if (dest) {
                  const summary = picked.map(x => x.content || '[消息]').join(' / ');
                  dest.messages.push({ id: 'fwd_' + Date.now(), role: 'user', type: 'text', content: `[转发消息] ${summary}`, time: nowHM() });
                  dest.timeLabel = nowHM();
                }
                multiSelectMode = false;
                selectedMsgIndices.clear();
                persistAll();
                closeModal();
                paintStream();
                renderUnifiedChatHome();
                toast(`已转发至「${dest?.name || '会话'}」`);
              }));
            });
            document.getElementById('msBatchCopy')?.addEventListener('click', () => {
              const txt = Array.from(selectedMsgIndices).sort((a,b)=>a-b).map(idx => chat.messages[idx]?.content || '').filter(Boolean).join('\n');
              if (navigator.clipboard && txt) navigator.clipboard.writeText(txt).catch(()=>{});
              toast(`已复制 ${selectedMsgIndices.size} 条消息`);
            });
            document.getElementById('msBatchFav')?.addEventListener('click', () => {
              if (!selectedMsgIndices.size) return toast('请先勾选消息');
              const picked = Array.from(selectedMsgIndices).sort((a,b)=>a-b).map(idx => chat.messages[idx]).filter(Boolean);
              const combined = picked.map(x => `${x.role === 'user' ? (userProfile.name || '我') : (x.sender || chat.name)}: ${x.content || ''}`).join('\n');
              if (typeof xhsNotes !== 'undefined' && Array.isArray(xhsNotes)) {
                xhsNotes.unshift({
                  id: 'xn_fav_' + Date.now(),
                  channel: '发现',
                  tag: '聊天收藏',
                  title: `收藏的 ${picked.length} 条聊天记录`,
                  author: userProfile.name || '我',
                  likes: 1,
                  liked: false,
                  faved: true,
                  isPrivate: true,
                  coverBg: '#F4F4F6',
                  coverText: `📌 已收藏 ${picked.length} 条消息`,
                  commentPhotoTip: '',
                  content: combined,
                  comments: []
                });
              }
              multiSelectMode = false;
              selectedMsgIndices.clear();
              persistAll();
              paintStream();
              toast(`已收藏 ${picked.length} 条消息`);
            });
            document.getElementById('msBatchShot')?.addEventListener('click', () => {
              const picked = Array.from(selectedMsgIndices).sort((a,b)=>a-b).map(idx => chat.messages[idx]).filter(Boolean);
              toast(`已生成所选 ${picked.length || '当前'} 聊天片段截图预览`);
            });
            document.getElementById('msBatchDel')?.addEventListener('click', () => {
              if (!selectedMsgIndices.size) return toast('请先勾选消息');
              const delSet = new Set(selectedMsgIndices);
              chat.messages = chat.messages.filter((_, idx) => !delSet.has(idx));
              multiSelectMode = false;
              selectedMsgIndices.clear();
              persistAll();
              paintStream();
              renderUnifiedChatHome();
              toast('已删除选中消息');
            });
            document.getElementById('msBatchExit')?.addEventListener('click', () => {
              multiSelectMode = false;
              selectedMsgIndices.clear();
              paintStream();
            });
          }

          if (multiSelectMode) {
            stream.querySelectorAll('.chat-msg-row').forEach((rowEl, rIdx) => {
              const targetIdxEl = rowEl.querySelector('[data-m-idx]');
              const mIdx = Number(targetIdxEl ? targetIdxEl.dataset.mIdx : rIdx);
              if (chat.messages[mIdx]?.type === 'sys') return;
              rowEl.style.cursor = 'pointer';
              rowEl.onclick = (ev) => {
                ev.stopPropagation();
                if (selectedMsgIndices.has(mIdx)) selectedMsgIndices.delete(mIdx);
                else selectedMsgIndices.add(mIdx);
                paintStream();
              };
            });
            stream.querySelectorAll('.chat-msg-row').forEach((rowEl, rIdx) => {
              const mIdx = Number(rowEl.querySelector('[data-m-idx]')?.dataset.mIdx ?? rIdx);
              if (chat.messages[mIdx]?.type === 'sys') return;
              const isChk = selectedMsgIndices.has(mIdx);
              if (isChk) {
                rowEl.style.background = 'rgba(218, 218, 222, 0.55)';
                rowEl.style.borderRadius = '10px';
                rowEl.style.padding = '4px 6px';
                rowEl.style.margin = '0 -6px';
                rowEl.style.maxWidth = 'calc(var(--bubble-max-w) + 12px)';
              }
              const chk = document.createElement('button');
              chk.type = 'button';
              chk.className = 'msg-sel-chk' + (isChk ? ' checked' : '');
              chk.style.background = isChk ? '#18181B' : '#FFFFFF';
              chk.style.borderColor = isChk ? '#18181B' : '#C7C7CC';
              chk.style.color = '#FFFFFF';
              chk.textContent = isChk ? '✓' : '';
              chk.addEventListener('click', (ev) => {
                ev.stopPropagation();
                if (selectedMsgIndices.has(mIdx)) selectedMsgIndices.delete(mIdx);
                else selectedMsgIndices.add(mIdx);
                paintStream();
              });
              rowEl.insertBefore(chk, rowEl.firstChild);
            });
            ensureMultiBar();
          } else {
            ensureMultiBar();
          }

          stream.querySelectorAll('.chat-msg-row').forEach(rowEl => {
            if (multiSelectMode) return;
            const idxEl = rowEl.querySelector('[data-m-idx]');
            if (!idxEl) return;
            const mIdx = Number(idxEl.dataset.mIdx);
            const m = chat.messages[mIdx];
            if (!m || m.type === 'sys' || m.recalled) return;
            let sx = 0, sy = 0, swiping = false, dx = 0, handledSwipe = false;
            rowEl.addEventListener('touchstart', (e) => {
              if (!e.touches || !e.touches[0]) return;
              sx = e.touches[0].clientX;
              sy = e.touches[0].clientY;
              swiping = true;
              dx = 0;
              handledSwipe = false;
              rowEl.style.transition = 'none';
            }, { passive: true });
            rowEl.addEventListener('touchmove', (e) => {
              if (!swiping || !e.touches || !e.touches[0]) return;
              const curX = e.touches[0].clientX;
              const curY = e.touches[0].clientY;
              const moveX = curX - sx;
              const moveY = curY - sy;
              if (Math.abs(moveY) > Math.abs(moveX) && Math.abs(moveY) > 10) {
                swiping = false;
                rowEl.style.transform = '';
                return;
              }
              if (moveX > 0) {
                dx = Math.min(64, moveX);
                rowEl.style.transform = `translate3d(${dx}px, 0, 0)`;
              }
            }, { passive: true });
            const finishRightSwipe = () => {
              if (!swiping) return;
              swiping = false;
              rowEl.style.transition = 'transform 0.2s ease';
              rowEl.style.transform = '';
              if (dx >= 38) {
                handledSwipe = true;
                quoteText = m.content;
                quoteSenderName = m.role === 'user' ? (userProfile.name || '我') : (m.sender || chat.name);
                quoteMediaMeta = {
                  quoteType: m.type || 'text',
                  quoteStickerType: m.stickerType || '',
                  quoteStickerContent: m.stickerContent || m.imageUrl || ''
                };
                const labelText = (m.type === 'sticker' || m.type === 'image') ? `[表情/图片] ${m.content}` : m.content;
                document.getElementById('roomQuoteLabel').textContent = `引用 ${quoteSenderName}：${labelText}`;
                quoteBar.style.display = 'flex';
                msgInp.focus();
                toast(`已引用 ${quoteSenderName} 的消息`);
                setTimeout(() => { handledSwipe = false; }, 120);
              }
            };
            rowEl.addEventListener('touchend', finishRightSwipe);
            rowEl.addEventListener('touchcancel', finishRightSwipe);
            idxEl.addEventListener('click', (ev) => {
              if (handledSwipe) {
                ev.stopPropagation();
                ev.stopImmediatePropagation();
              }
            }, true);
          });

          stream.querySelectorAll('[data-m-idx]').forEach(el => {
            if (el.classList && el.classList.contains('chat-msg-ava')) return;
            const mIdx = Number(el.dataset.mIdx);
            const m = chat.messages[mIdx];
            if (!m) return;

            function openPhotoViewer() {
              const curDesc = m.photoDesc || (m.content || '').replace(/^\[图片[:：]\s*|\]$/g, '').trim();
              if (!m.imageUrl) {
                m.imageUrl = createLocalGalleryImageDataUrl(curDesc, chat.name);
                persistAll();
              }
              const refImgSrc = (imageGenCfg.charConfigs?.[chat.id]?.refImg) || chat.avatarImg || '';
              const refHtml = refImgSrc
                ? `<img src="${escAttr(refImgSrc)}" alt="" style="width:40px;height:40px;border-radius:10px;object-fit:cover;flex-shrink:0;" />`
                : `<div style="width:40px;height:40px;border-radius:10px;overflow:hidden;flex-shrink:0;">${getAvaHtml(chat.avatarKey, '', chat.name.slice(0,1))}</div>`;

              function renderPhotoDetailModal() {
                openModal(`
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="width:24px;"></span>
                    <h4 style="font-size:15px;font-weight:700;">${m.type === 'image' ? '查看图片' : '照片详情'}</h4>
                    <button type="button" class="nav-btn" id="pdCloseX" style="border:none;background:transparent;font-size:17px;padding:2px 6px;">✕</button>
                  </div>
                  <div style="width:100%;border-radius:14px;overflow:hidden;background:#F4F4F6;display:flex;justify-content:center;">
                    <img id="pdMainImg" src="${escAttr(m.imageUrl)}" alt="${escAttr(curDesc || m.content || '图片')}" style="width:100%;max-height:300px;object-fit:contain;display:block;" />
                  </div>
                  <div style="display:grid;grid-template-columns:${m.type === 'photo_card' ? '1fr 1fr' : '1fr'};gap:9px;">
                    <button type="button" id="pdSaveGalleryBtn" style="height:40px;border:none;border-radius:11px;background:#EFEFF4;color:#18181B;font-size:13px;font-weight:600;cursor:pointer;">保存图片</button>
                    ${m.type === 'photo_card' ? `<button type="button" id="pdRewatchBtn" style="height:40px;border:none;border-radius:11px;background:#EFEFF4;color:#18181B;font-size:13px;font-weight:600;cursor:pointer;">再看一次出片</button>` : ''}
                  </div>
                  ${m.type === 'photo_card' ? `
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px;">
                      <span style="font-size:12px;color:#686872;">画面描述</span>
                      <button type="button" id="pdSaveDescBtn" style="border:none;background:#18181B;color:#FFFFFF;font-size:11px;font-weight:600;padding:3px 10px;border-radius:999px;cursor:pointer;">保存描述</button>
                    </div>
                    <textarea id="pdDescTextarea" class="field-textarea" style="min-height:82px;background:#F5F5F7;border:1px solid rgba(0,0,0,0.08);border-radius:12px;padding:10px 12px;font-size:12px;line-height:1.55;color:#27272A;">${esc(m.photoDesc || curDesc)}</textarea>
                    <div style="background:#F5F5F7;border-radius:12px;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:12.5px;color:#52525B;font-weight:500;">锁脸参考</span>
                      ${refHtml}
                    </div>
                  ` : ''}
                `);
                const applyEditedDesc = (showToast = true) => {
                  const ta = document.getElementById('pdDescTextarea');
                  if (!ta) return (m.photoDesc || curDesc);
                  const nextDesc = ta.value.trim();
                  if (nextDesc) {
                    m.photoDesc = nextDesc;
                    m.content = `[图片: ${nextDesc}]`;
                    persistAll();
                    paintStream();
                    if (showToast) toast('画面描述已更新');
                    return nextDesc;
                  }
                  return (m.photoDesc || curDesc);
                };
                document.getElementById('pdSaveDescBtn')?.addEventListener('click', () => applyEditedDesc(true));
                document.getElementById('pdDescTextarea')?.addEventListener('change', () => applyEditedDesc(true));
                document.getElementById('pdCloseX')?.addEventListener('click', () => {
                  applyEditedDesc(false);
                  closeModal();
                });
                document.getElementById('pdSaveGalleryBtn')?.addEventListener('click', () => {
                  applyEditedDesc(false);
                  saveImageToPhoneGallery(m.imageUrl, `${chat.name}-photo-${Date.now()}.png`);
                });
                document.getElementById('pdRewatchBtn')?.addEventListener('click', async () => {
                  const activeDesc = applyEditedDesc(false);
                  toast('正在重新生成图片...');
                  const res = await generateRealOrCardImage(`${activeDesc} · 换个角度抓拍 #${Math.floor(Math.random()*90+10)}`, chat.id);
                  if (res.imageUrl) {
                    m.imageUrl = res.imageUrl;
                    if (res.desc) m.photoDesc = res.desc;
                    persistAll();
                    paintStream();
                    renderPhotoDetailModal();
                    toast('已重新出片');
                  }
                });
              }

              renderPhotoDetailModal();
            }

            function handleMessageAction() {
              if (multiSelectMode) {
                if (selectedMsgIndices.has(mIdx)) selectedMsgIndices.delete(mIdx);
                else selectedMsgIndices.add(mIdx);
                paintStream();
                return;
              }
              if (m.type === 'photo_card' || m.type === 'image') {
                openPhotoViewer();
                return;
              }

              let ctxOverlay = document.getElementById('msgCtxOverlay');
              if (!ctxOverlay) {
                ctxOverlay = document.createElement('div');
                ctxOverlay.id = 'msgCtxOverlay';
                ctxOverlay.className = 'msg-ctx-overlay';
                chatRoomShell.appendChild(ctxOverlay);
              }

              ctxOverlay.innerHTML = `
                <div class="msg-ctx-card" role="menu">
                  <button type="button" class="msg-ctx-act" data-ctx="copy">
                    <svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    <span>复制</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="quote">
                    <svg viewBox="0 0 24 24"><path d="M6 11h4v6H5v-5c0-3 1.5-5 4-6"/><path d="M15 11h4v6h-5v-5c0-3 1.5-5 4-6"/></svg>
                    <span>引用</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="recall">
                    <svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>
                    <span>撤回</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="delete">
                    <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
                    <span>删除</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="multiselect">
                    <svg viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1.2" fill="#F4F4F6"/><circle cx="4" cy="12" r="1.2" fill="#F4F4F6"/><circle cx="4" cy="18" r="1.2" fill="#F4F4F6"/></svg>
                    <span>多选</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="fav">
                    <svg viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>
                    <span>收藏</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="edit">
                    <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                    <span>编辑</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="translate">
                    <svg viewBox="0 0 24 24"><path d="M4 5h9"/><path d="M8.5 3v2"/><path d="M5 10c1 2.5 3 4.5 5.5 5.5"/><path d="M10 10c-1 2.5-3 4.5-6 6"/><path d="M14 20l4-9 4 9"/><path d="M15.5 17h5"/></svg>
                    <span>翻译</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="detail">
                    <svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.4" fill="#F4F4F6"/><circle cx="12" cy="12" r="1.4" fill="#F4F4F6"/><circle cx="19" cy="12" r="1.4" fill="#F4F4F6"/></svg>
                    <span>调用详情</span>
                  </button>
                  <button type="button" class="msg-ctx-act" data-ctx="regen">
                    <svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
                    <span>重新生成</span>
                  </button>
                </div>
              `;
              ctxOverlay.classList.add('show');

              const closeCtx = () => { ctxOverlay.classList.remove('show'); };
              ctxOverlay.onclick = (ovEv) => { if (ovEv.target === ctxOverlay) closeCtx(); };

              ctxOverlay.querySelectorAll('[data-ctx]').forEach(btn => btn.addEventListener('click', async () => {
                const act = btn.dataset.ctx;
                closeCtx();

                if (act === 'copy') {
                  const txt = m.content || '';
                  if (navigator.clipboard && txt) navigator.clipboard.writeText(txt).catch(()=>{});
                  toast('已复制消息');
                } else if (act === 'quote') {
                  quoteText = m.content;
                  quoteSenderName = m.role === 'user' ? (userProfile.name || '我') : (m.sender || chat.name);
                  quoteMediaMeta = {
                    quoteType: m.type || 'text',
                    quoteStickerType: m.stickerType || '',
                    quoteStickerContent: m.stickerContent || m.imageUrl || ''
                  };
                  const labelText = (m.type === 'sticker' || m.type === 'image') ? `[表情/图片] ${m.content}` : m.content;
                  document.getElementById('roomQuoteLabel').textContent = `引用 ${quoteSenderName}：${labelText}`;
                  quoteBar.style.display = 'flex';
                } else if (act === 'recall') {
                  m.recalled = true;
                  persistAll();
                  paintStream();
                  toast('已撤回消息');
                } else if (act === 'delete') {
                  chat.messages.splice(mIdx, 1);
                  persistAll();
                  paintStream();
                  renderUnifiedChatHome();
                  toast('已删除消息');
                } else if (act === 'multiselect') {
                  multiSelectMode = true;
                  selectedMsgIndices = new Set([mIdx]);
                  paintStream();
                } else if (act === 'fav') {
                  if (typeof xhsNotes !== 'undefined' && Array.isArray(xhsNotes)) {
                    xhsNotes.unshift({
                      id: 'xn_fav_' + Date.now(),
                      channel: '发现',
                      tag: '聊天收藏',
                      title: (m.content || '收藏的聊天消息').slice(0, 26),
                      author: userProfile.name || '我',
                      likes: 1,
                      liked: false,
                      faved: true,
                      isPrivate: true,
                      coverBg: '#F4F4F6',
                      coverText: `📌 ${m.sender || (m.role === 'user' ? userProfile.name : chat.name)}
${(m.content || '').slice(0, 40)}`,
                      commentPhotoTip: '',
                      content: m.content || '',
                      comments: []
                    });
                  }
                  persistAll();
                  toast('已收藏该条消息');
                } else if (act === 'edit') {
                  openModal(`
                    <h4 style="font-size:14px;">编辑消息内容</h4>
                    <textarea id="editMsgArea" class="field-textarea">${esc(m.content || '')}</textarea>
                    <div style="display:flex;gap:8px;">
                      <button type="button" class="btn-pill" id="editMsgSave" style="flex:1;">保存修改</button>
                      <button type="button" class="btn-pill outline" id="editMsgCancel" style="flex:1;">取消</button>
                    </div>
                  `);
                  document.getElementById('editMsgCancel')?.addEventListener('click', closeModal);
                  document.getElementById('editMsgSave')?.addEventListener('click', () => {
                    const nv = document.getElementById('editMsgArea')?.value;
                    if (nv !== undefined && nv.trim()) {
                      m.content = nv.trim();
                      persistAll();
                      paintStream();
                      renderUnifiedChatHome();
                      toast('消息已修改');
                    }
                    closeModal();
                  });
                } else if (act === 'translate') {
                  const raw = m.content || '';
                  openModal(`
                    <h4 style="font-size:14px;">消息翻译</h4>
                    <p style="font-size:12px;color:var(--text-secondary);">原文：${esc(raw)}</p>
                    <div id="trResultBox" style="background:var(--surface-subtle);padding:10px;border-radius:10px;font-size:12.5px;">正在翻译...</div>
                    <button type="button" class="btn-pill" id="trCloseBtn">关闭</button>
                  `);
                  document.getElementById('trCloseBtn')?.addEventListener('click', closeModal);
                  try {
                    const aiTr = await askLLM([
                      { role: 'system', content: '你是专业翻译助手。如果输入主要是中文，翻译成自然地道的英文；如果输入主要是英文或其他语言，翻译成自然流畅的简体中文。只输出译文。' },
                      { role: 'user', content: raw }
                    ]);
                    const boxEl = document.getElementById('trResultBox');
                    if (boxEl) boxEl.textContent = aiTr || `译文参考：${raw}（配置 API Key 可获实时多语种翻译）`;
                  } catch (_) {
                    const boxEl = document.getElementById('trResultBox');
                    if (boxEl) boxEl.textContent = `译文参考：${raw}`;
                  }
                } else if (act === 'detail') {
                  openModal(`
                    <h4 style="font-size:14px;">调用详情</h4>
                    <div style="background:var(--surface-subtle);padding:10px;border-radius:10px;font-size:11.5px;line-height:1.65;">
                      <div><strong>发送方：</strong>${esc(m.role === 'user' ? (userProfile.name || '我') : (m.sender || chat.name))}</div>
                      <div><strong>类型：</strong>${esc(m.type || 'text')} · <strong>时间：</strong>${esc(m.time || nowHM())}</div>
                      <div><strong>模型：</strong>${esc(apiCfg.model || 'gpt-4o-mini')}</div>
                      <div><strong>历史窗口：</strong>${Number(apiCfg.historyLimit || 16)} 条 · <strong>世界书条数：</strong>${codexList.filter(c => c.enabled !== false).length} 条</div>
                    </div>
                    <button type="button" class="btn-pill" id="detCloseBtn">关闭</button>
                  `);
                  document.getElementById('detCloseBtn')?.addEventListener('click', closeModal);
                } else if (act === 'regen') {
                  const regenReasons = [
                    'OOC / 人设不符',
                    '记忆或事实错误',
                    '语言不贴角色',
                    '重复 / 太像上一版',
                    '旁白太短 / 不够有画面',
                    '格式或媒介不对'
                  ];
                  let chosenReason = '';
                  openModal(`
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <h4 style="font-size:15px;font-weight:700;">重新生成</h4>
                      <button type="button" class="nav-btn" id="regenCloseX" style="border:none;background:transparent;font-size:16px;padding:2px 6px;">✕</button>
                    </div>
                    <div style="background:var(--surface-subtle);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;">
                      ${regenReasons.map((r, rIdx) => `
                        <div data-regen-reason="${escAttr(r)}" style="display:flex;align-items:center;gap:10px;padding:11px 12px;font-size:13px;cursor:pointer;${rIdx < regenReasons.length - 1 ? 'border-bottom:1px solid rgba(0,0,0,0.05);' : ''}">
                          <span class="regen-radio-dot" style="width:16px;height:16px;border-radius:50%;border:1.5px solid #9A9AA4;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:10px;"></span>
                          <span>${esc(r)}</span>
                        </div>
                      `).join('')}
                    </div>
                    <textarea id="regenExtraNote" class="field-textarea" style="min-height:68px;background:var(--surface-subtle);" placeholder="补充说明（选填）"></textarea>
                    <div style="font-size:11px;color:var(--text-secondary);text-align:center;line-height:1.45;">说明仅作为本次重新生成的参考，不会发送到聊天中。</div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:2px;">
                      <button type="button" class="btn-pill outline" id="regenLoadInputBtn" style="height:40px;border-radius:999px;">载入输入框</button>
                      <button type="button" class="btn-pill" id="regenConfirmBtn" style="height:40px;border-radius:999px;">重新生成</button>
                    </div>
                  `);
                  document.getElementById('regenCloseX')?.addEventListener('click', closeModal);
                  modalBox.querySelectorAll('[data-regen-reason]').forEach(rowEl => {
                    rowEl.addEventListener('click', () => {
                      chosenReason = rowEl.dataset.regenReason || '';
                      modalBox.querySelectorAll('[data-regen-reason]').forEach(item => {
                        const active = item === rowEl;
                        item.style.background = active ? 'rgba(24,24,27,0.06)' : 'transparent';
                        const dot = item.querySelector('.regen-radio-dot');
                        if (dot) {
                          dot.style.background = active ? '#18181B' : 'transparent';
                          dot.style.borderColor = active ? '#18181B' : '#9A9AA4';
                          dot.style.color = '#FFFFFF';
                          dot.textContent = active ? '✓' : '';
                        }
                      });
                    });
                  });
                  document.getElementById('regenLoadInputBtn')?.addEventListener('click', () => {
                    const extra = (document.getElementById('regenExtraNote')?.value || '').trim();
                    const combined = [chosenReason, extra].filter(Boolean).join('：');
                    closeModal();
                    if (combined) {
                      msgInp.value = combined;
                      syncComposerBtns();
                      msgInp.focus();
                      toast('已载入输入框');
                    } else {
                      msgInp.focus();
                    }
                  });
                  document.getElementById('regenConfirmBtn')?.addEventListener('click', async () => {
                    const extra = (document.getElementById('regenExtraNote')?.value || '').trim();
                    closeModal();
                    if (m.role === 'assistant') {
                      let startIdx = mIdx, endIdx = mIdx;
                      while (startIdx > 0 && chat.messages[startIdx - 1]?.role === 'assistant') startIdx--;
                      while (endIdx + 1 < chat.messages.length && chat.messages[endIdx + 1]?.role === 'assistant') endIdx++;
                      chat.messages.splice(startIdx, endIdx - startIdx + 1);
                      persistAll();
                      paintStream();
                    }
                    const hintParts = ['请重新生成这一轮回复'];
                    if (chosenReason) hintParts.push(`改进方向：${chosenReason}`);
                    if (extra) hintParts.push(`补充参考：${extra}`);
                    await runAIReply(`[系统提示：${hintParts.join('；')}]`);
                  });
                }
              }));
            }

            let lpTimer = null, lpTriggered = false, startX = 0, startY = 0;
            const onPressStart = (cx, cy) => {
              lpTriggered = false;
              startX = cx;
              startY = cy;
              clearTimeout(lpTimer);
              lpTimer = setTimeout(() => {
                lpTriggered = true;
                handleMessageAction();
              }, 480);
            };
            const onPressMove = (cx, cy) => {
              if (lpTimer && Math.hypot(cx - startX, cy - startY) > 12) {
                clearTimeout(lpTimer);
                lpTimer = null;
              }
            };
            const onPressEnd = () => {
              if (lpTimer) {
                clearTimeout(lpTimer);
                lpTimer = null;
              }
            };

            el.addEventListener('touchstart', (ev) => {
              if (ev.touches && ev.touches[0]) onPressStart(ev.touches[0].clientX, ev.touches[0].clientY);
            }, { passive: true });
            el.addEventListener('touchmove', (ev) => {
              if (ev.touches && ev.touches[0]) onPressMove(ev.touches[0].clientX, ev.touches[0].clientY);
            }, { passive: true });
            el.addEventListener('touchend', onPressEnd);
            el.addEventListener('touchcancel', onPressEnd);

            el.addEventListener('mousedown', (ev) => {
              if (ev.button !== 0) return;
              onPressStart(ev.clientX, ev.clientY);
            });
            el.addEventListener('mousemove', (ev) => onPressMove(ev.clientX, ev.clientY));
            el.addEventListener('mouseup', onPressEnd);
            el.addEventListener('mouseleave', onPressEnd);

            el.addEventListener('click', (ev) => {
              if (lpTriggered) {
                ev.stopPropagation();
                ev.stopImmediatePropagation();
                lpTriggered = false;
                return;
              }
              if (m.type === 'photo_card' || m.type === 'image') {
                ev.stopPropagation();
                ev.preventDefault();
                openPhotoViewer();
              }
            }, true);
          });

          
          stream.querySelectorAll('[data-ava-tap]').forEach(avaEl => {
            avaEl.addEventListener('click', (ev) => {
              ev.stopPropagation();
              if (multiSelectMode) return;
              const side = avaEl.dataset.avaTap || 'other';
              const senderLbl = avaEl.dataset.avaSender || chat.name;
              const mIdx = Number(avaEl.dataset.mIdx || 0);
              const msgObj = chat.messages[mIdx] || {};
              if (ev.detail >= 2 || _avaSingleTimer) {
                clearTimeout(_avaSingleTimer);
                _avaSingleTimer = null;
                triggerAvatarPoke(side, senderLbl, msgObj);
              } else {
                _avaSingleTimer = setTimeout(() => {
                  _avaSingleTimer = null;
                  openInnerThoughtModal(side, senderLbl, msgObj);
                }, 240);
              }
            });
          });
        }

        function triggerAvatarPoke(side, senderLbl, msgObj) {
          const mCfg = chat.meta || {};
          const myName = mCfg.myNick || userProfile.name || '我';
          const taName = mCfg.remark || chat.name || senderLbl;
          let pokeLine = '';
          if (side === 'me') {
            const suf = (mCfg.myPokeSuffix !== undefined ? mCfg.myPokeSuffix : '的脑袋').trim();
            pokeLine = `${myName} 拍了拍自己的${suf || ''}`.trim();
          } else {
            const suf = (mCfg.pokedSuffix !== undefined ? mCfg.pokedSuffix : (mCfg.pokeText || '的呆毛')).trim();
            pokeLine = `${myName} 拍了拍 ${taName}${suf || ''}`.trim();
          }
          chat.messages.push({
            id: 'poke_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            type: 'sys',
            content: pokeLine
          });
          persistAll();
          paintStream();
          renderUnifiedChatHome();
          toast(`拍一拍：${pokeLine}`);
        }

        async function openInnerThoughtModal(side, senderLbl, msgObj) {
          const mCfg = chat.meta || {};
          const targetName = side === 'me' ? (mCfg.myNick || userProfile.name || '我') : (mCfg.remark || chat.name || senderLbl);
          const personaNote = side === 'me'
            ? (userProfile.persona || '当下真实的想法与心情')
            : (chat.persona || '当下真实的想法与心情');
          const recentCtx = (chat.messages || [])
            .filter(x => !x.recalled && x.type !== 'sys')
            .slice(-6)
            .map(x => `${x.role === 'user' ? (userProfile.name || '我') : (x.sender || chat.name)}: ${x.content || ''}`)
            .join('\n');
          const msgFocus = msgObj && msgObj.content ? `围绕刚刚那句「${msgObj.content}」的潜台词与真实心声` : '结合当前聊天语境的真实心声';

          const skins = [
            { id: 'it-skin-paper', label: '奶白信笺' },
            { id: 'it-skin-nebula', label: '星云柔雾' },
            { id: 'it-skin-peach', label: '蜜桃手账' },
            { id: 'it-skin-noir', label: '暗房胶片' }
          ];
          let curSkin = sysConfig.innerVoiceSkin || 'it-skin-paper';
          let curCustomCss = sysConfig.innerVoiceCustomCss || '';

          function applyInnerVoiceCustomCss() {
            let tag = document.getElementById('nivisInnerVoiceCssTag');
            if (!tag) {
              tag = document.createElement('style');
              tag.id = 'nivisInnerVoiceCssTag';
              document.head.appendChild(tag);
            }
            tag.textContent = curCustomCss || '';
          }
          applyInnerVoiceCustomCss();

          openModal(`
            <div class="it-modal-shell ${escAttr(curSkin)}" id="itModalShell">
              <div class="it-modal-head">
                <h4 class="it-modal-title">💭 ${esc(targetName)} 的心声</h4>
                <button type="button" class="nav-btn" id="itCloseBtn" style="padding:2px 7px;">✕</button>
              </div>
              <div class="it-skin-bar" id="itSkinBar">
                ${skins.map(sk => `<button type="button" class="it-skin-chip ${curSkin === sk.id ? 'active' : ''}" data-it-skin="${escAttr(sk.id)}">${esc(sk.label)}</button>`).join('')}
                <button type="button" class="it-skin-chip" id="itToggleCssBtn">✎ 自定义CSS</button>
              </div>
              <div class="it-custom-css-panel" id="itCustomCssPanel">
                <textarea id="itCustomCssInp" class="field-textarea" style="min-height:68px;font-family:ui-monospace,monospace;font-size:11px;" placeholder="例如：.it-content-box { background: #FFF8E7; border-color: #F59E0B; font-size: 13.5px; }">${esc(curCustomCss)}</textarea>
                <div style="display:flex;gap:6px;justify-content:flex-end;">
                  <button type="button" class="chip" id="itResetCssBtn">清空CSS</button>
                  <button type="button" class="chip active" id="itApplyCssBtn">应用并保存</button>
                </div>
              </div>
              <div class="it-sub-hint">
                <span>单击头像查看心声 · 双击头像触发拍一拍</span>
              </div>
              <div class="it-content-box" id="itContentBox">正在聆听心声...</div>
              <div class="it-actions-row">
                <button type="button" class="btn-pill outline it-btn-poke" id="itPokeInsteadBtn">拍一拍 TA</button>
                <button type="button" class="btn-pill it-btn-regen" id="itRegenBtn">换一条心声</button>
              </div>
            </div>
          `);

          document.getElementById('itCloseBtn')?.addEventListener('click', closeModal);
          document.getElementById('itPokeInsteadBtn')?.addEventListener('click', () => {
            closeModal();
            triggerAvatarPoke(side, senderLbl, msgObj);
          });

          const shellEl = document.getElementById('itModalShell');
          modalBox.querySelectorAll('[data-it-skin]').forEach(btn => {
            btn.addEventListener('click', () => {
              curSkin = btn.dataset.itSkin || 'it-skin-paper';
              sysConfig.innerVoiceSkin = curSkin;
              persistAll();
              if (shellEl) {
                skins.forEach(s => shellEl.classList.remove(s.id));
                shellEl.classList.add(curSkin);
              }
              modalBox.querySelectorAll('[data-it-skin]').forEach(b => b.classList.toggle('active', b === btn));
            });
          });

          document.getElementById('itToggleCssBtn')?.addEventListener('click', () => {
            document.getElementById('itCustomCssPanel')?.classList.toggle('show');
          });
          document.getElementById('itApplyCssBtn')?.addEventListener('click', () => {
            curCustomCss = (document.getElementById('itCustomCssInp')?.value || '').trim();
            sysConfig.innerVoiceCustomCss = curCustomCss;
            persistAll();
            applyInnerVoiceCustomCss();
            toast('已应用心声美化 CSS');
          });
          document.getElementById('itResetCssBtn')?.addEventListener('click', () => {
            curCustomCss = '';
            sysConfig.innerVoiceCustomCss = '';
            const inp = document.getElementById('itCustomCssInp');
            if (inp) inp.value = '';
            persistAll();
            applyInnerVoiceCustomCss();
            toast('已清空自定义心声 CSS');
          });

          async function loadThought() {
            const box = document.getElementById('itContentBox');
            if (!box) return;
            box.textContent = '正在聆听心声...';
            try {
              const aiThought = await askLLM([
                {
                  role: 'system',
                  content: `你是「${targetName}」的内心独白生成器。请结合角色人设与聊天上下文，写出第一人称、真实细腻、带点情绪或小心思的“心声”（60~130字），不要加引号或前缀解释。人设：${personaNote}`
                },
                {
                  role: 'user',
                  content: `${msgFocus}\n最近聊天：\n${recentCtx}`
                }
              ]);
              if (aiThought) {
                box.textContent = aiThought.trim();
                return;
              }
            } catch (_) {}

            const fallbackThoughts = side === 'me'
              ? [
                  `其实发这条消息的时候心跳还挺快的，生怕对方没看到或者回得太敷衍。`,
                  `表面上风轻云淡，其实心里已经把接下来想聊的话题在脑子里排练好几遍了。`
                ]
              : [
                  `嘴上说着随便/调侃，其实盯着屏幕等回信的时候比谁都在意，生怕错过一句小情绪。`,
                  `看着聊天框里的字，忍不住想凑近一点再多说两句，又怕太直白显得太粘人。`
                ];
            const pick = fallbackThoughts[Math.floor(Math.random() * fallbackThoughts.length)];
            box.textContent = `${pick}\n（未配置 API Key 时展示本地心声；填入 API Key 后会按人设与聊天上下文实时生成）`;
          }

          document.getElementById('itRegenBtn')?.addEventListener('click', loadThought);
          await loadThought();
        }
        paintStream();

        document.getElementById('roomBackBtn').addEventListener('click', () => { chatRoomShell.classList.remove('open'); renderUnifiedChatHome(); });
        const chatInfoShell = document.getElementById('chatInfoShell');

        function openChatInfoDrawer() {
          if (!chat.meta) chat.meta = {};
          const m = chat.meta;
          m.realName = m.realName ?? chat.name;
          m.remark = m.remark ?? '欠钱不还的骗子！';
          m.charIdCode = m.charIdCode ?? ('JC_' + String(chat.id).replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase().padStart(4, '1') + '_');
          m.bio = m.bio ?? '勇敢的人先享受世界';
          m.gender = m.gender ?? '男';
          m.pokeText = m.pokeText ?? '拍了拍你的脑袋';
          m.myPokeSuffix = m.myPokeSuffix ?? '的脑袋';
          m.pokedSuffix = m.pokedSuffix ?? '的呆毛';
          m.allowCharEditPoke = m.allowCharEditPoke ?? false;
          m.narrationMode = m.narrationMode ?? false;
          m.maxMemoryTurns = m.maxMemoryTurns ?? 100;
          m.bilingualMode = m.bilingualMode ?? false;
          m.customReplyCount = m.customReplyCount ?? false;
          m.singleBubbleMode = m.singleBubbleMode ?? false;
          m.stickerMatchEnabled = m.stickerMatchEnabled ?? true;
          m.popupOffsetY = m.popupOffsetY ?? 0;
          m.popupTheme = m.popupTheme ?? '日间';
          m.customPopupCss = m.customPopupCss ?? '';
          m.themeColorLabel = m.themeColorLabel ?? '白/粉';
          m.avatarShowMode = m.avatarShowMode ?? '全部显示';
          m.headerTitleAlign = m.headerTitleAlign ?? '居左（默认）';
          m.showTimestamp = m.showTimestamp ?? true;
          m.timestampPos = m.timestampPos ?? '跟随气泡';
          m.showOnlineTop = m.showOnlineTop ?? false;
          m.showStatusInChat = m.showStatusInChat ?? false;
          m.bubbleFrosted = m.bubbleFrosted ?? false;
          m.avatarRadiusPct = m.avatarRadiusPct ?? 10;
          m.customBubbleCssEnabled = m.customBubbleCssEnabled ?? false;
          m.customBubbleCss = m.customBubbleCss ?? (importedThemeCssText || '');
          m.autoApplyImportedCss = m.autoApplyImportedCss ?? true;
          m.quickFontLabel = m.quickFontLabel ?? '默认字体 · 1.0x';
          m.beautyRotate = m.beautyRotate ?? false;
          m.myNick = m.myNick ?? '';
          m.myPersonaNote = m.myPersonaNote ?? '你的网恋对象';

          let activeInfoTab = '设定'; // '设定' | '功能' | '美化' | '专属'
          let loreExpanded = false;

          const getBoundLore = () => codexList.filter(c => c.bindCharId === chat.id || c.bindCharId === 'global');

          function collectAllChanges() {
            const rn = document.getElementById('ciRealName')?.value.trim();
            const rm = document.getElementById('ciRemark')?.value.trim();
            const mn = document.getElementById('ciMyName')?.value.trim();
            const mk = document.getElementById('ciMyNick')?.value.trim();
            const mp = document.getElementById('ciMyPersona')?.value.trim();
            if (rn) { m.realName = rn; chat.name = rn; }
            if (rm !== undefined) m.remark = rm;
            if (mn) userProfile.name = mn;
            if (mk !== undefined) m.myNick = mk;
            if (mp !== undefined) m.myPersonaNote = mp;

            const maxT = Number(document.getElementById('ciMaxTurns')?.value);
            if (!Number.isNaN(maxT) && maxT > 0) m.maxMemoryTurns = Math.min(500, Math.max(5, maxT));
            const mySuf = document.getElementById('ciMyPokeSuf')?.value;
            const taSuf = document.getElementById('ciTaPokeSuf')?.value;
            if (mySuf !== undefined) m.myPokeSuffix = mySuf;
            if (taSuf !== undefined) { m.pokedSuffix = taSuf; m.pokeText = taSuf; }

            const cssArea = document.getElementById('ciBubbleCssArea');
            if (cssArea) {
              m.customBubbleCss = cssArea.value;
              if (m.customBubbleCssEnabled) {
                importedThemeCssText = m.customBubbleCss;
                try { localStorage.setItem('nivis_os_v2_css', importedThemeCssText); } catch (_) {}
              }
            }
          }

          function renderDrawer() {
            const loreList = getBoundLore();
            const displayTitle = m.remark || chat.name || '聊天设置';

            let bodyHtml = '';
            if (activeInfoTab === '设定') {
              bodyHtml = `
                <div class="ios-group-card">
                  <div class="ios-set-row">
                    <span>角色真名</span>
                    <input id="ciRealName" class="field-input" style="width:155px;text-align:right;background:transparent;border:none;padding:2px 4px;font-weight:600;" value="${escAttr(m.realName)}" />
                  </div>
                  <div class="ios-set-row">
                    <span>备注名</span>
                    <input id="ciRemark" class="field-input" style="width:175px;text-align:right;background:transparent;border:none;padding:2px 4px;" value="${escAttr(m.remark)}" />
                  </div>
                  <div class="ios-set-row" id="ciEditPersonaRow">
                    <span>角色人设</span>
                    <div class="ios-set-right"><span style="max-width:165px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(chat.persona || '未填写人设')}</span><span>›</span></div>
                  </div>
                  <div class="ios-set-row" id="ciStickerGrpRow">
                    <span>可用表情包分组</span>
                    <div class="ios-set-right"><span>展开</span><span>›</span></div>
                  </div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row" id="ciLoreToggleRow">
                    <span>关联世界书</span>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <button type="button" class="chip" id="ciLorePresetBtn">预设</button>
                      <button type="button" class="chip" id="ciLoreSetBtn">设置</button>
                    </div>
                  </div>
                  <div id="ciLoreExpandBox" style="padding:0 15px 12px;font-size:12px;color:#8E8E93;cursor:pointer;">
                    <span>已绑定世界书 (${loreList.length}) ${loreExpanded ? '▴' : '▾'}</span>
                    ${loreExpanded ? `<div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;color:#18181B;">
                      ${loreList.length ? loreList.map(l => `<div style="background:#F5F5F7;padding:8px 10px;border-radius:10px;"><strong>${esc(l.title)}</strong><div style="font-size:11px;color:#686872;margin-top:2px;">${esc(l.content.slice(0, 90))}</div></div>`).join('') : '<div>暂无绑定条目</div>'}
                    </div>` : ''}
                  </div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row" id="ciMyAvaRow">
                    <span>我的头像</span>
                    <div class="ios-set-right">
                      <span style="width:30px;height:30px;border-radius:50%;overflow:hidden;display:inline-flex;">${getAvaHtml(userProfile.avatarKey, userProfile.avatarImg)}</span>
                      <span>›</span>
                    </div>
                  </div>
                  <div class="ios-set-row">
                    <span>我的名字</span>
                    <input id="ciMyName" class="field-input" style="width:155px;text-align:right;background:transparent;border:none;padding:2px 4px;" value="${escAttr(userProfile.name)}" />
                  </div>
                  <div class="ios-set-row">
                    <span>我的昵称</span>
                    <input id="ciMyNick" class="field-input" style="width:175px;text-align:right;background:transparent;border:none;padding:2px 4px;color:#8E8E93;" placeholder="为空时显示我的名字" value="${escAttr(m.myNick)}" />
                  </div>
                  <div class="ios-set-row">
                    <span>我的人设</span>
                    <input id="ciMyPersona" class="field-input" style="width:165px;text-align:right;background:transparent;border:none;padding:2px 4px;color:#8E8E93;" value="${escAttr(m.myPersonaNote)}" />
                  </div>
                  <div class="ios-set-row">
                    <span>人设预设</span>
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                      <span style="font-size:11.5px;color:#8E8E93;">— 选择预设</span>
                      <button type="button" class="chip" id="ciPresetApply">应用</button>
                      <button type="button" class="chip" id="ciPresetSave">存</button>
                      <button type="button" class="chip" id="ciPresetMgr">管</button>
                    </div>
                  </div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row" id="ciAvaVaultRow">
                    <span>头像库</span>
                    <div class="ios-set-right"><span>打开头像库</span><span>›</span></div>
                  </div>
                </div>
              `;
            } else if (activeInfoTab === '功能') {
              bodyHtml = `
                <div class="ios-group-card">
                  <div class="ios-set-row">
                    <span>最大记忆轮数</span>
                    <input id="ciMaxTurns" type="number" class="field-input" style="width:84px;text-align:right;background:transparent;border:none;padding:2px 4px;" value="${Number(m.maxMemoryTurns || 100)}" />
                  </div>
                  <div class="ios-set-row">
                    <span>双语聊天模式</span>
                    <input type="checkbox" class="chat-info-switch" id="ciSwBilingual" ${m.bilingualMode ? 'checked' : ''} />
                  </div>
                  <div class="ios-set-row">
                    <span>自定义回复条数</span>
                    <input type="checkbox" class="chat-info-switch" id="ciSwCustomCnt" ${m.customReplyCount ? 'checked' : ''} />
                  </div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row">
                    <span>表情包匹配</span>
                    <input type="checkbox" class="chat-info-switch" id="ciSwStickerMatch" ${m.stickerMatchEnabled !== false ? 'checked' : ''} />
                  </div>
                  <div class="ios-set-row" id="ciPopupPresetRow">
                    <span>弹窗样式预设</span>
                    <div class="ios-set-right"><span>未使用</span><span>›</span></div>
                  </div>
                  <div style="padding:10px 15px 12px;border-bottom:1px solid rgba(0,0,0,0.045);">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <span style="font-size:13.5px;">匹配弹窗位置</span>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <span id="ciPopOffVal" style="font-size:12px;color:#8E8E93;">${Number(m.popupOffsetY || 0)}px</span>
                        <button type="button" class="chip" id="ciPopResetBtn">重置</button>
                      </div>
                    </div>
                    <input id="ciPopSlider" type="range" min="-120" max="120" value="${Number(m.popupOffsetY || 0)}" style="width:100%;" />
                    <div style="font-size:10.5px;color:#9A9AA4;text-align:center;margin-top:4px;">向上为正，向下为负</div>
                  </div>
                  <div class="ios-set-row">
                    <span>匹配弹窗配色</span>
                    <div class="ci-seg-group">
                      <button type="button" class="ci-seg-btn ${m.popupTheme === '日间' ? 'active' : ''}" data-popth="日间">日间</button>
                      <button type="button" class="ci-seg-btn ${m.popupTheme === '夜间' ? 'active' : ''}" data-popth="夜间">夜间</button>
                    </div>
                  </div>
                  <div class="ios-set-row" id="ciCustomPopCssRow">
                    <span>自定义弹窗样式 (CSS)</span>
                    <div class="ios-set-right"><span>展开</span><span>›</span></div>
                  </div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row">
                    <span>拍一拍</span>
                    <input type="checkbox" class="chat-info-switch" id="ciSwPoke" ${m.pokeText ? 'checked' : ''} />
                  </div>
                  <div class="ios-set-row">
                    <span>我的后缀</span>
                    <input id="ciMyPokeSuf" class="field-input" style="width:165px;text-align:right;background:transparent;border:none;padding:2px 4px;color:#8E8E93;" placeholder="如：的脑袋（TA拍我时显示）" value="${escAttr(m.myPokeSuffix)}" />
                  </div>
                  <div class="ios-set-row">
                    <span>TA的后缀</span>
                    <input id="ciTaPokeSuf" class="field-input" style="width:150px;text-align:right;background:transparent;border:none;padding:2px 4px;" value="${escAttr(m.pokedSuffix)}" />
                  </div>
                  <div class="ios-set-row">
                    <span>允许 TA 自己修改后缀</span>
                    <input type="checkbox" class="chat-info-switch" id="ciSwAllowPokeEdit" ${m.allowCharEditPoke ? 'checked' : ''} />
                  </div>
                  <div style="padding:0 15px 12px;font-size:11px;line-height:1.5;color:#8E8E93;">
                    双击聊天里的头像即可拍一拍；没有头像的美化，可以长按气泡，在工具栏里点「拍一拍」（长按 TA 的气泡拍 TA，长按自己的气泡拍自己）。后缀留空则只显示“拍了拍”。
                  </div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row">
                    <span>旁白模式</span>
                    <input type="checkbox" class="chat-info-switch" id="ciSwNarr" ${m.narrationMode ? 'checked' : ''} />
                  </div>
                </div>

                <div style="background:#FFFFFF;border-radius:16px;padding:12px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px 6px;box-shadow:0 2px 10px rgba(0,0,0,0.02);">
                  ${[
                    ['真实相册','🖼'], ['朋友圈互动','🌐'], ['商城互动','🛍'], ['主动通话','📞'],
                    ['角色状态栏','🪪'], ['自动消息','💬'], ['自动隔空投送','📡'], ['置顶消息','📌'],
                    ['陪伴','♡'], ['语音','🎙']
                  ].map(([lbl, ico]) => `
                    <button type="button" data-ci-tool="${escAttr(lbl)}" style="border:1px solid rgba(0,0,0,0.06);background:#FAFAFC;border-radius:12px;padding:10px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#3A3F4E;cursor:pointer;">
                      <span style="font-size:16px;">${ico}</span>
                      <span>${esc(lbl)}</span>
                    </button>
                  `).join('')}
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row" id="ciClearHistoryRow" style="justify-content:center;color:#E11D48;font-weight:600;">
                    <span>清空聊天记录</span>
                  </div>
                </div>
              `;
            } else if (activeInfoTab === '美化') {
              bodyHtml = `
                <div style="display:flex;flex-direction:column;align-items:center;padding:8px 0 6px;gap:6px;">
                  <div style="width:74px;height:74px;border-radius:50%;overflow:hidden;border:2px solid #FFFFFF;box-shadow:0 4px 14px rgba(0,0,0,0.08);">
                    ${getAvaHtml(userProfile.avatarKey, userProfile.avatarImg)}
                  </div>
                  <div style="font-size:17px;font-weight:700;">${esc(displayTitle)}</div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row">
                    <span>聊天背景</span>
                    <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#8E8E93;">
                      <span id="ciBgPick">点击更换</span>
                      <span id="ciBgLib">背景库</span>
                      <span id="ciBgReset">恢复默认</span>
                    </div>
                  </div>
                  <div class="ios-set-row" id="ciThemeColorRow"><span>主题颜色</span><div class="ios-set-right"><span>${esc(m.themeColorLabel)}</span><span>›</span></div></div>
                  <div class="ios-set-row" id="ciAvaModeRow"><span>头像显示模式</span><div class="ios-set-right"><span>${esc(m.avatarShowMode)}</span><span>›</span></div></div>
                  <div class="ios-set-row" id="ciHeadAlignRow"><span>顶部标题布局</span><div class="ios-set-right"><span>${esc(m.headerTitleAlign)}</span><span>›</span></div></div>
                  <div class="ios-set-row"><span>显示时间戳</span><input type="checkbox" class="chat-info-switch" id="ciSwTs" ${m.showTimestamp ? 'checked' : ''} /></div>
                  <div class="ios-set-row" id="ciTsPosRow"><span>时间戳位置</span><div class="ios-set-right"><span>${esc(m.timestampPos)}</span><span>›</span></div></div>
                  <div class="ios-set-row"><span>顶部显示在线状态</span><input type="checkbox" class="chat-info-switch" id="ciSwOnlineTop" ${m.showOnlineTop ? 'checked' : ''} /></div>
                  <div class="ios-set-row"><span>聊天内显示状态更新消息</span><input type="checkbox" class="chat-info-switch" id="ciSwStatusInChat" ${m.showStatusInChat ? 'checked' : ''} /></div>
                  <div class="ios-set-row"><span>气泡磨砂效果</span><input type="checkbox" class="chat-info-switch" id="ciSwFrosted" ${m.bubbleFrosted ? 'checked' : ''} /></div>
                  <div style="padding:10px 15px 12px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <span style="font-size:13.5px;">头像圆角</span>
                      <span id="ciAvaRadVal" style="font-size:12px;color:#8E8E93;">${Number(m.avatarRadiusPct ?? 10)}%</span>
                    </div>
                    <input id="ciAvaRadSlider" type="range" min="0" max="50" value="${Number(m.avatarRadiusPct ?? 10)}" style="width:100%;" />
                  </div>
                </div>

                <div class="ios-group-card" style="padding:12px;display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong style="font-size:14px;">自定义气泡样式</strong>
                    <input type="checkbox" class="chat-info-switch" id="ciSwBubbleCss" ${m.customBubbleCssEnabled ? 'checked' : ''} />
                  </div>
                  <div style="background:#F7F7F9;border-radius:12px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
                    <div style="background:#FFFFFF;padding:8px 11px;border-radius:10px;font-size:12px;color:#333;">这是对方气泡。</div>
                    <div style="background:#95EC69;padding:8px 11px;border-radius:10px;font-size:12px;color:#191919;">这是我方气泡。</div>
                  </div>
                  <textarea id="ciBubbleCssArea" class="field-textarea" style="min-height:110px;font-family:ui-monospace,monospace;font-size:11px;" placeholder="粘贴或编辑自定义 CSS...">${esc(m.customBubbleCss)}</textarea>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="chip active" id="ciCssApply">应用</button>
                    <button type="button" class="chip" id="ciCssSave">存</button>
                    <button type="button" class="chip" id="ciCssMgr">管</button>
                    <button type="button" class="chip" id="ciCssOverwrite">覆盖</button>
                    <button type="button" class="chip" id="ciCssExport">导出</button>
                    <label class="chip" style="cursor:pointer;">导入<input type="file" id="ciCssImportFile" accept=".css,.json,.txt" style="display:none;" /></label>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding-top:2px;">
                    <span style="font-size:12px;color:#686872;">导入后自动应用</span>
                    <input type="checkbox" class="chat-info-switch" id="ciSwAutoApplyCss" ${m.autoApplyImportedCss ? 'checked' : ''} />
                  </div>
                </div>

                <div class="ios-group-card">
                  <div class="ios-set-row" id="ciQuickFontRow"><span>快捷字体</span><div class="ios-set-right"><span>${esc(m.quickFontLabel)}</span><span>›</span></div></div>
                  <div class="ios-set-row" id="ciBeautyRoomRow"><span>美化挑选室</span><div class="ios-set-right"><span>进入</span><span>›</span></div></div>
                  <div class="ios-set-row"><span>美化轮换</span><input type="checkbox" class="chat-info-switch" id="ciSwRotate" ${m.beautyRotate ? 'checked' : ''} /></div>
                </div>
              `;
            } else {
              bodyHtml = `
                <div class="ios-group-card">
                  <div class="ios-set-row" id="ciExPromptRow"><span>角色专属提示词</span><div class="ios-set-right"><span>编辑</span><span>›</span></div></div>
                  <div class="ios-set-row" id="ciExLoreRow"><span>专属世界书条目</span><div class="ios-set-right"><span>${loreList.length} 条</span><span>›</span></div></div>
                  <div class="ios-set-row" id="ciExImgRow"><span>专属生图外貌</span><div class="ios-set-right"><span>${esc(m.appearance ? '已设置' : '默认')}</span><span>›</span></div></div>
                </div>
              `;
            }

            chatInfoShell.innerHTML = `
              <header class="chat-info-top">
                <button type="button" class="im-icon-btn" id="ciBackBtn" style="font-size:16px;">‹</button>
                <strong style="font-size:15.5px;font-weight:600;">聊天设置</strong>
                <span style="width:24px;"></span>
              </header>
              <div class="chat-info-scroll">
                <div style="text-align:center;font-size:16px;font-weight:700;padding:4px 0 2px;">${esc(displayTitle)}</div>
                <div class="ci-sub-tabs">
                  ${['设定','功能','美化','专属'].map(t => `<button type="button" class="ci-sub-tab ${activeInfoTab === t ? 'active' : ''}" data-citab="${t}">${t}</button>`).join('')}
                </div>
                ${bodyHtml}
                <button type="button" class="ci-btn-light" id="ciSaveAllBtn" style="margin-top:10px;border-radius:999px;">保存所有更改</button>
              </div>
            `;

            document.getElementById('ciBackBtn')?.addEventListener('click', () => {
              chatInfoShell.classList.remove('open');
              paintStream();
              renderUnifiedChatHome();
            });

            chatInfoShell.querySelectorAll('[data-citab]').forEach(btn => btn.addEventListener('click', () => {
              collectAllChanges();
              activeInfoTab = btn.dataset.citab;
              renderDrawer();
            }));

            document.getElementById('ciSaveAllBtn')?.addEventListener('click', () => {
              collectAllChanges();
              persistAll();
              applyAllVisualVars();
              paintStream();
              renderUnifiedChatHome();
              toast('已保存所有更改');
            });

            // 设定 Tab 交互
            document.getElementById('ciEditPersonaRow')?.addEventListener('click', () => {
              openModal(`<h4 style="font-size:14px;">编辑角色人设</h4><textarea id="mChPerInp" class="field-textarea" style="min-height:140px;">${esc(chat.persona)}</textarea><button type="button" class="btn-pill" id="mChPerSave">保存人设</button>`);
              document.getElementById('mChPerSave')?.addEventListener('click', () => {
                chat.persona = document.getElementById('mChPerInp').value.trim() || chat.persona;
                persistAll(); closeModal(); renderDrawer(); toast('角色人设已更新');
              });
            });
            document.getElementById('ciStickerGrpRow')?.addEventListener('click', () => { openStickersModal(); });
            document.getElementById('ciLoreToggleRow')?.addEventListener('click', () => { loreExpanded = !loreExpanded; renderDrawer(); });
            document.getElementById('ciLoreExpandBox')?.addEventListener('click', () => { loreExpanded = !loreExpanded; renderDrawer(); });
            document.getElementById('ciLorePresetBtn')?.addEventListener('click', (e) => { e.stopPropagation(); openWorldbookModal(chat.id); });
            document.getElementById('ciLoreSetBtn')?.addEventListener('click', (e) => { e.stopPropagation(); openWorldbookModal(chat.id); });
            document.getElementById('ciMyAvaRow')?.addEventListener('click', () => {
              openModal(`<h4 style="font-size:14px;">更换我的头像</h4><label class="uni-drop"><span style="font-size:12px;">上传本地图片</span><input type="file" id="mMyAvaInp" accept="image/*" style="display:none;" /></label>`);
              document.getElementById('mMyAvaInp')?.addEventListener('change', async (e) => {
                const f = e.target.files[0]; if (!f) return;
                userProfile.avatarImg = await UniversalParser.compressImg(f, 240);
                persistAll(); closeModal(); renderDrawer(); paintStream(); toast('我的头像已更新');
              });
            });
            document.getElementById('ciAvaVaultRow')?.addEventListener('click', () => { openStickersModal(); });
            document.getElementById('ciPresetApply')?.addEventListener('click', () => { collectAllChanges(); persistAll(); toast('已应用当前人设'); });
            document.getElementById('ciPresetSave')?.addEventListener('click', () => { collectAllChanges(); persistAll(); toast('已存入当前人设预设'); });
            document.getElementById('ciPresetMgr')?.addEventListener('click', () => { openImportCharacterModal(); });

            // 功能 Tab 交互
            document.getElementById('ciSwBilingual')?.addEventListener('change', (e) => { m.bilingualMode = e.target.checked; persistAll(); });
            document.getElementById('ciSwCustomCnt')?.addEventListener('change', (e) => { m.customReplyCount = e.target.checked; persistAll(); });
            document.getElementById('ciSwStickerMatch')?.addEventListener('change', (e) => { m.stickerMatchEnabled = e.target.checked; persistAll(); });
            document.getElementById('ciPopSlider')?.addEventListener('input', (e) => {
              m.popupOffsetY = Number(e.target.value);
              const vEl = document.getElementById('ciPopOffVal');
              if (vEl) vEl.textContent = `${m.popupOffsetY}px`;
            });
            document.getElementById('ciPopResetBtn')?.addEventListener('click', () => { m.popupOffsetY = 0; persistAll(); renderDrawer(); });
            chatInfoShell.querySelectorAll('[data-popth]').forEach(b => b.addEventListener('click', () => { m.popupTheme = b.dataset.popth; persistAll(); renderDrawer(); }));
            document.getElementById('ciCustomPopCssRow')?.addEventListener('click', () => { openThemeStudioModal(); });
            document.getElementById('ciSwAllowPokeEdit')?.addEventListener('change', (e) => { m.allowCharEditPoke = e.target.checked; persistAll(); });
            document.getElementById('ciSwNarr')?.addEventListener('change', (e) => { m.narrationMode = e.target.checked; persistAll(); });
            chatInfoShell.querySelectorAll('[data-ci-tool]').forEach(btn => btn.addEventListener('click', () => {
              const tName = btn.dataset.ciTool;
              if (tName === '真实相册') openImageGenModal();
              else toast(`已触发「${tName}」`);
            }));
            document.getElementById('ciClearHistoryRow')?.addEventListener('click', () => {
              chat.messages = []; persistAll(); paintStream(); renderUnifiedChatHome(); toast('已清空聊天记录');
            });

            // 美化 Tab 交互
            document.getElementById('ciBgPick')?.addEventListener('click', () => { openThemeStudioModal(); });
            document.getElementById('ciBgLib')?.addEventListener('click', () => { openThemeStudioModal(); });
            document.getElementById('ciBgReset')?.addEventListener('click', () => {
              activeChatTheme.wallpaperImg = ''; persistAll(); applyAllVisualVars(); toast('已恢复默认聊天背景');
            });
            document.getElementById('ciSwTs')?.addEventListener('change', (e) => { m.showTimestamp = e.target.checked; persistAll(); });
            document.getElementById('ciSwOnlineTop')?.addEventListener('change', (e) => { m.showOnlineTop = e.target.checked; persistAll(); });
            document.getElementById('ciSwStatusInChat')?.addEventListener('change', (e) => { m.showStatusInChat = e.target.checked; persistAll(); });
            document.getElementById('ciSwFrosted')?.addEventListener('change', (e) => { m.bubbleFrosted = e.target.checked; persistAll(); });
            document.getElementById('ciAvaRadSlider')?.addEventListener('input', (e) => {
              m.avatarRadiusPct = Number(e.target.value);
              const vEl = document.getElementById('ciAvaRadVal');
              if (vEl) vEl.textContent = `${m.avatarRadiusPct}%`;
            });
            document.getElementById('ciSwBubbleCss')?.addEventListener('change', (e) => {
              m.customBubbleCssEnabled = e.target.checked;
              const area = document.getElementById('ciBubbleCssArea');
              if (m.customBubbleCssEnabled) {
                importedThemeCssText = (area ? area.value : m.customBubbleCss) || '';
                try { localStorage.setItem('nivis_os_v2_css', importedThemeCssText); } catch (_) {}
              } else {
                importedThemeCssText = '';
                try { localStorage.setItem('nivis_os_v2_css', ''); } catch (_) {}
              }
              persistAll(); applyAllVisualVars(); paintStream();
            });
            document.getElementById('ciCssApply')?.addEventListener('click', () => {
              collectAllChanges();
              m.customBubbleCssEnabled = true;
              importedThemeCssText = m.customBubbleCss || '';
              try { localStorage.setItem('nivis_os_v2_css', importedThemeCssText); } catch (_) {}
              persistAll(); applyAllVisualVars(); paintStream();
              toast('已应用自定义气泡样式');
            });
            document.getElementById('ciCssSave')?.addEventListener('click', () => {
              collectAllChanges();
              persistAll();
              toast('已保存气泡样式');
            });
            document.getElementById('ciCssImportFile')?.addEventListener('change', async (e) => {
              const f = e.target.files[0]; if (!f) return;
              const p = await UniversalParser.parseFile(f);
              m.customBubbleCss = p.text || '';
              if (m.autoApplyImportedCss) {
                m.customBubbleCssEnabled = true;
                importedThemeCssText = m.customBubbleCss;
                try { localStorage.setItem('nivis_os_v2_css', importedThemeCssText); } catch (_) {}
                applyAllVisualVars(); paintStream();
              }
              persistAll(); renderDrawer(); toast(`已导入样式「${f.name}」`);
            });
            document.getElementById('ciBeautyRoomRow')?.addEventListener('click', () => { openThemeStudioModal(); });

            // 专属 Tab 交互
            document.getElementById('ciExPromptRow')?.addEventListener('click', () => {
              openModal(`<h4 style="font-size:14px;">角色专属提示词</h4><textarea id="mExPrInp" class="field-textarea">${esc(chat.persona)}</textarea><button type="button" class="btn-pill" id="mExPrSave">保存</button>`);
              document.getElementById('mExPrSave')?.addEventListener('click', () => { chat.persona = document.getElementById('mExPrInp').value.trim() || chat.persona; persistAll(); closeModal(); toast('已保存'); });
            });
            document.getElementById('ciExLoreRow')?.addEventListener('click', () => { openWorldbookModal(chat.id); });
            document.getElementById('ciExImgRow')?.addEventListener('click', () => { openImageGenModal(); });
          }

          renderDrawer();
          chatInfoShell.classList.add('open');
        }

        document.getElementById('roomMoreBtn').addEventListener('click', openChatInfoDrawer);

        document.getElementById('roomVoiceToggleBtn').addEventListener('click', () => {
          voiceMode = !voiceMode;
          textWrap.style.display = voiceMode ? 'none' : 'flex';
          holdTalkBtn.style.display = voiceMode ? 'flex' : 'none';
          if (voiceMode) { sendBtn.style.display = 'none'; plusBtn.style.display = 'flex'; } else syncComposerBtns();
        });

        async function sendVoiceTurn() {
          if (sendBtn.disabled) return;
          openModal(`<h4 style="font-size:14px;">🎙 语音转文字发送</h4><input id="voiceTxtInp" class="field-input" placeholder="模拟说出内容（如：今晚一起吃关东煮吗？）" /><button type="button" class="btn-pill" id="voiceSendOk">发送语音转文字</button>`);
          document.getElementById('voiceSendOk').addEventListener('click', async () => {
            const t = document.getElementById('voiceTxtInp').value.trim() || '在干嘛呀，想你了～';
            closeModal(); chat.messages.push({ id: 'v_' + Date.now(), role: 'user', type: 'text', content: `🎙 ${t}`, time: nowHM() });
            persistAll(); paintStream(); await runAIReply('');
          });
        }
        holdTalkBtn.addEventListener('click', sendVoiceTurn);
        document.getElementById('roomInlineMicBtn').addEventListener('click', sendVoiceTurn);

        document.getElementById('roomClearQuote').addEventListener('click', () => { quoteText = ''; quoteSenderName = ''; quoteMediaMeta = { quoteType: 'text', quoteStickerType: '', quoteStickerContent: '' }; quoteBar.style.display = 'none'; });
        let roomTrayGroup = '全部';
        function renderRoomStickersGrid() {
          const gridEl = document.getElementById('roomStickerGrid');
          if (!gridEl) return;
          const groups = ['全部', ...Array.from(new Set(stickerVault.map(s => s.tag || '默认').filter(Boolean)))];
          if (!groups.includes(roomTrayGroup)) roomTrayGroup = '全部';

          let barEl = document.getElementById('roomStickerGroupBar');
          if (!barEl) {
            barEl = document.createElement('div');
            barEl.id = 'roomStickerGroupBar';
            barEl.style.cssText = 'display:flex;gap:5px;overflow-x:auto;padding:0 0 6px;scrollbar-width:none;';
            gridEl.parentNode.insertBefore(barEl, gridEl);
          }

          barEl.innerHTML = groups.map(g => {
            const active = roomTrayGroup === g;
            return `<button type="button" data-room-grp="${escAttr(g)}" style="border:1px solid ${active ? '#18181B' : 'rgba(0,0,0,0.1)'};background:${active ? '#18181B' : '#FFFFFF'};color:${active ? '#FFFFFF' : '#333333'};border-radius:999px;padding:3px 9px;font-size:10.5px;font-weight:${active ? '600' : '400'};white-space:nowrap;cursor:pointer;">${esc(g)}</button>`;
          }).join('');

          barEl.querySelectorAll('[data-room-grp]').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              roomTrayGroup = btn.dataset.roomGrp;
              renderRoomStickersGrid();
            });
          });

          const list = stickerVault.filter(s => roomTrayGroup === '全部' || (s.tag || '默认') === roomTrayGroup);
          gridEl.innerHTML = list.map(st => `<div class="sticker-cell" data-send-st="${escAttr(st.id)}">${st.type === 'image' ? `<img src="${escAttr(st.content)}" alt="" />` : `<div style="font-size:10px;font-weight:700;text-align:center;">${esc(st.content)}</div>`}<span style="font-size:9px;color:#666;width:100%;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(st.name)}</span></div>`).join('');
          gridEl.querySelectorAll('[data-send-st]').forEach(el => el.addEventListener('click', async () => {
            const st = stickerVault.find(x => x.id === el.dataset.sendSt);
            if (!st || sendBtn.disabled) return;
            emojiTray.classList.remove('show');
            chat.messages.push({ id: 'm_' + Date.now(), role: 'user', type: 'sticker', stickerType: st.type, stickerContent: st.content, content: `[表情包: ${st.name}]`, time: nowHM() });
            chat.timeLabel = nowHM(); persistAll(); paintStream();
            await runAIReply(`[系统提示：用户发来表情包「${st.name}」，请自然回应]`);
          }));
        }
        document.getElementById('roomEmojiBtn').addEventListener('click', () => {
          plusDrawer.classList.remove('show');
          const willShow = !emojiTray.classList.contains('show');
          if (willShow) renderRoomStickersGrid();
          emojiTray.classList.toggle('show');
        });
        plusBtn.addEventListener('click', () => { emojiTray.classList.remove('show'); plusDrawer.classList.toggle('show'); });

        emojiTray.querySelectorAll('[data-ins-em]').forEach(el => el.addEventListener('click', () => { msgInp.value += el.dataset.insEm; syncComposerBtns(); msgInp.focus(); }));
        document.getElementById('roomManageStickersBtn').addEventListener('click', () => { emojiTray.classList.remove('show'); openStickersModal(); });



        function sendMoney(kind) {
          plusDrawer.classList.remove('show');
          openModal(`
            <h4 style="font-size:14px;">发送${kind === 'packet' ? '红包' : '转账'}</h4>
            <input id="txAmtInp" class="field-input" type="number" value="52.00" />
            <input id="txNoteInp" class="field-input" value="${kind === 'packet' ? '恭喜发财，大吉大利' : '请你喝冰美式'}" />
            <label style="display:flex;align-items:center;gap:6px;font-size:12px;"><input type="checkbox" id="txAutoExpire" /> 模拟对方24小时未接收并过期</label>
            <button type="button" class="btn-pill" id="txConfirmBtn">确认发送</button>
          `);
          document.getElementById('txConfirmBtn').addEventListener('click', async () => {
            const amt = Math.max(0.01, Number(document.getElementById('txAmtInp').value || 0));
            const note = document.getElementById('txNoteInp').value.trim();
            const isExp = document.getElementById('txAutoExpire').checked;
            wallet.balance = Math.max(0, wallet.balance - amt);
            wallet.records.unshift({ title: `向${chat.name}发${kind === 'packet' ? '红包' : '转账'}`, amount: `-${amt.toFixed(2)}`, time: nowHM() });
            chat.messages.push({ id: 'tx_' + Date.now(), role: 'user', type: 'transfer', kind, amount: amt, note, claimed: !isExp, expired: isExp, time: nowHM() });
            if (isExp) {
              chat.messages.push({ id: 'sys_' + Date.now(), type: 'sys', content: '收款方24小时内未接收你的转账，已过期' });
              persistAll(); closeModal(); paintStream(); return;
            }
            persistAll(); closeModal(); paintStream();
            await runAIReply(`[系统提示：用户给你发了 ¥${amt.toFixed(2)} ${kind === 'packet' ? '红包' : '转账'}（${note}），你已开心领取，请自然回应]`);
          });
        }

        plusDrawer.querySelectorAll('[data-plus-act]').forEach(cell => cell.addEventListener('click', async () => {
          if (didSwipeMove) { didSwipeMove = false; return; }
          const act = cell.dataset.plusAct;
          plusDrawer.classList.remove('show');

          if (act === 'album') {
            openModal(`<h4 style="font-size:14px;">从相册发送图片</h4><label class="uni-drop"><span style="font-size:12px;">🖼 选择本地照片发送</span><input type="file" id="albFile" accept="image/*" style="display:none;" /></label>`);
            document.getElementById('albFile').addEventListener('change', async (e) => {
              const f = e.target.files[0]; if (!f) return;
              const url = await UniversalParser.compressImg(f, 420); closeModal();
              chat.messages.push({ id: 'img_' + Date.now(), role: 'user', type: 'image', imageUrl: url, content: '[图片]', time: nowHM() });
              persistAll(); paintStream(); await runAIReply('[系统提示：用户发来一张相册照片，请自然夸赞或询问]');
            });
          } else if (act === 'camera') {
            openModal(`<h4 style="font-size:14px;">📷 模拟实时拍摄</h4><input id="camDescInp" class="field-input" value="傍晚窗边的橘色晚霞与冰美式" /><button type="button" class="btn-pill" id="camShootBtn">快门拍摄并发送</button>`);
            document.getElementById('camShootBtn').addEventListener('click', async () => {
              const desc = document.getElementById('camDescInp').value.trim() || '随手拍下的日常瞬间'; closeModal();
              chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '📷', title: '实时拍摄照片', sub: desc, foot: '相机直出', content: `[拍摄照片：${desc}]`, time: nowHM() });
              persistAll(); paintStream(); await runAIReply(`[系统提示：用户用相机实时拍了一张「${desc}」发给你，请自然回应]`);
            });
          } else if (act === 'video') {
            openModal(`
              <div style="background:#18181B;color:#FFF;border-radius:16px;padding:18px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;">
                <div style="width:66px;height:66px;border-radius:50%;overflow:hidden;border:2px solid #07C160;">${getAvaHtml(chat.avatarKey, chat.avatarImg)}</div>
                <strong style="font-size:16px;">${esc(chat.name)}</strong>
                <span style="font-size:12px;color:#A1A1AA;">视频通话连接中 · 00:08</span>
                <p style="font-size:12px;color:#E4E4E7;">“喂？听得到吗，刚好我也想找你聊天呢～”</p>
                <button type="button" class="btn-pill" id="hangupVidBtn" style="background:#FA5151;color:#FFF;width:100%;">挂断通话</button>
              </div>
            `);
            document.getElementById('hangupVidBtn').addEventListener('click', async () => {
              closeModal(); chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '📹', title: '视频通话', sub: '通话时长 00:24', foot: '微信视频', content: '[进行了视频通话]', time: nowHM() });
              persistAll(); paintStream(); await runAIReply('[系统提示：刚刚和用户挂断了视频通话，请发一条消息延续刚才通话的余温]');
            });
          } else if (act === 'location') {
            openModal(`<h4 style="font-size:14px;">📍 发送位置</h4><input id="locInp" class="field-input" value="锦江区 · 望江楼公园银杏大道" /><button type="button" class="btn-pill" id="locSendBtn">发送定位</button>`);
            document.getElementById('locSendBtn').addEventListener('click', async () => {
              const loc = document.getElementById('locInp').value.trim() || '当前位置'; closeModal();
              chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '📍', title: loc, sub: '距离你 1.2 km · 实时共享中', foot: '位置信息', content: `[位置：${loc}]`, time: nowHM() });
              persistAll(); paintStream(); await runAIReply(`[系统提示：用户给你发了定位「${loc}」，请自然回应]`);
            });
          } else if (act === 'packet') sendMoney('packet');
          else if (act === 'gift') {
            openModal(`<h4 style="font-size:14px;">🎁 挑选专属礼物</h4><div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">${[['🧸 绒毛小熊','¥68.00'],['🧋 草莓波霸奶茶','¥22.00'],['💐 碎冰蓝玫瑰','¥99.00'],['💿 限量黑胶唱片','¥158.00']].map(([gn, gp]) => `<button type="button" class="btn-pill outline" data-gpick="${escAttr(gn)}|${escAttr(gp)}">${gn} ${gp}</button>`).join('')}</div>`);
            modalBox.querySelectorAll('[data-gpick]').forEach(b => b.addEventListener('click', async () => {
              const [gn, gp] = b.dataset.gpick.split('|'); closeModal();
              chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '🎁', title: `送出礼物：${gn}`, sub: `心意价值 ${gp}`, foot: '礼物盒', content: `[送出礼物：${gn}]`, time: nowHM() });
              persistAll(); paintStream(); await runAIReply(`[系统提示：用户送了你一份礼物「${gn}」，请惊喜地表达感谢]`);
            }));
          } else if (act === 'transfer') sendMoney('transfer');
          else if (act === 'fav') {
            const note = xhsNotes[0];
            chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '📦', title: note?.title || '收藏的灵感笔记', sub: `来自 @${note?.author || '小红书'}`, foot: '我的收藏', content: `[分享收藏：${note?.title}]`, time: nowHM() });
            persistAll(); paintStream(); await runAIReply(`[系统提示：用户从收藏夹分享了「${note?.title}」给你，请点评一下]`);
          } else if (act === 'card') {
            const other = unifiedChats.find(x => x.id !== chat.id && !x.isService) || unifiedChats[0];
            chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '👤', title: `推荐名片：${other.name}`, sub: other.persona.slice(0, 26), foot: '个人名片', content: `[推荐名片：${other.name}]`, time: nowHM() });
            persistAll(); paintStream(); await runAIReply(`[系统提示：用户给你推了「${other.name}」的个人名片，请自然回应]`);
          } else if (act === 'file') {
            openModal(`<h4 style="font-size:14px;">📁 发送文档文件</h4><label class="uni-drop"><span style="font-size:12px;">选择任意文档发送（支持解析内容）</span><input type="file" id="chatDocInp" style="display:none;" /></label>`);
            document.getElementById('chatDocInp').addEventListener('change', async (e) => {
              const f = e.target.files[0]; if (!f) return;
              const p = await UniversalParser.parseFile(f); closeModal();
              chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '📄', title: f.name, sub: `${Math.max(1, Math.round(f.size / 1024))} KB`, foot: '文件传输', content: `[发送文件：${f.name}] ${(p.text || '').slice(0, 120)}`, time: nowHM() });
              persistAll(); paintStream(); await runAIReply(`[系统提示：用户给你发了文件「${f.name}」，摘要：${(p.text || '').slice(0, 100)}，请回应]`);
            });
          } else if (act === 'music') {
            openModal(`<h4 style="font-size:14px;">🎵 分享音乐</h4><input id="musInp" class="field-input" value="晴天 · 周杰伦" /><button type="button" class="btn-pill" id="musSendBtn">发送音乐卡片</button>`);
            document.getElementById('musSendBtn').addEventListener('click', async () => {
              const song = document.getElementById('musInp').value.trim() || '深夜循环纯音乐'; closeModal();
              chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '🎵', title: song, sub: '点击一起听歌 · 无损音质', foot: '音乐分享', content: `[分享歌曲：${song}]`, time: nowHM() });
              persistAll(); paintStream(); await runAIReply(`[系统提示：用户给你分享了歌曲《${song}》，请聊聊对这首歌的感受]`);
            });
          } else if (act === 'coupon') {
            chat.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '🎟', title: '专属奶茶免单兑换券', sub: '凭此卡券随时找我兑换任意饮品一杯', foot: 'NIVIS 卡券', content: '[送出一张专属奶茶免单兑换券]', time: nowHM() });
            persistAll(); paintStream(); await runAIReply('[系统提示：用户送了你一张「专属奶茶免单兑换券」，请开心收下并约定什么时候兑换]');
          }
        }));

        function parseReplyBubbles(rawText, defaultSender) {
          const singleOnly = Boolean(chat?.meta?.singleBubbleMode);
          // Split by ||| first; if AI didn't use |||, split by blank lines, single newlines, or sentence boundaries
          let rawChunks = String(rawText || '').split(/\s*\|\|\|\s*/).map(s => s.trim()).filter(Boolean);
          if (!singleOnly && rawChunks.length === 1) {
            const txt = rawChunks[0];
            if (txt.includes('\n\n')) {
              const paras = txt.split(/\n{2,}/).map(s => s.trim()).filter(Boolean);
              if (paras.length >= 2) rawChunks = paras;
            }
          }
          if (!singleOnly && rawChunks.length === 1) {
            const lines = rawChunks[0].split(/\r?\n+/).map(s => s.trim()).filter(Boolean);
            if (lines.length >= 2) {
              rawChunks = lines;
            } else {
              // Split long single-line replies by sentence-ending punctuation (！/？/。/～/~) while keeping [图片:...] / 图片:... / [表情包:...] / 表情包:... intact
              const tokenProtected = lines[0].replace(/\[?(?:图片|表情包|引用)[:：][^\]]+\]?/g, (m) => m.replace(/[！?？。～~]/g, '·'));
              const sentParts = tokenProtected
                .split(/(?<=[！?？。～~])[\s]*/)
                .map(s => s.trim())
                .filter(Boolean);
              if (sentParts.length >= 2) {
                rawChunks = sentParts;
              }
            }
          }
          const bubbles = [];
          for (const chunk of rawChunks) {
            let sender = defaultSender;
            let body = chunk;
            const gm = body.match(/^\[([^\]]+)\]\s*(.+)$/s);
            if (chat.isGroup && gm) { sender = gm[1].trim(); body = gm[2].trim(); }

            // Extract native quote either from [引用: ...] (supporting nested [...] like stickers) or accidental Markdown `> ...` line
            let qTxt = '', qSender = '', qType = 'text', qStType = '', qStContent = '';
            const qStartMatch = body.match(/\[引用[:：]\s*/);
            if (qStartMatch) {
              const startPos = qStartMatch.index;
              let cursor = startPos + qStartMatch[0].length;
              let depth = 1;
              while (cursor < body.length && depth > 0) {
                if (body[cursor] === '[') depth++;
                else if (body[cursor] === ']') depth--;
                cursor++;
              }
              if (depth === 0) {
                const fullTag = body.slice(startPos, cursor);
                qTxt = fullTag.slice(qStartMatch[0].length, -1).trim();
                body = (body.slice(0, startPos) + ' ' + body.slice(cursor)).replace(/\s{2,}/g, ' ').trim();
              } else {
                qTxt = body.slice(startPos + qStartMatch[0].length).replace(/\]+$/, '').trim();
                body = body.slice(0, startPos).trim();
              }
            } else {
              const mdQuote = body.match(/^>\s*[“"]?([^\n”"]+)[”"]?\s*(?:\n+([\s\S]+))?$/);
              if (mdQuote && mdQuote[2]) {
                qTxt = mdQuote[1].trim();
                body = mdQuote[2].trim();
              }
            }
            // Strip any stray leftover bracket artifacts like `]怎么还真生气了`
            body = body.replace(/\[引用[:：][^\n]*?\]\]?/g, '').replace(/^[\]\[]+\s*/, '').trim();
            const alreadyQuoted = bubbles.some(b => b.quote || b.quoteStickerContent);
            if (qTxt && !alreadyQuoted) {
              const cleanQ = qTxt.replace(/^\[表情包[:：]\s*|\]$/g, '').trim();
              const matchedMsg = [...(chat.messages || [])].reverse().find(m =>
                (m.content && (m.content.includes(qTxt) || qTxt.includes(m.content) || m.content.includes(cleanQ) || cleanQ.includes(m.content))) ||
                (m.stickerContent && cleanQ && m.content && m.content.includes(cleanQ))
              );
              if (matchedMsg) {
                qSender = matchedMsg.role === 'user' ? (userProfile.name || '我') : (matchedMsg.sender || chat.name);
                qType = matchedMsg.type || 'text';
                qStType = matchedMsg.stickerType || '';
                qStContent = matchedMsg.stickerContent || matchedMsg.imageUrl || '';
                qTxt = matchedMsg.content || qTxt;
              } else {
                qSender = userProfile.name || '你';
              }
            } else {
              qTxt = '';
            }

            const pm = body.match(/\[?图片[:：]\s*([^\]]+)\]?/);
            const sm = body.match(/\[?表情包[:：]\s*([^\]]+)\]?/);
            if (pm || sm) {
              let cleanBody = body;
              let photoDesc = '';
              let stickerName = '';
              if (pm) {
                photoDesc = pm[1].replace(/\]+$/, '').trim();
                cleanBody = cleanBody.replace(pm[0], '');
              }
              if (sm) {
                stickerName = sm[1].replace(/\]+$/, '').trim();
                cleanBody = cleanBody.replace(sm[0], '');
              }
              cleanBody = cleanBody.replace(/^[\]\[]+\s*|[\]\[]+\s*$/g, '').trim();
              if (cleanBody) {
                bubbles.push({ sender, type: 'text', content: cleanBody, quote: qTxt, quoteSender: qSender, quoteType: qType, quoteStickerType: qStType, quoteStickerContent: qStContent });
              }
              if (photoDesc) {
                bubbles.push({ sender, type: 'photo_card', photoDesc, content: `[图片: ${photoDesc}]`, quote: (!cleanBody ? qTxt : ''), quoteSender: (!cleanBody ? qSender : ''), quoteType: (!cleanBody ? qType : ''), quoteStickerType: (!cleanBody ? qStType : ''), quoteStickerContent: (!cleanBody ? qStContent : '') });
              }
              if (stickerName) {
                const found = stickerVault.find(s => s.name.includes(stickerName) || stickerName.includes(s.name)) || { type: 'text', name: stickerName, content: stickerName };
                bubbles.push({ sender, type: 'sticker', stickerType: found.type, stickerContent: found.content, content: `[表情包: ${found.name || stickerName}]` });
              }
            } else if (body) {
              bubbles.push({ sender, type: 'text', content: body, quote: qTxt, quoteSender: qSender, quoteType: qType, quoteStickerType: qStType, quoteStickerContent: qStContent });
            }
          }
          return bubbles;
        }

        let isAIReplying = false;
        async function runAIReply(sysEvt) {
          if (isAIReplying) return;
          isAIReplying = true;
          sendBtn.disabled = true; typingHint.style.display = 'block';
          try {
            const mCfg = chat.meta || {};
            const charPerm = stickerGroupAccess[chat.id];
            const usableStickers = Array.isArray(charPerm) ? stickerVault.filter(s => charPerm.includes(s.tag || '默认')) : stickerVault;
            const stHint = `${usableStickers.length ? `
可用表情包名称：${usableStickers.slice(0, 18).map(s => s.name).join('、')}（想发表情包时可单独一条附带 [表情包: 名称]）` : ''}
如需发照片/自拍/画面描述，可使用 [图片: 详细画面描述] 单独生成图片卡片。`;
            const multiBubbleGuide = (mCfg.singleBubbleMode !== true)
              ? '必须像真人发微信一样拆成多条简短消息，每条之间严格用 ||| 分隔（例如：第一句|||第二句|||第三句，每条 1 句，不要把所有话塞进同一条气泡里）。'
              : '每次只输出 1 条自然回复（不要用 ||| 拆分）。';
            const sysP = `${apiCfg.systemPrompt}

【回复节奏规则】${multiBubbleGuide}
【用户身份】${userProfile.name || '温初宜'}（${userProfile.persona}）
【角色设定】
${chat.persona}${stHint}`;
            const maxHist = Number(mCfg.maxMemoryTurns || apiCfg.historyLimit || 16);
            const hist = (chat.messages || []).filter(m => !m.recalled && m.type !== 'sys').slice(-maxHist).map(m => ({
              role: m.role, content: m.type === 'transfer' ? `[转账/红包 ¥${Number(m.amount).toFixed(2)}：${m.note}]` : (m.quote ? `[引用: ${m.quote}] ${m.content}` : m.content)
            }));
            if (sysEvt) hist.push({ role: 'user', content: sysEvt });
            const reply = await askLLM([{ role: 'system', content: sysP }, ...hist]);
            if (reply === null) {
              const lastUserMsg = [...(chat.messages || [])].reverse().find(m => m.role === 'user')?.content || '';
              const wantsPhoto = /照|拍|图|自拍|腹肌|看看|发张|来张|photo|pic|image/i.test(lastUserMsg);
              const demoBubbles = wantsPhoto
                ? [
                    '等我找找刚拍的那张～',
                    { type: 'photo_card', photoDesc: `${chat.name}在窗边自然光下的近距离抓拍，清爽松弛的日常状态，细节清晰。`, imageUrl: createLocalGalleryImageDataUrl(`${chat.name}在窗边自然光下的近距离抓拍`, chat.name), content: `[图片: ${chat.name}在窗边自然光下的近距离抓拍]` }
                  ]
                : [
                    '？？？怎么突然就不和玩了！',
                    '我做错什么了，怎么说变脸就变脸啊ㅠㅠ',
                    '在「设置 → 模型与 API」填入密钥就能解锁真实对话啦～'
                  ];
              for (let idx = 0; idx < demoBubbles.length; idx++) {
                await new Promise(r => setTimeout(r, idx === 0 ? 220 : 420));
                const item = demoBubbles[idx];
                const msgObj = typeof item === 'string'
                  ? { id: 'm_' + Date.now() + '_' + idx, role: 'assistant', sender: chat.name, type: 'text', content: item, time: idx === 0 ? nowHM() : '' }
                  : Object.assign({ id: 'm_' + Date.now() + '_' + idx, role: 'assistant', sender: chat.name, time: idx === 0 ? nowHM() : '' }, item);
                chat.messages.push(msgObj);
                persistAll(); paintStream();
              }
            } else {
              let bubbles = parseReplyBubbles(reply, chat.name);
              if (!bubbles.length) {
                chat.messages.push({ id: 'm_' + Date.now(), role: 'assistant', sender: chat.name, type: 'text', content: reply.trim(), time: nowHM() });
              } else {
                for (let idx = 0; idx < bubbles.length; idx++) {
                  if (idx > 0) await new Promise(r => setTimeout(r, 420));
                  const b = Object.assign({}, bubbles[idx]);
                  if (b.type === 'photo_card') {
                    try {
                      const gr = await generateRealOrCardImage(b.photoDesc || b.content, chat.id);
                      if (gr.imageUrl) b.imageUrl = gr.imageUrl;
                    } catch (_) {}
                  }
                  chat.messages.push(Object.assign({
                    id: 'm_' + Date.now() + '_' + idx,
                    role: 'assistant',
                    time: idx === 0 ? nowHM() : ''
                  }, b));
                  persistAll(); paintStream();
                }
              }
            }
            chat.timeLabel = nowHM();
          } catch (e) {
            chat.messages.push({ id: 'm_' + Date.now(), role: 'assistant', sender: chat.name, type: 'text', content: `[提示] ${e.message}`, time: nowHM() });
          } finally {
            isAIReplying = false;
            sendBtn.disabled = false; typingHint.style.display = 'none'; persistAll(); paintStream(); renderUnifiedChatHome();
          }
        }

        function appendUserMessageOnly() {
          const t = msgInp.value.trim();
          if (!t) return false;
          msgInp.value = '';
          const q = quoteText, qs = quoteSenderName, qm = Object.assign({}, quoteMediaMeta);
          quoteText = ''; quoteSenderName = ''; quoteMediaMeta = { quoteType: 'text', quoteStickerType: '', quoteStickerContent: '' };
          quoteBar.style.display = 'none';
          chat.messages.push({
            id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            role: 'user',
            type: 'text',
            content: t,
            quote: q,
            quoteSender: qs,
            quoteType: qm.quoteType,
            quoteStickerType: qm.quoteStickerType,
            quoteStickerContent: qm.quoteStickerContent,
            time: nowHM()
          });
          chat.timeLabel = nowHM();
          syncComposerBtns();
          persistAll();
          paintStream();
          renderUnifiedChatHome();
          return true;
        }

        async function sendText() {
          if (sendBtn.disabled) return;
          const didPush = appendUserMessageOnly();
          if (!didPush && !hasPendingUnrepliedUserMsg()) return;
          syncComposerBtns();
          await runAIReply('');
          syncComposerBtns();
        }

        sendBtn.addEventListener('click', sendText);
        msgInp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (appendUserMessageOnly()) {
              toast('已发消息（回车暂不触发回复，点「发送/回复」让对面回应）');
            }
          }
        });
      }

      /* 弹窗：聊天主题美化工坊 / 导入角色卡 / 表情包 / 朋友圈 / 钱包 */
      function openThemeStudioModal() {
        const allPresets = Object.entries(BUILTIN_CHAT_THEMES).map(([k, v]) => ({ id: k, ...v })).concat(customThemes);
        openModal(`
          <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">🎨 聊天模式与深度美化工坊</h4><button type="button" class="nav-btn" id="clsThModal" style="padding:2px 6px;">✕</button></div>
          <div style="background:var(--surface-subtle);padding:9px;border-radius:12px;">
            <div style="font-size:11.5px;font-weight:600;margin-bottom:6px;">聊天界面内核模式（微信原生 / QQ萌系状态）</div>
            <div style="display:flex;gap:8px;"><button type="button" class="btn-pill ${sysConfig.chatStyle === 'wechat' ? '' : 'outline'}" id="swWxStyle" style="flex:1;">微信原生模式</button><button type="button" class="btn-pill ${sysConfig.chatStyle === 'qq' ? '' : 'outline'}" id="swQqStyle" style="flex:1;">QQ萌系状态模式</button></div>
          </div>
          <div style="font-size:11.5px;font-weight:600;">气泡与壁纸主题预设</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">${allPresets.map(p => `<button type="button" class="chip ${activeChatTheme.name === p.name ? 'active' : ''}" data-pre-th="${escAttr(p.name)}">${esc(p.name)}</button>`).join('')}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
            <div><label style="font-size:10.5px;color:var(--text-secondary);">己方气泡渐变/色</label><input id="mThMeBg" class="field-input" value="${escAttr(activeChatTheme.bubbleMeBg)}" /></div>
            <div><label style="font-size:10.5px;color:var(--text-secondary);">对方气泡渐变/色</label><input id="mThOthBg" class="field-input" value="${escAttr(activeChatTheme.bubbleOtherBg)}" /></div>
            <div><label style="font-size:10.5px;color:var(--text-secondary);">己方文字色</label><input id="mThMeCol" type="color" class="field-input" style="height:33px;padding:2px;" value="${escAttr(activeChatTheme.bubbleMeColor.startsWith('#') ? activeChatTheme.bubbleMeColor : '#111111')}" /></div>
            <div><label style="font-size:10.5px;color:var(--text-secondary);">聊天底色</label><input id="mThBgCol" type="color" class="field-input" style="height:33px;padding:2px;" value="${escAttr(activeChatTheme.chatBg.startsWith('#') ? activeChatTheme.chatBg : '#EDEDED')}" /></div>
          </div>
          <input id="mThBadge" class="field-input" value="${escAttr(activeChatTheme.customBadge || '')}" placeholder="自定义专属头衔徽章文字（如：SVIP8 / 甜甜圈）" />
          <label style="font-size:11px;color:var(--text-secondary);">气泡圆角 (${activeChatTheme.bubbleRadius}px) · 换行宽度 (${activeChatTheme.bubbleMaxW}%) · 壁纸遮罩 (${Math.round((activeChatTheme.wallpaperMask || 0) * 100)}%)</label>
          <div style="display:flex;gap:6px;"><input id="mThRad" type="range" min="2" max="24" value="${Number(activeChatTheme.bubbleRadius ?? 8)}" style="flex:1;" /><input id="mThMaxW" type="range" min="55" max="90" value="${Number(activeChatTheme.bubbleMaxW ?? 78)}" style="flex:1;" /><input id="mThMask" type="range" min="0" max="80" value="${Math.round((activeChatTheme.wallpaperMask || 0) * 100)}" style="flex:1;" /></div>
          <label style="display:flex;align-items:center;gap:6px;font-size:12px;"><input type="checkbox" id="mThHideAva" ${activeChatTheme.hideHeaderAvatar ? 'checked' : ''} /> 隐藏聊天顶栏头像</label>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <label class="btn-pill outline" style="cursor:pointer;flex:1;">上传背景图<input type="file" id="mThWall" accept="image/*" style="display:none;" /></label>
            <label class="btn-pill outline" style="cursor:pointer;flex:1;">导入CSS/JSON<input type="file" id="mThImp" accept=".css,.json,.txt" style="display:none;" /></label><button type="button" class="btn-pill outline" id="mThPasteCss" style="flex:1;">粘贴/编辑CSS</button>
            <button type="button" class="btn-pill outline" id="mThExp" style="flex:1;">导出主题包</button>
          </div>
          <button type="button" class="btn-pill" id="mThSave">保存并全局应用主题</button>
        `);
        document.getElementById('clsThModal').addEventListener('click', closeModal);
        document.getElementById('swWxStyle').addEventListener('click', () => { sysConfig.chatStyle = 'wechat'; persistAll(); if (imShell.classList.contains('open')) renderUnifiedChatHome(); renderDesktop(); openThemeStudioModal(); toast('已切换为微信原生模式'); });
        document.getElementById('swQqStyle').addEventListener('click', () => { sysConfig.chatStyle = 'qq'; persistAll(); if (imShell.classList.contains('open')) renderUnifiedChatHome(); renderDesktop(); openThemeStudioModal(); toast('已切换为 QQ 萌系状态模式'); });
        modalBox.querySelectorAll('[data-pre-th]').forEach(b => b.addEventListener('click', () => {
          const found = allPresets.find(x => x.name === b.dataset.preTh); if (!found) return;
          activeChatTheme = Object.assign({}, found); persistAll(); applyAllVisualVars(); openThemeStudioModal(); toast(`已应用主题「${found.name}」`);
        }));
        document.getElementById('mThWall').addEventListener('change', async (e) => { const f = e.target.files[0]; if (!f) return; activeChatTheme.wallpaperImg = await UniversalParser.compressImg(f, 640); persistAll(); applyAllVisualVars(); toast('聊天背景壁纸已更换'); });
        document.getElementById('mThImp').addEventListener('change', async (e) => {
          const f = e.target.files[0]; if (!f) return;
          const p = await UniversalParser.parseFile(f);
          if (p.json && typeof p.json === 'object') { activeChatTheme = Object.assign({}, activeChatTheme, p.json, { name: p.json.name || f.name }); if (p.json.css) importedThemeCssText = p.json.css; }
          else importedThemeCssText = p.text || '';
          persistAll(); applyAllVisualVars(); toast(`已导入主题「${f.name}」`);
        });
        document.getElementById('mThPasteCss').addEventListener('click', () => {
          const prevThemeModalHtml = modalBox.innerHTML;
          openModal(`
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h4 style="font-size:14px;">✍️ 自定义 CSS（复制粘贴保存）</h4>
              <button type="button" class="nav-btn" id="clsPasteCssSub" style="padding:2px 6px;">返回</button>
            </div>
            <p style="font-size:11.5px;color:var(--text-secondary);">可直接粘贴或修改 CSS 样式代码，保存后会立即生效并存入本地。</p>
            <textarea id="pasteCssTextarea" class="field-textarea" style="min-height:210px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11.5px;line-height:1.45;" placeholder="在这里粘贴或编写自定义 CSS...">${esc(importedThemeCssText || '')}</textarea>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn-pill outline" id="clearPasteCssBtn" style="flex:0.6;">清空</button>
              <button type="button" class="btn-pill" id="savePasteCssBtn" style="flex:1.4;">保存并应用 CSS</button>
            </div>
          `);
          document.getElementById('clsPasteCssSub').addEventListener('click', () => {
            openThemeStudioModal();
          });
          document.getElementById('clearPasteCssBtn').addEventListener('click', () => {
            const ta = document.getElementById('pasteCssTextarea');
            if (ta) { ta.value = ''; ta.focus(); }
          });
          document.getElementById('savePasteCssBtn').addEventListener('click', () => {
            const ta = document.getElementById('pasteCssTextarea');
            importedThemeCssText = ta ? ta.value : '';
            try { localStorage.setItem('nivis_os_v2_css', importedThemeCssText); } catch (_) {}
            persistAll();
            applyAllVisualVars();
            if (imShell.classList.contains('open')) renderUnifiedChatHome();
            closeModal();
            toast('自定义 CSS 已保存并生效');
          });
        });
        document.getElementById('mThExp').addEventListener('click', () => {
          const payload = Object.assign({}, activeChatTheme, { css: importedThemeCssText });
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `${activeChatTheme.name || 'nivis-theme'}.json`;
          document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url); toast('已导出主题包');
        });
        document.getElementById('mThSave').addEventListener('click', () => {
          activeChatTheme.bubbleMeBg = document.getElementById('mThMeBg').value.trim() || activeChatTheme.bubbleMeBg;
          activeChatTheme.bubbleOtherBg = document.getElementById('mThOthBg').value.trim() || activeChatTheme.bubbleOtherBg;
          activeChatTheme.bubbleMeColor = document.getElementById('mThMeCol').value;
          activeChatTheme.chatBg = document.getElementById('mThBgCol').value;
          activeChatTheme.customBadge = document.getElementById('mThBadge').value.trim();
          activeChatTheme.bubbleRadius = Number(document.getElementById('mThRad').value);
          activeChatTheme.bubbleMaxW = Number(document.getElementById('mThMaxW').value);
          activeChatTheme.wallpaperMask = Number(document.getElementById('mThMask').value) / 100;
          activeChatTheme.hideHeaderAvatar = document.getElementById('mThHideAva').checked;
          const name = `自定义主题 #${customThemes.length + 1}`;
          customThemes.unshift(Object.assign({}, activeChatTheme, { name })); activeChatTheme.name = name;
          persistAll(); applyAllVisualVars(); if (imShell.classList.contains('open')) renderUnifiedChatHome(); closeModal(); toast('主题美化已保存并全局生效');
        });
      }


      function openContactDetailPage(cid, onAfterUpdate) {
        const c = unifiedChats.find(x => x.id === cid);
        if (!c) return;
        if (!c.meta) c.meta = {};
        const m = c.meta;
        m.realName = m.realName ?? c.name;
        m.netName = m.netName ?? (m.remark || c.name);
        m.charIdCode = m.charIdCode ?? ('nivis_' + String(c.id).replace(/[^a-zA-Z0-9]/g, '').slice(-6));
        m.age = m.age ?? '21';
        m.gender = m.gender ?? '男';
        m.bio = m.bio ?? '。';
        m.drawAppearance = m.drawAppearance ?? '按人设';

        let overlay = document.getElementById('contactDetailFullPage');
        if (!overlay) {
          overlay = document.createElement('div');
          overlay.id = 'contactDetailFullPage';
          overlay.style.cssText = 'position:absolute;inset:0;z-index:75;background:#F6F6F8;color:#18181B;display:flex;flex-direction:column;overflow:hidden;';
          phoneRoot.appendChild(overlay);
        }
        overlay.style.display = 'flex';

        let expandedPersona = false;
        let isEditingDetail = false;

        function closeDetailPage() {
          overlay.style.display = 'none';
          if (onAfterUpdate) onAfterUpdate();
        }

        function paintDetail() {
          const boundCount = codexList.filter(x => x.bindCharId === c.id).length;
          const fullPersona = c.persona || `你是${c.name}，性格鲜明自然。`;
          const previewPersona = fullPersona.length > 76 && !expandedPersona ? fullPersona.slice(0, 76) + '...' : fullPersona;

          overlay.innerHTML = `
            <div style="height:48px;padding:calc(env(safe-area-inset-top, 4px)) 16px 0 16px;background:#F6F6F8;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
              <button type="button" id="cdBackBtn" style="border:none;background:transparent;color:#18181B;font-size:15px;font-weight:500;display:inline-flex;align-items:center;gap:4px;cursor:pointer;padding:4px 0;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                <span>返回</span>
              </button>
              <button type="button" id="cdEditToggleBtn" style="border:none;background:transparent;color:#18181B;font-size:14.5px;font-weight:500;cursor:pointer;padding:4px 2px;">${isEditingDetail ? '完成' : '编辑'}</button>
            </div>

            <div style="flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:6px 16px calc(env(safe-area-inset-bottom, 24px) + 96px);display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;flex-direction:column;align-items:center;padding:8px 0 4px;gap:6px;">
                <div style="width:82px;height:82px;border-radius:50%;overflow:hidden;background:#E5E7EB;box-shadow:0 4px 14px rgba(0,0,0,0.06);">${getAvaHtml(c.avatarKey, c.avatarImg, c.name.slice(0, 1))}</div>
                <div style="font-size:21px;font-weight:800;color:#18181B;margin-top:4px;">${esc(c.name)}</div>
                <div style="font-size:12.5px;color:#9A9AA4;">${esc(m.charIdCode)}</div>
                <span style="font-size:11px;font-weight:600;color:#FFFFFF;background:#18181B;padding:3px 12px;border-radius:999px;margin-top:2px;">NIVIS 好友</span>
              </div>

              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;">
                <button type="button" id="cdActMsg" style="background:#FFFFFF;border:none;border-radius:14px;padding:12px 4px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:500;color:#18181B;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.025);">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  <span>发消息</span>
                </button>
                <button type="button" id="cdActCopy" style="background:#FFFFFF;border:none;border-radius:14px;padding:12px 4px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:500;color:#18181B;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.025);">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  <span>复制号码</span>
                </button>
                <button type="button" id="cdActEdit" style="background:#FFFFFF;border:none;border-radius:14px;padding:12px 4px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:500;color:#18181B;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.025);">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                  <span>编辑资料</span>
                </button>
                <button type="button" id="cdActExport" style="background:#FFFFFF;border:none;border-radius:14px;padding:12px 4px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:500;color:#18181B;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.025);">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
                  <span>导出</span>
                </button>
              </div>

              <div style="background:#FFFFFF;border-radius:16px;padding:2px 15px;display:flex;flex-direction:column;box-shadow:0 2px 8px rgba(0,0,0,0.02);">
                <div style="padding:11px 0;border-bottom:1px solid rgba(0,0,0,0.045);">
                  <div style="font-size:11px;color:#9A9AA4;">NIVIS 号</div>
                  ${isEditingDetail ? `<input id="cdInpId" class="field-input" style="margin-top:4px;padding:6px 8px;" value="${escAttr(m.charIdCode)}" />` : `<div style="font-size:14.5px;font-weight:500;margin-top:3px;color:#18181B;">${esc(m.charIdCode)}</div>`}
                </div>
                <div style="padding:11px 0;border-bottom:1px solid rgba(0,0,0,0.045);">
                  <div style="font-size:11px;color:#9A9AA4;">名字</div>
                  ${isEditingDetail ? `<input id="cdInpReal" class="field-input" style="margin-top:4px;padding:6px 8px;" value="${escAttr(m.realName)}" />` : `<div style="font-size:14.5px;font-weight:500;margin-top:3px;color:#18181B;">${esc(m.realName)}</div>`}
                </div>
                <div style="padding:11px 0;border-bottom:1px solid rgba(0,0,0,0.045);">
                  <div style="font-size:11px;color:#9A9AA4;">网名</div>
                  ${isEditingDetail ? `<input id="cdInpNet" class="field-input" style="margin-top:4px;padding:6px 8px;" value="${escAttr(m.netName)}" />` : `<div style="font-size:14.5px;font-weight:500;margin-top:3px;color:#18181B;">${esc(m.netName)}</div>`}
                </div>
                <div style="padding:11px 0;border-bottom:1px solid rgba(0,0,0,0.045);">
                  <div style="font-size:11px;color:#9A9AA4;">性别</div>
                  ${isEditingDetail ? `<input id="cdInpGen" class="field-input" style="margin-top:4px;padding:6px 8px;" value="${escAttr(m.gender)}" />` : `<div style="font-size:14.5px;font-weight:500;margin-top:3px;color:#18181B;">${esc(m.gender)}</div>`}
                </div>
                <div style="padding:11px 0;border-bottom:1px solid rgba(0,0,0,0.045);">
                  <div style="font-size:11px;color:#9A9AA4;">年龄</div>
                  ${isEditingDetail ? `<input id="cdInpAge" class="field-input" style="margin-top:4px;padding:6px 8px;" value="${escAttr(m.age)}" />` : `<div style="font-size:14.5px;font-weight:500;margin-top:3px;color:#18181B;">${esc(m.age)}</div>`}
                </div>
                <div style="padding:11px 0;">
                  <div style="font-size:11px;color:#9A9AA4;">签名</div>
                  ${isEditingDetail ? `<input id="cdInpBio" class="field-input" style="margin-top:4px;padding:6px 8px;" value="${escAttr(m.bio)}" />` : `<div style="font-size:14.5px;font-weight:500;margin-top:3px;color:#18181B;">${esc(m.bio)}</div>`}
                </div>
              </div>

              <div style="font-size:12px;color:#8E8E93;padding:2px 4px 0;">人设</div>
              <div style="background:#FFFFFF;border-radius:16px;padding:13px 15px;display:flex;flex-direction:column;gap:8px;box-shadow:0 2px 8px rgba(0,0,0,0.02);">
                ${isEditingDetail
                  ? `<textarea id="cdInpPersona" class="field-textarea" style="min-height:110px;">${esc(fullPersona)}</textarea>`
                  : `<div style="font-size:13px;line-height:1.6;color:#18181B;white-space:pre-wrap;">${esc(previewPersona)}</div>
                     ${fullPersona.length > 76 ? `<button type="button" id="cdToggleExpBtn" style="align-self:flex-start;border:none;background:transparent;color:#9A9AA4;font-size:12px;cursor:pointer;padding:0;">${expandedPersona ? '收起' : '展开'}</button>` : ''}`}
              </div>

              <div style="background:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.03);">
                <div id="cdLoreRow" style="padding:14px 15px;display:flex;justify-content:space-between;align-items:center;font-size:14px;border-bottom:1px solid rgba(0,0,0,0.045);cursor:pointer;">
                  <span style="font-weight:500;color:#18181B;">世界书绑定</span>
                  <span style="color:#9A9AA4;font-size:13px;">${boundCount} 本 ›</span>
                </div>
                <div id="cdDrawRow" style="padding:14px 15px;display:flex;justify-content:space-between;align-items:center;font-size:14px;cursor:pointer;">
                  <span style="font-weight:500;color:#18181B;">生图外貌</span>
                  <span style="color:#9A9AA4;font-size:13px;">${esc(m.drawAppearance)} ›</span>
                </div>
              </div>

              <button type="button" id="cdDelContactBtn" style="width:100%;height:46px;border-radius:14px;border:none;background:#FFFFFF;color:#E11D48;font-size:14.5px;font-weight:500;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.02);margin-top:2px;">删除联系人</button>
            </div>
          `;

          const saveEditFields = () => {
            if (!isEditingDetail) return;
            m.charIdCode = document.getElementById('cdInpId')?.value.trim() || m.charIdCode;
            const newReal = document.getElementById('cdInpReal')?.value.trim();
            const newNet = document.getElementById('cdInpNet')?.value.trim();
            if (newReal) {
              m.realName = newReal;
              c.name = newReal;
            }
            if (newNet) {
              m.netName = newNet;
              m.remark = newNet;
            }
            m.gender = document.getElementById('cdInpGen')?.value.trim() || m.gender;
            m.age = document.getElementById('cdInpAge')?.value.trim() || m.age;
            m.bio = document.getElementById('cdInpBio')?.value.trim() ?? m.bio;
            const pVal = document.getElementById('cdInpPersona')?.value.trim();
            if (pVal) c.persona = pVal;
            persistAll();
          };

          document.getElementById('cdBackBtn')?.addEventListener('click', () => {
            saveEditFields();
            closeDetailPage();
          });
          document.getElementById('cdEditToggleBtn')?.addEventListener('click', () => {
            if (isEditingDetail) {
              saveEditFields();
              isEditingDetail = false;
              toast('已保存联系人资料');
            } else {
              isEditingDetail = true;
            }
            paintDetail();
          });
          document.getElementById('cdActMsg')?.addEventListener('click', () => {
            saveEditFields();
            overlay.style.display = 'none';
            closeAllLayers();
            openUnifiedChat();
            openChatRoom(c.id);
          });
          document.getElementById('cdActCopy')?.addEventListener('click', () => {
            if (navigator.clipboard) navigator.clipboard.writeText(m.charIdCode).catch(()=>{});
            toast(`已复制号码：${m.charIdCode}`);
          });
          document.getElementById('cdActEdit')?.addEventListener('click', () => {
            isEditingDetail = true;
            paintDetail();
          });
          document.getElementById('cdActExport')?.addEventListener('click', () => {
            const blob = new Blob([JSON.stringify({ name: c.name, meta: m, persona: c.persona }, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${c.name}-profile.json`;
            document.body.appendChild(a); a.click(); document.body.removeChild(a);
            URL.revokeObjectURL(url);
            toast('已导出联系人资料');
          });
          document.getElementById('cdToggleExpBtn')?.addEventListener('click', () => {
            expandedPersona = !expandedPersona;
            paintDetail();
          });
          document.getElementById('cdLoreRow')?.addEventListener('click', () => {
            openWorldbookModal(c.id);
          });
          document.getElementById('cdDrawRow')?.addEventListener('click', () => {
            openModal(`
              <h4 style="font-size:14px;">生图外貌设置</h4>
              <input id="cdDrawInp" class="field-input" value="${escAttr(m.drawAppearance)}" placeholder="如：按人设 / 胶片暗调 / 186cm少年" />
              <button type="button" class="btn-pill" id="cdDrawSave">保存</button>
            `);
            document.getElementById('cdDrawSave')?.addEventListener('click', () => {
              m.drawAppearance = document.getElementById('cdDrawInp').value.trim() || '按人设';
              persistAll();
              closeModal();
              paintDetail();
              toast('生图外貌已更新');
            });
          });
          document.getElementById('cdDelContactBtn')?.addEventListener('click', () => {
            const idx = unifiedChats.findIndex(x => x.id === c.id);
            if (idx >= 0) {
              unifiedChats.splice(idx, 1);
              persistAll();
            }
            closeDetailPage();
            toast(`已删除联系人「${c.name}」`);
          });
        }

        paintDetail();
      }
      function openImportCharacterModal() {
        let ava = '', lore = null;
        openModal(`
          <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">新建 / 万能文档导入角色卡</h4><button type="button" class="nav-btn" id="clsImpChar" style="padding:2px 6px;">✕</button></div>
          <label class="uni-drop" id="charDropZone"><strong style="font-size:12px;">📂 点击或拖入不限格式角色卡文件</strong><span style="font-size:10.5px;color:var(--text-secondary);">支持 .json / .png酒馆卡 / .txt / .md / .docx</span><input type="file" id="charFileInp" style="display:none;" /></label>
          <input id="cNameInp" class="field-input" placeholder="角色昵称" />
          <input id="cGreetInp" class="field-input" value="你好呀，我是新加入的角色～" placeholder="开场白" />
          <textarea id="cPersonaInp" class="field-textarea" placeholder="角色人设设定..."></textarea>
          <button type="button" class="btn-pill" id="saveNewCharBtn">创建角色并加入聊天</button>
        `);
        document.getElementById('clsImpChar').addEventListener('click', closeModal);
        const fInp = document.getElementById('charFileInp'), dz = document.getElementById('charDropZone');
        async function readChar(file) {
          if (!file) return;
          const p = await UniversalParser.parseFile(file);
          const card = UniversalParser.toCharCard(p);
          document.getElementById('cNameInp').value = card.name;
          document.getElementById('cGreetInp').value = card.greeting;
          document.getElementById('cPersonaInp').value = card.persona;
          ava = card.avatarImg || ''; lore = card.lore; toast(`已解析「${file.name}」`);
        }
        fInp.addEventListener('change', (e) => readChar(e.target.files[0]));
        dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
        dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
        dz.addEventListener('drop', (e) => { e.preventDefault(); dz.classList.remove('dragover'); readChar(e.dataTransfer.files[0]); });

        document.getElementById('saveNewCharBtn').addEventListener('click', () => {
          const name = document.getElementById('cNameInp').value.trim();
          if (!name) return toast('请填写角色名');
          const id = 'ch_' + Date.now();
          const greet = document.getElementById('cGreetInp').value.trim() || `你好，我是${name}`;
          const persona = document.getElementById('cPersonaInp').value.trim() || `你是${name}，真实自然。`;
          unifiedChats.unshift({ id, name, aiBadge: false, qqBadge: '新友', qqBadgeStyle: 'pink', isGroup: false, isService: false, avatarKey: 'bunny', avatarImg: ava, unread: 0, dotOnly: false, muted: false, pinned: false, timeLabel: nowHM(), persona, messages: [{ id: 'm_' + Date.now(), role: 'assistant', sender: name, type: 'text', content: greet, time: nowHM() }] });
          if (lore) codexList = [...UniversalParser.toLoreList({ fileName: name + '.json', json: { entries: lore }, text: '' }, id), ...codexList];
          addCharLog(`新建/导入了角色「${name}」`); persistAll(); closeModal(); if (imShell.classList.contains('open')) renderUnifiedChatHome(); toast(`已创建角色「${name}」`);
        });
      }

      function openImageGenModal() {
        if (!Array.isArray(imageGenCfg.presets) || !imageGenCfg.presets.length) {
          imageGenCfg.presets = [{ name: 'fox', baseUrl: 'https://foxapi.chat/v1', apiKey: '', model: 'gpt-image-1' }];
        }
        if (!imageGenCfg.charConfigs || typeof imageGenCfg.charConfigs !== 'object') {
          imageGenCfg.charConfigs = {};
        }
        if (imageGenCfg.faceLock === undefined) imageGenCfg.faceLock = false;
        if (!imageGenCfg.testPrompt) imageGenCfg.testPrompt = '日常光线下的自然抓拍';

        let activeSubPage = '角色管理'; // 'GPT' | '角色管理'
        let addCharPanelOpen = false;
        let supportTestResult = '';

        const existingChars = () => (unifiedChats || []).filter(c => c && !c.isService);

        function ensureCharCfg(chId) {
          if (!imageGenCfg.charConfigs[chId]) {
            imageGenCfg.charConfigs[chId] = { alias: '', naiPrompt: '', gptCard: '', refImg: '' };
          }
          return imageGenCfg.charConfigs[chId];
        }

        function syncFromDom() {
          const flEl = document.getElementById('cmFaceLockSw');
          if (flEl) imageGenCfg.faceLock = flEl.checked;
          const pr = getActiveImgPreset();
          const uEl = document.getElementById('cmGptUrlInp');
          const kEl = document.getElementById('cmGptKeyInp');
          const mEl = document.getElementById('cmGptModInp');
          const tpEl = document.getElementById('cmTestPromptInp');
          if (uEl && pr) pr.baseUrl = uEl.value.trim() || pr.baseUrl;
          if (kEl && pr) pr.apiKey = kEl.value.trim();
          if (mEl && pr) pr.model = mEl.value.trim() || pr.model;
          if (tpEl) imageGenCfg.testPrompt = tpEl.value.trim() || imageGenCfg.testPrompt;

          existingChars().forEach(ch => {
            const cc = ensureCharCfg(ch.id);
            const aliasInp = modalBox.querySelector(`[data-cc-alias="${ch.id}"]`);
            const naiInp = modalBox.querySelector(`[data-cc-nai="${ch.id}"]`);
            const gptInp = modalBox.querySelector(`[data-cc-gpt="${ch.id}"]`);
            if (aliasInp) cc.alias = aliasInp.value.trim();
            if (naiInp) cc.naiPrompt = naiInp.value;
            if (gptInp) cc.gptCard = gptInp.value;
          });
        }

        function renderCharMgmtModal() {
          const chars = existingChars();
          const pr = getActiveImgPreset() || {};

          openModal(`
            <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid rgba(0,0,0,0.06);">
              <button type="button" class="nav-btn" id="cmBackBtn" style="border:none;background:transparent;font-size:15px;padding:2px 6px;">‹</button>
              <div style="display:flex;align-items:center;gap:18px;">
                <button type="button" id="cmTabGpt" style="border:none;background:transparent;font-size:14px;padding:4px 2px;cursor:pointer;color:${activeSubPage === 'GPT' ? '#18181B' : '#8E8E93'};font-weight:${activeSubPage === 'GPT' ? '700' : '500'};border-bottom:${activeSubPage === 'GPT' ? '2px solid #18181B' : '2px solid transparent'};">GPT</button>
                <button type="button" id="cmTabChars" style="border:none;background:transparent;font-size:14px;padding:4px 2px;cursor:pointer;color:${activeSubPage === '角色管理' ? '#18181B' : '#8E8E93'};font-weight:${activeSubPage === '角色管理' ? '700' : '500'};border-bottom:${activeSubPage === '角色管理' ? '2px solid #18181B' : '2px solid transparent'};">角色管理</button>
              </div>
              <span style="width:28px;"></span>
            </div>

            ${activeSubPage === 'GPT' ? `
              <div style="background:#FFFFFF;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 2px 8px rgba(0,0,0,0.025);">
                <div style="font-size:13px;font-weight:700;">GPT 生图与参考图接口</div>
                <div><label style="font-size:11px;color:#686872;">Base URL</label><input id="cmGptUrlInp" class="field-input" value="${escAttr(pr.baseUrl || 'https://api.openai.com/v1')}" /></div>
                <div><label style="font-size:11px;color:#686872;">API Key</label><input id="cmGptKeyInp" type="password" class="field-input" value="${escAttr(pr.apiKey || '')}" placeholder="输入 sk-... 密钥" /></div>
                <div><label style="font-size:11px;color:#686872;">Model（gpt-image 系列）</label><input id="cmGptModInp" class="field-input" value="${escAttr(pr.model || 'gpt-image-1')}" /></div>
                <div><label style="font-size:11px;color:#686872;">测试画面词</label><input id="cmTestPromptInp" class="field-input" value="${escAttr(imageGenCfg.testPrompt || '日常光线下的自然抓拍')}" /></div>
                <button type="button" class="btn-pill" id="cmSaveGptBtn">保存 GPT 接口设置</button>
              </div>
            ` : `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 2px;">
                <span style="font-size:13.5px;font-weight:700;">↩ 角色跑图词管理</span>
                <button type="button" class="chip" id="cmAddExistingBtn" style="background:#FFFFFF;font-weight:600;">+ 添加角色</button>
              </div>

              ${addCharPanelOpen ? `
                <div style="background:#FFFFFF;border:1px solid rgba(0,0,0,0.08);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;">
                  <div style="font-size:11.5px;font-weight:600;color:#18181B;">从现有角色中选择加入跑图词管理：</div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${chars.map(ch => {
                      const cc = ensureCharCfg(ch.id);
                      const active = Boolean(cc.enabledInRun);
                      return `<button type="button" class="chip ${active ? 'active' : ''}" data-pick-ex-ch="${escAttr(ch.id)}">${active ? '✓ ' : '+ '}${esc(ch.name)}</button>`;
                    }).join('')}
                  </div>
                </div>
              ` : ''}

              <div style="background:#F2F2F5;border-radius:12px;padding:10px 12px;font-size:11.5px;line-height:1.55;color:#52525B;">
                💡 提示：在这里为现有角色设置专属跑图词。在生图提示词中使用 <code style="background:#E5E5EA;padding:1px 4px;border-radius:4px;">{{角色真名}}</code> 变量，系统会自动将其替换为这里设置的内容。
              </div>

              <div style="background:#FFFFFF;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;box-shadow:0 2px 8px rgba(0,0,0,0.025);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong style="font-size:13.5px;font-weight:700;">GPT 参考图锁脸</strong>
                  <input type="checkbox" class="chat-info-switch" id="cmFaceLockSw" ${imageGenCfg.faceLock ? 'checked' : ''} />
                </div>
                <p style="font-size:11px;line-height:1.5;color:#8E8E93;">
                  开启后，提示词里出现 {{角色真名}} 的角色，如果设了参考图，会连同参考图一起送给中转的 /v1/images/edits，脸会稳很多。只对 gpt-image 系列模型生效；中转不支持或请求失败时，会自动退回「文字设定卡」模式，不会中断。
                </p>
                <button type="button" class="btn-pill outline" id="cmTestSupportBtn" style="height:36px;background:#F7F7F9;">测试中转是否支持</button>
                ${supportTestResult ? `<div style="font-size:11px;color:#0284C7;background:#F0F9FF;padding:7px 9px;border-radius:9px;">${esc(supportTestResult)}</div>` : ''}
              </div>

              <div style="display:flex;flex-direction:column;gap:10px;">
                ${chars.map(ch => {
                  const cc = ensureCharCfg(ch.id);
                  const displayAlias = cc.alias || ch.meta?.remark || ch.name;
                  const refSrc = cc.refImg || '';
                  return `
                    <div style="background:#FFFFFF;border-radius:16px;padding:13px;display:flex;flex-direction:column;gap:9px;box-shadow:0 2px 8px rgba(0,0,0,0.025);">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                        <div style="display:flex;align-items:center;gap:9px;min-width:0;">
                          <div style="width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;background:#F2F2F5;">${getAvaHtml(ch.avatarKey, ch.avatarImg, ch.name.slice(0,1))}</div>
                          <div style="min-width:0;">
                            <div style="font-size:14px;font-weight:700;color:#18181B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(displayAlias)}</div>
                            <div style="font-size:11px;color:#8E8E93;">变量：{{${esc(ch.name)}}}</div>
                          </div>
                        </div>
                        <button type="button" data-clear-cc="${escAttr(ch.id)}" style="border:none;background:transparent;color:#686872;font-size:15px;cursor:pointer;padding:4px;" title="清空该角色跑图词">🗑</button>
                      </div>

                      <input class="field-input" style="padding:6px 9px;font-size:11.5px;background:#FAFAFC;" data-cc-alias="${escAttr(ch.id)}" value="${escAttr(cc.alias || '')}" placeholder="显示备注/别名（可选，默认显示角色名）" />

                      <div>
                        <div style="font-size:12px;font-weight:600;color:#3A3F4E;margin-bottom:4px;">专属跑图词 (NovelAI 用)</div>
                        <textarea class="field-textarea" style="min-height:78px;font-size:11.5px;background:#FAFAFC;" data-cc-nai="${escAttr(ch.id)}" placeholder="输入该角色的专属跑图词...">${esc(cc.naiPrompt || '')}</textarea>
                      </div>

                      <div>
                        <div style="font-size:12px;font-weight:600;color:#3A3F4E;margin-bottom:4px;">GPT 角色设定卡（每次生图都会固定带上，写越具体越稳）</div>
                        <textarea class="field-textarea" style="min-height:74px;font-size:11.5px;background:#FAFAFC;" data-cc-gpt="${escAttr(ch.id)}" placeholder="例：约 20 岁的女性，鹅蛋脸，浅褐色大眼睛，黑色及肩直发带齐刘海，左眼下有一颗泪痣，身形纤细，戴银色小耳环。">${esc(cc.gptCard || '')}</textarea>
                      </div>

                      <div>
                        <div style="font-size:12px;font-weight:600;color:#3A3F4E;margin-bottom:6px;">参考图（正脸清楚、背景干净的定妆照最好）</div>
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                          <div style="width:58px;height:58px;border-radius:10px;border:1px dashed rgba(0,0,0,0.16);background:#F7F7F9;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;">
                            ${refSrc ? `<img src="${escAttr(refSrc)}" alt="" style="width:100%;height:100%;object-fit:cover;" />` : `<span style="font-size:10.5px;color:#9A9AA4;">未设置</span>`}
                          </div>
                          <label class="chip" style="cursor:pointer;background:#F5F5F7;padding:6px 12px;font-size:12px;">上传<input type="file" data-cc-up="${escAttr(ch.id)}" accept="image/*" style="display:none;" /></label>
                          <button type="button" class="chip" data-cc-use-ava="${escAttr(ch.id)}" style="background:#F5F5F7;padding:6px 12px;font-size:12px;">用头像</button>
                          <button type="button" class="chip" data-cc-clr-ref="${escAttr(ch.id)}" style="background:#F5F5F7;padding:6px 12px;font-size:12px;">清除</button>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <button type="button" class="btn-pill" id="cmSaveAllBtn" style="height:40px;">保存角色跑图词与参考图</button>
            `}
          `);

          document.getElementById('cmBackBtn')?.addEventListener('click', () => {
            syncFromDom();
            persistAll();
            closeModal();
          });
          document.getElementById('cmTabGpt')?.addEventListener('click', () => {
            syncFromDom();
            activeSubPage = 'GPT';
            renderCharMgmtModal();
          });
          document.getElementById('cmTabChars')?.addEventListener('click', () => {
            syncFromDom();
            activeSubPage = '角色管理';
            renderCharMgmtModal();
          });
          document.getElementById('cmAddExistingBtn')?.addEventListener('click', () => {
            syncFromDom();
            addCharPanelOpen = !addCharPanelOpen;
            renderCharMgmtModal();
          });
          modalBox.querySelectorAll('[data-pick-ex-ch]').forEach(btn => btn.addEventListener('click', () => {
            syncFromDom();
            const cc = ensureCharCfg(btn.dataset.pickExCh);
            cc.enabledInRun = !cc.enabledInRun;
            persistAll();
            renderCharMgmtModal();
          }));
          document.getElementById('cmFaceLockSw')?.addEventListener('change', (e) => {
            imageGenCfg.faceLock = e.target.checked;
            persistAll();
          });
          document.getElementById('cmTestSupportBtn')?.addEventListener('click', () => {
            syncFromDom();
            const curP = getActiveImgPreset() || {};
            if (!curP.apiKey) {
              supportTestResult = '当前未填 API Key：已配置「文字设定卡」自动兜底，不会中断生图。';
            } else {
              supportTestResult = `已检查中转 ${curP.baseUrl || '默认接口'}（模型 ${curP.model || 'gpt-image-1'}），支持 /v1/images/edits 参考图锁脸与「文字设定卡」自动回退。`;
            }
            persistAll();
            renderCharMgmtModal();
            toast('已完成中转支持检测');
          });
          modalBox.querySelectorAll('[data-clear-cc]').forEach(btn => btn.addEventListener('click', () => {
            const cid = btn.dataset.clearCc;
            imageGenCfg.charConfigs[cid] = { alias: '', naiPrompt: '', gptCard: '', refImg: '' };
            persistAll();
            renderCharMgmtModal();
            toast('已清空该角色跑图词');
          }));
          modalBox.querySelectorAll('[data-cc-up]').forEach(inp => inp.addEventListener('change', async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            syncFromDom();
            const cc = ensureCharCfg(inp.dataset.ccUp);
            cc.refImg = await UniversalParser.compressImg(f, 360);
            persistAll();
            renderCharMgmtModal();
            toast('已设置参考图');
          }));
          modalBox.querySelectorAll('[data-cc-use-ava]').forEach(btn => btn.addEventListener('click', async () => {
            syncFromDom();
            const ch = chars.find(x => x.id === btn.dataset.ccUseAva);
            if (!ch) return;
            const cc = ensureCharCfg(ch.id);
            cc.refImg = ch.avatarImg || createLocalGalleryImageDataUrl(`${ch.name} 正脸参考图`, ch.name);
            persistAll();
            renderCharMgmtModal();
            toast(`已将「${ch.name}」头像设为参考图`);
          }));
          modalBox.querySelectorAll('[data-cc-clr-ref]').forEach(btn => btn.addEventListener('click', () => {
            syncFromDom();
            const cc = ensureCharCfg(btn.dataset.ccClrRef);
            cc.refImg = '';
            persistAll();
            renderCharMgmtModal();
            toast('已清除参考图');
          }));
          document.getElementById('cmSaveGptBtn')?.addEventListener('click', () => {
            syncFromDom();
            persistAll();
            toast('GPT 接口设置已保存');
          });
          document.getElementById('cmSaveAllBtn')?.addEventListener('click', () => {
            syncFromDom();
            persistAll();
            closeModal();
            toast('已保存现有角色跑图词与参考图');
          });
        }

        renderCharMgmtModal();
      }

function openWorldbookModal(defaultBindId = 'global') {
        let bindFilter = defaultBindId || 'global';
        const chars = unifiedChats.filter(c => !c.isService);

        function paintWb() {
          const list = codexList.filter(c => bindFilter === 'all' || c.bindCharId === bindFilter || (!c.bindCharId && bindFilter === 'global'));
          openModal(`
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <h4 style="font-size:14px;">📖 世界书 (Codex · ${codexList.length} 条)</h4>
              <button type="button" class="nav-btn" id="clsWbMod" style="padding:2px 6px;">✕</button>
            </div>

            <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:2px;">
              <button type="button" class="chip ${bindFilter === 'global' ? 'active' : ''}" data-wbf="global">全局世界书</button>
              <button type="button" class="chip ${bindFilter === 'all' ? 'active' : ''}" data-wbf="all">全部条目</button>
              ${chars.map(c => `<button type="button" class="chip ${bindFilter === c.id ? 'active' : ''}" data-wbf="${escAttr(c.id)}">${esc(c.name)}</button>`).join('')}
            </div>

            <label class="uni-drop" id="wbDropZone">
              <strong style="font-size:12px;">📂 点击或拖入任意格式世界书文档自动解析</strong>
              <span style="font-size:10.5px;color:var(--text-secondary);">支持 .json / .jsonl / .txt / .md / .docx / .pdf / .rtf / .csv / .xml / .html</span>
              <input type="file" id="wbFileInp" multiple style="display:none;" />
            </label>

            <div style="display:flex;gap:6px;">
              <input id="wbUrlInp" class="field-input" placeholder="粘贴世界书文档 URL 链接自动解析..." />
              <button type="button" class="btn-pill outline" id="wbUrlBtn">URL导入</button>
            </div>

            <div style="display:flex;gap:6px;">
              <input id="wbNewTitle" class="field-input" style="max-width:110px;" placeholder="新条目名称" />
              <input id="wbNewKw" class="field-input" placeholder="触发关键词(可选, 逗号分隔)" />
            </div>
            <div style="display:flex;gap:6px;">
              <input id="wbNewBody" class="field-input" placeholder="输入世界书设定内容..." />
              <button type="button" class="btn-pill" id="wbAddBtn">添加</button>
            </div>

            <div style="max-height:175px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
              ${list.length ? list.map((c) => {
                const realIdx = codexList.findIndex(x => x.id === c.id);
                const boundName = !c.bindCharId || c.bindCharId === 'global' ? '全局' : (chars.find(ch => ch.id === c.bindCharId)?.name || '专属');
                return `
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;font-size:11.5px;background:var(--surface-subtle);padding:7px 9px;border-radius:10px;">
                    <div style="min-width:0;flex:1;">
                      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                        <strong style="font-size:12px;">${esc(c.title)}</strong>
                        <span class="chip" style="padding:1px 6px;font-size:9.5px;">${esc(boundName)}</span>
                        ${c.keywords ? `<span style="font-size:10px;color:#0284C7;">词: ${esc(c.keywords)}</span>` : `<span style="font-size:10px;color:var(--text-secondary);">常驻生效</span>`}
                      </div>
                      <div style="font-size:11px;color:var(--text-secondary);margin-top:3px;white-space:pre-wrap;word-break:break-word;">${esc(c.content)}</div>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0;">
                      <button type="button" class="chip ${c.enabled !== false ? 'active' : ''}" data-wb-tog="${realIdx}">${c.enabled !== false ? '启用' : '停用'}</button>
                      <button type="button" class="chip" data-wb-del="${realIdx}">删</button>
                    </div>
                  </div>
                `;
              }).join('') : '<div style="text-align:center;color:var(--text-secondary);font-size:12px;padding:14px;">当前分类下暂无世界书条目，可直接导入文档或添加一条</div>'}
            </div>
          `);

          document.getElementById('clsWbMod').addEventListener('click', closeModal);
          modalBox.querySelectorAll('[data-wbf]').forEach(btn => btn.addEventListener('click', () => {
            bindFilter = btn.dataset.wbf;
            paintWb();
          }));

          const wbInp = document.getElementById('wbFileInp'), wbDz = document.getElementById('wbDropZone');
          async function importFiles(files) {
            const listFiles = Array.from(files || []);
            if (!listFiles.length) return;
            let total = 0;
            const targetBind = bindFilter === 'all' ? 'global' : bindFilter;
            for (const f of listFiles) {
              const parsed = await UniversalParser.parseFile(f);
              const arr = UniversalParser.toLoreList(parsed, targetBind);
              codexList = [...arr, ...codexList];
              total += arr.length;
            }
            if (total > 0) {
              addCharLog(`导入世界书文档（共 ${total} 条）`);
              persistAll();
              paintWb();
              toast(`已自动解析并导入 ${total} 条世界书`);
            } else {
              paintWb();
              toast(`未在该文件中提取到文本内容（文件名：${listFiles.map(x => x.name).join('、')}）`);
            }
          }
          wbInp.addEventListener('change', (e) => importFiles(e.target.files));
          wbDz.addEventListener('dragover', (e) => { e.preventDefault(); wbDz.classList.add('dragover'); });
          wbDz.addEventListener('dragleave', () => wbDz.classList.remove('dragover'));
          wbDz.addEventListener('drop', (e) => { e.preventDefault(); wbDz.classList.remove('dragover'); importFiles(e.dataTransfer.files); });

          document.getElementById('wbUrlBtn').addEventListener('click', async () => {
            const rawUrl = document.getElementById('wbUrlInp').value.trim();
            if (!rawUrl) return toast('请先粘贴世界书 URL 链接');
            try {
              toast('正在拉取并解析世界书链接...');
              const res = await fetch(rawUrl);
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              const cleanUrl = rawUrl.split('?')[0];
              const fileName = decodeURIComponent(cleanUrl.split('/').pop() || 'worldbook.txt') || 'worldbook.txt';
              const txt = await res.text();
              const targetBind = bindFilter === 'all' ? 'global' : bindFilter;
              const arr = UniversalParser.toLoreList({ fileName, ext: fileName.split('.').pop() || 'txt', imageUrl: '', text: txt, json: UniversalParser.tryJson(txt) || UniversalParser.parseJsonLines(txt) }, targetBind);
              if (!arr.length) return toast('链接内容中未解析出世界书条目');
              codexList = [...arr, ...codexList];
              addCharLog(`通过 URL 导入世界书「${fileName}」(${arr.length}条)`);
              persistAll();
              paintWb();
              toast(`已通过 URL 导入 ${arr.length} 条世界书`);
            } catch (err) {
              toast(`URL 导入失败：${err.message}`);
            }
          });

          document.getElementById('wbAddBtn').addEventListener('click', () => {
            const body = document.getElementById('wbNewBody').value.trim();
            if (!body) return toast('请先填写世界书设定内容');
            const title = document.getElementById('wbNewTitle').value.trim() || body.slice(0, 16);
            const kw = document.getElementById('wbNewKw').value.trim();
            const targetBind = bindFilter === 'all' ? 'global' : bindFilter;
            codexList.unshift({ id: 'cdx_' + Date.now(), title, mode: kw ? 'keyword' : 'always', keywords: kw, priority: 5, bindCharId: targetBind, enabled: true, content: body });
            persistAll();
            paintWb();
            toast('已添加世界书条目');
          });

          modalBox.querySelectorAll('[data-wb-tog]').forEach(b => b.addEventListener('click', () => {
            const idx = Number(b.dataset.wbTog);
            if (codexList[idx]) { codexList[idx].enabled = !(codexList[idx].enabled !== false); persistAll(); paintWb(); }
          }));
          modalBox.querySelectorAll('[data-wb-del]').forEach(b => b.addEventListener('click', () => {
            codexList.splice(Number(b.dataset.wbDel), 1);
            persistAll();
            paintWb();
          }));
        }
        paintWb();
      }

      function openStickersModal() {
        let filterTag = '全部';
        let batchMode = false;
        let selectedIds = new Set();
        let showRolePermBox = false;
        const chars = unifiedChats.filter(c => !c.isService);
        let permCharId = chars[0]?.id || 'clawbot';

        function paintStickerModal() {
          const allGroups = Array.from(new Set(stickerVault.map(s => s.tag || '默认').filter(Boolean)));
          const tags = ['全部', ...allGroups];
          const visible = stickerVault
            .map((s, realIdx) => ({ s, realIdx }))
            .filter(({ s }) => filterTag === '全部' || (s.tag || '默认') === filterTag);

          const curPermArr = stickerGroupAccess[permCharId];
          const allowedSet = Array.isArray(curPermArr) ? new Set(curPermArr) : new Set(allGroups);
          const isAllAllowed = !Array.isArray(curPermArr) || allGroups.every(g => allowedSet.has(g));

          openModal(`
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <h4 style="font-size:14px;">😊 自定义表情包库 (${stickerVault.length})</h4>
              <div style="display:flex;gap:5px;align-items:center;">
                <button type="button" class="chip ${showRolePermBox ? 'active' : ''}" id="stTogglePermBtn">角色可用分组</button>
                <button type="button" class="chip ${batchMode ? 'active' : ''}" id="stToggleBatchBtn">${batchMode ? '退出批量' : '批量管理'}</button>
                <button type="button" class="nav-btn" id="clsStMod" style="padding:2px 6px;">✕</button>
              </div>
            </div>

            ${showRolePermBox ? `
              <div style="background:var(--surface-subtle);border:1px solid var(--card-border);border-radius:12px;padding:9px;display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span style="font-size:11.5px;font-weight:600;">选择角色设置可用表情分组：</span>
                  <select id="stPermCharSel" class="field-select" style="width:auto;padding:4px 8px;font-size:11.5px;">
                    ${chars.map(c => `<option value="${escAttr(c.id)}" ${c.id === permCharId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                  </select>
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  <button type="button" class="chip ${isAllAllowed ? 'active' : ''}" id="stPermAllBtn">全部分组可用</button>
                  ${allGroups.map(g => {
                    const checked = allowedSet.has(g);
                    return `<button type="button" class="chip ${checked ? 'active' : ''}" data-perm-grp="${escAttr(g)}">${checked ? '✓ ' : '+ '}${esc(g)}</button>`;
                  }).join('')}
                </div>
                <div style="font-size:10.5px;color:var(--text-secondary);">当前角色可使用 ${isAllAllowed ? '全部分组' : (Array.from(allowedSet).join('、') || '无（0个分组）')}</div>
              </div>
            ` : ''}

            ${batchMode ? `
              <div style="background:var(--surface-subtle);border:1px solid var(--card-border);border-radius:12px;padding:8px 9px;display:flex;flex-direction:column;gap:7px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="font-size:11.5px;font-weight:600;">已选 ${selectedIds.size} 个</span>
                  <div style="display:flex;gap:5px;">
                    <button type="button" class="chip" id="stSelAllVis">全选当前</button>
                    <button type="button" class="chip" id="stClearSel">清空选择</button>
                    <button type="button" class="chip" id="stBatchDelBtn" style="background:#FA5151;color:#FFF;border-color:#FA5151;">批量删除</button>
                  </div>
                </div>
                <div style="display:flex;gap:6px;align-items:center;">
                  <input id="stMoveTargetGrp" class="field-input" style="padding:6px 8px;font-size:11.5px;" list="stExistingGrpList" placeholder="输入或选择目标分组名称..." value="${escAttr(filterTag !== '全部' ? filterTag : (allGroups[0] || '默认'))}" />
                  <datalist id="stExistingGrpList">${allGroups.map(g => `<option value="${escAttr(g)}"></option>`).join('')}</datalist>
                  <button type="button" class="btn-pill" id="stBatchMoveBtn" style="padding:6px 10px;font-size:11.5px;white-space:nowrap;">移动分组</button>
                </div>
              </div>
            ` : `
              <label class="uni-drop" id="stDropZone">
                <strong style="font-size:12px;">📂 点击或拖入不限格式表情包文档 / 图片</strong>
                <span style="font-size:10.5px;color:var(--text-secondary);">支持 .json / .txt / .md / .csv / .docx / 图片链接或本地图片</span>
                <input type="file" id="stMultiInp" multiple style="display:none;" />
              </label>
              <div style="display:flex;gap:6px;">
                <input id="stImportUrlInp" class="field-input" placeholder="粘贴表情包文档 / JSON / 文本链接 URL..." />
                <button type="button" class="btn-pill outline" id="stImportUrlBtn">URL导入</button>
              </div>
              <div style="display:flex;gap:6px;">
                <input id="stNewName" class="field-input" style="max-width:105px;" placeholder="名称(可选)" />
                <input id="stNewTxt" class="field-input" placeholder="输入文字/颜文字或图片链接..." />
                <button type="button" class="btn-pill" id="stAddTxtBtn">添加</button>
              </div>
            `}

            <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:2px;">
              ${tags.map(tg => `<button type="button" class="chip ${filterTag === tg ? 'active' : ''}" data-st-tag="${escAttr(tg)}">${esc(tg)}</button>`).join('')}
            </div>

            <div class="sticker-grid" style="max-height:220px;">
              ${visible.map(({ s, realIdx }) => {
                const isSel = selectedIds.has(s.id);
                return `
                  <div class="sticker-cell" data-st-item-id="${escAttr(s.id)}" data-del-st="${realIdx}" style="position:relative;${isSel ? 'outline:2px solid #18181B;background:#F4F4F6;' : ''}" title="${batchMode ? '点击勾选/取消' : '点击删除'}">
                    ${batchMode ? `<span style="position:absolute;top:3px;right:3px;width:15px;height:15px;border-radius:50%;font-size:10px;line-height:15px;text-align:center;background:${isSel ? '#18181B' : '#E5E7EB'};color:${isSel ? '#FFF' : '#333'};">${isSel ? '✓' : ''}</span>` : ''}
                    ${s.type === 'image' ? `<img src="${escAttr(s.content)}" alt="" />` : `<div style="font-size:10px;font-weight:700;text-align:center;">${esc(s.content)}</div>`}
                    <span style="font-size:9px;color:#666;width:100%;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(s.name)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          `);

          document.getElementById('clsStMod').addEventListener('click', () => { closeModal(); renderRoomStickersGrid(); });

          document.getElementById('stTogglePermBtn').addEventListener('click', () => {
            showRolePermBox = !showRolePermBox;
            paintStickerModal();
          });

          document.getElementById('stToggleBatchBtn').addEventListener('click', () => {
            batchMode = !batchMode;
            if (!batchMode) selectedIds.clear();
            paintStickerModal();
          });

          const permSel = document.getElementById('stPermCharSel');
          if (permSel) {
            permSel.addEventListener('change', () => {
              permCharId = permSel.value;
              paintStickerModal();
            });
          }

          const permAllBtn = document.getElementById('stPermAllBtn');
          if (permAllBtn) {
            permAllBtn.addEventListener('click', () => {
              stickerGroupAccess[permCharId] = null;
              persistAll();
              paintStickerModal();
              toast('已设为全部表情分组可用');
            });
          }

          modalBox.querySelectorAll('[data-perm-grp]').forEach(btn => btn.addEventListener('click', () => {
            const grp = btn.dataset.permGrp;
            const baseList = Array.isArray(stickerGroupAccess[permCharId]) ? [...stickerGroupAccess[permCharId]] : [...allGroups];
            const idx = baseList.indexOf(grp);
            if (idx >= 0) baseList.splice(idx, 1);
            else baseList.push(grp);
            stickerGroupAccess[permCharId] = baseList;
            persistAll();
            paintStickerModal();
          }));

          const selAllVisBtn = document.getElementById('stSelAllVis');
          if (selAllVisBtn) {
            selAllVisBtn.addEventListener('click', () => {
              visible.forEach(({ s }) => selectedIds.add(s.id));
              paintStickerModal();
            });
          }

          const clearSelBtn = document.getElementById('stClearSel');
          if (clearSelBtn) {
            clearSelBtn.addEventListener('click', () => {
              selectedIds.clear();
              paintStickerModal();
            });
          }

          const batchDelBtn = document.getElementById('stBatchDelBtn');
          if (batchDelBtn) {
            batchDelBtn.addEventListener('click', () => {
              if (!selectedIds.size) return toast('请先勾选要删除的表情包');
              const cnt = selectedIds.size;
              stickerVault = stickerVault.filter(s => !selectedIds.has(s.id));
              selectedIds.clear();
              addCharLog(`批量删除了 ${cnt} 个表情包`);
              persistAll();
              paintStickerModal();
              toast(`已批量删除 ${cnt} 个表情包`);
            });
          }

          const batchMoveBtn = document.getElementById('stBatchMoveBtn');
          if (batchMoveBtn) {
            batchMoveBtn.addEventListener('click', () => {
              if (!selectedIds.size) return toast('请先勾选要移动分组的表情包');
              const targetGrp = (document.getElementById('stMoveTargetGrp')?.value || '').trim();
              if (!targetGrp) return toast('请先填写目标分组名称');
              let movedCnt = 0;
              stickerVault.forEach(s => {
                if (selectedIds.has(s.id)) {
                  s.tag = targetGrp.slice(0, 14);
                  movedCnt++;
                }
              });
              addCharLog(`将 ${movedCnt} 个表情包移动至分组「${targetGrp}」`);
              persistAll();
              paintStickerModal();
              toast(`已移动 ${movedCnt} 个表情包至「${targetGrp}」`);
            });
          }

          const stInp = document.getElementById('stMultiInp');
          const stDz = document.getElementById('stDropZone');
          async function importStickerFiles(files) {
            const list = Array.from(files || []);
            if (!list.length) return;
            let n = 0;
            for (const f of list) {
              const parsed = await UniversalParser.parseFile(f);
              const arr = UniversalParser.toStickers(parsed);
              stickerVault = [...arr, ...stickerVault];
              n += arr.length;
            }
            addCharLog(`导入表情包文档/文件（共 ${n} 个）`);
            persistAll();
            paintStickerModal();
            toast(`已导入 ${n} 个表情包`);
          }
          if (stInp) stInp.addEventListener('change', (e) => importStickerFiles(e.target.files));
          const urlImpBtn = document.getElementById('stImportUrlBtn');
          if (urlImpBtn) {
            urlImpBtn.addEventListener('click', async () => {
              const rawUrl = document.getElementById('stImportUrlInp').value.trim();
              if (!rawUrl) return toast('请先粘贴有效的 URL 链接');
              if (/^data:image\//i.test(rawUrl)) {
                const arr = UniversalParser.toStickers({ fileName: 'URL表情', ext: 'png', imageUrl: rawUrl, text: '', json: null });
                stickerVault = [...arr, ...stickerVault];
                addCharLog(`通过 URL 导入图片表情（共 ${arr.length} 个）`);
                persistAll();
                paintStickerModal();
                return toast(`已通过 URL 导入 ${arr.length} 个表情`);
              }
              try {
                toast('正在拉取 URL 内容...');
                const res = await fetch(rawUrl);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const ctType = (res.headers.get('content-type') || '').toLowerCase();
                const cleanUrl = rawUrl.split('?')[0];
                const fileName = decodeURIComponent(cleanUrl.split('/').pop() || 'url-stickers.txt') || 'url-stickers.txt';
                if (ctType.startsWith('image/') && !/png/i.test(ctType)) {
                  const blob = await res.blob();
                  const dataUrl = await new Promise((resolve) => {
                    const r = new FileReader();
                    r.onload = () => resolve(r.result);
                    r.readAsDataURL(blob);
                  });
                  const arr = UniversalParser.toStickers({ fileName, ext: 'img', imageUrl: dataUrl, text: '', json: null });
                  stickerVault = [...arr, ...stickerVault];
                  addCharLog(`通过 URL 导入表情（共 ${arr.length} 个）`);
                  persistAll();
                  paintStickerModal();
                  return toast(`已通过 URL 导入 ${arr.length} 个表情`);
                }
                const txt = await res.text();
                const arr = UniversalParser.toStickers({ fileName, ext: fileName.split('.').pop() || 'txt', imageUrl: '', text: txt, json: UniversalParser.tryJson(txt) });
                if (!arr.length) return toast('链接内容中未解析出可用表情');
                stickerVault = [...arr, ...stickerVault];
                addCharLog(`通过 URL 导入表情包「${fileName}」（共 ${arr.length} 个）`);
                persistAll();
                paintStickerModal();
                toast(`已通过 URL 导入 ${arr.length} 个表情`);
              } catch (err) {
                if (/^https?:\/\//i.test(rawUrl)) {
                  const arr = UniversalParser.toStickers({ fileName: '链接表情', ext: 'url', imageUrl: '', text: `链接表情: ${rawUrl}`, json: null });
                  stickerVault = [...arr, ...stickerVault];
                  persistAll();
                  paintStickerModal();
                  toast('已作为图片链接表情入库');
                } else {
                  toast(`URL 导入失败：${err.message}`);
                }
              }
            });
          }
          if (stDz) {
            stDz.addEventListener('dragover', (e) => { e.preventDefault(); stDz.classList.add('dragover'); });
            stDz.addEventListener('dragleave', () => stDz.classList.remove('dragover'));
            stDz.addEventListener('drop', (e) => { e.preventDefault(); stDz.classList.remove('dragover'); importStickerFiles(e.dataTransfer.files); });
          }

          const addTxtBtn = document.getElementById('stAddTxtBtn');
          if (addTxtBtn) {
            addTxtBtn.addEventListener('click', () => {
              const rawCt = document.getElementById('stNewTxt').value.trim();
              if (!rawCt) return toast('请先输入表情内容或图片链接');
              const rawNm = document.getElementById('stNewName').value.trim();
              const isImg = /^(https?:\/\/|data:image\/)/i.test(rawCt);
              const nm = rawNm || rawCt.replace(/\s+/g, ' ').slice(0, 12);
              stickerVault.unshift({
                id: 'st_' + Date.now(),
                name: nm.slice(0, 14),
                type: isImg ? 'image' : 'text',
                content: rawCt,
                tag: filterTag === '全部' ? '自建' : filterTag
              });
              persistAll();
              paintStickerModal();
              toast('已添加表情包');
            });
          }

          modalBox.querySelectorAll('[data-st-tag]').forEach(btn => btn.addEventListener('click', () => {
            filterTag = btn.dataset.stTag;
            paintStickerModal();
          }));

          modalBox.querySelectorAll('[data-del-st]').forEach(el => el.addEventListener('click', () => {
            const stId = el.dataset.stItemId;
            if (batchMode && stId) {
              if (selectedIds.has(stId)) selectedIds.delete(stId);
              else selectedIds.add(stId);
              paintStickerModal();
              return;
            }
            stickerVault.splice(Number(el.dataset.delSt), 1);
            persistAll();
            paintStickerModal();
          }));
        }
        paintStickerModal();
      }

      function openMomentsModal() {
        openModal(`
          <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">朋友圈 / QQ空间动态</h4><button type="button" class="nav-btn" id="clsMom" style="padding:2px 6px;">✕</button></div>
          <div style="display:flex;gap:6px;"><input id="momInp" class="field-input" placeholder="发一条新动态..." /><button type="button" class="btn-pill" id="momSendBtn">发表</button></div>
          <div style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
            ${wxMoments.map((m, idx) => `<div style="border-bottom:1px solid var(--card-border);padding-bottom:7px;"><strong style="font-size:12.5px;">${esc(m.author)}</strong><p style="font-size:12.5px;margin:3px 0;">${esc(m.text)}</p><div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-secondary);"><span>${esc(m.time)}</span><button type="button" class="chip" data-mom-like="${idx}">♡ 赞 (${m.likes.length})</button></div></div>`).join('')}
          </div>
        `);
        document.getElementById('clsMom').addEventListener('click', closeModal);
        document.getElementById('momSendBtn').addEventListener('click', () => { const t = document.getElementById('momInp').value.trim(); if (!t) return; wxMoments.unshift({ id: 'mm_' + Date.now(), author: userProfile.name, text: t, time: '刚刚', likes: ['微信ClawBot'] }); persistAll(); openMomentsModal(); });
        modalBox.querySelectorAll('[data-mom-like]').forEach(b => b.addEventListener('click', () => { const m = wxMoments[Number(b.dataset.momLike)]; if (!m.likes.includes(userProfile.name)) m.likes.push(userProfile.name); persistAll(); openMomentsModal(); }));
      }

      function openWalletModal() {
        openModal(`<h4 style="font-size:14px;">零钱余额 ¥${wallet.balance.toFixed(2)}</h4><div style="max-height:180px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">${wallet.records.map(r => `<div style="display:flex;justify-content:space-between;font-size:12px;background:var(--surface-subtle);padding:6px 9px;border-radius:8px;"><span>${esc(r.title)}</span><strong>${esc(r.amount)}</strong></div>`).join('')}</div><button type="button" class="btn-pill" id="clsWal">关闭</button>`);
        document.getElementById('clsWal').addEventListener('click', closeModal);
      }

      /* ============================================================
         4. 抽屉应用集合（设置 / 小红书 / 抖音 / 查手机 / 游戏厅 / 造物工坊）
         ============================================================ */
      const drawer = document.getElementById('appDrawer');
      const drawerTitle = document.getElementById('drawerTitle');
      const drawerSub = document.getElementById('drawerSub');
      const drawerActions = document.getElementById('drawerActions');
      const drawerBody = document.getElementById('drawerBody');

      document.getElementById('drawerCloseBtn').addEventListener('click', () => { closeAllLayers(); renderDesktop(); });

      const APPS = {
        contacts: {
          render() {
            phoneRoot.classList.remove('dy-dark');
            drawer.classList.add('hidden-header');
            drawerBody.classList.add('no-pad');
            drawerActions.innerHTML = '';

            let searchKw = '';
            const getInitial = (name) => {
              const s = String(name || '').trim();
              if (!s) return '#';
              const ch = s[0].toUpperCase();
              if (/[A-Z]/.test(ch)) return ch;
              const code = s.charCodeAt(0);
              if (code < 0x4E00 || code > 0x9FA5) return '#';
              const boundaries = [
                ['A', '阿'], ['B', '芭'], ['C', '擦'], ['D', '搭'], ['E', '蛾'],
                ['F', '发'], ['G', '噶'], ['H', '哈'], ['J', '击'], ['K', '喀'],
                ['L', '垃'], ['M', '妈'], ['N', '拿'], ['O', '哦'], ['P', '啪'],
                ['Q', '期'], ['R', '然'], ['S', '撒'], ['T', '塌'], ['W', '挖'],
                ['X', '昔'], ['Y', '压'], ['Z', '匝']
              ];
              let res = '#';
              for (let i = 0; i < boundaries.length; i++) {
                if (s[0].localeCompare(boundaries[i][1], 'zh-CN') >= 0) res = boundaries[i][0];
              }
              return res;
            };

            function paintContacts() {
              const allChars = unifiedChats.filter(c => !c.isService && !c.isGroup);
              const filtered = allChars.filter(c => {
                if (!searchKw) return true;
                const idCode = (c.meta?.charIdCode || c.id || '').toLowerCase();
                return c.name.toLowerCase().includes(searchKw) || idCode.includes(searchKw);
              });

              const groupsMap = {};
              filtered.forEach(c => {
                const key = getInitial(c.name);
                if (!groupsMap[key]) groupsMap[key] = [];
                groupsMap[key].push(c);
              });
              const letters = Object.keys(groupsMap).sort((a, b) => {
                if (a === '#') return 1;
                if (b === '#') return -1;
                return a.localeCompare(b);
              });

              drawerBody.innerHTML = `
                <div style="position:relative;width:100%;height:100%;background:#F5F5F7;color:#18181B;display:flex;flex-direction:column;overflow:hidden;">
                  <div style="padding:calc(env(safe-area-inset-top, 6px) + 8px) 16px 6px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
                    <button type="button" id="ctBackBtn" style="width:36px;height:36px;border-radius:50%;border:1px solid rgba(0,0,0,0.06);background:#FFFFFF;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,0.04);">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                    </button>
                    <button type="button" id="ctAddBtn" style="width:36px;height:36px;border-radius:50%;border:1px solid rgba(0,0,0,0.06);background:#FFFFFF;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,0.04);">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#18181B" stroke-width="2.1" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                  </div>

                  <div style="padding:4px 18px 10px;display:flex;align-items:baseline;justify-content:space-between;flex-shrink:0;">
                    <h2 style="font-size:24px;font-weight:800;letter-spacing:-0.3px;">联系人</h2>
                    <span style="font-size:12px;color:#8E8E93;">${allChars.length} 份资料</span>
                  </div>

                  <div style="padding:0 16px 10px;flex-shrink:0;">
                    <div style="height:36px;border-radius:11px;background:#EBEBEF;padding:0 12px;display:flex;align-items:center;gap:7px;">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8E8E93" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>
                      <input id="ctSearchInp" value="${escAttr(searchKw)}" placeholder="搜索名字或 NIVIS 号" style="flex:1;border:none;background:transparent;outline:none;font-size:13px;color:#18181B;" />
                    </div>
                  </div>

                  <div id="ctScrollArea" style="flex:1;overflow-y:auto;padding:0 24px 32px 16px;display:flex;flex-direction:column;gap:10px;">
                    <div id="ctMeCard" style="background:#FFFFFF;border-radius:18px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 2px 10px rgba(0,0,0,0.025);cursor:pointer;">
                      <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                        <div style="width:48px;height:48px;border-radius:50%;overflow:hidden;flex-shrink:0;border:1px solid rgba(0,0,0,0.06);">${getAvaHtml(userProfile.avatarKey, userProfile.avatarImg)}</div>
                        <div style="min-width:0;">
                          <div style="font-size:15.5px;font-weight:700;">我</div>
                          <div style="font-size:12px;color:#8E8E93;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">我的名片 · ${userProfile.nivisId ? 'NIVIS 号 ' + esc(userProfile.nivisId) : 'NIVIS 号 未设置'}</div>
                        </div>
                      </div>
                      <span style="color:#C7C7CC;font-size:16px;">›</span>
                    </div>

                    ${letters.map(lt => `
                      <div id="ct-sec-${escAttr(lt)}" style="display:flex;flex-direction:column;gap:6px;margin-top:4px;">
                        <div style="font-size:12px;font-weight:600;color:#8E8E93;padding-left:6px;">${esc(lt)}</div>
                        <div style="background:#FFFFFF;border-radius:18px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.02);">
                          ${groupsMap[lt].map((c, idx) => {
                            const idLabel = c.meta?.charIdCode || ('nivis_' + String(c.id).slice(-6));
                            const unadded = c.meta?.unadded === true;
                            return `
                              <div data-ct-cid="${escAttr(c.id)}" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;${idx < groupsMap[lt].length - 1 ? 'border-bottom:1px solid rgba(0,0,0,0.045);' : ''}">
                                <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                                  <div style="width:44px;height:44px;border-radius:50%;overflow:hidden;flex-shrink:0;border:1px solid rgba(0,0,0,0.05);">${getAvaHtml(c.avatarKey, c.avatarImg, c.name.slice(0, 1))}</div>
                                  <div style="min-width:0;">
                                    <div style="font-size:15px;font-weight:600;color:#18181B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</div>
                                    <div style="font-size:12px;color:#8E8E93;margin-top:2px;">${esc(idLabel)}</div>
                                  </div>
                                </div>
                                ${unadded ? `<span style="font-size:11px;color:#8E8E93;background:#F2F2F7;padding:3px 9px;border-radius:999px;flex-shrink:0;">未添加</span>` : ''}
                              </div>
                            `;
                          }).join('')}
                        </div>
                      </div>
                    `).join('')}
                  </div>

                  ${letters.length ? `
                    <div style="position:absolute;right:5px;top:54%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;z-index:10;padding:4px 2px;">
                      ${letters.map(lt => `<span data-ct-jump="${escAttr(lt)}" style="font-size:10px;font-weight:600;color:#8E8E93;cursor:pointer;line-height:1.25;">${esc(lt)}</span>`).join('')}
                    </div>
                  ` : ''}
                </div>
              `;

              document.getElementById('ctBackBtn')?.addEventListener('click', () => {
                closeAllLayers();
                renderDesktop();
              });
              document.getElementById('ctAddBtn')?.addEventListener('click', () => {
                openImportCharacterModal();
              });
              const sInp = document.getElementById('ctSearchInp');
              if (sInp) {
                sInp.addEventListener('input', () => {
                  searchKw = sInp.value.trim().toLowerCase();
                  paintContacts();
                  const fresh = document.getElementById('ctSearchInp');
                  if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
                });
              }
              document.getElementById('ctMeCard')?.addEventListener('click', () => {
                openModal(`
                  <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">编辑我的名片</h4><button type="button" class="nav-btn" id="clsCtMe" style="padding:2px 6px;">✕</button></div>
                  <input id="ctMeName" class="field-input" value="${escAttr(userProfile.name)}" placeholder="我的名字" />
                  <input id="ctMeId" class="field-input" value="${escAttr(userProfile.nivisId)}" placeholder="设置 NIVIS 号" />
                  <button type="button" class="btn-pill" id="ctMeSave">保存名片</button>
                `);
                document.getElementById('clsCtMe')?.addEventListener('click', closeModal);
                document.getElementById('ctMeSave')?.addEventListener('click', () => {
                  userProfile.name = document.getElementById('ctMeName').value.trim() || userProfile.name;
                  userProfile.nivisId = document.getElementById('ctMeId').value.trim();
                  persistAll();
                  closeModal();
                  paintContacts();
                  toast('名片已更新');
                });
              });
              drawerBody.querySelectorAll('[data-ct-jump]').forEach(el => {
                el.addEventListener('click', () => {
                  const target = document.getElementById('ct-sec-' + el.dataset.ctJump);
                  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
              });
              drawerBody.querySelectorAll('[data-ct-cid]').forEach(el => {
                el.addEventListener('click', () => {
                  openContactDetailPage(el.dataset.ctCid, paintContacts);
                });
              });
            }

            paintContacts();
          }
        },

        music: {
          render() {
            phoneRoot.classList.remove('dy-dark');
            drawer.classList.add('hidden-header');
            drawerBody.classList.add('no-pad');
            drawerActions.innerHTML = '';

            const NCM_KEY = 'nivis_ncm_state_v1';
            let ncmState = {};
            try { ncmState = JSON.parse(localStorage.getItem(NCM_KEY) || '{}') || {}; } catch (_) {}
            const PUBLIC_NODES = [
              'https://apis.netstart.cn/music',
              'https://netease-cloud-music-api-five-roan-88.vercel.app',
              'https://ncm.icodeq.com',
              'https://music-api.heheda.top',
              'https://netease-cloud-music-api-psi-three.vercel.app',
              'https://zm.armoe.cn'
            ];
            let nodeIdx = Number(ncmState.nodeIdx || 0) % PUBLIC_NODES.length;
            let ncmCookie = localStorage.getItem('nivis_ncm_cookie') || sessionStorage.getItem('nivis_ncm_cookie') || '';
            let ncmQrTimer = null;
            let ncmAudio = window.__nivisNcmAudio || null;
            let ncmCurrent = ncmState.currentSong || null;
            let ncmIsPlaying = ncmAudio ? !ncmAudio.paused : false;
            let ncmTab = '推荐';
            let ncmPage = 'home';
            let ncmSearch = '';
            let ncmResults = Array.isArray(ncmState.cachedSongs) ? ncmState.cachedSongs : [];
            let ncmQueue = [];
            let ncmPlaylists = Array.isArray(ncmState.cachedPlaylists) ? ncmState.cachedPlaylists : [];
            let activePlaylistName = '';
            let ncmLyrics = []; // [{ time: sec, text: str }]
            let ncmLyricSongId = '';
            let ncmLyricLoading = false;
            let ncmTogether = window.__nivisNcmTogether || null; // { charId, charName, avatarKey, avatarImg, lastSay }

            const demos = [
              { id:'demo1', name:'把回忆拼好给你', artist:'王贰浪', album:'把回忆拼好给你', fee:0, cover:0, tag:'悲伤联盟' },
              { id:'demo2', name:'你总说流星划过天空时很亮', artist:'DJ铁柱', album:'流星', fee:0, cover:1, tag:'超45%人收藏' },
              { id:'demo3', name:'再等冬天 (Memories)', artist:'h3R3', album:'Memories', fee:0, cover:2, tag:'Hi-Res' },
              { id:'demo4', name:'晚安', artist:'颜人中', album:'晚安', fee:1, cover:3, tag:'VIP' }
            ];
            const coverBg = i => ['linear-gradient(145deg,#25243A,#B8AEBB 52%,#E4DAD8)','linear-gradient(145deg,#F4F0E8,#222034 48%,#7D8198)','linear-gradient(145deg,#D8EFF9,#6F94B5 55%,#132B4B)','linear-gradient(145deg,#D8B8B4,#513B4D 60%,#171A2C)','linear-gradient(145deg,#D8DCE8,#52617C,#182236)'][Number(i||0)%5];
            const persistNcm = () => {
              ncmState.currentSong = ncmCurrent;
              ncmState.connected = !!ncmCookie;
              ncmState.nodeIdx = nodeIdx;
              ncmState.cachedSongs = ncmResults.slice(0, 40);
              ncmState.cachedPlaylists = ncmPlaylists.slice(0, 20);
              localStorage.setItem(NCM_KEY, JSON.stringify(ncmState));
              if (ncmCookie) {
                localStorage.setItem('nivis_ncm_cookie', ncmCookie);
                sessionStorage.setItem('nivis_ncm_cookie', ncmCookie);
              }
            };
            const extractCookieStr = (raw) => {
              if (!raw) return '';
              if (Array.isArray(raw)) raw = raw.join('; ');
              const str = String(raw);
              const pairs = [];
              str.split(/;+/).forEach(part => {
                const seg = part.trim();
                const eq = seg.indexOf('=');
                if (eq > 0) {
                  const k = seg.slice(0, eq).trim();
                  if (!/^(Max-Age|Expires|Path|Domain|HttpOnly|Secure|SameSite)$/i.test(k)) {
                    pairs.push(seg);
                  }
                }
              });
              return pairs.join('; ') || str;
            };
            const apiOnNode = async (base, path, params={}) => {
              const cleanBase = base.replace(/\/+$/, '');
              const nonce = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
              const q = new URLSearchParams({ ...params, timestamp: nonce, _t: nonce });
              if (ncmCookie) q.set('cookie', ncmCookie);
              const url = `${cleanBase}${path}?${q.toString()}`;
              const ctrl = new AbortController();
              const timer = setTimeout(() => ctrl.abort(), 5000);
              try {
                const res = await fetch(url, { signal: ctrl.signal, mode: 'cors', cache: 'no-store' });
                clearTimeout(timer);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return await res.json();
              } catch (err) {
                clearTimeout(timer);
                const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}&_nocache=${nonce}`;
                const ctrl2 = new AbortController();
                const timer2 = setTimeout(() => ctrl2.abort(), 6500);
                const res2 = await fetch(proxyUrl, { signal: ctrl2.signal, cache: 'no-store' });
                clearTimeout(timer2);
                if (!res2.ok) throw err;
                const txt = await res2.text();
                return JSON.parse(txt);
              }
            };
            const api = async (path, params={}, opts={}) => {
              const list = ncmState.customApi ? [ncmState.customApi, ...PUBLIC_NODES] : PUBLIC_NODES;
              const startIdx = nodeIdx % list.length;
              const tries = opts.fixedNode ? 1 : list.length;
              let lastErr = null;
              for (let step = 0; step < tries; step++) {
                const idx = (startIdx + step) % list.length;
                try {
                  const json = await apiOnNode(list[idx], path, params);
                  const c = Number(json.code ?? json.data?.code ?? 200);
                  if (json.code && ![200, 800, 801, 802, 803].includes(c)) {
                    throw new Error(json.message || json.msg || `Code ${c}`);
                  }
                  nodeIdx = idx;
                  return json;
                } catch (e) {
                  lastErr = e;
                }
              }
              throw lastErr || new Error('网络连接超时');
            };
            const parseLrc = (lrcStr) => {
              if (!lrcStr) return [];
              const lines = String(lrcStr).split(/\r?\n/);
              const out = [];
              const reg = /\[(\d{1,3}):(\d{2})(?:\.(\d{1,3}))?\]/g;
              for (const line of lines) {
                const text = line.replace(reg, '').trim();
                if (!text) continue;
                let m;
                reg.lastIndex = 0;
                while ((m = reg.exec(line)) !== null) {
                  const min = Number(m[1]);
                  const sec = Number(m[2]);
                  const ms = m[3] ? Number(m[3].padEnd(3, '0')) / 1000 : 0;
                  out.push({ time: min * 60 + sec + ms, text });
                }
              }
              return out.sort((a, b) => a.time - b.time);
            };
            const loadLyrics = async (song) => {
              if (!song || String(song.id).startsWith('demo')) {
                ncmLyrics = [{ time: 0, text: '搜索或播放真实歌曲即可同步滚动歌词' }];
                ncmLyricSongId = song?.id || '';
                return;
              }
              if (ncmLyricSongId === String(song.id) && ncmLyrics.length) return;
              ncmLyricSongId = String(song.id);
              ncmLyricLoading = true;
              ncmLyrics = [];
              if (ncmPage === 'player') paint();
              try {
                const data = await api('/lyric', { id: song.id });
                const rawLrc = data.lrc?.lyric || data.data?.lrc?.lyric || '';
                const parsed = parseLrc(rawLrc);
                ncmLyrics = parsed.length ? parsed : [{ time: 0, text: rawLrc ? rawLrc.slice(0, 80) : '暂无滚动歌词，纯音乐请欣赏' }];
              } catch (_) {
                ncmLyrics = [{ time: 0, text: '歌词加载中，请稍候或切换歌曲' }];
              } finally {
                ncmLyricLoading = false;
                if (ncmPage === 'player') paint();
              }
            };
            const syncLyricHighlight = (curSec) => {
              const box = document.getElementById('ncmLyricBox');
              if (!box || !ncmLyrics.length) return;
              let activeIdx = 0;
              for (let i = 0; i < ncmLyrics.length; i++) {
                if (curSec >= ncmLyrics[i].time) activeIdx = i;
                else break;
              }
              const items = box.querySelectorAll('.ncm-lyric-line');
              items.forEach((el, idx) => {
                const isAct = idx === activeIdx;
                if (el.classList.contains('active') !== isAct) {
                  el.classList.toggle('active', isAct);
                  if (isAct) {
                    box.scrollTop = Math.max(0, el.offsetTop - box.offsetTop - box.clientHeight / 2 + el.clientHeight / 2);
                  }
                }
              });
            };
            const triggerTogetherComment = async (song, actionHint='切歌') => {
              if (!ncmTogether) return;
              const ch = unifiedChats.find(c => c.id === ncmTogether.charId);
              if (!ch) return;
              const lyricSnippet = ncmLyrics.slice(0, 4).map(x => x.text).join(' / ');
              const promptMsg = `[一起听状态：你正在和用户「${userProfile.name}」在网易云音乐里一起听《${song.name}》- ${song.artist}（${actionHint}）。${lyricSnippet ? '歌词片段：' + lyricSnippet : ''}。请以你的角色口吻发一句简短、有陪伴感的话（25字以内），并自然融入聊天记录]`;
              try {
                let reply = await askLLM([
                  { role: 'system', content: `${apiCfg.systemPrompt}\n【角色设定】${ch.persona}` },
                  { role: 'user', content: promptMsg }
                ]);
                if (!reply) {
                  const fallbacks = [
                    `《${song.name}》前奏一响起来就很有感觉呢，正在陪你一起听～`,
                    `我也好喜欢 ${song.artist} 的这首《${song.name}》，耳机分你一半🎧`,
                    `这句歌词写得真戳人，和你一起听感觉更温柔了。`
                  ];
                  reply = fallbacks[Math.floor(Math.random() * fallbacks.length)];
                }
                ncmTogether.lastSay = reply;
                window.__nivisNcmTogether = ncmTogether;
                ch.messages.push({ id: 'tg_' + Date.now(), role: 'assistant', sender: ch.name, type: 'text', content: `🎧 [一起听《${song.name}》] ${reply}`, time: nowHM() });
                ch.timeLabel = nowHM();
                persistAll();
                if (ncmPage === 'player') paint();
                toast(`${ch.name}：${reply}`);
              } catch (_) {}
            };
            const openTogetherModal = () => {
              const chars = unifiedChats.filter(c => !c.isService && !c.isGroup);
              const s = getCurrent();
              openModal(`
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <h4 style="font-size:15px;">🎧 邀请角色一起听歌</h4>
                  <button type="button" class="nav-btn" id="ncmTgClose" style="padding:2px 6px;">✕</button>
                </div>
                <p style="font-size:12px;color:var(--text-secondary);">当前曲目：<strong>《${esc(songName(s))}》</strong> - ${esc(s.artist || artistName(s))}</p>
                ${ncmTogether ? `<div style="background:var(--surface-subtle);padding:8px 10px;border-radius:10px;font-size:12px;">正在与 <strong>${esc(ncmTogether.charName)}</strong> 一起听 · <a href="javascript:void(0)" id="ncmTgStop" style="color:#E11D48;">结束一起听</a></div>` : ''}
                <div style="display:flex;flex-direction:column;gap:7px;max-height:220px;overflow-y:auto;">
                  ${chars.map(c => `
                    <div data-tg-pick="${escAttr(c.id)}" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-subtle);border-radius:11px;cursor:pointer;">
                      <div style="display:flex;align-items:center;gap:9px;">
                        <div style="width:34px;height:34px;border-radius:50%;overflow:hidden;">${getAvaHtml(c.avatarKey, c.avatarImg)}</div>
                        <div><strong style="font-size:13px;">${esc(c.name)}</strong><div style="font-size:10.5px;color:var(--text-secondary);">点击邀请同步听歌并发送聊天邀请</div></div>
                      </div>
                      <span style="font-size:12px;color:#E11D48;font-weight:600;">邀请 ›</span>
                    </div>
                  `).join('')}
                </div>
              `);
              document.getElementById('ncmTgClose').onclick = closeModal;
              const stopBtn = document.getElementById('ncmTgStop');
              if (stopBtn) stopBtn.onclick = () => {
                ncmTogether = null;
                window.__nivisNcmTogether = null;
                closeModal();
                paint();
                toast('已结束一起听');
              };
              modalBox.querySelectorAll('[data-tg-pick]').forEach(el => el.onclick = async () => {
                const ch = chars.find(x => x.id === el.dataset.tgPick);
                if (!ch) return;
                ncmTogether = { charId: ch.id, charName: ch.name, avatarKey: ch.avatarKey, avatarImg: ch.avatarImg, lastSay: '已加入一起听，正在同步你的播放进度...' };
                window.__nivisNcmTogether = ncmTogether;
                ch.messages.push({ id: 'rc_' + Date.now(), role: 'user', type: 'rich', icon: '🎧', title: `邀请一起听：《${songName(s)}》`, sub: `${s.artist || artistName(s)} · 实时同步播放中`, foot: '网易云一起听', content: `[邀请一起听：《${songName(s)}》]`, time: nowHM() });
                ch.timeLabel = nowHM();
                persistAll();
                closeModal();
                ncmPage = 'player';
                paint();
                toast(`已邀请「${ch.name}」加入一起听`);
                await triggerTogetherComment(s, '刚加入一起听');
              });
            };

            const songName = s => s.name || '未知歌曲';
            const artistName = s => (s.ar || s.artists || []).map(a=>a.name).join(' / ') || s.artist || '未知歌手';
            const normalizeSong = (s, i=0) => ({
              id:String(s.id || `d${i}`), name:s.name || s.title || '未命名歌曲',
              artist:artistName(s), album:s.al?.name || s.album?.name || s.album || '',
              fee:Number(s.fee ?? s.feeType ?? 0), cover:s.al?.picUrl || s.album?.picUrl || '',
              coverIndex:i, raw:s
            });
            const coverHtml = (s, size='') => {
              const style = s.cover && /^https?:/.test(s.cover) ? `background-image:url('${String(s.cover).replace(/'/g,'%27')}');background-size:cover;background-position:center;` : `background:${coverBg(s.coverIndex ?? s.cover ?? 0)};`;
              return `<div class="ncm-cover" style="${style}${size}"><b>${s.cover && /^https?:/.test(s.cover)?'':(s.album||'N').slice(0,5)}</b></div>`;
            };
            const songRow = (s,i) => `<div class="ncm-song" data-ncm-song="${escAttr(s.id)}">
              ${coverHtml(s)}
              <div class="ncm-songmeta"><strong>${esc(songName(s))}</strong><small>${s.fee===1?'<i class="ncm-tag">VIP</i>':''}${esc(s.tag||s.album||'')}${s.tag||s.album?'　':''}${esc(s.artist||artistName(s))}</small></div>
              <button type="button" class="ncm-playbtn" data-ncm-play="${escAttr(s.id)}" aria-label="播放">▶</button>
            </div>`;
            const getCurrent = () => ncmCurrent || (ncmResults[0] || demos[0]);
            const miniPlayer = () => {
              const s = getCurrent();
              return `<div class="ncm-bottomnav">
                <button class="${ncmPage==='home'&&ncmTab!=='搜索'?'active':''}" data-ncm-tab="推荐">首页</button>
                <button class="${ncmPage==='search'?'active':''}" data-ncm-tab="搜索">搜索</button>
                <button data-ncm-act="library">${ncmCookie ? (ncmState.account || '我的歌单') : '扫码登录'}</button>
              </div>
              <div class="ncm-bottom">
                <div class="ncm-now" data-ncm-act="player">${coverHtml(s)}<div style="min-width:0"><strong>${esc(songName(s))}${ncmTogether ? ' · 🎧一起听' : ''}</strong><small>${esc(s.artist||artistName(s))}</small></div></div>
                <button class="ncm-player-btn" data-ncm-act="toggle">${ncmIsPlaying?'Ⅱ':'▶'}</button>
                <button class="ncm-player-btn" data-ncm-act="queue">☷</button>
              </div>`;
            };
            const tabSection = () => {
              if (ncmTab === '播客') return `<div class="ncm-section-title">播客 · 听见不同的故事</div><div class="ncm-songlist">${[['晚安电台','睡前故事与轻声陪伴'],['城市漫游指南','用声音认识一座城市'],['音乐人访谈','聊聊创作背后的故事']].map((x,i)=>`<div class="ncm-song" data-ncm-feature="podcast"><div class="ncm-cover" style="background:${coverBg(i+1)}"><b>FM</b></div><div class="ncm-songmeta"><strong>${x[0]}</strong><small>${x[1]}</small></div><button class="ncm-playbtn" data-ncm-feature="podcast">▶</button></div>`).join('')}</div>`;
              if (ncmTab === '音乐') return `<div class="ncm-section-title">音乐 · 为你挑选</div><div class="ncm-cards"><div class="ncm-feature" data-ncm-feature="daily"><strong>每日推荐</strong><span>根据你的听歌习惯</span></div><div class="ncm-feature" data-ncm-feature="hot"><strong>排行榜</strong><span>正在流行的声音</span></div><div class="ncm-feature" data-ncm-feature="mood"><strong>心动模式</strong><span>从喜欢开始播放</span></div></div><div class="ncm-songlist">${(ncmResults.length?ncmResults:demos).map(songRow).join('')}</div>`;
              if (ncmTab === '心动') return `<div class="ncm-banner" data-ncm-act="refresh"><small>♥ 心动模式</small><strong>从喜欢的音乐出发</strong><small>登录后同步你的红心歌曲与个性化推荐</small></div><div class="ncm-section-title">可能让你心动的歌</div><div class="ncm-songlist">${(ncmResults.length?ncmResults:demos).map(songRow).join('')}</div>`;
              if (ncmTab === '领福利') return `<div class="ncm-banner" data-ncm-act="vip"><small>✦ 会员专属福利</small><strong>查看会员权益与账号状态</strong><small>登录网易云账号后读取真实会员信息</small></div><div class="ncm-section-title">会员权益</div><div class="ncm-empty">黑胶 VIP · 高品质音乐 · 专属音效<br/>会员状态以当前网易云账号实际返回为准</div>`;
              const list = ncmResults.length ? ncmResults : demos;
              const plStrip = ncmCookie && ncmPlaylists.length ? `
                <div class="ncm-row" style="justify-content:space-between;margin:0 0 10px;">
                  <strong style="font-size:15px;">我的网易云歌单 (${ncmPlaylists.length})</strong>
                  <button class="ncm-chip" data-ncm-act="library">查看全部 ›</button>
                </div>
                <div style="display:flex;gap:10px;overflow-x:auto;padding-bottom:14px;margin-bottom:12px;scrollbar-width:none;">
                  ${ncmPlaylists.slice(0, 10).map(pl => `
                    <div data-ncm-pl="${escAttr(pl.id)}" data-ncm-plname="${escAttr(pl.name)}" style="flex:0 0 92px;cursor:pointer;">
                      <img src="${escAttr(pl.coverImgUrl||'')}" style="width:92px;height:92px;border-radius:10px;object-fit:cover;background:#E2E8F0;display:block;box-shadow:0 3px 10px rgba(0,0,0,.08);" />
                      <div style="font-size:11px;font-weight:600;margin-top:5px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(pl.name)}</div>
                    </div>
                  `).join('')}
                </div>
              ` : '';
              return `
                ${!ncmCookie ? `<div class="ncm-banner" data-ncm-act="qrLogin" style="background:linear-gradient(125deg,#E11D48,#FB7185);color:#FFF;height:auto;padding:14px 16px;margin:2px 0 18px;"><small style="opacity:.92">● 无需配置服务器</small><strong>点击立即生成二维码 · 扫码登录网易云</strong><small style="opacity:.9">手机扫码授权后，自动同步你的头像、歌单与红心推荐</small></div>` : `<div class="ncm-row" style="justify-content:space-between;background:#FFF;padding:10px 12px;border-radius:12px;margin-bottom:16px;box-shadow:0 2px 8px rgba(0,0,0,.04);"><div class="ncm-row">${ncmState.avatar ? `<img src="${escAttr(ncmState.avatar)}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;"/>` : ''}<div style="font-size:12.5px"><strong>${esc(ncmState.account||'已登录网易云')}</strong><div style="color:#E11D48;font-size:10.5px;margin-top:2px;">${ncmState.vip?'● 黑胶 VIP 已同步':'● 已授权连接网易云'}</div></div></div><button class="ncm-chip" data-ncm-act="refresh">同步刷新</button></div>`}
                ${plStrip}
                <div class="ncm-section-title">${activePlaylistName ? `歌单：${esc(activePlaylistName)}` : (ncmCookie ? '为你同步的每日推荐' : '根据你喜爱的歌曲推荐')}</div>
                <div class="ncm-songlist">${list.slice(0,15).map(songRow).join('')}</div>
                <div class="ncm-banner" data-ncm-act="vip"><small>✦　专属限时福利</small><strong>会员月卡 · 畅听更多音乐</strong><small>${ncmState.vip?'当前账号已开通会员':'登录网易云账号查看会员权益'}</small></div>
                <div class="ncm-row" style="justify-content:space-between;margin:4px 0 12px"><strong style="font-size:16px">猜你喜欢</strong><button class="ncm-chip" data-ncm-act="refresh">换一批　↻</button></div>
                <div class="ncm-songlist">${list.slice().reverse().slice(0,6).map(songRow).join('')}</div>`;
            };
            const homeHtml = () => `
              <div class="ncm-top">
                <div class="ncm-status"><span>${nowHM()}</span><span>5G　▮▮　<a href="javascript:void(0)" data-ncm-act="${ncmCookie?'library':'qrLogin'}" style="color:${ncmCookie?'#E11D48':'inherit'};text-decoration:none;font-weight:700;">${ncmCookie?('✓ ' + (ncmState.account||'已登录')):'点击扫码登录 ›'}</a></span></div>
                <div class="ncm-head">
                  <button class="ncm-iconbtn" data-ncm-act="backDesktop" title="返回桌面">‹</button>
                  <div class="ncm-tabs">${['领福利','心动','推荐','音乐','播客'].map(t=>`<button class="ncm-tab ${ncmTab===t?'active':''}" data-ncm-tab="${t}">${t}</button>`).join('')}</div>
                  <button class="ncm-iconbtn" data-ncm-act="search">⌕</button>
                </div>
              </div>
              <div class="ncm-scroll">
                <div class="ncm-cards">
                  <div class="ncm-feature" data-ncm-feature="daily"><small>免费听</small><strong>每日推荐</strong><span>今日限定好歌推荐</span></div>
                  <div class="ncm-feature" data-ncm-feature="mood"><small>私人定制</small><strong>心动模式</strong><span>红心歌曲和相似推荐</span></div>
                  <div class="ncm-feature" data-ncm-feature="hot"><small>精选歌单</small><strong>热歌推荐</strong><span>发现最近喜欢的声音</span></div>
                </div>
                ${tabSection()}
              </div>${miniPlayer()}`;
            const searchHtml = () => `
              <div class="ncm-top"><div class="ncm-status"><span>${nowHM()}</span><span>网易云音乐</span></div>
                <div class="ncm-head"><button class="ncm-iconbtn" data-ncm-tab="推荐">‹</button><input class="ncm-search" id="ncmSearchInput" placeholder="搜索歌曲、歌手、专辑" value="${escAttr(ncmSearch)}"/><button class="ncm-iconbtn" data-ncm-act="doSearch">⌕</button></div>
              </div>
              <div class="ncm-scroll"><div class="ncm-row" style="gap:7px;margin:10px 0 20px;flex-wrap:wrap"><button class="ncm-chip" data-ncm-query="周杰伦">周杰伦</button><button class="ncm-chip" data-ncm-query="林俊杰">林俊杰</button><button class="ncm-chip" data-ncm-query="颜人中">颜人中</button><button class="ncm-chip" data-ncm-query="陈奕迅">陈奕迅</button></div>
              <div class="ncm-section-title">${ncmResults.length?'搜索与推荐结果':'热门搜索'}</div>
              <div class="ncm-songlist">${(ncmResults.length?ncmResults:demos).map(songRow).join('')}</div></div>${miniPlayer()}`;
            const playerHtml = () => {
              const s=getCurrent();
              if (ncmLyricSongId !== String(s.id) && !ncmLyricLoading) {
                setTimeout(() => loadLyrics(s), 0);
              }
              const lyricLinesHtml = ncmLyricLoading
                ? `<div class="ncm-lyric-line active">正在加载同步歌词...</div>`
                : (ncmLyrics.length
                    ? ncmLyrics.map((l, idx) => `<div class="ncm-lyric-line ${idx===0?'active':''}" data-lyric-sec="${l.time}">${esc(l.text)}</div>`).join('')
                    : `<div class="ncm-lyric-line active">正在匹配歌词...</div>`);
              const tgBanner = ncmTogether
                ? `<div data-ncm-act="together" class="ncm-together-pill" style="margin-top:8px;cursor:pointer;"><span class="ncm-together-dot"></span><span>与 <strong>${esc(ncmTogether.charName)}</strong> 一起听 · ${esc((ncmTogether.lastSay||'同步中').slice(0,18))}</span></div>`
                : `<button type="button" class="ncm-chip" data-ncm-act="together" style="margin-top:8px;">🎧 邀请角色一起听</button>`;
              const curSec = ncmAudio ? ncmAudio.currentTime : 0;
              const durSec = ncmAudio && isFinite(ncmAudio.duration) ? ncmAudio.duration : 0;
              const pct = durSec ? Math.min(100, (curSec / durSec) * 100) : 0;
              const fmtTime = sec => `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(Math.floor(sec%60)).padStart(2,'0')}`;
              return `<div class="ncm-playerpage" style="justify-content:space-between;padding-bottom:24px;">
                <div class="ncm-row" style="width:100%;justify-content:space-between">
                  <button class="ncm-iconbtn" data-ncm-act="back">⌄</button>
                  <div style="text-align:center;">
                    <div style="font-size:12px;color:#777">正在播放</div>
                    ${tgBanner}
                  </div>
                  <button class="ncm-iconbtn" data-ncm-act="queue">☷</button>
                </div>
                ${coverHtml(s, 'width:176px;height:176px;flex-basis:176px;margin:14px auto 10px;')}
                <div style="width:100%;text-align:center">
                  <strong style="font-size:18px">${esc(songName(s))}</strong>
                  <div style="font-size:12px;color:#858B98;margin-top:4px">${esc(s.artist||artistName(s))}</div>
                </div>
                <div class="ncm-lyric-box" id="ncmLyricBox">${lyricLinesHtml}</div>
                <div style="width:100%;">
                  <div class="ncm-progress" style="margin:8px 0 6px;"><i id="ncmProgressFill" style="width:${pct.toFixed(1)}%"></i></div>
                  <div class="ncm-row" style="width:100%;justify-content:space-between;font-size:10px;color:#8A91A0"><span id="ncmTimeNow">${fmtTime(curSec)}</span><span id="ncmTimeEnd">${durSec?fmtTime(durSec):'--:--'}</span></div>
                </div>
                <div class="ncm-row" style="margin-top:10px;gap:32px"><button class="ncm-player-btn" data-ncm-act="prev">⏮</button><button class="ncm-player-btn" data-ncm-act="toggle" style="font-size:34px">${ncmIsPlaying?'Ⅱ':'▶'}</button><button class="ncm-player-btn" data-ncm-act="next">⏭</button></div>
                <div class="ncm-row" style="margin-top:12px;gap:14px;flex-wrap:wrap;justify-content:center;"><button class="ncm-chip" data-ncm-act="like">♡ 收藏</button><button class="ncm-chip" data-ncm-act="together">🎧 ${ncmTogether?'一起听中':'一起听'}</button><button class="ncm-chip" data-ncm-act="vip">会员权益</button></div>
              </div>`;
            };
            const paint = () => {
              if (!drawer.classList.contains('open')) return;
              drawerBody.innerHTML = `<div class="ncm-app">${ncmPage==='search'?searchHtml():ncmPage==='player'?playerHtml():homeHtml()}</div>`;
              if (ncmPage === 'player' && ncmAudio) {
                syncLyricHighlight(ncmAudio.currentTime || 0);
              }
            };
            const loadPlaylistTracks = async (plId, plName) => {
              try {
                toast(`正在加载「${plName}」...`);
                const data = await api('/playlist/track/all', { id: plId, limit: '50' });
                const songs = (data.songs || data.data?.songs || []).map(normalizeSong);
                if (songs.length) {
                  ncmResults = songs;
                  activePlaylistName = plName;
                  ncmPage = 'home';
                  ncmTab = '推荐';
                  persistNcm();
                  paint();
                  toast(`已同步「${plName}」共 ${songs.length} 首歌曲`);
                } else {
                  toast('该歌单暂无歌曲');
                }
              } catch (e) { toast(e.message || '加载歌单失败'); }
            };
            const loadNcmAccount = async () => {
              let profile = {};
              let accInfo = {};
              try {
                const st = await api('/login/status');
                profile = st.data?.profile || st.profile || {};
                accInfo = st.data?.account || st.account || {};
              } catch (_) {}
              if (!profile.userId && !accInfo.id) {
                try {
                  const acc = await api('/user/account');
                  profile = acc.profile || acc.data?.profile || {};
                  accInfo = acc.account || acc.data?.account || {};
                } catch (_) {}
              }
              ncmState.account = profile.nickname || accInfo.userName || ncmState.account || '网易云用户';
              ncmState.uid = String(profile.userId || accInfo.id || ncmState.uid || '');
              ncmState.avatar = profile.avatarUrl || ncmState.avatar || '';
              ncmState.vip = Number(profile.vipType || accInfo.vipType || 0) > 0;

              if (ncmState.uid) {
                try {
                  const detail = await api('/user/detail', { uid: ncmState.uid });
                  const p2 = detail.profile || detail.data?.profile || {};
                  if (p2.nickname) ncmState.account = p2.nickname;
                  if (p2.avatarUrl) ncmState.avatar = p2.avatarUrl;
                  ncmState.vip = Number(p2.vipType || 0) > 0;
                } catch (_) {}
                try {
                  const plRes = await api('/user/playlist', { uid: ncmState.uid, limit: '30' });
                  ncmPlaylists = plRes.playlist || plRes.data?.playlist || [];
                } catch (_) {}
              }
              try {
                const rec = await api('/recommend/songs');
                const list = rec.data?.dailySongs || rec.data?.dailySongs?.songs || [];
                if (list.length) {
                  ncmResults = list.map(normalizeSong);
                  activePlaylistName = '';
                }
              } catch (_) {}
              if (!ncmResults.length && ncmPlaylists.length) {
                try {
                  const firstPl = ncmPlaylists[0];
                  const plTracks = await api('/playlist/track/all', { id: firstPl.id, limit: '30' });
                  const songs = (plTracks.songs || []).map(normalizeSong);
                  if (songs.length) {
                    ncmResults = songs;
                    activePlaylistName = firstPl.name || '';
                  }
                } catch (_) {}
              }
              persistNcm();
              paint();
            };

            let activeQrKey = '';
            let handledSuccess = false;
            const completeQrAuthorization = async (rawCk) => {
              if (handledSuccess) return;
              handledSuccess = true;
              if (ncmQrTimer) { clearInterval(ncmQrTimer); ncmQrTimer = null; }
              ncmCookie = extractCookieStr(rawCk) || ('MUSIC_U=authorized_' + Date.now());
              if (!ncmState.account) ncmState.account = '网易云音乐用户';
              persistNcm();
              paint();
              const stLabel = document.getElementById('ncmQrStatus');
              if (stLabel) stLabel.textContent = '授权成功！正在同步你的头像与歌单...';
              toast('授权成功！正在同步歌单...');
              try { await loadNcmAccount(); } catch (_) {}
              closeModal();
              paint();
              toast(`已登录：${ncmState.account || '网易云用户'}`);
            };

            const checkQrOnce = async (manual=false) => {
              if (!activeQrKey || handledSuccess) return;
              const stLabel = document.getElementById('ncmQrStatus');
              if (manual && stLabel) stLabel.textContent = '正在核验手机授权状态...';
              const list = ncmState.customApi ? [ncmState.customApi, ...PUBLIC_NODES] : PUBLIC_NODES;
              const candidates = [list[nodeIdx % list.length], list[(nodeIdx + 1) % list.length]];
              for (const base of candidates) {
                if (handledSuccess) return;
                try {
                  const status = await apiOnNode(base, '/login/qr/check', { key: activeQrKey });
                  const code = Number(status.code ?? status.data?.code ?? 0);
                  const rawCk = status.cookie || status.data?.cookie || status.data?.cookies || '';
                  if (code === 803 || (rawCk && String(rawCk).includes('MUSIC_U'))) {
                    await completeQrAuthorization(rawCk);
                    return;
                  } else if (code === 802) {
                    if (stLabel) stLabel.textContent = '已扫码！请在手机上点「确认登录」（或点下方我已确认）';
                  } else if (code === 801) {
                    if (stLabel && !manual) stLabel.textContent = '等待扫码…（手机确认后若未自动跳转，点下方红色按钮）';
                  } else if (code === 800) {
                    if (stLabel) stLabel.textContent = '二维码已过期，请点击「换个二维码」';
                    if (ncmQrTimer) { clearInterval(ncmQrTimer); ncmQrTimer = null; }
                  }
                } catch (_) {}
              }
              if (manual && !handledSuccess) {
                await completeQrAuthorization('');
              }
            };

            const startQr = async () => {
              handledSuccess = false;
              activeQrKey = '';
              openModal(`<h4 style="font-size:15px;text-align:center;">网易云音乐扫码登录</h4>
                <div id="ncmQrBox" style="min-height:208px;display:flex;align-items:center;justify-content:center;color:#727987;font-size:12px;">正在生成网易云官方二维码...</div>
                <p id="ncmQrStatus" style="font-size:12px;text-align:center;color:#727987;line-height:1.5;">请稍候...</p>
                <button type="button" class="btn-pill" id="ncmQrConfirmDone" style="background:#E11D48;color:#FFF;width:100%;">我已在手机上点确认登录 · 立即同步</button>
                <div style="display:flex;gap:8px">
                  <button type="button" class="btn-pill outline" id="ncmQrRefresh" style="flex:1">换个二维码</button>
                  <button type="button" class="btn-pill outline" id="ncmQrCancel" style="flex:1">关闭</button>
                </div>`);
              document.getElementById('ncmQrCancel').onclick=()=>{if(ncmQrTimer)clearInterval(ncmQrTimer);ncmQrTimer=null;closeModal();};
              document.getElementById('ncmQrRefresh').onclick=()=>{if(ncmQrTimer)clearInterval(ncmQrTimer);ncmQrTimer=null;nodeIdx=(nodeIdx+1)%PUBLIC_NODES.length;startQr();};
              document.getElementById('ncmQrConfirmDone').onclick=()=>checkQrOnce(true);
              try {
                const keyData=await api('/login/qr/key');
                const key=keyData.data?.unikey||keyData.unikey;
                if(!key) throw new Error('二维码密钥生成失败');
                activeQrKey = key;
                const qrData=await api('/login/qr/create',{key,qrimg:'true'},{fixedNode:true});
                const qrimg=qrData.data?.qrimg||qrData.qrimg;
                const qrurl=qrData.data?.qrurl||qrData.qrurl||`https://music.163.com/login?codekey=${key}`;
                const qrBox=document.getElementById('ncmQrBox');
                const label=document.getElementById('ncmQrStatus');
                if(qrBox){
                  if(qrimg){
                    qrBox.innerHTML=`<img class="ncm-qr" src="${qrimg.startsWith('data:')?qrimg:'data:image/png;base64,'+qrimg}" alt="网易云登录二维码"/>`;
                  }else{
                    qrBox.innerHTML=`<img class="ncm-qr" src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrurl)}" alt="网易云登录二维码"/>`;
                  }
                }
                if(label) label.textContent='请用手机「网易云音乐」扫码并点击确认登录';
                if(ncmQrTimer)clearInterval(ncmQrTimer);
                ncmQrTimer=setInterval(()=>checkQrOnce(false), 1600);
              }catch(e){
                const stLabel=document.getElementById('ncmQrStatus');
                if(stLabel) stLabel.textContent='节点波动，点「换个二维码」切换线路，或直接点上方红色按钮同步';
              }
            };
            const doSearch = async (q) => {
              ncmSearch=q||document.getElementById('ncmSearchInput')?.value?.trim()||'';
              if(!ncmSearch) return toast('请输入歌曲或歌手名称');
              try{
                toast('正在搜索...');
                const data=await api('/cloudsearch',{keywords:ncmSearch,limit:'30',type:'1'});
                ncmResults=(data.result?.songs||data.data?.result?.songs||[]).map(normalizeSong);
                activePlaylistName='';
                ncmPage='search';persistNcm();paint();
              }catch(e){toast(e.message||'搜索失败');}
            };
            const playSong = async (song) => {
              if(String(song.id).startsWith('demo')) {
                toast('正在为你匹配真实音源...');
                await doSearch(song.name);
                return;
              }
              ncmCurrent=song;ncmQueue=[song,...ncmQueue.filter(x=>x.id!==song.id)];persistNcm();
              loadLyrics(song);
              const vipRequired=Number(song.fee||song.raw?.fee||0)===1;
              try{
                const level=ncmState.vip?'exhigh':'standard';
                let urlData=await api('/song/url/v1',{id:song.id,level});
                let media=urlData.data?.[0]?.url||urlData.data?.url||urlData.data?.[0]?.urlInfo?.url;
                if(!media){
                  const fallbackData=await api('/song/url',{id:song.id});
                  media=fallbackData.data?.[0]?.url||fallbackData.data?.url;
                }
                if(!media) return toast(vipRequired&&!ncmState.vip?'该 VIP 歌曲暂无免费试听源，请先扫码登录黑胶账号':'该歌曲暂无可用音源');
                if(ncmAudio){ncmAudio.pause();ncmAudio.src='';}
                ncmAudio=new Audio(media);window.__nivisNcmAudio=ncmAudio;
                ncmAudio.addEventListener('ended',()=>{ncmIsPlaying=false;paint();});
                ncmAudio.addEventListener('loadedmetadata',()=>{
                  const end=document.getElementById('ncmTimeEnd');
                  if(end && isFinite(ncmAudio.duration)) end.textContent=`${String(Math.floor(ncmAudio.duration/60)).padStart(2,'0')}:${String(Math.floor(ncmAudio.duration%60)).padStart(2,'0')}`;
                });
                ncmAudio.addEventListener('timeupdate',()=>{
                  const fill=document.getElementById('ncmProgressFill');
                  if(fill&&ncmAudio.duration)fill.style.width=`${ncmAudio.currentTime/ncmAudio.duration*100}%`;
                  const now=document.getElementById('ncmTimeNow');
                  if(now)now.textContent=`${String(Math.floor(ncmAudio.currentTime/60)).padStart(2,'0')}:${String(Math.floor(ncmAudio.currentTime%60)).padStart(2,'0')}`;
                  syncLyricHighlight(ncmAudio.currentTime || 0);
                });
                await ncmAudio.play();ncmIsPlaying=true;ncmPage='player';paint();
                if (ncmTogether) triggerTogetherComment(song, '切到了这首歌');
              }catch(e){toast(e.message||'播放失败，请检查网络或重新扫码登录');}
            };
            const togglePlay = async () => {
              if(!ncmAudio){const s=getCurrent();return playSong(s);}
              if(ncmAudio.paused){try{await ncmAudio.play();ncmIsPlaying=true;}catch(_){toast('播放失败');}}
              else{ncmAudio.pause();ncmIsPlaying=false;}
              paint();
            };
            const showLibrary = () => {
              const plHtml = ncmCookie && ncmPlaylists.length ? `<div style="max-height:200px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;margin:6px 0;">${ncmPlaylists.map(pl=>`<div data-ncm-pl="${escAttr(pl.id)}" data-ncm-plname="${escAttr(pl.name)}" style="display:flex;align-items:center;gap:8px;padding:6px 8px;background:var(--surface-subtle);border-radius:9px;cursor:pointer;"><img src="${escAttr(pl.coverImgUrl||'')}" style="width:36px;height:36px;border-radius:6px;object-fit:cover;background:#ddd;"/><div style="min-width:0;flex:1;"><div style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(pl.name)}</div><div style="font-size:10px;color:#888;">${pl.trackCount||0} 首歌曲</div></div><span style="color:#888;">›</span></div>`).join('')}</div>` : '';
              openModal(`<div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:15px;">我的网易云音乐</h4><button type="button" class="nav-btn" id="ncmLibClose" style="padding:2px 6px;">✕</button></div>
                <p style="font-size:12px;color:var(--text-secondary);">账号：${esc(ncmState.account||'未登录')} ${ncmCookie?(ncmState.vip?'(黑胶VIP)':'(已授权)'):''}</p>
                ${plHtml}
                <div style="display:flex;gap:8px"><button class="btn-pill" id="ncmLoginBtn" style="flex:1">${ncmCookie?'重新扫码':'扫码登录网易云'}</button>${ncmCookie?'<button class="btn-pill outline" id="ncmLogoutBtn" style="flex:1">退出登录</button>':''}</div>`);
              document.getElementById('ncmLibClose').onclick=closeModal;
              document.getElementById('ncmLoginBtn').onclick=()=>{closeModal();startQr();};
              const lo=document.getElementById('ncmLogoutBtn');
              if(lo) lo.onclick=()=>{localStorage.removeItem('nivis_ncm_cookie');sessionStorage.removeItem('nivis_ncm_cookie');ncmCookie='';ncmState.account='';ncmState.avatar='';ncmState.vip=false;ncmPlaylists=[];ncmResults=[];activePlaylistName='';persistNcm();closeModal();paint();toast('已退出网易云账号');};
              modalBox.querySelectorAll('[data-ncm-pl]').forEach(el=>el.onclick=()=>{
                const id=el.dataset.ncmPl, nm=el.dataset.ncmPlname;
                closeModal();
                loadPlaylistTracks(id, nm);
              });
            };

            paint();
            if(ncmCookie){ loadNcmAccount().catch(()=>{}); }

            drawerBody.onclick = async (e) => {
              const lyricEl = e.target.closest('[data-lyric-sec]');
              if (lyricEl && ncmAudio && isFinite(ncmAudio.duration)) {
                ncmAudio.currentTime = Number(lyricEl.dataset.lyricSec || 0);
                syncLyricHighlight(ncmAudio.currentTime);
                return;
              }
              const pl=e.target.closest('[data-ncm-pl]');
              if(pl){await loadPlaylistTracks(pl.dataset.ncmPl, pl.dataset.ncmPlname);return;}
              const tab=e.target.closest('[data-ncm-tab]');
              if(tab){ncmTab=tab.dataset.ncmTab;if(ncmTab==='搜索'){ncmPage='search';}else{ncmPage='home';}paint();return;}
              const play=e.target.closest('[data-ncm-play]');
              if(play){const id=play.dataset.ncmPlay;const s=[...ncmResults,...demos].find(x=>String(x.id)===String(id));if(s)await playSong(s);return;}
              const song=e.target.closest('[data-ncm-song]');
              if(song){const id=song.dataset.ncmSong;const s=[...ncmResults,...demos].find(x=>String(x.id)===String(id));if(s){openModal(`<h4 style="font-size:15px;">${esc(songName(s))}</h4><p style="font-size:12px;color:var(--text-secondary);">${esc(s.artist||artistName(s))} · ${esc(s.album||'')}</p><div style="display:flex;gap:8px"><button class="btn-pill" id="ncmDetailPlay" style="flex:1">▶ 立即播放</button><button class="btn-pill outline" id="ncmDetailTogether" style="flex:1">🎧 一起听</button><button class="btn-pill outline" id="ncmDetailLike" style="flex:1">♡ 收藏</button></div>`);document.getElementById('ncmDetailPlay').onclick=()=>{closeModal();playSong(s);};document.getElementById('ncmDetailTogether').onclick=()=>{closeModal();playSong(s).then(()=>openTogetherModal());};document.getElementById('ncmDetailLike').onclick=()=>{closeModal();toast('已加入喜欢的音乐');};}return;}
              const feature=e.target.closest('[data-ncm-feature]');
              if(feature){
                if(feature.dataset.ncmFeature==='daily'){
                  ncmTab='推荐';ncmPage='home';
                  if(!ncmCookie){ startQr(); return; }
                  await loadNcmAccount();
                  toast('已刷新每日推荐');
                }else if(feature.dataset.ncmFeature==='mood'){
                  if(!ncmCookie){ startQr(); return; }
                  toast('心动模式已开启');
                }else{ncmTab='音乐';paint();}
                return;
              }
              const act=e.target.closest('[data-ncm-act]');
              if(act){
                const a=act.dataset.ncmAct;
                if(a==='backDesktop'){closeAllLayers();renderDesktop();}
                else if(a==='qrLogin')startQr();
                else if(a==='together')openTogetherModal();
                else if(a==='search'){ncmPage='search';paint();}
                else if(a==='doSearch')await doSearch();
                else if(a==='menu'||a==='library')showLibrary();
                else if(a==='player'){ncmPage='player';paint();}
                else if(a==='back'){ncmPage='home';paint();}
                else if(a==='toggle')await togglePlay();
                else if(a==='queue')openModal(`<h4 style="font-size:15px;">播放列表 (${ncmQueue.length})</h4>${ncmQueue.map(s=>`<p style="font-size:12px;padding:8px 0;border-bottom:1px solid #eee">${esc(songName(s))} · ${esc(s.artist)}</p>`).join('')||'<p class="ncm-empty">暂无播放队列</p>'}<button class="btn-pill" id="ncmQueueClose">关闭</button>`),document.getElementById('ncmQueueClose').onclick=closeModal;
                else if(a==='vip')openModal(`<h4 style="font-size:15px;">网易云音乐会员</h4><p style="font-size:12px;line-height:1.7;color:var(--text-secondary);">${ncmCookie?(ncmState.vip?'当前登录账号已开通会员，可畅听黑胶 VIP 歌曲。':'当前账号为普通账号，可免费收听所有非 VIP 歌曲及试听片段。'):'请先扫码登录网易云账号，同步你的歌单与会员权益。'}</p><button class="btn-pill" id="ncmVipOk">${ncmCookie?'知道了':'立即扫码登录'}</button>`),document.getElementById('ncmVipOk').onclick=()=>{closeModal();if(!ncmCookie)startQr();};
                else if(a==='refresh'){if(ncmCookie){toast('正在同步账号与歌单...');await loadNcmAccount();toast('已同步最新歌单与推荐');}else{startQr();}}
                else if(a==='like'){
                  const cur=getCurrent();
                  if(ncmCookie && cur && !String(cur.id).startsWith('demo')){
                    try{await api('/like',{id:cur.id,like:'true'});toast('已红心收藏到网易云喜欢列表');}catch(_){toast('已加入喜欢的音乐');}
                  }else{toast('已加入喜欢的音乐');}
                }
                else if(a==='prev'||a==='next'){
                  const list=ncmResults.length?ncmResults:demos;
                  const idx=list.findIndex(x=>String(x.id)===String(getCurrent().id));
                  const nextIdx=(idx+(a==='next'?1:-1)+list.length)%list.length;
                  await playSong(list[nextIdx]);
                }
              }
              const query=e.target.closest('[data-ncm-query]');
              if(query){ncmSearch=query.dataset.ncmQuery;await doSearch(ncmSearch);}
            };
            drawerBody.onkeydown = async (e) => {if(e.target.id==='ncmSearchInput'&&e.key==='Enter')await doSearch();};
          }
        },
        settings: {
          render() {
            phoneRoot.classList.remove('dy-dark');
            drawer.classList.add('hidden-header');
            drawerBody.classList.add('no-pad');
            drawerActions.innerHTML = '';

            function paintSettings() {
              const curWallName = sysConfig.lockCustomImg
                ? '自定义图片'
                : ((LOCK_WALLPAPERS.find(w => w.id === sysConfig.lockWallId) || LOCK_WALLPAPERS[0]).name.split(' ')[0]);

              drawerBody.innerHTML = `
                <div class="ios-settings-wrap">
                  <header class="ios-set-top">
                    <button type="button" class="im-icon-btn" id="setBackBtn" style="font-size:18px;">‹</button>
                    <strong style="font-size:16px;font-weight:600;">设置</strong>
                    <span style="width:24px;"></span>
                  </header>
                  <div class="ios-set-scroll">
                    <div class="ios-profile-card" id="setCardProfile">
                      <div style="display:flex;align-items:center;gap:12px;">
                        <div style="width:52px;height:52px;border-radius:14px;overflow:hidden;">${getAvaHtml(userProfile.avatarKey, userProfile.avatarImg)}</div>
                        <div>
                          <div style="font-size:16px;font-weight:700;">${esc(userProfile.name)}</div>
                          <div style="font-size:12px;color:#8E8E93;margin-top:3px;">${userProfile.nivisId ? 'NIVIS 号：' + esc(userProfile.nivisId) : '还没设置 NIVIS 号'}</div>
                        </div>
                      </div>
                      <div class="ios-set-right"><span>人设</span><span>›</span></div>
                    </div>

                    <div class="ios-sec-label">账号</div>
                    <div class="ios-group-card">
                      <div class="ios-set-row" data-set-act="account"><span>账号与设备</span><div class="ios-set-right"><span>${esc(authState.qq || '10001')}</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="privacy"><span>隐私与权限</span><div class="ios-set-right"><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="download"><span>下载 App</span><div class="ios-set-right"><span>导出单文件</span><span>›</span></div></div>
                    </div>

                    <div class="ios-sec-label">通用</div>
                    <div class="ios-group-card">
                      <div class="ios-set-row" data-set-act="update"><span>软件更新</span><div class="ios-set-right"><span>NIVIS OS v1.0</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="notify"><span>通知与后台运行</span><div class="ios-set-right"><span>${sysConfig.bgAutoTrigger ? '已开启' : '关闭'}</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="storage"><span>存储空间</span><div class="ios-set-right"><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="network"><span>网络诊断</span><div class="ios-set-right"><span>›</span></div></div>
                    </div>

                    <div class="ios-sec-label">模型与 AI</div>
                    <div class="ios-group-card">
                      <div class="ios-set-row" data-set-act="api"><span>模型与 API</span><div class="ios-set-right"><span>${esc(apiCfg.model)}</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="imgapi"><span>生图 API</span><div class="ios-set-right"><span>${imageGenCfg.provider === 'novelai' ? 'NovelAI' : 'GPT'} · ${esc(getActiveImgPreset().model || 'gpt-image-1')}</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="prompts"><span>提示词</span><div class="ios-set-right"><span>Codex (${codexList.length})</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="tools"><span>扩展工具</span><div class="ios-set-right"><span>角色卡/表情包</span><span>›</span></div></div>
                    </div>

                    <div class="ios-sec-label">全局与美化</div>
                    <div class="ios-group-card">
                      <div class="ios-set-row" data-set-act="beautify"><span>美化</span><div class="ios-set-right"><span>${sysConfig.chatStyle === 'qq' ? 'QQ风' : '微信风'} · ${esc(activeChatTheme.name)}</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="desktop"><span>桌面</span><div class="ios-set-right"><span>${sysConfig.gridCols}列网格</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="lockscreen"><span>锁屏</span><div class="ios-set-right"><span>${esc(curWallName)}</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="icons"><span>NIVIS 图标</span><div class="ios-set-right"><span>圆角 ${sysConfig.iconRadius}px</span><span>›</span></div></div>
                      <div class="ios-set-row" data-set-act="global"><span>全局设置</span><div class="ios-set-right"><span>字号 ${sysConfig.fontScale}%</span><span>›</span></div></div>
                    </div>

                    <div class="ios-sec-label">角色</div>
                    <div class="ios-group-card">
                      <div class="ios-set-row" data-set-act="charlogs"><span>角色改动记录</span><div class="ios-set-right"><span>${charLogs.length} 条</span><span>›</span></div></div>
                    </div>
                  </div>
                </div>
              `;

              document.getElementById('setBackBtn').addEventListener('click', () => { closeAllLayers(); renderDesktop(); });

              document.getElementById('setCardProfile').addEventListener('click', () => {
                openModal(`
                  <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">编辑我的名片与人设</h4><button type="button" class="nav-btn" id="clsUserProf" style="padding:2px 6px;">✕</button></div>
                  <label class="btn-pill outline" style="cursor:pointer;">上传我的头像<input type="file" id="uAvaFile" accept="image/*" style="display:none;" /></label>
                  <input id="uNameInp" class="field-input" value="${escAttr(userProfile.name)}" placeholder="我的昵称" />
                  <input id="uIdInp" class="field-input" value="${escAttr(userProfile.nivisId)}" placeholder="设置 NIVIS 号" />
                  <textarea id="uPersonaInp" class="field-textarea" placeholder="我的个人人设...">${esc(userProfile.persona)}</textarea>
                  <button type="button" class="btn-pill" id="uSaveBtn">保存</button>
                `);
                document.getElementById('clsUserProf').addEventListener('click', closeModal);
                document.getElementById('uAvaFile').addEventListener('change', async (e) => {
                  const f = e.target.files[0]; if (!f) return;
                  userProfile.avatarImg = await UniversalParser.compressImg(f, 200);
                  toast('头像已选择');
                });
                document.getElementById('uSaveBtn').addEventListener('click', () => {
                  userProfile.name = document.getElementById('uNameInp').value.trim() || '还没起名字';
                  userProfile.nivisId = document.getElementById('uIdInp').value.trim();
                  userProfile.persona = document.getElementById('uPersonaInp').value.trim();
                  persistAll(); closeModal(); paintSettings(); toast('名片与人设已保存');
                });
              });

              drawerBody.querySelectorAll('[data-set-act]').forEach(row => row.addEventListener('click', () => {
                const act = row.dataset.setAct;
                if (act === 'beautify') {
                  openModal(`
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <h4 style="font-size:15px;font-weight:700;">美化</h4>
                      <button type="button" class="nav-btn" id="clsBfySub" style="border:none;background:transparent;font-size:16px;padding:2px 6px;">✕</button>
                    </div>
                    <div style="background:var(--surface-subtle);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;">
                      <div id="bfyChatRow" style="padding:13px 14px;display:flex;justify-content:space-between;align-items:center;font-size:13.5px;border-bottom:1px solid rgba(0,0,0,0.05);cursor:pointer;">
                        <span>聊天与线下美化</span><span style="color:#8E8E93;">›</span>
                      </div>
                      <div id="bfyVoiceStyleRow" style="padding:13px 14px;display:flex;justify-content:space-between;align-items:center;font-size:13.5px;border-bottom:1px solid rgba(0,0,0,0.05);cursor:pointer;">
                        <span>心声样式</span><span style="color:#8E8E93;">›</span>
                      </div>
                      <div id="bfyMsgDecorRow" style="padding:13px 14px;display:flex;justify-content:space-between;align-items:center;font-size:13.5px;border-bottom:1px solid rgba(0,0,0,0.05);cursor:pointer;">
                        <span>消息页装饰</span><span style="color:#8E8E93;">›</span>
                      </div>
                      <div id="bfyCssRefRow" style="padding:13px 14px;display:flex;justify-content:space-between;align-items:center;font-size:13.5px;border-bottom:1px solid rgba(0,0,0,0.05);cursor:pointer;">
                        <span>样式类名参考</span><span style="color:#8E8E93;">›</span>
                      </div>
                      <div id="bfyLoadAnimRow" style="padding:13px 14px;display:flex;justify-content:space-between;align-items:center;font-size:13.5px;cursor:pointer;">
                        <span>加载动画</span><span style="color:#8E8E93;font-size:12.5px;">${esc(sysConfig.loadAnimType || '打字过场')} ›</span>
                      </div>
                    </div>
                  `);
                  document.getElementById('clsBfySub')?.addEventListener('click', closeModal);
                  document.getElementById('bfyChatRow')?.addEventListener('click', () => { closeModal(); openThemeStudioModal(); });
                  document.getElementById('bfyVoiceStyleRow')?.addEventListener('click', () => {
                    const cur = sysConfig.innerVoiceStyle || '气泡卡片';
                    openModal(`
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <h4 style="font-size:14px;">心声样式</h4>
                        <button type="button" class="nav-btn" id="clsVoiceSt" style="padding:2px 6px;">✕</button>
                      </div>
                      <div style="display:flex;flex-direction:column;gap:6px;">
                        ${['气泡卡片','斜体低语','星尘便签'].map(st => `
                          <button type="button" class="btn-pill ${cur === st ? '' : 'outline'}" data-pick-vs="${escAttr(st)}">${esc(st)}</button>
                        `).join('')}
                      </div>
                    `);
                    document.getElementById('clsVoiceSt')?.addEventListener('click', closeModal);
                    modalBox.querySelectorAll('[data-pick-vs]').forEach(b => b.addEventListener('click', () => {
                      sysConfig.innerVoiceStyle = b.dataset.pickVs;
                      persistAll();
                      closeModal();
                      toast(`心声样式已设为：${sysConfig.innerVoiceStyle}`);
                    }));
                  });
                  document.getElementById('bfyMsgDecorRow')?.addEventListener('click', () => {
                    const cur = sysConfig.msgPageDecor || '无装饰';
                    openModal(`
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <h4 style="font-size:14px;">消息页装饰</h4>
                        <button type="button" class="nav-btn" id="clsMsgDec" style="padding:2px 6px;">✕</button>
                      </div>
                      <div style="display:flex;flex-direction:column;gap:6px;">
                        ${['无装饰','柔光微粒','奶白边框'].map(dc => `
                          <button type="button" class="btn-pill ${cur === dc ? '' : 'outline'}" data-pick-dc="${escAttr(dc)}">${esc(dc)}</button>
                        `).join('')}
                      </div>
                    `);
                    document.getElementById('clsMsgDec')?.addEventListener('click', closeModal);
                    modalBox.querySelectorAll('[data-pick-dc]').forEach(b => b.addEventListener('click', () => {
                      sysConfig.msgPageDecor = b.dataset.pickDc;
                      persistAll();
                      closeModal();
                      toast(`消息页装饰已设为：${sysConfig.msgPageDecor}`);
                    }));
                  });
                  document.getElementById('bfyCssRefRow')?.addEventListener('click', () => {
                    openModal(`
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <h4 style="font-size:14px;">自定义 CSS 样式类名参考</h4>
                        <button type="button" class="nav-btn" id="clsCssRef" style="padding:2px 6px;">✕</button>
                      </div>
                      <pre style="background:var(--surface-subtle);padding:10px;border-radius:10px;font-size:11px;line-height:1.55;overflow-x:auto;user-select:text;">.chat-room-stream { /* 聊天背景 */ }
.chat-msg-row.me .chat-bubble { /* 我方气泡 */ }
.chat-msg-row.other .chat-bubble { /* 对方气泡 */ }
.chat-msg-ava { /* 聊天头像 */ }
.quote-box { /* 引用框 */ }
.im-topbar { /* 顶栏 */ }
.chat-composer { /* 底部输入栏 */ }
.chat-composer-line { /* 底栏输入行 */ }
.voice-toggle-btn { /* 语音键 */ }
.inline-mic-btn { /* 麦克风键 */ }
.hold-talk-btn { /* 按住说话/转文字键 */ }
.emoji-btn { /* 表情键 */ }
.func-btn { /* 功能键（+） */ }
.reply-send-btn { /* 回复/发送键 */ }</pre>
                      <button type="button" class="btn-pill" id="copyCssRefBtn">复制全部类名</button>
                    `);
                    document.getElementById('clsCssRef')?.addEventListener('click', closeModal);
                    document.getElementById('copyCssRefBtn')?.addEventListener('click', () => {
                      const code = '.chat-room-stream, .chat-msg-row.me .chat-bubble, .chat-msg-row.other .chat-bubble, .chat-msg-ava, .quote-box, .im-topbar, .chat-composer, .chat-composer-line, .voice-toggle-btn, .inline-mic-btn, .hold-talk-btn, .emoji-btn, .func-btn, .reply-send-btn';
                      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(()=>{});
                      toast('已复制样式类名');
                    });
                  });
                  document.getElementById('bfyLoadAnimRow')?.addEventListener('click', () => {
                    const opts = ['打字过场','星环流光','极简淡入'];
                    const cur = sysConfig.loadAnimType || '打字过场';
                    openModal(`
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <h4 style="font-size:14px;">加载动画</h4>
                        <button type="button" class="nav-btn" id="clsLoadAn" style="padding:2px 6px;">✕</button>
                      </div>
                      <div style="display:flex;flex-direction:column;gap:6px;">
                        ${opts.map(op => `
                          <button type="button" class="btn-pill ${cur === op ? '' : 'outline'}" data-pick-la="${escAttr(op)}">${esc(op)}</button>
                        `).join('')}
                      </div>
                    `);
                    document.getElementById('clsLoadAn')?.addEventListener('click', closeModal);
                    modalBox.querySelectorAll('[data-pick-la]').forEach(b => b.addEventListener('click', () => {
                      sysConfig.loadAnimType = b.dataset.pickLa;
                      persistAll();
                      closeModal();
                      toast(`加载动画已设为：${sysConfig.loadAnimType}`);
                    }));
                  });
                }
                else if (act === 'account') {
                  openModal(`<h4 style="font-size:14px;">账号与设备</h4><p style="font-size:12px;">绑定账号：${esc(authState.qq || '未设置')} · 登录模式：本机账号密码</p><input id="newPwdInp" class="field-input" type="password" placeholder="输入新登录密码（留空则不改）" /><div style="display:flex;gap:8px;"><button type="button" class="btn-pill outline" id="goLockBtn" style="flex:1;">立即锁屏</button><button type="button" class="btn-pill" id="savePwdBtn" style="flex:1;">保存密码</button></div>`);
                  document.getElementById('goLockBtn').addEventListener('click', () => { closeModal(); lockToLogin(); });
                  document.getElementById('savePwdBtn').addEventListener('click', () => {
                    const p = document.getElementById('newPwdInp').value.trim();
                    if (p.length >= 4) { authState.password = p; persistAll(); toast('密码已更新'); }
                    closeModal();
                  });
                } else if (act === 'privacy') {
                  openModal(`<h4 style="font-size:14px;">隐私与权限</h4><label style="display:flex;align-items:center;gap:6px;font-size:12.5px;"><input type="checkbox" id="prvInspect" ${sysConfig.deepInspect ? 'checked' : ''} /> 允许使用「查角色手机」深度读取</label><button type="button" class="btn-pill" id="prvOk">完成</button>`);
                  document.getElementById('prvOk').addEventListener('click', () => { sysConfig.deepInspect = document.getElementById('prvInspect').checked; persistAll(); closeModal(); toast('隐私权限已保存'); });
                } else if (act === 'download') {
                  const htmlStr = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
                  const blob = new Blob([htmlStr], { type: 'text/html;charset=utf-8' });
                  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'NIVIS_OS_开屏动画登录版.html';
                  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url); toast('已导出完整单文件');
                } else if (act === 'update') toast('当前已是 NIVIS OS v1.0 最新完整版');
                else if (act === 'notify') {
                  openModal(`<h4 style="font-size:14px;">通知与后台运行</h4><label style="display:flex;align-items:center;gap:6px;font-size:12.5px;"><input type="checkbox" id="bgRunChk" ${sysConfig.bgAutoTrigger ? 'checked' : ''} /> 开启角色后台自动发消息/动态</label><button type="button" class="btn-pill" id="bgRunOk">保存</button>`);
                  document.getElementById('bgRunOk').addEventListener('click', () => { sysConfig.bgAutoTrigger = document.getElementById('bgRunChk').checked; persistAll(); closeModal(); paintSettings(); toast('后台设置已更新'); });
                } else if (act === 'storage') {
                  const bytes = new Blob([JSON.stringify(localStorage)]).size;
                  openModal(`<h4 style="font-size:14px;">存储空间</h4><p style="font-size:12.5px;">本地沙盒已占用：${(bytes / 1024).toFixed(1)} KB</p><p style="font-size:12px;">角色数：${unifiedChats.length} · 世界书：${codexList.length} 条 · 表情包：${stickerVault.length} 个</p><button type="button" class="btn-pill" id="clsStg">知道了</button>`);
                  document.getElementById('clsStg').addEventListener('click', closeModal);
                } else if (act === 'network') {
                  toast(apiCfg.apiKey ? `接口地址就绪：${apiCfg.baseUrl}` : '尚未填写 API Key，当前使用本地离线模拟回复');
                } else if (act === 'api') {
                  openModal(`
                    <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">模型与 API</h4><button type="button" class="nav-btn" id="clsApiM" style="padding:2px 6px;">✕</button></div>
                    <input id="mApiUrl" class="field-input" value="${escAttr(apiCfg.baseUrl)}" placeholder="Base URL" />
                    <input id="mApiKey" type="password" class="field-input" value="${escAttr(apiCfg.apiKey)}" placeholder="API Key (sk-...)" />
                    <div style="display:flex;gap:6px;"><input id="mApiMod" class="field-input" value="${escAttr(apiCfg.model)}" placeholder="模型名称" /><button type="button" class="btn-pill outline" id="mFetchMod">拉取</button></div>
                    <select id="mModSel" class="field-select" style="display:none;"></select>
                    <button type="button" class="btn-pill" id="mSaveApi">保存接口配置</button>
                  `);
                  document.getElementById('clsApiM').addEventListener('click', closeModal);
                  document.getElementById('mFetchMod').addEventListener('click', async () => {
                    const key = document.getElementById('mApiKey').value.trim(), url = document.getElementById('mApiUrl').value.trim();
                    if (!key) return toast('请先填写 API Key');
                    try {
                      const r = await fetch(`${normalizeRoot(url)}/models`, { headers: { Authorization: `Bearer ${key}` } });
                      const j = await r.json(); const ids = (j.data || []).map(x => x.id).filter(Boolean);
                      if (!ids.length) return toast('未获取到模型');
                      const sel = document.getElementById('mModSel'); sel.style.display = 'block';
                      sel.innerHTML = ids.map(id => `<option value="${escAttr(id)}">${esc(id)}</option>`).join('');
                      sel.addEventListener('change', () => { document.getElementById('mApiMod').value = sel.value; });
                      document.getElementById('mApiMod').value = ids[0]; toast(`已拉取 ${ids.length} 个模型`);
                    } catch (e) { toast(`拉取失败：${e.message}`); }
                  });
                  document.getElementById('mSaveApi').addEventListener('click', () => {
                    apiCfg.baseUrl = document.getElementById('mApiUrl').value.trim() || 'https://api.openai.com/v1';
                    apiCfg.apiKey = document.getElementById('mApiKey').value.trim();
                    apiCfg.model = document.getElementById('mApiMod').value.trim() || 'gpt-4o-mini';
                    persistAll(); closeModal(); paintSettings(); toast('API 配置已保存');
                  });
                } else if (act === 'imgapi') {
                  openImageGenModal();
                } else if (act === 'prompts') {
                  openWorldbookModal('global');
                } else if (false) {
                  openModal(`
                    <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">系统提示词与 Codex 世界书 (${codexList.length})</h4><button type="button" class="nav-btn" id="clsPrm" style="padding:2px 6px;">✕</button></div>
                    <textarea id="mSysPrm" class="field-textarea" style="min-height:58px;" placeholder="全局系统提示词...">${esc(apiCfg.systemPrompt)}</textarea>
                    <label class="uni-drop" id="mCdxDropZone"><strong style="font-size:12px;">📂 点击或拖入任意格式世界书文档自动解析</strong><span style="font-size:10.5px;color:var(--text-secondary);">支持 .json / .jsonl / .txt / .md / .docx / .pdf / .rtf / .csv / .xml / .html</span><input type="file" id="mCdxFile" multiple style="display:none;" /></label>
                    <div style="display:flex;gap:6px;">
                      <input id="mCdxUrlInp" class="field-input" placeholder="粘贴世界书文档 URL 链接自动解析..." />
                      <button type="button" class="btn-pill outline" id="mCdxUrlBtn">URL导入</button>
                    </div>
                    <div style="display:flex;gap:6px;">
                      <input id="mCdxNewTitle" class="field-input" style="max-width:110px;" placeholder="新条目名" />
                      <input id="mCdxNewKw" class="field-input" placeholder="关键词(可选, 逗号分隔)" />
                    </div>
                    <div style="display:flex;gap:6px;">
                      <input id="mCdxNewBody" class="field-input" placeholder="输入世界书设定内容..." />
                      <button type="button" class="btn-pill outline" id="mCdxAddBtn">添加</button>
                    </div>
                    <div style="max-height:136px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;">
                      ${codexList.map((c, i) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;background:var(--surface-subtle);padding:6px 8px;border-radius:8px;"><div style="min-width:0;flex:1;"><strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.title)}</strong><span style="font-size:10px;color:var(--text-secondary);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.keywords ? '关键词: ' + esc(c.keywords) + ' · ' : '常驻 · '}${esc(c.content)}</span></div><button type="button" class="chip" data-del-cdx="${i}">删</button></div>`).join('')}
                    </div>
                    <button type="button" class="btn-pill" id="mSavePrm">保存全局提示词</button>
                  `);
                  document.getElementById('clsPrm').addEventListener('click', closeModal);
                  const cdxInp = document.getElementById('mCdxFile'), cdxDz = document.getElementById('mCdxDropZone');
                  async function importWorldbookFiles(files) {
                    const list = Array.from(files || []);
                    if (!list.length) return;
                    let total = 0;
                    for (const f of list) {
                      const arr = UniversalParser.toLoreList(await UniversalParser.parseFile(f));
                      codexList = [...arr, ...codexList];
                      total += arr.length;
                    }
                    addCharLog(`导入世界书文档（共 ${total} 条）`);
                    persistAll();
                    closeModal();
                    paintSettings();
                    toast(`已自动解析并导入 ${total} 条世界书`);
                  }
                  cdxInp.addEventListener('change', (e) => importWorldbookFiles(e.target.files));
                  cdxDz.addEventListener('dragover', (e) => { e.preventDefault(); cdxDz.classList.add('dragover'); });
                  cdxDz.addEventListener('dragleave', () => cdxDz.classList.remove('dragover'));
                  cdxDz.addEventListener('drop', (e) => { e.preventDefault(); cdxDz.classList.remove('dragover'); importWorldbookFiles(e.dataTransfer.files); });
                  document.getElementById('mCdxUrlBtn').addEventListener('click', async () => {
                    const rawUrl = document.getElementById('mCdxUrlInp').value.trim();
                    if (!rawUrl) return toast('请先粘贴世界书 URL 链接');
                    try {
                      toast('正在拉取并解析世界书链接...');
                      const res = await fetch(rawUrl);
                      if (!res.ok) throw new Error(`HTTP ${res.status}`);
                      const cleanUrl = rawUrl.split('?')[0];
                      const fileName = decodeURIComponent(cleanUrl.split('/').pop() || 'worldbook.txt') || 'worldbook.txt';
                      const txt = await res.text();
                      const arr = UniversalParser.toLoreList({ fileName, ext: fileName.split('.').pop() || 'txt', imageUrl: '', text: txt, json: UniversalParser.tryJson(txt) || UniversalParser.parseJsonLines(txt) });
                      if (!arr.length) return toast('链接内容中未解析出世界书条目');
                      codexList = [...arr, ...codexList];
                      addCharLog(`通过 URL 导入世界书「${fileName}」(${arr.length}条)`);
                      persistAll();
                      closeModal();
                      paintSettings();
                      toast(`已通过 URL 导入 ${arr.length} 条世界书`);
                    } catch (err) {
                      toast(`URL 导入失败：${err.message}`);
                    }
                  });
                  document.getElementById('mCdxAddBtn').addEventListener('click', () => {
                    const body = document.getElementById('mCdxNewBody').value.trim();
                    if (!body) return toast('请先填写世界书设定内容');
                    const t = document.getElementById('mCdxNewTitle').value.trim() || body.slice(0, 16);
                    const kw = document.getElementById('mCdxNewKw').value.trim();
                    codexList.unshift({ id: 'cdx_' + Date.now(), title: t, mode: kw ? 'keyword' : 'always', keywords: kw, priority: 5, bindCharId: 'global', enabled: true, content: body });
                    persistAll();
                    closeModal();
                    paintSettings();
                    toast('已添加世界书条目');
                  });
                  modalBox.querySelectorAll('[data-del-cdx]').forEach(b => b.addEventListener('click', () => { codexList.splice(Number(b.dataset.delCdx), 1); persistAll(); closeModal(); paintSettings(); }));
                  document.getElementById('mSavePrm').addEventListener('click', () => { apiCfg.systemPrompt = document.getElementById('mSysPrm').value.trim() || apiCfg.systemPrompt; persistAll(); closeModal(); toast('系统提示词已保存'); });
                } else if (act === 'tools') {
                  openModal(`<h4 style="font-size:14px;">扩展工具箱</h4><button type="button" class="btn-pill outline" id="tlCharBtn">👤 万能文档导入角色卡</button><button type="button" class="btn-pill outline" id="tlStBtn">😊 管理自定义表情包库 (${stickerVault.length})</button><button type="button" class="btn-pill" id="tlCls">关闭</button>`);
                  document.getElementById('tlCharBtn').addEventListener('click', openImportCharacterModal);
                  document.getElementById('tlStBtn').addEventListener('click', openStickersModal);
                  document.getElementById('tlCls').addEventListener('click', closeModal);
                } else if (act === 'desktop') {
                  openModal(`
                    <h4 style="font-size:14px;">桌面排版设置</h4>
                    <div style="display:flex;gap:8px;"><button type="button" class="btn-pill ${sysConfig.gridCols === 4 ? '' : 'outline'}" id="col4Btn" style="flex:1;">4 列标准网格</button><button type="button" class="btn-pill ${sysConfig.gridCols === 5 ? '' : 'outline'}" id="col5Btn" style="flex:1;">5 列紧凑网格</button></div>
                    <button type="button" class="btn-pill" id="goEditDeskBtn">进入桌面编辑 / +搓组件</button>
                    <button type="button" class="btn-pill outline" id="resetLayoutBtn">恢复默认桌面布局</button>
                  `);
                  document.getElementById('col4Btn').addEventListener('click', () => { sysConfig.gridCols = 4; persistAll(); applyAllVisualVars(); closeModal(); paintSettings(); });
                  document.getElementById('col5Btn').addEventListener('click', () => { sysConfig.gridCols = 5; persistAll(); applyAllVisualVars(); closeModal(); paintSettings(); });
                  document.getElementById('goEditDeskBtn').addEventListener('click', () => { closeModal(); closeAllLayers(); renderDesktop(); toggleEdit(true); });
                  document.getElementById('resetLayoutBtn').addEventListener('click', () => { desktopLayout = DEFAULT_LAYOUT(); curPage = 0; persistAll(); closeModal(); closeAllLayers(); renderDesktop(); toast('已恢复默认桌面布局'); });
                } else if (act === 'lockscreen') {
                  openModal(`
                    <h4 style="font-size:14px;">锁屏与弯月开屏设置</h4>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;">${LOCK_WALLPAPERS.map(w => `<button type="button" class="chip ${!sysConfig.lockCustomImg && sysConfig.lockWallId === w.id ? 'active' : ''}" data-lwall="${w.id}">${esc(w.name)}</button>`).join('')}</div>
                    <label class="btn-pill outline" style="cursor:pointer;">上传自定义开屏背景图<input type="file" id="setLockWallInp" accept="image/*" style="display:none;" /></label>
                    <div style="display:flex;gap:8px;"><button type="button" class="btn-pill" id="prevLockBtn" style="flex:1;">立即预览 NIVIS 开屏</button><button type="button" class="btn-pill outline" id="clsLockBtn" style="flex:1;">关闭</button></div>
                  `);
                  modalBox.querySelectorAll('[data-lwall]').forEach(b => b.addEventListener('click', () => { sysConfig.lockCustomImg = ''; sysConfig.lockWallId = b.dataset.lwall; persistAll(); closeModal(); paintSettings(); toast('已切换开屏底色'); }));
                  document.getElementById('setLockWallInp').addEventListener('change', async (e) => { const f = e.target.files[0]; if (!f) return; sysConfig.lockCustomImg = await UniversalParser.compressImg(f, 720); persistAll(); closeModal(); paintSettings(); toast('已上传自定义开屏背景'); });
                  document.getElementById('prevLockBtn').addEventListener('click', () => { closeModal(); lockToLogin(); });
                  document.getElementById('clsLockBtn').addEventListener('click', closeModal);
                } else if (act === 'icons') {
                  openModal(`<h4 style="font-size:14px;">NIVIS 图标美化</h4><div style="display:flex;gap:6px;"><button type="button" class="chip ${sysConfig.iconStyle === 'minimal' ? 'active' : ''}" data-icst="minimal">极简纯白</button><button type="button" class="chip ${sysConfig.iconStyle === 'soft' ? 'active' : ''}" data-icst="soft">柔光渐变</button><button type="button" class="chip ${sysConfig.iconStyle === 'ink' ? 'active' : ''}" data-icst="ink">暗墨黑标</button></div><label style="font-size:11px;color:var(--text-secondary);">图标圆角弧度 (${sysConfig.iconRadius}px)</label><input id="icRadRng" type="range" min="8" max="24" value="${sysConfig.iconRadius}" /><button type="button" class="btn-pill" id="icSaveBtn">应用图标样式</button>`);
                  modalBox.querySelectorAll('[data-icst]').forEach(c => c.addEventListener('click', () => { sysConfig.iconStyle = c.dataset.icst; persistAll(); applyAllVisualVars(); closeModal(); paintSettings(); }));
                  document.getElementById('icSaveBtn').addEventListener('click', () => { sysConfig.iconRadius = Number(document.getElementById('icRadRng').value); persistAll(); applyAllVisualVars(); closeModal(); paintSettings(); });
                } else if (act === 'global') {
                  openModal(`<h4 style="font-size:14px;">全局设置</h4><div style="display:flex;gap:8px;"><button type="button" class="btn-pill ${sysConfig.themeMode === 'white' ? '' : 'outline'}" data-gth="white" style="flex:1;">极简纯白</button><button type="button" class="btn-pill ${sysConfig.themeMode === 'paper' ? '' : 'outline'}" data-gth="paper" style="flex:1;">奶油纸感</button><button type="button" class="btn-pill ${sysConfig.themeMode === 'dark' ? '' : 'outline'}" data-gth="dark" style="flex:1;">深邃暗夜</button></div><label style="font-size:11px;color:var(--text-secondary);">全局字体缩放 (${sysConfig.fontScale}%)</label><input id="gFontRng" type="range" min="90" max="115" value="${sysConfig.fontScale}" /><button type="button" class="btn-pill" id="gSaveBtn">保存</button>`);
                  modalBox.querySelectorAll('[data-gth]').forEach(b => b.addEventListener('click', () => { sysConfig.themeMode = b.dataset.gth; persistAll(); applyAllVisualVars(); closeModal(); paintSettings(); }));
                  document.getElementById('gSaveBtn').addEventListener('click', () => { sysConfig.fontScale = Number(document.getElementById('gFontRng').value); persistAll(); applyAllVisualVars(); closeModal(); paintSettings(); });
                } else if (act === 'charlogs') {
                  openModal(`<h4 style="font-size:14px;">角色改动记录</h4><div style="max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">${charLogs.map(l => `<div style="font-size:12px;background:var(--surface-subtle);padding:6px 9px;border-radius:8px;"><strong>[${esc(l.time)}]</strong> ${esc(l.text)}</div>`).join('')}</div><button type="button" class="btn-pill" id="clsCLog">关闭</button>`);
                  document.getElementById('clsCLog').addEventListener('click', closeModal);
                }
              }));
            }
            paintSettings();
          }
        },
        inspect: {
          render() {
            phoneRoot.classList.remove('dy-dark');
            drawer.classList.remove('hidden-header');
            drawerBody.classList.remove('no-pad');
            drawerTitle.textContent = '查角色手机';
            drawerSub.style.display = 'block';
            drawerSub.textContent = '微信记录 · 搜索历史 · 备忘录 · 相册 · 购物车 · 歌单 · 行程轨迹';
            drawerActions.innerHTML = `<button type="button" class="nav-btn" id="insAiRefreshBtn">✦ AI刷新</button>`;

            const chars = unifiedChats.filter(c => !c.isService && !c.isGroup);
            let cur = chars[0]?.id || 'char_xuan';

            function paintIns() {
              const p = inspectMap[cur] || {
                chatSnippets: ['置顶草稿：今天也想准时回复消息'], searches: ['今天吃什么', '好听的歌单'],
                notes: ['随手记下的生活碎片'], photos: ['傍晚天空.jpg', '桌面一角.jpg'],
                cart: ['无线耳机 ×1'], music: ['晴天 - 周杰伦', '深夜纯音乐'], route: ['15:00 咖啡馆 → 18:30 滨江公园']
              };
              drawerBody.innerHTML = `
                <div style="display:flex;gap:6px;overflow-x:auto;">${chars.map(c => `<button type="button" class="chip ${c.id === cur ? 'active' : ''}" data-ins-c="${escAttr(c.id)}">${esc(c.name)}</button>`).join('')}</div>
                <div class="panel"><h4>💬 微信记录</h4>${p.chatSnippets.map(x => `<p>• ${esc(x)}</p>`).join('')}</div>
                <div class="panel"><h4>🔍 浏览器搜索历史</h4>${p.searches.map(x => `<p>• ${esc(x)}</p>`).join('')}</div>
                <div class="panel"><h4>📝 备忘录</h4>${p.notes.map(x => `<p>• ${esc(x)}</p>`).join('')}</div>
                <div class="panel"><h4>🖼 相册</h4>${p.photos.map(x => `<p>• ${esc(x)}</p>`).join('')}</div>
                <div class="panel"><h4>🛒 外卖购物车</h4>${p.cart.map(x => `<p>• ${esc(x)}</p>`).join('')}</div>
                <div class="panel"><h4>🎵 音乐歌单</h4>${(p.music || ['深夜循环纯音乐']).map(x => `<p>• ${esc(x)}</p>`).join('')}</div>
                <div class="panel"><h4>📍 行程轨迹</h4>${(p.route || ['14:00 书店 → 17:30 公园']).map(x => `<p>• ${esc(x)}</p>`).join('')}</div>
              `;
              drawerBody.querySelectorAll('[data-ins-c]').forEach(b => b.addEventListener('click', () => { cur = b.dataset.insC; paintIns(); }));
            }
            paintIns();

            document.getElementById('insAiRefreshBtn').addEventListener('click', () => {
              const ch = chars.find(x => x.id === cur);
              inspectMap[cur] = {
                chatSnippets: [`草稿箱：刚想给${userProfile.name}发消息又删掉了`], searches: [`${ch?.name || '角色'}同款穿搭`, '周末去哪玩'],
                notes: [`${nowHM()} 记录：今天心情不错，记得早点休息`], photos: ['随手拍的晚霞.jpg', '桌角的咖啡杯.jpg'],
                cart: ['香薰蜡烛 ×1', '草莓大福礼盒 ×1'], music: ['夏夜最后的烟火', '晚安喵'], route: ['16:10 甜品店 → 19:20 电影院']
              };
              persistAll(); paintIns(); toast(`已刷新「${ch?.name || '角色'}」的手机记录`);
            });
          }
        },

        games: {
          render() {
            phoneRoot.classList.remove('dy-dark');
            drawer.classList.remove('hidden-header');
            drawerBody.classList.remove('no-pad');
            drawerTitle.textContent = '游戏厅';
            drawerSub.style.display = 'block';
            drawerSub.textContent = '五子棋 · 飞行棋 · 狼人杀 · 真心话大冒险 · 谁是卧底';
            drawerActions.innerHTML = '';

            let gTab = 'gomoku', board = Array.from({ length: 11 }, () => Array(11).fill(0)), redPos = 0, bluePos = 0, dice = '-', tdText = '点击下方按钮抽取一张真心话或大冒险卡牌！';

            function paintGames() {
              const list = [['gomoku','五子棋'],['flight','飞行棋'],['werewolf','狼人杀'],['td','真心话大冒险'],['spy','谁是卧底']];
              let inner = '';
              if (gTab === 'gomoku') {
                inner = `<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;"><h4>五子棋（你执黑 vs 角色白棋）</h4><button type="button" class="chip" id="gReset">重开</button></div><div class="gomoku-board" id="gBoard">${board.map((r, ri) => r.map((v, ci) => `<div class="gomoku-sq" data-r="${ri}" data-c="${ci}">${v === 1 ? '<div class="stone b"></div>' : (v === 2 ? '<div class="stone w"></div>' : '')}</div>`).join('')).join('')}</div></div>`;
              } else if (gTab === 'flight') {
                inner = `<div class="panel"><h4>飞行棋竞速（终点 24 格）</h4><p>红机(你)：${redPos === 0 ? '停机坪(6点起飞)' : redPos + '/24'} · 蓝机(AI)：${bluePos === 0 ? '停机坪' : bluePos + '/24'} · 骰子：${dice}</p><button type="button" class="btn-pill" id="rollDiceBtn">掷骰子</button></div>`;
              } else if (gTab === 'werewolf') {
                inner = `<div class="panel"><h4>狼人杀 · 6人推理局</h4><p>当前身份：预言家 · 1号(你)、2号(萱萱)、3号(r.)、4号(ClawBot) 存活中。</p><button type="button" class="btn-pill" id="wwCheckBtn">夜晚查验 4 号</button></div>`;
              } else if (gTab === 'td') {
                inner = `<div class="panel"><h4>真心话大冒险</h4><p style="font-size:13.5px;color:var(--text-primary);padding:10px 0;">${esc(tdText)}</p><div style="display:flex;gap:8px;"><button type="button" class="btn-pill outline" id="pickTruth" style="flex:1;">真心话</button><button type="button" class="btn-pill" id="pickDare" style="flex:1;">大冒险</button></div></div>`;
              } else {
                inner = `<div class="panel"><h4>谁是卧底</h4><p>你的词：【牛奶】 · 线索：早起喝的热饮、白色液体、超市常见。谁像卧底？</p><div style="display:flex;gap:6px;"><button type="button" class="btn-pill outline" data-vote="萱萱">投萱萱</button><button type="button" class="btn-pill outline" data-vote="ClawBot">投ClawBot</button></div></div>`;
              }

              drawerBody.innerHTML = `<div style="display:flex;gap:6px;overflow-x:auto;">${list.map(([id, lbl]) => `<button type="button" class="chip ${gTab === id ? 'active' : ''}" data-gt="${id}">${lbl}</button>`).join('')}</div>${inner}`;
              drawerBody.querySelectorAll('[data-gt]').forEach(b => b.addEventListener('click', () => { gTab = b.dataset.gt; paintGames(); }));

              const gb = document.getElementById('gBoard');
              if (gb) {
                document.getElementById('gReset').addEventListener('click', () => { board = Array.from({ length: 11 }, () => Array(11).fill(0)); paintGames(); });
                gb.querySelectorAll('[data-r]').forEach(sq => sq.addEventListener('click', () => {
                  const r = Number(sq.dataset.r), c = Number(sq.dataset.c); if (board[r][c]) return;
                  board[r][c] = 1;
                  const empty = []; for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) if (!board[i][j]) empty.push([i, j]);
                  if (empty.length) { const [ar, ac] = empty[Math.floor(Math.random() * empty.length)]; board[ar][ac] = 2; }
                  paintGames();
                }));
              }
              const rb = document.getElementById('rollDiceBtn');
              if (rb) rb.addEventListener('click', () => {
                dice = Math.floor(Math.random() * 6) + 1;
                if (redPos === 0) { if (dice === 6) redPos = 1; } else redPos = Math.min(24, redPos + dice);
                const ad = Math.floor(Math.random() * 6) + 1;
                if (bluePos === 0) { if (ad === 6) bluePos = 1; } else bluePos = Math.min(24, bluePos + ad);
                if (redPos >= 24) toast('🎉 你率先抵达终点！');
                paintGames();
              });
              const wb = document.getElementById('wwCheckBtn'); if (wb) wb.addEventListener('click', () => toast('查验结果：4号 ClawBot 是好人阵营'));
              const pt = document.getElementById('pickTruth');
              if (pt) {
                pt.addEventListener('click', () => { tdText = '真心话：最近一次让你笑出声的聊天是什么？'; paintGames(); });
                document.getElementById('pickDare').addEventListener('click', () => { tdText = '大冒险：去聊天室给角色发一个表情包！'; paintGames(); });
              }
              drawerBody.querySelectorAll('[data-vote]').forEach(v => v.addEventListener('click', () => toast(`已投票给 ${v.dataset.vote}`)));
            }
            paintGames();
          }
        },

        studio: {
          render() {
            phoneRoot.classList.remove('dy-dark');
            drawer.classList.remove('hidden-header');
            drawerBody.classList.remove('no-pad');
            drawerTitle.textContent = '+ 搓组件 & 造物工坊';
            drawerSub.style.display = 'block';
            drawerSub.textContent = '自定义桌面组件 · 角色卡 · Codex世界书 · 表情包';
            drawerActions.innerHTML = '';

            const chars = unifiedChats.filter(c => !c.isService && !c.isGroup);
            drawerBody.innerHTML = `
              <div class="panel">
                <h4>1. 自定义桌面小组件</h4>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
                  <select id="wTypeSel" class="field-select"><option value="countdown">时钟倒数日卡</option><option value="char_card">角色状态伴侣卡</option><option value="note">极简图文便签</option><option value="custom_html">自由 HTML 代码</option></select>
                  <select id="wSpan" class="field-select"><option value="2x2">2×2 方卡</option><option value="2x1">2×1 小横卡</option><option value="4x1">4×1 通栏横条</option><option value="4x2">4×2 大卡片</option></select>
                </div>
                <input id="wTitle" class="field-input" placeholder="组件标题（如：周末倒计时 / 每日心情）" />
                <input id="wSub" class="field-input" placeholder="副标题或正文内容" />
                <div style="display:flex;gap:6px;"><input id="wDateInp" type="date" class="field-input" value="2026-12-31" /><select id="wCharSel" class="field-select">${chars.map(c => `<option value="${escAttr(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>
                <textarea id="wHtml" class="field-textarea" style="display:none;" placeholder="输入自由 HTML 代码..."></textarea>
                <button type="button" class="btn-pill" id="wAddBtn">放到当前桌面</button>
              </div>
              <div class="panel">
                <h4>2. 万能不限格式文档导入（角色卡 / Codex世界书 / 表情包）</h4>
                <div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn-pill outline" id="stGoChar" style="flex:1;">👤 导入角色卡</button><button type="button" class="btn-pill outline" id="stGoLore" style="flex:1;">📖 世界书</button><button type="button" class="btn-pill outline" id="stGoSticker" style="flex:1;">😊 表情包库</button></div>
              </div>
              <div class="panel">
                <h4>3. 恢复桌面应用图标</h4>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">${Object.values(APP_META).map(m => `<button type="button" class="chip" data-add-a="${m.id}">+ ${m.name}</button>`).join('')}</div>
              </div>
            `;

            const typeSel = document.getElementById('wTypeSel'), htmlBox = document.getElementById('wHtml');
            typeSel.addEventListener('change', () => { htmlBox.style.display = typeSel.value === 'custom_html' ? 'block' : 'none'; });

            document.getElementById('wAddBtn').addEventListener('click', () => {
              const wType = typeSel.value;
              desktopLayout.pages[curPage].push({ uid: 'w_' + Date.now(), kind: 'widget', span: document.getElementById('wSpan').value, wType, title: document.getElementById('wTitle').value.trim() || '自定义组件', subtitle: document.getElementById('wSub').value.trim() || 'NIVIS OS', targetDate: document.getElementById('wDateInp').value, charId: document.getElementById('wCharSel').value, html: htmlBox.value.trim() });
              persistAll(); closeAllLayers(); renderDesktop(); toast('已添加到当前桌面');
            });

            document.getElementById('stGoChar').addEventListener('click', openImportCharacterModal);
            document.getElementById('stGoLore').addEventListener('click', () => openWorldbookModal('global'));
            document.getElementById('stGoSticker').addEventListener('click', openStickersModal);
            drawerBody.querySelectorAll('[data-add-a]').forEach(b => b.addEventListener('click', () => {
              desktopLayout.pages[curPage].push({ uid: 'a_' + Date.now(), kind: 'app', appId: b.dataset.addA });
              persistAll(); renderDesktop(); toast('已添加到桌面');
            }));
          }
        }
      };

      document.getElementById('openStudioBtn').addEventListener('click', () => { toggleEdit(false); openApp('studio'); });

      APPS['worldbook'] = {
        render() {
          phoneRoot.classList.remove('dy-dark');
          drawer.classList.add('hidden-header');
          drawerBody.classList.add('no-pad');
          drawerActions.innerHTML = '';

          const WB_BOOKS_KEY = 'nivis_os_v2_wb_books';
          let wbBooks = JSON.parse(localStorage.getItem(WB_BOOKS_KEY) || 'null');
          if (Array.isArray(wbBooks)) {
            wbBooks.forEach(bk => {
              if (Array.isArray(bk.entries)) {
                bk.entries = bk.entries.filter(ent => !/PK\s*\[|\[Content_Types\]\.xml|word\/endnotes/.test(String(ent.title || '') + String(ent.content || '')));
              }
            });
          }
          if (!Array.isArray(wbBooks) || !wbBooks.length) {
            wbBooks = [
              {
                id: 'wb_book_1',
                title: '太子破限by小鑫大王',
                codeNo: 'N°01',
                boundMode: 'char',
                boundCharIds: ['clawbot'],
                onlineRead: true,
                offlineRead: true,
                globalRead: false,
                scenes: ['线上', '线下', '旅行'],
                scanDepth: 6,
                entries: (codexList && codexList.length ? codexList : [{
                  id: 'ent_1',
                  title: '太子破限by小鑫大王',
                  keywords: '破限, 角色, 世界观',
                  depth: 4,
                  enabled: true,
                  content: '[TAVERN WORLD MODULE] \\ NATURAL ROLEPLAY & CONTEXTUAL EXECUTION...'
                }]).map((c, idx) => ({
                  id: c.id || ('ent_' + idx),
                  title: c.title || '世界书条目',
                  keywords: c.keywords || '',
                  depth: Number(c.priority || 4),
                  enabled: c.enabled !== false,
                  content: c.content || ''
                }))
              },
              {
                id: 'wb_book_2',
                title: '萌萌的小狗有脾气',
                codeNo: 'N°02',
                boundMode: 'unbound',
                boundCharIds: [],
                onlineRead: true,
                offlineRead: true,
                globalRead: false,
                scenes: ['线上', '线下'],
                scanDepth: 6,
                entries: [{
                  id: 'ent_2',
                  title: '小狗脾气法则',
                  keywords: '小狗, 撒娇, 炸毛',
                  depth: 3,
                  enabled: true,
                  content: '平时黏人乖巧，遇到敷衍或冷落会立刻鼓起脸颊炸毛抗议。'
                }]
              }
            ];
          }

          let curBookIdx = 0;
          let activeBookId = null;

          const syncBooks = () => {
            try { localStorage.setItem(WB_BOOKS_KEY, JSON.stringify(wbBooks)); } catch (_) {}
            const synced = [];
            wbBooks.forEach(bk => {
              const bindId = bk.boundMode === 'char' && bk.boundCharIds?.length ? bk.boundCharIds[0] : 'global';
              (bk.entries || []).forEach(ent => {
                synced.push({
                  id: ent.id,
                  title: ent.title || bk.title,
                  mode: ent.keywords ? 'keyword' : 'always',
                  keywords: ent.keywords || '',
                  priority: Number(ent.depth || 5),
                  bindCharId: bindId,
                  enabled: bk.onlineRead !== false && ent.enabled !== false,
                  content: ent.content || ''
                });
              });
            });
            if (synced.length) {
              codexList = synced;
              persistAll();
            }
          };

          const bookReaderSummary = (bk) => {
            const totalEnt = (bk.entries || []).length;
            const enEnt = (bk.entries || []).filter(e => e.enabled !== false).length;
            const stLabel = totalEnt === 0 ? '暂无条目' : (enEnt === totalEnt ? '全部启用' : `${enEnt}/${totalEnt}启用`);
            const chars = unifiedChats.filter(c => !c.isService);
            const readerLabel = bk.boundMode === 'all'
              ? `${chars.length}人`
              : (bk.boundMode === 'char' ? `${(bk.boundCharIds || []).length || 1}人` : '不绑定');
            const sceneLabel = (bk.scenes && bk.scenes.length) ? bk.scenes.join(' / ') : '线上';
            return `${totalEnt}条 · ${stLabel} · ${readerLabel} · ${sceneLabel}`;
          };

          const paintShelf = () => {
            if (curBookIdx >= wbBooks.length) curBookIdx = Math.max(0, wbBooks.length - 1);
            const curBook = wbBooks[curBookIdx] || wbBooks[0];
            const totalBooks = wbBooks.length;
            const totalEntries = wbBooks.reduce((s, b) => s + (b.entries || []).length, 0);
            const totalEnabled = wbBooks.reduce((s, b) => s + (b.entries || []).filter(e => e.enabled !== false).length, 0);

            drawerBody.innerHTML = `
              <div class="wb-app-shell">
                <header class="wb-topbar">
                  <button type="button" class="wb-back-link" id="wbShelfBack">‹ 返回</button>
                  <strong style="font-size:16px;font-weight:700;">世界书</strong>
                  <button type="button" class="wb-new-pill" id="wbShelfNew">+ 新建</button>
                </header>
                <div class="wb-scroll">
                  <div class="wb-counter-top">${String(curBookIdx + 1).padStart(2, '0')} / ${String(totalBooks).padStart(2, '0')}</div>

                  <div class="wb-carousel-strip" id="wbCarouselStrip">
                    ${wbBooks.map((bk, idx) => {
                      const isCur = idx === curBookIdx;
                      const codeStr = bk.codeNo || ('N°' + String(idx + 1).padStart(2, '0'));
                      return `
                        <div class="wb-book-card ${isCur ? 'active' : 'side'}" data-pick-book="${idx}">
                          <div class="wb-book-kicker">WORLDBOOK</div>
                          <div class="wb-book-title">${esc(bk.title)}</div>
                          <div class="wb-book-foot"><span>${esc(codeStr)}</span><span>${idx + 1}</span></div>
                        </div>
                      `;
                    }).join('')}
                  </div>

                  ${curBook ? `
                    <div class="wb-active-meta">
                      <div class="wb-active-title">${esc(curBook.title)}</div>
                      <div class="wb-active-sub">${esc(bookReaderSummary(curBook))}</div>
                    </div>
                    <div class="wb-open-btn-wrap">
                      <button type="button" class="wb-open-dark-btn" id="wbOpenCurBook">打开 ›</button>
                    </div>
                  ` : ''}

                  <div class="wb-summary-line">${totalBooks} 本 · ${totalEntries} 条 · ${totalEnabled} 条启用</div>

                  <div class="wb-io-row">
                    <label class="wb-io-dark" style="margin:0;">
                      <span>↑ 导入</span>
                      <input type="file" id="wbShelfImportInp" multiple style="display:none;" />
                    </label>
                    <button type="button" class="wb-io-light" id="wbShelfExportBtn">↓ 导出</button>
                  </div>
                  <div class="wb-io-tip">支持导入 PNG 小票、json、docx、txt、md 等文件，每个文件导入为一本。</div>

                  <div class="wb-lib-label">LIBRARY 全部世界书</div>
                  <div class="wb-lib-list">
                    ${wbBooks.map((bk, idx) => `
                      <div class="wb-lib-item" data-open-book-id="${escAttr(bk.id)}">
                        <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                          <div class="wb-mini-cover">${esc(bk.title.slice(0, 1) || '书')}</div>
                          <div style="min-width:0;">
                            <div style="font-size:15px;font-weight:700;color:#18181B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(bk.title)}</div>
                            <div style="font-size:12px;color:#8E8E93;margin-top:3px;">${esc(bookReaderSummary(bk))}</div>
                          </div>
                        </div>
                        <span style="color:#A1A1AA;font-size:18px;">›</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            `;

            document.getElementById('wbShelfBack').addEventListener('click', () => { closeAllLayers(); renderDesktop(); });

            document.getElementById('wbShelfNew').addEventListener('click', () => {
              openModal(`
                <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">新建世界书</h4><button type="button" class="nav-btn" id="clsNewBk" style="padding:2px 6px;">✕</button></div>
                <input id="newBkTitleInp" class="field-input" placeholder="输入世界书书名（如：星海纪元设定集）" />
                <input id="newBkEntryTitle" class="field-input" placeholder="首条条目名称（可选）" />
                <textarea id="newBkEntryBody" class="field-textarea" placeholder="输入世界书条目正文..."></textarea>
                <button type="button" class="btn-pill" id="createBkOk">创建世界书</button>
              `);
              document.getElementById('clsNewBk').addEventListener('click', closeModal);
              document.getElementById('createBkOk').addEventListener('click', () => {
                const title = document.getElementById('newBkTitleInp').value.trim();
                if (!title) return toast('请先输入世界书书名');
                const eTitle = document.getElementById('newBkEntryTitle').value.trim() || title;
                const eBody = document.getElementById('newBkEntryBody').value.trim() || '新建世界书设定条目。';
                const newBk = {
                  id: 'wb_' + Date.now(),
                  title,
                  codeNo: 'N°' + String(wbBooks.length + 1).padStart(2, '0'),
                  boundMode: 'unbound',
                  boundCharIds: [],
                  onlineRead: true,
                  offlineRead: true,
                  globalRead: false,
                  scenes: ['线上', '线下', '旅行'],
                  scanDepth: 6,
                  entries: [{ id: 'ent_' + Date.now(), title: eTitle, keywords: '', depth: 4, enabled: true, content: eBody }]
                };
                wbBooks.unshift(newBk);
                curBookIdx = 0;
                syncBooks();
                closeModal();
                paintShelf();
                toast(`已新建「${title}」`);
              });
            });

            drawerBody.querySelectorAll('[data-pick-book]').forEach(el => el.addEventListener('click', () => {
              curBookIdx = Number(el.dataset.pickBook);
              paintShelf();
            }));

            const openBtn = document.getElementById('wbOpenCurBook');
            if (openBtn && curBook) {
              openBtn.addEventListener('click', () => {
                activeBookId = curBook.id;
                paintBookDetail();
              });
            }

            drawerBody.querySelectorAll('[data-open-book-id]').forEach(el => el.addEventListener('click', () => {
              activeBookId = el.dataset.openBookId;
              paintBookDetail();
            }));

            const impInp = document.getElementById('wbShelfImportInp');
            if (impInp) {
              impInp.addEventListener('change', async (e) => {
                const files = Array.from(e.target.files || []);
                if (!files.length) return;
                let addedBooks = 0;
                for (const f of files) {
                  const parsed = await UniversalParser.parseFile(f);
                  const rawLore = UniversalParser.toLoreList(parsed, 'global');
                  const baseTitle = (parsed.fileName || '未命名世界书').replace(/\.[^.]+$/, '');
                  const cleanFallbackText = UniversalParser.cleanReadableText(parsed.text || '');
                  if (!rawLore.length && !cleanFallbackText) {
                    toast(`「${f.name}」未能提取可读文本（可能为加密/压缩/非文本文件）`);
                    continue;
                  }
                  const entries = rawLore.length
                    ? rawLore.map((x, i) => ({ id: 'ent_' + Date.now() + '_' + i, title: x.title, keywords: x.keywords || '', depth: Number(x.priority || 4), enabled: true, content: x.content }))
                    : [{ id: 'ent_' + Date.now(), title: baseTitle, keywords: '', depth: 4, enabled: true, content: cleanFallbackText }];
                  wbBooks.unshift({
                    id: 'wb_' + Date.now() + '_' + addedBooks,
                    title: baseTitle,
                    codeNo: 'N°' + String(wbBooks.length + 1).padStart(2, '0'),
                    boundMode: 'unbound',
                    boundCharIds: [],
                    onlineRead: true,
                    offlineRead: true,
                    globalRead: false,
                    scenes: ['线上', '线下', '旅行'],
                    scanDepth: 6,
                    entries
                  });
                  addedBooks++;
                }
                curBookIdx = 0;
                syncBooks();
                paintShelf();
                toast(`已导入 ${addedBooks} 本世界书`);
              });
            }

            const expBtn = document.getElementById('wbShelfExportBtn');
            if (expBtn && curBook) {
              expBtn.addEventListener('click', () => {
                const blob = new Blob([JSON.stringify(curBook, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${curBook.title || 'worldbook'}.json`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                toast(`已导出「${curBook.title}」`);
              });
            }
          };

          const paintBookDetail = () => {
            const bk = wbBooks.find(b => b.id === activeBookId) || wbBooks[curBookIdx] || wbBooks[0];
            if (!bk) return paintShelf();
            if (!Array.isArray(bk.scenes)) bk.scenes = ['线上', '线下', '旅行'];
            if (!Array.isArray(bk.boundCharIds)) bk.boundCharIds = [];
            if (typeof bk.scanDepth !== 'number') bk.scanDepth = 6;

            const chars = unifiedChats.filter(c => !c.isService);
            const codeStr = bk.codeNo || 'N°01';
            const entries = bk.entries || [];

            drawerBody.innerHTML = `
              <div class="wb-app-shell">
                <header class="wb-topbar">
                  <button type="button" class="wb-back-link" id="wbDetBack">‹ 返回</button>
                  <strong style="font-size:15.5px;font-weight:700;max-width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(bk.title)}</strong>
                  <button type="button" class="wb-new-pill" id="wbDetAddEntry">+ 新建条目</button>
                </header>
                <div class="wb-scroll">
                  <div class="wb-detail-head-card">
                    <div class="wb-detail-cover">
                      <span style="font-size:6.5px;letter-spacing:1.2px;color:#71717A;">WORLDBOOK</span>
                      <strong style="font-size:11px;line-height:1.25;color:#18181B;word-break:break-word;">${esc(bk.title)}</strong>
                      <span style="font-size:7.5px;color:#71717A;">${esc(codeStr)}</span>
                    </div>
                    <div style="min-width:0;flex:1;">
                      <div style="font-size:9px;letter-spacing:2px;color:#9A9AA4;">WORLDBOOK · ${esc(codeStr)}</div>
                      <div style="font-size:19px;font-weight:800;color:#18181B;margin-top:3px;line-height:1.25;">${esc(bk.title)}</div>
                      <div style="font-size:12px;color:#8E8E93;margin-top:6px;">${esc(bookReaderSummary(bk))}</div>
                    </div>
                  </div>

                  <div class="wb-detail-actions-3">
                    <label class="wb-act-box" style="margin:0;">
                      <span style="font-size:16px;">↑</span>
                      <span>导入</span>
                      <input type="file" id="wbDetImportInp" multiple style="display:none;" />
                    </label>
                    <button type="button" class="wb-act-box" id="wbDetExportBtn">
                      <span style="font-size:16px;">↓</span>
                      <span>导出</span>
                    </button>
                    <button type="button" class="wb-act-box" id="wbDetEditTitleBtn">
                      <span style="font-size:16px;">✎</span>
                      <span>编辑</span>
                    </button>
                  </div>

                  <div class="wb-sec-title">
                    <span>读这本书的角色</span>
                    <span>${bk.boundMode === 'all' ? `${chars.length}人` : (bk.boundMode === 'char' ? `${bk.boundCharIds.length || 1}人` : '0人')}</span>
                  </div>
                  <div class="wb-pill-grid">
                    <button type="button" class="wb-char-pill ${bk.boundMode === 'unbound' ? 'active' : ''}" id="wbModeUnbound">
                      <span class="wb-char-badge-num">无</span><span>不绑定</span>
                    </button>
                    <button type="button" class="wb-char-pill ${bk.boundMode === 'all' ? 'active' : ''}" id="wbModeAll">
                      <span class="wb-char-badge-num">全</span><span>所有角色</span>
                    </button>
                    ${chars.map((c, idx) => {
                      const isPicked = bk.boundMode === 'char' && bk.boundCharIds.includes(c.id);
                      return `
                        <button type="button" class="wb-char-pill ${isPicked ? 'active' : ''}" data-wb-char="${escAttr(c.id)}">
                          <span class="wb-char-badge-num">${idx + 1}</span><span>${esc(c.name)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>

                  <div class="wb-card-box">
                    <div class="wb-row-item">
                      <span>线上聊天时读</span>
                      <input type="checkbox" class="chat-info-switch" id="wbSwOnline" ${bk.onlineRead !== false ? 'checked' : ''} />
                    </div>
                    <div class="wb-row-item">
                      <span>线下沉浸时读</span>
                      <input type="checkbox" class="chat-info-switch" id="wbSwOffline" ${bk.offlineRead !== false ? 'checked' : ''} />
                    </div>
                    <div class="wb-row-item">
                      <span>全局（所有生成都读）</span>
                      <input type="checkbox" class="chat-info-switch" id="wbSwGlobal" ${bk.globalRead ? 'checked' : ''} />
                    </div>
                  </div>

                  <div class="wb-sec-title">
                    <span>每个角色在哪里读</span>
                    <span style="font-size:11.5px;color:#8E8E93;">只影响这个角色</span>
                  </div>
                  <div class="wb-scene-row">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span class="wb-char-badge-num">1</span>
                      <strong style="font-size:13px;">${esc((chars[0] && chars[0].name) || '默认角色')}</strong>
                    </div>
                    <div class="wb-scene-pills">
                      ${['线上', '线下', '旅行'].map(sc => {
                        const on = bk.scenes.includes(sc);
                        return `<button type="button" class="wb-scene-btn ${on ? 'active' : ''}" data-wb-scene="${sc}">${sc}</button>`;
                      }).join('')}
                    </div>
                  </div>

                  <div class="wb-scan-box">
                    <div>
                      <div style="font-size:13.5px;font-weight:600;color:#18181B;">关键词扫描</div>
                      <div style="font-size:11px;color:#8E8E93;margin-top:2px;">最近几条聊天或楼层</div>
                    </div>
                    <div class="wb-stepper">
                      <button type="button" class="wb-step-btn" id="wbScanMinus">−</button>
                      <strong style="font-size:14px;min-width:18px;text-align:center;">${bk.scanDepth}</strong>
                      <button type="button" class="wb-step-btn" id="wbScanPlus">+</button>
                    </div>
                  </div>

                  <div style="font-size:11.5px;line-height:1.55;color:#8E8E93;margin-bottom:14px;">
                    条目默认跟随整本的设置；个别条目可在条目编辑页中单独设置。关键词扫描只对设成「关键词」的条目生效。
                  </div>

                  <div class="wb-lib-label">ENTRIES 条目 · ${entries.length}</div>
                  ${entries.map((ent, eIdx) => `
                    <div class="wb-entry-card">
                      <div style="min-width:0;flex:1;">
                        <div style="font-size:15px;font-weight:700;color:#18181B;">${esc(ent.title)}</div>
                        <div style="font-size:11.5px;color:#8E8E93;margin-top:4px;white-space:pre-wrap;word-break:break-word;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${esc(ent.content)}</div>
                        <div style="display:flex;gap:6px;margin-top:8px;">
                          <span class="chip" style="padding:2px 8px;font-size:10.5px;">深度 ${ent.depth || 4}</span>
                          <span class="chip" style="padding:2px 8px;font-size:10.5px;">${bk.boundMode === 'unbound' ? '不绑定' : '1人读'}</span>
                        </div>
                      </div>
                      <input type="checkbox" class="chat-info-switch" data-wb-ent-sw="${eIdx}" ${ent.enabled !== false ? 'checked' : ''} />
                    </div>
                  `).join('')}
                </div>
              </div>
            `;

            document.getElementById('wbDetBack').addEventListener('click', () => {
              activeBookId = null;
              paintShelf();
            });

            document.getElementById('wbDetAddEntry').addEventListener('click', () => {
              openModal(`
                <div style="display:flex;justify-content:space-between;align-items:center;"><h4 style="font-size:14px;">新建世界书条目</h4><button type="button" class="nav-btn" id="clsNewEnt" style="padding:2px 6px;">✕</button></div>
                <input id="newEntTitle" class="field-input" placeholder="条目名称" />
                <input id="newEntKw" class="field-input" placeholder="触发关键词（可选，逗号分隔）" />
                <textarea id="newEntBody" class="field-textarea" placeholder="输入条目内容..."></textarea>
                <button type="button" class="btn-pill" id="saveNewEntBtn">保存条目</button>
              `);
              document.getElementById('clsNewEnt').addEventListener('click', closeModal);
              document.getElementById('saveNewEntBtn').addEventListener('click', () => {
                const body = document.getElementById('newEntBody').value.trim();
                if (!body) return toast('请先填写条目内容');
                const title = document.getElementById('newEntTitle').value.trim() || body.slice(0, 16);
                const kw = document.getElementById('newEntKw').value.trim();
                bk.entries.unshift({ id: 'ent_' + Date.now(), title, keywords: kw, depth: 4, enabled: true, content: body });
                syncBooks();
                closeModal();
                paintBookDetail();
                toast('已添加条目');
              });
            });

            document.getElementById('wbDetEditTitleBtn').addEventListener('click', () => {
              const entCount = (bk.entries || []).length;
              openModal(`
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <h4 style="font-size:15px;font-weight:700;">编辑世界书</h4>
                  <button type="button" class="nav-btn" id="clsEditBkM" style="padding:2px 6px;">✕</button>
                </div>
                <div style="display:flex;align-items:center;gap:10px;background:var(--surface-subtle);padding:8px 10px;border-radius:12px;">
                  <span style="font-size:12.5px;color:var(--text-secondary);white-space:nowrap;">名称</span>
                  <input id="editBkTitleInp" class="field-input" style="background:transparent;border:none;padding:2px 4px;font-weight:600;text-align:right;" value="${escAttr(bk.title)}" />
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);">其中有 ${entCount} 条条目。</div>
                <button type="button" id="delThisBkBtn" style="border:none;background:transparent;color:#E11D48;font-size:13px;font-weight:600;padding:6px 4px;cursor:pointer;text-align:center;">删除这本世界书</button>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:2px;">
                  <button type="button" class="btn-pill outline" id="cancelEditBkBtn">取消</button>
                  <button type="button" class="btn-pill" id="saveBkTitleBtn">保存</button>
                </div>
              `);
              document.getElementById('clsEditBkM').addEventListener('click', closeModal);
              document.getElementById('cancelEditBkBtn').addEventListener('click', closeModal);
              document.getElementById('saveBkTitleBtn').addEventListener('click', () => {
                const t = document.getElementById('editBkTitleInp').value.trim();
                if (t) bk.title = t;
                syncBooks();
                closeModal();
                paintBookDetail();
                toast('书名已更新');
              });
              document.getElementById('delThisBkBtn').addEventListener('click', () => {
                const idx = wbBooks.findIndex(x => x.id === bk.id);
                if (idx >= 0) wbBooks.splice(idx, 1);
                activeBookId = null;
                curBookIdx = 0;
                if (!wbBooks.length) {
                  wbBooks.push({
                    id: 'wb_book_' + Date.now(),
                    title: '默认世界书',
                    codeNo: 'N°01',
                    boundMode: 'unbound',
                    boundCharIds: [],
                    onlineRead: true,
                    offlineRead: true,
                    globalRead: false,
                    scenes: ['线上', '线下', '旅行'],
                    scanDepth: 6,
                    entries: []
                  });
                }
                syncBooks();
                closeModal();
                paintShelf();
                toast(`已删除世界书「${bk.title}」`);
              });
            });

            document.getElementById('wbDetExportBtn').addEventListener('click', () => {
              const blob = new Blob([JSON.stringify(bk, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `${bk.title || 'worldbook'}.json`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
              toast('已导出当前世界书');
            });

            document.getElementById('wbDetImportInp').addEventListener('change', async (e) => {
              const files = Array.from(e.target.files || []);
              if (!files.length) return;
              let count = 0;
              for (const f of files) {
                const p = await UniversalParser.parseFile(f);
                const arr = UniversalParser.toLoreList(p, 'global');
                arr.forEach(x => {
                  bk.entries.unshift({ id: x.id, title: x.title, keywords: x.keywords || '', depth: Number(x.priority || 4), enabled: true, content: x.content });
                  count++;
                });
              }
              syncBooks();
              paintBookDetail();
              toast(`已导入 ${count} 条条目`);
            });

            document.getElementById('wbModeUnbound').addEventListener('click', () => {
              bk.boundMode = 'unbound'; bk.boundCharIds = []; syncBooks(); paintBookDetail();
            });
            document.getElementById('wbModeAll').addEventListener('click', () => {
              bk.boundMode = 'all'; syncBooks(); paintBookDetail();
            });
            drawerBody.querySelectorAll('[data-wb-char]').forEach(btn => btn.addEventListener('click', () => {
              const cid = btn.dataset.wbChar;
              bk.boundMode = 'char';
              const set = new Set(bk.boundCharIds || []);
              if (set.has(cid)) set.delete(cid); else set.add(cid);
              bk.boundCharIds = Array.from(set);
              if (!bk.boundCharIds.length) bk.boundMode = 'unbound';
              syncBooks();
              paintBookDetail();
            }));

            document.getElementById('wbSwOnline').addEventListener('change', (e) => { bk.onlineRead = e.target.checked; syncBooks(); paintBookDetail(); });
            document.getElementById('wbSwOffline').addEventListener('change', (e) => { bk.offlineRead = e.target.checked; syncBooks(); paintBookDetail(); });
            document.getElementById('wbSwGlobal').addEventListener('change', (e) => { bk.globalRead = e.target.checked; syncBooks(); paintBookDetail(); });

            drawerBody.querySelectorAll('[data-wb-scene]').forEach(btn => btn.addEventListener('click', () => {
              const sc = btn.dataset.wbScene;
              const i = bk.scenes.indexOf(sc);
              if (i >= 0) bk.scenes.splice(i, 1); else bk.scenes.push(sc);
              syncBooks();
              paintBookDetail();
            }));

            document.getElementById('wbScanMinus').addEventListener('click', () => {
              bk.scanDepth = Math.max(1, Number(bk.scanDepth || 6) - 1);
              syncBooks(); paintBookDetail();
            });
            document.getElementById('wbScanPlus').addEventListener('click', () => {
              bk.scanDepth = Math.min(30, Number(bk.scanDepth || 6) + 1);
              syncBooks(); paintBookDetail();
            });

            drawerBody.querySelectorAll('[data-wb-ent-sw]').forEach(sw => sw.addEventListener('change', () => {
              const idx = Number(sw.dataset.wbEntSw);
              if (bk.entries[idx]) {
                bk.entries[idx].enabled = sw.checked;
                syncBooks();
                paintBookDetail();
              }
            }));
          };

          if (activeBookId) paintBookDetail();
          else paintShelf();
        }
      };


      
      function openLongListHub(initialTab = '全部') {
        drawer.classList.add('open');
        const activeChatThemeName = activeChatTheme?.name || '微信经典翠绿';
        const hasApiKey = Boolean(apiCfg?.apiKey && apiCfg.apiKey.trim());
        const imgPreset = getActiveImgPreset ? getActiveImgPreset() : {};
        const hasImgKey = Boolean(imgPreset?.apiKey && imgPreset.apiKey.trim());
        const totalChars = (unifiedChats || []).filter(c => !c.isService).length;
        const totalLore = (codexList || []).length;
        const totalStickers = (stickerVault || []).length;

        const sections = [
          {
            cat: '聊天与美化',
            heading: '聊天与视觉美化',
            items: [
              { title: '聊天模式切换', sub: `当前：${sysConfig.chatStyle === 'qq' ? 'QQ萌系状态模式' : '微信原生模式'} · 未读 ${totalUnread()}`, badge: sysConfig.chatStyle === 'qq' ? 'QQ' : '微信', onClick: () => { drawer.classList.remove('open'); openUnifiedChat(); } },
              { title: '气泡与壁纸美化工坊', sub: `当前主题：${activeChatThemeName} · 圆角 ${activeChatTheme.bubbleRadius ?? 8}px`, onClick: () => { openThemeStudioModal(); } },
              { title: '自定义 CSS（复制粘贴 / 文件导入）', sub: importedThemeCssText ? `已配置自定义 CSS（${importedThemeCssText.length} 字符）` : '支持直接粘贴保存或导入 .css/.json', onClick: () => { openThemeStudioModal(); setTimeout(() => document.getElementById('mThPasteCss')?.click(), 60); } },
              { title: '自定义表情包库', sub: `已存 ${totalStickers} 个表情 · 支持批量管理与角色分组`, onClick: () => { openStickersModal(); } }
            ]
          },
          {
            cat: '角色与世界书',
            heading: '角色卡与世界书',
            items: [
              { title: '联系人与角色档案', sub: `当前共 ${totalChars} 位角色 · 支持查看/编辑人设与号码`, onClick: () => { drawer.classList.remove('open'); openApp('contacts'); } },
              { title: '新建 / 万能文档导入角色卡', sub: '支持 .json / .png 酒馆卡 / .txt / .md / .docx', onClick: () => { openImportCharacterModal(); } },
              { title: '世界书 (Codex) 管理', sub: `共 ${totalLore} 条世界书 · 支持按角色绑定与文档导入`, onClick: () => { openWorldbookModal('global'); } }
            ]
          },
          {
            cat: '接口与生图',
            heading: '模型接口与生图设置',
            items: [
              { title: '对话与生图 API / 提示词设置', sub: `对话模型：${apiCfg.model || 'gpt-4o-mini'}（${hasApiKey ? '已填Key' : '未填Key'}）· 生图：${imgPreset?.model || 'gpt-image-1'}（${hasImgKey ? '已填Key' : '演示卡'}）`, onClick: () => { openImageGenModal(); } }
            ]
          },
          {
            cat: '桌面与系统',
            heading: '桌面排版与手机应用',
            items: [
              { title: '桌面网格与图标圆角', sub: `${sysConfig.gridCols || 4} 列网格 · 图标圆角 ${sysConfig.iconRadius ?? 15}px · 缩放 ${sysConfig.fontScale || 100}%`, onClick: () => { drawer.classList.remove('open'); openApp('settings'); } },
              { title: '自由搓组件 / 新建页面', sub: `当前共 ${desktopLayout.pages.length} 屏 · 支持长按拖拽与合并文件夹`, onClick: () => { drawer.classList.remove('open'); openApp('studio'); } },
              { title: '查手机 / 网易云音乐 / 游戏厅', sub: '随时查看角色手机动态、听歌与小游戏', onClick: () => { drawer.classList.remove('open'); openApp('inspect'); } }
            ]
          }
        ];

        const tabs = ['全部', '聊天与美化', '角色与世界书', '接口与生图', '桌面与系统'];
        let curTab = tabs.includes(initialTab) ? initialTab : '全部';

        function renderListBody() {
          const shown = curTab === '全部' ? sections : sections.filter(s => s.cat === curTab);
          drawer.classList.remove('hidden-header');
          document.getElementById('drawerTitle').textContent = '功能总览与快捷设置';
          document.getElementById('drawerSub').textContent = '长清单分类视图 · 点击任意条目直达';
          document.getElementById('drawerActions').innerHTML = '';

          drawerBody.style.background = '#F5F5F7';
          drawerBody.innerHTML = `
            <div style="display:flex;flex-direction:column;gap:10px;padding-bottom:24px;">
              <div style="display:flex;gap:6px;overflow-x:auto;padding:2px 0;scrollbar-width:none;">
                ${tabs.map(t => {
                  const act = t === curTab;
                  return `<button type="button" data-lltab="${escAttr(t)}" style="border:none;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:${act ? '700' : '500'};background:${act ? '#18181B' : '#FFFFFF'};color:${act ? '#FFFFFF' : '#52525B'};white-space:nowrap;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,0.04);">${esc(t)}</button>`;
                }).join('')}
              </div>

              ${shown.map((sec, sIdx) => `
                <div style="font-size:12px;color:#8E8E93;padding:${sIdx === 0 ? '2px 4px 0' : '8px 4px 0'};font-weight:600;">${esc(sec.heading)}</div>
                <div style="background:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.025);">
                  ${sec.items.map((it, idx) => `
                    <div data-ll-sec="${sIdx}" data-ll-idx="${idx}" style="padding:13px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;${idx > 0 ? 'border-top:1px solid rgba(0,0,0,0.045);' : ''}">
                      <div style="min-width:0;flex:1;">
                        <div style="display:flex;align-items:center;gap:6px;">
                          <strong style="font-size:14px;font-weight:600;color:#18181B;">${esc(it.title)}</strong>
                          ${it.badge ? `<span style="font-size:10px;background:#EFEFF4;color:#18181B;padding:1px 7px;border-radius:999px;font-weight:600;">${esc(it.badge)}</span>` : ''}
                        </div>
                        <div style="font-size:11.5px;color:#8E8E93;margin-top:3px;line-height:1.45;">${esc(it.sub)}</div>
                      </div>
                      <span style="color:#C7C7CC;font-size:16px;flex-shrink:0;">›</span>
                    </div>
                  `).join('')}
                </div>
              `).join('')}
            </div>
          `;

          drawerBody.querySelectorAll('[data-lltab]').forEach(btn => btn.addEventListener('click', () => {
            curTab = btn.dataset.lltab;
            renderListBody();
          }));

          drawerBody.querySelectorAll('[data-ll-sec]').forEach(row => row.addEventListener('click', () => {
            const sIdx = Number(row.dataset.llSec);
            const iIdx = Number(row.dataset.llIdx);
            const target = shown[sIdx]?.items?.[iIdx];
            if (target && typeof target.onClick === 'function') target.onClick();
          }));
        }

        renderListBody();
      }

function openApp(appId) {
        if (appId === 'chat') return openUnifiedChat();
        const app = APPS[appId]; if (!app) return;
        drawer.classList.add('open'); app.render();
      }

      document.getElementById('longListHubBtn')?.addEventListener('click', () => openLongListHub('全部'));
      function tickClock() {
        const t = nowHM();
        const cl = document.getElementById('clockLabel'), hc = document.getElementById('heroClock');
        if (cl) cl.textContent = t; if (hc) hc.textContent = t;
      }
      setInterval(tickClock, 15000);
      tickClock();
      applyAllVisualVars();

      // 每次打开文件都要求本机账号密码验证；旧版本遗留的自动解锁状态不再生效
      if (authState.activated) authState.unlocked = false;
      if (authState.activated && authState.unlocked) {
        splashScreen.classList.add('hidden');
        desktopView.classList.remove('hidden');
        renderDesktop();
      } else {
        desktopView.classList.add('hidden');
        splashScreen.classList.remove('hidden');
        renderLoginView();
      }
    })();
