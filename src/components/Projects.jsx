const projetos = [
  {
    nome: "Sistema Escolar",
    descricao: "Projeto simples para gerenciamento de alunos",
    link: "https://meusistema.com",
  },
  {
    nome: "Portfólio Pessoal",
    descricao: "Site para apresentar meus projetos e habilidades",
    link: "https://meuportfolio.com",
  },
  {
    nome: "Lista de Tarefas",
    descricao: "Aplicação simples de controle de tarefas",
    link: "https://tarefas.com",
  },
];

export default function Projects() {
  return (
    <section id="projetos" className="p-6">
      <h2 className="text-center text-2xl mb-6">Meus Projetos</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projetos.map((projeto, index) => (
          <div
            key={index}
            className="bg-slate-950 p-5 rounded-xl hover:-translate-y-1 transition"
          >
            <h3 className="text-lg font-bold mb-2">{projeto.nome}</h3>
            <p className="mb-3 text-slate-400">{projeto.descricao}</p>
            <a
              href={projeto.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400"
            >
              Ver projeto
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}