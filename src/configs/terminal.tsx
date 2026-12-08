import type { TerminalData } from "~/types";

const terminal: TerminalData[] = [
  {
    id: "about",
    title: "about",
    type: "folder",
    children: [
      {
        id: "about-me",
        title: "intro.txt",
        type: "file",
        content: (
          <div className="py-1">
            <div>
              Hi, this is Priyanshu. I am an AI engineer and backend systems builder
              focused on useful, reliable products.
            </div>
          </div>
        )
      },
      {
        id: "about-interests",
        title: "interests.txt",
        type: "file",
        content: "Python / TypeScript / LLMs / RAG / FastAPI / Docker / AWS / Blockchain"
      },
      {
        id: "about-who-cares",
        title: "who-cares.txt",
        type: "file",
        content:
          "I build AI products, retrieval systems, backend services and Web3 infrastructure. Open to useful collaborations."
      },
      {
        id: "about-contact",
        title: "contact.txt",
        type: "file",
        content: (
          <ul className="list-disc ml-6">
            <li>
              Email:{" "}
              <a
                className="text-blue-300"
                href="mailto:mundrapriyanshu15@gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                mundrapriyanshu15@gmail.com
              </a>
            </li>
            <li>
              Github:{" "}
              <a
                className="text-blue-300"
                href="https://github.com/Spyder15"
                target="_blank"
                rel="noreferrer"
              >
                @Spyder15
              </a>
            </li>
            <li>
              Linkedin:{" "}
              <a
                className="text-blue-300"
                href="https://www.linkedin.com/in/priyanshu-mundra"
                target="_blank"
                rel="noreferrer"
              >
                priyanshu-mundra
              </a>
            </li>
            <li>
              Portfolio:{" "}
              <a
                className="text-blue-300"
                href="https://spyder15.github.io/Priyanshu-Mundra-Portfolio/"
                target="_blank"
                rel="noreferrer"
              >
                spyder15.github.io/Priyanshu-Mundra-Portfolio
              </a>
            </li>
          </ul>
        )
      }
    ]
  },
  {
    id: "about-dream",
    title: "my-dream.cpp",
    type: "file",
    content: (
      <div className="py-1">
        <div>
          <span className="text-yellow-400">while</span>(
          <span className="text-blue-400">sleeping</span>) <span>{"{"}</span>
        </div>
        <div>
          <span className="text-blue-400 ml-9">money</span>
          <span className="text-yellow-400">++</span>;
        </div>
        <div>
          <span>{"}"}</span>
        </div>
      </div>
    )
  }
];

export default terminal;
