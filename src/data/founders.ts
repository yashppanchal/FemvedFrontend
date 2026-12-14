import aditiImg from "../assets/founders/aditi.jpg";
import natalieImg from "../assets/founders/natalie.jpg";
import mandiraImg from "../assets/founders/mandira.jpg";

/** A paragraph or a pull quote in a founder's story. */
export type FounderStoryBlock = { kind: "p" | "quote"; text: string };

export type Founder = {
  id: string;
  name: string;
  /** Short role for cards, e.g. "Founder & CEO". */
  role: string;
  /** Caption under the signature on the founders page. */
  caption: string;
  headline: string;
  image: string;
  story: FounderStoryBlock[];
  /** Serif line before the signature. */
  closing?: string;
};

/** Copy from Figma "Founders · desktop 1440" (node 296:899). */
export const FOUNDERS: Founder[] = [
  {
    id: "aditi",
    name: "Aditi Ayare",
    role: "Founder & CEO",
    caption: "Founder & CEO",
    headline: "PCOS taught me that my everyday mattered more than any plan.",
    image: aditiImg,
    story: [
      {
        kind: "p",
        text: "For years, I tried everything. Diets. Supplements. Programmes. Some worked for a while. None of them lasted. Not because I didn't care, but because nothing was built to keep up with my body.",
      },
      { kind: "quote", text: "Consistency didn't just help. It made or broke everything." },
      {
        kind: "p",
        text: "That realisation didn't stay personal. It became the reason I built a community. For two years, I've listened to women across every life stage, and I've heard the same thing: we know what to do. We just can't make it last.",
      },
      {
        kind: "p",
        text: "For too long, women's health has been underserved and underrepresented. Our bodies are seen as ‘too complicated’ to understand, and our health conditions remain ‘elusive’. That leaves us overwhelmed at every hormonal change and every new life stage.",
      },
      {
        kind: "quote",
        text: "Healthy living should be accessible to all of us. It should never feel overwhelming.",
      },
      {
        kind: "p",
        text: "So at femved, we focus on your everyday. Healthy habits that are accessible. Protocols that change with you, support you, and reward you for showing up.",
      },
    ],
    closing: "Real. Accessible. Built for your every lifestage.",
  },
  {
    id: "natalie",
    name: "Natalie Smyth",
    role: "Co-founder",
    caption: "Co-founder · Channel partners",
    headline: "Every brand you meet here, we'd use ourselves.",
    image: natalieImg,
    story: [
      {
        kind: "p",
        text: "I'm a naturopath, nutritionist and women's health expert. For almost two decades, I've studied how the female body, nutrition, hormones, stress and the nervous system shape the way we live.",
      },
      {
        kind: "quote",
        text: "If we ask you to trust a product, we have to have done the work first.",
      },
      {
        kind: "p",
        text: "At femved, I look after the partners you'll meet: the brands behind our rewards, and the workplaces that bring femved to their teams.",
      },
      {
        kind: "p",
        text: "Every brand is chosen the way I'd choose for a client, and for myself. It has to be trusted. It has to work. And it has to be something we genuinely love as women.",
      },
    ],
    closing: "Your rewards should be as good for you as your habits.",
  },
  {
    id: "mandira",
    name: "Mandira Chaudhary",
    role: "Co-founder",
    caption: "Co-founder · Science, regulation & operations",
    headline: "Fifteen years of practice, built into every habit you keep.",
    image: mandiraImg,
    story: [
      {
        kind: "p",
        text: "I've spent fifteen years teaching, studying and living yoga, with a master's degree to match. Yoga taught me one thing above all: the body has a rhythm, and small daily habits change it more than any grand plan.",
      },
      {
        kind: "quote",
        text: "Ancient wisdom only matters if it fits a modern woman's day.",
      },
      {
        kind: "p",
        text: "That idea has a name: dinacharya, the daily rhythm. It's the heart of femved.",
      },
      {
        kind: "p",
        text: "I lead the science, safety and operations behind our habit intelligence. How every protocol is built, tested and reviewed by experts. How it stays grounded in evidence. And how it runs with care, from the first question in your chat to the last habit in your calendar.",
      },
    ],
  },
];
