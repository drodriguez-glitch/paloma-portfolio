/* ================================================
   PALOMA RODRIGUEZ — Portfolio Media
   Main JavaScript
   ================================================ */

(function () {
  'use strict';

  // ── Experience data ──────────────────────────────
  // Each entry matches the card order in the HTML (data-index)
  const experiences = [
    {
      title: 'Europe 1 — Journal des Médias',
      year: '2024',
      tag: 'Radio',
      desc: 'Paloma a été invitée et a tenu le rôle de chroniqueuse dans l\'émission "Le Journal des Médias" sur Europe 1. Elle y a présenté un sujet sur les archives photos de Paris Match, pour lequel elle avait interviewé Marc Brincourt, rédacteur en chef photo historique et mémoire vivante de Paris Match.',
      mediaType: 'local-video',
      mediaUrl: 'assets/videos/europe1.mp4',
    },
    {
      title: 'France 2 — JT 13h',
      year: 'Juin 2025',
      tag: 'TV',
      desc: 'Lors de son stage à France Télévisions, Paloma a accompagné une équipe du service société pour réaliser un micro-trottoir sur l\'utilisation du haut-parleur du téléphone dans les lieux publics. Les journalistes lui ont également demandé d\'apparaître à l\'image dans le reportage avec une autre adolescente pour illustrer une séquence.',
      mediaType: 'local-video',
      mediaUrl: 'assets/videos/france2-jt13h.mp4',
    },
    {
      title: 'Podcast — Featurings internationaux dans le rap français',
      year: '2023',
      tag: 'Podcast',
      desc: 'Dans le cadre de la classe média du collège de Sèvres, Paloma a mené (avec quelques camarades) une interview de Fred Musa (animateur de Planète Rap sur Skyrock, figure incontournable du rap français) puis d\'Orelsan (rappeur, réalisateur, multi-récompensé). C\'est principalement Paloma qui a conduit l\'interview, les autres élèves posant des questions ponctuelles.',
      mediaType: 'audio',
      mediaUrl: 'https://player.radioeducation.saooti.org/miniplayer/default/9020?distributorId',
      coverImage: 'assets/images/thumbnails/03-podcast-fredmusa.jpg',
    },
    {
      title: 'JO Paris 2024 — Interview Anne Hidalgo',
      year: '2024',
      tag: 'Interview',
      desc: 'Lors d\'une sortie scolaire de la classe média dans le cadre des Jeux Olympiques de Paris 2024, Paloma a pris l\'initiative (non prévue) d\'interviewer Anne Hidalgo, alors maire de Paris. Elle a conduit cette interview seule.',
      mediaType: 'local-video',
      mediaUrl: 'assets/videos/hidalgo.mp4',
    },
    {
      title: 'Concours d\'éloquence — Les stéréotypes',
      year: '2024',
      tag: 'Éloquence',
      desc: 'Dans le cadre de la classe média du collège de Sèvres, Paloma a participé à un concours d\'éloquence sur le thème des stéréotypes.',
      mediaType: 'local-video',
      mediaUrl: 'assets/videos/eloquence.mp4',
    },
    {
      title: 'Reportage — Inauguration Adidas Arena',
      year: '2024',
      tag: 'Reportage',
      desc: 'Toujours dans le cadre de la classe média et des sorties JO Paris 2024, Paloma a réalisé un reportage sur l\'inauguration de l\'Adidas Arena (salle omnisports Porte de la Chapelle, Paris).',
      mediaType: 'local-video',
      mediaUrl: 'assets/videos/adidas-arena.mp4',
    },
  ];

  // ── Modal ───────────────────────────────────────

  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');

  function openModal(index) {
    const exp = experiences[index];
    if (!exp) return;

    let mediaHtml = '';

    switch (exp.mediaType) {
      case 'local-video':
        mediaHtml = `
          <div class="modal__media">
            <video controls playsinline preload="metadata" style="width:100%;border-radius:12px;">
              <source src="${exp.mediaUrl}" type="video/mp4">
            </video>
          </div>`;
        break;

      case 'video':
        if (exp.mediaUrl && exp.mediaUrl.includes('youtube.com')) {
          const videoId = extractYouTubeId(exp.mediaUrl);
          mediaHtml = `
            <div class="modal__media">
              <iframe
                src="https://www.youtube.com/embed/${videoId}?rel=0"
                allowfullscreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              ></iframe>
            </div>`;
        } else if (exp.mediaUrl) {
          mediaHtml = `
            <div class="modal__media">
              <iframe src="${exp.mediaUrl}" allowfullscreen></iframe>
            </div>`;
        }
        break;

      case 'audio':
        mediaHtml = `
          <div class="modal__audio-embed">
            <iframe src="${exp.mediaUrl}" allow="autoplay"></iframe>
          </div>`;
        break;

      case 'photo':
        mediaHtml = `
          <div class="modal__media">
            <img
              src="${exp.mediaUrl}"
              alt="${exp.title}"
              onerror="this.parentElement.innerHTML='<div class=\\'modal__media-placeholder\\'>Photo à fournir</div>'"
            >
          </div>`;
        break;

      case 'pending':
      default:
        mediaHtml = `
          <div class="modal__media">
            <div class="modal__media-placeholder">
              Contenu en attente de fourniture
            </div>
          </div>`;
        break;
    }

    modalBody.innerHTML = `
      <h3>${exp.title}</h3>
      <p class="modal__year">${exp.year} &mdash; ${exp.tag}</p>
      <p class="modal__desc">${exp.desc}</p>
      ${mediaHtml}
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Stop any playing media
    modalBody.innerHTML = '';
  }

  function extractYouTubeId(url) {
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return match ? match[1] : '';
  }

  // Close on backdrop click
  modal.querySelector('.modal__backdrop').addEventListener('click', closeModal);
  modal.querySelector('.modal__close').addEventListener('click', closeModal);

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // ── Card click handlers ─────────────────────────

  document.querySelectorAll('.card').forEach(function (card) {
    card.addEventListener('click', function () {
      var index = parseInt(card.getAttribute('data-index'), 10);
      openModal(index);
    });
  });

  // ── Scroll reveal animation ─────────────────────

  function revealCards() {
    var cards = document.querySelectorAll('.card');
    var windowHeight = window.innerHeight;

    cards.forEach(function (card, i) {
      var rect = card.getBoundingClientRect();
      if (rect.top < windowHeight - 60) {
        // Stagger animation slightly
        setTimeout(function () {
          card.classList.add('visible');
        }, i * 60);
      }
    });
  }

  // Run on load and scroll
  window.addEventListener('scroll', revealCards, { passive: true });
  window.addEventListener('load', function () {
    // Slight delay so the page renders first
    setTimeout(revealCards, 100);
  });

  // Also reveal immediately for cards already in viewport
  revealCards();
})();
