
import React from 'react';
import {
  Users, MapPin, Activity, UserCheck, Handshake,
  Smartphone, MessageSquare, TrendingUp, Layout,
  ShieldCheck, CheckCircle2, PlayCircle, Star, Target,
  ArrowRight, Phone, Instagram
} from 'lucide-react';

const SlideLayout: React.FC<{ children: React.ReactNode, title?: string, subtitle?: string }> = ({ children, title, subtitle }) => (
  <div className="w-full h-full flex flex-col p-6 md:p-12 lg:p-16 pb-24 input-none bg-[#0a2a55]/40 backdrop-blur-md overflow-y-auto custom-scrollbar">
    <div className="max-w-[1400px] w-full mx-auto h-full flex flex-col">
      {(title || subtitle) && (
        <div className="mb-6 md:mb-10 shrink-0 text-center md:text-left">
          {title && <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 tracking-tight drop-shadow-lg">{title}</h2>}
          {subtitle && <p className="text-[#e62429] text-lg md:text-2xl font-bold tracking-wide uppercase">{subtitle}</p>}
          <div className="h-1.5 w-24 bg-[#e62429] rounded-full mt-4 shadow-[0_0_15px_rgba(230,36,41,0.5)] mx-auto md:mx-0"></div>
        </div>
      )}
      <div className="flex-1 flex flex-col justify-center">
        {children}
      </div>
    </div>
  </div>
);

export const Capa: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[#051e3e] via-[#0a2a55] to-black relative overflow-hidden">
    <div className="z-10 animate-fade-in-up max-w-4xl mx-auto flex flex-col items-center">
      <div className="mb-10 inline-block p-8 rounded-3xl bg-transparent backdrop-blur-none border-none shadow-none">
        <img src="/logo.png" alt="Bahia Prev" className="h-40 md:h-64 mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
      </div>
      <h2 className="text-3xl md:text-5xl font-bold text-[#e62429] mb-6 tracking-tight drop-shadow-md">Programa de Convênios Empresariais</h2>
      <p className="text-xl md:text-3xl text-blue-100 max-w-3xl mx-auto mb-12 font-light italic leading-relaxed">
        "Parcerias estratégicas que geram valor, visibilidade e relacionamento contínuo."
      </p>

      <div className="flex flex-col items-center gap-2 text-blue-200/60 mt-16 border-t border-white/10 pt-8 w-full max-w-md mx-auto">
        <span className="text-sm md:text-base font-bold tracking-[0.3em] uppercase">Segurança em vida. Tranquilidade eterna.</span>
      </div>
    </div>

    {/* Background visual element */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#e62429]/5 rounded-full blur-[120px] -z-0"></div>
    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#0044cc]/10 rounded-full blur-[100px]"></div>
  </div>
);

export const QuemSomos: React.FC = () => (
  <SlideLayout title="Quem é a Bahia Prev" subtitle="Assistência Familiar com Excelência">
    <div className="grid md:grid-cols-2 gap-12 items-center h-full">
      <div className="space-y-6">
        <p className="text-xl text-blue-100 leading-relaxed">
          A <span className="text-white font-bold">Bahia Prev</span> é uma empresa de assistência familiar com mais de <span className="text-[#e62429] font-bold">23 anos de atuação</span>, consolidada no interior da Bahia, com foco em proteção, prevenção e benefícios em vida.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: <Layout />, label: "Estrutura Própria" },
            { icon: <Users />, label: "Atendimento Humanizado" },
            { icon: <MapPin />, label: "Presença Física Regional" },
            { icon: <Activity />, label: "Serviços Integrados" }
          ].map((item, i) => (
            <div key={i} className="p-4 bg-white/5 rounded-xl flex items-center gap-3 border border-white/10 hover:border-[#e62429]/50 transition-colors">
              <div className="text-[#e62429]">{item.icon}</div>
              <span className="font-semibold text-white">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <img src="/fachada.jpg" className="rounded-2xl shadow-2xl border border-white/10 grayscale-[10%] hover:grayscale-0 transition-all duration-500 w-full h-auto object-cover aspect-[4/3]" alt="Sede da Bahia Prev - Grupo Queiroz" />
        <div className="absolute -bottom-6 -left-6 bg-[#e62429] p-6 rounded-2xl shadow-xl">
          <span className="block text-4xl font-bold">23+</span>
          <span className="text-sm font-medium uppercase tracking-wider">Anos de História</span>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export const Atuacao: React.FC = () => (
  <SlideLayout title="Atuação e Presença Regional" subtitle="Onde estamos presentes">
    <div className="grid md:grid-cols-2 gap-8">
      {[
        {
          region: "Região de Irecê",
          cities: ["Irecê (Matriz)", "Morro do Chapéu", "Cafarnaum", "Mulungu do Morro", "Barra do Mendes", "Jussara (Clínica Médica CMB)"]
        },
        {
          region: "Região Oeste",
          cities: ["Barreiras", "Wanderley"]
        }
      ].map((reg, i) => (
        <div key={i} className="bg-white/5 rounded-3xl p-8 border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-[#e62429]/10 group-hover:text-[#e62429]/20 transition-colors">
            <MapPin size={80} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-4">
            <div className="w-1.5 h-8 bg-[#e62429] rounded-full shadow-[0_0_10px_rgba(230,36,41,0.5)]"></div>
            {reg.region}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {reg.cities.map((city, j) => (
              <li key={j} className="flex items-center gap-2 text-blue-200">
                <CheckCircle2 size={16} className="text-[#e62429] shrink-0" />
                <span>{city}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <p className="mt-12 text-center text-xl text-blue-100 italic font-light bg-[#e62429]/10 p-6 rounded-xl border border-[#e62429]/20 shadow-lg">
      "Atendimento local, relacionamento próximo e credibilidade construída no território."
    </p>
  </SlideLayout>
);

export const Ecossistema: React.FC = () => (
  <SlideLayout title="Ecossistema Bahia Prev" subtitle="Além do plano funerário">
    <div className="text-center mb-10">
      <p className="text-xl text-blue-100 max-w-3xl mx-auto">
        Operamos como um ecossistema completo de serviços, mantendo contato contínuo com milhares de associados.
      </p>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {[
        { icon: <Users size={32} />, title: "Assistência Familiar" },
        { icon: <Heart size={32} />, title: "Benefícios em Vida" },
        { icon: <Activity size={32} />, title: "Telemedicina 24h" },
        { icon: <Handshake size={32} />, title: "Rede de Parceiros" },
        { icon: <Smartphone size={32} />, title: "App de Descontos" }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-[#e62429]/50 hover:bg-[#e62429]/5 hover:-translate-y-2 transition-all cursor-default group">
          <div className="w-16 h-16 bg-[#051e3e] border border-[#e62429]/30 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:border-[#e62429] transition-colors">
            <span className="text-white group-hover:scale-110 transition-transform">{item.icon}</span>
          </div>
          <h4 className="font-bold text-white leading-tight group-hover:text-[#e62429] transition-colors">{item.title}</h4>
        </div>
      ))}
    </div>
  </SlideLayout>
);

const Heart = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

export const Publico: React.FC = () => (
  <SlideLayout title="Perfil do Nosso Público" subtitle="Quem são seus futuros clientes">
    <div className="grid md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">O Público Bahia Prev é formado por:</h3>
          <div className="space-y-3">
            {["Famílias", "Trabalhadores ativos", "Consumidores de serviços locais", "Pessoas que valorizam confiança e indicação"].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border-l-4 border-[#e62429]">
                <UserCheck className="text-[#e62429]" size={20} />
                <span className="text-blue-100 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">Características Principais:</h3>
          <div className="flex flex-wrap gap-4">
            {["Consumo Recorrente", "Alta Fidelização", "Forte Recomendação"].map((tag, i) => (
              <span key={i} className="px-4 py-2 bg-[#e62429]/10 text-[#e62429] rounded-full border border-[#e62429]/30 font-bold uppercase text-xs tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="relative w-full max-w-sm aspect-square bg-gradient-to-br from-[#051e3e] to-transparent rounded-full flex items-center justify-center border border-white/10">
          <div className="w-3/4 h-3/4 rounded-full bg-[#0a2a55] animate-pulse absolute border border-[#e62429]/30"></div>
          <Users size={120} className="text-white relative z-10 drop-shadow-2xl" />
        </div>
      </div>
    </div>
  </SlideLayout>
);

export const ProgramaConvenio: React.FC = () => (
  <SlideLayout title="O Programa de Convênios" subtitle="Conexão direta com o mercado">
    <div className="text-center mb-12">
      <p className="text-2xl text-blue-100">
        Conectamos <span className="text-[#e62429] font-bold">empresas parceiras</span> a um <span className="text-white font-bold">público ativo e qualificado</span>.
      </p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
      <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#e62429]/50 to-transparent -z-10"></div>
      {[
        { step: "01", title: "Empresa", desc: "Oferece um benefício exclusivo" },
        { step: "02", title: "Bahia Prev", desc: "Gera visibilidade e indicação" },
        { step: "03", title: "Associado", desc: "Consome com vantagem" },
        { step: "04", title: "Parceiro", desc: "Ganha fluxo e conversão" }
      ].map((item, i) => (
        <div key={i} className="bg-[#051e3e] p-6 rounded-2xl border border-white/10 text-center flex flex-col items-center hover:border-[#e62429]/50 transition-colors shadow-lg">
          <span className="text-[#e62429] font-black text-3xl mb-2">{item.step}</span>
          <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
          <p className="text-blue-200 text-sm">{item.desc}</p>
        </div>
      ))}
    </div>
    <div className="mt-12 flex justify-center">
      <div className="flex gap-8 items-center bg-white/5 px-8 py-4 rounded-full border border-white/10">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="text-emerald-500" />
          <span className="font-bold">Sem Taxas</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="text-emerald-500" />
          <span className="font-bold">Sem Burocracia</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="text-emerald-500" />
          <span className="font-bold">Modelo Transparente</span>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export const Aplicativo: React.FC = () => (
  <SlideLayout title="Aplicativo de Descontos" subtitle="Seu canal direto no bolso do associado">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <p className="text-xl text-blue-100 leading-relaxed">
          Disponibilizamos um <span className="text-[#e62429] font-bold">aplicativo exclusivo</span> para facilitar a jornada de consumo do associado.
        </p>
        <div className="space-y-4">
          {[
            "Pesquisa por nome ou categoria",
            "Visualização do benefício disponível",
            "Contato direto com o parceiro",
            "Localização e direções"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle2 size={14} className="text-white" />
              </div>
              <span className="text-lg text-slate-200">{item}</span>
            </div>
          ))}
        </div>
        <div className="p-4 bg-[#e62429]/10 border border-[#e62429]/20 rounded-xl">
          <p className="text-white font-medium">Canal ativo de geração de demanda.</p>
        </div>
      </div>
      <div className="relative flex justify-center">
        <div className="w-64 h-[500px] bg-[#051e3e] rounded-[3rem] border-8 border-[#0a2a55] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 w-full h-6 bg-[#0a2a55] flex justify-center items-end pb-1">
            <div className="w-16 h-1 bg-[#1e4070] rounded-full"></div>
          </div>
          <div className="p-4 mt-4 space-y-4">
            <div className="h-8 w-full bg-[#e62429]/20 rounded-lg"></div>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square bg-[#0a2a55] rounded-lg flex flex-col items-center justify-center">
                  <div className="w-8 h-8 bg-[#1e4070] rounded-full mb-1"></div>
                  <div className="w-10 h-1 bg-[#1e4070] rounded"></div>
                </div>
              ))}
            </div>
            <div className="h-24 w-full bg-[#0a2a55] rounded-xl p-2 flex gap-2">
              <div className="w-16 h-full bg-[#1e4070] rounded-lg"></div>
              <div className="flex-1 space-y-2 py-1">
                <div className="h-3 w-3/4 bg-[#1e4070] rounded"></div>
                <div className="h-2 w-full bg-[#1e4070] rounded"></div>
                <div className="h-2 w-1/2 bg-[#1e4070] rounded"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#e62429]/20 blur-[60px] rounded-full"></div>
      </div>
    </div>
  </SlideLayout>
);

export const WhatsappIntegration: React.FC = () => (
  <SlideLayout title="Botão Direto para WhatsApp" subtitle="Sem intermediários, foco em vendas">
    <div className="flex flex-col items-center justify-center h-full space-y-12">
      <div className="flex gap-12 items-center max-w-4xl">
        <div className="flex-1 space-y-6">
          <h3 className="text-3xl font-bold text-white">Cada parceiro possui:</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-4 text-xl text-slate-300">
              <div className="p-2 bg-blue-600 rounded-lg"><Layout size={24} /></div>
              Página própria no aplicativo
            </li>
            <li className="flex items-center gap-4 text-xl text-slate-300">
              <div className="p-2 bg-blue-600 rounded-lg"><Activity size={24} /></div>
              Descrição completa do benefício
            </li>
            <li className="flex items-center gap-4 text-xl text-slate-300">
              <div className="p-2 bg-emerald-600 rounded-lg"><MessageSquare size={24} /></div>
              Botão direto para o seu WhatsApp
            </li>
          </ul>
        </div>
        <div className="hidden lg:block flex-1 bg-emerald-600/10 p-12 rounded-[40px] border border-emerald-500/20 text-center group">
          <div className="w-24 h-24 bg-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-emerald-500/30 group-hover:scale-110 transition-transform">
            <Phone size={48} className="text-white" />
          </div>
          <p className="text-2xl font-bold text-emerald-400">Conversão Direta</p>
          <p className="text-slate-400 mt-2 italic">O cliente clica, você atende.</p>
        </div>
      </div>
      <div className="w-full max-w-2xl bg-slate-900/50 p-6 rounded-2xl border border-white/5 text-center">
        <span className="text-2xl font-bold text-blue-400">Resultado:</span>
        <p className="text-xl text-slate-200 mt-2">O cliente encontra sua empresa e fala diretamente com você, <span className="font-black text-white">sem intermediários</span>.</p>
      </div>
    </div>
  </SlideLayout>
);

export const ExperienciaAssociado: React.FC = () => (
  <SlideLayout title="Experiência do Associado" subtitle="Fluxo simples e eficiente">
    <div className="flex items-center justify-between gap-4 py-8">
      {[
        { icon: <Smartphone />, label: "Acessa o App" },
        { icon: <Target />, label: "Pesquisa Serviço" },
        { icon: <Star />, label: "Visualiza Desconto" },
        { icon: <MessageSquare />, label: "Clica no WhatsApp" },
        { icon: <PlayCircle />, label: "Inicia Atendimento" }
      ].map((item, i, arr) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center text-center gap-4 flex-1">
            <div className="w-16 h-16 bg-[#e62429]/10 rounded-full flex items-center justify-center text-[#e62429] border border-[#e62429]/30">
              {item.icon}
            </div>
            <span className="text-sm font-bold text-white max-w-[100px]">{item.label}</span>
          </div>
          {i < arr.length - 1 && (
            <div className="text-slate-700">
              <ArrowRight size={24} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
    <div className="mt-12 bg-[#e62429] p-8 rounded-3xl text-center shadow-2xl border border-white/10">
      <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter italic">Isso reduz barreiras e aumenta conversão</h4>
      <p className="text-white font-medium">Foco total na facilidade para o seu futuro cliente.</p>
    </div>
  </SlideLayout>
);

export const BeneficiosEmpresa: React.FC = () => (
  <SlideLayout title="Benefícios para a Empresa" subtitle="Por que ser um parceiro Bahia Prev?">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { title: "Visibilidade Contínua", desc: "Sua marca exposta 24h para milhares de famílias." },
        { title: "Intenção de Compra", desc: "Clientes que já buscam o seu serviço ou produto." },
        { title: "Redução de Objeções", desc: "O benefício exclusivo facilita o fechamento." },
        { title: "Atendimento Qualificado", desc: "Público fidelizado com alto poder de recomendação." },
        { title: "Associação à Marca", desc: "Credibilidade de uma empresa com 23 anos de mercado." },
        { title: "Custo Zero", desc: "Sem mensalidades ou taxas de adesão para a empresa." }
      ].map((item, i) => (
        <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-[#e62429]/50 transition-all group">
          <h4 className="text-xl font-bold text-[#e62429] mb-2 group-hover:text-white transition-colors">{item.title}</h4>
          <p className="text-slate-400 group-hover:text-slate-300">{item.desc}</p>
        </div>
      ))}
    </div>
  </SlideLayout>
);

export const Diferencial: React.FC = () => (
  <SlideLayout title="Diferencial Competitivo" subtitle="Não é apenas divulgação, é resultado">
    <div className="flex flex-col items-center justify-center h-full text-center max-w-4xl mx-auto space-y-12">
      <div className="p-8 bg-gradient-to-br from-[#051e3e] to-[#0a2a55] border-2 border-[#e62429] rounded-3xl shadow-2xl relative">
        <div className="absolute -top-6 -right-6 bg-[#e62429] p-4 rounded-2xl shadow-lg rotate-12">
          <Star className="text-white fill-white" />
        </div>
        <p className="text-3xl font-black text-white leading-tight">
          O convênio Bahia Prev <span className="text-[#e62429]">não é apenas mídia passiva</span>. É indicação ativa e tráfego qualificado.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
        {[
          { icon: <Handshake />, label: "Recomendação Direta" },
          { icon: <Smartphone />, label: "Canal Digital Ativo" },
          { icon: <TrendingUp />, label: "Tráfego Qualificado" },
          { icon: <Users />, label: "Relacionamento Recorrente" }
        ].map((item, i) => (
          <div key={i} className="space-y-3">
            <div className="mx-auto w-12 h-12 flex items-center justify-center text-[#e62429] bg-[#e62429]/10 rounded-xl">
              {item.icon}
            </div>
            <p className="font-bold text-slate-200">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200 uppercase tracking-tighter italic">
        "O aplicativo transforma desconto em venda"
      </div>
    </div>
  </SlideLayout>
);

export const DivulgacaoDigital: React.FC = () => (
  <SlideLayout title="Alcance Digital Ampliado" subtitle="Divulgação ativa nos nossos canais">
    <div className="grid md:grid-cols-2 gap-8 items-center h-full">
      <div className="bg-[#25D366]/10 p-8 rounded-3xl border border-[#25D366]/20 relative overflow-hidden group hover:border-[#25D366]/50 transition-colors h-full flex flex-col justify-center">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <MessageSquare size={100} />
        </div>
        <h3 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
          <span className="text-[#25D366]">WhatsApp</span> Status
        </h3>
        <p className="text-xl text-blue-100 mb-8 leading-relaxed">
          O canal de maior visualização diária. Sua marca aparece nos status da Bahia Prev, alcançando milhares de visualizações orgânicas.
        </p>
        <ul className="space-y-4">
          <li className="flex items-center gap-3 text-lg text-slate-200">
            <div className="bg-[#25D366]/20 p-2 rounded-full"><CheckCircle2 className="text-[#25D366]" size={20} /></div>
            Disparo de novidades instantâneo
          </li>
          <li className="flex items-center gap-3 text-lg text-slate-200">
            <div className="bg-[#25D366]/20 p-2 rounded-full"><CheckCircle2 className="text-[#25D366]" size={20} /></div>
            Link direto para o seu atendimento
          </li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 p-8 rounded-3xl border border-pink-500/20 relative overflow-hidden group hover:border-pink-500/50 transition-colors h-full flex flex-col justify-center">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <Instagram size={100} />
        </div>
        <h3 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">Instagram</span> Oficial
        </h3>
        <p className="text-xl text-blue-100 mb-8 leading-relaxed">
          Fortaleça sua autoridade digital aparecendo no feed e stories oficiais da Bahia Prev.
        </p>
        <ul className="space-y-4">
          <li className="flex items-center gap-3 text-lg text-slate-200">
            <div className="bg-pink-500/20 p-2 rounded-full"><CheckCircle2 className="text-pink-500" size={20} /></div>
            <span className="font-bold">Collabs</span> (Publicações compartilhadas)
          </li>
          <li className="flex items-center gap-3 text-lg text-slate-200">
            <div className="bg-pink-500/20 p-2 rounded-full"><CheckCircle2 className="text-pink-500" size={20} /></div>
            Stories com menção e engajamento
          </li>
        </ul>
      </div>
    </div>
  </SlideLayout>
);

export const ModelosParceria: React.FC = () => (
  <SlideLayout title="Modelos de Parceria" subtitle="Flexibilidade para o seu negócio">
    <div className="grid md:grid-cols-2 gap-12">
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-white">Convênios Personalizados:</h3>
        <div className="space-y-4">
          {[
            { label: "Percentual de Desconto", desc: "Defina o desconto ideal para o seu serviço." },
            { label: "Tabela Especial", desc: "Preços diferenciados para o grupo Bahia Prev." },
            { label: "Benefícios Exclusivos", desc: "Brindes ou mimos para nossos associados." },
            { label: "Campanhas Pontuais", desc: "Ofertas específicas para datas comemorativas." }
          ].map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="shrink-0 w-10 h-10 bg-[#e62429]/10 rounded-full flex items-center justify-center text-[#e62429] font-bold">{i + 1}</div>
              <div>
                <h4 className="font-bold text-white">{item.label}</h4>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#051e3e] rounded-3xl p-8 border border-white/10 flex flex-col items-center justify-center text-center space-y-6 shadow-xl">
        <div className="space-y-2">
          <span className="text-[#e62429] font-black text-5xl line-through opacity-50 block">TAXAS</span>
          <span className="text-slate-300 font-bold text-xl">Não há taxa de adesão</span>
        </div>
        <div className="h-0.5 w-full bg-white/10"></div>
        <div className="space-y-2">
          <span className="text-[#e62429] font-black text-5xl line-through opacity-50 block">MENSALIDADE</span>
          <span className="text-slate-300 font-bold text-xl">Totalmente isento</span>
        </div>
        <div className="h-0.5 w-full bg-white/10"></div>
        <div className="text-white font-black text-2xl uppercase tracking-widest italic">Burocracia Zero</div>
      </div>
    </div>
  </SlideLayout>
);

export const Governanca: React.FC = () => (
  <SlideLayout title="Governança e Confiança" subtitle="Sua marca ao lado de quem entrega">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="relative flex items-center justify-center aspect-square bg-[#051e3e] rounded-3xl border border-white/10 shadow-2xl group">
        <div className="absolute inset-0 bg-[#e62429] rounded-3xl rotate-3 -z-10 opacity-80 group-hover:rotate-6 transition-transform duration-500"></div>
        <img src="/logo.png" className="w-2/3 max-w-[300px] h-auto drop-shadow-2xl hover:scale-110 transition-transform duration-500" alt="Bahia Prev" />
      </div>
      <div className="space-y-6">
        {[
          { icon: <ShieldCheck />, title: "Empresa Sólida", desc: "Mais de duas décadas de atuação comprovada." },
          { icon: <MapPin />, title: "Atuação Consolidada", desc: "Presença física em pontos estratégicos da Bahia." },
          { icon: <Layout />, title: "Estrutura Própria", desc: "Controle total da qualidade dos serviços oferecidos." },
          { icon: <Handshake />, title: "Foco no Longo Prazo", desc: "Relacionamento transparente com todos os parceiros." }
        ].map((item, i) => (
          <div key={i} className="flex gap-4 p-4 hover:bg-white/5 rounded-2xl transition-colors group">
            <div className="text-[#e62429] group-hover:scale-110 transition-transform">{item.icon}</div>
            <div>
              <h4 className="font-bold text-white text-lg">{item.title}</h4>
              <p className="text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

export const ProximosPassos: React.FC = () => (
  <SlideLayout title="Próximos Passos" subtitle="Inicie sua parceria hoje mesmo">
    <div className="flex flex-col items-center justify-center h-full space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {[
          { step: "A", title: "Definição do Benefício", desc: "Escolha o que oferecer aos associados." },
          { step: "B", title: "Cadastro no App", desc: "Incluímos sua empresa na nossa plataforma." },
          { step: "C", title: "Início da Divulgação", desc: "Começamos a atrair clientes para o seu negócio." }
        ].map((item, i) => (
          <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center relative pt-12">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-[#051e3e] rounded-2xl shadow-xl flex items-center justify-center text-2xl font-black text-white border-2 border-[#e62429]">{item.step}</div>
            <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
            <p className="text-slate-400">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="p-6 bg-[#e62429]/10 border border-[#e62429]/20 rounded-2xl flex items-center gap-4 shadow-lg">
        <Activity className="text-[#e62429]" />
        <span className="text-xl font-bold text-white">Processo rápido, objetivo e digital.</span>
      </div>
    </div>
  </SlideLayout>
);

export const Encerramento: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-tr from-[#051e3e] via-[#0a2a55] to-black relative overflow-hidden">
    <div className="z-10 space-y-10 flex flex-col items-center max-w-5xl mx-auto">
      <div className="mb-8">
        <img src="/logo.png" alt="Bahia Prev" className="h-40 md:h-56 w-auto drop-shadow-2xl hover:scale-110 transition-transform duration-500" />
      </div>
      <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-tight drop-shadow-2xl shadow-black">
        VAMOS COLOCAR SUA EMPRESA NO<br />
        <span className="text-[#e62429]">ECOSSISTEMA BAHIA PREV</span>
      </h2>
      <p className="text-2xl md:text-4xl text-blue-100 max-w-4xl mx-auto italic font-light">
        "Parcerias inteligentes geram visibilidade, relacionamento e resultado."
      </p>

      <div className="pt-16">
        <button className="px-16 py-8 bg-[#e62429] hover:bg-red-600 text-white font-black text-2xl rounded-3xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(230,36,41,0.4)] flex items-center gap-6 mx-auto border border-white/20">
          INICIAR PARCERIA AGORA
          <ArrowRight size={32} />
        </button>
      </div>

      <div className="pt-20 opacity-60 text-sm tracking-[0.4em] uppercase font-bold text-blue-300">
        Segurança em vida. Tranquilidade eterna.
      </div>
    </div>

    {/* Animated background circles */}
    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#e62429]/10 rounded-full blur-[100px] animate-pulse"></div>
    <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
  </div>
);
