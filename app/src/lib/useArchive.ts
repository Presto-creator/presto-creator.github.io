import { useEffect, useState } from 'react';
import { byCategory, type CategoryKey } from '../data';
import { hashTab } from './hash';

// Shared state for the full project archive: which group is showing (old page
// links pick it through the address) and which entry is open.
export function useArchive() {
  const [tab, setTab] = useState<CategoryKey>(() => hashTab() || 'modern');
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => {
      const t = hashTab();
      if (t) setTab(t);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return {
    tab,
    setTab: (t: CategoryKey) => {
      setTab(t);
      setOpen(null);
    },
    list: byCategory(tab),
    open,
    toggle: (id: string) => setOpen(o => (o === id ? null : id))
  };
}
