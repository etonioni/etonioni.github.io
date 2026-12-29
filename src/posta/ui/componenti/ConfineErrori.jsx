// Catches a failure while drawing the game, so the page does not go blank.
import { Component } from 'react';
import { Button } from '@carbon/react';
import { usaPartita } from '../../store/partita.js';
import { tx } from '../../testi/index.js';

export default class ConfineErrori extends Component {
  state = { errore: null };

  static getDerivedStateFromError(errore) {
    return { errore };
  }

  componentDidCatch(errore) {
    console.error(errore);
  }

  torna = () => {
    usaPartita.setState({ schermata: 'inizio', generazione: null, errore: null });
    this.setState({ errore: null });
  };

  render() {
    if (!this.state.errore) return this.props.children;
    return (
      <div className="posta-inizio" role="alert">
        <h2 className="card__title">{tx.errore.titolo}</h2>
        <p className="prose">{tx.errore.testo}</p>
        <Button kind="primary" onClick={this.torna}>
          {tx.errore.torna}
        </Button>
      </div>
    );
  }
}
