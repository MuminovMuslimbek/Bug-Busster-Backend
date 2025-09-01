const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ================= Slides =================
let slides = [
    {
        id: 1,
        src: "/hero3.png",
        alt: "Hero 3",
        title: "Jamoaviy Yechimlar",
        description:
            "Bug Buster sizga tez va samarali jamoaviy ishlashni, muammolarni tezkor hal qilishni o‘rgatadi.",
    },
];

// GET all slides
app.get("/api/slides", (req, res) => res.json(slides));

// GET slide by id
app.get("/api/slides/:id", (req, res) => {
    const slide = slides.find((s) => s.id === parseInt(req.params.id));
    if (!slide) return res.status(404).json({ message: "Slide topilmadi" });
    res.json(slide);
});

// POST new slide
app.post("/api/slides", (req, res) => {
    const newSlide = { id: slides.length + 1, ...req.body };
    slides.push(newSlide);
    res.status(201).json(newSlide);
});

// PUT update slide
app.put("/api/slides/:id", (req, res) => {
    const slide = slides.find((s) => s.id === parseInt(req.params.id));
    if (!slide) return res.status(404).json({ message: "Slide topilmadi" });
    Object.assign(slide, req.body);
    res.json(slide);
});

// DELETE slide
app.delete("/api/slides/:id", (req, res) => {
    slides = slides.filter((s) => s.id !== parseInt(req.params.id));
    res.json({ message: "Slide o‘chirildi" });
});

// ================= Projects =================
let projects = [
    {
        id: 1,
        title: "AI Workshop",
        image: "/hero1.png",
        location: "Toshkent",
        year: "2025",
        time: "14:00",
        description: "Sun'iy intellekt bo‘yicha workshop.",
        technologies: ["Python", "TensorFlow"],
        status: "upcoming",
        certificates: ["", ""],
    },
];

app.get("/api/projects", (req, res) => res.json(projects));

app.get("/api/projects/:id", (req, res) => {
    const project = projects.find((p) => p.id === parseInt(req.params.id));
    if (!project) return res.status(404).json({ message: "Project topilmadi" });
    res.json(project);
});

app.post("/api/projects", (req, res) => {
    const newProject = { id: projects.length + 1, ...req.body };
    projects.push(newProject);
    res.status(201).json(newProject);
});

app.put("/api/projects/:id", (req, res) => {
    const project = projects.find((p) => p.id === parseInt(req.params.id));
    if (!project) return res.status(404).json({ message: "Project topilmadi" });
    Object.assign(project, req.body);
    res.json(project);
});

app.delete("/api/projects/:id", (req, res) => {
    projects = projects.filter((p) => p.id !== parseInt(req.params.id));
    res.json({ message: "Project o‘chirildi" });
});

// ================= Team =================
let team = [
    {
        id: 1,
        fullname: "Javohirbek Nurmatov",
        email: "javohirbek@mail.com",
        phone: "+998 91 113 13 77",
        skills: "Frontend, Backend, AI",
        github: "https://github.com/javohirbek",
        motivation: "Yangi texnologiyalarni o‘rganish va ulardan foyda chiqarish",
        image: "/Javohirbek.jpeg",
    },
];

app.get("/api/team", (req, res) => res.json(team));

app.get("/api/team/:id", (req, res) => {
    const member = team.find((m) => m.id === parseInt(req.params.id));
    if (!member) return res.status(404).json({ message: "Team a’zosi topilmadi" });
    res.json(member);
});

app.post("/api/team", (req, res) => {
    const newMember = { id: team.length + 1, ...req.body };
    team.push(newMember);
    res.status(201).json(newMember);
});

app.put("/api/team/:id", (req, res) => {
    const member = team.find((m) => m.id === parseInt(req.params.id));
    if (!member) return res.status(404).json({ message: "Team a’zosi topilmadi" });
    Object.assign(member, req.body);
    res.json(member);
});

app.delete("/api/team/:id", (req, res) => {
    team = team.filter((m) => m.id !== parseInt(req.params.id));
    res.json({ message: "Team a’zosi o‘chirildi" });
});

// ================= Contact =================
let contacts = [];

app.get("/api/contact", (req, res) => res.json(contacts));

app.get("/api/contact/:id", (req, res) => {
    const contact = contacts.find((c) => c.id === parseInt(req.params.id));
    if (!contact) return res.status(404).json({ message: "Contact topilmadi" });
    res.json(contact);
});

app.post("/api/contact", (req, res) => {
    const newContact = { id: contacts.length + 1, ...req.body };
    contacts.push(newContact);
    res.status(201).json(newContact);
});

app.put("/api/contact/:id", (req, res) => {
    const contact = contacts.find((c) => c.id === parseInt(req.params.id));
    if (!contact) return res.status(404).json({ message: "Contact topilmadi" });
    Object.assign(contact, req.body);
    res.json(contact);
});

app.delete("/api/contact/:id", (req, res) => {
    contacts = contacts.filter((c) => c.id !== parseInt(req.params.id));
    res.json({ message: "Contact o‘chirildi" });
});

// ================= Test route =================
app.get("/", (req, res) => {
    res.send("Bug Buster backend ishlayapti 🚀");
});

// Serverni ishga tushirish
app.listen(PORT, () => {
    console.log(`✅ Server ${PORT}-portda ishlayapti`);
});
