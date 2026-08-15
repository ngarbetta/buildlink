import { PrismaClient } from "@prisma/client";
import { hashPassword } from "@/lib/auth";
import { importContent } from "@/lib/content";
import { slugify } from "@/lib/slug";

const prisma = new PrismaClient();

const professions = [
  "Muratore",
  "Elettricista",
  "Idraulico",
  "Piastrellista",
  "Cartongessista",
  "Imbianchino",
  "Saldatore",
  "Manovale",
  "Installatore"
];

const mainCategories = ["Italiano generale", "Sicurezza", "Cantiere", "Edilizia", "Elettricità", "Idraulica"];
const siteSubcategories = ["Attrezzi", "Materiali", "Azioni", "Ambienti", "Segnaletica", "DPI", "Pericoli"];

const cards = [
  card("OBJECT", "Trapano", "trà-pa-no", "Drill", "مِثْقاب", "Passami il trapano, per favore.", "Please pass me the drill.", "ناولني المثقاب من فضلك.", "Il trapano è un utensile elettrico o a batteria utilizzato per forare materiali come muro, legno, metallo o piastrelle.", "Prima di forare una parete verifica la presenza di cavi elettrici o tubazioni.", "Attrezzi", ["Muratore", "Elettricista", "Idraulico", "Installatore"], ["trapano", "forare", "muro", "attrezzi", "elettroutensile"]),
  card("OBJECT", "Martello", "mar-tèl-lo", "Hammer", "مِطْرَقة", "Usa il martello per fissare il chiodo.", "Use the hammer to fix the nail.", "استخدم المطرقة لتثبيت المسمار.", "Il martello serve per battere, fissare o rimuovere chiodi e piccoli elementi.", "Indossa occhiali protettivi quando lavori vicino a schegge.", "Attrezzi", ["Muratore", "Manovale", "Installatore"], ["martello", "chiodo", "battere", "attrezzi"]),
  card("OBJECT", "Cacciavite", "cac-cia-vì-te", "Screwdriver", "مِفَكّ", "Stringi la vite con il cacciavite.", "Tighten the screw with the screwdriver.", "شد البرغي بالمفك.", "Il cacciavite è usato per avvitare o svitare viti di diversi tipi.", "Usa la punta corretta per evitare scivolamenti.", "Attrezzi", ["Elettricista", "Installatore", "Manovale"], ["cacciavite", "vite", "stringere", "attrezzi"]),
  card("OBJECT", "Pinza", "pìn-za", "Pliers", "كَمّاشة", "Prendi la pinza per tenere fermo il filo.", "Take the pliers to hold the wire steady.", "خذ الكماشة لتثبيت السلك.", "La pinza serve per afferrare, piegare o tagliare piccoli elementi.", "Non usare pinze non isolate su parti elettriche in tensione.", "Attrezzi", ["Elettricista", "Idraulico", "Installatore"], ["pinza", "filo", "afferrare", "attrezzi"]),
  card("OBJECT", "Metro", "mè-tro", "Tape measure", "شريط قياس", "Misura il muro con il metro.", "Measure the wall with the tape measure.", "قس الجدار بشريط القياس.", "Il metro permette di misurare lunghezze, distanze e spazi di lavoro.", "Blocca il nastro prima di leggere la misura.", "Attrezzi", ["Muratore", "Piastrellista", "Cartongessista", "Imbianchino"], ["metro", "misurare", "muro", "attrezzi"]),
  card("OBJECT", "Livella", "li-vèl-la", "Level", "ميزان ماء", "Controlla se il muro è dritto con la livella.", "Check if the wall is straight with the level.", "تحقق إن كان الجدار مستقيما بميزان الماء.", "La livella indica se una superficie è orizzontale o verticale.", "Appoggiala su una superficie pulita e stabile.", "Attrezzi", ["Muratore", "Piastrellista", "Cartongessista", "Installatore"], ["livella", "dritto", "misurare", "attrezzi"]),
  card("OBJECT", "Scala", "scà-la", "Ladder", "سُلَّم", "Porta la scala vicino al muro.", "Bring the ladder near the wall.", "أحضر السلم قرب الجدار.", "La scala consente di raggiungere zone alte durante il lavoro.", "Controlla che la scala sia stabile prima di salire.", "Attrezzi", ["Imbianchino", "Elettricista", "Installatore"], ["scala", "salire", "alto", "sicurezza"]),
  card("OBJECT", "Casco", "cà-sco", "Hard hat", "خوذة أمان", "Metti il casco prima di entrare in cantiere.", "Put on the hard hat before entering the site.", "ضع خوذة الأمان قبل دخول موقع العمل.", "Il casco protegge la testa da urti e caduta di oggetti.", "Il casco deve essere indossato sempre nelle aree segnalate.", "DPI", ["Muratore", "Elettricista", "Idraulico", "Manovale"], ["casco", "dpi", "testa", "sicurezza"]),
  card("OBJECT", "Guanti", "guàn-ti", "Gloves", "قُفّازات", "Indossa i guanti per spostare i materiali.", "Wear gloves to move the materials.", "ارتد القفازات لنقل المواد.", "I guanti proteggono le mani da tagli, abrasioni e sporco.", "Scegli guanti adatti al tipo di lavoro.", "DPI", ["Muratore", "Saldatore", "Manovale"], ["guanti", "mani", "dpi", "sicurezza"]),
  card("OBJECT", "Scarpe antinfortunistiche", "scàr-pe an-tin-for-tu-nì-sti-che", "Safety shoes", "أحذية أمان", "Le scarpe antinfortunistiche sono obbligatorie.", "Safety shoes are mandatory.", "أحذية الأمان إلزامية.", "Le scarpe antinfortunistiche proteggono i piedi da schiacciamenti e perforazioni.", "Controlla che la suola non sia consumata.", "DPI", ["Muratore", "Elettricista", "Idraulico", "Manovale"], ["scarpe", "dpi", "piedi", "sicurezza"]),
  card("OBJECT", "Occhiali protettivi", "oc-chià-li pro-tet-tì-vi", "Safety glasses", "نظارات واقية", "Metti gli occhiali protettivi prima di tagliare.", "Put on safety glasses before cutting.", "ضع النظارات الواقية قبل القطع.", "Gli occhiali protettivi difendono gli occhi da polvere e schegge.", "Sono necessari quando tagli, fori o smerigli.", "DPI", ["Muratore", "Saldatore", "Piastrellista"], ["occhiali", "occhi", "dpi", "tagliare"]),
  card("OBJECT", "Cazzuola", "caz-zuò-la", "Trowel", "مالِج", "Stendi la malta con la cazzuola.", "Spread the mortar with the trowel.", "افرد الملاط بالمالج.", "La cazzuola serve per prendere, stendere e modellare malta o cemento.", "Tieni il manico asciutto per una presa sicura.", "Attrezzi", ["Muratore", "Piastrellista"], ["cazzuola", "malta", "stendere", "muratore"]),
  card("OBJECT", "Cemento", "ce-mén-to", "Cement", "إسمنت", "Porta un sacco di cemento.", "Bring a bag of cement.", "أحضر كيس إسمنت.", "Il cemento è un materiale legante usato per preparare malte e calcestruzzo.", "Evita il contatto prolungato con pelle e occhi.", "Materiali", ["Muratore", "Manovale"], ["cemento", "materiali", "sacco", "edilizia"]),
  card("OBJECT", "Malta", "màl-ta", "Mortar", "مِلاط", "Prepara la malta per i mattoni.", "Prepare the mortar for the bricks.", "حضّر الملاط للطوب.", "La malta è un impasto usato per unire mattoni, blocchi o piastrelle.", "Mescola in area ventilata e usa guanti.", "Materiali", ["Muratore", "Piastrellista"], ["malta", "materiali", "mattoni", "impasto"]),
  card("OBJECT", "Mattone", "mat-tó-ne", "Brick", "طوبة", "Metti il mattone sulla linea.", "Place the brick on the line.", "ضع الطوبة على الخط.", "Il mattone è un elemento da costruzione usato per muri e pareti.", "Solleva i mattoni piegando le ginocchia.", "Materiali", ["Muratore", "Manovale"], ["mattone", "muro", "materiali", "edilizia"]),
  card("ACTION", "Forare", "fo-rà-re", "To drill", "يَثْقُب", "Devo forare questa parete.", "I need to drill this wall.", "أحتاج إلى ثقب هذا الجدار.", "Forare significa fare un buco in un materiale usando un trapano o un altro utensile.", "Prima di forare controlla impianti elettrici e tubazioni.", "Azioni", ["Muratore", "Elettricista", "Idraulico", "Installatore"], ["forare", "buco", "trapano", "azione"]),
  card("ACTION", "Tagliare", "ta-glià-re", "To cut", "يَقْطَع", "Taglia il tubo alla misura giusta.", "Cut the pipe to the right size.", "اقطع الأنبوب بالمقاس الصحيح.", "Tagliare significa separare o accorciare un materiale con un utensile adatto.", "Usa protezioni per mani e occhi.", "Azioni", ["Idraulico", "Piastrellista", "Saldatore"], ["tagliare", "tubo", "misura", "azione"]),
  card("ACTION", "Misurare", "mi-su-rà-re", "To measure", "يَقيس", "Misura due volte prima di tagliare.", "Measure twice before cutting.", "قس مرتين قبل القطع.", "Misurare significa controllare lunghezza, altezza, distanza o livello.", "Segna chiaramente la misura per evitare errori.", "Azioni", ["Muratore", "Elettricista", "Idraulico", "Piastrellista"], ["misurare", "metro", "misura", "azione"]),
  card("ACTION", "Stringere", "strìn-ge-re", "To tighten", "يَشُدّ", "Stringi bene il raccordo.", "Tighten the fitting well.", "شد الوصلة جيدا.", "Stringere significa rendere più saldo un elemento come una vite, un dado o un raccordo.", "Non stringere troppo se il materiale può rompersi.", "Azioni", ["Idraulico", "Elettricista", "Installatore"], ["stringere", "vite", "raccordo", "azione"]),
  card("RISK", "Pericolo di caduta", "pe-rì-co-lo di ca-dù-ta", "Fall hazard", "خطر السقوط", "Qui c'è pericolo di caduta.", "There is a fall hazard here.", "هنا يوجد خطر السقوط.", "Il pericolo di caduta indica una zona dove una persona può cadere dall'alto o inciampare.", "Usa parapetti, imbracatura o segnalazione quando richiesto.", "Pericoli", ["Muratore", "Imbianchino", "Installatore", "Manovale"], ["caduta", "pericolo", "sicurezza", "rischio"])
];

async function main() {
  await prisma.userContentProgress.deleteMany();
  await prisma.contentRelation.deleteMany();
  await prisma.contentTag.deleteMany();
  await prisma.contentProfession.deleteMany();
  await prisma.media.deleteMany();
  await prisma.contentTranslation.deleteMany();
  await prisma.contentItem.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.profession.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@buildlink.local",
      passwordHash: await hashPassword("Admin123!"),
      nativeLanguage: "EN",
      role: "ADMIN"
    }
  });
  await prisma.user.create({
    data: {
      name: "Ahmed",
      email: "ahmed@example.com",
      passwordHash: await hashPassword("Password123!"),
      nativeLanguage: "AR",
      role: "USER"
    }
  });

  for (const name of mainCategories) {
    await prisma.category.create({ data: { name, slug: slugify(name) } });
  }
  const cantiere = await prisma.category.findUniqueOrThrow({ where: { slug: "cantiere" } });
  for (const name of siteSubcategories) {
    await prisma.category.create({ data: { name, slug: slugify(name), parentId: cantiere.id } });
  }
  for (const name of professions) {
    await prisma.profession.create({ data: { name, slug: slugify(name) } });
  }
  for (const item of cards) {
    await importContent(item);
  }

  await relate("Trapano", ["Forare", "Cacciavite", "Metro"]);
  await relate("Forare", ["Trapano", "Occhiali protettivi", "Pericolo di caduta"]);
  await relate("Cazzuola", ["Malta", "Cemento", "Mattone"]);
  await relate("Tagliare", ["Metro", "Guanti", "Occhiali protettivi"]);
}

function card(
  type: "OBJECT" | "ACTION" | "SITUATION" | "RISK" | "PHRASE" | "SIGN",
  itTitle: string,
  pronunciation: string,
  enTitle: string,
  arTitle: string,
  itSentence: string,
  enSentence: string,
  arSentence: string,
  description: string,
  safetyNote: string,
  category: string,
  itemProfessions: string[],
  tags: string[]
) {
  return {
    type,
    level: "A1",
    status: "PUBLISHED",
    category,
    pronunciation,
    safetyNote,
    translations: {
      it: { title: itTitle, description, exampleSentence: itSentence },
      en: { title: enTitle, description: `${enTitle}: practical construction-site vocabulary item.`, exampleSentence: enSentence },
      ar: { title: arTitle, description: `مصطلح عملي في موقع العمل: ${arTitle}.`, exampleSentence: arSentence }
    },
    professions: itemProfessions,
    tags,
    media: [
      {
        type: "IMAGE",
        source: "GENERATED",
        url: "/demo/construction-card.svg",
        license: "Demo asset",
        attribution: "BuildLink demo",
        generationPrompt: `Clean visual vocabulary illustration for ${itTitle} in construction context`
      }
    ]
  };
}

async function relate(fromTitle: string, toTitles: string[]) {
  const from = await prisma.contentItem.findFirstOrThrow({
    where: { translations: { some: { language: "IT", title: fromTitle } } }
  });
  const targets = await prisma.contentItem.findMany({
    where: { translations: { some: { language: "IT", title: { in: toTitles } } } }
  });
  for (const target of targets) {
    await prisma.contentRelation.create({
      data: { fromContentId: from.id, toContentId: target.id }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
