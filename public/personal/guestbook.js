// Shared guestbook backed by Cloud Firestore.
// Paste the web-app config from the Firebase console below (Project settings → Your apps).
// These values identify the project; they are not secrets. Access is controlled by
// the security rules in /firestore.rules, which only allow reading and adding valid notes.
const firebaseConfig = {
  apiKey: 'AIzaSyCDMeMBtBTFM0YX-YB4PRcUNajq-3nzUOg',
  authDomain: 'portfolio-c61fc.firebaseapp.com',
  projectId: 'portfolio-c61fc',
  appId: '1:783915101188:web:dc9ac818c1bb6526c79951',
};

const form = document.getElementById('gb');
const list = document.getElementById('entries');
const status = document.getElementById('gb-status');
const btn = form.querySelector('button[type=submit]');

function setStatus(text) { status.textContent = text; }

function render(docs) {
  list.replaceChildren();
  if (!docs.length) { setStatus('no notes yet. be the first to sign ✦'); return; }
  setStatus('');
  for (const d of docs) {
    const { name, message, createdAt } = d;
    const el = document.createElement('div'); el.className = 'entry';
    const b = document.createElement('b'); b.textContent = name;
    const s = document.createElement('small');
    s.textContent = createdAt?.toDate ? createdAt.toDate().toLocaleDateString('en-GB').replace(/\//g, '.') : 'just now';
    el.append(b, ' · ', s, document.createElement('br'), message);   // textContent only: no HTML injection
    list.append(el);
  }
}

if (!firebaseConfig.projectId) {
  form.querySelectorAll('input,textarea,button').forEach(el => (el.disabled = true));
  setStatus('the guestbook is opening soon ✦');
} else {
  const V = '13.4.0';
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp } =
    await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);

  const db = getFirestore(initializeApp(firebaseConfig));
  const notes = collection(db, 'guestbook');

  setStatus('loading notes…');
  onSnapshot(query(notes, orderBy('createdAt', 'desc'), limit(100)),
    snap => render(snap.docs.map(d => d.data())),
    () => setStatus("couldn't load notes right now. try again later"));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.website.value) return;                       // honeypot: bots fill hidden fields
    const last = +(localStorage.getItem('gb-last') || 0);
    if (Date.now() - last < 60_000) { setStatus('thanks! please wait a minute before signing again ♡'); return; }
    const name = form.n.value.trim().slice(0, 30), message = form.m.value.trim().slice(0, 200);
    if (!name || !message) return;
    btn.disabled = true; setStatus('signing…');
    try {
      await addDoc(notes, { name, message, createdAt: serverTimestamp() });
      try { localStorage.setItem('gb-last', String(Date.now())); } catch {}
      form.reset(); setStatus('thank you for signing ♡');
    } catch {
      setStatus("couldn't save your note. please try again");
    } finally { btn.disabled = false; }
  });
}
