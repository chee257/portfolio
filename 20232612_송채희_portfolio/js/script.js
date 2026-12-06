const menus = document.querySelectorAll('.menu-link');
const progressLine = document.querySelector('.metro-progress');
const header = document.querySelector('.header');
const menuBtn = document.querySelector('.menu-btn');

function moveTrain(name) {
  
  menus.forEach((item) => item.classList.remove('active'));
  const menu = document.querySelector('#menu-' + name);
  menu.classList.add('active');
  progressLine.style.width = menu.dataset.step + '%';
}


const moveLinks = document.querySelectorAll('.move');

moveLinks.forEach((link) => {
  link.addEventListener('click', () => {
    moveTrain(link.dataset.page);
    header.classList.remove('open');
    menuBtn.textContent = 'MENU';
  });
});


menuBtn.addEventListener('click', () => {
  header.classList.toggle('open');

  if (header.classList.contains('open')) {
    menuBtn.textContent = 'CLOSE';
  } else {
    menuBtn.textContent = 'MENU';
  }
});


//더보기버튼
const plusBtns = document.querySelectorAll('.plus-btn');

plusBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const detail = document.querySelector('#' + btn.dataset.project);
    detail.classList.toggle('open');
    btn.classList.toggle('open');
    if (btn.classList.contains('open')) {
      btn.textContent = 'x';
    } else {
      btn.textContent = '+';
    }
  });
});


// 플젝 탭
const tabs = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((tabBtn) => tabBtn.classList.remove('active'));
    tabPanels.forEach((panel) => panel.classList.remove('active'));
    tab.classList.add('active');
    const showPanel = document.querySelector('#' + tab.dataset.tab);
    showPanel.classList.add('active');
  });
});


// 슬라이더
$(document).ready(function () {
  $(".slider").bxSlider();
});
