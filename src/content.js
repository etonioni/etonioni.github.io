// Site data that does not depend on the language. The words are in src/i18n/sito.js.

export const profile = {
  site: 'tonio.work',
  // ASCII seascape shown in the hero, 72 characters wide: it is scaled to the full
  // page width. String.raw keeps the backslashes; the block starts and ends with a
  // newline (a trailing \ would escape the backtick), removed by slice(1, -1).
  asciiArt: String.raw`
                                         .--.
                                     .--(    ).
           \/                       (___.__)__)
       .--.                 \/                            \  |  /
     .(    ).     |>           \/     .-.                  .---.
    (___.____)    |                 (__.__)             --(     )--
                 /|\                            \/         ${"`"}---'
                / | \                                     /  |  \
               /  |  \
              /   |   \
             /____|____\
~^~^~~^~~^\_______________/~^~~^~~~^~^~~^~~^~^~~^~~~^~^~~^~~^~^~~^~~~^~^
  ~    ~~     ~      ~~~     ~    ~~      ~     ~~~    ~      ~~    ~
 ~~~      ~      ~~      ~~~      ~     ~~~      ~      ~~      ~~~
     ~~      ~~~     ~      ~~      ~~~      ~      ~~~     ~      ~~
            ><>                                      o
                               <><                    o        ><((('>
       )                                      )      .                (
      (          ><>        )                (                       )
       )   ( )             (        .-.       )        <><          (
  _____(____)_)_____.______)_______(___)______(____________,_______)____
`.slice(1, -1),
};

export const contact = {
  // The message is in src/i18n/sito.js, one per language.
  // Anonymous Proton mailbox. Planned: hello@tonio.work forwarded here via ImprovMX.
  email: 'tonio.work@proton.me',
};
