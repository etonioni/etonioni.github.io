import { InlineNotification } from '@carbon/react';
import { it } from '../../testi/it.js';

export default function Errore({ chiave, onClose }) {
  if (!chiave) return null;
  return (
    <InlineNotification
      kind="error"
      lowContrast
      hideCloseButton={!onClose}
      onCloseButtonClick={onClose}
      title={it.salvataggio.errori[chiave] ?? it.salvataggio.errori['file-non-valido']}
    />
  );
}
