<?php
http_response_code(404);
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-store');
?>
<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="#10131c">
  <title>صفحه پیدا نشد · arashcoder</title>
  <link rel="stylesheet" href="/404-game.css">
</head>
<body>
  <div class="grain" aria-hidden="true"></div>
  <main class="shell">
    <header class="topbar"><a class="brand" href="/">arashcoder<span class="brand-dot">.</span></a><span class="top-tag">ERROR / 404</span></header>
    <div class="intro"><p class="eyebrow">LOST IN THE CODE / 01</p><h1>این صفحه پیدا نشد.<br><em>ولی بازی هنوز ادامه داره.</em></h1><p class="lead">از لینک‌های خراب رد شو و مسیر برگشت به سایت رو پیدا کن.</p></div>
    <section class="game-panel" aria-label="بازی صفحهٔ ۴۰۴">
      <div class="game-head"><span><i class="pulse"></i> 404 RUNNER</span><span id="game-status">آماده‌ای؟</span></div>
      <div class="canvas-wrap"><canvas id="game" width="900" height="480" aria-label="بازی پرش از روی لینک‌های خراب"></canvas><div id="game-overlay" class="game-overlay"><div class="overlay-number">404</div><p id="overlay-message">مسیر برگشت را پیدا کن</p><button id="start-button" class="primary" type="button">شروع بازی <span>←</span></button></div></div>
      <div class="game-foot"><span>SPACE / ↑ / لمس صفحه = پرش</span><span id="progress">0 / 3</span></div>
    </section>
    <div class="below"><a class="home-link" href="/">برگشت مستقیم به سایت <span>↗</span></a><span>NO DEAD ENDS HERE</span></div>
  </main>
  <script src="/404-game.js" defer></script>
</body>
</html>
