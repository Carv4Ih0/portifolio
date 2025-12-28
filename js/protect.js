// Proteções básicas contra inspeção de código
(function() {
    'use strict';
    
    // Função para desabilitar atalhos de teclado
    function disableShortcuts(e) {
        // Ctrl+U (View Source)
        if (e.ctrlKey && e.keyCode === 85) {
            e.preventDefault();
            return false;
        }
        // Ctrl+S (Save)
        if (e.ctrlKey && e.keyCode === 83) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+I (DevTools)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+C (Element Inspector)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
            e.preventDefault();
            return false;
        }
        // F12 (DevTools)
        if (e.keyCode === 123) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+K (Console no Firefox)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 75) {
            e.preventDefault();
            return false;
        }
        return true;
    }
    
    // Desabilitar menu de contexto (botão direito)
    function disableContextMenu(e) {
        e.preventDefault();
        return false;
    }
    
    // Proteção contra seleção de texto
    function disableSelect() {
        return false;
    }
    
    // Proteção contra arrastar imagens
    function disableDrag(e) {
        e.preventDefault();
        return false;
    }
    
    // Inicializar proteções quando DOM estiver pronto
    function initProtection() {
        // Verificar se body existe
        if (!document.body) {
            setTimeout(initProtection, 50);
            return;
        }
        
        // Adicionar event listeners
        document.addEventListener('keydown', disableShortcuts);
        document.addEventListener('keyup', disableShortcuts);
        document.addEventListener('contextmenu', disableContextMenu);
        
        // Proteções diretas no document
        document.onselectstart = disableSelect;
        document.ondragstart = disableDrag;
        
        // Detecção de DevTools aberto
        let devtoolsOpen = false;
        const threshold = 160;
        
        setInterval(() => {
            if (!document.body) return;
            
            const widthThreshold = window.outerWidth - window.innerWidth > threshold;
            const heightThreshold = window.outerHeight - window.innerHeight > threshold;
            
            if (widthThreshold || heightThreshold) {
                if (!devtoolsOpen) {
                    devtoolsOpen = true;
                    console.clear();
                    console.log('%c⚠️ ATENÇÃO ⚠️', 'color: red; font-size: 50px; font-weight: bold;');
                    console.log('%cEste código está protegido. Respeite os direitos autorais.', 'color: red; font-size: 20px;');
                    if (document.body) {
                        document.body.style.pointerEvents = 'none';
                        setTimeout(() => {
                            if (document.body) {
                                document.body.style.pointerEvents = '';
                            }
                        }, 100);
                    }
                }
            } else {
                devtoolsOpen = false;
            }
        }, 500);
    }
    
    // Mensagem de aviso no console
    console.log('%c⚠️ Proteção Ativa', 'color: orange; font-size: 20px; font-weight: bold;');
    console.log('%cEste código está protegido contra cópia não autorizada.', 'color: orange; font-size: 14px;');
    
    // Proteção contra cópia via console (executar após mensagens)
    try {
        Object.defineProperty(window, 'console', {
            value: console,
            writable: false,
            configurable: false
        });
    } catch(e) {
        // Ignorar erro se não conseguir proteger
    }
    
    // Inicializar quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initProtection);
    } else {
        initProtection();
    }
    
})();
