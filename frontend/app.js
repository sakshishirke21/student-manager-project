// Student Manager Frontend App

const API_BASE_URL = 'http://localhost:5001/api';
let authToken = localStorage.getItem('authToken');
let currentUser = null;

// DOM elements
const dashboard = document.getElementById('dashboard');
const studentsPage = document.getElementById('students');
const studentsList = document.getElementById('studentsList');
const authSection = document.getElementById('authSection');
const userSection = document.getElementById('userSection');
const userInfo = document.getElementById('userInfo');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    checkAuth();
});

// Setup event listeners
function setupEventListeners() {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Register form
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Student form
    document.getElementById('studentForm').addEventListener('submit', handleStudentSubmit);
}

// Check authentication status
function checkAuth() {
    if (authToken) {
        // Verify token
        fetch(`${API_BASE_URL}/students`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        })
        .then(response => {
            if (response.ok) {
                showAuthenticatedView();
                loadStudents();
            } else {
                logout();
            }
        })
        .catch(() => logout());
    } else {
        showUnauthenticatedView();
    }
}

// Show authenticated view
function showAuthenticatedView() {
    authSection.style.display = 'none';
    userSection.style.display = 'flex';
    userInfo.textContent = `Welcome, ${currentUser ? currentUser.username : 'User'}`;
    showPage('students');
}

// Show unauthenticated view
function showUnauthenticatedView() {
    authSection.style.display = 'flex';
    userSection.style.display = 'none';
    showPage('dashboard');
}

// Show page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
            showAuthenticatedView();
            loadStudents();
            showMessage('Login successful!', 'success');
        } else {
            showMessage(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        showMessage('Network error', 'error');
    }
}

// Handle register
async function handleRegister(e) {
    e.preventDefault();

    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
            showMessage('Registration successful! Please login.', 'success');
        } else {
            showMessage(data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        showMessage('Network error', 'error');
    }
}

// Logout
function logout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('authToken');
    showUnauthenticatedView();
    showPage('dashboard');
}

// Load students
async function loadStudents() {
    try {
        const response = await fetch(`${API_BASE_URL}/students`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            const students = await response.json();
            displayStudents(students);
        } else if (response.status === 401) {
            logout();
        } else {
            showMessage('Failed to load students', 'error');
        }
    } catch (error) {
        showMessage('Network error', 'error');
    }
}

// Display students
function displayStudents(students) {
    studentsList.innerHTML = '';

    if (students.length === 0) {
        studentsList.innerHTML = '<div class="col-12"><p class="text-center">No students found. Add your first student!</p></div>';
        return;
    }

    students.forEach(student => {
        const studentCard = `
            <div class="col-md-6 col-lg-4">
                <div class="card student-card h-100">
                    <div class="card-body">
                        <h5 class="card-title">${student.name}</h5>
                        <p class="card-text">
                            <strong>Email:</strong> ${student.email}<br>
                            <strong>Course:</strong> ${student.course}<br>
                            <strong>Age:</strong> ${student.age}
                        </p>
                        <div class="btn-group">
                            <button class="btn btn-sm btn-outline-primary" onclick="editStudent(${student.id})">Edit</button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${student.id})">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        studentsList.insertAdjacentHTML('beforeend', studentCard);
    });
}

// Show add student modal
function showAddStudentModal() {
    document.getElementById('studentModalTitle').textContent = 'Add Student';
    document.getElementById('studentId').value = '';
    document.getElementById('studentForm').reset();
    new bootstrap.Modal(document.getElementById('studentModal')).show();
}

// Edit student
async function editStudent(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/students/${id}`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            const student = await response.json();
            document.getElementById('studentModalTitle').textContent = 'Edit Student';
            document.getElementById('studentId').value = student.id;
            document.getElementById('studentName').value = student.name;
            document.getElementById('studentEmail').value = student.email;
            document.getElementById('studentCourse').value = student.course;
            document.getElementById('studentAge').value = student.age;
            new bootstrap.Modal(document.getElementById('studentModal')).show();
        } else {
            showMessage('Failed to load student', 'error');
        }
    } catch (error) {
        showMessage('Network error', 'error');
    }
}

// Handle student form submit
async function handleStudentSubmit(e) {
    e.preventDefault();

    const id = document.getElementById('studentId').value;
    const studentData = {
        name: document.getElementById('studentName').value,
        email: document.getElementById('studentEmail').value,
        course: document.getElementById('studentCourse').value,
        age: parseInt(document.getElementById('studentAge').value)
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_BASE_URL}/students/${id}` : `${API_BASE_URL}/students`;

    try {
        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(studentData)
        });

        const data = await response.json();

        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('studentModal')).hide();
            loadStudents();
            showMessage(`Student ${id ? 'updated' : 'added'} successfully!`, 'success');
        } else {
            showMessage(data.message || 'Failed to save student', 'error');
        }
    } catch (error) {
        showMessage('Network error', 'error');
    }
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/students/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            loadStudents();
            showMessage('Student deleted successfully!', 'success');
        } else {
            showMessage('Failed to delete student', 'error');
        }
    } catch (error) {
        showMessage('Network error', 'error');
    }
}

// Show login modal
function showLoginModal() {
    new bootstrap.Modal(document.getElementById('loginModal')).show();
}

// Show register modal
function showRegisterModal() {
    new bootstrap.Modal(document.getElementById('registerModal')).show();
}

// Show message
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.alert');
    existingMessages.forEach(msg => msg.remove());

    const alertClass = type === 'error' ? 'alert-danger' : 'alert-success';
    const alert = document.createElement('div');
    alert.className = `alert ${alertClass} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.querySelector('.container').insertBefore(alert, document.querySelector('.container').firstChild);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}