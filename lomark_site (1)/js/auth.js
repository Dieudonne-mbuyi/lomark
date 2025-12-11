// js/auth.js
async function registerUser(email, password) {
  try {
    const { data, error } = await window.supa.auth.signUp({ email, password });
    if (error) throw error;
    return data.user || null;
  } catch (err) {
    console.error("registerUser error", err);
    alert("Erreur inscription: " + (err.message || JSON.stringify(err)));
    return null;
  }
}
async function loginUser(email, password) {
  try {
    const { data, error } = await window.supa.auth.signInWithPassword({ email, password });
    if (error) throw error;
    localStorage.setItem("lomark_user", JSON.stringify(data.user));
    return data.user;
  } catch (err) {
    console.error("loginUser error", err);
    alert("Erreur connexion: " + (err.message || JSON.stringify(err)));
    return null;
  }
}
async function logoutUser() {
  try { await window.supa.auth.signOut(); } catch (e){}
  localStorage.removeItem("lomark_user");
  window.location.href = "login.html";
}
function currentUser() {
  const s = localStorage.getItem("lomark_user");
  return s ? JSON.parse(s) : null;
}