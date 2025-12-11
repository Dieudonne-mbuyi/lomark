// js/posts.js
async function addPost(formObj) {
  try {
    const { data, error } = await window.supa.from('posts').insert([formObj]).select();
    if (error) throw error;
    return data && data[0] ? data[0] : null;
  } catch (err) {
    console.error("addPost error", err);
    alert("Erreur publication: " + (err.message || JSON.stringify(err)));
    return null;
  }
}
async function loadPosts(limit=24) {
  try {
    const { data, error } = await window.supa.from('posts').select('*').order('created_at', { ascending: false }).limit(limit);
    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("loadPosts error", err);
    return [];
  }
}
async function displayPosts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '<p>Chargement...</p>';
  const posts = await loadPosts(40);
  if (!posts.length) {
    container.innerHTML = '<p>Aucune annonce pour l’instant.</p>';
    return;
  }
  container.innerHTML = '';
  posts.forEach(function(post){
    var el = document.createElement('article');
    el.className = 'product-card';
    el.innerHTML = '<div class="product-info"><h3 class="product-title">' + escapeHtml(post.title) + '</h3><p class="product-price">' + (post.price ? numberWithSpaces(post.price) + ' FC' : '') + '</p><p>' + escapeHtml(truncate(post.description||'',120)) + '</p><p>Contact: <a href="tel:' + escapeHtml(post.contact) + '">' + escapeHtml(post.contact) + '</a></p></div>';
    container.appendChild(el);
  });
}
function escapeHtml(s){ if(!s) return ''; return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'); }
function truncate(s,n){ return s.length>n? s.slice(0,n-1)+'…': s; }
function numberWithSpaces(x){ return x==null? '': x.toString().replace(/\B(?=(\d{3})+(?!\d))/g,' '); }