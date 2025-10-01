const API_URL = 'http://localhost:5000/contacts';

const form = document.getElementById('contact-form');
const contactList = document.getElementById('contact-list');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const contact = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value
  };

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contact)
  });

  form.reset();
  loadContacts();
});

async function loadContacts() {
  const res = await fetch(API_URL);
  const contacts = await res.json();

  contactList.innerHTML = '';
  contacts.forEach(contact => {
    const div = document.createElement('div');
    div.className = 'contact';
    div.innerHTML = `
      <strong>${contact.name}</strong><br/>
      ${contact.email}<br/>
      ${contact.phone}<br/>
      <button onclick="deleteContact(${contact.id})">Delete</button>
    `;
    contactList.appendChild(div);
  });
}

async function deleteContact(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadContacts();
}

loadContacts();
