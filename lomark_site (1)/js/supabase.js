// js/supabase.js - initialize Supabase client
(function(){
  if(!window.supabase && !window.supabaseJs){
    console.error('Supabase library missing. Make sure CDN script is loaded.');
    return;
  }
  var supaLib = window.supabase || window.supabaseJs || window.supabase;
  window.supa = supaLib.createClient("https://ramrjzpbhugenfbfnwqn.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJhbXJqenBiaHVnZW5mYmZud3FuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyMTcxMjgsImV4cCI6MjA4MDc5MzEyOH0.KwYUzMjn0bXmJWHE_wPEgZURgfkxiDNq8iyDK9kL8WU");
  console.log('Lomark: Supabase client initialized');
})();