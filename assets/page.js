/* Dalilphone — page de téléchargement (FR/AR).
   Lit window.DALILPHONE_CONFIG (assets/config.js). Aucune dépendance externe. */
(function () {
  "use strict";

  var C = window.DALILPHONE_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var PRICE_KEYS = ["priceSingle", "pricePack", "priceUpdates", "priceInstall"];

  var I18N = {
    fr: {
      "doc.title": "Dalilphone Android {version} — Annuaire téléphonie et réparation en Algérie | NAMR-Tech",
      "seo.title": "Dalilphone Android {version} — Annuaire téléphonie et réparation en Algérie",
      "seo.desc": "99 fiches dans 12 wilayas : grossistes, boutiques, réparateurs et centres de formation GSM, en français et en arabe, sans Internet. Licence par appareil : 4 900 DA.",
      "a11y.skip": "Aller au téléchargement",
      "a11y.nav": "Navigation principale",
      "brand.tag": "par NAMR-Tech",
      "nav.download": "Télécharger",
      "nav.install": "Installer",
      "nav.pricing": "Offres",
      "nav.faq": "FAQ",

      "hero.eyebrow": "Annuaire professionnel · Algérie · hors ligne",
      "hero.title": "L’annuaire de la téléphonie et de la réparation, dans votre poche.",
      "hero.lead": "Dalilphone réunit 99 fiches de grossistes, boutiques, réparateurs et centres de formation GSM dans 12 wilayas. Consultez-les sans Internet, en français et en arabe, et créez vos devis directement depuis l’application.",
      "hero.cta": "Télécharger l’APK Android",
      "hero.buy": "Commander sur WhatsApp",
      "contact.missing": "Coordonnées de contact à compléter dans assets/config.js avant publication (WhatsApp et e-mail).",
      "stats.sheets": "fiches",
      "stats.wilayas": "wilayas",
      "stats.langs": "bilingue",
      "stats.offline": "de données mobiles pour consulter",
      "phone.search": "Produit, marque, grossiste, commune…",
      "phone.chip1": "Oran",
      "phone.chip2": "El Eulma",
      "phone.chip3": "Chargeurs",
      "phone.cta": "Créer un devis",

      "shots.kicker": "Aperçu réel de l’application",
      "shots.title": "Trois écrans réels de Dalilphone",
      "shots.lead": "Captures d’écran réelles de l’application Android : l’annuaire, une fiche fournisseur et le module de devis.",
      "shots.alt1": "Écran « Fournisseurs de téléphonie » de Dalilphone : filtres et fiche GR PHONE 31 à Oran.",
      "shots.cap1t": "L’annuaire",
      "shots.cap1p": "Recherchez par produit, marque, wilaya ou commune et filtrez les fournisseurs.",
      "shots.alt2": "Fiche fournisseur Accesso à Mila dans Dalilphone : activité, spécialités et coordonnées publiées.",
      "shots.cap2t": "La fiche fournisseur",
      "shots.cap2p": "Activité, spécialités, coordonnées publiées et liens utiles, consultables hors ligne.",
      "shots.alt3": "Écran « Créer un devis » de Dalilphone : formulaire de devis professionnel en PDF.",
      "shots.cap3t": "Le module de devis",
      "shots.cap3p": "Préparez un devis professionnel en PDF, enregistrez-le ou envoyez-le sur WhatsApp.",

      "dl.kicker": "Téléchargement officiel",
      "dl.title": "L’APK Dalilphone pour Android",
      "dl.sub": "Application complète, signée par NAMR-Tech, à installer directement. Elle fonctionne hors ligne après activation par code de licence.",
      "dl.badge": "APK officiel · version {version}",
      "dl.cardTitle": "Dalilphone-v{version}-release.apk",
      "dl.meta": "Taille : {size} · {minAndroid}",
      "dl.button": "Télécharger l’APK ({size})",
      "dl.signed": "Signé par NAMR-Tech. Le certificat de signature est le même que pour les versions précédentes : les mises à jour s’installent par-dessus.",
      "dl.copy": "Copier",
      "dl.copied": "Empreinte SHA-256 copiée.",
      "dl.copyFailed": "Copie impossible : sélectionnez l’empreinte et copiez-la manuellement.",
      "dl.verifyTitle": "Vérifier l’empreinte avant d’installer",
      "dl.verifyPc": "Sur Windows, ouvrez PowerShell dans le dossier du fichier téléchargé et exécutez :",
      "dl.verifyCompare": "Le résultat doit être identique au SHA-256 ci-dessus. Sur Android, utilisez un gestionnaire de fichiers qui calcule le SHA-256, ou demandez-nous conseil.",
      "dl.needTitle": "Ce qu’il faut savoir avant de télécharger",
      "dl.need1": "Android 6.0 ou plus récent, avec au moins 40 Mo d’espace libre.",
      "dl.need2": "Installer un fichier APK demande d’autoriser « Installer des applications inconnues » pour votre navigateur ou gestionnaire de fichiers. Android affiche un avertissement normal pour tout APK hors Google Play.",
      "dl.need3": "Dalilphone n’est pas encore publié sur Google Play. Vous achetez directement auprès de NAMR-Tech.",
      "dl.need4": "Le téléchargement est gratuit ; l’utilisation nécessite une licence liée à votre appareil (voir les offres). Vérifiez la version et l’empreinte avant d’installer.",

      "inst.kicker": "Installation et activation",
      "inst.title": "Quatre étapes, sans compte",
      "inst.s1t": "Téléchargez et installez",
      "inst.s1p": "Ouvrez le fichier APK téléchargé, autorisez l’installation si Android le demande, puis lancez Dalilphone.",
      "inst.s2t": "Envoyez votre code appareil",
      "inst.s2p": "Au premier lancement, l’écran « Activer Dalilphone » affiche un code appareil (8 groupes de 4 caractères). Copiez-le et envoyez-le à NAMR-Tech par WhatsApp ou e-mail.",
      "inst.s3t": "Recevez votre colis et payez le livreur",
      "inst.s3p": "Le colis remis par {carrier} contient votre code de licence signé et votre reçu ; vous réglez en espèces au livreur (frais de livraison à votre charge).",
      "inst.s4t": "Activez hors ligne",
      "inst.s4p": "Collez le code de licence dans l’application et touchez « Activer ». C’est terminé : Dalilphone fonctionne sans Internet.",
      "inst.note": "L’activation se fait entièrement sur votre téléphone : le code de licence est vérifié cryptographiquement, sans compte et sans envoyer vos données.",

      "price.kicker": "Offres de lancement",
      "price.title": "Des tarifs simples, adaptés aux professionnels",
      "price.sub": "Chaque licence est liée à un appareil et fonctionne sans abonnement obligatoire. Tarifs et conditions : voir ci-dessous.",
      "price.recommended": "Recommandé",
      "price.order": "Commander",
      "price.p1t": "Licence 1 appareil",
      "price.p1s": "Licence à vie pour un téléphone Android. Support et mises à jour : {supportTerm}.",
      "price.p1a": "1 appareil, activation hors ligne",
      "price.p1b": "Annuaire 99 fiches, FR / AR, devis et livraison",
      "price.p1c": "Remplacement en cas de perte ou de changement de téléphone : {replacementPolicy}.",
      "price.p2t": "Pack 3 appareils",
      "price.p2s": "Pour une équipe ou une boutique avec plusieurs téléphones.",
      "price.p2a": "3 licences pour 3 appareils",
      "price.p2b": "Chaque licence est liée à son appareil",
      "price.p2c": "Activation hors ligne sur chaque téléphone",
      "price.p3t": "Mises à jour + support",
      "price.p3s": "Option pour recevoir les nouvelles versions et un support prioritaire : {updatesTerm}.",
      "price.p3a": "Nouvelles fiches et corrections",
      "price.p3b": "Assistance installation et activation",
      "price.p3c": "Accès aux nouvelles versions",
      "price.p4t": "Installation + prise en main",
      "price.p4s": "Prestation sur rendez-vous : {onSiteNote}.",
      "price.p4a": "Installation et activation sur votre téléphone",
      "price.p4b": "Prise en main : recherche, devis, livraison",
      "price.p4c": "Vérification du bon fonctionnement",

      "cfg.paymentLine": "Paiement et reçu : {paymentNote}.",
      "cfg.supportLine": "Support : {supportNote}.",
      "cfg.priceTbd": "[prix à compléter]",
      "cfg.tbd": "[à compléter]",
      "cfg.legalTbd": "NAMR-Tech — Alger — techr3625@gmail.com — +213 652 758 003",

      "truth.kicker": "En toute transparence",
      "truth.title": "Ce que Dalilphone fait — et ce qu’il ne fait pas",
      "truth.g1": "Annuaire de 99 fiches dans 12 wilayas, consultable hors ligne, en français et en arabe.",
      "truth.g2": "Recherche, filtres, favoris, fiches détaillées, appel, WhatsApp, site et localisation.",
      "truth.g3": "Module de devis et module de livraison, export et partage de fichiers, import Excel.",
      "truth.g4": "Un spot publicitaire local pour Dalilphone et des cartes « Sponsorisé » (téléphones, pièces et réparation) sont intégrés à l’application : ils fonctionnent sans réseau et sans suivi.",
      "truth.g5": "Aucun compte Dalilphone, aucune donnée envoyée automatiquement à NAMR-Tech.",
      "truth.limitsTitle": "Les limites à connaître",
      "truth.l1": "Les coordonnées proviennent de sources publiques et n’ont pas toutes été confirmées : vérifiez auprès du professionnel avant d’acheter ou de vous déplacer.",
      "truth.l2": "L’application ne vend rien, ne réserve rien et ne garantit pas la disponibilité des produits.",
      "truth.l3": "La licence est liée à l’appareil. Un code ne fonctionne pas sur un autre téléphone et ne peut pas être révoqué à distance une fois activé.",
      "truth.l4": "Sans code de licence, l’écran d’activation bloque l’accès à l’annuaire : c’est le fonctionnement normal de la licence par appareil.",
      "truth.l5": "Dalilphone n’est pas publié sur Google Play : l’APK officiel est distribué directement par NAMR-Tech.",

      "retrait.kicker": "Professionnels référencés",
      "retrait.title": "Corriger ou retirer votre fiche",
      "retrait.p1": "Vous êtes référencé dans Dalilphone et souhaitez corriger une information ou retirer votre fiche ? Écrivez-nous avec le nom de votre entreprise, la wilaya et le téléphone affiché. NAMR-Tech accuse réception sous {ackDelay} et traite la demande sous {handlingDelay}.",
      "retrait.p2": "Vous pouvez aussi utiliser le bouton « Signaler une fiche » présent dans chaque fiche de l’application : il prépare un message à envoyer ou à copier, sans envoi automatique. La demande est gratuite.",
      "retrait.wa": "Demander par WhatsApp",
      "retrait.mail": "Demander par e-mail",
      "retrait.privacy": "Politique de confidentialité",

      "faq.kicker": "Questions fréquentes",
      "faq.title": "Ce qu’on nous demande avant d’acheter",
      "faq.q1": "L’application a-t-elle besoin d’Internet ?",
      "faq.a1": "Non pour consulter l’annuaire, créer des devis ou utiliser le module de livraison : tout est dans l’application. Internet n’est utile que pour ouvrir un lien externe (WhatsApp, site web, carte) ou partager un fichier.",
      "faq.q2": "Comment se passe l’achat et l’activation ?",
      "faq.a2": "Vous installez l’APK, l’application affiche un code appareil que vous nous envoyez avec votre commande. Nous préparons votre colis avec le code de licence signé et le reçu. À la livraison par {carrier}, vous payez le livreur en espèces, puis vous collez le code dans l’application. L’activation est immédiate et se fait hors ligne, sans compte.",
      "faq.q3": "Je change de téléphone ou je désinstalle l’application : que se passe-t-il ?",
      "faq.a3": "Le code de licence est lié à l’installation. Après un changement de téléphone ou une désinstallation, un nouveau code appareil apparaît : envoyez-le nous pour obtenir un nouveau code. Conditions de remplacement : {replacementPolicy}.",
      "faq.q4": "Comment payer et obtenir un reçu ?",
      "faq.a4": "{paymentNote}. Le code est valable pour cet appareil uniquement.",
      "faq.q5": "Pourquoi l’application n’est-elle pas sur Google Play ?",
      "faq.a5": "La publication sur Google Play ajoute des frais et des contraintes techniques. Pour ce lancement, l’APK officiel est distribué directement, avec son empreinte SHA-256 publiée. Une version Play Store pourra être proposée plus tard.",
      "faq.q6": "Les coordonnées des fournisseurs sont-elles garanties ?",
      "faq.a6": "Non. Les 99 fiches proviennent de sources publiques et certaines informations peuvent avoir changé. Vérifiez toujours auprès du professionnel avant un déplacement ou un achat. Chaque fiche indique sa source et permet de préparer un signalement.",
      "faq.q7": "Mes données sont-elles envoyées à NAMR-Tech ou à Google ?",
      "faq.a7": "Non. L’application n’a pas de compte Dalilphone, pas de publicité en ligne et pas de mesure d’audience : le spot vidéo local et les cartes « Sponsorisé » fonctionnent sans réseau. Vos favoris, devis et préférences restent sur votre téléphone. Seules les informations que vous nous envoyez volontairement (code appareil, coordonnées de commande) servent à la licence, au paiement et au support.",
      "faq.a7link": "Lire la politique de confidentialité",

      "footer.about": "Annuaire professionnel de la téléphonie et de la réparation en Algérie, édité par NAMR-Tech. 99 fiches issues de sources publiques dans 12 wilayas.",
      "footer.links": "Liens utiles",
      "footer.privacy": "Politique de confidentialité",
      "footer.remove": "Retrait d’une fiche",
      "footer.contact": "Contact",
      "footer.whatsapp": "WhatsApp NAMR-Tech",
      "footer.email": "E-mail NAMR-Tech",
      "footer.rights": "© {year} NAMR-Tech — Tous droits réservés",

      "wa.default": "Bonjour NAMR-Tech, je souhaite acheter Dalilphone pour Android (licence 1 appareil).",
      "wa.single": "Bonjour NAMR-Tech, je veux la licence Dalilphone 1 appareil (version 1.8.3).",
      "wa.pack": "Bonjour NAMR-Tech, je veux le pack Dalilphone 3 appareils (version 1.8.3).",
      "wa.updates": "Bonjour NAMR-Tech, je veux l’option mises à jour + support pour Dalilphone.",
      "wa.install": "Bonjour NAMR-Tech, je souhaite une installation + prise en main de Dalilphone.",
      "wa.remove": "Bonjour NAMR-Tech, demande de correction / retrait d’une fiche Dalilphone : nom, wilaya, téléphone affiché, correction demandée.",
      "mail.default": "Dalilphone — demande",
      "mail.remove": "Dalilphone — demande de retrait / correction de fiche"
    },

    ar: {
      "doc.title": "Dalilphone أندرويد {version} — دليل الهاتف والإصلاح في الجزائر | NAMR-Tech",
      "seo.title": "Dalilphone أندرويد {version} — دليل الهاتف والإصلاح في الجزائر",
      "seo.desc": "99 بطاقة في 12 ولاية: تجار جملة، محلات، مصلحون ومراكز تكوين GSM، بالفرنسية والعربية ودون إنترنت. رخصة لكل جهاز: 4 900 دج.",
      "a11y.skip": "الانتقال إلى التحميل",
      "a11y.nav": "التنقل الرئيسي",
      "brand.tag": "من NAMR-Tech",
      "nav.download": "تحميل",
      "nav.install": "التثبيت",
      "nav.pricing": "العروض",
      "nav.faq": "أسئلة شائعة",

      "hero.eyebrow": "دليل مهني · الجزائر · دون إنترنت",
      "hero.title": "دليل الهاتف والإصلاح في جيبك.",
      "hero.lead": "يجمع Dalilphone 99 بطاقة لتجار الجملة والمحلات والمصلحين ومراكز تكوين GSM في 12 ولاية. تصفّحها دون إنترنت، بالفرنسية والعربية، وأنشئ عروض أسعارك مباشرة من التطبيق.",
      "hero.cta": "تحميل تطبيق أندرويد",
      "hero.buy": "اطلب عبر واتساب",
      "contact.missing": "بيانات الاتصال تُستكمل في assets/config.js قبل النشر (واتساب والبريد الإلكتروني).",
      "stats.sheets": "بطاقة",
      "stats.wilayas": "ولاية",
      "stats.langs": "بلغتين",
      "stats.offline": "من بيانات الهاتف للتصفح",
      "phone.search": "منتوج، ماركة، موزّع، بلدية…",
      "phone.chip1": "وهران",
      "phone.chip2": "العلمة",
      "phone.chip3": "شواحن",
      "phone.cta": "إنشاء عرض سعر",

      "shots.kicker": "نظرة حقيقية على التطبيق",
      "shots.title": "ثلاث شاشات حقيقية من Dalilphone",
      "shots.lead": "لقطات شاشة حقيقية لتطبيق أندرويد: الدليل، بطاقة مورّد، ووحدة عروض الأسعار.",
      "shots.alt1": "شاشة «مورّدو الهواتف» في Dalilphone: عوامل التصفية وبطاقة GR PHONE 31 في وهران.",
      "shots.cap1t": "الدليل",
      "shots.cap1p": "ابحث حسب المنتوج أو الماركة أو الولاية أو البلدية، ثم صفِّ المورّدين.",
      "shots.alt2": "بطاقة المورّد Accesso في ميلة داخل Dalilphone: النشاط والتخصصات وبيانات الاتصال المنشورة.",
      "shots.cap2t": "بطاقة المورّد",
      "shots.cap2p": "النشاط، التخصصات، بيانات الاتصال المنشورة والروابط المفيدة، متاحة دون إنترنت.",
      "shots.alt3": "شاشة «إنشاء عرض سعر» في Dalilphone: نموذج عرض سعر مهني بصيغة PDF.",
      "shots.cap3t": "وحدة عروض الأسعار",
      "shots.cap3p": "أنشئ عرض سعر مهنياً بصيغة PDF، واحفظه أو أرسله عبر واتساب.",

      "dl.kicker": "التحميل الرسمي",
      "dl.title": "تطبيق Dalilphone لأندرويد",
      "dl.sub": "تطبيق كامل، موقّع من NAMR-Tech، يُثبَّت مباشرة. يعمل دون إنترنت بعد التفعيل برمز الرخصة.",
      "dl.badge": "APK رسمي · الإصدار {version}",
      "dl.cardTitle": "Dalilphone-v{version}-release.apk",
      "dl.meta": "الحجم: {size} · {minAndroid}",
      "dl.button": "تحميل التطبيق ({size})",
      "dl.signed": "موقّع من NAMR-Tech. شهادة التوقيع هي نفسها المستعملة في الإصدارات السابقة: تُثبَّت التحديثات فوق النسخة القديمة.",
      "dl.copy": "نسخ",
      "dl.copied": "تم نسخ بصمة SHA-256.",
      "dl.copyFailed": "النسخ غير ممكن: حدّد البصمة وانسخها يدوياً.",
      "dl.verifyTitle": "التحقق من البصمة قبل التثبيت",
      "dl.verifyPc": "على Windows، افتح PowerShell في مجلد الملف المحمَّل ونفّذ:",
      "dl.verifyCompare": "يجب أن تكون النتيجة مطابقة لبصمة SHA-256 أعلاه. على أندرويد، استعمل مدير ملفات يحسب SHA-256 أو اتصل بنا.",
      "dl.needTitle": "ما يجب معرفته قبل التحميل",
      "dl.need1": "أندرويد 6.0 أو أحدث، مع 40 ميغابايت مساحة حرة على الأقل.",
      "dl.need2": "تثبيت ملف APK يتطلب السماح بـ«تثبيت تطبيقات غير معروفة» للمتصفح أو مدير الملفات. يعرض أندرويد تحذيراً عادياً لكل تطبيق خارج Google Play.",
      "dl.need3": "Dalilphone ليس منشوراً بعد على Google Play. تشتري مباشرة من NAMR-Tech.",
      "dl.need4": "التحميل مجاني؛ الاستعمال يتطلب رخصة مرتبطة بجهازك (انظر العروض). تحقق من الإصدار والبصمة قبل التثبيت.",

      "inst.kicker": "التثبيت والتفعيل",
      "inst.title": "أربع خطوات، بدون حساب",
      "inst.s1t": "حمّل وثبّت",
      "inst.s1p": "افتح ملف APK المحمَّل، واسمح بالتثبيت إذا طلب أندرويد ذلك، ثم شغّل Dalilphone.",
      "inst.s2t": "أرسل رمز الجهاز",
      "inst.s2p": "عند أول تشغيل، تعرض شاشة «تفعيل Dalilphone» رمز الجهاز (8 مجموعات من 4 أحرف). انسخه وأرسله إلى NAMR-Tech عبر واتساب أو البريد الإلكتروني.",
      "inst.s3t": "استلم طردك وادفع لعامل التوصيل",
      "inst.s3p": "يحتوي الطرد الذي يسلّمه {carrier} على رمز رخصة موقّع وإيصال؛ تدفع المبلغ نقداً لعامل التوصيل (تكاليف التوصيل على عاتقك).",
      "inst.s4t": "فعّل دون إنترنت",
      "inst.s4p": "الصق رمز الرخصة في التطبيق واضغط «تفعيل». انتهى الأمر: يعمل Dalilphone دون إنترنت.",
      "inst.note": "يتم التفعيل بالكامل على هاتفك: يُتحقق من رمز الرخصة تشفيرياً، بدون حساب وبدون إرسال بياناتك.",

      "price.kicker": "عروض الإطلاق",
      "price.title": "أسعار بسيطة تناسب المهنيين",
      "price.sub": "كل رخصة مرتبطة بجهاز وتعمل دون اشتراك إلزامي. الأسعار والشروط: انظر أدناه.",
      "price.recommended": "موصى به",
      "price.order": "اطلب الآن",
      "price.p1t": "رخصة جهاز واحد",
      "price.p1s": "رخصة مدى الحياة لهاتف أندرويد واحد. الدعم والتحديثات: {supportTerm}.",
      "price.p1a": "جهاز واحد، تفعيل دون إنترنت",
      "price.p1b": "دليل 99 بطاقة، فرنسية / عربية، عروض أسعار وتوصيل",
      "price.p1c": "الاستبدال في حال الفقدان أو تغيير الهاتف: {replacementPolicy}.",
      "price.p2t": "حزمة 3 أجهزة",
      "price.p2s": "لفريق أو محل بعدة هواتف.",
      "price.p2a": "3 رخص لـ3 أجهزة",
      "price.p2b": "كل رخصة مرتبطة بجهازها",
      "price.p2c": "تفعيل دون إنترنت لكل جهاز",
      "price.p3t": "تحديثات + دعم",
      "price.p3s": "خيار لتلقي الإصدارات الجديدة ودعم ذي أولوية: {updatesTerm}.",
      "price.p3a": "بطاقات وتصحيحات جديدة",
      "price.p3b": "مساعدة في التثبيت والتفعيل",
      "price.p3c": "الوصول إلى الإصدارات الجديدة",
      "price.p4t": "تركيب + تدريب على الاستعمال",
      "price.p4s": "خدمة بموعد مسبق: {onSiteNote}.",
      "price.p4a": "تركيب وتفعيل على هاتفك",
      "price.p4b": "تدريب: البحث، عروض الأسعار، التوصيل",
      "price.p4c": "التحقق من حسن سير التطبيق",

      "cfg.paymentLine": "الدفع والإيصال: {paymentNote}.",
      "cfg.supportLine": "الدعم: {supportNote}.",
      "cfg.priceTbd": "[السعر يُستكمل]",
      "cfg.tbd": "[يُستكمل]",
      "cfg.legalTbd": "NAMR-Tech — الجزائر — techr3625@gmail.com — +213 652 758 003",

      "truth.kicker": "بكل شفافية",
      "truth.title": "ما يفعله Dalilphone — وما لا يفعله",
      "truth.g1": "دليل 99 بطاقة في 12 ولاية، يُتصفَّح دون إنترنت، بالفرنسية والعربية.",
      "truth.g2": "بحث، فلاتر، مفضلة، بطاقات مفصلة، اتصال، واتساب، موقع وخريطة.",
      "truth.g3": "وحدة عروض الأسعار ووحدة التوصيل، تصدير ومشاركة الملفات، استيراد Excel.",
      "truth.g4": "إعلان محلي ذاتي الترويج لـ Dalilphone وبطاقات «برعاية» (هواتف، قطع غيار وإصلاح) مدمجة في التطبيق: تعمل دون إنترنت وبدون تتبع.",
      "truth.g5": "لا حساب Dalilphone ولا إرسال تلقائي لأي بيانات إلى NAMR-Tech.",
      "truth.limitsTitle": "حدود يجب معرفتها",
      "truth.l1": "بيانات الاتصال مأخوذة من مصادر عمومية ولم تُؤكَّد كلها: تحقق من المهني قبل الشراء أو التنقل.",
      "truth.l2": "التطبيق لا يبيع ولا يحجز ولا يضمن توفر المنتجات.",
      "truth.l3": "الرخصة مرتبطة بالجهاز. الرمز لا يعمل على هاتف آخر ولا يمكن سحبه عن بُعد بعد التفعيل.",
      "truth.l4": "بدون رمز الرخصة، تحجب شاشة التفعيل الوصول إلى الدليل: هذا هو عمل الرخصة المرتبطة بالجهاز.",
      "truth.l5": "Dalilphone غير منشور على Google Play: يوزّع NAMR-Tech ملف APK الرسمي مباشرة.",

      "retrait.kicker": "المهنيون المدرجون",
      "retrait.title": "تصحيح أو سحب بطاقتك",
      "retrait.p1": "إذا كنت مدرجاً في Dalilphone وتريد تصحيح معلومة أو سحب بطاقتك، راسلنا باسم مؤسستك والولاية والهاتف المعروض. تؤكد NAMR-Tech الاستلام خلال {ackDelay} وتعاجل الطلب خلال {handlingDelay}.",
      "retrait.p2": "يمكنك أيضاً استعمال زر «الإبلاغ عن بطاقة» الموجود في كل بطاقة داخل التطبيق: يُعِدّ رسالة للإرسال أو النسخ دون إرسال تلقائي. الطلب مجاني.",
      "retrait.wa": "اطلب عبر واتساب",
      "retrait.mail": "اطلب عبر البريد الإلكتروني",
      "retrait.privacy": "سياسة الخصوصية",

      "faq.kicker": "أسئلة شائعة",
      "faq.title": "كل ما يُسأل عنه قبل الشراء",
      "faq.q1": "هل يحتاج التطبيق إلى إنترنت؟",
      "faq.a1": "لا لتصفح الدليل أو إنشاء عروض الأسعار أو استعمال وحدة التوصيل: كل شيء داخل التطبيق. الإنترنت مفيد فقط لفتح رابط خارجي (واتساب، موقع، خريطة) أو لمشاركة ملف.",
      "faq.q2": "كيف يتم الشراء والتفعيل؟",
      "faq.a2": "تثبّت ملف APK، يعرض التطبيق رمز الجهاز وترسله لنا مع طلبك. نُعِدّ طردك برمز الرخصة الموقّع والإيصال. عند الاستلام عبر {carrier}، تدفع نقداً لعامل التوصيل ثم تلصق الرمز في التطبيق. التفعيل فوري ويتم دون إنترنت وبدون حساب.",
      "faq.q3": "أغيّر الهاتف أو أحذف التطبيق: ماذا يحدث؟",
      "faq.a3": "رمز الرخصة مرتبط بالتثبيت. بعد تغيير الهاتف أو الحذف يظهر رمز جهاز جديد: أرسله لنا للحصول على رمز جديد. شروط الاستبدال: {replacementPolicy}.",
      "faq.q4": "كيف أدفع وكيف أحصل على إيصال؟",
      "faq.a4": "{paymentNote}. الرمز صالح لهذا الجهاز فقط.",
      "faq.q5": "لماذا التطبيق غير موجود على Google Play؟",
      "faq.a5": "النشر على Google Play يضيف رسوماً ومتطلبات تقنية. في هذا الإطلاق، يوزّع ملف APK الرسمي مباشرة مع نشر بصمة SHA-256. يمكن اقتراح نسخة Play Store لاحقاً.",
      "faq.q6": "هل بيانات اتصال المورّدين مضمونة؟",
      "faq.a6": "لا. البطاقات الـ99 مأخوذة من مصادر عمومية وقد تتغير بعض المعلومات. تحقق دائماً من المهني قبل التنقل أو الشراء. كل بطاقة تذكر مصدرها وتتيح إعداد إبلاغ.",
      "faq.q7": "هل تُرسل بياناتي إلى NAMR-Tech أو Google؟",
      "faq.a7": "لا. التطبيق بلا حساب Dalilphone، بلا إعلانات عبر الإنترنت وبلا قياس جمهور: الإعلان المحلي وبطاقات «برعاية» تعمل دون إنترنت. مفضلتك وعروض أسعارك وتفضيلاتك تبقى على هاتفك. فقط ما ترسله لنا طوعاً (رمز الجهاز، بيانات الطلب) يُستعمل للرخصة والدفع والدعم.",
      "faq.a7link": "اقرأ سياسة الخصوصية",

      "footer.about": "دليل مهني للهاتف والإصلاح في الجزائر، تصدره NAMR-Tech. 99 بطاقة من مصادر عمومية في 12 ولاية.",
      "footer.links": "روابط مفيدة",
      "footer.privacy": "سياسة الخصوصية",
      "footer.remove": "سحب بطاقة",
      "footer.contact": "الاتصال",
      "footer.whatsapp": "واتساب NAMR-Tech",
      "footer.email": "بريد NAMR-Tech الإلكتروني",
      "footer.rights": "© {year} NAMR-Tech — جميع الحقوق محفوظة",

      "wa.default": "مرحباً NAMR-Tech، أريد شراء Dalilphone لأندرويد (رخصة جهاز واحد).",
      "wa.single": "مرحباً NAMR-Tech، أريد رخصة Dalilphone لجهاز واحد (الإصدار 1.8.3).",
      "wa.pack": "مرحباً NAMR-Tech، أريد حزمة Dalilphone لـ3 أجهزة (الإصدار 1.8.3).",
      "wa.updates": "مرحباً NAMR-Tech، أريد خيار التحديثات + الدعم لتطبيق Dalilphone.",
      "wa.install": "مرحباً NAMR-Tech، أريد خدمة التركيب والتدريب على استعمال Dalilphone.",
      "wa.remove": "مرحباً NAMR-Tech، طلب تصحيح / سحب بطاقة Dalilphone: الاسم، الولاية، الهاتف المعروض، التصحيح المطلوب.",
      "mail.default": "Dalilphone — طلب",
      "mail.remove": "Dalilphone — طلب سحب / تصحيح بطاقة"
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

  function globalVars() {
    var min = cfgRaw("minAndroid");
    return {
      version: String(C.version || "1.8.3"),
      size: String(C.apkSize || "").trim(),
      minAndroid: min || (lang === "ar" ? "أندرويد 6.0 (API 23) أو أحدث" : "Android 6.0 (API 23) ou plus récent"),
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

  function carrierName() {
    var value = cfgRaw("carrier");
    if (value) return value;
    return lang === "ar" ? "[اسم شركة التوصيل يُستكمل]" : "[nom du transporteur à compléter]";
  }

  function cfgText(key) {
    var value = cfgRaw(key);
    if (value) return value.replace(/\{carrier\}/g, carrierName());
    if (PRICE_KEYS.indexOf(key) >= 0) return t("cfg.priceTbd");
    if (key === "legalLine") return t("cfg.legalTbd");
    return t("cfg.tbd");
  }

  function varsFor(el, base) {
    var vars = {};
    Object.keys(base).forEach(function (k) { vars[k] = base[k]; });
    var list = el.getAttribute("data-i18n-vars");
    if (list) {
      list.split(",").forEach(function (name) {
        name = name.trim();
        if (name) vars[name] = cfgText(name);
      });
    }
    return vars;
  }

  var toastTimer = null;
  function toast(message) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        area.setSelectionRange(0, text.length);
        var ok = document.execCommand("copy");
        area.remove();
        if (ok) resolve(); else reject(new Error("copy"));
      } catch (error) { reject(error); }
    });
  }

  function waNumber() {
    return String(C.whatsapp || "").replace(/\D/g, "");
  }

  function emailAddress() {
    var value = String(C.email || "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : "";
  }

  function waMessage(type) {
    if (type === "default") {
      var custom = cfgRaw("whatsappMessage");
      if (custom) return custom;
    }
    var key = "wa." + (type || "default");
    return t(key);
  }

  function applySeo(base) {
    var path = window.location.pathname.replace(/index\.html$/, "");
    var url = window.location.origin + path + (lang === "ar" ? "?lang=ar" : "");
    var setAttr = function (selector, attr, value) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    setAttr('link[rel="canonical"]', "href", url);
    setAttr('meta[property="og:url"]', "content", url);
    setAttr('meta[property="og:locale"]', "content", lang === "ar" ? "ar_DZ" : "fr_FR");
    setAttr('meta[property="og:locale:alternate"]', "content", lang === "ar" ? "fr_FR" : "ar_DZ");
    setAttr('meta[property="og:title"]', "content", t("seo.title", base));
    setAttr('meta[property="og:description"]', "content", t("seo.desc", base));
    setAttr('meta[name="twitter:title"]', "content", t("seo.title", base));
    setAttr('meta[name="twitter:description"]', "content", t("seo.desc", base));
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
    $$("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"), base));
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

  function applyConfig() {
    var version = String(C.version || "1.8.3");
    var apkFile = String(C.apkFile || ("Dalilphone-v" + version + "-release.apk"));
    var sha = String(C.apkSha256 || "").trim().toUpperCase();

    $$(".js-apk").forEach(function (link) {
      link.setAttribute("href", apkFile);
      link.setAttribute("download", apkFile);
    });
    var shaEl = $("#apk-sha");
    if (shaEl) shaEl.textContent = sha || "[SHA-256 à compléter]";
    var sizeEl = $("#dl-size");
    if (sizeEl) sizeEl.textContent = String(C.apkSize || "").trim();
    var copyBtn = $("#copy-sha");
    if (copyBtn) copyBtn.disabled = !sha;

    var number = waNumber();
    var hasWa = number.length >= 10 && number.length <= 15;
    var email = emailAddress();
    var hasMail = Boolean(email);

    $$(".js-wa").forEach(function (link) {
      if (!hasWa) {
        link.hidden = true;
        link.removeAttribute("href");
        return;
      }
      link.hidden = false;
      link.setAttribute("href", "https://wa.me/" + number + "?text=" + encodeURIComponent(waMessage(link.getAttribute("data-wa-msg") || "default")));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });
    $$(".js-mail").forEach(function (link) {
      if (!hasMail) {
        link.hidden = true;
        link.removeAttribute("href");
        return;
      }
      link.hidden = false;
      var type = link.getAttribute("data-mail-subject") || "default";
      link.setAttribute("href", "mailto:" + email + "?subject=" + encodeURIComponent(t("mail." + type)));
    });
    $$(".js-contact-missing").forEach(function (el) { el.hidden = hasWa || hasMail; });
  }

  function apply() {
    applyI18n();
    applyConfig();
    document.documentElement.setAttribute("data-site-ready", "1");
  }

  var langBtn = $("#lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      lang = lang === "ar" ? "fr" : "ar";
      try { localStorage.setItem("dalilphone-site-lang", lang); } catch (error) { /* stockage indisponible */ }
      apply();
    });
  }

  var copyBtn = $("#copy-sha");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var sha = String(C.apkSha256 || "").trim().toUpperCase();
      if (!sha) return;
      copyText(sha).then(function () {
        toast(t("dl.copied"));
      }).catch(function () {
        toast(t("dl.copyFailed"));
      });
    });
  }

  apply();
})();
