const studentsData = [
    { rollNumber: '240003000', name: 'student1', email: 'student1@college.edu', phone: '9876543210', department: 'Computer Science', gpa: '9' },
    { rollNumber: '240003001', name: 'student2', email: 'student2@college.edu', phone: '9876543211', department: 'Computer Science', gpa: '8.5' },
    { rollNumber: '240003002', name: 'student3', email: 'student3@college.edu', phone: '9876543212', department: 'Electronics', gpa: '8.8' },
    { rollNumber: '240003003', name: 'student4', email: 'student4@college.edu', phone: '9876543213', department: 'Mechanical', gpa: '7.9' },
    { rollNumber: '240003004', name: 'student5', email: 'student5@college.edu', phone: '9876543214', department: 'Computer Science', gpa: '9.2' },
    { rollNumber: '240003005', name: 'student6', email: 'student6@college.edu', phone: '9876543215', department: 'Civil', gpa: '8.1' },
    { rollNumber: '240003006', name: 'student7', email: 'student7@college.edu', phone: '9876543216', department: 'Electronics', gpa: '8.7' },
    { rollNumber: '240003007', name: 'student8', email: 'student8@college.edu', phone: '9876543217', department: 'Computer Science', gpa: '9.1' },
    { rollNumber: '240003008', name: 'student9', email: 'student9@college.edu', phone: '9876543218', department: 'Mechanical', gpa: '7.6' },
    { rollNumber: '240003009', name: 'student10', email: 'student10@college.edu', phone: '9876543219', department: 'Electronics', gpa: '8.3' },
    { rollNumber: '240003010', name: 'student11', email: 'student11@college.edu', phone: '9876543220', department: 'Computer Science', gpa: '8.9' },
    { rollNumber: '240003011', name: 'student12', email: 'student12@college.edu', phone: '9876543221', department: 'Civil', gpa: '8.2' },
    { rollNumber: '240003012', name: 'student13', email: 'student13@college.edu', phone: '9876543222', department: 'Electronics', gpa: '8.6' },
    { rollNumber: '240003013', name: 'student14', email: 'student14@college.edu', phone: '9876543223', department: 'Mechanical', gpa: '7.8' },
    { rollNumber: '240003014', name: 'student15', email: 'student15@college.edu', phone: '9876543224', department: 'Computer Science', gpa: '9.0' },
    { rollNumber: '240003015', name: 'student16', email: 'student16@college.edu', phone: '9876543225', department: 'Electronics', gpa: '8.4' },
    { rollNumber: '240003016', name: 'student17', email: 'student17@college.edu', phone: '9876543226', department: 'Civil', gpa: '8.5' },
    { rollNumber: '240003017', name: 'student18', email: 'student18@college.edu', phone: '9876543227', department: 'Mechanical', gpa: '7.9' },
    { rollNumber: '240003018', name: 'student19', email: 'student19@college.edu', phone: '9876543228', department: 'Computer Science', gpa: '8.8' },
    { rollNumber: '240003019', name: 'student20', email: 'student20@college.edu', phone: '9876543229', department: 'Electronics', gpa: '8.2' },
    { rollNumber: '240003020', name: 'student21', email: 'student21@college.edu', phone: '9876543230', department: 'Computer Science', gpa: '9.3' },
    { rollNumber: '240003021', name: 'student22', email: 'student22@college.edu', phone: '9876543231', department: 'Mechanical', gpa: '7.7' },
    { rollNumber: '240003022', name: 'student23', email: 'student23@college.edu', phone: '9876543232', department: 'Electronics', gpa: '8.9' },
    { rollNumber: '240003023', name: 'student24', email: 'student24@college.edu', phone: '9876543233', department: 'Civil', gpa: '8.0' },
    { rollNumber: '240003024', name: 'student25', email: 'student25@college.edu', phone: '9876543234', department: 'Computer Science', gpa: '8.6' },
    { rollNumber: '240003025', name: 'student26', email: 'student26@college.edu', phone: '9876543235', department: 'Electronics', gpa: '8.5' },
    { rollNumber: '240003026', name: 'student27', email: 'student27@college.edu', phone: '9876543236', department: 'Mechanical', gpa: '8.1' },
    { rollNumber: '240003027', name: 'student28', email: 'student28@college.edu', phone: '9876543237', department: 'Civil', gpa: '8.4' },
    { rollNumber: '240003028', name: 'student29', email: 'student29@college.edu', phone: '9876543238', department: 'Computer Science', gpa: '9.1' },
    { rollNumber: '240003029', name: 'student30', email: 'student30@college.edu', phone: '9876543239', department: 'Electronics', gpa: '8.7' },
];

const searchInput = document.getElementById('searchInput');
const studentTableBody = document.getElementById('studentTableBody');
const resultCount = document.getElementById('resultCount');
const clearBtn = document.getElementById('clearBtn');
const noData = document.getElementById('noData');
const loadingSpinner = document.getElementById('loadingSpinner');

let filteredStudents = [...studentsData];

searchInput.addEventListener('input', handleSearch);
clearBtn.addEventListener('click', clearSearch);

function handleSearch(e) {
    const searchTerm = e.target.value.trim().toLowerCase();
    
    showLoadingSpinner();
    
    setTimeout(() => {
        if (searchTerm === '') {
            filteredStudents = [...studentsData];
            clearBtn.style.display = 'none';
        } else {
            filteredStudents = studentsData.filter(student => {
                const name = student.name.toLowerCase();
                const rollNumber = student.rollNumber.toLowerCase();
                return name.includes(searchTerm) || rollNumber.includes(searchTerm);
            });
            clearBtn.style.display = 'inline-block';
        }
        
        renderStudents();
        hideLoadingSpinner();
    }, 200);
}

function renderStudents() {
    studentTableBody.innerHTML = '';
    
    if (filteredStudents.length === 0) {
        noData.style.display = 'block';
        resultCount.innerHTML = 'Showing <strong>0</strong> results';
        return;
    }
    
    noData.style.display = 'none';
    resultCount.innerHTML = `Showing <strong>${filteredStudents.length}</strong> results`;
    
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    filteredStudents.forEach(student => {
        const row = document.createElement('tr');
        
        const highlightedName = highlightText(student.name, searchTerm);
        const highlightedRoll = highlightText(student.rollNumber, searchTerm);
        
        row.innerHTML = `
            <td>${highlightedRoll}</td>
            <td>${highlightedName}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.department}</td>
            <td>${student.gpa}</td>
        `;
        
        studentTableBody.appendChild(row);
    });
}

function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${escapeRegex(searchTerm)})`, 'gi');
    return text.replace(regex, '<mark style="background-color: #fff3cd; color: #333; font-weight: 600; padding: 0 2px; border-radius: 2px;">$1</mark>');
}

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function clearSearch() {
    searchInput.value = '';
    filteredStudents = [...studentsData];
    clearBtn.style.display = 'none';
    searchInput.focus();
    renderStudents();
}

function showLoadingSpinner() {
    loadingSpinner.style.display = 'flex';
}

function hideLoadingSpinner() {
    loadingSpinner.style.display = 'none';
}

renderStudents();
