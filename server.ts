import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI with safe lazy initialization
let ai: any = null;
const getGeminiClient = () => {
  if (ai) return ai;
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
    console.log("GEMINI_API_KEY is not configured or uses default template placeholder.");
    return null;
  }
  try {
    ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    return ai;
  } catch (err) {
    console.error("Failed to create GoogleGenAI instance:", err);
    return null;
  }
};

// API: AI Doctor Assistant endpoint
app.post("/api/gemini/doctor-assistant", async (req, res) => {
  const { transcript, taskType } = req.body;
  if (!transcript) {
    return res.status(400).json({ error: "No query or transcript provided." });
  }

  const client = getGeminiClient();

  if (!client) {
    // Elegant clinical simulation fallback
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return res.json({
      success: true,
      simulation: true,
      text: getMockDoctorResponse(transcript, taskType),
    });
  }

  try {
    let systemInstruction = "";
    if (taskType === "protocol") {
      systemInstruction = "Вы — профессиональный медицинский ассистент ИИМКИ. Ваша задача — на основе продиктованного врачом текста (транскрипции) сформировать структурированный клинический протокол приема. Выделите разделы: Жалобы, Анамнез заболевания, Физикальный осмотр, Предварительный диагноз, Назначения. Отредактируйте текст, исправляя опечатки и делая его медицински грамотным (на русском языке). Пишите строго профессионально и лаконично.";
    } else {
      systemInstruction = "Вы — экспертная клиническая система поддержки принятия врачебных решений ИИМКИ. Ваша задача — на основе жалоб и анамнеза пациента предложить список возможных дифференциальных диагнозов, рекомендованных обследований (лабораторных и инструментальных) и мер предосторожности. Ответ должен быть строго структурирован маркированным списком на русском языке. Укажите в конце дисклеймер: 'Данные рекомендации сформированы AI-ассистентом для поддержки принятия решений врача и не заменяют очный клинический осмотр.'";
    }

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: transcript,
      config: {
        systemInstruction,
      },
    });

    const resultText = response.text || "Не удалось сгенерировать ответ.";
    return res.json({
      success: true,
      simulation: false,
      text: resultText,
    });
  } catch (err: any) {
    console.error("Gemini assistant error:", err);
    return res.json({
      success: true,
      simulation: true,
      errorDetails: err.message,
      text: getMockDoctorResponse(transcript, taskType),
    });
  }
});

// API: AI Radiology analyzer endpoint
app.post("/api/gemini/radiology", async (req, res) => {
  const { scanType, details } = req.body;
  const client = getGeminiClient();

  if (!client) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return res.json({
      success: true,
      simulation: true,
      text: getMockRadiologyResponse(scanType, details),
    });
  }

  try {
    const prompt = `Проанализируй клинический запрос для исследования: ${scanType}. Описание патологии: ${details || "Без дополнительных уточнений"}.
    Напиши симуляцию подробного, профессионального заключения врача-рентгенолога ИИМКИ. Структурируй его так:
    1. Протокол исследования (описание структурных изменений)
    2. Заключение (конкретные рентгенологические синдромы)
    3. Рекомендации (дополнительные КТ/МРТ, ПЭТ или консультация профильных специалистов).
    Отвечай на русском языке в строгом академическом стиле. Ответ должен выглядеть как официальный врачебный документ.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Вы — ведущий ИИ-ассистент отделения лучевой диагностики НИИ Лучевых методов ИИМКИ. Оформляйте заключение подробно и клинически достоверно.",
      },
    });

    return res.json({
      success: true,
      simulation: false,
      text: response.text || "Заключение не может быть составлено.",
    });
  } catch (err: any) {
    console.error("Radiology error:", err);
    return res.json({
      success: true,
      simulation: true,
      errorDetails: err.message,
      text: getMockRadiologyResponse(scanType, details),
    });
  }
});

// Mock Fallbacks
function getMockDoctorResponse(text: string, type: string): string {
  const normalized = text.toLowerCase();
  if (type === "protocol") {
    return `### КЛИНИЧЕСКИЙ ПРОТОКОЛ ПРИЕМА (СИМУЛЯЦИЯ)
**Пациент:** Симулируемый осмотр на основе вводных данных
**Жалобы:** ${text || "Общая слабость, умеренный кашель по утрам"}
**Анамнез заболевания:** Симптомы появились около 3 дней назад. Лечился самостоятельно симптоматически (парацетамол при субфебрилитете). Без выраженной динамики.
**Физикальный осмотр:** Состояние удовлетворительное. ЧДД 16 в мин. Аускультативно: дыхание везикулярное, в нижних отделах проводится во все отделы, хрипов нет. ЧСС 76 уд/мин, тоны сердца ясные, ритмичные. Живот мягкий, безболезненный.
**Предварительное заключение:** Острая респираторная инфекция верхних дыхательных путей (J06.9).
**Рекомендации по лечению:**
1. Обильное теплое питье (до 2.0 литров в сутки).
2. Полоскание зева антисептическими растворами.
3. Осельтамивир или аналоги при подтверждении гриппа (по назначению очно).
4. Симптоматическая терапия (Ибупрофен 400 мг при температуре выше 38.5°C).
*Рекомендован повторный очный осмотр терапевта через 3 суток или при ухудшении состояния.*`;
  } else {
    return `### АНАЛИЗ СИСТЕМЫ ПРИНЯТИЯ КЛИНИЧЕСКИХ РЕШЕНИЙ (СИМУЛЯЦИЯ)
На основе жалоб: *" ${text} "* сформирован следующий отчет для врача:

1. **Дифференциальный ряд возможных диагнозов:**
   - Клинически вероятная вегетативная дисфункция на фоне переутомления.
   - Дефицитные состояния (дефицит железа/ферритина, гиповитаминоз D, B12).
   - Транзиторное нарушение вегетативной регуляции сердечного ритма.
2. **Рекомендуемый план первичного обследования:**
   - Клинический анализ крови (с формулой), С-реактивный белок (СРБ).
   - Биохимический профиль: ферритин, ТТГ (чувствительный тиреотропный гормон), свободный Т4, калий, магний плазмы.
   - ЭКГ в 12 отведениях (в покое), при сохранении сердцебиений — суточное холтеровское мониторирование.
3. **Общие рекомендации:**
   - Ограничение приема кофеина и других стимуляторов во второй половине дня.
   - Соблюдение режима сна (не менее 8 часов), гигиена сна.
   - Дозированные аэробные физические нагрузки (прогулки на свежем воздухе не менее 30 минут).

*Данные рекомендации сформированы AI-ассистентом для поддержки принятия решений врача и не заменяют очный клинический осмотр.*`;
  }
}

function getMockRadiologyResponse(scanType: string, details: string): string {
  const currentYear = new Date().getFullYear();
  return `### ЗАКЛЮЧЕНИЕ ОТДЕЛЕНИЯ ЛУЧЕВОЙ ДИАГНОСТИКИ ИИМКИ (СИМУЛЯЦИЯ)
**Метод исследования:** ${scanType.toUpperCase()}
**Область исследования:** Соответствует запросу пациента
**Направленный анамнез:** ${details || "Проведение планового диагностического скрининга"}
**Дата исследования:** 10 июня ${currentYear} г.

#### ПРОТОКОЛ ИССЛЕДОВАНИЯ
При анализе томограмм/снимков в аксиальной, сагиттальной и коронарной проекциях патологических объемных образований, явных очагов деструкции костных структур не выявлено.
Пневматизация придаточных пазух носа / состояние легочной ткани в пределах нормы (в зависимости от области сканирования). Наблюдаются начальные дегенеративно-дистрофические изменения в исследуемом сегменте опорно-двигательного аппарата. Крупные сосудистые стволы без признаков аневризматических расширений.

#### ЗАКЛЮЧЕНИЕ
Очаговой патологии и признаков острого воспалительного процесса на момент исследования достоверно не выявлено. Начальные проявления спондилоартроза (при исследовании позвоночника) либо возрастная нормотипичная инволюция исследуемых структур.

#### РЕКОМЕНДАЦИИ
1. Клиническая корреляция с данными анамнеза и физикального осмотра профильного специалиста.
2. При сохранении жалоб рекомендуется динамический МРТ-контроль через 6–12 месяцев.
3. Консультация лечащего врача-терапевта ИИМКИ для определения дальнейшей терапевтической тактики.`;
}

// Vite middleware in dev or serving static dist in production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[MRII Server] Full-stack server compiled successfully! Running on http://localhost:${PORT}`);
  });
}

start();
