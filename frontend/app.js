// REPLACE THIS with your actual Cloud Run URL
const API_URL = 'https://notex-backend-226699587603.us-central1.run.app'; 

async function fetchNotes() {
    try {
        const response = await fetch(`${API_URL}/notes`);
        const notes = await response.json();
        
        const list = document.getElementById('notes-list');
        list.innerHTML = ''; 

        notes.forEach(note => {
            const div = document.createElement('div');
            div.className = 'note-card';
            // Added Buttons below
            div.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:start;">
                    <h3>${note.title}</h3>
                    <div>
                        <button onclick="editNote(${note.id}, '${note.title}', '${note.description}')" style="background:#fbbc04; margin-right:5px;">Edit</button>
                        <button onclick="deleteNote(${note.id})" style="background:#ea4335;">Delete</button>
                    </div>
                </div>
                <p>${note.description}</p>
                <small>${new Date(note.created_at).toLocaleString()}</small>
            `;
            list.appendChild(div);
        });
    } catch (error) {
        console.error('Error fetching notes:', error);
    }
}

// NEW: Delete Function
window.deleteNote = async (id) => {
    if(!confirm("Are you sure you want to delete this note?")) return;
    
    await fetch(`${API_URL}/notes/${id}`, { method: 'DELETE' });
    fetchNotes(); // Refresh list
};

// NEW: Edit Function (Simple Prompt approach)
window.editNote = async (id, oldTitle, oldDesc) => {
    const newTitle = prompt("Edit Title:", oldTitle);
    const newDesc = prompt("Edit Description:", oldDesc);

    if (newTitle && newDesc) {
        await fetch(`${API_URL}/notes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle, description: newDesc })
        });
        fetchNotes(); // Refresh list
    }
};

document.getElementById('note-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;

    await fetch(`${API_URL}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
    });
    
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    fetchNotes();
});

fetchNotes();