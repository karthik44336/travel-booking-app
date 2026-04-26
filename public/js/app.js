const API_URL = 'http://localhost:5000/api';

// State
let currentUser = null;
let token = localStorage.getItem('token');

// DOM Elements
const authView = document.getElementById('authView');
const dashboardView = document.getElementById('dashboardView');
const adminView = document.getElementById('adminView');
const pendingView = document.getElementById('pendingView');
const navLinks = document.getElementById('navLinks');

// Init
async function init() {
    if (token) {
        await fetchUser();
    } else {
        showView('auth');
    }
}

// Fetch User Profile
async function fetchUser() {
    try {
        const res = await fetch(`${API_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        if (data.success) {
            currentUser = data.user;
            updateNav();
            
            if (currentUser.status === 'pending') {
                showView('pending');
            } else if (currentUser.role === 'admin') {
                showView('dashboard');
                loadItineraries();
                loadUsers();
            } else {
                showView('dashboard');
                loadItineraries();
            }
        } else {
            logout();
        }
    } catch (err) {
        console.error(err);
        logout();
    }
}

// UI Navigation
function showView(view) {
    authView.classList.add('hidden');
    dashboardView.classList.add('hidden');
    adminView.classList.add('hidden');
    pendingView.classList.add('hidden');

    if (view === 'auth') authView.classList.remove('hidden');
    if (view === 'dashboard') dashboardView.classList.remove('hidden');
    if (view === 'admin') adminView.classList.remove('hidden');
    if (view === 'pending') pendingView.classList.remove('hidden');
    
    updateNav();
}

function updateNav() {
    if (!currentUser) {
        navLinks.innerHTML = '';
        return;
    }

    let links = '';
    if (currentUser.status === 'approved' || currentUser.role === 'admin') {
        links += `<a href="#" onclick="showView('dashboard')">Dashboard</a>`;
    }
    if (currentUser.role === 'admin') {
        links += `<a href="#" onclick="showView('admin')">Admin</a>`;
    }
    links += `<a href="#" onclick="logout()" class="btn btn-secondary" style="padding: 5px 15px;">Logout</a>`;
    
    navLinks.innerHTML = links;
}

// Auth Logic
let isLogin = true;
const toggleAuth = document.getElementById('toggleAuth');
const authTitle = document.getElementById('authTitle');
const nameGroup = document.getElementById('nameGroup');
const authBtn = document.getElementById('authBtn');
const authForm = document.getElementById('authForm');

toggleAuth.addEventListener('click', (e) => {
    e.preventDefault();
    isLogin = !isLogin;
    if (isLogin) {
        authTitle.innerText = 'Welcome Back';
        nameGroup.classList.add('hidden');
        authBtn.innerText = 'Login';
        toggleAuth.innerText = "Don't have an account? Register";
    } else {
        authTitle.innerText = 'Create Account';
        nameGroup.classList.remove('hidden');
        authBtn.innerText = 'Register';
        toggleAuth.innerText = "Already have an account? Login";
    }
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const name = document.getElementById('name').value;

    const endpoint = isLogin ? '/auth/login' : '/auth/register';
    const body = isLogin ? { email, password } : { name, email, password };

    try {
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await res.json();

        if (data.success) {
            token = data.token;
            localStorage.setItem('token', token);
            await fetchUser();
        } else {
            alert(data.message);
        }
    } catch (err) {
        console.error(err);
        alert('Server error');
    }
});

function logout() {
    token = null;
    currentUser = null;
    localStorage.removeItem('token');
    showView('auth');
}

// Dashboard Logic
async function loadItineraries() {
    const dest = document.getElementById('filterDestination').value;
    const dateFrom = document.getElementById('filterDateFrom').value;
    const activity = document.getElementById('filterActivity').value;

    let query = '?';
    if (dest) query += `destination=${dest}&`;
    if (dateFrom) query += `startDate=${dateFrom}&`;
    if (activity) query += `activity=${activity}&`;

    try {
        const res = await fetch(`${API_URL}/itineraries${query}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        if (data.success) {
            renderItineraries(data.data);
        }
    } catch (err) {
        console.error(err);
    }
}

document.getElementById('applyFiltersBtn').addEventListener('click', loadItineraries);

function renderItineraries(items) {
    const list = document.getElementById('itinerariesList');
    list.innerHTML = '';

    if (items.length === 0) {
        list.innerHTML = '<p>No itineraries found.</p>';
        return;
    }

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'card itinerary-card';
        div.innerHTML = `
            <div class="destination">${item.title} <br><span style="font-size: 1rem; color: var(--text-muted); font-weight: 500;">${item.destination}</span></div>
            <div class="dates"><i class="fa-solid fa-calendar-days"></i> ${new Date(item.startDate).toLocaleDateString()} &rarr; ${new Date(item.endDate).toLocaleDateString()}</div>
            <p class="activities-text"><strong>Activities:</strong> ${item.activities.join(', ')}</p>
            <div class="creator-info"><i class="fa-solid fa-user-circle"></i> Created by: ${item.creator.name}</div>
        `;
        list.appendChild(div);
    });
}

// Admin Logic
async function loadUsers() {
    if (currentUser.role !== 'admin') return;

    try {
        const res = await fetch(`${API_URL}/admin/users`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        if (data.success) {
            renderUsers(data.data);
        }
    } catch (err) {
        console.error(err);
    }
}

function renderUsers(users) {
    const list = document.getElementById('usersList');
    list.innerHTML = '';

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="badge ${user.role === 'admin' ? 'badge-admin' : ''}">${user.role}</span></td>
            <td><span class="badge badge-${user.status}">${user.status}</span></td>
            <td>
                ${user.status === 'pending' ? `<button class="btn btn-primary" style="padding: 5px 10px; font-size: 0.8rem;" onclick="approveUser('${user._id}')">Approve</button>` : ''}
            </td>
        `;
        list.appendChild(tr);
    });
}

async function approveUser(id) {
    try {
        const res = await fetch(`${API_URL}/admin/users/${id}/status`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({ status: 'approved' })
        });
        const data = await res.json();
        
        if (data.success) {
            loadUsers();
        } else {
            alert(data.message);
        }
    } catch (err) {
        console.error(err);
    }
}

// Modal Logic
const createModal = document.getElementById('createModal');
document.getElementById('openCreateModalBtn').addEventListener('click', () => {
    createModal.classList.add('active');
});

document.getElementById('closeCreateModal').addEventListener('click', () => {
    createModal.classList.remove('active');
});

document.getElementById('createForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const body = {
        title: document.getElementById('createTitle').value,
        destination: document.getElementById('createDestination').value,
        startDate: document.getElementById('createStartDate').value,
        endDate: document.getElementById('createEndDate').value,
        activities: document.getElementById('createActivities').value.split(',').map(s => s.trim())
    };

    try {
        const res = await fetch(`${API_URL}/itineraries`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify(body)
        });
        const data = await res.json();
        
        if (data.success) {
            createModal.classList.remove('active');
            document.getElementById('createForm').reset();
            loadItineraries();
        } else {
            alert(data.message);
        }
    } catch (err) {
        console.error(err);
        alert('Server error');
    }
});

// Run
init();
