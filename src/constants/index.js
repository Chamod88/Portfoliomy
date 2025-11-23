import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    Web1,
    Web2,
    Web3,
    Web4,
    Web5,
    threejs,
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];
  
  const services = [
    {
      title: "Web Developer",
      icon: web,
    },
    {
      title: "React Native Developer",
      icon: mobile,
    },
    {
      title: "Backend Developer",
      icon: backend,
    },
    {
      title: "Content Creator",
      icon: creator,
    },
  ];
  
  const technologies = [
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Redux Toolkit",
      icon: redux,
    },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
    {
      name: "figma",
      icon: figma,
    },
    {
      name: "docker",
      icon: docker,
    },
  ];
  
  const experiences = [
    {
      title: "React.js Developer",
      company_name: "Starbucks",
      icon: starbucks,
      iconBg: "#383E56",
      date: "March 2020 - April 2021",
      points: [
        "Developing and maintaining web applications using React.js and other related technologies.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
        "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
    {
      title: "React Native Developer",
      company_name: "Tesla",
      icon: tesla,
      iconBg: "#E6DEDD",
      date: "Jan 2021 - Feb 2022",
      points: [
        "Developing and maintaining web applications using React.js and other related technologies.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
        "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
    {
      title: "Web Developer",
      company_name: "Shopify",
      icon: shopify,
      iconBg: "#383E56",
      date: "Jan 2022 - Jan 2023",
      points: [
        "Developing and maintaining web applications using React.js and other related technologies.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
        "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
    {
      title: "Full stack Developer",
      company_name: "Meta",
      icon: meta,
      iconBg: "#E6DEDD",
      date: "Jan 2023 - Present",
      points: [
        "Developing and maintaining web applications using React.js and other related technologies.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
        "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
  ];
  
  const testimonials = [
    {
      testimonial:
        "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "I've never met a web developer who truly cares about their clients' success like Rick does.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  const projects = [
    {
      name: "Desejo",
      description:
        "Desejo is a luxury e-commerce brand specializing in high-end furniture and decorative fittings. The images show their customer-facing website (featuring login, wishlist, cart, and checkout) and an internal E-commerce Product Dashboard used for managing inventory and product details.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "ecommerce",
          color: "green-text-gradient",
        },
        {
          name: "dashboard",
          color: "pink-text-gradient",
        },
      ],
      image: Web1,
      source_code_link: "https://github.com/",
    },
    {
      name: "Green Journey",
      description:
        "Green Journey is a travel advisory service specializing in curated and customizable safari tour packages. The images showcase a website promoting wildlife adventures, specifically highlighting a 'Yala National Park Adventure' in Sri Lanka, known for its high density of leopards and diverse wildlife.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "travel",
          color: "green-text-gradient",
        },
        {
          name: "safari",
          color: "pink-text-gradient",
        },
      ],
      image: Web2,
      source_code_link: "https://github.com/",
    },
    {
      name: "Home Factor",
      description:
        "Home Factor is a real estate and property development company specializing in modern, luxury homes. The website showcases their business model, which involves selling properties (e.g., in New York) and managing the design and build process ('Our Process'), with a dedicated client portal for users to manage their projects.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "realestate",
          color: "green-text-gradient",
        },
        {
          name: "portal",
          color: "pink-text-gradient",
        },
      ],
      image: Web4,
      source_code_link: "https://github.com/",
    },
    {
      name: "Ceylon Maritime Agencies",
      description:
        "Ceylon Maritime Agencies is a leading shipping and port agency service provider in Sri Lanka. The website details their core business and outlines their key services: Shipping Agency Services, Marine Services, and Ship Chandelling Services.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "shipping",
          color: "green-text-gradient",
        },
        {
          name: "maritime",
          color: "pink-text-gradient",
        },
      ],
      image: Web3,
      source_code_link: "https://github.com/",
    },
    {
      name: "The Retreat",
      description:
        "The Retreat is a luxury hospitality business offering a 'dream vacation' in a unique forest-view dome accommodation. The website is designed for booking a stay and promotes its premium facilities, including a private pool, fine dining restaurant, Wi-Fi, and secured parking.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "hospitality",
          color: "green-text-gradient",
        },
        {
          name: "booking",
          color: "pink-text-gradient",
        },
      ],
      image: Web5,
      source_code_link: "https://github.com/",
    },
  ];
  
  export { services, technologies, experiences, testimonials, projects };
  