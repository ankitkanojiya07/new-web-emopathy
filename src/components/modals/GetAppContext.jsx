import { createContext, useCallback, useContext, useState } from 'react';
import GetAppModal from './GetAppModal.jsx';

const GetAppContext = createContext({ openGetApp: () => {} });

/** Lets any button on the site open the "Get the App" modal. */
export function GetAppProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openGetApp = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <GetAppContext.Provider value={{ openGetApp }}>
      {children}
      <GetAppModal open={open} onClose={close} />
    </GetAppContext.Provider>
  );
}

export function useGetApp() {
  return useContext(GetAppContext);
}
