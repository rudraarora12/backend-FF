import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from '@firebase/auth';
import { userStore } from '../data/users';
import { experiences as bundledReports } from '../data/experiences';
import { api, loadReports } from '../services/api';
import { experienceService } from '../services/experienceService';
import { auth, backendEnabled } from '../services/firebaseClient';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => backendEnabled ? null : userStore.getUser());
  const [isLoggedIn, setIsLoggedIn] = useState(() => !backendEnabled && userStore.isLoggedIn());
  const [authReady, setAuthReady] = useState(!backendEnabled);
  const [profileStatus, setProfileStatus] = useState(backendEnabled ? 'loading' : 'ready');
  const [reports, setReports] = useState(() => backendEnabled ? bundledReports : experienceService.getAllExperiences());
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState({ open: false, title: '', content: null });
  const profileVersion = useRef(0);
  const pendingBookmarks = useRef(new Set());

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(previous => [...previous, { id, message, type }]);
    setTimeout(() => setToasts(previous => previous.filter(item => item.id !== id)), 3500);
  }, []);

  useEffect(() => {
    if (!backendEnabled) return;
    const controller = new AbortController();
    loadReports(controller.signal).then(incoming => {
      setReports(existing => {
        const incomingIds = new Set(incoming.map(report => report.id));
        return [...existing.filter(report => !incomingIds.has(report.id)), ...incoming];
      });
    }).catch(error => {
      if (error.name !== 'AbortError') showToast('Shared reports are unavailable. Showing bundled reports.', 'info');
    });
    return () => controller.abort();
  }, [showToast]);

  useEffect(() => {
    if (!auth) return;
    let controller;
    const unsubscribe = onAuthStateChanged(auth, identity => {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      const version = ++profileVersion.current;
      setIsLoggedIn(Boolean(identity));
      setAuthReady(true);
      setProfileStatus(identity ? 'loading' : 'ready');
      if (!identity) {
        setUser(null);
        return;
      }
      setUser(previous => previous?.id === identity.uid ? previous : {
        id: identity.uid,
        name: identity.displayName || 'Student',
        email: identity.email,
        bookmarks: {},
      });
      api('/me', { authenticated: true, signal }).then(profile => {
        if (signal.aborted || profileVersion.current !== version) return;
        setUser(profile);
        setProfileStatus('ready');
      }).catch(error => {
        if (signal.aborted || profileVersion.current !== version) return;
        setProfileStatus('error');
        showToast(error.message, 'info');
      });
    });
    return () => {
      unsubscribe();
      controller?.abort();
    };
  }, [showToast]);

  async function login(email, password) {
    if (auth) {
      await signInWithEmailAndPassword(auth, email, password);
      setIsLoggedIn(true);
      setAuthReady(true);
      return;
    }
    userStore.login();
    setIsLoggedIn(true);
    setUser({ ...userStore.getUser() });
  }

  async function register({ email, password, name, college, graduationYear }) {
    if (!auth) return login();
    const { user: identity } = await createUserWithEmailAndPassword(auth, email, password);
    setIsLoggedIn(true);
    setAuthReady(true);
    profileVersion.current++;
    try {
      const profile = await api('/me/profile', {
        method: 'PUT',
        authenticated: true,
        body: { name, college, graduationYear },
      });
      if (auth.currentUser?.uid === identity.uid) {
        setUser(profile);
        setProfileStatus('ready');
      }
    } catch {
      await updateProfile(identity, { displayName: name }).catch(() => {});
      if (auth.currentUser?.uid === identity.uid) {
        setUser(previous => ({ ...previous, id: identity.uid, email, name }));
        setProfileStatus('error');
      }
      showToast('Your account was created, but your student profile could not be saved.', 'info');
      return;
    }
  }

  async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
    setIsLoggedIn(true);
    setAuthReady(true);
  }

  async function logout() {
    if (auth) {
      await signOut(auth);
      setIsLoggedIn(false);
      setUser(null);
      return;
    }
    userStore.logout();
    setIsLoggedIn(false);
  }

  const bookmarkStatus = isLoggedIn && !user ? 'loading' : profileStatus;

  function isBookmarked(type, id) {
    return Boolean(user?.bookmarks?.[type]?.includes(id));
  }

  async function toggleBookmark(type, id) {
    if (!backendEnabled) {
      const added = userStore.toggleBookmark(type, id);
      setUser({ ...userStore.getUser() });
      return added;
    }
    const key = `${type}/${id}`;
    if (bookmarkStatus === 'loading' || pendingBookmarks.current.has(key)) return null;
    if (bookmarkStatus === 'error') throw new Error('Refresh the page to reload your bookmarks.');
    pendingBookmarks.current.add(key);
    try {
      const saved = !isBookmarked(type, id);
      const updated = await api('/me/bookmarks/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), {
        method: 'PUT', authenticated: true, body: { saved },
      });
      setUser(previous => {
        if (!previous || previous.id !== updated.id) return previous;
        const items = new Set(previous.bookmarks[type] || updated.bookmarks[type]);
        if (saved) items.add(id);
        else items.delete(id);
        return { ...updated, bookmarks: { ...updated.bookmarks, ...previous.bookmarks, [type]: [...items] } };
      });
      return saved;
    } finally {
      pendingBookmarks.current.delete(key);
    }
  }

  async function createExperience(form) {
    const report = backendEnabled
      ? await api('/experiences', { method: 'POST', body: form, authenticated: true })
      : experienceService.saveExperience(form);
    setReports(existing => [report, ...existing.filter(item => item.id !== report.id)]);
    return report;
  }

  function applyModeration(report) {
    setReports(existing => {
      const others = existing.filter(item => item.id !== report.id);
      return report.moderationStatus === 'Flagged' ? others : [report, ...others];
    });
  }

  const removeToast = useCallback(id => setToasts(previous => previous.filter(item => item.id !== id)), []);
  const openModal = useCallback((title, content) => setModal({ open: true, title, content }), []);
  const closeModal = useCallback(() => setModal({ open: false, title: '', content: null }), []);

  return (
    <AppContext.Provider value={{
      user, isLoggedIn, authReady, bookmarkStatus, login, loginWithGoogle, register, logout, toggleBookmark, isBookmarked,
      reports, createExperience, applyModeration, toasts, showToast, removeToast, modal, openModal, closeModal,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
