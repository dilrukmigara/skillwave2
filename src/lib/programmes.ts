export const programmes = {
  fit: {
    title: "Fundamentals of Information Technology",
    meta: "10 months · 4 levels · 40 classes",
    intro: "Start with everyday computer skills and progress to building a working web app. Designed for school students and O/L and A/L leavers.",
    si: "පරිගණක මූලික දැනුමේ සිට තමන්ගේම වෙබ් යෙදුමක් හදන තෙක් පියවරෙන් පියවර ඉගෙනගමු.",
    kit: "A laptop or desktop with internet access. We introduce the software as you progress.",
    units: [
      ["Level I · 2 months", "Everyday IT", "Explore hardware, binary, logic gates, operating systems, Word, Forms, Excel, slides and responsible AI use.", "Plan an exhibition with a registration form, budget and presentation."],
      ["Level II · 2 months", "Programming & web design", "Learn databases, algorithms, Scratch, software development, email, multimedia and HTML/CSS.", "Publish a portfolio with a playable quiz that tracks scores."],
      ["Level III · 3 months", "Systems & networks", "Trace how a CPU works, simulate a network, assign IP addresses and query related tables using SQL.", "Design an eight-computer lab and track equipment loans."],
      ["Level IV · 3 months", "Build & deploy", "Turn requirements into a Python web app. Use GitHub, databases, IoT data, testing and hosting.", "Build a lab booking system that prevents double bookings."],
    ],
    assessment: "Each level includes quizzes, practical assignments, a project, a written and practical exam, and a short viva.",
  },
  "robo-iot": {
    title: "Robotics & Internet of Things",
    meta: "14 weeks · 14 classes · 42 hours",
    intro: "Learn electronics and programming by building two working models. Start in a simulator, then test your designs with an ESP32.",
    si: "මුලින් simulator එකෙන් පුහුණු වෙලා, ගෙදරට ලැබෙන kit එකෙන් ස්වයංක්‍රීය ආකෘති දෙකක් හදමු.",
    kit: "A computer with internet access. The courier kit includes an ESP32, breadboard, LEDs, sensors and a servo. Ask us about kit and delivery costs before ordering.",
    units: [
      ["Weeks 1–3", "First circuits", "Use Wokwi and Arduino IDE to explore LEDs, resistors, digital inputs and timing.", "Create a light pattern and build a button counter."],
      ["Weeks 4–7", "Robotic movement", "Combine distance readings with servo angles and control logic.", "Open a model parking gate and count each toy car once."],
      ["Weeks 8–10", "Climate control", "Read temperature and humidity, control a model vent and handle Wi-Fi interruptions.", "Build a vent that works even without a network."],
      ["Weeks 11–14", "Connected greenhouse", "Use MQTT, JSON, live charts and timestamps. Test sensor faults and reconnection.", "Demonstrate a smart greenhouse with a live dashboard."],
    ],
    assessment: "Weekly quizzes and builds, a parking gate demonstration, and a final greenhouse project with a written test, practical exam and viva.",
  },
  "ai-40-plus": {
    title: "AI 40+",
    meta: "5 days · 15 hours · LKR 5,000 total",
    intro: "A practical introduction for adults aged 40 and above. Bring your smartphone and learn in Sinhala. No previous AI experience needed.",
    si: "ඔබේ දුරකථනයෙන් සිංහලෙන් කතා කරලා දිනපතා වැඩ කරගන්න ඉගෙනගමු. පියවරක් තේරුණේ නැත්නම් අපි එක්ක නැවත කරලා බලන්න පුළුවන්.",
    kit: "A smartphone and internet access. Practise with sample information, keeping personal documents and passwords private.",
    units: [
      ["Day 1", "AI හඳුනාගමු", "Meet ChatGPT, Gemini and Claude. Explore how AI works, what it gets wrong and how to use voice input.", "සිංහල WhatsApp ආරාධනාවක් හදමු."],
      ["Day 2", "හොඳ ප්‍රශ්නයක් අහමු", "Learn simple prompt engineering, add context, set limits and refine a response.", "ගමනකට ගැළපෙන බඩු ලැයිස්තුවක් හදමු."],
      ["Day 3", "දෛනික වැඩ පහසු කරගමු", "Translate letters, check dates and expenses, and plan everyday tasks.", "English ලිපියක් තේරුම්ගෙන පිළිතුරක් ලියමු."],
      ["Day 4", "රැකියාවට සහ ව්‍යාපාරයට", "Draft emails, reports, customer replies and social posts. Check prices before sharing.", "කුඩා ව්‍යාපාරයකට දැන්වීමක් හදමු."],
      ["Day 5", "තනිවම වැඩක් කරමු", "Save reusable prompts, compare answers and ask your own questions.", "ඔබේ phone එකේ පුද්ගලික prompt පොතක් හදමු."],
    ],
    assessment: "Five short quizzes, five guided projects and a final written or voice response plus an independent practical task. දවසකට පැය 3යි. ප්‍රශ්න අහන්නත් පුද්ගලික සහාය ලබාගන්නත් කාලය වෙන් කරලා තියෙනවා.",
  },
};
export type Programme = keyof typeof programmes;
export function programmeId(value: unknown): Programme | undefined {
  return typeof value === "string" && Object.hasOwn(programmes, value) ? value as Programme : undefined;
}
