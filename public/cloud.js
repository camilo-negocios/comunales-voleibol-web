/* Conexión con Firebase: marcadores compartidos en Firestore y acceso del administrador */
import { firebaseConfig } from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/13.5.0/';
const VB = window.VB;

if (firebaseConfig.apiKey) {
  start().catch(e => {
    console.error(e);
    VB.onError('No se pudieron cargar los marcadores más recientes. Revisa tu conexión y recarga la página.');
  });
}

async function start() {
  const [{ initializeApp }, A, F] = await Promise.all(
    ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map(f => import(SDK + f))
  );
  const app = initializeApp(firebaseConfig);
  const auth = A.getAuth(app), db = F.getFirestore(app);
  const ref = F.doc(db, 'torneos', 'voleibol-2026');
  const parse = snap => VB.normalize(snap.exists() ? JSON.parse(snap.data().data) : null);

  let queue = Promise.resolve(), pending = 0, latest = null;
  const publish = () => { if (!pending && latest) VB.onRemote(latest); };

  F.onSnapshot(ref, snap => {
    // sin conexión y sin copia local: no hay nada confiable que mostrar todavía
    if (snap.metadata.fromCache && !snap.exists()) return;
    latest = parse(snap); publish();
  }, e => {
    console.error(e);
    VB.onError('No se pudieron leer los marcadores más recientes.');
  });

  /* Los cambios se guardan en orden y sobre la versión más reciente de la nube,
     para que dos administradores no se sobrescriban. */
  function commit(mutate) {
    pending++;
    const run = queue.then(async () => {
      latest = await F.runTransaction(db, async tx => {
        const data = parse(await tx.get(ref));
        mutate(data);
        tx.set(ref, { data: JSON.stringify(data), updatedAt: F.serverTimestamp(), updatedBy: auth.currentUser.uid });
        return data;
      });
    }).finally(() => { pending--; publish(); });
    queue = run.catch(() => {});
    return run;
  }

  A.onAuthStateChanged(auth, async user => {
    if (!user) return VB.onAuth(null);
    try {
      const adm = await F.getDoc(F.doc(db, 'admins', user.uid));
      if (adm.exists()) return VB.onAuth(user.email);
      await A.signOut(auth);
      VB.onError('Esa cuenta no tiene permiso de administrador.');
    } catch (e) {
      console.error(e);
      VB.onError('No se pudo comprobar el permiso de administrador. Recarga la página.');
    }
  });

  VB.setCloud({
    login: (email, pass) => A.signInWithEmailAndPassword(auth, email, pass),
    logout: () => A.signOut(auth),
    commit
  });
}
