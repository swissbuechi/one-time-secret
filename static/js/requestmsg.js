function domReady(fn) {
    document.addEventListener('DOMContentLoaded', fn);
    if (
        document.readyState === 'interactive' ||
        document.readyState === 'complete'
    ) {
        fn();
    }
}

// The token is carried in the URL fragment, which the browser never sends to
// the server. Links created before this change carry it in the query string.
function linkParams() {
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    return fragment.has('token') ? fragment : new URL(window.location).searchParams;
}

function fetchSecret(token) {
    return fetch('/secret/read', {
        method: 'POST',
        body: new URLSearchParams({ token: token || '' }),
        cache: 'no-store',
    });
}

domReady(function () {
    const params = linkParams();

    fetchSecret(params.get('token'))
        .then((res) => {
            if (!res.ok) {
                throw new Error(res);
            }
            return res;
        })
        .then((res) => res.json())
        .then((data) => {
            console.log('Submission was successful.');
            console.log(data);
            showMsg(data.msg, params.get('filetoken'), params.get('filename'));
        })
        .catch((err) => {
            console.log('An error occurred.');
            console.log(err);
            // showMsg('Message was already deleted :(');
            showMsg('Die Nachricht wurde bereits geöffnet 🙄');
        });
});

function showMsg(msg, filetoken, filename) {
    document.getElementById('textarea1').textContent = msg;
    if (filetoken) {
        console.log('filetoken=', filetoken);
        getSecret(filetoken, filename);
    }
}

function getSecret(token, name) {
    fetchSecret(token)
        .then((res) => res.json())
        .then((data) => {
            saveData(data.msg, name);
        })
        .catch((err) => {
            console.error(err);
        });
}

function saveData(data, fileName) {
    var a = document.createElement('a');
    document.body.appendChild(a);
    a.style.display = 'none';

    console.log('data=', data);
    console.log('fileName=', fileName);
    var blob = b64toBlob([data], { type: 'octet/stream' });
    url = window.URL.createObjectURL(blob);
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
}

function b64toBlob(b64Data, contentType, sliceSize) {
    sliceSize = sliceSize || 512;

    var byteCharacters = atob(b64Data);
    var byteArrays = [];

    for (
        var offset = 0;
        offset < byteCharacters.length;
        offset += sliceSize
    ) {
        var slice = byteCharacters.slice(offset, offset + sliceSize);

        var byteNumbers = new Array(slice.length);
        for (var i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
        }

        var byteArray = new Uint8Array(byteNumbers);

        byteArrays.push(byteArray);
    }

    return new Blob(byteArrays, { type: contentType });
}
