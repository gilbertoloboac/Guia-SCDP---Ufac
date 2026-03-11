/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Plane, 
  Users, 
  FileText, 
  HelpCircle, 
  Info, 
  CheckCircle2, 
  AlertCircle, 
  ChevronDown, 
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  Clock,
  BookOpen,
  Phone,
  Mail,
  ExternalLink,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = ({ activeSection, setActiveSection, isMenuOpen, setIsMenuOpen }: any) => {
  const sections = [
    { id: 'inicio', label: 'Início', icon: Plane },
    { id: 'perfis', label: 'Perfis', icon: Users },
    { id: 'fluxo', label: 'Fluxo', icon: ArrowRight },
    { id: 'documentos', label: 'Documentos', icon: FileText },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'legislacao', label: 'Legislação', icon: Info },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-ufac-green rounded-lg flex items-center justify-center text-white font-bold">U</div>
            <span className="font-bold text-slate-800 hidden sm:block">Cartilha SCDP</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`text-sm font-medium transition-colors hover:text-ufac-green ${
                  activeSection === s.id ? 'text-ufac-green' : 'text-slate-600'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2"
          >
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setActiveSection(s.id);
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-50 text-slate-700 font-medium"
              >
                <s.icon size={18} className="text-ufac-green" />
                {s.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeader = ({ title, subtitle, icon: Icon }: any) => (
  <div className="mb-8">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-ufac-green/10 rounded-lg text-ufac-green">
        <Icon size={24} />
      </div>
      <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{title}</h2>
    </div>
    {subtitle && <p className="text-slate-500 text-lg">{subtitle}</p>}
    <div className="h-1 w-20 bg-ufac-green mt-4 rounded-full" />
  </div>
);

const ProfileCard = ({ role, who, what }: any) => (
  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-ufac-green transition-all group">
    <h3 className="text-xl font-bold text-ufac-green mb-4 group-hover:translate-x-1 transition-transform">{role}</h3>
    <div className="space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Quem é?</span>
        <p className="text-slate-700 mt-1">{who}</p>
      </div>
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">O que faz?</span>
        <p className="text-slate-700 mt-1">{what}</p>
      </div>
    </div>
  </div>
);

const FlowStep = ({ number, title, content }: any) => (
  <div className="flex gap-6 mb-8 group">
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 rounded-full bg-ufac-green text-white flex items-center justify-center font-bold text-lg shrink-0 group-hover:scale-110 transition-transform">
        {number}
      </div>
      <div className="w-px h-full bg-slate-200 mt-2" />
    </div>
    <div className="pb-8">
      <h4 className="text-xl font-bold text-slate-800 mb-2">{title}</h4>
      <div className="text-slate-600 leading-relaxed">{content}</div>
    </div>
  </div>
);

const AccordionItem = ({ question, answer }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left group"
      >
        <span className="text-lg font-semibold text-slate-800 group-hover:text-ufac-green transition-colors">{question}</span>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="text-slate-400" />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-slate-600 leading-relaxed whitespace-pre-line">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const element = document.getElementById(activeSection);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  }, [activeSection]);

  return (
    <div className="min-h-screen font-sans">
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
      />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        
        {/* Hero Section */}
        <section id="inicio" className="relative overflow-hidden rounded-3xl bg-ufac-green text-white p-8 md:p-16 mb-12 shadow-2xl shadow-ufac-green/20">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-ufac-yellow rounded-full animate-pulse" />
              Versão Digital 2026
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-none">
              SCDP <br />
              <span className="text-ufac-yellow">CARTILHA DIGITAL</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl font-medium leading-relaxed">
              Um guia prático para usuários e gestores públicos da Universidade Federal do Acre.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button 
                onClick={() => setActiveSection('fluxo')}
                className="px-8 py-4 bg-white text-ufac-green rounded-2xl font-bold hover:bg-ufac-yellow hover:text-slate-900 transition-all flex items-center gap-2"
              >
                Começar Guia <ArrowRight size={20} />
              </button>
              <div className="flex items-center gap-4 text-white/70 text-sm">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-ufac-green bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span>+500 servidores orientados</span>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-ufac-yellow/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          <Plane className="absolute top-1/2 right-10 text-white/10 w-64 h-64 -rotate-12 pointer-events-none" />
        </section>

        {/* Introduction */}
        <div className="section-card">
          <div className="prose max-w-none">
            <p className="text-xl font-medium text-slate-800 mb-6">
              Com a presente cartilha, a Universidade Federal do Acre – UFAC, por meio da Coordenadoria de Passagens e Diárias, busca orientar a comunidade acadêmica e os usuários do Sistema de Concessão de Diárias e Passagens – SCDP.
            </p>
            <p>
              Fornecendo informações que possibilitem a correta utilização do sistema, bem como o cumprimento das normas e dos procedimentos aplicáveis à concessão de diárias e passagens.
            </p>
            <p>
              Espera-se que as informações contidas nesta cartilha contribuam para o fortalecimento de uma gestão eficiente, transparente e padronizada das concessões de diárias e passagens, promovendo a adequada utilização dos recursos públicos e o aprimoramento dos processos administrativos da Universidade Federal do Acre.
            </p>
          </div>
        </div>

        {/* Objective & Purpose */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="section-card mb-0">
            <div className="flex items-center gap-3 mb-4 text-ufac-green">
              <BookOpen size={24} />
              <h3 className="text-xl font-bold">Objetivo</h3>
            </div>
            <p className="text-slate-600">
              Auxiliar os servidores e gestores públicos da UFAC que atuam no planejamento, na solicitação, na aprovação e na execução de viagens oficiais por meio do SCDP.
            </p>
          </div>
          <div className="section-card mb-0">
            <div className="flex items-center gap-3 mb-4 text-ufac-green">
              <Info size={24} />
              <h3 className="text-xl font-bold">Para que serve?</h3>
            </div>
            <p className="text-slate-600">
              Facilitar a organização dos afastamentos de servidores para a realização de viagens a serviço, nacionais e internacionais, no que se refere à concessão de diárias e passagens.
            </p>
          </div>
        </div>

        {/* Profiles */}
        <section id="perfis" className="mb-20">
          <SectionHeader 
            title="Perfis de Usuários" 
            subtitle="O SCDP organiza as viagens com diferentes papéis. Entender seu perfil ajuda a usar o sistema corretamente."
            icon={Users}
          />
          <div className="grid sm:grid-cols-2 gap-6">
            <ProfileCard 
              role="Proposto"
              who="Aquele que realizará o afastamento a serviço, nacional ou internacional."
              what="Representa institucionalmente a Universidade durante o afastamento e cumpre a missão autorizada."
            />
            <ProfileCard 
              role="Solicitante de Viagem"
              who="Servidor e/ou colaborador formalmente designado e autorizado."
              what="Responsável pela conferência e inclusão no SCDP de todas as informações relativas ao cadastramento da solicitação."
            />
            <ProfileCard 
              role="Autoridade Superior"
              who="Dirigente máximo da unidade, ou servidor formalmente designado."
              what="Responsável pela avaliação da indicação do proposto e da pertinência da missão, bem como aprovação da viagem."
            />
            <ProfileCard 
              role="Ordenador de Despesas"
              who="Responsável pela autorização de pagamento de despesa."
              what="Autoriza ou rejeita a execução da despesa para realização de pagamentos das diárias de viagens."
            />
            <ProfileCard 
              role="Solicitante de Passagem"
              who="Servidor ocupante de cargo efetivo, formalmente designado."
              what="Responsável pela cotação de passagens, observando o voo que melhor atende à solicitação."
            />
            <ProfileCard 
              role="Gestor Setorial"
              who="Responsável por acompanhar os procedimentos necessários à operação do SCDP."
              what="Orienta os demais agentes e servidores no processo de concessão de diárias e passagens."
            />
          </div>
        </section>

        {/* Flow */}
        <section id="fluxo" className="mb-20">
          <SectionHeader 
            title="Solicitação de Viagem" 
            subtitle="Siga o passo a passo para garantir que sua solicitação seja processada sem atrasos."
            icon={ArrowRight}
          />
          <div className="section-card">
            <FlowStep 
              number="1"
              title="Início da Solicitação (SEI)"
              content={
                <ul className="list-disc pl-5 space-y-1">
                  <li>Ofício de solicitação;</li>
                  <li>Requisição de Diárias e Passagens;</li>
                  <li>Documentos que comprovem a pertinência da viagem.</li>
                </ul>
              }
            />
            <FlowStep 
              number="2"
              title="Análise e Autorização"
              content="O titular da Unidade analisa a pertinência, correlação com atividades e disponibilidade de recursos."
            />
            <FlowStep 
              number="3"
              title="Cadastro no SCDP"
              content="O Solicitante de Viagem insere as informações no SCDP, gerando a PCDP."
            />
            <FlowStep 
              number="4"
              title="Aprovação da PCDP"
              content="A Autoridade Superior analisa e realiza a aprovação no sistema."
            />
            <FlowStep 
              number="5"
              title="Cotação e Emissão"
              content="O Solicitante de Passagem realiza a cotação e a reserva dos bilhetes no SCDP."
            />
            <FlowStep 
              number="6"
              title="Aprovação da Despesa"
              content="O Ordenador de Despesas analisa e aprova a despesa registrada."
            />
            <FlowStep 
              number="7"
              title="Pagamento e Viagem"
              content="O Coordenador Financeiro efetua o pagamento e o Proposto realiza a missão."
            />
            <FlowStep 
              number="8"
              title="Prestação de Contas"
              content="Após o retorno, o Proposto preenche o Relatório de Viagem e anexa os comprovantes em até 5 dias."
            />
          </div>

          <div className="bg-ufac-orange/10 border border-ufac-orange/20 rounded-2xl p-6 flex gap-4">
            <AlertCircle className="text-ufac-orange shrink-0" />
            <div>
              <h4 className="font-bold text-ufac-orange mb-1">Atenção ao Prazo</h4>
              <p className="text-slate-700 text-sm">
                As propostas (PCDP) devem ser encaminhadas com antecedência mínima de <b>15 dias</b> em relação à data prevista para o início da viagem. Solicitações fora do prazo serão classificadas como urgentes e exigem justificativa formal.
              </p>
            </div>
          </div>
        </section>

        {/* Documents */}
        <section id="documentos" className="mb-20">
          <SectionHeader 
            title="Documentos Necessários" 
            subtitle="A correta instrução documental assegura transparência e conformidade."
            icon={FileText}
          />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="section-card mb-0">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-ufac-green" size={20} />
                Checklist Geral
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex gap-2"><span>•</span> Requisição de Diárias e Passagens assinada.</li>
                <li className="flex gap-2"><span>•</span> Convite para participação em evento/missão.</li>
                <li className="flex gap-2"><span>•</span> Programação ou Cronograma da missão.</li>
                <li className="flex gap-2"><span>•</span> Documentação que comprove trechos.</li>
                <li className="flex gap-2"><span>•</span> Ofício de solicitação de autorização.</li>
                <li className="flex gap-2"><span>•</span> Autorização formal da autoridade superior.</li>
              </ul>
            </div>
            <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
              <h3 className="text-xl font-bold mb-4 relative z-10">Dados Imprescindíveis</h3>
              <p className="text-white/70 mb-6 relative z-10">
                Erros ou omissões nestes dados podem resultar na impossibilidade de embarque.
              </p>
              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-ufac-yellow flex items-center justify-center text-slate-900 font-bold">CPF</div>
                  <span>CPF do Proposto</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-ufac-yellow flex items-center justify-center text-slate-900 font-bold">DT</div>
                  <span>Data de Nascimento</span>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-ufac-green/20 rounded-full blur-2xl" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-20">
          <SectionHeader 
            title="Perguntas Frequentes" 
            subtitle="Tire suas dúvidas sobre diárias, passagens e procedimentos."
            icon={HelpCircle}
          />
          <div className="section-card">
            <AccordionItem 
              question="Para que servem as diárias e passagens?"
              answer="Destinam-se exclusivamente a cobrir despesas de alimentação, hospedagem e locomoção do servidor que se desloca temporariamente no interesse da administração pública."
            />
            <AccordionItem 
              question="Posso escolher os voos que quiser?"
              answer="Não. É vedada a escolha por voos específicos ou companhias que não atendam aos requisitos de menor custo e interesse público, salvo em casos de justificada necessidade."
            />
            <AccordionItem 
              question="Quando as diárias são pagas?"
              answer="Serão pagas com 05 dias de antecedência para o início da missão. O pagamento é vedado com antecedência superior a 5 dias da data prevista."
            />
            <AccordionItem 
              question="Aluno pode receber diárias?"
              answer="Não há previsão legal para concessão de diárias para alunos nos moldes do SCDP."
            />
            <AccordionItem 
              question="O que é o Adicional de Deslocamento?"
              answer="É um auxílio de R$ 95,00 destinado a custear o deslocamento do local de trabalho/residência até o local de embarque e o percurso de retorno."
            />
            <AccordionItem 
              question="O que acontece se a viagem for cancelada?"
              answer="O valor da diária deverá ser restituído ao erário em sua totalidade, no prazo de até cinco dias do retorno previsto."
            />
          </div>
        </section>

        {/* Legislation */}
        <section id="legislacao" className="mb-20">
          <SectionHeader 
            title="Legislação Correlata" 
            subtitle="Base normativa que rege a concessão de diárias e passagens."
            icon={Info}
          />
          <div className="grid gap-4">
            {[
              { title: 'Portaria MEC nº 1.819/2023', desc: 'Delega competência aos titulares de unidades do MEC.' },
              { title: 'Portaria MEC nº 928/2022', desc: 'Dispõe sobre procedimentos para afastamento da sede.' },
              { title: 'Decreto nº 5.992/2006', desc: 'Dispõe sobre a concessão de diárias na Administração Federal.' },
              { title: 'IN nº 3/2015', desc: 'Diretrizes para aquisição de passagens aéreas.' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 hover:shadow-md transition-all group">
                <div>
                  <h4 className="font-bold text-slate-800 group-hover:text-ufac-green transition-colors">{item.title}</h4>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
                <ExternalLink size={20} className="text-slate-300 group-hover:text-ufac-green" />
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-slate-200">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-ufac-green rounded-xl flex items-center justify-center text-white font-bold text-xl">U</div>
                <span className="font-black text-2xl text-slate-800 tracking-tighter">UFAC</span>
              </div>
              <p className="text-slate-500 leading-relaxed">
                Coordenadoria de Passagens e Diárias. <br />
                Universidade Federal do Acre.
              </p>
            </div>
            <div>
              <h5 className="font-bold text-slate-800 mb-6 uppercase tracking-widest text-xs">Contato</h5>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-600">
                  <Phone size={18} className="text-ufac-green" />
                  (68) 99254-9409
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <Mail size={18} className="text-ufac-green" />
                  scdp.prad@ufac.br
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-slate-800 mb-6 uppercase tracking-widest text-xs">Governo</h5>
              <div className="space-y-2">
                <p className="text-sm font-bold text-slate-400">MINISTÉRIO DA EDUCAÇÃO</p>
                <p className="text-lg font-black text-slate-800">GOVERNO DO BRASIL</p>
                <p className="text-xs text-slate-400">DO LADO DO POVO BRASILEIRO</p>
              </div>
            </div>
          </div>
          <div className="text-center text-slate-400 text-sm">
            © 2026 UFAC - Todos os direitos reservados. Diagramado conforme diretrizes de materiais educativos.
          </div>
        </footer>

      </main>

      {/* Floating Action Button for Search or Top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-14 h-14 bg-ufac-green text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40"
      >
        <ChevronDown className="rotate-180" />
      </button>
    </div>
  );
}
