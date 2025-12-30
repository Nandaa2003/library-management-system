function login() {
    hideAll();
    document.getElementById("bookListPage").classList.remove("hidden");
}

function logout() {
    hideAll();
    document.getElementById("loginPage").classList.remove("hidden");
}

function showIssueReturn() {
    hideAll();
    document.getElementById("issueReturnPage").classList.remove("hidden");
}

function showBooks() {
    hideAll();
    document.getElementById("bookListPage").classList.remove("hidden");
}

function submitIssueReturn() {
    alert("Book issue/return request submitted");
    showBooks();
}

function hideAll() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("bookListPage").classList.add("hidden");
    document.getElementById("issueReturnPage").classList.add("hidden");
}
