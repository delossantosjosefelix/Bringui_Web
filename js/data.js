/* ==========================================================================
   DATOS Y CONFIGURACIÓN DE BRINGUI (Jarabacoa, RD)
   Edita aquí textos, precios, zonas del mapa, capturas reales y feeds sociales.
   ========================================================================== */

window.BRINGUI_DATA = {
  links: {
    ios: 'https://apps.apple.com/do/app/bringui/id6758175255',
    android: 'https://play.google.com/store/apps/details?id=com.jerotechcompany.bringui&pcampaignid=web_share',
    instagram: 'https://www.instagram.com/bringuiapp/',
    tiktok: 'https://www.tiktok.com/@bringuiapp',
    facebook: 'https://www.facebook.com/profile.php?id=61582981433842',
  },

  services: [
    {
      id: 'comida',
      label: 'Comida',
      shortLabel: 'Comida',
      icon: 'utensils',
      headline: 'Restaurantes y comida criolla sin llamadas.',
      description:
        'Restaurantes y comida criolla de Jarabacoa directo a tu puerta, sin llamadas ni filas.',
      eta: '18 min',
      priceLabel: 'RD$ 450',
      merchantTitle: 'Mofongo de chicharrón',
      merchantMeta: 'Restaurantes de Jarabacoa',
      secondaryTitle: 'Pizzería Parque Duarte',
      secondaryMeta: 'Horno artesanal · Entrega directa',
      secondaryPrice: 'RD$ 580',
      locationLabel: 'Centro de Jarabacoa',
      highlightTag: 'Entrega directa',
      photoSrc: '',
      photoAlt: 'Plato criollo dominicano servido en Jarabacoa',
      screenshotSrc: 'assets/screen-comida.webp',
    },
    {
      id: 'viajes',
      label: 'Viajes',
      shortLabel: 'Viajes',
      icon: 'route',
      headline: 'Motoconcho o taxi cuando lo necesites.',
      description:
        'Motoconcho o taxi verificado con tarifa clara antes de salir y seguimiento en vivo.',
      eta: '4 min',
      priceLabel: 'RD$ 120',
      merchantTitle: 'Bringui Moto y Taxi',
      merchantMeta: 'La Confluencia · Centro',
      secondaryTitle: 'Parque Duarte -> Estancia Nueva',
      secondaryMeta: 'Tarifa fija sin regateo',
      secondaryPrice: 'RD$ 120',
      locationLabel: 'Jarabacoa, RD',
      highlightTag: 'Tarifa clara',
      photoSrc: '',
      photoAlt: 'Repartidor y transporte verificado en calle de Jarabacoa',
      screenshotSrc: 'assets/screen-viajes.webp',
    },
    {
      id: 'hogar',
      label: 'Hogar',
      shortLabel: 'Hogar',
      icon: 'home',
      headline: 'Gas a domicilio, agua y esenciales.',
      description:
        'Gas a domicilio, agua y esenciales diarios en tu puerta sin cargar peso.',
      eta: '22 min',
      priceLabel: 'RD$ 1,380',
      merchantTitle: 'Cilindro de Gas 25 lb',
      merchantMeta: 'Peso verificado · Entrega en puerta',
      secondaryTitle: 'Botellón de Agua + Esenciales',
      secondaryMeta: 'Pedido recurrente a domicilio',
      secondaryPrice: 'RD$ 160',
      locationLabel: 'Camino a Jimenoa',
      highlightTag: 'En puerta',
      photoSrc: 'assets/gas-jarabacoa.webp',
      photoAlt: 'Entrega de cilindro de gas y esenciales en hogar de Jarabacoa',
      // Pega aquí tu captura real cuando la tengas (ej: 'assets/screen-hogar.jpg')
      screenshotSrc: '',
    },
    {
      id: 'servicios',
      label: 'Servicios',
      shortLabel: 'Servicios',
      icon: 'wrench',
      headline: 'Técnicos verificados y ayuda a domicilio.',
      description:
        'Técnicos verificados, reparaciones y mantenimiento del hogar con agenda clara.',
      eta: '35 min',
      priceLabel: 'RD$ 850',
      merchantTitle: 'Técnico Eléctrico Certificado',
      merchantMeta: 'Diagnóstico y reparación residencial',
      secondaryTitle: 'Plomería Express Jarabacoa',
      secondaryMeta: 'Visita evaluada · Garantía local',
      secondaryPrice: 'RD$ 750',
      locationLabel: 'Estancia Nueva, Jarabacoa',
      highlightTag: 'Perfil verificado',
      photoSrc: 'assets/hogar-jarabacoa.webp',
      photoAlt: 'Técnico profesional realizando servicio en el hogar en Jarabacoa',
      // Pega aquí tu captura real cuando la tengas (ej: 'assets/screen-servicios.jpg')
      screenshotSrc: '',
    },
  ],

  steps: [
    {
      id: 'ubicacion',
      number: '1',
      title: 'Dinos dónde',
      description:
        'Ubica tu dirección en Jarabacoa una sola vez. Bringui encuentra lo mejor cerca de ti.',
    },
    {
      id: 'eleccion',
      number: '2',
      title: 'Elige lo tuyo',
      description:
        'Compara opciones claras, precios visibles en pesos y tiempos reales antes de confirmar.',
    },
    {
      id: 'seguimiento',
      number: '3',
      title: 'Míralo llegar',
      description:
        'Sigue cada paso en vivo y comunícate sin salir de la experiencia.',
    },
  ],

  /*
   * Lista manual de publicaciones / Reels de Instagram (100% gratis y sin API):
   * 1. Copia el enlace del Reel o publicación en Instagram (ej: https://www.instagram.com/reel/TU_CODIGO/).
   * 2. Agrégalo o sustitúyelo en `url` abajo y pon su portada en `cover` (o un clip directo en `videoSrc`).
   * 3. Al pulsar Play en el carrusel, se reproduce dentro de la misma tarjeta sin salir de la web.
   */
  socialPosts: [
    {
      id: 'ig-1',
      type: 'video',
      url: 'https://www.instagram.com/p/Dgvm_-do1g6/',
      cover: 'assets/ig-1.webp',
      alt: 'Reel de Bringui en Jarabacoa 1',
    },
    {
      id: 'ig-2',
      type: 'video',
      url: 'https://www.instagram.com/p/Dg3VJyOBbVx/',
      cover: 'assets/ig-2.webp',
      alt: 'Reel de Bringui en Jarabacoa 2',
    },
    {
      id: 'ig-3',
      type: 'video',
      url: 'https://www.instagram.com/p/Dg0wYxqyTGL/',
      cover: 'assets/ig-3.webp',
      alt: 'Reel de Bringui en Jarabacoa 3',
    },
    {
      id: 'ig-4',
      type: 'video',
      url: 'https://www.instagram.com/p/DgyLkecMHRq/',
      cover: 'assets/ig-4.webp',
      alt: 'Reel de Bringui en Jarabacoa 4',
    },
    {
      id: 'ig-5',
      type: 'video',
      url: 'https://www.instagram.com/p/DTTGmMhEWQN/',
      cover: 'assets/ig-5.webp',
      alt: 'Reel Bringui sí señor en Jarabacoa',
    },
    {
      id: 'ig-6',
      type: 'post',
      url: 'https://www.instagram.com/p/DQKaRnQj2fQ/',
      cover: 'assets/ig-6.webp',
      alt: 'Publicación de Bringui en Instagram 6',
    },
    {
      id: 'ig-7',
      type: 'post',
      url: 'https://www.instagram.com/p/DQC0sEIDw4a/',
      cover: 'assets/ig-7.webp',
      alt: 'Publicación de Bringui en Instagram 7',
    },
    {
      id: 'ig-8',
      type: 'post',
      url: 'https://www.instagram.com/p/DQNrRZJjWEW/',
      cover: 'assets/ig-8.webp',
      alt: 'Publicación de Bringui en Instagram 8',
    },
  ],
};
