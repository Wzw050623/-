/* ============================================
   星辰科技 — 主脚本 (含全部交互)
   ============================================ */

// ----- Header 滚动效果 -----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ----- 平滑滚动 -----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== Intersection Observer: 滚动渐入动画 =====
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
revealElements.forEach(el => observer.observe(el));

// ===== 数字计数动画 =====
const statsSection = document.querySelector('.about-stat');
if (statsSection) {
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.counter[data-target]').forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const suffix = counter.getAttribute('data-suffix') || '';
          const duration = 2000;
          const start = performance.now();

          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            counter.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(update);
            else counter.textContent = target + suffix;
          }
          requestAnimationFrame(update);
        });
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statObserver.observe(statsSection);
}

// ===== 返回顶部按钮 =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 移动端汉堡菜单 =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileNav.classList.toggle('active');
  document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
});
// 点击移动端菜单链接后关闭菜单
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ===== 联系表单验证 =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function showError(field, message) {
  const group = field.closest('.form-group');
  const errorMsg = group.querySelector('.error-msg');
  group.classList.add('error');
  errorMsg.textContent = message;
}

function clearError(field) {
  const group = field.closest('.form-group');
  group.classList.remove('error');
}

function validateField(field) {
  const value = field.value.trim();
  clearError(field);

  if (!value) {
    showError(field, '此项为必填');
    return false;
  }

  if (field.type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      showError(field, '请输入有效的邮箱地址');
      return false;
    }
  }

  if (field.name === 'phone' && value) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(value)) {
      showError(field, '请输入有效的手机号码');
      return false;
    }
  }

  return true;
}

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const fields = contactForm.querySelectorAll('[required]');
  let valid = true;

  fields.forEach(field => validateField(field) ? null : valid = false);

  if (!valid) return;

  // 模拟提交
  const btn = contactForm.querySelector('.form-submit');
  btn.disabled = true;
  btn.textContent = '提交中...';

  setTimeout(() => {
    contactForm.style.display = 'none';
    formSuccess.style.display = 'block';
  }, 1000);
});

// 实时验证（失焦时）
contactForm.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('blur', () => {
    if (field.value.trim()) validateField(field);
  });
  field.addEventListener('input', () => {
    if (field.closest('.form-group').classList.contains('error')) {
      validateField(field);
    }
  });
});
