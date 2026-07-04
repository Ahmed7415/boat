// ===== 1) حقن زر المنيو فقط (لا نلمس HTML الأصلي) =====
(function(){
  const header = document.querySelector('header');
  if (!header) return;

  // لو كان موجود من قبل، ما نكرّرش
  if (header.querySelector('.menu-toggle')) return;

  const menuBtn = document.createElement('button');
  menuBtn.className = 'menu-toggle';
  menuBtn.setAttribute('aria-label', 'Toggle menu');
  menuBtn.textContent = '☰';
  header.appendChild(menuBtn);

  // فتح/غلق المنيو + تغيير شكل الزر
  const toggleMenu = (open) => {
    document.body.classList.toggle('menu-open', open ?? !document.body.classList.contains('menu-open'));
    const isOpen = document.body.classList.contains('menu-open');
    menuBtn.textContent = isOpen ? '✕' : '☰';
  };

  menuBtn.addEventListener('click', () => toggleMenu());

  // قفل المنيو عند الضغط على أي لينك
  const menuList = header.querySelector('ul');
  if (menuList) {
    menuList.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a) toggleMenu(false);
    });
  }

  // احتياطي: لو المستخدم غيّر المقاس إلى ديسكتوب، نقفل المنيو
  const mq = window.matchMedia('(min-width: 993px)');
  const handleMQ = () => toggleMenu(false);
  mq.addEventListener ? mq.addEventListener('change', handleMQ) : mq.addListener(handleMQ);
})();
