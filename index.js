const {
  Client,
  GatewayIntentBits,
  SlashCommandBuilder,
  Events
} = require("discord.js");
const { token } = require("./config.json");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
});

/* 📘 قائمة الأوامر + وظائفها */
const commandsInfo = {
  Freezead: "تجميد الإعلانات",
  Aunimpound: "إزالة السيارات من الحجز",
  Getvehweight: "معرفة حجم السيارة",
  Sendtovct: "إرسال ريبورت لشخص معين",
  Srd: "توقيف جميع الراديوهات التي أنت فيها",
  Enableallinterios: "جعل جميع البيوت مغلقة",
  Clearnearbytag: "حذف جميع التاقات القريبة",
  Disarm: "أخذ جميع الأسلحة من اللاعب",
  Moveshop: "نقل البائع",
  Setintentrance: "نقل مدخل البيت",
  Hideadmin: "التحول إلى أدمن مخفي",
  Makeshop: "صنع بائع",
  Editveh: "تعديل على السيارات",
  Setfactionleader: "الدخول إلى الفاكشن برتبة ليدر",
  Setfaction: "الدخول إلى الفاكشن برتبة عضو",
  Makeveh: "صنع سيارة",
  Setserverpassword: "وضع رمز للسيرفر",
  Fixveh: "إصلاح سيارة",
  Addint: "صنع بيت",
  Delint: "حذف بيت",
  Nearbyshops: "معرفة آيدي البائع القريب",
  Delnearbyshops: "حذف البائع القريب",
  Gates: "قائمة الأبواب",
  Items: "قائمة أغراض أدمنية",
  Movesafe: "نقل الخزنة",
  Showinv: "رؤية جميع أغراض اللاعب",
  Nearbygates: "معرفة آيدي الباب القريب",
  Delgate: "حذف باب",
  Animselect: "رؤية جميع الأنيميشن للشخصية",
  Ck: "إعدام شخصية",
  Unck: "فك سي كي",
  Cks: "عرض جميع طلبات سي كي",
  Restartvehall: "إعادة تشغيل جميع السيارات",
  Resetcharacter: "إعادة تشغيل الشخصية",
  Aduty: "تشغيل وضع الأدمن",
  Dutyadmin: "تصليح ديوتي الفاكشنات",
  Recon: "مراقبة لاعب",
  Showkills: "عرض عدد القتلات",
  Watch: "مراقبة لاعب",
  Bigears: "مراقبة صوتية خاصة",
  Changename: "تغيير اسم الشخصية",
  Loginto: "الدخول إلى شخصية",
  Slap: "رفع لاعب للأعلى",
  Restoreveh: "إعادة إسباون سيارة",
  Makegun: "صنع سلاح",
  Makeammo: "صنع ذخيرة",
  Gunlist: "قائمة الأسلحة المخفية",
  Jail: "سجن لاعب",
  Disappear: "اختفاء كامل",
  Supervise: "اختفاء جزئي",
  Sojail: "سجن لاعب غير متصل",
  Soban: "حظر لاعب غير متصل",
  Sjail: "سجن صامت",
  Pkick: "طرد لاعب",
  Oban: "حظر لاعب غير موجود بالسيرفر",
  Unbind: "فك حظر",
  Showban: "عرض قائمة المحظورين",
  Findserial: "إظهار سيريال لاعب",
  Banserial: "حظر سيريال",
  Sban: "حظر سيريال مؤقت",
  Pban: "حظر مؤقت",
  Unjail: "فك سجن لاعب",
  Restoreint: "استرجاع بيت",
  Setintname: "تغيير اسم البيت",
  Setintid: "تغيير شكل البيت من الداخل",
  Gateintid: "معرفة آيدي البيت من الداخل",
  Makefactions: "صنع فاكشن",
  Renamefaction: "إعادة تسمية فاكشن",
  Setvehfaction: "وضع سيارة في فاكشن",
  Setintfaction: "وضع بيت في فاكشن",
  Givegc: "إعطاء جي سي",
  Givemoney: "إعطاء أموال",
  Setgc: "تحديد عدد الجي سي",
  Addancer: "إضافة بائع يرقص",
  Deldancer: "حذف بائع يرقص",
  Forcepayday: "تزويد ساعات",
  Auncuff: "فك الكلبشات",
  Togooc: "فتح الشات العام",
  Addephone: "إضافة هاتف",
  Agivelicense: "إعطاء رخصة قيادة",
  Setskin: "تغيير شكل الشخصية",
  Setage: "تحديد عمر الشخصية",
  Setdob: "تحديد تاريخ الميلاد",
  Setgender: "تحديد جنس الشخصية",
  Restoregates: "إعادة تشغيل الأبواب",
  Tempsell: "إعطاء اللاعب حقه",
  Revive: "إعادة إحياء",
  Sethp: "قتل لاعب",
  Givesuperman: "إعطاء طيران",
  Weaponlicenses: "إعطاء رخصة سلاح",
  Fakeme: "الظهور باسم مخفي",
  Makefuel: "صنع بائع بنزين",
  Nearbyfuels: "معرفة آيدي بائع البنزين القريب",
  Delnearbyfuels: "حذف بائع البنزين القريب",
  Addramp: "إضافة رامب",
  Delramp: "حذف رامب",
  Nearbyramps: "معرفة آيدي الرامب القريب",
  Vehlib: "معلومات معرض السيارات",
  Getkey: "الحصول على مفتاح السيارة"
};


// 📘 قوانين RP
const rpRules = {
  ATA: "نقل ملكية شخص لشخص آخر بدون RP صحيح.",
  FIRE: "قانون الحرائق: يجب أن يكون تحت إشراف Armon أدمن مع وجود عدد كافي من المطافي.",
  "88": "استخدام الأدمن رتبته لمصلحته الشخصية.",
  AE: "استخدام أدمن مفضل لمصلحتك الشخصية أو الكذب على أدمن.",
  APG: "استخدام امتيازات الأدمن بشكل غير واقعي أو غير صالح.",
  AC: "استخدام شخصية أخرى في نفس الفاكشن.",
  RK: "القتل بدافع الانتقام.",
  RPZ: "منطقة العيش داخل السيرفر.",
  RDM: "تكرار قتل شخص بدون سبب.",
  RTR: "الجري بدون تعب.",
  RPG: "استخدام RPG من أمر السلاح.",
  RP: "قانون سرقة البيوت.",
  RPAPK: "عدم التصرف بواقعية بعد الموت.",
  RA: "ارتكاب جرائم خطيرة أمام المقرات العامة أو الحكومية.",
  DM: "القتل بدون سبب.",
  AFK: "ترك الجهاز أو عدم التفاعل لفترة بدون RP.",
  DFL: "تدمير حياة الشخصية مثل الانتحار.",
  DOS: "شارة بدون ديوتي أو ديوتي بدون شارة.",
  DB: "دهس العامة بدون سبب.",
  BRAWIS: "القتال باليد بدون RP أو إطلاق نار من السيارة.",
  BF: "إخراج السلاح بدون RP.",
  DFA: "استخدام مخدرات بدون RP.",
  DAP: "حياة مقززة.",
  NG: "إنزال شخص من مركبته بدون RP.",
  NJ: "السرقة أو القفز في المركبات المتحركة.",
  NK: "الضرب أثناء الجري.",
  NONRP: "فعل أشياء بدون RP.",
  NL: "حياة مقززة.",
  NOTWIRE: "تشغيل المحرك بدون RP صحيح.",
  NLR: "نسيان الحياة السابقة بعد الموت.",
  SA: "نشر سيرفرات أخرى.",
  SK: "قتل الأشخاص في الريسباون.",
  SC: "استخدام اسم شخصية مشهورة.",
  SL: "حياة مقززة.",
  SP: "سرقة غير واقعية.",
  SE: "تنظيم العربات من قبل الإدارة.",
  SEW: "قانون الحرب والهدنة.",
  TK: "قتل أصدقائك داخل الفاكشن.",
  UH: "عادات مضرة بالصحة.",
  CA: "تدمير حياة الشخصية.",
  CK: "إعدام الشخصية من قبل الأدمن.",
  CR: "تفادي إطلاق النار بالجري.",
  CCTV: "قانون الكاميرات.",
  CDM: "قتل الناس بالمركبة بدون سبب.",
  CS: "استخدام جليتش بالأسلحة.",
  CP: "سرقة المحلات.",
  CORRUPTION: "الفساد المالي.",
  PG: "فعل أشياء خارقة.",
  PK: "فقدان الذاكرة بعد الموت.",
  PD: "استفزاز الشرطة.",
  PM: "قانون الرسائل الخاصة.",
  PI: "تفتيش الممتلكات.",
  GATE: "فتح الأبواب بدون RP.",
  EXPLOITING: "استخدام الجليتشات.",
  FRP: "عدم الالتزام بالدور.",
  GR: "عدم احترام اللاعبين.",
  GFA: "استخراج السلاح بدون RP.",
  VR: "سرقة سيارة بدون تشغيل المحرك.",
  "72": "تشغيل المحرك خلال 72 ثانية.",
  WH: "القفز فوق المركبات بدراجة.",
  WA: "إعلان خاطئ.",
  INACTIVITY: "عدم النشاط.",
  LTA: "الهروب من RP.",
  LK: "القتل داخل المدينة.",
  CD: "تطوير الشخصية.",
  "LOW-RP": "RP ضعيف.",
  LOHR: "الكذب على أدمن.",
  LIRL: "إيقاف RP بدون سبب.",
  MG: "الخلط بين الشاتين.",
  MD: "قتل بدون سبب.",
  MC: "الضغط بدون قصد.",
  MA: "تعدد الحسابات.",
  VDM: "قتل بمركبة بدون سبب.",
  BH: "الجري والقفز معًا.",
  VD: "وصف سيارات خاطئ.",
  QS: "تبديل الأسلحة بدون RP.",
  WS: "ساتيوس خاطئ.",
  KOS:"حقد داخل اربي او خارجه.",
};


/* 🧠 الرومات المفعّل فيها RP */
const rpChannels = new Set();

/* ✅ جاهزية البوت */
client.once(Events.ClientReady, async (c) => {
  console.log(`✅ Logged in as ${c.user.tag}`);

  /* /admincmd */
  const adminCmd = new SlashCommandBuilder()
    .setName("admincmd")
    .setDescription("عرض وظيفة أمر إداري")
    .addStringOption(opt =>
      opt.setName("command")
        .setDescription("اسم الأمر")
        .setRequired(true)
    );

  /* /rp on | off */
  const rpCmd = new SlashCommandBuilder()
    .setName("rp")
    .setDescription("تشغيل أو إيقاف قوانين RP في هذا الروم")
    .addStringOption(opt =>
      opt.setName("mode")
        .setDescription("تشغيل / إيقاف")
        .setRequired(true)
        .addChoices(
          { name: "تشغيل", value: "on" },
          { name: "إيقاف", value: "off" }
        )
    );

  await c.application.commands.create(adminCmd);
  await c.application.commands.create(rpCmd);
});

/* 🎮 أوامر Slash */
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  /* admincmd */
  if (interaction.commandName === "admincmd") {
    const name = interaction.options.getString("command").trim();
    const key = Object.keys(commandsInfo)
      .find(c => c.toLowerCase() === name.toLowerCase());

    if (!key)
      return interaction.reply({ content: "❌ الأمر غير موجود", ephemeral: true });

    return interaction.reply(
      `📘 **RP قانون (${key})**\n${commandsInfo[key]}`
    );
  }

  /* rp on | off */
  if (interaction.commandName === "rp") {
    const mode = interaction.options.getString("mode");
    const channelId = interaction.channel.id;

    if (mode === "on") {
      rpChannels.add(channelId);
      return interaction.reply("✅ تم **تشغيل قوانين RP** في هذا الروم");
    }

    if (mode === "off") {
      rpChannels.delete(channelId);
      return interaction.reply("❌ تم **إيقاف قوانين RP** في هذا الروم");
    }
  }
});

/* 💬 الرد على رسائل RP */
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  if (!rpChannels.has(message.channel.id)) return;

  const input = message.content.trim();

  // اختصار (PG)
  const upper = input.toUpperCase();
  if (rpRules[upper]) {
    return message.reply(
      `:هو ( ${upper} ) RP قانون 📘\n\n${rpRules[upper]}`
    );
  }

  // شرح (فعل أشياء خارقة)
  const found = Object.entries(rpRules)
    .find(([_, desc]) => desc === input);

  if (found) {
    const [key, desc] = found;
    return message.reply(
      `:هو ( ${key} ) RP قانون 📘\n\n${desc}`
    );
  }
});

client.login(token);

const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Bot is alive!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Web server is running");
});
