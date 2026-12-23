import type { Lang } from '../i18n'

const de = {
  forge: 'Block forgen', done: 'Chain komplett', story: 'Story abspielen', storyStop: 'Story anhalten',
  level: 'Level', blocks: 'Blöcke', block: 'Block', forged: 'geforgt', beaten: 'Bezwungen',
  badges: 'Abzeichen', progress: 'Fortschritt und Abzeichen', close: 'Schließen', restart: 'Neu anfangen',
  restartNote: 'Löscht geforgte Blöcke und Abzeichen in diesem Browser.',
  unlocked: 'Abzeichen freigeschaltet', music: 'Musik', musicOn: 'Musik einschalten', musicOff: 'Musik ausschalten',
  musicPanel: 'Musik und Ton', volume: 'Lautstärke Musik', sounds: 'Soundeffekte', motion: 'Animationen', on: 'an', off: 'aus',
 failed: 'Dieser Titel ließ sich nicht laden.',
  finaleTitle: 'Chain komplett!', finaleText: 'Du hast jeden Block von 2026 und 2027 geforgt. Bereit für Version 4.0.',
  finaleBadges: 'Abzeichen', keepExploring: 'Weiter stöbern',
  heroCta: 'Forge dich Block für Block durch die Geschichte oder lass sie abspielen.',
}
const en: typeof de = {
  forge: 'Forge block', done: 'Chain complete', story: 'Play the story', storyStop: 'Pause the story',
  level: 'Level', blocks: 'blocks', block: 'Block', forged: 'forged', beaten: 'Beaten',
  badges: 'Badges', progress: 'Progress and badges', close: 'Close', restart: 'Start over',
  restartNote: 'Clears forged blocks and badges in this browser.',
  unlocked: 'Badge unlocked', music: 'Music', musicOn: 'Switch music on', musicOff: 'Switch music off',
  musicPanel: 'Music and sound', volume: 'Music volume', sounds: 'Sound effects', motion: 'Animations', on: 'on', off: 'off',
 failed: 'This track could not be loaded.',
  finaleTitle: 'Chain complete!', finaleText: 'You forged every block of 2026 and 2027. Ready for version 4.0.',
  finaleBadges: 'Badges', keepExploring: 'Keep exploring',
  heroCta: 'Forge your way through the story block by block, or let it play.',
}
const ptBR: typeof de = {
  forge: 'Forjar bloco', done: 'Chain completa', story: 'Ver a história', storyStop: 'Pausar a história',
  level: 'Nível', blocks: 'blocos', block: 'Bloco', forged: 'forjados', beaten: 'Superado',
  badges: 'Emblemas', progress: 'Progresso e emblemas', close: 'Fechar', restart: 'Recomeçar',
  restartNote: 'Apaga blocos forjados e emblemas neste navegador.',
  unlocked: 'Emblema desbloqueado', music: 'Música', musicOn: 'Ligar a música', musicOff: 'Desligar a música',
  musicPanel: 'Música e som', volume: 'Volume da música', sounds: 'Efeitos sonoros', motion: 'Animações', on: 'ligado', off: 'desligado',
  failed: 'Não foi possível carregar esta faixa.',
  finaleTitle: 'Chain completa!', finaleText: 'Você forjou todos os blocos de 2026 e 2027. Pronto para a versão 4.0.',
  finaleBadges: 'Emblemas', keepExploring: 'Continuar explorando',
  heroCta: 'Forje seu caminho pela história bloco a bloco, ou deixe tocar.',
}
const ru: typeof de = {
  forge: 'Выковать блок', done: 'Цепочка готова', story: 'Запустить историю', storyStop: 'Остановить историю',
  level: 'Уровень', blocks: 'блоков', block: 'Блок', forged: 'выковано', beaten: 'Пройдено',
  badges: 'Значки', progress: 'Прогресс и значки', close: 'Закрыть', restart: 'Начать заново',
  restartNote: 'Удаляет выкованные блоки и значки в этом браузере.',
  unlocked: 'Значок получен', music: 'Музыка', musicOn: 'Включить музыку', musicOff: 'Выключить музыку',
  musicPanel: 'Музыка и звук', volume: 'Громкость музыки', sounds: 'Звуковые эффекты', motion: 'Анимации', on: 'вкл', off: 'выкл',
  failed: 'Не удалось загрузить этот трек.',
  finaleTitle: 'Цепочка готова!', finaleText: 'Вы выковали все блоки 2026 и 2027 годов. Вы готовы к версии 4.0.',
  finaleBadges: 'Значки', keepExploring: 'Смотреть дальше',
  heroCta: 'Выковывайте историю блок за блоком или просто включите её.',
}
const uk: typeof de = {
  forge: 'Викувати блок', done: 'Ланцюжок готовий', story: 'Запустити історію', storyStop: 'Зупинити історію',
  level: 'Рівень', blocks: 'блоків', block: 'Блок', forged: 'викувано', beaten: 'Пройдено',
  badges: 'Значки', progress: 'Прогрес і значки', close: 'Закрити', restart: 'Почати заново',
  restartNote: 'Видаляє викувані блоки та значки в цьому браузері.',
  unlocked: 'Значок отримано', music: 'Музика', musicOn: 'Увімкнути музику', musicOff: 'Вимкнути музику',
  musicPanel: 'Музика і звук', volume: 'Гучність музики', sounds: 'Звукові ефекти', motion: 'Анімації', on: 'увімк', off: 'вимк',
  failed: 'Не вдалося завантажити цей трек.',
  finaleTitle: 'Ланцюжок готовий!', finaleText: 'Ви викували всі блоки 2026 і 2027 років. Ви готові до версії 4.0.',
  finaleBadges: 'Значки', keepExploring: 'Дивитися далі',
  heroCta: 'Викуйте історію блок за блоком або просто увімкніть її.',
}
const fr: typeof de = {
  forge: 'Forger le bloc', done: 'Chaîne complète', story: 'Lancer l’histoire', storyStop: 'Mettre en pause',
  level: 'Niveau', blocks: 'blocs', block: 'Bloc', forged: 'forgés', beaten: 'Vaincu',
  badges: 'Badges', progress: 'Progression et badges', close: 'Fermer', restart: 'Recommencer',
  restartNote: 'Efface les blocs forgés et les badges dans ce navigateur.',
  unlocked: 'Badge débloqué', music: 'Musique', musicOn: 'Activer la musique', musicOff: 'Couper la musique',
  musicPanel: 'Musique et son', volume: 'Volume de la musique', sounds: 'Effets sonores', motion: 'Animations', on: 'activé', off: 'désactivé',
  failed: 'Impossible de charger ce morceau.',
  finaleTitle: 'Chaîne complète\u00a0!', finaleText: 'Vous avez forgé chaque bloc de 2026 et 2027. Prêt pour la version 4.0.',
  finaleBadges: 'Badges', keepExploring: 'Continuer à explorer',
  heroCta: 'Forgez votre chemin dans l’histoire, bloc par bloc, ou laissez-la défiler.',
}
const es: typeof de = {
  forge: 'Forjar bloque', done: 'Cadena completa', story: 'Reproducir la historia', storyStop: 'Pausar la historia',
  level: 'Nivel', blocks: 'bloques', block: 'Bloque', forged: 'forjados', beaten: 'Superado',
  badges: 'Insignias', progress: 'Progreso e insignias', close: 'Cerrar', restart: 'Empezar de nuevo',
  restartNote: 'Borra los bloques forjados y las insignias en este navegador.',
  unlocked: 'Insignia desbloqueada', music: 'Música', musicOn: 'Activar la música', musicOff: 'Desactivar la música',
  musicPanel: 'Música y sonido', volume: 'Volumen de la música', sounds: 'Efectos de sonido', motion: 'Animaciones', on: 'activado', off: 'desactivado',
  failed: 'No se pudo cargar esta pista.',
  finaleTitle: '¡Cadena completa!', finaleText: 'Forjaste todos los bloques de 2026 y 2027. Listo para la versión 4.0.',
  finaleBadges: 'Insignias', keepExploring: 'Seguir explorando',
  heroCta: 'Forja tu camino por la historia bloque a bloque, o deja que se reproduzca.',
}
export const GAME_UI: Record<Lang, typeof de> = { de, en, 'pt-BR': ptBR, ru, uk, fr, es }
