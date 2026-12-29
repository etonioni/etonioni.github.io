// Site data that does not depend on the language. The words are in src/i18n/sito.js.

export const profile = {
  site: 'tonio.work',
  // ASCII crowd shown in the hero: heads seen from above, 72 characters wide and 21 lines,
  // scaled to the full page width. String.raw keeps the backslashes; the block starts and
  // ends with a newline (a trailing \ would escape the backtick), removed by slice(1, -1).
  asciiArt: String.raw`
(-_-)(O_O)(O_O)(o_o)  (o_o)(._.)(o_o)  (o.o)  (o_o) (-.-) (o.o)  (-_-)(o
  (o.o)[O_O]  (^_^) (-_-)  (-_-)(o_o) (o_o)(^_^)  (u_u) (._.)(o.o) (-_-)
.o]  (-_-)(-.-)(^_^)[O_O](o_o) [o_o]  (-_-)  (o.o)(o_o)(o_o)(o_o)(o.o)
 (o_o)(-_-)[o_o](._.)(o_o)  (._.){-_-}(._.)  (._.)(o_o) (-.-){o_o}(o_o)
.-)(O_O) (-_-)[^_^] (O_O)  (^_^)(-_-)(-_-) (-_-) (o_o)(-.-) (u_u)  (o.o)
(O_O) (o_o) (o_o)(o.o) (o.o)  (o_o)(-.-)(o_o)(o_o){o_o}(-_-) {^_^}  (o_o
)(-_-)  (o.o) (-_-)  (o.o) (-_-) {o.o} {O_O}(o_o)  (-_-) [o.o](u_u)(-.-)
  (._.) {O_O} (._.)  (-_-)(._.)(o_o){._.}[._.]  (o_o)[._.](^_^) (-_-)(-.
_-)[o.o](._.){._.}  (o_o) (o.o) (o.o)  (o_o)(^_^)(o_o)(o_o) (-.-) (._.)(
(^_^){^_^}(._.) (o_o)[o.o] (^_^)(o.o)(O_O) (-_-) [-_-] (o_o) (-_-)  (o_o
o.o)[^_^]  (O_O) (u_u)(^_^) (O_O)  {O_O}[-_-] {^_^}  (o_o)(u_u)  [^_^](O
o_o)(^_^) [^_^](^_^) (^_^) {._.}(O_O)(o_o) (^_^)(-_-) [o_o]  [o_o](^_^)
_^) (o_o)(^_^) (O_O)(o_o)(-_-){o_o}(u_u) (o.o)[-.-](-_-)  (o_o)[-_-] (o_
 (^_^) (-_-) (^_^)(o.o) (o.o)[o.o]  (O_O) (^_^)(o_o)  (o_o)(^_^)(O_O) (o
(o_o) (._.)(._.)(o_o) (O_O)  [o.o] (-.-)(u_u)(O_O)(O_O) (o_o)(^_^)(-.-)
(-_-){-_-}{O_O} (-_-)(o.o) [^_^] {u_u}[o.o](o_o) (^_^)(O_O)(u_u) {^_^} (
o)  (-_-){O_O}(o.o)(o_o)(o.o) (O_O)  (-_-) (-.-)  (._.)  (-.-)(o_o)  (o.
 [._.] [-_-] (o_o)(o.o) (o_o) (o.o) (o_o) (-.-)(._.) (u_u) (-_-)(o.o) (-
)(u_u) (-_-)(._.)(o_o) (-.-)(o_o){o.o}(._.)(O_O)(-.-) (._.) [o.o][o_o] (
(._.)[O_O] (O_O)(o_o)  (o_o) [u_u]{o_o} (-_-) (-.-)  [-_-][-.-] (-_-) {^
.-) (O_O)(^_^)(u_u)[o_o](o.o)(o.o)(-.-)  (^_^)(-.-)  (^_^) (-.-) (^_^)
`.slice(1, -1),
};

export const contact = {
  // The message is in src/i18n/sito.js, one per language.
  // Anonymous Proton mailbox. Planned: hello@tonio.work forwarded here via ImprovMX.
  email: 'tonio.work@proton.me',
};
