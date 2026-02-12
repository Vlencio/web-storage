export async function logout() {
    localStorage.removeItem('login');
    window.location.href = "../html/login.html";
}