/* Resume Data,
organized here for convenience in object format,
imported in as props for components to fill in data */
export const resumeData = {
  main: {
    firstName: "Andrei",
    lastName: "Kassiantchouk",
    occupation: "Frontend / Full Stack Engineer",
    image: "headshot2.png",
    bio:
      "I'm a dedicated frontend leaning engineer that encapsulates developer ownership and cross-functionality.\nI have a customer driven mindset, and it’s important for me to have a feedback loop with either the stakeholders directly or someone that closely represents the user base. I am conscious of measuring the success of features, collaborating closely with design and product, addressing ambiguities, and having priorities aligned in our workflow.\nI find adventure in my ethic. I love breaking out of my comfort zone, picking up new things, and expanding my toolkit. I take great pride in my reliability. I see things as ongoing - I'm always working to clean up, improve, promote maintainability, and make things easier for future work.\nMy ultimate goal is to do work that enables others.\nWhen I'm not coding, I enjoy games that involve theorycrafting and meta-breaking strategies. I find it keeps my mind sharp. I also love working with my hands in my free time - on cars, around the house, and in the yard.\n\"Those who work with their mind rest with their hands.\"",
    email: "akass97@gmail.com",
    phone: "(510) 589-8412",
    address: {
      city: "San Francisco Bay Area",
      state: "CA",
      zip: "94544",
    },
    resumeDownload:
      "https://docs.google.com/document/d/1tz9CDTwpOkvGkl7NDs7h35WoVq1pEgMOanENYMf9bUU/export?format=pdf",
    social: [
      {
        name: "linkedin",
        url: "https://www.linkedin.com/in/andrei-kassiantchouk/",
        className: "fa fa-linkedin",
      },
      {
        name: "github",
        url: "http://github.com/akassian",
        className: "fa fa-github",
      },
    ],
  },
  resume: {
    resumeDownload:
      "https://docs.google.com/document/d/1tz9CDTwpOkvGkl7NDs7h35WoVq1pEgMOanENYMf9bUU/export?format=pdf",

    skills: [
      {
        category: "Languages",
        languages: [
          "React",
          "TypeScript",
          "JavaScript",
          "ClojureScript",
          "HTML",
          "Sass",
          "CSS",
          "Python",
          "Clojure",
          "Java",
          "SQL",
        ],
      },
      {
        category: "Frameworks",
        languages: [
          "React Hooks",
          "Zustand",
          "Redux",
          "React Testing Library",
          "Jest",
          "Jasmine",
          "React Native",
          "Expo",
          "Module Federation",
          "Webpack",
          "Node.js",
          "Express.js",
          "Flask",
          "REST",
          "gRPC",
          "Protobuf",
        ],
      },
      {
        category: "Databases",
        languages: ["BigQuery", "MySQL", "PostgreSQL", "Cassandra", "Datomic"],
      },
      {
        category: "Workflows",
        languages: [
          "Claude Code/CLI",
          "Agile",
          "Sprints",
          "Project-based",
          "CI/CD",
          "A/B testing",
          "Git",
          "Jira",
          "Figma",
          "Slack",
          "Grafana",
          "DataDog",
          "Sentry",
        ],
      },
    ],
    education: [
      {
        school: "UC Berkeley",
        degree: "Computer Science",
        graduated: "December 2019",
        description: "Bachelor's in Computer Science",
      },
      {
        school: "Rithm School",
        degree: "Full Stack Web Development",
        graduated: "June 2020",
        description: "Bootcamp in San Francisco, CA",
      },
    ],
    work: [
      {
        company: "Ladder",
        title: "Senior Software Engineer | Frontend",
        years: "04/2025 - Present",
        description:
          "React • ClojureScript • TypeScript • Clojure • Datomic",
      },
      {
        company: "JPMorgan Chase & Co.",
        title: "Senior Software Engineer | Full Stack",
        years: "11/2020 - 11/2024",
        description:
          "React • TypeScript • Module Federation • Sass • Python • Java • gRPC • SQL",
      },
      {
        company: "Ziggurat Technologies, Inc",
        title: "Full Stack Engineer Intern",
        years: "09/2020 - 10/2020",
        description:
          "React Native • Expo • Redux • JavaScript • HTML • CSS • RESTful API",
      },
      {
        company: "Clevercounsel, LLC",
        title: "Full Stack Engineer Intern",
        years: "05/2020 - 06/2020",
        description:
          "React • JavaScript • HTML • CSS • Jest • Flask • RESTful API • MySQL",
      },
      {
        company: "Premiertec US Corp",
        title: "Application Developer Intern",
        years: "06/2017 - 08/2017",
        description: "JavaScript • jQuery • HTML • CSS • Node.js • RESTful API",
      },
      {
        company: "UC Berkeley",
        title: "Computer Lab Assistant",
        years: "01/2017 - 05/2017",
        description: "Assisted 2 sections of CS 61B • Data Structures",
      },
    ],
    // skills: [
    //   {
    //     Languages: [
    //       "Python",
    //       "JavaScript",
    //       "TypeScript",
    //       "HTML",
    //       "CSS",
    //       "SQL",
    //       "Java",
    //     ],
    //   },
    //   {
    //     "Libraries & Frameworks": [
    //       "React",
    //       "React Native",
    //       "Expo",
    //       "Redux",
    //       "jQuery",
    //       "Bootstrap",
    //       "Material UI",
    //       "Node.js",
    //       "Express.js",
    //       "Flask",
    //       "Jest",
    //       "Jasmine",
    //     ],
    //   },
    //   { Databases: ["PostgreSQL", "MySQL", "MongoDB"] },
    // ],
  },
  projects: {
    projects: [
      {
        title: "Ladder Life",
        description:
          "Work Team Project • React • ClojureScript • TypeScript • Clojure • Datomic",
        expandedDescription:
          "• Streamlined app designed to empower customers to apply for term life insurance in minutes, with just a few health questions and no medical exams for policies up to $3M",
        image: "ladder.png",
        url: "https://www.ladderlife.com/",
      },
      {
        title: "WePay - Partner Center",
        description:
          "Work Team Project • React • TypeScript • Jest • Python • Flask • Java • Spring Boot • SQL",
        expandedDescription:
          "• Manage partner payment business, enabling clients to access timely payment reports and metrics for accurate decision-making, now integrated with Commerce Center",
        image: "partner-center2.png",
        url: "https://medium.com/@gklyce/onboard-to-wepays-partner-center-8031c344bf11",
      },
      {
        title: "JPMorgan - Commerce Center",
        description:
          "Work Team Project • React • Module Federation • TypeScript • Jest • Java • Spring Boot",
        expandedDescription:
          "• Equivalent dashboard for clients to manage their business platforms and transaction data",
        image: "commerce-center.png",
        url: "https://developer.payments.jpmorgan.com/docs/commerce/commerce-center/capabilities/commerce-center/overview",
      },
      {
        title: "Bearcon.net (inactive)",
        description:
          "Solo Project • MongoDB • Express • React • Redux • Node.js • AWS",
        expandedDescription:
          "• UC Berkeley pseudo social network\n• MERN stack; built with MongoDB, Express, React, Redux, Node.js\n• Deployed on AWS",
        image: "bearcon.gif",
        // url: "http://bearcon.net/",
        urlSource:
          "https://github.com/akassian/Social-Network-Website-Bearcon.net",
      },
      {
        title: "Warbler (inactive)",
        description:
          " Group Project • Jinja • Python • Flask • PostgreSQL • Heroku",
        expandedDescription:
          "• Twitter toy clone\n• Built using Jinja, Python, Flask, and PostgreSQL\n• Deployed on Heroku",
        image: "warbler.gif",
        // url: "http://warbler.andreik.net/",
        urlSource: "https://github.com/akassian/Warbler",
      },
      {
        title: "Axe.gg (inactive)",
        description: "Solo Project • Javascript • jQuery • Node.js • AWS",
        expandedDescription:
          "• Pseudo League of Legends analytics statistics site\n• Previously with daily updated data\n• Now with a fixed data set due to breaking Riot API changes\n• Built with Javascript, jQuery, Node.js\n• Deployed on AWS",
        image: "axe.gif",
        // url: "http://axe.gg/",
        urlSource: "https://github.com/akassian/Analytical-Website-AxeGG",
      },
    ],
  },
};
