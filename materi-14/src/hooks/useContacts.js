import { useEffect, useReducer, useState } from 'react';

function reducer(state, action) {
  switch (action.type) {
    case 'loading': return { ...state, status: 'loading' };
    case 'loaded': return { status: 'ready', contacts: action.contacts };
    case 'failed': return { ...state, status: 'error' };
    case 'add': return { ...state, contacts: [...state.contacts, action.contact] };
    case 'edit': return { ...state, contacts: state.contacts.map(contact =>
      contact.id === action.contact.id ? action.contact : contact) };
    case 'remove': return { ...state, contacts: state.contacts.filter(contact => contact.id !== action.id) };
    default: return state;
  }
}

export default function useContacts() {
  const [attempt, setAttempt] = useState(0);
  const [state, dispatch] = useReducer(reducer, { status: 'loading', contacts: [] });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      dispatch({ type: 'loading' });
      try {
        const response = await fetch(import.meta.env.BASE_URL + 'contacts.json', {
          signal: controller.signal, cache: 'no-store',
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const contacts = await response.json();
        if (!Array.isArray(contacts)) throw new Error('Fixture harus berupa array');
        if (!controller.signal.aborted) dispatch({ type: 'loaded', contacts });
      } catch {
        if (!controller.signal.aborted) dispatch({ type: 'failed' });
      }
    }

    load();
    return () => controller.abort();
  }, [attempt]);

  return { ...state, dispatch, retry: () => setAttempt(previous => previous + 1) };
}
