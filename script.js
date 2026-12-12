/* =============================================================
   DỮ LIỆU THÀNH VIÊN — ĐỔI TÊN, VAI TRÒ, ẢNH, MÔ TẢ Ở ĐÂY
   ============================================================= */
   const members = [
    {
      name: 'Kiều Gia Huy', shortName: 'Gia Huy',
      role: 'Nhóm trưởng · Quản lý dự án',
      description: 'Điều phối tiến độ và kết nối các mảng việc của nhóm',
      tags: [],
      photo: 'assets/member-01.jpg',
      fallback: 'assets/member-01.jpg',
      details: [
        { label: 'Mã số sinh viên', value: 'Điền MSSV tại đây...' },
        { label: 'Lớp / Khoa', value: 'Điền lớp tại đây...' },
        { label: 'Nhiệm vụ chi tiết', value: 'Điều phối tiến độ, phân công công việc và tổng hợp báo cáo nhóm.' },
        { label: 'Sở thích / Thế mạnh', value: 'Điền thế mạnh tại đây...' }
      ]
    },
    {
      name: 'Hà Hoàng Hiệp', shortName: 'Hoàng Hiệp',
      role: 'Thành viên · Hậu cần',
      description: 'Chọn cảnh quay, chuẩn bị máy quay, điều phối thời gian',
      tags: [],
      photo: 'assets/member-02.jpg',
      fallback: 'assets/member-02.jpg',
      details: [
        { label: 'Mã số sinh viên', value: 'Điền MSSV tại đây...' },
        { label: 'Lớp / Khoa', value: 'Điền lớp tại đây...' },
        { label: 'Nhiệm vụ chi tiết', value: 'Khảo sát bối cảnh, chuẩn bị thiết bị quay và sắp xếp lịch trình.' },
        { label: 'Sở thích / Thế mạnh', value: 'Điền thế mạnh tại đây...' }
      ]
    },
    {
      name: 'Trần Quốc Tiến', shortName: 'Quốc Tiến',
      role: 'Thành viên · Editor',
      description: 'Ghép cảnh quay, thêm hiệu ứng, điều chỉnh âm thanh, xuất video',
      tags: [],
      photo: 'assets/member-03.jpg',
      fallback: 'assets/member-03.jpg',
      details: [
        { label: 'Mã số sinh viên', value: 'Điền MSSV tại đây...' },
        { label: 'Lớp / Khoa', value: 'Điền lớp tại đây...' },
        { label: 'Nhiệm vụ chi tiết', value: 'Dựng phim, xử lý hiệu ứng HUD nhận diện, lồng tiếng và xuất bản video.' },
        { label: 'Sở thích / Thế mạnh', value: 'Điền thế mạnh tại đây...' }
      ]
    },
    {
      name: 'Lê Nguyễn Nam Minh', shortName: 'Nam Minh',
      role: 'Thành viên · Đạo diễn',
      description: 'Lên ý tưởng sản phẩm, viết kịch bản, chỉ đạo quay phim',
      tags: [],
      photo: 'assets/member-04.jpg',
      fallback: 'assets/member-04.jpg',
      details: [
        { label: 'Mã số sinh viên', value: '26127286' },
        { label: 'Lớp / Khoa', value: '26C10' },
        { label: 'Nhiệm vụ chi tiết', value: 'Xây dựng ý tưởng Green Guard Vision, viết kịch bản và chỉ đạo diễn xuất.' },
        { label: 'Sở thích / Thế mạnh', value: 'Điền thế mạnh tại đây...' }
      ]
    },
    {
      name: 'Nguyễn Việt Dũng', shortName: 'Việt Dũng',
      role: 'Thành viên · Hậu cần',
      description: 'Chuẩn bị đạo cụ quay phim, thiết bị ghi âm',
      tags: [],
      photo: 'assets/member-05.jpg',
      fallback: 'assets/member-05.jpg',
      details: [
        { label: 'Mã số sinh viên', value: 'Điền MSSV tại đây...' },
        { label: 'Lớp / Khoa', value: 'Điền lớp tại đây...' },
        { label: 'Nhiệm vụ chi tiết', value: 'Chuẩn bị mũ bảo hiểm, đạo cụ hiện trường và hỗ trợ thu âm.' },
        { label: 'Sở thích / Thế mạnh', value: 'Điền thế mạnh tại đây...' }
      ]
    }
  ];
  
  let activeIndex = 0;
  let transitionToken = 0;
  const $ = (selector) => document.querySelector(selector);
  const photo = $('#memberPhoto');
  const photoWrap = $('#photoWrap');
  const content = $('#memberContent');
  const nameEl = $('#memberName');
  const roleEl = $('#memberRole');
  const descEl = $('#memberDescription');
  const tagsEl = $('#memberTags');
  const counterEl = $('#indexCurrent');
  const track = $('#membersTrack');
  
  function loadImageWithFallback(target, person) {
    target.onerror = () => {
      if (!target.src.endsWith(person.fallback)) {
        target.onerror = null;
        target.src = person.fallback;
      }
    };
    target.src = person.photo;
  }
  
  function buildMemberButtons() {
    members.forEach((person, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'person-thumb';
      button.dataset.memberIndex = String(index);
      button.setAttribute('aria-label', `Xem thông tin ${person.name}`);
      button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
  
      const photoRing = document.createElement('span');
      photoRing.className = 'person-photo';
      const avatar = document.createElement('img');
      avatar.alt = '';
      avatar.loading = index < members.length ? 'eager' : 'lazy';
      loadImageWithFallback(avatar, person);
      photoRing.append(avatar);
  
      const label = document.createElement('span');
      label.className = 'person-name';
      label.textContent = person.shortName;
      button.append(photoRing, label);
      button.addEventListener('click', () => showMember(index));
      track.append(button);
    });
  }
  
  function showMember(index, animate = true) {
    const nextIndex = (index + members.length) % members.length;
    const person = members[nextIndex];
    activeIndex = nextIndex;
    const thisTransition = ++transitionToken;
  
    nameEl.textContent = person.name;
    roleEl.textContent = person.role;
    descEl.textContent = person.description;
    counterEl.textContent = String(nextIndex + 1).padStart(2, '0');
    tagsEl.replaceChildren();
    person.tags.forEach((tag) => {
      const pill = document.createElement('span');
      pill.textContent = tag;
      tagsEl.append(pill);
    });
  
    const buttons = Array.from(track.querySelectorAll('.person-thumb'));
    buttons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === nextIndex;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    buttons[nextIndex]?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
  
    if (animate) {
      content.classList.remove('fade-in');
      photoWrap.classList.remove('fade-in');
      void content.offsetWidth;
      content.classList.add('fade-in');
      photoWrap.classList.add('fade-in');
    }
  
    const preloaded = new Image();
    preloaded.onload = () => {
      if (thisTransition !== transitionToken) return;
      photo.onerror = null;
      photo.src = preloaded.src;
      photo.alt = `Ảnh minh họa của ${person.name}`;
    };
    preloaded.onerror = () => {
      if (thisTransition !== transitionToken) return;
      photo.onerror = null;
      photo.src = person.fallback;
      photo.alt = `Ảnh trong video minh họa ${person.name}`;
    };
    preloaded.src = person.photo;
  }
  
  function goNext() { showMember(activeIndex + 1); }
  function goPrevious() { showMember(activeIndex - 1); }
  
  buildMemberButtons();
  showMember(0, false);
  $('#nextMember').addEventListener('click', goNext);
  $('#previousMember').addEventListener('click', goPrevious);
  
  // Keyboard navigation: ← / → ; không kích hoạt khi đang mở khung thoại.
  document.addEventListener('keydown', (event) => {
    const dialog = $('#noteModal');
    const memberDialog = $('#memberModal');
    if (dialog.open || memberDialog?.open || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); goNext(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); goPrevious(); }
  });
  
  // Swipe horizontally across member photograph on phone/tablet.
  let touchStartX = null;
  const memberStage = $('#thanh-vien');
  memberStage.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0]?.screenX ?? null;
  }, { passive: true });
  memberStage.addEventListener('touchend', (event) => {
    if (touchStartX === null) return;
    const difference = (event.changedTouches[0]?.screenX ?? touchStartX) - touchStartX;
    touchStartX = null;
    if (Math.abs(difference) < 55) return;
    difference < 0 ? goNext() : goPrevious();
  }, { passive: true });
  
  // Strip scroll buttons.
  $('#scrollLeft').addEventListener('click', () => track.scrollBy({ left: -290, behavior: 'smooth' }));
  $('#scrollRight').addEventListener('click', () => track.scrollBy({ left: 290, behavior: 'smooth' }));
  
  // Hamburger dropdown.
  const menu = $('#mainMenu');
  const menuButton = $('#menuButton');
  function closeMenu() {
    menu.hidden = true;
    menuButton.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
  }
  menuButton.addEventListener('click', (event) => {
    event.stopPropagation();
    const nextOpen = menu.hidden;
    menu.hidden = !nextOpen;
    menuButton.classList.toggle('active', nextOpen);
    menuButton.setAttribute('aria-expanded', String(nextOpen));
  });
  menu.querySelectorAll('[data-close-menu]').forEach((item) => item.addEventListener('click', closeMenu));
  document.addEventListener('click', (event) => {
    if (!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
  
  // Heart toggle.
  const heart = $('#heartButton');
  heart.addEventListener('click', () => {
    const liked = !heart.classList.contains('liked');
    heart.classList.toggle('liked', liked);
    heart.setAttribute('aria-pressed', String(liked));
  });
  
  // Message dialog.
  const noteModal = $('#noteModal');
  document.querySelectorAll('#openMessage, [data-open-message]').forEach((el) => el.addEventListener('click', () => noteModal.showModal()));
  $('#closeMessage').addEventListener('click', () => noteModal.close());
  noteModal.addEventListener('click', (event) => { if (event.target === noteModal) noteModal.close(); });
  
  // Khung thông tin chi tiết thành viên
  const memberModal = $('#memberModal');
  const memberDetailBtn = $('#memberDetailBtn');
  const closeMemberModalBtn = $('#closeMemberModal');
  
  function openMemberDetails() {
    const person = members[activeIndex];
    $('#modalMemberName').textContent = person.name;
    $('#modalMemberRole').textContent = person.role;
    loadImageWithFallback($('#modalMemberPhoto'), person);
  
    const infoList = $('#modalMemberInfo');
    infoList.replaceChildren();
    (person.details || []).forEach((item) => {
      const li = document.createElement('li');
      const label = document.createElement('strong');
      label.textContent = item.label;
      const val = document.createElement('span');
      val.textContent = item.value;
      li.append(label, val);
      infoList.append(li);
    });
  
    memberModal.showModal();
  }
  
  memberDetailBtn?.addEventListener('click', openMemberDetails);
  closeMemberModalBtn?.addEventListener('click', () => memberModal.close());
  memberModal?.addEventListener('click', (event) => {
    if (event.target === memberModal) memberModal.close();
  });
  
  // Trình phát video kiểu YouTube.
  (() => {
    const player = document.getElementById('ytPlayer');
    if (!player) return;
    const $p = (id) => document.getElementById(id);
    const video = $p('ytVideo'), seek = $p('ytSeek'), vol = $p('ytVol');
    const cur = $p('ytCur'), dur = $p('ytDur'), menu = $p('ytMenu'), speedBtn = $p('ytSpeedBtn');
    let idleTimer;
  
    const fmt = (s) => {
      if (!isFinite(s)) return '0:00';
      return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    };
    const setFill = (input, ratio) => input.style.setProperty('--p', (ratio * 100) + '%');
    const toggle = () => (video.paused ? video.play() : video.pause());
  
    const wake = () => {
      player.classList.remove('idle');
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => player.classList.add('idle'), 2500);
    };
  
    video.addEventListener('click', toggle);
    $p('ytBig').addEventListener('click', toggle);
    $p('ytPlay').addEventListener('click', toggle);
    video.addEventListener('play', () => { player.classList.add('playing'); wake(); });
    video.addEventListener('pause', () => { player.classList.remove('playing', 'idle'); });
    video.addEventListener('ended', () => player.classList.remove('playing', 'idle'));
  
    video.addEventListener('loadedmetadata', () => { dur.textContent = fmt(video.duration); });
    video.addEventListener('timeupdate', () => {
      const ratio = video.duration ? video.currentTime / video.duration : 0;
      seek.value = ratio * 1000;
      setFill(seek, ratio);
      cur.textContent = fmt(video.currentTime);
    });
    seek.addEventListener('input', () => {
      if (!video.duration) return;
      video.currentTime = (seek.value / 1000) * video.duration;
      setFill(seek, seek.value / 1000);
    });
  
    const syncVolume = () => {
      player.classList.toggle('muted', video.muted || video.volume === 0);
      setFill(vol, video.muted ? 0 : video.volume);
    };
    vol.addEventListener('input', () => {
      video.volume = Number(vol.value);
      video.muted = video.volume ===