(function(){
  var fbIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.49 17.52 2 12 2S2 6.49 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.84c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z"/></svg>';
  var waIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.26 4.81L2 22l5.42-1.42a9.9 9.9 0 0 0 4.62 1.17h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.03h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.07.8.82-2.99-.2-.31a8.12 8.12 0 0 1-1.25-4.31c0-4.49 3.66-8.14 8.15-8.14a8.1 8.1 0 0 1 8.13 8.15c0 4.49-3.65 8.11-8.14 8.11zm4.46-6.09c-.24-.12-1.45-.71-1.68-.8-.22-.08-.39-.12-.55.12-.17.24-.64.8-.78.97-.14.16-.29.18-.53.06-.24-.12-1.02-.37-1.94-1.19-.72-.63-1.2-1.42-1.35-1.65-.14-.24-.02-.37.11-.49.11-.11.24-.29.36-.43s.16-.24.24-.4c.08-.16.04-.3-.02-.42-.06-.12-.55-1.31-.75-1.8-.2-.47-.4-.41-.55-.41-.14-.01-.3-.01-.46-.01s-.42.06-.64.3c-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.61.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z"/></svg>';
  var phIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z"/></svg>';

  var headerHTML =
    '<header class="site-top"><div class="wrap">' +
      '<div class="top-row">' +
        '<a href="index.html"><img class="logo" src="images/logo.png" alt="মাওয়াদ্দাহ ফুডস"></a>' +
        '<div class="top-actions">' +
          '<a class="icon-btn" href="tel:' + SITE.phone + '" aria-label="কল করুন">' + phIcon + '</a>' +
          '<a class="icon-btn" href="https://wa.me/' + SITE.whatsapp + '" aria-label="WhatsApp">' + waIcon + '</a>' +
          '<a class="icon-btn" href="' + SITE.facebookPage + '" target="_blank" rel="noopener" aria-label="Facebook পেজ">' + fbIcon + '</a>' +
        '</div>' +
      '</div>' +
      '<p class="tagline">সরাসরি গ্রাম থেকে, একদম খাঁটি। চিনি বা ভেজাল ছাড়া আসল খেজুরের গুড়।</p>' +
    '</div></header>';

  var footerHTML =
    '<footer><div class="wrap">' +
      '<p style="margin:0 0 4px">Manufactured by Mawaddah Foods / মাওয়াদ্দাহ ফুডস</p>' +
      '<p style="margin:0">Created by <a class="by" href="' + SITE.creatorFacebook + '" target="_blank" rel="noopener">' + SITE.creatorName + ' ' + fbIcon + '</a></p>' +
    '</div></footer>';

  document.addEventListener("DOMContentLoaded", function(){
    var h = document.getElementById("site-header");
    var f = document.getElementById("site-footer");
    if (h) h.innerHTML = headerHTML;
    if (f) f.innerHTML = footerHTML;
  });
})();
