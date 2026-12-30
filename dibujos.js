// Dibujos provisionales, por id de producto.
const DIBUJOS = {
  'casco-de-seguridad-abs': '<path d="M60 112C64 138 84 150 104 150C124 150 144 138 150 112" fill="none" stroke="#14241b" stroke-width="5"/><path d="M52 104C50 54 76 30 104 30C134 30 158 56 156 104Z" fill="#ffc91f"/><path d="M126 38C146 50 158 72 156 104H134C138 78 136 56 126 38Z" fill="#e5a800"/><path d="M90 32C92 22 116 22 120 32C126 56 128 80 128 104H84C84 80 86 56 90 32Z" fill="#ffdc66"/><path d="M38 108C38 99 46 99 54 99H156C164 99 172 101 170 110C168 119 160 117 152 116C116 111 92 111 58 116C48 118 38 118 38 108Z" fill="#d99c00"/>',
  'guante-tejido-con-nitrilo': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#2f3a36" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#2f3a36"/><path d="M71 108H130L126 128H76Z" fill="#9aa8a1"/><path d="M76 126H126V148H76Z" fill="#9aa8a1"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/>',
  'guante-tejido-con-latex': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#d8661c" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#d8661c"/><path d="M71 108H130L126 128H76Z" fill="#f0c33a"/><path d="M76 126H126V148H76Z" fill="#f0c33a"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/>',
  'guante-de-latex-corrugado': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#2468a8" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#2468a8"/><path d="M71 108H130L126 128H76Z" fill="#c9d3ce"/><path d="M76 126H126V148H76Z" fill="#c9d3ce"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M78 84Q85 78 92 84T106 84T122 84M78 96Q85 90 92 96T106 96T122 96" fill="none" stroke="#9cc4ea" stroke-width="3"/>',
  'guante-doble-inmersion-de-nitrilo': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#1c7a4a" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#1c7a4a"/><path d="M71 108H130L126 128H76Z" fill="#2f3a36"/><path d="M76 126H126V148H76Z" fill="#2f3a36"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M78 54V44M93 42V30M108 44V32M123 56V46M56 88L50 82" fill="none" stroke="#0b4a2b" stroke-width="14"/>',
  'guante-anticorte-a3': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#7c8a84" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#7c8a84"/><path d="M71 108H130L126 128H76Z" fill="#c4161c"/><path d="M76 126H126V148H76Z" fill="#c4161c"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M84 98L112 80" fill="none" stroke="#ffffff" stroke-width="4"/>',
  'guante-tejido-anticorte': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#b4bfb9" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#b4bfb9"/><path d="M71 108H130L126 128H76Z" fill="#5d6b64"/><path d="M76 126H126V148H76Z" fill="#5d6b64"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M84 98L112 80" fill="none" stroke="#ffffff" stroke-width="4"/>',
  'guante-de-lana-con-puntos-pvc': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#e4ddcb" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#e4ddcb"/><path d="M71 108H130L126 128H76Z" fill="#b9ae92"/><path d="M76 126H126V148H76Z" fill="#b9ae92"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M82 82h0M94 82h0M106 82h0M118 82h0M82 94h0M94 94h0M106 94h0M118 94h0M82 106h0M94 106h0M106 106h0M118 106h0M78 56h0M93 46h0M108 48h0M123 58h0" fill="none" stroke="#2468a8" stroke-width="6"/>',
  'guante-de-lona-con-latex': '<path d="M78 82V44M93 78V30M108 78V32M123 82V46M74 106L50 82" fill="none" stroke="#c79a4b" stroke-width="14"/><path d="M71 74H130V112H71Z" fill="#c79a4b"/><path d="M71 108H130L126 128H76Z" fill="#ead9b0"/><path d="M76 126H126V148H76Z" fill="#ead9b0"/><path d="M80 136H122" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M78 78H122" fill="none" stroke="#8b6522" stroke-width="3"/>',
  'bota-para-cuarto-frio': '<path d="M66 18H112V88C130 96 156 98 162 122V136H66Z" fill="#f7f7f2"/><path d="M66 18H112V32H66Z" fill="#c4161c"/><path d="M66 18H112V88C130 96 156 98 162 122V136H66Z" fill="none" stroke="#8a9690" stroke-width="3"/><path d="M138 102C154 106 162 113 162 124V136H128C126 120 130 108 138 102Z" fill="#aab5af"/><path d="M62 134H166V148H62Z" fill="#4a5751"/>',
  'chaleco-de-poliester': '<path d="M64 24L84 16L100 54L116 16L136 24L142 62V146H58V62Z" fill="#cfe11a"/><path d="M78 24V144M122 24V144M62 112H138" fill="none" stroke="#cfd6d2" stroke-width="9"/><path d="M100 56V144" fill="none" stroke="#14241b" stroke-width="3"/>',
  'chaleco-de-poliester-y-malla': '<path d="M64 24L84 16L100 54L116 16L136 24L142 62V146H58V62Z" fill="#f47a20"/><path d="M66 70H134M64 84H136M64 98H136M64 126H136M88 60V142M110 60V142" fill="none" stroke="#ffb27a" stroke-width="2"/><path d="M78 24V144M122 24V144M62 112H138" fill="none" stroke="#cfd6d2" stroke-width="9"/><path d="M100 56V144" fill="none" stroke="#14241b" stroke-width="3"/>',
  'producto-mascarillas': '<path d="M56 62C28 58 26 104 56 100M144 62C172 58 174 104 144 100" fill="none" stroke="#8a9690" stroke-width="4"/><path d="M54 54C84 42 116 42 146 54V102C126 124 74 124 54 102Z" fill="#8cc1e6"/><path d="M58 70H142M58 84H142M60 98H140" fill="none" stroke="#5a9ccb" stroke-width="3"/>',
  'redecillas-para-el-cabello': '<path d="M46 108C42 50 72 28 100 28C128 28 158 50 154 108Z" fill="#dbe8f2"/><path d="M70 40L132 106M96 30L150 88M50 76L82 106M130 40L68 106M104 30L50 88M150 76L118 106" fill="none" stroke="#8fb0c8" stroke-width="2"/><path d="M46 110H154" fill="none" stroke="#5a9ccb" stroke-width="9"/>',
  'cono-de-senalizacion': '<path d="M90 20H110L136 132H64Z" fill="#f2641a"/><path d="M82 54H118L124.500 82H75.500Z" fill="#ffffff"/><path d="M48 130H152V146H48Z" fill="#c44a0c"/>',
  'barril-plastico': '<path d="M68 20H132L140 138H60Z" fill="#f2641a"/><path d="M66 44H134L135.500 66H64.500Z" fill="#ffffff"/><path d="M63 90H137L138.500 112H61.500Z" fill="#ffffff"/><path d="M52 136H148V148H52Z" fill="#2f3a36"/>',
  'triangulo-de-senalizacion': '<path d="M100 30L152 124H48Z" fill="none" stroke="#c4161c" stroke-width="18"/><path d="M100 30L152 124H48Z" fill="none" stroke="#ff8a5c" stroke-width="5"/><path d="M70 146H130" fill="none" stroke="#2f3a36" stroke-width="7"/>',
  'malla-de-seguridad': '<path d="M44 44H156M44 62H156M44 80H156M44 98H156M44 116H156M62 38V122M80 38V122M98 38V122M116 38V122M134 38V122" fill="none" stroke="#f2641a" stroke-width="5"/><path d="M42 24V146M158 24V146" fill="none" stroke="#5d6b64" stroke-width="8"/>'
};
// Color principal de cada dibujo: es el que cambia con la paleta.
const COLOR_BASE = {
  'guante-tejido-con-nitrilo': '#2f3a36',
  'guante-tejido-con-latex': '#d8661c',
  'guante-de-latex-corrugado': '#2468a8',
  'guante-doble-inmersion-de-nitrilo': '#1c7a4a',
  'guante-anticorte-a3': '#7c8a84',
  'guante-tejido-anticorte': '#b4bfb9',
  'guante-de-lana-con-puntos-pvc': '#e4ddcb',
  'guante-de-lona-con-latex': '#c79a4b',
  'bota-para-cuarto-frio': '#f7f7f2',
  'chaleco-de-poliester': '#cfe11a',
  'chaleco-de-poliester-y-malla': '#f47a20',
  'producto-mascarillas': '#8cc1e6',
  'redecillas-para-el-cabello': '#dbe8f2',
  'cono-de-senalizacion': '#f2641a',
  'barril-plastico': '#f2641a',
  'triangulo-de-senalizacion': '#c4161c',
  'malla-de-seguridad': '#f2641a'
};
