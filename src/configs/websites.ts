import type { WebsitesData } from "~/types";

const websites: WebsitesData = {
  favorites: {
    title: "Priyanshu Links",
    sites: [
      {
        id: "my-email",
        title: "Email",
        img: "img/sites/gmail.svg",
        link: "mailto:mundrapriyanshu15@gmail.com",
      },
      {
        id: "my-github",
        title: "Github",
        img: "img/sites/github.svg",
        link: "https://github.com/Spyder15",
      },
      {
        id: "my-linkedin",
        title: "Linkedin",
        img: "img/sites/linkedin.svg",
        link: "https://www.linkedin.com/in/priyanshu-mundra",
      },
      {
        id: "my-spotify",
        title: "Spotify",
        img: "img/icons/spotify.png",
        link: "https://open.spotify.com/user/31ekifty7gyu6twbnfdk7t3a2gqq",
      },
      {
        id: "my-resume",
        title: "Resume",
        img: "img/sites/gmail.svg",
        link: "/Priyanshu_Mundra_Resume.pdf",
      },
      {
        id: "portfolio",
        title: "Portfolio",
        img: "img/sites/github.svg",
        link: "https://spyder15.github.io/Priyanshu-Mundra-Portfolio/",
      },
    ],
  },
  freq: {
    title: "Frequently Visited",
    sites: [
      {
        id: "hacker-news",
        title: "Hacker News",
        img: "img/sites/hacker.svg",
        link: "https://news.ycombinator.com/",
      },
      {
        id: "github",
        title: "Github",
        img: "img/sites/github.svg",
        link: "https://github.com/",
      },
      {
        id: "ai",
        title: "AI Systems",
        img: "img/sites/github.svg",
        link: "https://github.com/Spyder15",
      },
    ],
  },
};

export default websites;
