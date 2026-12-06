/*
 * Todas las frases de Elly en un solo sitio para poder ajustarlas fácilmente.
 * Tono: cálido, breve, positivo. Nunca «mal», «error» ni «incorrecto».
 */
(function (App) {
  'use strict';
  App.data = App.data || {};

  App.data.phrases = {
    welcomeFirst: '¡Hola! Soy Elly, tu amiga elefanta. ¡Vamos a aprender las letras juntas! Toca un color del arcoíris para empezar.',
    welcomeBack: [
      '¡Hola otra vez! Qué alegría verte. ¿A qué mundo vamos hoy?',
      '¡Hola, amiga! Elige un color del arcoíris y jugamos.',
      '¡Ya estás aquí! Toca un mundo del arcoíris.',
    ],
    homeGuide: 'Toca un color del arcoíris para elegir un mundo. Rosa: las vocales. Naranja: el abecedario. Amarillo: las sílabas. Verde: las palabras. Azul: los juegos. Y la estrella morada guarda tus premios.',

    correct: [
      '¡Muy bien!', '¡Genial!', '¡Lo lograste!', '¡Fantástico!', '¡Bravo!',
      '¡Eres una estrella!', '¡Qué bien lo haces!', '¡Perfecto!', '¡Sí, señora!', '¡Increíble!',
    ],
    retry: [
      '¡Casi! Prueba otra vez.',
      'Buen intento. Escucha y prueba con otra.',
      'Mmm, vamos a intentarlo de nuevo.',
      '¡Tú puedes! Prueba otra.',
      'Sigue intentándolo, lo estás haciendo muy bien.',
    ],
    hint: 'Mira, te ayudo. Es esta que brilla.',
    roundDone: [
      '¡Ganaste una estrella! ¡Lo hiciste genial!',
      '¡Una estrella nueva para ti! ¡Qué bien juegas!',
      '¡Bravo! ¡Te ganaste una estrella!',
    ],
    roundDoneNoStar: '¡Muy bien! ¡Terminaste!',
    newSticker: '¡Y tienes un premio nuevo en tu álbum!',
    playAgain: 'Otra vez',
    sound: 'Sonido',
  };
})(window.App);
