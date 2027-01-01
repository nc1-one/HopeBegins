import { noTl, type Lang, type PerLangNoTl } from '@/lib/i18n';
import Link from '@/components/ui/LocalLink';
import { CrisisSentence } from '@/components/help/Crisis';

const PRIVACY_EMAIL = 'connect@hopebegins.today';

interface PrivacyCopy {
  title: string;
  updated: string;
  intro: string;
  sections: { title: string; items: string[] }[];
  contact: {
    title: string;
    /** The words before the email address. */
    before: string;
    /** Between the email address and the Code of Conduct link. */
    middle: string;
    link: string;
    after: string;
  };
  emergency: string;
}

/*
 * A promise to the people who use HopeBegins. Every language says what the
 * English says, no more and no less: same data, same rights, same law.
 */
const copy: PerLangNoTl<PrivacyCopy> = {
  en: {
    title: 'Privacy and confidentiality',
    updated: 'Last updated January 1, 2027',
    intro:
      'People share personal and painful things with HopeBegins. This page explains what we collect, who can see it, how we protect it, and the choices you have.',
    sections: [
      {
        title: 'What we collect',
        items: [
          'Prayer requests: your name, email, the message you write, and the category and organization you choose. We delete your prayer request 12 months after a Hope Carrier prays for it. If it was never prayed for, we delete it 12 months after you sent it.',
          'Daily Hope emails: your first name, last name and email. If you unsubscribe, we delete your name and email 12 months later.',
          'Hope Stories: your name, occupation, photo and story. We publish a story only after we review and approve it.',
          'Hopeful Beginning Plan: your answers, plan, progress and Hope Card are saved only in your browser on your device, so you can come back to them. They are not sent to us, and you can delete them at any time from the plan page. If you download a backup file, it stays with you; we never receive it. If you ask us to email your plan, we receive your email, your first name if you give it, and the plan.',
          'Daily check-in and tools: the weather you pick, what is on your mind, and anything you pick or write in a tool stay only in your browser on your device. We count that a check-in or a tool happened, never what you chose. You can delete your check-ins from the check-in page.',
          'Plan check-in: if you ask us to check on you, we keep your email and first name until we send that one email 7 days later, then delete them.',
          'Hope Carrier applications: the details you give when you apply to volunteer.',
          'Gifts: until HopeBegins has its own account, gifts made on our English Give page go to a founder’s personal GCash account. GCash shows the founder the amount, the date and the name or number a gift came from, and we keep these in our record of gifts. If you send us a picture of your receipt, we also keep the amount you type and the name and email if you add them. Only the admins who handle gifts can open the picture, and we delete the picture after 12 months. The gift itself, with the amount and any name and email you gave, stays in our record until you ask us to remove your details. Once our online payments open, PayMongo processes gifts made by GCash, Maya, QR Ph or card. You pay on its page or in your own app, so your card number, PIN and passwords never reach HopeBegins. We can see the amount, the date, how it was paid and any name or contact details PayMongo shows us with the payment.',
          'Hope AI: chats run on Bonfire (heybonfire.com), a third-party service that processes your messages.',
          'Hope, your AI Coach: what you type to Hope is matched on your device and never sent to us or saved. We count that Hope was opened, taps on the links it offers and that a step like breathing started or finished, never what you pick or type.',
          'Site usage: our own count of page visits and of taps on links and tools, and of the country each visit comes from, worked out from your phone’s time zone. It has no cookies, no names and nothing you type, and we use no outside analytics.',
        ],
      },
      {
        title: 'How we use it',
        items: [
          'To pray for you, reply to you and send the emails you asked for.',
          'To run and improve HopeBegins.',
          'We do not sell your personal information.',
        ],
      },
      {
        title: 'Who can see it',
        items: [
          'Hope Carriers see the message and category of a prayer request. They see your first name only if you choose to share it. We do not show them your email.',
          'HopeBegins staff who run the service, only as needed for their work.',
          'The third-party services named above, only for the service they provide.',
        ],
      },
      {
        title: 'How we keep it confidential',
        items: [
          'Every Hope Carrier agrees to our Code of Conduct, which requires them to keep what you share confidential and never share stories without permission.',
          'Data between your device and HopeBegins is encrypted in transit (HTTPS).',
          'Access to personal information is limited to people who need it to serve you.',
        ],
      },
      {
        title: 'Your rights',
        items: [
          'Under the Philippine Data Privacy Act of 2012 (Republic Act No. 10173), you can ask to see, correct or delete your personal information, and you can withdraw your consent.',
          'You can unsubscribe from our emails at any time using the link in each email.',
          'If you believe your rights have been violated, you can file a complaint with the National Privacy Commission (privacy.gov.ph).',
        ],
      },
    ],
    contact: {
      title: 'Contact us',
      before: 'To make a request about your information, email ',
      middle: '. Read the Hope Carrier ',
      link: 'Code of Conduct',
      after: '.',
    },
    emergency: 'HopeBegins is not an emergency service',
  },
  fr: {
    title: 'Vie privée et confidentialité',
    updated: 'Dernière mise à jour : 1er janvier 2027',
    intro:
      'Les gens confient à HopeBegins des choses personnelles et douloureuses. Cette page explique ce que nous collectons, qui peut le voir, comment nous le protégeons et ce que tu peux choisir.',
    sections: [
      {
        title: 'Ce que nous collectons',
        items: [
          'Demandes de prière : ton nom, ton adresse e-mail, le message que tu écris, ainsi que la catégorie et l’organisation que tu choisis. Nous supprimons ta demande de prière 12 mois après qu’un Hope Carrier a prié pour elle. Si personne n’a prié pour elle, nous la supprimons 12 mois après son envoi.',
          'E-mails Daily Hope : ton prénom, ton nom et ton adresse e-mail. Si tu te désabonnes, nous supprimons ton nom et ton adresse e-mail 12 mois plus tard.',
          'Histoires d’espoir : ton nom, ton métier, ta photo et ton histoire. Nous publions une histoire seulement après l’avoir relue et approuvée.',
          'Plan personnel : tes réponses, ton plan, ta progression et ta carte d’espoir sont enregistrés uniquement dans le navigateur de ton appareil, pour que tu puisses y revenir. Ils ne nous sont pas envoyés, et tu peux les supprimer à tout moment depuis la page du plan. Si tu télécharges un fichier de sauvegarde, il reste chez toi ; nous ne le recevons jamais. Si tu nous demandes de t’envoyer ton plan par e-mail, nous recevons ton adresse e-mail, ton prénom si tu le donnes, et le plan.',
          'Bilan du jour et outils : la météo que tu choisis, ce que tu as en tête et tout ce que tu choisis ou écris dans un outil restent uniquement dans le navigateur de ton appareil. Nous comptons les bilans faits et les outils utilisés, jamais ce que tu as choisi. Tu peux supprimer tes bilans depuis la page du bilan du jour.',
          'Suivi du plan : si tu nous demandes de prendre de tes nouvelles, nous gardons ton adresse e-mail et ton prénom jusqu’à l’envoi de cet unique e-mail, 7 jours plus tard, puis nous les supprimons.',
          'Candidatures Hope Carrier : les informations que tu donnes quand tu postules pour devenir bénévole.',
          'Dons : tant que HopeBegins n’a pas son propre compte, les dons faits sur notre page de don en anglais vont sur le compte GCash personnel d’un des fondateurs. GCash lui montre le montant, la date et le nom ou le numéro d’où vient le don, et nous les gardons dans notre registre des dons. Si tu nous envoies une photo de ton reçu, nous gardons aussi le montant que tu écris, ainsi que ton nom et ton e-mail si tu les ajoutes. Seuls les administrateurs qui s’occupent des dons peuvent ouvrir la photo, et nous la supprimons après 12 mois. Le don lui-même, avec le montant et le nom et l’e-mail que tu as donnés, reste dans notre registre jusqu’à ce que tu nous demandes de retirer tes informations. Quand nos paiements en ligne ouvriront, PayMongo traitera les dons faits par GCash, Maya, QR Ph ou carte. Tu paies sur sa page ou dans ta propre appli : ton numéro de carte, ton code et tes mots de passe n’arrivent jamais chez HopeBegins. Nous voyons le montant, la date, le moyen de paiement et le nom ou les coordonnées que PayMongo nous montre avec le paiement.',
          'Hope AI : les conversations passent par Bonfire (heybonfire.com), un service tiers qui traite tes messages.',
          'Hope, ton coach IA : ce que tu écris à Hope est lu sur ton appareil, sans jamais nous être envoyé ni être enregistré. Nous comptons l’ouverture de Hope, les clics sur les liens proposés et le début ou la fin d’un exercice comme la respiration, jamais ce que tu choisis ou écris.',
          'Utilisation du site : notre propre comptage des visites de pages et des clics sur les liens et les outils, ainsi que du pays d’où vient chaque visite, d’après le fuseau horaire de ton téléphone. Il n’utilise aucun cookie, ne contient aucun nom ni rien de ce que tu écris, et nous n’utilisons aucun outil d’analyse externe.',
        ],
      },
      {
        title: 'Ce que nous en faisons',
        items: [
          'Prier pour toi, te répondre et t’envoyer les e-mails que tu as demandés.',
          'Faire fonctionner et améliorer HopeBegins.',
          'Nous ne vendons pas tes données personnelles.',
        ],
      },
      {
        title: 'Qui peut y avoir accès',
        items: [
          'Les Hope Carriers voient le message et la catégorie d’une demande de prière. Ils voient ton prénom seulement si tu choisis de le partager. Nous ne leur montrons pas ton adresse e-mail.',
          'L’équipe de HopeBegins qui fait fonctionner le service, seulement si son travail l’exige.',
          'Les services tiers cités plus haut, seulement pour le service qu’ils fournissent.',
        ],
      },
      {
        title: 'Comment nous préservons la confidentialité',
        items: [
          'Chaque Hope Carrier accepte notre code de conduite, qui l’oblige à garder confidentiel ce que tu partages et à ne jamais partager une histoire sans permission.',
          'Les données échangées entre ton appareil et HopeBegins sont chiffrées pendant leur transfert (HTTPS).',
          'L’accès aux données personnelles est réservé aux personnes qui en ont besoin pour t’aider.',
        ],
      },
      {
        title: 'Tes droits',
        items: [
          'Selon la loi philippine sur la protection des données (Data Privacy Act of 2012, Republic Act No. 10173), tu peux demander à voir, corriger ou supprimer tes données personnelles, et tu peux retirer ton consentement.',
          'Tu peux te désabonner de nos e-mails à tout moment grâce au lien présent dans chaque e-mail.',
          'Si tu penses que tes droits n’ont pas été respectés, tu peux déposer une plainte auprès de la National Privacy Commission des Philippines (privacy.gov.ph).',
        ],
      },
    ],
    contact: {
      title: 'Nous contacter',
      before: 'Pour toute demande concernant tes informations, écris à ',
      middle: '. Lis le ',
      link: 'code de conduite',
      after: ' des Hope Carriers.',
    },
    emergency: 'HopeBegins n’est pas un service d’urgence',
  },
  de: {
    title: 'Datenschutz und Vertraulichkeit',
    updated: 'Zuletzt aktualisiert am 1. Januar 2027',
    intro:
      'Menschen vertrauen HopeBegins Persönliches und Schmerzhaftes an. Hier erfährst du, was wir sammeln, wer es sehen kann, wie wir es schützen und was du selbst entscheiden kannst.',
    sections: [
      {
        title: 'Was wir sammeln',
        items: [
          'Gebetsanliegen: dein Name, deine E-Mail-Adresse, deine Nachricht sowie die Kategorie und die Organisation, die du auswählst. Wir löschen dein Gebetsanliegen 12 Monate, nachdem ein Hope Carrier dafür gebetet hat. Wenn niemand dafür gebetet hat, löschen wir es 12 Monate, nachdem du es geschickt hast.',
          'E-Mails von Daily Hope: dein Vorname, dein Nachname und deine E-Mail-Adresse. Wenn du dich abmeldest, löschen wir deinen Namen und deine E-Mail-Adresse 12 Monate später.',
          'Geschichten der Hoffnung: dein Name, dein Beruf, dein Foto und deine Geschichte. Wir veröffentlichen eine Geschichte erst, nachdem wir sie geprüft und freigegeben haben.',
          'Persönlicher Plan: Deine Antworten, dein Plan, dein Fortschritt und deine Hoffnungskarte werden nur in deinem Browser auf deinem Gerät gespeichert, damit du später darauf zurückkommen kannst. Nichts davon wird an uns geschickt, und du kannst alles jederzeit auf der Seite deines Plans löschen. Wenn du eine Sicherungsdatei herunterlädst, bleibt sie bei dir; wir bekommen sie nie. Wenn du uns bittest, dir deinen Plan per E-Mail zu schicken, bekommen wir deine E-Mail-Adresse, deinen Vornamen, falls du ihn angibst, und den Plan.',
          'Täglicher Check-in und Übungen: Das Wetter, das du auswählst, was dich beschäftigt, und alles, was du in einer Übung auswählst oder schreibst, bleibt nur in deinem Browser auf deinem Gerät. Wir zählen, wie oft Check-ins gemacht und Übungen genutzt werden, aber nie, was du gewählt hast. Deine Check-ins kannst du auf der Check-in-Seite löschen.',
          'Nachfrage zum Plan: Wenn du uns bittest, nachzufragen, wie es dir geht, behalten wir deine E-Mail-Adresse und deinen Vornamen, bis wir 7 Tage später diese eine E-Mail schicken. Danach löschen wir sie.',
          'Bewerbungen als Hope Carrier: die Angaben, die du machst, wenn du dich für ein Ehrenamt bewirbst.',
          'Spenden: Solange HopeBegins noch kein eigenes Konto hat, gehen Spenden über unsere englische Spendenseite an das persönliche GCash-Konto eines der beiden Gründer. GCash zeigt dort den Betrag, das Datum und den Namen oder die Nummer, von der die Spende kam, und wir halten das in unserer Spendenliste fest. Wenn du uns ein Bild deines Belegs schickst, speichern wir auch den Betrag, den du eingibst, und deinen Namen und deine E-Mail-Adresse, falls du sie angibst. Nur die Admins, die sich um Spenden kümmern, können das Bild öffnen, und wir löschen es nach 12 Monaten. Die Spende selbst, mit dem Betrag und dem Namen und der E-Mail-Adresse, die du angegeben hast, bleibt in unserer Liste, bis du uns bittest, deine Angaben zu entfernen. Sobald unsere Online-Zahlung startet, wickelt PayMongo Spenden per GCash, Maya, QR Ph oder Karte ab. Dann zahlst du auf der Seite von PayMongo oder in deiner eigenen App. Deine Kartennummer, PIN und Passwörter kommen nie bei HopeBegins an. Wir sehen den Betrag, das Datum, den Zahlungsweg und den Namen oder die Kontaktdaten, die PayMongo uns zur Zahlung zeigt.',
          'Hope AI: Die Chats laufen über Bonfire (heybonfire.com), einen externen Dienst, der deine Nachrichten verarbeitet.',
          'Hope, dein KI-Coach: Was du Hope schreibst, wird auf deinem Gerät gelesen und weder an uns geschickt noch gespeichert. Wir zählen, dass Hope geöffnet wurde, Klicks auf die angebotenen Links und ob eine Übung wie das Atmen begonnen oder beendet wurde, nie das, was du wählst oder schreibst.',
          'Nutzung der Website: unsere eigene Zählung von Seitenaufrufen und von Klicks auf Links und Übungen sowie des Landes, aus dem ein Besuch kommt, nach der Zeitzone deines Handys. Diese Zählung kommt ohne Cookies und ohne Namen aus, enthält nichts, was du eingibst, und wir nutzen keine externen Analysedienste.',
        ],
      },
      {
        title: 'Wofür wir es nutzen',
        items: [
          'Um für dich zu beten, dir zu antworten und dir die E-Mails zu schicken, um die du gebeten hast.',
          'Um HopeBegins zu betreiben und zu verbessern.',
          'Wir verkaufen deine persönlichen Daten nicht.',
        ],
      },
      {
        title: 'Wer es sehen kann',
        items: [
          'Die Hope Carrier sehen die Nachricht und die Kategorie eines Gebetsanliegens. Deinen Vornamen sehen sie nur, wenn du ihn teilen möchtest. Deine E-Mail-Adresse zeigen wir ihnen nicht.',
          'Das Team von HopeBegins, das den Dienst betreibt, nur soweit es für seine Arbeit nötig ist.',
          'Die oben genannten externen Dienste, nur für die Leistung, die sie erbringen.',
        ],
      },
      {
        title: 'Wie wir es vertraulich behandeln',
        items: [
          'Alle Hope Carrier stimmen unserem Verhaltenskodex zu. Er verlangt, dass sie vertraulich behandeln, was du teilst, und nie Geschichten ohne Erlaubnis weitergeben.',
          'Daten zwischen deinem Gerät und HopeBegins werden bei der Übertragung verschlüsselt (HTTPS).',
          'Zugriff auf persönliche Daten haben nur Menschen, die ihn brauchen, um für dich da zu sein.',
        ],
      },
      {
        title: 'Deine Rechte',
        items: [
          'Nach dem philippinischen Datenschutzgesetz (Data Privacy Act of 2012, Republic Act No. 10173) kannst du darum bitten, deine persönlichen Daten einzusehen, zu korrigieren oder zu löschen, und du kannst deine Einwilligung widerrufen.',
          'Von unseren E-Mails kannst du dich jederzeit abmelden. Der Link dazu steht in jeder E-Mail.',
          'Wenn du glaubst, dass deine Rechte verletzt wurden, kannst du dich bei der National Privacy Commission der Philippinen beschweren (privacy.gov.ph).',
        ],
      },
    ],
    contact: {
      title: 'Kontakt',
      before: 'Für Anfragen zu deinen Daten schreib an ',
      middle: '. Lies den ',
      link: 'Verhaltenskodex',
      after: ' für Hope Carrier.',
    },
    emergency: 'HopeBegins ist kein Notdienst',
  },
  es: {
    title: 'Privacidad y confidencialidad',
    updated: 'Última actualización: 1 de enero de 2027',
    intro:
      'Las personas comparten con HopeBegins cosas personales y dolorosas. Esta página explica qué recopilamos, quién puede verlo, cómo lo protegemos y qué opciones tienes.',
    sections: [
      {
        title: 'Qué recopilamos',
        items: [
          'Peticiones de oración: tu nombre, tu correo electrónico, el mensaje que escribes y la categoría y la organización que eliges. Borramos tu petición de oración 12 meses después de que un Hope Carrier ore por ella. Si nadie llega a orar por ella, la borramos 12 meses después de que la envíes.',
          'Correos de Daily Hope: tu nombre, tu apellido y tu correo electrónico. Si te das de baja, borramos tu nombre y tu correo electrónico 12 meses después.',
          'Historias de esperanza: tu nombre, tu ocupación, tu foto y tu historia. Publicamos una historia solo después de revisarla y aprobarla.',
          'Plan personal: tus respuestas, tu plan, tu progreso y tu tarjeta de esperanza se guardan solo en el navegador de tu dispositivo, para que puedas volver a ellos. No se nos envían, y puedes borrarlos en cualquier momento desde la página del plan. Si descargas un archivo de respaldo, se queda contigo; nunca lo recibimos. Si nos pides que te enviemos tu plan por correo, recibimos tu correo electrónico, tu nombre si nos lo das y el plan.',
          'Chequeo diario y herramientas: el clima que eliges, lo que tienes en mente y todo lo que eliges o escribes en una herramienta se quedan solo en el navegador de tu dispositivo. Contamos cuántos chequeos se hacen y cuántas herramientas se usan, nunca lo que elegiste. Puedes borrar tus chequeos desde la página del chequeo diario.',
          'Seguimiento del plan: si nos pides que te escribamos para saber cómo estás, guardamos tu correo electrónico y tu nombre hasta enviarte ese único correo 7 días después, y luego los borramos.',
          'Solicitudes para ser Hope Carrier: los datos que das cuando te postulas para el voluntariado.',
          'Donaciones: mientras HopeBegins no tenga su propia cuenta, las donaciones hechas en nuestra página de donaciones en inglés van a la cuenta personal de GCash de uno de los fundadores. GCash le muestra el monto, la fecha y el nombre o número de donde vino la donación, y lo guardamos en nuestro registro de donaciones. Si nos envías una imagen de tu comprobante, también guardamos el monto que escribes, y tu nombre y correo si los agregas. Solo los administradores que se encargan de las donaciones pueden abrir la imagen, y la borramos después de 12 meses. La donación en sí, con el monto y el nombre y correo que diste, queda en nuestro registro hasta que nos pidas quitar tus datos. Cuando abran nuestros pagos en línea, PayMongo procesará las donaciones hechas con GCash, Maya, QR Ph o tarjeta. Pagas en su página o en tu propia app, así que tu número de tarjeta, tu PIN y tus contraseñas nunca llegan a HopeBegins. Vemos el monto, la fecha, la forma de pago y el nombre o los datos de contacto que PayMongo nos muestre con el pago.',
          'Hope AI: los chats funcionan con Bonfire (heybonfire.com), un servicio externo que procesa tus mensajes.',
          'Hope, tu coach de IA: lo que le escribes a Hope se lee en tu dispositivo y nunca se nos envía ni se guarda. Contamos que se abrió Hope, los toques en los enlaces que ofrece y si un ejercicio como la respiración empezó o terminó, nunca lo que eliges o escribes.',
          'Uso del sitio: nuestro propio conteo de visitas a las páginas y de toques en enlaces y herramientas, y del país desde donde llega cada visita, según la zona horaria de tu celular. No usa cookies, no guarda nombres ni nada de lo que escribes, y no usamos herramientas de analítica externas.',
        ],
      },
      {
        title: 'Para qué lo usamos',
        items: [
          'Para orar por ti, responderte y enviarte los correos que pediste.',
          'Para hacer funcionar y mejorar HopeBegins.',
          'No vendemos tu información personal.',
        ],
      },
      {
        title: 'Quién puede verlo',
        items: [
          'Los Hope Carriers ven el mensaje y la categoría de una petición de oración. Solo ven tu nombre si decides compartirlo. No les mostramos tu correo electrónico.',
          'El equipo de HopeBegins que opera el servicio, solo cuando su trabajo lo requiere.',
          'Los servicios externos mencionados arriba, solo para el servicio que prestan.',
        ],
      },
      {
        title: 'Cómo lo mantenemos confidencial',
        items: [
          'Cada Hope Carrier acepta nuestro código de conducta, que le exige mantener en confidencialidad lo que compartes y nunca compartir historias sin permiso.',
          'Los datos entre tu dispositivo y HopeBegins se cifran durante la transmisión (HTTPS).',
          'Solo pueden acceder a la información personal las personas que la necesitan para atenderte.',
        ],
      },
      {
        title: 'Tus derechos',
        items: [
          'Según la ley de privacidad de datos de Filipinas (Data Privacy Act of 2012, Republic Act No. 10173), puedes pedir ver, corregir o borrar tu información personal, y puedes retirar tu consentimiento.',
          'Puedes darte de baja de nuestros correos en cualquier momento con el enlace que viene en cada correo.',
          'Si crees que se violaron tus derechos, puedes presentar una queja ante la National Privacy Commission de Filipinas (privacy.gov.ph).',
        ],
      },
    ],
    contact: {
      title: 'Contáctanos',
      before: 'Para hacer una solicitud sobre tu información, escribe a ',
      middle: '. Lee el ',
      link: 'código de conducta',
      after: ' de los Hope Carriers.',
    },
    emergency: 'HopeBegins no es un servicio de emergencias',
  },
  ko: {
    title: '개인정보 보호와 비밀 유지',
    updated: '마지막 업데이트: 2027년 1월 1일',
    intro:
      '사람들은 HopeBegins에 개인적이고 아픈 이야기를 털어놓아요. 이 페이지에서는 저희가 무엇을 수집하는지, 누가 볼 수 있는지, 어떻게 보호하는지, 어떤 선택을 할 수 있는지 설명해요.',
    sections: [
      {
        title: '수집하는 정보',
        items: [
          '기도 제목: 이름, 이메일 주소, 직접 쓴 메시지, 선택한 카테고리와 단체. 기도 제목은 Hope Carrier가 기도한 지 12개월이 지나면 삭제해요. 아무도 기도하지 않은 기도 제목은 보낸 지 12개월이 지나면 삭제해요.',
          'Daily Hope 이메일: 성과 이름, 이메일 주소. 수신을 거부하면 12개월 뒤에 성과 이름, 이메일 주소를 삭제해요.',
          '희망 이야기: 이름, 직업, 사진, 이야기. 이야기는 저희가 검토하고 승인한 뒤에만 게시해요.',
          '나만의 계획: 답변, 계획, 진행 상황, 희망 카드는 나중에 다시 볼 수 있도록 기기의 브라우저에만 저장돼요. 저희에게 전송되지 않고, 계획 페이지에서 언제든 삭제할 수 있어요. 백업 파일을 내려받으면 그 파일은 직접 보관하게 되고, 저희는 받지 않아요. 계획을 이메일로 보내 달라고 하면 이메일 주소와 계획, 적어 준 경우 이름을 받아요.',
          '오늘의 체크인과 도구: 고른 날씨, 마음에 담긴 생각, 도구에서 고르거나 쓴 내용은 모두 기기의 브라우저에만 남아요. 저희는 체크인이나 도구를 썼다는 사실만 세고, 무엇을 골랐는지는 세지 않아요. 체크인 기록은 체크인 페이지에서 삭제할 수 있어요.',
          '계획 체크인: 안부를 물어 달라고 하면, 7일 뒤 안부 이메일 한 통을 보낼 때까지만 이메일 주소와 이름을 보관하고 그 뒤에는 삭제해요.',
          'Hope Carrier 지원서: 봉사자로 지원할 때 적은 정보.',
          '후원: HopeBegins 계좌가 생기기 전까지, 영어 후원 페이지에서 하는 후원은 공동 설립자 한 사람의 개인 GCash 계정으로 들어가요. GCash는 금액, 날짜, 후원이 온 이름이나 번호를 보여 주고, 저희는 이 내용을 후원 기록에 남겨요. 영수증 사진을 보내면 직접 적은 금액과, 이름과 이메일을 적었다면 그것도 함께 보관해요. 사진은 후원을 맡은 관리자만 열 수 있고, 12개월 뒤에 지워요. 금액과 직접 적은 이름, 이메일이 담긴 후원 기록은 정보를 지워 달라고 요청하실 때까지 남아 있어요. 온라인 결제가 열리면 GCash, Maya, QR Ph, 카드로 하는 후원은 PayMongo가 처리해요. 결제는 PayMongo 페이지나 내 앱에서 하기 때문에 카드 번호, PIN, 비밀번호는 HopeBegins에 전달되지 않아요. 저희는 금액, 날짜, 결제 방법, 그리고 PayMongo가 결제와 함께 보여 주는 이름이나 연락처를 볼 수 있어요.',
          'Hope AI: 대화는 메시지를 처리하는 외부 서비스인 Bonfire(heybonfire.com)에서 이뤄져요.',
          'AI 코치 Hope: Hope에게 적은 내용은 내 기기 안에서만 읽히고, 저희에게 보내지거나 저장되지 않아요. Hope를 연 횟수, Hope가 보여 준 링크를 누른 횟수, 숨쉬기 같은 활동을 시작하거나 마친 횟수만 세고, 무엇을 고르거나 적었는지는 절대 세지 않아요.',
          '사이트 이용: 페이지 방문 수와 링크·도구를 누른 횟수, 그리고 휴대폰 시간대로 알 수 있는 방문 국가를 자체적으로 집계해요. 여기에 쿠키나 이름, 입력한 내용은 쓰지 않고, 외부 분석 도구도 쓰지 않아요.',
        ],
      },
      {
        title: '정보를 사용하는 목적',
        items: [
          '기도해 드리고, 답장하고, 요청한 이메일을 보내기 위해서예요.',
          'HopeBegins를 운영하고 개선하기 위해서예요.',
          '개인정보를 판매하지 않아요.',
        ],
      },
      {
        title: '정보를 볼 수 있는 사람',
        items: [
          'Hope Carrier는 기도 제목의 메시지와 카테고리를 봐요. 이름은 알려 주기로 선택한 경우에만 보여요. 이메일 주소는 보여 주지 않아요.',
          '서비스를 운영하는 HopeBegins 직원은 업무에 필요한 만큼만 봐요.',
          '위에서 말한 외부 서비스는 제공하는 서비스에 필요한 만큼만 봐요.',
        ],
      },
      {
        title: '비밀을 지키는 방법',
        items: [
          '모든 Hope Carrier는 행동 강령에 동의해요. 강령에 따라 나눈 이야기는 비밀로 지켜야 하고, 허락 없이 다른 사람에게 전할 수 없어요.',
          '기기와 HopeBegins 사이의 데이터는 전송 중에 암호화돼요(HTTPS).',
          '개인정보에는 도움을 드리는 데 필요한 사람만 접근할 수 있어요.',
        ],
      },
      {
        title: '나의 권리',
        items: [
          '필리핀 개인정보보호법(Data Privacy Act of 2012, Republic Act No. 10173)에 따라 개인정보를 열람, 정정, 삭제해 달라고 요청할 수 있고, 동의를 철회할 수도 있어요.',
          '모든 이메일에 있는 링크로 언제든 수신을 거부할 수 있어요.',
          '권리가 침해되었다고 생각되면 필리핀 국가개인정보위원회(National Privacy Commission, privacy.gov.ph)에 민원을 낼 수 있어요.',
        ],
      },
    ],
    contact: {
      title: '문의하기',
      before: '내 정보에 관해 요청할 것이 있으면 ',
      middle: '로 이메일을 보내 주세요. Hope Carrier ',
      link: '행동 강령',
      after: '을 읽어 보세요.',
    },
    emergency: 'HopeBegins는 응급 서비스가 아니에요',
  },
};

export function Privacy({ lang }: { lang: Lang }) {
  const t = noTl(copy, lang);
  return (
    <div className="px-6 pt-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <h1 className="text-balance font-playfair text-4xl md:text-6xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
            {t.title}
          </h1>
          <p className="mt-4 text-sm text-[#6E5F47]">{t.updated}</p>
          <p className="mt-6 font-poppins text-lg text-[#6E5F47] leading-relaxed tracking-[-0.022em]">
            {t.intro}
          </p>

          <div className="mt-12 space-y-10">
            {t.sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-playfair text-2xl md:text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
                  {section.title}
                </h2>
                <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-[#AEC488]">
                  {section.items.map((item) => (
                    <li key={item} className="text-[#6E5F47] leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section>
              <h2 className="font-playfair text-2xl md:text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-[#6E5F47] leading-relaxed">
                {t.contact.before}
                <a
                  href={`mailto:${PRIVACY_EMAIL}`}
                  className="font-bold underline underline-offset-4"
                >
                  {PRIVACY_EMAIL}
                </a>
                {t.contact.middle}
                <Link
                  href="/guidelines"
                  className="font-bold underline underline-offset-4"
                >
                  {t.contact.link}
                </Link>
                {t.contact.after}
              </p>
            </section>

            <section className="rounded-2xl border border-[#AEC488] bg-[#EFF3E7] p-5 text-[#6E5F47]">
              <h2 className="font-playfair text-2xl md:text-3xl text-[#6E5F47] leading-[0.95] tracking-[-0.04em]">
                {t.emergency}
              </h2>
              <p className="mt-3 text-[#6E5F47] leading-relaxed">
                <CrisisSentence lang={lang} lead />
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
