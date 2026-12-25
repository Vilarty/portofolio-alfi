const CHANNEL_URL = 'https://youtube.com/@alfia.n4442?si=LzJfEaSS11Cz9NdE';

    const DEFAULT_PROFILE = {
      name: 'Alfi A.N',
      handle: '@alfia.n4442',
      role: 'Video Editor • Kreatif, Edukasi & Live',
      bio: 'Arsip karya video editing, proyek kreatif, konten edukasi, serta satu live stream pilihan (Apex Legends part 2) dari channel YouTube Alfi A.N.'
    };

    const CATEGORY_META = {
      kreatif: { label: 'Kreatif & Kampanye', badge: 'bg-pink-500/20 text-pink-200 border-pink-400/30' },
      edukasi: { label: 'Edukasi & Tutorial', badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30' },
      live: { label: 'Live Stream', badge: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/30' }
    };

    const INITIAL_VIDEOS = [
      {
        id: 'i9pnfFLimGc',
        title: 'Instalasi Windows 10 dan Linux Ubuntu | Kelompok 7',
        category: 'edukasi',
        publishDate: '2026-11-30',
        durationSec: 341,
        views: 6,
        likes: 1,
        description: '',
        thumbnail: 'assets/1.jpg',
        url: 'https://www.youtube.com/watch?v=i9pnfFLimGc',
        isCustom: false
      },
      {
        id: '0bdIBdab0Nw',
        title: 'Apex Legends (part 2)',
        category: 'live',
        publishDate: '2026-09-14',
        durationSec: 6751,
        views: 25,
        likes: 4,
        description: '',
        thumbnail: 'assets/2.jpg',
        url: 'https://www.youtube.com/watch?v=0bdIBdab0Nw',
        isCustom: false
      },
      {
        id: 'CwVj3kidmjw',
        title: 'Weekend Plan at Taman Cempaka | Group 2',
        category: 'kreatif',
        publishDate: '2026-05-17',
        durationSec: 294,
        views: 36,
        likes: 2,
        description: 'Unindra Student English Assignment, 2nd Semester',
        thumbnail: 'assets/3.jpg',
        url: 'https://www.youtube.com/watch?v=CwVj3kidmjw',
        isCustom: false
      },
      {
        id: '87iaWLlo2hc',
        title: 'IMPLEMENTASI SILA 1 SAMPAI DENGAN SILA 5 - KELOMPOK 2',
        category: 'edukasi',
        publishDate: '2025-11-30',
        durationSec: 707,
        views: 106,
        likes: 6,
        description: "Implementasi Sila Pancasila – Kelompok 2\n\nVideo ini merupakan tugas implementasi sila Pancasila dari Kelompok 2 pada mata kuliah Pancasila, dengan dosen pengampu Ibu Lis Dewi Lestari, M.Pd.\n\nAnggota Kelompok 2:\n1. Faridatun Ni'mah (202533500238)\n2. Muhammad Fikri Pratama (202533500207)\n3. Bagas Saputra (202533500227)\n4. Tesalonika Laras Ayudya (202533500221)\n5. Nisrinah Salsabila (202533500202)\n6. Bi-Alfi Alrizky Nurtaza (202533500451)\n7. Astri Maulidia Nurhasanah (202533500216)\n8. Danur Rahman Ramadhan (202533500215)\n9. Nicky Abyansyah (202533500208)",
        thumbnail: 'assets/4.jpg',
        url: 'https://www.youtube.com/watch?v=87iaWLlo2hc',
        isCustom: false
      },
      {
        id: 'lGQykj6KS0E',
        title: 'THE BULLYING',
        category: 'kreatif',
        publishDate: '2024-11-25',
        durationSec: 246,
        views: 445,
        likes: 71,
        description: '',
        thumbnail: 'assets/5.jpg',
        url: 'https://www.youtube.com/watch?v=lGQykj6KS0E',
        isCustom: false
      },
      {
        id: 'DGtkHlXMQOE',
        title: 'Personal Branding',
        category: 'kreatif',
        publishDate: '2024-10-30',
        durationSec: 67,
        views: 194,
        likes: 15,
        description: '',
        thumbnail: 'assets/6.jpg',
        url: 'https://www.youtube.com/watch?v=DGtkHlXMQOE',
        isCustom: false
      },
      {
        id: 'on4kCCjoO3E',
        title: 'Perangkat Jaringan - Kelompok 1',
        category: 'edukasi',
        publishDate: '2023-01-15',
        durationSec: 161,
        views: 63,
        likes: 4,
        description: '#alightmotion #pendidikan #amv',
        thumbnail: 'assets/7.jpg',
        url: 'https://www.youtube.com/watch?v=on4kCCjoO3E',
        isCustom: false
      }
    ];

    const FALLBACK_THUMB = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="50%" stop-color="#0f172a"/><stop offset="100%" stop-color="#311042"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#g)"/>
        <circle cx="320" cy="180" r="38" fill="rgba(255,255,255,0.12)"/>
        <polygon points="308,160 308,200 344,180" fill="#22d3ee"/>
      </svg>`
    );

    let profileState = loadStorage('alfi_yt_profile', DEFAULT_PROFILE);
    let customVideos = loadStorage('alfi_yt_custom_videos', []);
    let currentFilter = 'all';
    let currentSort = 'newest';
    let searchQuery = '';
    let activeVideoId = null;

    function loadStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : (Array.isArray(fallback) ? [...fallback] : { ...fallback });
      } catch (e) {
        return Array.isArray(fallback) ? [...fallback] : { ...fallback };
      }
    }

    function saveStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {}
    }

    function getAllVideos() {
      return [...customVideos, ...INITIAL_VIDEOS];
    }

    function formatDuration(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const rem = s % 60;
      if (h > 0) {
        return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
      }
      return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    }

    function formatTotalDurationShort(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      if (h > 0) return `${h}j ${m}m`;
      return `${m}m`;
    }

    function formatTotalDurationFull(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const rem = s % 60;
      return `${h} jam ${m} menit ${rem} detik`;
    }

    function formatDateId(iso) {
      if (!iso) return 'Tanggal tidak tercatat';
      const parts = iso.split('-');
      if (parts.length !== 3) return iso;
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const mIdx = parseInt(parts[1], 10) - 1;
      return `${parseInt(parts[2], 10)} ${months[mIdx] || parts[1]} ${parts[0]}`;
    }

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[ch]));
    }

    function extractYouTubeId(url) {
      try {
        const u = new URL(url);
        if (u.hostname.includes('youtu.be')) {
          return u.pathname.replace('/', '').trim();
        }
        const v = u.searchParams.get('v');
        if (v) return v.trim();
        const m = u.pathname.match(/\/(?:embed|shorts)\/([a-zA-Z0-9_-]{6,})/);
        if (m) return m[1];
      } catch (e) {}
      return null;
    }

    function parseDurationToSeconds(str) {
      if (!str) return 0;
      const parts = str.trim().split(':').map(n => parseInt(n, 10));
      if (parts.some(isNaN)) return 0;
      if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
      if (parts.length === 2) return parts[0] * 60 + parts[1];
      return parts[0] || 0;
    }

    function applyProfile() {
      document.getElementById('nav-brand').textContent = profileState.name;
      document.getElementById('nav-handle').textContent = profileState.handle;
      document.getElementById('hero-name').textContent = profileState.name;
      document.getElementById('hero-handle').textContent = profileState.handle;
      document.getElementById('hero-role').textContent = profileState.role;
      document.getElementById('hero-bio').textContent = profileState.bio;
      document.getElementById('card-name').textContent = profileState.name;
      document.getElementById('card-handle').textContent = `youtube.com/${profileState.handle}`;
      document.getElementById('footer-name').textContent = profileState.name;
      document.getElementById('footer-handle').textContent = profileState.handle;
    }

    function updateStatsAndFeatured() {
      const all = getAllVideos();
      const totalViews = all.reduce((acc, v) => acc + (v.views || 0), 0);
      const totalLikes = all.reduce((acc, v) => acc + (v.likes || 0), 0);
      const totalSec = all.reduce((acc, v) => acc + (v.durationSec || 0), 0);

      document.getElementById('hero-stat-videos').textContent = all.length;
      document.getElementById('hero-stat-views').textContent = totalViews;
      document.getElementById('hero-stat-duration').textContent = formatTotalDurationShort(totalSec);

      document.getElementById('stat-total-videos').textContent = all.length;
      document.getElementById('stat-total-views').textContent = totalViews;
      document.getElementById('stat-total-likes').textContent = totalLikes;
      document.getElementById('stat-total-duration').textContent = formatTotalDurationShort(totalSec);
      document.getElementById('stat-total-seconds').textContent = formatTotalDurationFull(totalSec);

      const topVideo = [...all].sort((a, b) => (b.views || 0) - (a.views || 0))[0];
      if (!topVideo) return;
      const meta = CATEGORY_META[topVideo.category] || CATEGORY_META.kreatif;
      const featured = document.getElementById('featured-card');
      featured.innerHTML = `
        <div class="grid md:grid-cols-12 items-stretch">
          <div class="md:col-span-5 relative min-h-[220px] bg-zinc-900 overflow-hidden cursor-pointer" id="featured-thumb-trigger">
            <img src="${escapeHtml(topVideo.thumbnail)}" alt="${escapeHtml(topVideo.title)}" class="w-full h-full object-cover" onerror="this.src='${FALLBACK_THUMB}'" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-amber-500/90 text-zinc-950 text-[11px] font-bold inline-flex items-center gap-1">
              <i data-lucide="trophy" class="w-3 h-3"></i> Views Tertinggi
            </span>
            <span class="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/80 text-white text-xs font-mono">${formatDuration(topVideo.durationSec)}</span>
          </div>
          <div class="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div class="space-y-2.5">
              <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span class="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-500 dark:text-indigo-300">${meta.label}</span>
                <span class="text-slate-500 dark:text-zinc-400">${formatDateId(topVideo.publishDate)}</span>
              </div>
              <h3 class="text-2xl font-bold leading-tight">${escapeHtml(topVideo.title)}</h3>
              <p class="text-sm text-slate-600 dark:text-zinc-400">
                Video dengan jumlah tayangan tertinggi pada arsip channel saat ini (${topVideo.views} tayangan, ${topVideo.likes} suka).
              </p>
            </div>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <button type="button" id="featured-open-btn" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors">
                <i data-lucide="play" class="w-3.5 h-3.5"></i>
                <span>Pratinjau Video</span>
              </button>
              <a href="${escapeHtml(topVideo.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card hover:bg-slate-900/5 dark:hover:bg-white/10 text-xs font-semibold transition-colors">
                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                <span>Buka di YouTube</span>
              </a>
            </div>
          </div>
        </div>
      `;
      featured.querySelector('#featured-thumb-trigger').addEventListener('click', () => openVideoModal(topVideo.id));
      featured.querySelector('#featured-open-btn').addEventListener('click', () => openVideoModal(topVideo.id));
    }

    function getFilteredSortedVideos() {
      const q = searchQuery.trim().toLowerCase();
      let list = getAllVideos().filter(v => {
        const matchCat = currentFilter === 'all' || v.category === currentFilter;
        const matchQ = !q || v.title.toLowerCase().includes(q) || (v.description || '').toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      list.sort((a, b) => {
        if (currentSort === 'oldest') return (a.publishDate || '').localeCompare(b.publishDate || '');
        if (currentSort === 'views') return (b.views || 0) - (a.views || 0);
        if (currentSort === 'duration') return (b.durationSec || 0) - (a.durationSec || 0);
        return (b.publishDate || '').localeCompare(a.publishDate || '');
      });
      return list;
    }

    function renderVideos() {
      const grid = document.getElementById('videos-grid');
      const empty = document.getElementById('empty-state');
      const list = getFilteredSortedVideos();

      document.getElementById('showing-count').textContent = `Menampilkan ${list.length} video`;

      if (list.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }
      empty.classList.add('hidden');

      grid.innerHTML = list.map(v => {
        const meta = CATEGORY_META[v.category] || CATEGORY_META.kreatif;
        return `
          <article class="video-card glass-card rounded-3xl overflow-hidden flex flex-col justify-between group cursor-pointer transition-all hover:-translate-y-1 hover:border-indigo-500/40" data-video-id="${escapeHtml(v.id)}">
            <div>
              <div class="relative aspect-[16/9] overflow-hidden bg-zinc-900">
                <img src="${escapeHtml(v.thumbnail)}" alt="${escapeHtml(v.title)}" class="w-full h-full object-cover" loading="lazy" onerror="this.src='${FALLBACK_THUMB}'" />
                <div class="play-overlay absolute inset-0 bg-black/45 flex items-center justify-center">
                  <span class="w-12 h-12 rounded-full bg-white/90 text-zinc-950 flex items-center justify-center shadow-lg">
                    <i data-lucide="play" class="w-5 h-5 fill-current ml-0.5"></i>
                  </span>
                </div>
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg backdrop-blur-md text-[11px] font-mono border ${meta.badge}">${meta.label}</span>
                <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 text-white text-[11px] font-mono">${formatDuration(v.durationSec)}</span>
              </div>
              <div class="p-5 space-y-2">
                <p class="text-[11px] font-mono text-slate-500 dark:text-zinc-400">${formatDateId(v.publishDate)}${v.isCustom ? ' • Tambahan' : ''}</p>
                <h3 class="text-base font-bold leading-snug line-clamp-2 group-hover:text-indigo-400 transition-colors">${escapeHtml(v.title)}</h3>
              </div>
            </div>
            <div class="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-zinc-400 border-t border-slate-200/50 dark:border-zinc-800/60">
              <div class="flex items-center gap-3">
                <span class="inline-flex items-center gap-1"><i data-lucide="eye" class="w-3.5 h-3.5 text-cyan-400"></i> ${v.views}</span>
                <span class="inline-flex items-center gap-1"><i data-lucide="thumbs-up" class="w-3.5 h-3.5 text-pink-400"></i> ${v.likes}</span>
              </div>
              <span class="text-indigo-500 dark:text-indigo-400 font-semibold font-sans inline-flex items-center gap-1">
                Detail <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </span>
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('[data-video-id]').forEach(card => {
        card.addEventListener('click', () => openVideoModal(card.dataset.videoId));
      });

      if (window.lucide) lucide.createIcons();
    }

    function openVideoModal(id) {
      const video = getAllVideos().find(v => v.id === id);
      if (!video) return;
      activeVideoId = id;
      const meta = CATEGORY_META[video.category] || CATEGORY_META.kreatif;

      const media = document.getElementById('modal-media-container');
      media.innerHTML = `
        <img src="${escapeHtml(video.thumbnail)}" alt="${escapeHtml(video.title)}" class="w-full h-full object-cover" onerror="this.src='${FALLBACK_THUMB}'" />
        <button type="button" id="modal-overlay-play" class="absolute inset-0 bg-black/35 hover:bg-black/25 flex items-center justify-center transition-colors" aria-label="Putar Video">
          <span class="w-16 h-16 rounded-full bg-rose-600/95 text-white flex items-center justify-center shadow-2xl">
            <i data-lucide="play" class="w-7 h-7 fill-current ml-1"></i>
          </span>
        </button>
      `;
      media.querySelector('#modal-overlay-play').addEventListener('click', () => loadEmbedInModal(video.id));

      document.getElementById('modal-category').textContent = meta.label;
      document.getElementById('modal-duration').textContent = formatDuration(video.durationSec);
      document.getElementById('modal-date').textContent = formatDateId(video.publishDate);
      document.getElementById('modal-title').textContent = video.title;
      document.getElementById('modal-views').textContent = video.views;
      document.getElementById('modal-likes').textContent = video.likes;
      document.getElementById('modal-desc').textContent = (video.description && video.description !== '-')
        ? video.description
        : 'Tidak ada deskripsi tertulis di YouTube untuk video ini.';
      document.getElementById('modal-yt-link').href = video.url;

      const delBtn = document.getElementById('modal-delete-btn');
      if (video.isCustom) {
        delBtn.classList.remove('hidden');
      } else {
        delBtn.classList.add('hidden');
      }

      const modal = document.getElementById('video-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }

    function loadEmbedInModal(videoId) {
      const media = document.getElementById('modal-media-container');
      const ytId = extractYouTubeId(`https://www.youtube.com/watch?v=${videoId}`) || videoId;
      media.innerHTML = `<iframe class="w-full h-full" src="https://www.youtube.com/embed/${encodeURIComponent(ytId)}?autoplay=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }

    function closeVideoModal() {
      const modal = document.getElementById('video-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.getElementById('modal-media-container').innerHTML = '';
      activeVideoId = null;
    }

    function openAddModal() {
      const modal = document.getElementById('add-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeAddModal() {
      const modal = document.getElementById('add-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function openCustomizeModal() {
      document.getElementById('cfg-name').value = profileState.name;
      document.getElementById('cfg-handle').value = profileState.handle;
      document.getElementById('cfg-role').value = profileState.role;
      document.getElementById('cfg-bio').value = profileState.bio;
      const modal = document.getElementById('customize-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeCustomizeModal() {
      const modal = document.getElementById('customize-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      toast.classList.remove('hidden');
      toast.classList.add('flex');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
      }, 2800);
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Tautan channel disalin!');
      } catch (e) {
        showToast('Salin manual: ' + text);
      }
      document.body.removeChild(ta);
    }

    document.addEventListener('DOMContentLoaded', () => {
      applyProfile();
      updateStatsAndFeatured();
      renderVideos();
      if (window.lucide) lucide.createIcons();

      document.getElementById('theme-toggle').addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
      });

      const mobileMenu = document.getElementById('mobile-menu');
      document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(l => {
        l.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });

      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          currentFilter = btn.dataset.filter;
          document.querySelectorAll('.filter-btn').forEach(b => {
            b.className = 'filter-btn px-4 py-2 rounded-xl text-xs font-semibold glass-card text-slate-600 dark:text-zinc-300 hover:bg-slate-900/5 dark:hover:bg-white/10 transition-all';
          });
          btn.className = 'filter-btn px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white shadow-md shadow-indigo-500/20 transition-all';
          renderVideos();
        });
      });

      document.getElementById('search-input').addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderVideos();
      });

      document.getElementById('sort-select').addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderVideos();
      });

      document.getElementById('copy-channel-btn').addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(CHANNEL_URL)
            .then(() => showToast('Tautan channel YouTube disalin!'))
            .catch(() => fallbackCopy(CHANNEL_URL));
        } else {
          fallbackCopy(CHANNEL_URL);
        }
      });

      document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('input-name').value.trim();
        showToast(`Terima kasih, ${name}! Pesan kolaborasi dicatat.`);
        e.target.reset();
      });

      document.getElementById('close-video-modal').addEventListener('click', closeVideoModal);
      document.getElementById('video-modal').addEventListener('click', (e) => {
        if (e.target.id === 'video-modal') closeVideoModal();
      });
      document.getElementById('modal-embed-btn').addEventListener('click', () => {
        if (activeVideoId) loadEmbedInModal(activeVideoId);
      });
      document.getElementById('modal-delete-btn').addEventListener('click', () => {
        if (!activeVideoId) return;
        customVideos = customVideos.filter(v => v.id !== activeVideoId);
        saveStorage('alfi_yt_custom_videos', customVideos);
        closeVideoModal();
        updateStatsAndFeatured();
        renderVideos();
        showToast('Karya tambahan dihapus dari katalog.');
      });

      document.getElementById('open-add-btn').addEventListener('click', openAddModal);
      document.getElementById('mobile-add-btn').addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        openAddModal();
      });
      document.getElementById('close-add-modal').addEventListener('click', closeAddModal);
      document.getElementById('cancel-add-btn').addEventListener('click', closeAddModal);
      document.getElementById('add-modal').addEventListener('click', (e) => {
        if (e.target.id === 'add-modal') closeAddModal();
      });

      document.getElementById('add-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const rawUrl = document.getElementById('add-url').value.trim();
        const ytId = extractYouTubeId(rawUrl);
        if (!ytId) {
          showToast('URL YouTube tidak valid.');
          return;
        }
        const today = new Date().toISOString().slice(0, 10);
        const newVideo = {
          id: ytId,
          title: document.getElementById('add-title').value.trim(),
          category: document.getElementById('add-category').value,
          publishDate: today,
          durationSec: parseDurationToSeconds(document.getElementById('add-duration').value),
          views: 0,
          likes: 0,
          description: document.getElementById('add-desc').value.trim(),
          thumbnail: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`,
          url: rawUrl,
          isCustom: true
        };
        customVideos.unshift(newVideo);
        saveStorage('alfi_yt_custom_videos', customVideos);
        e.target.reset();
        closeAddModal();
        updateStatsAndFeatured();
        renderVideos();
        showToast('Video baru berhasil ditambahkan ke katalog!');
      });

      document.getElementById('open-customize-btn').addEventListener('click', openCustomizeModal);
      document.getElementById('mobile-customize-btn').addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        openCustomizeModal();
      });
      document.getElementById('close-customize-modal').addEventListener('click', closeCustomizeModal);
      document.getElementById('customize-modal').addEventListener('click', (e) => {
        if (e.target.id === 'customize-modal') closeCustomizeModal();
      });
      document.getElementById('customize-form').addEventListener('submit', (e) => {
        e.preventDefault();
        profileState = {
          name: document.getElementById('cfg-name').value.trim() || DEFAULT_PROFILE.name,
          handle: document.getElementById('cfg-handle').value.trim() || DEFAULT_PROFILE.handle,
          role: document.getElementById('cfg-role').value.trim() || DEFAULT_PROFILE.role,
          bio: document.getElementById('cfg-bio').value.trim() || DEFAULT_PROFILE.bio
        };
        saveStorage('alfi_yt_profile', profileState);
        applyProfile();
        closeCustomizeModal();
        showToast('Profil channel diperbarui!');
      });
      document.getElementById('reset-customize-btn').addEventListener('click', () => {
        profileState = { ...DEFAULT_PROFILE };
        saveStorage('alfi_yt_profile', profileState);
        applyProfile();
        closeCustomizeModal();
        showToast('Profil dikembalikan ke default.');
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeVideoModal();
          closeAddModal();
          closeCustomizeModal();
        }
      });

      window.addEventListener('scroll', () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? window.scrollY / docH : 0;
        document.getElementById('scroll-progress').style.transform = `scaleX(${pct})`;
      }, { passive: true });

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    });
