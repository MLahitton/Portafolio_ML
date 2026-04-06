"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type Language = "es" | "en"

interface Translations {
  nav: {
    about: string
    projects: string
    skills: string
    contact: string
  }
  hero: {
    greeting: string
    name: string
    title: string
    subtitle: string
    description: string
    cta: string
  }
  about: {
    title: string
    description: string[]
  }
  projects: {
    title: string
    viewProject: string
    items: {
      title: string
      description: string
      tech: string[]
    }[]
  }
  skills: {
    title: string
    categories: {
      name: string
      items: string[]
    }[]
  }
  contact: {
    title: string
    subtitle: string
    email: string
    phone: string
    github: string
    githubLabel: string
  }
  footer: {
    rights: string
    madeWith: string
  }
}

const translations: Record<Language, Translations> = {
  es: {
    nav: {
      about: "Sobre mí",
      projects: "Proyectos",
      skills: "Habilidades",
      contact: "Contacto",
    },
    hero: {
      greeting: "> Inicializando sistema...",
      name: "Manuel Lahitton",
      title: "Desarrollador de Software",
      subtitle: "C# | .NET | Python | Web Development",
      description:
        "Desarrollador web con conocimientos en bioingeniería y coordinación de procesos. Especializado en análisis de datos y machine learning. Líder con gran disposición para el trabajo en equipo y ambición por la innovación.",
      cta: "Ver proyectos",
    },
    about: {
      title: "// Sobre mí",
      description: [
        "Desarrollador web con conocimientos en el área de bioingeniería, coordinador de procesos en la rama de la ingeniería.",
        "Capacitado en lenguajes de programación como Python, HTML, PHP y C++, además de conocimiento en el análisis de datos y machine learning.",
        "He desarrollado proyectos de análisis de ventas utilizando técnicas de machine learning.",
        "Líder y con gran disposición para trabajar en equipo. Con un nivel de inglés avanzado, permitiendo así romper la barrera intercultural.",
        "Siento gran ambición por la innovación y gran deseo de mejorar cada día.",
      ],
    },
    projects: {
      title: "// Proyectos",
      viewProject: "Ver proyecto",
      items: [
        {
          title: "Proyecto-ABC-School",
          description:
            "Sistema de gestión de aprendizaje (LMS) moderno y completo desarrollado como Single Page Application (SPA) en JavaScript vanilla. Permite administrar cursos, estudiantes, docentes y personal administrativo de manera eficiente e intuitiva.",
          tech: ["JavaScript", "HTML", "CSS", "SPA"],
        },
        {
          title: "Asistente de Automatización",
          description:
            "Asistente inteligente por Telegram desarrollado con n8n que permite gestionar citas, tareas, recordatorios, hábitos y listas de forma automática, guiando al usuario paso a paso mediante flujos conversacionales.",
          tech: ["n8n", "Telegram API", "Automation", "Node.js"],
        },
        {
          title: "Luxtime",
          description:
            "Landing page realizada para empresa ficticia de venta de relojes de lujo. Diseño elegante y moderno con enfoque en la experiencia del usuario.",
          tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        },
      ],
    },
    skills: {
      title: "// Habilidades",
      categories: [
        {
          name: "Lenguajes",
          items: ["C#", "Python", "JavaScript", "HTML/CSS", "PHP", "C++"],
        },
        {
          name: "Frameworks & Tools",
          items: [".NET", "n8n", "Git", "VS Code"],
        },
        {
          name: "Data & ML",
          items: ["Análisis de Datos", "Machine Learning", "Data Visualization"],
        },
        {
          name: "Otros",
          items: ["Inglés Avanzado", "Liderazgo", "Trabajo en Equipo", "Bioingeniería"],
        },
      ],
    },
    contact: {
      title: "// Contacto",
      subtitle: "¿Listo para conectar? Contáctame a través de cualquiera de estos medios.",
      email: "Correo",
      phone: "Teléfono",
      github: "Conóceme más a fondo",
      githubLabel: "GitHub",
    },
    footer: {
      rights: "Todos los derechos reservados",
      madeWith: "Hecho con",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      greeting: "> Initializing system...",
      name: "Manuel Lahitton",
      title: "Software Developer",
      subtitle: "C# | .NET | Python | Web Development",
      description:
        "Web developer with expertise in bioengineering and process coordination. Specialized in data analysis and machine learning. Team leader with a strong passion for innovation and continuous improvement.",
      cta: "View projects",
    },
    about: {
      title: "// About me",
      description: [
        "Web developer with knowledge in bioengineering, process coordinator in the engineering field.",
        "Trained in programming languages such as Python, HTML, PHP and C++, as well as knowledge in data analysis and machine learning.",
        "I have developed sales analysis projects using machine learning techniques.",
        "Leader with great willingness to work as a team. With an advanced level of English, thus breaking the intercultural barrier.",
        "I feel great ambition for innovation and a great desire to improve every day.",
      ],
    },
    projects: {
      title: "// Projects",
      viewProject: "View project",
      items: [
        {
          title: "ABC-School Project",
          description:
            "Modern and complete Learning Management System (LMS) developed as a Single Page Application (SPA) in vanilla JavaScript. Allows efficient and intuitive management of courses, students, teachers and administrative staff.",
          tech: ["JavaScript", "HTML", "CSS", "SPA"],
        },
        {
          title: "Automation Assistant",
          description:
            "Intelligent Telegram assistant developed with n8n that allows managing appointments, tasks, reminders, habits and lists automatically, guiding the user step by step through conversational flows.",
          tech: ["n8n", "Telegram API", "Automation", "Node.js"],
        },
        {
          title: "Luxtime",
          description:
            "Landing page created for a fictional luxury watch sales company. Elegant and modern design focused on user experience.",
          tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
        },
      ],
    },
    skills: {
      title: "// Skills",
      categories: [
        {
          name: "Languages",
          items: ["C#", "Python", "JavaScript", "HTML/CSS", "PHP", "C++"],
        },
        {
          name: "Frameworks & Tools",
          items: [".NET", "n8n", "Git", "VS Code"],
        },
        {
          name: "Data & ML",
          items: ["Data Analysis", "Machine Learning", "Data Visualization"],
        },
        {
          name: "Other",
          items: ["Advanced English", "Leadership", "Teamwork", "Bioengineering"],
        },
      ],
    },
    contact: {
      title: "// Contact",
      subtitle: "Ready to connect? Reach out through any of these channels.",
      email: "Email",
      phone: "Phone",
      github: "Get to know me better",
      githubLabel: "GitHub",
    },
    footer: {
      rights: "All rights reserved",
      madeWith: "Made with",
    },
  },
}

interface I18nContextType {
  language: Language
  t: Translations
  toggleLanguage: () => void
  setLanguage: (lang: Language) => void
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es")

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === "es" ? "en" : "es"))
  }, [])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
  }, [])

  return (
    <I18nContext.Provider
      value={{
        language,
        t: translations[language],
        toggleLanguage,
        setLanguage,
      }}
    >
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
