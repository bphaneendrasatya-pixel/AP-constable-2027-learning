// Lightweight IndexedDB + localStorage offline cache & sync queue for AP CONSTABLE 2027

const DB_NAME = 'ap_constable_2027_offline';
const DB_VERSION = 1;
const STORES = ['books', 'courses', 'ca', 'sync_queue'];

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const s of STORES) {
        if (!db.objectStoreNames.contains(s)) {
          db.createObjectStore(s, { keyPath: 'id' });
        }
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut(storeName, record) {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(record);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    localStorage.setItem(`offline_${storeName}_${record.id}`, JSON.stringify(record));
    return true;
  }
}

async function idbGet(storeName, id) {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    const raw = localStorage.getItem(`offline_${storeName}_${id}`);
    return raw ? JSON.parse(raw) : null;
  }
}

async function idbGetAll(storeName) {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    const items = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(`offline_${storeName}_`)) {
        items.push(JSON.parse(localStorage.getItem(k)));
      }
    }
    return items;
  }
}

async function idbDelete(storeName, id) {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    localStorage.removeItem(`offline_${storeName}_${id}`);
    return true;
  }
}

export async function saveOfflineBook(bundle) {
  return idbPut('books', { id: bundle.book.slug, ...bundle });
}

export async function getOfflineBook(slug) {
  return idbGet('books', slug);
}

export async function listOfflineBooks() {
  return idbGetAll('books');
}

export async function removeOfflineBook(slug) {
  return idbDelete('books', slug);
}

export async function saveOfflineCourse(bundle) {
  return idbPut('courses', { id: bundle.course_type, ...bundle });
}

export async function getOfflineCourse(courseType) {
  return idbGet('courses', courseType);
}

export async function saveOfflineCurrentAffairs(bundle) {
  return idbPut('ca', { id: 'latest_ca', ...bundle });
}

export async function getOfflineCurrentAffairs() {
  return idbGet('ca', 'latest_ca');
}

export async function queueOfflineAction(action) {
  const id = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  return idbPut('sync_queue', { id, queued_at: new Date().toISOString(), ...action });
}

export async function getPendingSyncQueue() {
  return idbGetAll('sync_queue');
}

export async function syncPendingOfflineActions(apiFetch) {
  if (!navigator.onLine) return { synced: 0, pending: (await getPendingSyncQueue()).length };
  const items = await getPendingSyncQueue();
  if (items.length === 0) return { synced: 0, pending: 0 };

  const res = await apiFetch('/api/courses/sync-offline', {
    method: 'POST',
    body: JSON.stringify({ items })
  });

  for (const it of items) {
    await idbDelete('sync_queue', it.id);
  }
  return { synced: res.synced || items.length, pending: 0 };
}
