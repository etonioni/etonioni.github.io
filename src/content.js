// All site copy lives here, taken from sito-personale-spec.md.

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

// GitHub Releases of tonio-work/postgres-fx. The file name contains the version:
// update href, label and version at every new release.
export const download = {
  version: '3.1.24',
  description: 'A free PostgreSQL client: SQL editor, data editing, ER diagrams and schema comparison.',
  files: [
    {
      label: 'Windows x64 installer (.exe, 45 MB)',
      href: 'https://github.com/tonio-work/postgres-fx/releases/download/3_1_24/PostgresFx-3.1.24-setup-x64.exe',
    },
  ],
};

export const contact = {
  message:
    'Questions or feedback? Write me an email.',
  // Anonymous Proton mailbox. Planned: hello@tonio.work forwarded here via ImprovMX.
  email: 'tonio.work@proton.me',
};
