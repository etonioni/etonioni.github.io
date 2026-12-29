import { InlineNotification } from '@carbon/react';
import { tx } from '../../testi/index.js';

export default function Errore({ chiave, onClose }) {
  if (!chiave) return null;
  return (
    <InlineNotification
      kind="error"
      lowContrast
      hideCloseButton={!onClose}
      onCloseButtonClick={onClose}
      title={tx.salvataggio.errori[chiave] ?? tx.salvataggio.errori['file-non-valido']}
    />
  );
}
