/* ============================================================
   portfolio / js / main.js
   全局交互逻辑：导航高亮、汉堡菜单、滚动动画
   ============================================================ */

'use strict';

// ---- DOM 加载完成后执行 ----
document.addEventListener('DOMContentLoaded', function () {

  // ---- 1. 导航栏：滚动时添加阴影 ----
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ---- 2. 汉堡菜单（移动端导航切换） ----
  var toggleBtn = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', function () {
      toggleBtn.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggleBtn.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // ---- 3. 当前页面导航高亮 ----
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });

  // ---- 4. 滚动淡入动画（IntersectionObserver） ----
  var fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0 && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ---- 5. 联系表单提交模拟 ----
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('.btn');
      var originalText = btn.textContent;
      btn.textContent = '\u2713 已发送！';
      btn.style.background = '#2ecc71';
      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 2000);
    });
  }

});
