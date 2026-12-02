(function () {
    function selectTarget(target) {
        target.focus();
        if (typeof target.select === 'function') {
            target.select();
        }
    }

    document.addEventListener('click', function (e) {
        const button = e.target.closest('.clipboard[data-clipboard-target]');
        if (!button) {
            return;
        }

        const target = document.querySelector(button.dataset.clipboardTarget);
        if (!target) {
            return;
        }

        const text = 'value' in target ? target.value : target.textContent;

        selectTarget(target);

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).catch(function (err) {
                console.error(err);
            });
        }
    });
})();
