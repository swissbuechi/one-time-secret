const params = new URL(window.location).searchParams;

document.getElementById("getSecretButton").onclick = function () {
    location.href = "/requestmsg?token=" + params.get('token');
};
