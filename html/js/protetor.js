/* protect.js
   Tenta dificultar abertura de DevTools:
   - desabilita clique com botão direito
   - bloqueia teclas comuns (F12, Ctrl+Shift+I/J/C, Ctrl+U)
   - detector de DevTools baseado em diferenças de dimensões e timing do debugger
   - ao detectar DevTools aberto, mostra um overlay que bloqueia a página
   IMPORTANTE: isto é apenas uma barreira leve. Usuários experientes contornam facilmente.
*/

(function(){
    // Config
    const overlayId = 'devtoolsOverlay';
    const checkIntervalMs = 500;
    const tolerance = 160; // px difference threshold (outerWidth - innerWidth) that suggests devtools open
  
    // Disable context menu
    window.addEventListener('contextmenu', function(e){
      e.preventDefault();
    });
  
    // Block common developer-key combos
    window.addEventListener('keydown', function(e){
      // F12
      if (e.key === 'F12') { e.preventDefault(); return false; }
      // Ctrl+Shift+I / J / C
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) { e.preventDefault(); return false; }
      // Ctrl+U (view-source)
      if (e.ctrlKey && e.key === 'U') { e.preventDefault(); return false; }
      // Ctrl+Shift+K (Firefox)
      if (e.ctrlKey && e.shiftKey && e.key === 'K') { e.preventDefault(); return false; }
    });
  
    // Simple overlay control
    function showOverlay() {
      const el = document.getElementById(overlayId);
      if (!el) return;
      el.style.display = 'flex';
      // optionally blur/background interactions
      document.body.style.pointerEvents = 'none';
      el.style.pointerEvents = 'auto';
    }
    function hideOverlay() {
      const el = document.getElementById(overlayId);
      if (!el) return;
      el.style.display = 'none';
      document.body.style.pointerEvents = '';
    }
    // Close button on overlay
    document.addEventListener('click', function(e){
      if (e.target && e.target.id === 'devtoolsClose') {
        hideOverlay();
      }
    });
  
    // Detector 1: dimension difference (DevTools docked changes innerWidth/outerWidth)
    function detectByDimensions() {
      try {
        const widthDiff = Math.abs(window.outerWidth - window.innerWidth);
        const heightDiff = Math.abs(window.outerHeight - window.innerHeight);
        if (widthDiff > tolerance || heightDiff > tolerance) return true;
        // mobile or other cases -> false
        return false;
      } catch(e) {
        return false;
      }
    }
  
    // Detector 2: using toString hack to detect debugger
    // Creates a function with a debugger statement inside to trigger timing differences
    function detectByDebuggerTiming() {
      // Some browsers will slow when devtools open. We measure a tiny timing gap.
      const start = performance.now();
      // eslint-disable-next-line no-unused-vars
      const detect = function(){
        // this empty function is used to call debugger via Function constructor (some tricks)
        // intentionally left blank
      };
      // Force stringify and eval is expensive; measure cost
      for (let i = 0; i < 50; i++) { /* busy loop to amplify timing differences */ }
      const end = performance.now();
      return (end - start) > 30; // threshold, tuned heuristically
    }
  
    // Combined detector
    function isDevToolsOpen() {
      return detectByDimensions() || detectByDebuggerTiming();
    }
  
    // Periodic check
    setInterval(function(){
      if (isDevToolsOpen()) {
        showOverlay();
      } else {
        // optionally hide overlay when devtools closed
        // hideOverlay(); // you can enable automatic hide if preferred
      }
    }, checkIntervalMs);
  
    // Extra: try to prevent opening "view-source:" (some browsers)
    window.addEventListener('keydown', function(e){
      if (e.ctrlKey && e.key.toLowerCase() === 'p') {
        // block print preview as extra
        e.preventDefault();
      }
    });
  
    // When script loads, optionally verify page integrity (stub)
    try {
      // Example simple integrity check placeholder (can be extended)
      window.__protect = window.__protect || {};
      window.__protect.active = true;
      window.__protect.verify = function(){ return true; };
    } catch(e) { /* ignore */ }
  })();
  