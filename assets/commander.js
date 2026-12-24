/* Dalilphone — page Commander (/commander/) FR / AR.
   Lit window.DALILPHONE_CONFIG (../assets/config.js). Aucune dépendance externe.
   Aucun cookie, aucune mesure d'audience, aucune requête réseau automatique :
   le message WhatsApp n'est préparé que dans le formulaire, puis ouvert à la
   demande de l'utilisateur. Seule la langue choisie est mémorisée dans
   localStorage (clé dalilphone-site-lang). */
(function () {
  "use strict";

  var C = window.DALILPHONE_CONFIG || {};
  /* Référentiel local des 69 wilayas et 1 541 communes (assets/communes-dz.js). */
  var WILAYAS = Array.isArray(window.DALILPHONE_WILAYAS) ? window.DALILPHONE_WILAYAS : [];
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var I18N = {
    fr: {
      "doc.title": "Commander Dalilphone Android — Commande WhatsApp et livraison HHD Express | NAMR-Tech",
      "seo.title": "Commander Dalilphone Android — Commande WhatsApp et livraison HHD Express",
      "seo.desc": "Commandez Dalilphone Android : licence 1 appareil 4 900 DA ou pack 3 appareils 12 900 DA. Livraison HHD Express, 69 wilayas et plus de 1 500 communes.",
      "seo.ogDesc": "Commandez Dalilphone Android : licence 1 appareil 4 900 DA ou pack 3 appareils 12 900 DA, option 12 mois 1 900 DA, installation 2 500 DA. Paiement en espèces à la livraison par HHD Express, 69 wilayas et plus de 1 500 communes ; frais de livraison à la charge du client.",
      "cfg.tbd": "[à compléter]",
      "a11y.skip": "Aller au contenu",
      "a11y.nav": "Navigation principale",
      "brand.tag": "par NAMR-Tech",
      "nav.order": "Commander",
      "nav.steps": "Après la commande",
      "nav.faq": "FAQ",
      "nav.site": "Site complet",

      "hero.eyebrow": "Commande Dalilphone · Android · Algérie",
      "hero.title": "Commandez Dalilphone et envoyez votre commande sur WhatsApp.",
      "hero.lead": "Choisissez une seule offre principale, ajoutez vos options si vous le souhaitez, puis remplissez vos coordonnées. Le message s’ouvre prérempli dans WhatsApp ; vous le relisez avant de l’envoyer. Paiement en espèces à la livraison par HHD Express.",
      "hero.cta": "Remplir ma commande",
      "hero.apk": "Télécharger l’APK",
      "hero.note": "Frais de livraison à la charge du client. Aucune donnée n’est enregistrée par cette page.",
      "hero.disclaimer": "Les 99 fiches de l’annuaire sont issues de sources publiques et non vérifiées par appel ou visite : vérifiez auprès du professionnel avant d’acheter ou de vous déplacer.",

      "delivery.eyebrow": "Livraison HHD Express",
      "delivery.title": "Livraison HHD Express dans {coverage}",
      "delivery.p1": "Votre colis est remis par HHD Express dans {coverage}.",
      "delivery.p2": "Frais de livraison à la charge du client ; paiement en espèces au livreur à la réception.",
      "delivery.p3": "Le colis contient votre code de licence et votre reçu.",

      "order.kicker": "Votre commande",
      "order.title": "Composez votre commande en quelques instants",
      "order.sub": "Une seule offre principale, des options facultatives, puis vos coordonnées. Le message final s’ouvre dans WhatsApp : vous pouvez le relire avant de l’envoyer.",

      "form.errTitle": "Il manque quelques informations :",
      "form.step1": "Offre principale",
      "form.step1hint": "Répondez Oui à une seule offre ; l’autre reste Non.",
      "form.offer1t": "Licence 1 appareil",
      "form.offer1p": "1 téléphone Android · licence à vie · support et mises à jour : {supportTerm}.",
      "form.offer2t": "Pack 3 appareils",
      "form.offer2p": "3 licences pour 3 téléphones Android · une licence par appareil.",
      "form.step2": "Options complémentaires",
      "form.step2hint": "Facultatif — répondez Oui ou Non pour chaque option.",
      "form.updatesT": "Option mises à jour + support (12 mois)",
      "form.updatesP": "Nouvelles versions et support prioritaire : {updatesTerm}. La licence continue de fonctionner sans cette option.",
      "form.installT": "Installation à domicile + prise en main",
      "form.installP": "Sur rendez-vous à Alger et communes limitrophes (Blida, Boumerdès, Tipaza sur accord préalable), dimanche à jeudi de 9 h à 17 h ; hors zone, assistance à distance par WhatsApp.",
      "form.step3": "Vos coordonnées",
      "form.fieldsHint": "Tous les champs sont obligatoires, sauf le code appareil.",
      "form.name": "Nom / raison sociale",
      "form.namePh": "Ex. : Boutique Télécom",
      "form.phone": "Téléphone / WhatsApp",
      "form.phonePh": "Ex. : 0550 00 00 00",
      "form.wilaya": "Wilaya",
      "form.wilayaPh": "Choisissez votre wilaya",
      "form.commune": "Commune",
      "form.communePh": "Choisissez votre commune",
      "form.communeFirstPh": "Choisissez d’abord la wilaya",
      "form.address": "Adresse de livraison",
      "form.addressPh": "Rue, quartier, point de repère",
      "form.device": "Code(s) appareil (facultatif)",
      "form.devicePh": "Après installation de l’APK, 1 code par téléphone",
      "form.deviceHint": "Au premier lancement, l’application affiche un code appareil. Laissez vide si l’APK n’est pas encore installé : vous pourrez l’envoyer ensuite sur WhatsApp.",
      "form.privacy": "Ces informations servent uniquement à traiter votre commande, la livraison, la licence et le support.",
      "form.errOffer": "Choisissez une seule offre principale : répondez Oui à l’une des deux offres, l’autre doit rester Non.",
      "form.errName": "Indiquez votre nom ou raison sociale.",
      "form.errPhone": "Indiquez votre numéro de téléphone / WhatsApp.",
      "form.errWilaya": "Choisissez votre wilaya.",
      "form.errCommune": "Choisissez votre commune.",
      "form.errAddress": "Indiquez votre adresse de livraison.",

      "summary.title": "Résumé de la commande",
      "summary.offer": "Offre principale",
      "summary.none": "À choisir",
      "summary.updates": "Option 12 mois",
      "summary.install": "Installation à domicile",
      "summary.no": "Non",
      "summary.yes": "Oui",
      "summary.total": "Total produits",
      "summary.delivery": "Frais de livraison : à la charge du client, réglés au livreur HHD Express.",
      "summary.pay": "Paiement : en espèces à la livraison.",
      "summary.submit": "Envoyer ma commande sur WhatsApp",
      "summary.hint": "Vous pourrez relire et modifier le message dans WhatsApp avant de l’envoyer.",
      "summary.copy": "Copier le message",

      "result.title": "Votre message est prêt",
      "result.lead": "WhatsApp s’est ouvert avec votre commande. Si ce n’est pas le cas, utilisez l’un des boutons ci-dessous.",
      "result.previewLabel": "Message de commande",
      "result.open": "Ouvrir WhatsApp avec ce message",
      "result.copyOk": "Message copié. Collez-le dans WhatsApp et envoyez-le au +213 652 758 003.",
      "result.copyFail": "Sélectionnez le message ci-dessus, copiez-le (Ctrl+C), puis collez-le dans WhatsApp.",

      "steps.kicker": "Après la commande",
      "steps.title": "Comment se passent la livraison et l’activation",
      "steps.s1t": "Téléchargez l’APK et installez-le",
      "steps.s1p": "Installez l’application depuis le fichier officiel, puis ouvrez-la.",
      "steps.s2t": "Envoyez votre code appareil",
      "steps.s2p": "Au premier lancement, l’application affiche un code appareil. Copiez-le et envoyez-le-nous sur WhatsApp.",
      "steps.s3t": "Recevez le colis et payez le livreur",
      "steps.s3p": "Le colis remis par {carrier} contient votre code de licence et votre reçu. Vous payez en espèces au livreur (frais de livraison à votre charge).",
      "steps.s4t": "Activez hors ligne",
      "steps.s4p": "Collez le code de licence dans l’application et touchez « Activer ». Dalilphone fonctionne ensuite sans Internet pour consulter l’annuaire.",
      "steps.note": "L’activation se fait entièrement sur votre téléphone, sans compte : le code de licence est contrôlé localement, hors ligne.",

      "dl.title": "Télécharger l’APK officiel Dalilphone Android",
      "dl.meta": "Version {version} · {size}",
      "dl.button": "Télécharger l’APK ({size})",

      "faq.kicker": "Questions fréquentes",
      "faq.title": "Avant d’envoyer votre commande",
      "faq.q1": "Comment vais-je recevoir ma licence ?",
      "faq.a1": "Après réception de votre commande, nous préparons le colis avec votre code de licence et votre reçu. À la livraison par HHD Express, vous payez en espèces au livreur, puis vous collez le code dans l’application et touchez « Activer ».",
      "faq.q2": "Où HHD Express livre-t-il ?",
      "faq.a2": "Dans 69 wilayas et plus de 1 500 communes. Les frais de livraison sont à la charge du client et se règlent au livreur.",
      "faq.q3": "Quel est le délai de livraison ?",
      "faq.a3": "Le délai dépend de HHD Express et de votre wilaya ; aucun délai précis ne peut être annoncé.",
      "faq.q4": "À quoi sert l’option de 12 mois ?",
      "faq.a4": "C’est un complément facultatif de 1 900 DA pour recevoir les nouvelles versions et un support prioritaire pendant 12 mois à compter du paiement. Elle ne se renouvelle pas automatiquement et peut être renouvelée ; la licence continue de fonctionner sans cette option.",
      "faq.q5": "L’installation à domicile est-elle possible partout ?",
      "faq.a5": "La prestation est proposée sur rendez-vous à Alger et communes limitrophes (Blida, Boumerdès, Tipaza sur accord préalable). Hors de cette zone, l’assistance se fait à distance par WhatsApp.",
      "faq.q6": "Les informations des fiches sont-elles contrôlées ?",
      "faq.a6": "Non. Les 99 fiches sont issues de sources publiques et non vérifiées par appel ou visite. Vérifiez auprès du professionnel avant d’acheter ou de vous déplacer.",
      "faq.q7": "Que faites-vous de mes informations ?",
      "faq.a7": "Les informations saisies servent uniquement à traiter votre commande, organiser la livraison, émettre la licence et assurer le support. Elles ne sont envoyées que lorsque vous envoyez le message dans WhatsApp. Cette page n’enregistre aucune donnée : pas de publicité en ligne ni de mesure d’audience. Seule la langue choisie est mémorisée dans votre navigateur (clé dalilphone-site-lang).",
      "faq.link": "Lire la politique de confidentialité",

      "footer.about": "Annuaire professionnel de la téléphonie et de la réparation en Algérie, édité par NAMR-Tech. 99 fiches issues de sources publiques dans 12 wilayas.",
      "footer.links": "Liens utiles",
      "footer.site": "Site complet",
      "footer.campagne": "Page campagne",
      "footer.privacy": "Politique de confidentialité",
      "footer.remove": "Corriger ou retirer une fiche",
      "footer.contact": "Contact",
      "footer.whatsapp": "WhatsApp NAMR-Tech",
      "footer.email": "E-mail NAMR-Tech",
      "footer.rights": "© {year} NAMR-Tech — Tous droits réservés",

      "foot.waDefault": "Bonjour NAMR-Tech, je souhaite des informations sur Dalilphone.",
      "foot.mailSubject": "Dalilphone — demande d’information",

      "msg.header": "Bonjour NAMR-Tech, je souhaite commander Dalilphone.",
      "msg.name": "Nom / raison sociale :",
      "msg.phone": "Téléphone / WhatsApp :",
      "msg.wilaya": "Wilaya :",
      "msg.commune": "Commune :",
      "msg.address": "Adresse de livraison :",
      "msg.delivery": "Livraison : {carrier} ({coverage}), frais de livraison à ma charge.",
      "msg.payment": "Paiement : en espèces à la livraison.",
      "msg.offerHead": "Offre principale (une seule réponse Oui) :",
      "msg.offer1": "Licence 1 appareil",
      "msg.offer2": "Pack 3 appareils",
      "msg.optionsHead": "Options complémentaires :",
      "msg.optUpdates": "Option mises à jour + support 12 mois",
      "msg.optInstall": "Installation à domicile + prise en main",
      "msg.yes": "Oui",
      "msg.no": "Non",
      "msg.total": "Total produits (hors frais de livraison) : {total}",
      "msg.device": "Code(s) appareil (1 par téléphone, après installation de l’APK) :",
      "msg.deviceNone": "Pas encore installé — je l’enverrai après l’installation de l’APK"
    },

    ar: {
      "doc.title": "اطلب Dalilphone أندرويد — الطلب عبر واتساب والتوصيل عبر HHD Express | NAMR-Tech",
      "seo.title": "اطلب Dalilphone أندرويد — الطلب عبر واتساب والتوصيل عبر HHD Express",
      "seo.desc": "اطلب Dalilphone أندرويد: رخصة جهاز واحد 4 900 DA أو حزمة 3 أجهزة 12 900 DA. التوصيل عبر HHD Express إلى 69 ولاية وأكثر من 1 500 بلدية.",
      "seo.ogDesc": "اطلب Dalilphone أندرويد: رخصة جهاز واحد 4 900 DA أو حزمة 3 أجهزة 12 900 DA، خيار 12 شهراً 1 900 DA، والتركيب في المنزل 2 500 DA. الدفع نقداً عند الاستلام عبر HHD Express، إلى 69 ولاية وأكثر من 1 500 بلدية؛ تكاليف التوصيل على عاتق الزبون.",
      "cfg.tbd": "[يُستكمل]",
      "a11y.skip": "الانتقال إلى المحتوى",
      "a11y.nav": "التنقل الرئيسي",
      "brand.tag": "من NAMR-Tech",
      "nav.order": "اطلب الآن",
      "nav.steps": "بعد الطلب",
      "nav.faq": "أسئلة شائعة",
      "nav.site": "الموقع الكامل",

      "hero.eyebrow": "طلب Dalilphone · أندرويد · الجزائر",
      "hero.title": "اطلب Dalilphone وأرسل طلبك عبر واتساب.",
      "hero.lead": "اختر عرضاً رئيسياً واحداً، وأضف الخيارات إن أردت، ثم املأ معلوماتك. تُفتح الرسالة مُعدّة مسبقاً في واتساب وتراجعها قبل إرسالها. الدفع نقداً عند الاستلام عبر HHD Express.",
      "hero.cta": "املأ طلبي",
      "hero.apk": "تحميل APK",
      "hero.note": "تكاليف التوصيل على عاتق الزبون. هذه الصفحة لا تحفظ أي بيانات.",
      "hero.disclaimer": "بطاقات الدليل الـ99 مأخوذة من مصادر عمومية ولم تُتحقق كلها بالاتصال أو الزيارة: تحقق من المهني قبل الشراء أو التنقل.",

      "delivery.eyebrow": "التوصيل عبر HHD Express",
      "delivery.title": "التوصيل عبر HHD Express إلى {coverage}",
      "delivery.p1": "يُسلَّم طردك عبر HHD Express إلى {coverage}.",
      "delivery.p2": "تكاليف التوصيل على عاتق الزبون؛ الدفع نقداً لعامل التوصيل عند الاستلام.",
      "delivery.p3": "يحتوي الطرد على رمز الرخصة والإيصال.",

      "order.kicker": "طلبك",
      "order.title": "جهّز طلبك في لحظات",
      "order.sub": "عرض رئيسي واحد، وخيارات إضافية اختيارية، ثم معلوماتك. تُفتح الرسالة النهائية في واتساب ويمكنك مراجعتها قبل إرسالها.",

      "form.errTitle": "هناك معلومات ناقصة:",
      "form.step1": "العرض الرئيسي",
      "form.step1hint": "أجب «نعم» لعرض واحد فقط، ويبقى الآخر «لا».",
      "form.offer1t": "رخصة جهاز واحد",
      "form.offer1p": "هاتف أندرويد واحد · رخصة مدى الحياة · الدعم والتحديثات: {supportTerm}.",
      "form.offer2t": "حزمة 3 أجهزة",
      "form.offer2p": "3 رخص لثلاثة هواتف أندرويد · كل رخصة مرتبطة بجهازها.",
      "form.step2": "خيارات إضافية",
      "form.step2hint": "اختياري — أجب «نعم» أو «لا» لكل خيار.",
      "form.updatesT": "خيار التحديثات + الدعم (12 شهراً)",
      "form.updatesP": "إصدارات جديدة ودعم ذو أولوية: {updatesTerm}. تبقى الرخصة تعمل دون هذا الخيار.",
      "form.installT": "التركيب في المنزل + التدريب على الاستعمال",
      "form.installP": "بموعد مسبق في الجزائر العاصمة والبلديات المجاورة (البليدة، بومرداس، تيبازة بموافقة مسبقة)، من الأحد إلى الخميس من 9:00 إلى 17:00؛ خارج المنطقة: مساعدة عن بُعد عبر واتساب.",
      "form.step3": "معلوماتك",
      "form.fieldsHint": "كل الحقول إلزامية ما عدا رمز الجهاز.",
      "form.name": "الاسم / اسم المحل أو الشركة",
      "form.namePh": "مثال: محل تيليكوم",
      "form.phone": "الهاتف / واتساب",
      "form.phonePh": "مثال: 0550 00 00 00",
      "form.wilaya": "الولاية",
      "form.wilayaPh": "اختر ولايتك",
      "form.commune": "البلدية",
      "form.communePh": "اختر بلديتك",
      "form.communeFirstPh": "اختر الولاية أولاً",
      "form.address": "عنوان التوصيل",
      "form.addressPh": "الشارع، الحي، علامة مميزة",
      "form.device": "رمز (رموز) الجهاز (اختياري)",
      "form.devicePh": "بعد تثبيت APK، رمز واحد لكل هاتف",
      "form.deviceHint": "عند أول تشغيل يعرض التطبيق رمز الجهاز. اتركه فارغاً إذا لم يكن APK مثبتاً بعد: يمكنك إرساله لاحقاً عبر واتساب.",
      "form.privacy": "تُستعمل هذه المعلومات فقط لمعالجة طلبك والتوصيل والرخصة والدعم.",
      "form.errOffer": "اختر عرضاً رئيسياً واحداً: أجب «نعم» لأحد العرضين، ويجب أن يبقى الآخر «لا».",
      "form.errName": "أدخل اسمك أو اسم المحل أو الشركة.",
      "form.errPhone": "أدخل رقم هاتفك / واتساب.",
      "form.errWilaya": "اختر ولايتك.",
      "form.errCommune": "اختر بلديتك.",
      "form.errAddress": "أدخل عنوان التوصيل.",

      "summary.title": "ملخص الطلب",
      "summary.offer": "العرض الرئيسي",
      "summary.none": "يجب الاختيار",
      "summary.updates": "خيار 12 شهراً",
      "summary.install": "التركيب في المنزل",
      "summary.no": "لا",
      "summary.yes": "نعم",
      "summary.total": "مجموع المنتجات",
      "summary.delivery": "تكاليف التوصيل: على عاتق الزبون، تُدفع لعامل HHD Express.",
      "summary.pay": "الدفع: نقداً عند الاستلام.",
      "summary.submit": "إرسال طلبي عبر واتساب",
      "summary.hint": "يمكنك قراءة الرسالة وتعديلها في واتساب قبل إرسالها.",
      "summary.copy": "نسخ الرسالة",

      "result.title": "رسالتك جاهزة",
      "result.lead": "فُتح واتساب برسالة طلبك. إذا لم يُفتح، استعمل أحد الأزرار أدناه.",
      "result.previewLabel": "رسالة الطلب",
      "result.open": "فتح واتساب بهذه الرسالة",
      "result.copyOk": "تم نسخ الرسالة. الصقها في واتساب وأرسلها إلى +213 652 758 003.",
      "result.copyFail": "حدّد الرسالة أعلاه، انسخها (Ctrl+C)، ثم الصقها في واتساب.",

      "steps.kicker": "بعد الطلب",
      "steps.title": "كيف يتم التوصيل والتفعيل",
      "steps.s1t": "حمّل APK وثبّته",
      "steps.s1p": "ثبّت التطبيق من الملف الرسمي ثم افتحه.",
      "steps.s2t": "أرسل رمز الجهاز",
      "steps.s2p": "عند أول تشغيل يعرض التطبيق رمز الجهاز. انسخه وأرسله إلينا عبر واتساب.",
      "steps.s3t": "استلم الطرد وادفع لعامل التوصيل",
      "steps.s3p": "يحتوي الطرد الذي يسلّمه {carrier} على رمز الرخصة والإيصال. تدفع نقداً لعامل التوصيل (تكاليف التوصيل على عاتقك).",
      "steps.s4t": "فعّل دون إنترنت",
      "steps.s4p": "الصق رمز الرخصة في التطبيق واضغط «تفعيل». يعمل Dalilphone بعد ذلك دون إنترنت لتصفح الدليل.",
      "steps.note": "يتم التفعيل بالكامل على هاتفك، دون حساب: يُراجع رمز الرخصة محلياً ودون اتصال بالإنترنت.",

      "dl.title": "تحميل APK الرسمي Dalilphone أندرويد",
      "dl.meta": "الإصدار {version} · {size}",
      "dl.button": "تحميل APK ({size})",

      "faq.kicker": "أسئلة شائعة",
      "faq.title": "قبل إرسال طلبك",
      "faq.q1": "كيف سأستلم رخصتي؟",
      "faq.a1": "بعد استلام طلبك نجهّز الطرد مع رمز الرخصة والإيصال. عند الاستلام عبر HHD Express تدفع نقداً لعامل التوصيل، ثم تلصق رمز الرخصة في التطبيق وتضغط «تفعيل».",
      "faq.q2": "أين يوصّل HHD Express؟",
      "faq.a2": "إلى 69 ولاية وأكثر من 1 500 بلدية. تكاليف التوصيل على عاتق الزبون وتُدفع لعامل التوصيل.",
      "faq.q3": "ما هي مدة التوصيل؟",
      "faq.a3": "المدة تعتمد على HHD Express والولاية؛ لا يمكن الإعلان عن مدة محددة.",
      "faq.q4": "ما فائدة خيار 12 شهراً؟",
      "faq.a4": "هو خيار إضافي اختياري بـ 1 900 DA لاستلام الإصدارات الجديدة والدعم ذي الأولوية لمدة 12 شهراً من تاريخ الدفع. لا يُجدَّد تلقائياً ويمكن تجديده؛ وتبقى الرخصة تعمل دونه.",
      "faq.q5": "هل التركيب في المنزل متاح في كل مكان؟",
      "faq.a5": "تُقدَّم الخدمة بموعد مسبق في الجزائر العاصمة والبلديات المجاورة (البليدة، بومرداس، تيبازة بموافقة مسبقة). خارج هذه المنطقة تتم المساعدة عن بُعد عبر واتساب.",
      "faq.q6": "هل معلومات البطاقات مراجعة؟",
      "faq.a6": "لا. البطاقات الـ99 مأخوذة من مصادر عمومية ولم تُتحقق كلها بالاتصال أو الزيارة. تحقق من المهني قبل الشراء أو التنقل.",
      "faq.q7": "ماذا تفعلون بمعلوماتي؟",
      "faq.a7": "تُستعمل المعلومات المدخلة فقط لمعالجة طلبك وتنظيم التوصيل وإصدار الرخصة والدعم. لا تُرسل إلا عندما ترسل الرسالة في واتساب. هذه الصفحة لا تحفظ أي بيانات: لا إعلانات على الإنترنت ولا قياس للجمهور. تُحفظ اللغة المختارة فقط في متصفحك (المفتاح dalilphone-site-lang).",
      "faq.link": "اقرأ سياسة الخصوصية",

      "footer.about": "دليل مهني للهاتف والإصلاح في الجزائر، تصدره NAMR-Tech. 99 بطاقة من مصادر عمومية في 12 ولاية.",
      "footer.links": "روابط مفيدة",
      "footer.site": "الموقع الكامل",
      "footer.campagne": "صفحة الحملة",
      "footer.privacy": "سياسة الخصوصية",
      "footer.remove": "تصحيح أو سحب بطاقة",
      "footer.contact": "الاتصال",
      "footer.whatsapp": "واتساب NAMR-Tech",
      "footer.email": "بريد NAMR-Tech الإلكتروني",
      "footer.rights": "© {year} NAMR-Tech — جميع الحقوق محفوظة",

      "foot.waDefault": "مرحباً NAMR-Tech، أريد معلومات عن Dalilphone.",
      "foot.mailSubject": "Dalilphone — طلب معلومات",

      "msg.header": "مرحباً NAMR-Tech، أريد طلب Dalilphone.",
      "msg.name": "الاسم / اسم المحل أو الشركة :",
      "msg.phone": "الهاتف / واتساب :",
      "msg.wilaya": "الولاية :",
      "msg.commune": "البلدية :",
      "msg.address": "عنوان التوصيل :",
      "msg.delivery": "التوصيل : {carrier} ({coverage})، تكاليف التوصيل على عاتقي.",
      "msg.payment": "الدفع : نقداً عند الاستلام.",
      "msg.offerHead": "العرض الرئيسي (إجابة واحدة فقط بـ «نعم») :",
      "msg.offer1": "رخصة جهاز واحد",
      "msg.offer2": "حزمة 3 أجهزة",
      "msg.optionsHead": "الخيارات الإضافية :",
      "msg.optUpdates": "خيار التحديثات + الدعم 12 شهراً",
      "msg.optInstall": "التركيب في المنزل + التدريب على الاستعمال",
      "msg.yes": "نعم",
      "msg.no": "لا",
      "msg.total": "مجموع المنتجات (دون تكاليف التوصيل) : {total}",
      "msg.device": "رمز (رموز) الجهاز (رمز واحد لكل هاتف، بعد تثبيت APK) :",
      "msg.deviceNone": "لم يُثبَّت بعد — سأرسله بعد تثبيت APK"
    }
  };

  var lang = (function () {
    try {
      var query = new URLSearchParams(window.location.search).get("lang");
      if (query === "ar" || query === "fr") return query;
      return localStorage.getItem("dalilphone-site-lang") === "ar" ? "ar" : "fr";
    } catch (error) { return "fr"; }
  })();

  function cfgRaw(base) {
    var localized = base + (lang === "ar" ? "Ar" : "Fr");
    var value = C[localized];
    if (value === undefined || value === null || String(value).trim() === "") value = C[base];
    return value === undefined || value === null ? "" : String(value).trim();
  }

  function carrierName() {
    return cfgRaw("carrier") || "HHD Express";
  }

  function coverageText() {
    return cfgRaw("deliveryCoverage") || (lang === "ar" ? "69 ولاية وأكثر من 1 500 بلدية" : "69 wilayas et plus de 1 500 communes");
  }

  function priceAmount(key) {
    var value = cfgRaw(key);
    var match = String(value).match(/\d[\d\s\u00a0\u202f]*/);
    return match ? parseInt(match[0].replace(/\D/g, ""), 10) || 0 : 0;
  }

  function formatMoney(amount) {
    return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " DA";
  }

  function globalVars() {
    return {
      version: String(C.version || "1.8.3"),
      size: String(C.apkSize || "").trim(),
      carrier: carrierName(),
      coverage: coverageText(),
      year: String(new Date().getFullYear())
    };
  }

  function t(key, vars) {
    var pack = I18N[lang] || I18N.fr;
    var value = pack[key] !== undefined ? pack[key] : (I18N.fr[key] !== undefined ? I18N.fr[key] : key);
    if (vars) {
      value = value.replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
      });
    }
    return value;
  }

  function cfgText(key) {
    var value = cfgRaw(key);
    if (value) return value.replace(/\{carrier\}/g, carrierName());
    return t("cfg.tbd");
  }

  function varsFor(el, base) {
    var vars = {};
    Object.keys(base).forEach(function (k) { vars[k] = base[k]; });
    var list = el.getAttribute("data-i18n-vars");
    if (list) {
      list.split(",").forEach(function (name) {
        name = name.trim();
        if (name && cfgRaw(name)) vars[name] = cfgText(name);
      });
    }
    return vars;
  }

  function applySeo(base) {
    var path = window.location.pathname.replace(/index\.html$/, "");
    var url = window.location.origin + path + (lang === "ar" ? "?lang=ar" : "");
    var setAttr = function (selector, attr, value) {
      var el = $(selector);
      if (el) el.setAttribute(attr, value);
    };
    if (window.location.origin && window.location.origin !== "null") {
      setAttr('link[rel="canonical"]', "href", url);
      setAttr('meta[property="og:url"]', "content", url);
    }
    setAttr('meta[property="og:locale"]', "content", lang === "ar" ? "ar_DZ" : "fr_FR");
    setAttr('meta[property="og:locale:alternate"]', "content", lang === "ar" ? "fr_FR" : "ar_DZ");
    setAttr('meta[property="og:title"]', "content", t("seo.title", base));
    setAttr('meta[property="og:description"]', "content", t("seo.ogDesc", base));
    setAttr('meta[name="twitter:title"]', "content", t("seo.title", base));
    setAttr('meta[name="twitter:description"]', "content", t("seo.ogDesc", base));
    setAttr('meta[name="description"]', "content", t("seo.desc", base));
  }

  function applyI18n() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    var base = globalVars();
    document.title = t("doc.title", base);
    applySeo(base);

    $$("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"), varsFor(el, base));
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"), base));
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"), base));
    });
    $$("[data-cfg-text]").forEach(function (el) {
      el.textContent = cfgText(el.getAttribute("data-cfg-text"));
    });

    var langBtn = $("#lang-btn");
    if (langBtn) {
      langBtn.textContent = lang === "ar" ? "FR" : "العربية";
      langBtn.setAttribute("aria-label", lang === "ar" ? "Passer en français" : "التبديل إلى العربية");
    }
  }

  function waNumber() {
    return String(C.whatsapp || "").replace(/\D/g, "");
  }

  function emailAddress() {
    var value = String(C.email || "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : "";
  }

  function applyConfig() {
    var version = String(C.version || "1.8.3");
    var apkFile = String(C.apkFile || ("Dalilphone-v" + version + "-release.apk"));

    $$(".js-apk").forEach(function (link) {
      link.setAttribute("href", "../" + apkFile);
      link.setAttribute("download", apkFile);
    });

    var footVersion = $("#foot-version");
    if (footVersion) footVersion.textContent = "Dalilphone v" + version + " · Android";

    var number = waNumber();
    var hasWa = number.length >= 10 && number.length <= 15;
    var footWa = $("#foot-wa");
    if (footWa) {
      if (hasWa) {
        footWa.hidden = false;
        footWa.setAttribute("href", "https://wa.me/" + number + "?text=" + encodeURIComponent(t("foot.waDefault")));
        footWa.setAttribute("target", "_blank");
        footWa.setAttribute("rel", "noopener noreferrer");
      } else {
        footWa.hidden = true;
        footWa.removeAttribute("href");
      }
    }

    var email = emailAddress();
    var footMail = $("#foot-mail");
    if (footMail) {
      if (email) {
        footMail.hidden = false;
        footMail.setAttribute("href", "mailto:" + email + "?subject=" + encodeURIComponent(t("foot.mailSubject")));
      } else {
        footMail.hidden = true;
        footMail.removeAttribute("href");
      }
    }
  }

  /* -------------------------------------------------------------------------
     Formulaire de commande
     ------------------------------------------------------------------------- */

  var form = $("#order-form");
  var errorsBox = $("#form-errors");
  var errorsList = $("#form-errors-list");
  var aside = $("#order-aside");
  var result = $("#result");
  var preview = $("#preview");
  var resultOpen = $("#result-open");
  var copyBtn = $("#copy-btn");
  var copyStatus = $("#copy-status");
  var sumOffer = $("#sum-offer");
  var sumUpdates = $("#sum-updates");
  var sumInstall = $("#sum-install");
  var sumTotal = $("#sum-total");
  var nameInput = $("#f-name");
  var phoneInput = $("#f-phone");
  var wilayaInput = $("#f-wilaya");
  var communeInput = $("#f-commune");
  var addressInput = $("#f-address");
  var deviceInput = $("#f-device");
  var offerRadios = form ? $$('input[name="offer_single"], input[name="offer_pack"]', form) : [];
  var errorToggles = form ? $$(".cmd-toggle", form) : [];
  var lastErrorKeys = [];

  var FIELDS = [
    { el: nameInput, error: "form.errName" },
    { el: phoneInput, error: "form.errPhone" },
    { el: wilayaInput, error: "form.errWilaya" },
    { el: communeInput, error: "form.errCommune" },
    { el: addressInput, error: "form.errAddress" }
  ];

  /* Listes déroulantes wilaya -> commune (données locales, aucun appel réseau).
     La valeur enregistrée est le code ; le message reprend le libellé de la
     langue affichée (FR ou AR). */
  var wilayaByCode = {};
  var communeByCode = {};
  WILAYAS.forEach(function (row) {
    var code = String(row[0]);
    var communes = Array.isArray(row[3]) ? row[3] : [];
    wilayaByCode[code] = { code: code, fr: String(row[1]), ar: String(row[2]), communes: communes };
    communes.forEach(function (c) { communeByCode[String(c[0])] = c; });
  });

  function localizedName(row, frIndex, arIndex) {
    return lang === "ar" ? String(row[arIndex]) : String(row[frIndex]);
  }

  function resetSelect(select, placeholderText) {
    while (select.firstChild) select.removeChild(select.firstChild);
    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = placeholderText;
    select.appendChild(placeholder);
  }

  function fillWilayaOptions() {
    if (!wilayaInput) return;
    var previous = wilayaInput.value;
    resetSelect(wilayaInput, t("form.wilayaPh"));
    WILAYAS.forEach(function (row) {
      var option = document.createElement("option");
      option.value = String(row[0]);
      option.textContent = localizedName(row, 1, 2);
      wilayaInput.appendChild(option);
    });
    wilayaInput.value = previous && wilayaByCode[previous] ? previous : "";
  }

  function fillCommuneOptions() {
    if (!communeInput) return;
    var previous = communeInput.value;
    var wilaya = wilayaByCode[wilayaInput ? wilayaInput.value : ""];
    if (!wilaya) {
      resetSelect(communeInput, t("form.communeFirstPh"));
      communeInput.disabled = true;
      communeInput.value = "";
      return;
    }
    resetSelect(communeInput, t("form.communePh"));
    wilaya.communes.forEach(function (c) {
      var option = document.createElement("option");
      option.value = String(c[0]);
      option.textContent = localizedName(c, 1, 2);
      communeInput.appendChild(option);
    });
    communeInput.disabled = false;
    communeInput.value = previous && communeInWilaya(wilaya, previous) ? previous : "";
  }

  function communeInWilaya(wilaya, code) {
    if (!wilaya || !code) return false;
    var found = false;
    wilaya.communes.forEach(function (c) { if (String(c[0]) === String(code)) found = true; });
    return found;
  }

  function refreshGeoOptions() {
    fillWilayaOptions();
    fillCommuneOptions();
  }

  function selectedWilayaName() {
    var wilaya = wilayaByCode[wilayaInput ? wilayaInput.value : ""];
    return wilaya ? (lang === "ar" ? wilaya.ar : wilaya.fr) : "";
  }

  function selectedCommuneName() {
    var wilaya = wilayaByCode[wilayaInput ? wilayaInput.value : ""];
    if (!wilaya || !communeInput) return "";
    var code = String(communeInput.value);
    var found = communeByCode[code];
    if (!found || !communeInWilaya(wilaya, code)) return "";
    return localizedName(found, 1, 2);
  }

  function cleanLine(value, max) {
    return String(value || "")
      .replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max || 200);
  }

  function radioValue(name) {
    if (!form) return null;
    var checked = form.querySelector('input[name="' + name + '"]:checked');
    return checked ? checked.value : null;
  }

  function setRadio(name, value) {
    if (!form) return;
    var radio = form.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (radio) radio.checked = true;
  }

  function selectedOfferKey() {
    var single = radioValue("offer_single") === "yes";
    var pack = radioValue("offer_pack") === "yes";
    if (single && !pack) return "single";
    if (pack && !single) return "pack";
    return null;
  }

  function offerLabel(key) {
    return key === "pack" ? t("form.offer2t") : t("form.offer1t");
  }

  function priceKeyForOffer(key) {
    return key === "pack" ? "pricePack" : "priceSingle";
  }

  function updateChoices() {
    if (!form) return;
    $$(".cmd-choice", form).forEach(function (box) {
      var yes = box.querySelector('input[type="radio"][value="yes"]:checked');
      box.classList.toggle("is-yes", Boolean(yes));
    });
  }

  function updateSummary() {
    if (!sumOffer) return;
    var key = selectedOfferKey();
    var total = 0;

    if (key) {
      var offerPrice = priceAmount(priceKeyForOffer(key));
      total += offerPrice;
      setSummaryPrice(sumOffer, offerLabel(key) + " — ", offerPrice, "");
    } else {
      sumOffer.textContent = t("summary.none");
    }

    var updatesYes = radioValue("updates") === "yes";
    var installYes = radioValue("install") === "yes";
    var updatesPrice = priceAmount("priceUpdates");
    var installPrice = priceAmount("priceInstall");

    if (updatesYes) {
      total += updatesPrice;
      setSummaryPrice(sumUpdates, t("summary.yes") + " (+ ", updatesPrice, ")");
    } else {
      sumUpdates.textContent = t("summary.no");
    }

    if (installYes) {
      total += installPrice;
      setSummaryPrice(sumInstall, t("summary.yes") + " (+ ", installPrice, ")");
    } else {
      sumInstall.textContent = t("summary.no");
    }

    sumTotal.textContent = formatMoney(total);
  }

  /* Montant toujours présenté de gauche à droite (4 900 DA), même dans une
     phrase arabe : le <bdi dir="ltr"> isole le nombre et la devise. */
  function setSummaryPrice(el, before, amount, after) {
    el.textContent = "";
    el.appendChild(document.createTextNode(before));
    var bdi = document.createElement("bdi");
    bdi.setAttribute("dir", "ltr");
    bdi.textContent = formatMoney(amount);
    el.appendChild(bdi);
    if (after) el.appendChild(document.createTextNode(after));
  }

  function validate() {
    var errors = [];
    if (!form) return errors;

    var single = radioValue("offer_single");
    var pack = radioValue("offer_pack");
    var singleYes = single === "yes";
    var packYes = pack === "yes";
    var offerValid = single !== null && pack !== null && (singleYes !== packYes);

    offerRadios.forEach(function (radio) {
      if (offerValid) radio.removeAttribute("aria-invalid");
      else radio.setAttribute("aria-invalid", "true");
    });
    errorToggles.forEach(function (toggle) {
      var labelledBy = toggle.getAttribute("aria-labelledby") || "";
      if (labelledBy !== "offer1-title" && labelledBy !== "offer2-title") return;
      if (offerValid) toggle.removeAttribute("aria-invalid");
      else toggle.setAttribute("aria-invalid", "true");
    });
    if (!offerValid) {
      errors.push({
        key: "form.errOffer",
        focus: form.querySelector('input[name="offer_single"][value="yes"]') || offerRadios[0] || null
      });
    }

    FIELDS.forEach(function (field) {
      if (!field.el) return;
      if (!cleanLine(field.el.value)) {
        field.el.setAttribute("aria-invalid", "true");
        errors.push({ key: field.error, focus: field.el });
      } else {
        field.el.removeAttribute("aria-invalid");
      }
    });

    return errors;
  }

  function renderErrorKeys(keys) {
    if (!errorsList) return;
    while (errorsList.firstChild) errorsList.removeChild(errorsList.firstChild);
    keys.forEach(function (key) {
      var li = document.createElement("li");
      li.textContent = t(key);
      errorsList.appendChild(li);
    });
  }

  function showErrors(errors) {
    lastErrorKeys = errors.map(function (error) { return error.key; });
    renderErrorKeys(lastErrorKeys);
    errorsBox.hidden = false;
  }

  function hideErrors() {
    lastErrorKeys = [];
    if (errorsBox) errorsBox.hidden = true;
    renderErrorKeys([]);
    offerRadios.forEach(function (radio) { radio.removeAttribute("aria-invalid"); });
    errorToggles.forEach(function (toggle) { toggle.removeAttribute("aria-invalid"); });
    FIELDS.forEach(function (field) { if (field.el) field.el.removeAttribute("aria-invalid"); });
  }

  function buildMessage() {
    var key = selectedOfferKey();
    if (!key) return "";

    var singleYes = key === "single";
    var packYes = key === "pack";
    var priceSingle = priceAmount("priceSingle");
    var pricePack = priceAmount("pricePack");
    var updatesPrice = priceAmount("priceUpdates");
    var installPrice = priceAmount("priceInstall");
    var updatesYes = radioValue("updates") === "yes";
    var installYes = radioValue("install") === "yes";
    var total = (singleYes ? priceSingle : pricePack) + (updatesYes ? updatesPrice : 0) + (installYes ? installPrice : 0);
    /* En arabe (texte RTL), les montants, le téléphone et le code appareil
       sont isolés de gauche à droite pour ne pas inverser les chiffres. */
    var isAr = lang === "ar";
    var ltr = function (value) { return isAr ? "\u2066" + value + "\u2069" : value; };
    var money = function (amount) { return ltr(formatMoney(amount)); };

    var phone = cleanLine(phoneInput ? phoneInput.value : "", 30);
    var device = cleanLine(deviceInput ? deviceInput.value : "", 200);
    var lines = [];

    lines.push(t("msg.header"));
    lines.push("");
    lines.push(t("msg.name") + " " + cleanLine(nameInput ? nameInput.value : "", 80));
    lines.push(t("msg.phone") + " " + ltr(phone));
    lines.push(t("msg.wilaya") + " " + cleanLine(selectedWilayaName(), 80));
    lines.push(t("msg.commune") + " " + cleanLine(selectedCommuneName(), 80));
    lines.push(t("msg.address") + " " + cleanLine(addressInput ? addressInput.value : "", 160));
    lines.push("");
    lines.push(t("msg.delivery", { carrier: carrierName(), coverage: coverageText() }));
    lines.push(t("msg.payment"));
    lines.push("");
    lines.push(t("msg.offerHead"));
    lines.push("• " + t("msg.offer1") + " (" + money(priceSingle) + ") : " + (singleYes ? t("msg.yes") : t("msg.no")));
    lines.push("• " + t("msg.offer2") + " (" + money(pricePack) + ") : " + (packYes ? t("msg.yes") : t("msg.no")));
    lines.push("");
    lines.push(t("msg.optionsHead"));
    lines.push("• " + t("msg.optUpdates") + " (" + money(updatesPrice) + ") : " + (updatesYes ? t("msg.yes") : t("msg.no")));
    lines.push("• " + t("msg.optInstall") + " (" + money(installPrice) + ") : " + (installYes ? t("msg.yes") : t("msg.no")));
    lines.push("");
    lines.push(t("msg.total", { total: money(total) }));
    lines.push("");
    lines.push(t("msg.device") + " " + (device ? ltr(device) : t("msg.deviceNone")));
    return lines.join("\n");
  }

  function waUrl(message) {
    return "https://wa.me/" + waNumber() + "?text=" + encodeURIComponent(message);
  }

  function updateResult(openWhatsApp) {
    var message = buildMessage();
    if (!message) {
      result.hidden = true;
      aside.classList.remove("has-result");
      return;
    }
    preview.value = message;
    var url = waUrl(message);
    resultOpen.setAttribute("href", url);
    resultOpen.setAttribute("target", "_blank");
    resultOpen.setAttribute("rel", "noopener noreferrer");
    copyStatus.textContent = "";
    result.hidden = false;
    aside.classList.add("has-result");
    if (openWhatsApp) {
      try { resultOpen.click(); } catch (error) { /* le bouton reste disponible */ }
    }
  }

  function clearCopyStatus() {
    if (copyStatus) copyStatus.textContent = "";
  }

  function handleFormChange(event) {
    var target = event && event.target;
    if (target === wilayaInput) fillCommuneOptions();
    if (target && target.checked && target.name === "offer_single" && target.value === "yes") {
      setRadio("offer_pack", "no");
    } else if (target && target.checked && target.name === "offer_pack" && target.value === "yes") {
      setRadio("offer_single", "no");
    }
    updateChoices();
    updateSummary();
    if (!result.hidden) {
      result.hidden = true;
      aside.classList.remove("has-result");
    }
    clearCopyStatus();
    if (!errorsBox.hidden) {
      var errors = validate();
      if (errors.length) showErrors(errors);
      else hideErrors();
    }
  }

  function handleSubmit(event) {
    if (event) event.preventDefault();
    var errors = validate();
    if (errors.length) {
      showErrors(errors);
      var first = errors[0].focus;
      if (first) {
        try { first.focus(); } catch (error) { /* ignore */ }
        if (first.scrollIntoView) first.scrollIntoView({ block: "center" });
      }
      return;
    }
    hideErrors();
    updateChoices();
    updateSummary();
    updateResult(true);
  }

  function handleCopy() {
    var text = preview ? preview.value : "";
    if (!text) return;
    var fallback = function () {
      try { preview.focus(); preview.select(); } catch (error) { /* ignore */ }
      var done = false;
      try { done = document.execCommand("copy"); } catch (error) { done = false; }
      copyStatus.textContent = done ? t("result.copyOk") : t("result.copyFail");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        copyStatus.textContent = t("result.copyOk");
      }, fallback);
    } else {
      fallback();
    }
  }

  function applyAll() {
    applyI18n();
    applyConfig();
    refreshGeoOptions();
    updateChoices();
    updateSummary();
    if (!errorsBox.hidden) renderErrorKeys(lastErrorKeys);
    if (!result.hidden) updateResult(false);
    document.documentElement.setAttribute("data-site-ready", "1");
  }

  if (form) {
    form.addEventListener("submit", handleSubmit);
    form.addEventListener("change", handleFormChange);
    form.addEventListener("input", handleFormChange);
  }
  if (copyBtn) copyBtn.addEventListener("click", handleCopy);

  var langBtn = $("#lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      lang = lang === "ar" ? "fr" : "ar";
      try { localStorage.setItem("dalilphone-site-lang", lang); } catch (error) { /* stockage indisponible */ }
      applyAll();
    });
  }

  applyAll();
})();
