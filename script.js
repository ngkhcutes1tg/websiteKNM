/* =============================================================
   DỮ LIỆU THÀNH VIÊN — ĐỔI TÊN, VAI TRÒ, ẢNH, MÔ TẢ Ở ĐÂY
   Dùng ảnh của chính bạn: thay trường photo thành "assets/ten-anh.jpg"
   Các ảnh stock dưới đây chỉ để minh họa giao diện.
   ============================================================= */
const members = [
  {
    name: 'Kiều Gia Huy', shortName: 'Gia Huy',
    role: 'Nhóm trưởng · Quản lý dự án',
    description: 'Điều phối tiến độ 11 tuần của đồ án và kết nối các mảng việc của nhóm. Chịu trách nhiệm định hướng sản phẩm.',
    tags: ['QUẢN LÝ', 'ĐIỀU PHỐI', 'ĐỊNH HƯỚNG'],
    photo: 'assets/member-01.jpg',
    fallback: 'assets/member-01.jpg'
  },
  {
    name: 'Hà Hoàng Hiệp', shortName: 'Hoàng Hiệp',
    role: 'Phát triển AI · Nhận diện',
    description: 'Huấn luyện và tinh chỉnh mô hình nhận diện phương tiện, người đi bộ trên hình ảnh giao thông thực tế.',
    tags: ['AI', 'THỊ GIÁC MÁY TÍNH', 'HUẤN LUYỆN'],
    photo: 'assets/member-02.jpg',
    fallback: 'assets/member-02.jpg'
  },
  {
    name: 'Trần Quốc Tiến', shortName: 'Quốc Tiến',
    role: 'Phần cứng · Camera & cảm biến',
    description: 'Lắp ráp, hiệu chỉnh camera và cảm biến, bảo đảm thiết bị chạy ổn định trong nhiều điều kiện ánh sáng.',
    tags: ['PHẦN CỨNG', 'CAMERA', 'CẢM BIẾN'],
    photo: 'assets/member-03.jpg',
    fallback: 'assets/member-03.jpg'
  },
  {
    name: 'Lê Nguyễn Nam Minh', shortName: 'Nam Minh',
    role: 'Giao diện · Ứng dụng cảnh báo',
    description: 'Thiết kế giao diện hiển thị cảnh báo rõ ràng, dễ đọc ngay trong một cái nhìn.',
    tags: ['GIAO DIỆN', 'TRẢI NGHIỆM', 'CẢNH BÁO'],
    photo: 'assets/member-04.jpg',
    fallback: 'assets/member-04.jpg'
  },
  {
    name: 'Nguyễn Việt Dũng', shortName: 'Việt Dũng',
    role: 'Kiểm thử · Dữ liệu & báo cáo',
    description: 'Xây dựng bộ dữ liệu thử nghiệm, đo độ chính xác và tổng hợp kết quả để nhóm cải tiến sản phẩm.',
    tags: ['DỮ LIỆU', 'KIỂM THỬ', 'BÁO CÁO'],
    photo: 'assets/member-05.jpg',
    fallback: 'assets/member-05.jpg'
  },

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
  // Remote demo portrait; if blocked/offline, use the locally bundled frame.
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

  // All visible content updates together with image change.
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
    void content.offsetWidth; // Replays the CSS animation when switching quickly.
    content.classList.add('fade-in');
    photoWrap.classList.add('fade-in');
  }

  // The new image loads before replacing the old one (no blank flash).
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

// Keyboard navigation: ← / → ; not triggered while working in inputs/dialogs.
document.addEventListener('keydown', (event) => {
  const dialog = $('#noteModal');
  if (dialog.open || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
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

// A functional class-heart toggle (no server needed).
const heart = $('#heartButton');
heart.addEventListener('click', () => {
  const liked = !heart.classList.contains('liked');
  heart.classList.toggle('liked', liked);
  heart.setAttribute('aria-pressed', String(liked));
  $('#heartMessage').textContent = liked ? 'Cảm ơn bạn đã ủng hộ!' : '';
});

// Message dialog.
const noteModal = $('#noteModal');
document.querySelectorAll('#openMessage, [data-open-message]').forEach((el) => el.addEventListener('click', () => noteModal.showModal()));
$('#closeMessage').addEventListener('click', () => noteModal.close());
noteModal.addEventListener('click', (event) => { if (event.target === noteModal) noteModal.close(); });
