function domReady(fn) {
    document.addEventListener('DOMContentLoaded', fn);
    if (
        document.readyState === 'interactive' ||
        document.readyState === 'complete'
    ) {
        fn();
    }
}

domReady(function () {
    const params = new URL(window.location).searchParams;

    console.log(
        window.location.origin +
        '/secret?token=' +
        params.get('token') +
        '&filetoken=' +
        params.get('filetoken') +
        '&filename=' +
        params.get('filename')
    );

    fetch('/secret?token=' + params.get('token'), {
        method: 'GET',
    })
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
    fetch('/secret?token=' + token, {
        method: 'GET',
    })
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
