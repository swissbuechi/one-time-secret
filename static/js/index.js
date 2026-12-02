const form = document.getElementById('secretform');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);

    document.getElementById("submit-button").classList.add('button--loading');
    fetch('/secret', {
        method: 'POST',
        body: formData,
    })
        .then((res) => res.json())
        .then((data) => {
            applyCss(document.querySelector('.success-encrypted'), {
                opacity: 1,
                pointerEvents: 'auto',
                visibility: 'visible',
            });
            applyCss(document.querySelector('.encrypt'), {
                opacity: 0,
                pointerEvents: 'none',
                visibility: 'hidden',
            });
            applyCss(document.getElementById('input-editor'), {
                opacity: 0,
                visibility: 'hidden',
                pointerEvents: 'none',
            });

            showURL(data.token, data.filetoken, data.filename);
        });
});

function insertAtCursor(text) {
    const textarea = document.getElementById('textarea1');

    textarea.focus();
    textarea.setRangeText(text, textarea.selectionStart, textarea.selectionEnd, 'end');
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
}

function fetchAndInsert(url, field) {
    fetch(url, { cache: 'no-store' })
        .then((res) => {
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }
            return res.json();
        })
        .then((data) => insertAtCursor(data[field]))
        .catch((err) => {
            console.error(err);
            alert('Generieren fehlgeschlagen. Bitte erneut versuchen.');
        });
}

document.querySelector('#passphrase-button').addEventListener('click', function () {
    fetchAndInsert('/passphrase', 'passphrase');
});

function applyCss(element, css) {
    Object.entries(css).forEach(([key, value]) => {
        element.style[key] = value;
    });
}

function showURL(token, filetoken, filename) {
    const url = document.getElementById('url');
    if (filetoken) {
        url.textContent = `${window.location.origin
            }/getmsg#token=${encodeURIComponent(token)}&filetoken=${encodeURIComponent(
                filetoken
            )}&filename=${encodeURIComponent(filename)}`;
    } else {
        url.textContent = `${window.location.origin
            }/getmsg#token=${encodeURIComponent(token)}`;
    }
}
