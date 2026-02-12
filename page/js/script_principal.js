import vendas, {tabelar_vendas} from "./sections/vendas.js";
import dashboard from "./sections/dashboard.js"
import { logout } from "./sections/logout.js";

vendas()

const links = document.querySelectorAll('[id^="aside"]');
const sections = document.querySelectorAll('main > section');
let isTransitioning = false;

let test_var = localStorage.getItem('login');

if (test_var == null) {
    window.location.href = "../login.html";
}

links.forEach(link => {
    if (link.id == 'asideVendas') {link.addEventListener('click', () => tabelar_vendas())}
    if (link.id == 'asideDashboard') {link.addEventListener('click', () => dashboard())}
    if (link.id == 'asideLogout') {link.addEventListener('click', () => logout())}
    
    link.addEventListener('click', () => {
        if (isTransitioning) return;
        links.forEach(link => link.classList.remove('bg-indigo-500', 'shadow-md'));
        links.forEach(link => link.classList.add('hover:bg-gray-200'));
        link.classList.add('bg-indigo-500', 'shadow-md')
        link.classList.remove('hover:bg-gray-200')
        
        const targetId = 'content' + link.id.replace('aside', '');
        const target = document.getElementById(targetId);
        
        if (!target.classList.contains('hidden')) return;
        isTransitioning = true;

        const current = Array.from(sections).find(sec => !sec.classList.contains('hidden'));

        if (current) {
            current.classList.remove('opacity-100');
            current.classList.add('opacity-0');

            setTimeout(() => {
                current.classList.add('hidden');

                target.classList.remove('hidden');
                target.classList.remove('opacity-0');
                target.classList.add('opacity-100');
                isTransitioning = false;
            }, 300)
        }
    })
})

dashboard();