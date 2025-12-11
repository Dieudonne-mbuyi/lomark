// js/sidebar.js
function initSidebar(){
  var btns = document.querySelectorAll('.menu-btn');
  var sidebars = document.querySelectorAll('.sidebar');
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      sidebars.forEach(function(s){ s.classList.toggle('active'); });
      document.body.classList.toggle('menu-active');
    });
  });
}