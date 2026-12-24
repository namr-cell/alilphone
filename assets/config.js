/* ============================================================================
   Configuration du site Dalilphone — À COMPLÉTER AVANT MISE EN LIGNE
   ----------------------------------------------------------------------------
   Ce fichier est le seul à modifier pour les coordonnées, les prix et les
   conditions pratiques. Les champs laissés vides s'affichent comme
   « [à compléter] » : ne publiez pas la page avant de les avoir remplis.

   - whatsapp : numéro au format international, sans « + » ni espaces
                (exemple : "213555123456"). Vide = boutons WhatsApp masqués.
   - email    : adresse de commande / support. Vide = boutons e-mail masqués.
   - legalLine : mentions du pied de page (nom / dénomination, adresse ;
                 RC et NIF facultatifs, à ne renseigner que si vous les avez).
                 legalLineAr est facultatif (reprend legalLine si vide).
   - prix : texte libre, identique dans les deux langues, ou renseignez
            priceSingleAr, pricePackAr, etc. pour un libellé arabe distinct.
   - deliveryCoverageFr / deliveryCoverageAr : zone de livraison annoncée
                (69 wilayas et plus de 1 500 communes), reprise sur la page
                /commander/ et dans le message de commande WhatsApp.
   - champs « ...Fr » / « ...Ar » : texte à insérer dans les phrases de la page
                (durée, modalités). Le champ ...Ar reprend le ...Fr si vide.
   - whatsappMessageFr / Ar : message personnalisé du bouton principal
                uniquement (les autres boutons ont des messages intégrés).

   Ne mettez jamais dans ce fichier la clé privée de licence ni un code de
   licence client : ce fichier est publié avec le site.
   ============================================================================ */
window.DALILPHONE_CONFIG = {
  version: "1.8.3",
  versionCode: 12,
  apkFile: "Dalilphone-v1.8.3-release.apk",
  apkSha256: "CFD31F75DAB48FE56DCB04C3F1161D6377E645C9248D72F6BE3E39FC128C6AA2",
  apkSize: "7,88 Mo",
  minAndroidFr: "Android 6.0 (API 23) ou plus récent",
  minAndroidAr: "أندرويد 6.0 (API 23) أو أحدث",

  /* --- Contact (renseigné) --- */
  whatsapp: "213652758003",
  email: "techr3625@gmail.com",

  /* --- Identité (renseignée) --- */
  legalName: "NAMR-Tech",
  legalLine: "NAMR-Tech — Alger",
  legalLineAr: "NAMR-Tech — الجزائر",

  /* --- Tarifs (validés) --- */
  priceSingle: "4 900 DA",
  pricePack: "12 900 DA",
  priceUpdates: "1 900 DA / 12 mois",
  priceInstall: "2 500 DA",

  /* --- Livraison (HHD Express) --- */
  carrierFr: "HHD Express",
  carrierAr: "HHD Express",
  deliveryCoverageFr: "69 wilayas et plus de 1 500 communes",
  deliveryCoverageAr: "69 ولاية وأكثر من 1 500 بلدية",

  /* --- Durées et conditions pratiques (validées) --- */
  supportTermFr: "3 mois inclus à compter de l'activation",      // durée support/mises à jour incluse (texte libre)
  supportTermAr: "3 أشهر مشمولة ابتداءً من التفعيل",
  updatesTermFr: "12 mois à compter du paiement, sans reconduction tacite ; renouvelable",      // durée de l'option mises à jour + support (texte libre)
  updatesTermAr: "12 شهراً من تاريخ الدفع، دون تجديد تلقائي؛ قابلة للتجديد",
  replacementPolicyFr: "1 remplacement gratuit par période de 12 mois (à compter de l'activation, puis du dernier remplacement gratuit), puis 500 DA par réémission, sur envoi des codes appareil ancien et nouveau", // conditions de remplacement (texte libre)
  replacementPolicyAr: "استبدال مجاني واحد كل 12 شهراً (ابتداءً من التفعيل ثم من آخر استبدال مجاني)، ثم 500 دج لكل إعادة إصدار، عند إرسال رمزَي الجهاز القديم والجديد",
  paymentNoteFr: "à la livraison par {carrier} : le client règle en espèces au livreur (frais de livraison à sa charge) ; le colis contient le code de licence imprimé et le reçu", // moyens et modalités de paiement, reçu / justificatif ; {carrier} = nom du transporteur
  paymentNoteAr: "عند الاستلام عبر {carrier}: يدفع العميل نقداً لعامل التوصيل (تكاليف التوصيل على عاتقه)؛ يحتوي الطرد على رمز الرخصة مطبوعاً والإيصال",
  supportNoteFr: "dimanche à jeudi, de 9 h à 17 h (hors jours fériés), par WhatsApp en priorité, e-mail ou téléphone ; les messages reçus hors horaires sont traités le jour ouvré suivant",      // canaux et horaires du support
  supportNoteAr: "من الأحد إلى الخميس، من 9:00 إلى 17:00 (بتوقيت الجزائر، باستثناء العطل الرسمية)، عبر واتساب أساساً أو البريد الإلكتروني أو الهاتف؛ تُعالَج الرسائل الواردة خارج أوقات العمل في يوم العمل الموالي",
  onSiteNoteFr: "à Alger et communes limitrophes (Blida, Boumerdès, Tipaza sur accord préalable), dimanche à jeudi de 9 h à 17 h ; comprend l'installation de l'APK, l'activation et la prise en main ; règlement en espèces sur place ; hors zone, assistance à distance par WhatsApp",       // zone et conditions de la prestation sur rendez-vous
  onSiteNoteAr: "في ولاية الجزائر والبلديات المجاورة (البليدة وبومرداس وتيبازة بموافقة مسبقة)، من الأحد إلى الخميس من 9:00 إلى 17:00؛ تشمل تثبيت التطبيق والتفعيل والتدريب على الاستعمال؛ الدفع نقداً في عين المكان؛ خارج المنطقة: مساعدة عن بعد عبر واتساب",
  ackDelayFr: "2 jours ouvrés",         // délai d'accusé de réception d'une demande de retrait
  ackDelayAr: "يومَي عمل",
  handlingDelayFr: "10 jours ouvrés",    // délai de traitement d'une demande de retrait
  handlingDelayAr: "10 أيام عمل",

  /* --- Message WhatsApp du bouton principal (facultatif) --- */
  whatsappMessageFr: "",
  whatsappMessageAr: ""
};
