// The token is carried in the URL fragment, which the browser never sends to
// the server. Links created before this change carry it in the query string.
function linkParams() {
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    return fragment.has('token') ? fragment : new URL(window.location).searchParams;
}

document.getElementById("getSecretButton").onclick = function () {
    location.href = "/requestmsg#" + linkParams().toString();
};
