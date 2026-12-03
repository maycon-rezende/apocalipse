# DoomsDay — resumo do projeto

Última atualização: 23 de novembro de 2026.

## Conceito geral

O site apresenta a obra original **DoomsDay**, ambientada em um apocalipse e construída como uma experiência cinematográfica e interativa. A linguagem visual mistura:

- terminal militar;
- arquivos confidenciais recuperados;
- interferência CRT e glitch;
- registros de sobreviventes;
- documentos do FBI e do Pentágono;
- tons escuros, vermelho, âmbar e verde de monitor.

As fontes principais são Anton, Courier Prime e VT323.

### Significado do título

O nome **DoomsDay** possui uma divisão narrativa deliberada:

- **DOOM** é o nome dado ao elemento viral descoberto por cientistas na Antártida, preservado no gelo desde uma era remota junto a organismos ainda desconhecidos;
- **DAY** representa o dia em que o surto atinge seu ápice e o caos rompe a normalidade;
- **Z**, incorporado visualmente a **APOCALIPSEZ**, representa o **Dia Zero**, conectando a origem do elemento ao começo do colapso.

Por isso, o gelo e a neve da introdução representam a origem antártica de DOOM, enquanto o fogo da Home representa DAY, o dia do caos. O Z encerra as duas composições como marca do ponto inicial do apocalipse.

## Estrutura atual

- `index.html`: introdução cinematográfica e entrada no site.
- `home.html`: página principal e navegação pelos arquivos.
- `historia.html`: conteúdo relacionado à história e aos testemunhos.
- `personagens.html`: fichas pesquisáveis e filtráveis dos personagens.
- `personagem.html`: arquivo secreto dinâmico de cada personagem.
- `evidencias.html`: cofre dinâmico com os lotes completos de fotografias encontradas.
- `acesso-restrito.html`: portal protegido do material ainda em construção de Mei.
- `ameaca.html`: informações sobre a ameaça.
- `projeto-doom.html`: arquivo ultrassecreto sobre a descoberta antártica e a cadeia de custódia incompleta de DOOM.
- `galeria.html`: registros visuais do universo.
- `cursor-site.css` e `cursor-site.js`: cursor personalizado compartilhado pelas páginas gerais.

## Introdução — `index.html`

A abertura possui:

- tela inicial “Toque para iniciar”;
- trilha sonora em `audio/themeintro.mp3`;
- três testemunhos apresentados em sequência;
- transição de sangue cobrindo a tela;
- revelação inicial do título **DOOMSDAY**;
- neve rápida começando somente quando o título aparece;
- transformação gradual, letra por letra, de **DOOMSDAY** para **APOCALIPSEZ**;
- chamada para entrar no site;
- redirecionamento para `home.html`.

A transformação está na função `transformTitle()`. Cada letra antiga sobe e desaparece antes de ser substituída pela letra correspondente de “APOCALIPSEZ”. As três letras adicionais são criadas no final, sendo o Z a marca visual do Dia Zero.

Depois que a transformação termina, a parte superior de cada letra de **APOCALIPSEZ** congela em sequência, da esquerda para a direita. O efeito possui:

- cobertura branca e azulada;
- borda de gelo irregular;
- brilho frio;
- pequenos pingentes;
- integração visual com a neve que já cai ao fundo.

## Página principal — `home.html`

Antes da página principal aparecer, existe um texto introdutório em formato de crawl. A fonte desse texto foi aumentada para melhorar a leitura.

A sequência cinematográfica da abertura é exibida somente na primeira visita à página durante a sessão do navegador. Ao retornar de Personagens ou de outro setor, a página monta imediatamente o estado final da hero, com o título, o arquivo recuperado e o restante da navegação já disponíveis. Uma nova sessão volta a apresentar a abertura completa.

Ao final do crawl:

- a parte final do relato permanece visível por um instante;
- os caracteres perdem definição e se desfazem em poeira;
- partículas claras, cinzas, vermelhas e âmbar convergem para o centro da tela;
- essa transição conduz diretamente à formação do título.

### Composição do título

- **DOOMSDAY** é o título principal e agora surge letra por letra.
- Cada letra nasce de sua própria nuvem de poeira e ganha definição gradualmente.
- “DOOMS” é formado por partículas claras, cinza queimado e pequenos pontos âmbar.
- “DAY” é formado por cinzas vermelhas e brasas âmbar.
- “DOOMS” permanece claro.
- “DAY” possui vermelho, brilho e glitch.
- **APOCALIPSEZ** aparece abaixo como uma sombra projetada do título.
- A primeira e a última letra de “APOCALIPSEZ” são alinhadas às extremidades de “DOOMSDAY”.
- As letras intermediárias são distribuídas dentro da mesma largura.
- As letras de “APOCALIPSEZ” descem individualmente e lentamente.
- Primeiro a palavra se forma como uma sombra escura.
- Depois o fogo é aceso letra por letra, do “A” até o “E”.
- O fogo representa o caos e o pico do surto.
- A frase “Era uma manhã como qualquer outra...” recebeu mais espaço abaixo da composição.

### Sangue

Filetes de sangue são gerados dinamicamente sobre o título. Atualmente o contêiner `.blood-drips` começa em `top: 8%`, fazendo o sangue nascer próximo ao topo e escorrer por praticamente toda a altura das letras de “DOOMSDAY”.

Esse foi o último ajuste visual realizado e pode ser refinado caso a posição ainda varie demais em diferentes resoluções.

### Arquivo recuperado

Depois da formação do título, do fogo e do sangue, a página apresenta um painel funcional de recuperação:

- identificação `DD-01`;
- origem no setor de contenção;
- classificação de nível vermelho;
- integridade avançando de `00%` até `63%`;
- mensagens de localização, reconstrução e validação dos registros;
- linha de varredura e indicador pulsante;
- botão bloqueado durante a recuperação;
- botão **Acessar arquivos recuperados** liberado ao final;
- rolagem direta até o diretório principal.

### Diretório recuperado

A antiga seção “Explorar” foi transformada em um diretório militar com quatro setores:

- Setor 01 — História;
- Setor 02 — Personagens;
- Setor 03 — Ameaça;
- Setor 04 — Galeria.

Cada setor possui código, estado, cor própria, varredura ao interagir, descrição contextual e chamada de acesso específica. O setor de personagens apresenta um contador animado com os oito registros existentes.

### Central de sinais recuperados

A antiga seção de dossiês prioritários foi substituída por uma área de comunicações de emergência, evitando repetir na Home os arquivos já disponíveis em Personagens.

O pronunciamento presidencial ganhou uma seção própria em formato de televisão de emergência, posicionada na abertura da Home imediatamente abaixo da frase “Era uma manhã como qualquer outra...”. Uma faixa vermelha pulsante de alerta máximo interrompe a programação e, ao ser acionada, revela uma mensagem extensa e humana à população, incluindo a decretação da lei marcial, instruções de isolamento e a orientação de não permitir a entrada de pessoas cuja segurança não possa ser confirmada. A transmissão termina abruptamente antes da conclusão.

O painel de recuperação DD-01 e o registro visual seguinte permanecem totalmente ocultos enquanto o comunicado não é aberto. Depois que o usuário aciona o alerta e chega ao final do pronunciamento, a recuperação do arquivo começa automaticamente; quem ignora a transmissão não recebe acesso ao restante da abertura investigativa.

Depois da recuperação, o DD-01 funciona como porta efetiva para o diretório. O comando “Abrir arquivo-mestre” executa autenticação, remoção da criptografia, descompactação e localização dos quatro setores. O diretório permanece oculto até o fim dessa sequência e então surge identificado como “Conteúdo recuperado do DD-01”.

O testemunho “Não escrevo mais datas...” deixou de aparecer imediatamente após a abertura presidencial. Ele agora encerra o conteúdo do arquivo-mestre, depois da Central de Sinais, funcionando como epílogo emocional antes da última transmissão e permanecendo oculto enquanto o DD-01 não for aberto.

O antigo quadro da Câmera 04 com uma silhueta humanoide foi substituído por uma câmera urbana da última manhã normal, ligada diretamente ao subtítulo da Home. A captura mostra trânsito, pedestres e o primeiro helicóptero observado por Mei. O segundo sobrevoo acontece cinco minutos depois e, em menos de dez minutos, ela contabiliza cinco aeronaves — nunca as cinco juntas. A linha do tempo foi ajustada para preservar essa continuidade.

A Central de Sinais permanece abaixo, com radar animado e duas transmissões expansíveis:

- canal interno incompleto da Casa Branca, encerrado com a localização do presidente não confirmada;
- frequência civil não identificada e interrompida.

Os registros apresentam frequência, procedência, integridade e estado de autenticação. Os textos permanecem deliberadamente fragmentados para ampliar o mistério sem confirmar acontecimentos ainda indefinidos na história.

A Home também passou a incluir:

- linha do tempo parcial do Dia Zero, sem confirmar acontecimentos ainda indefinidos;
- mapa operacional estilizado com zonas e origem do sinal não confirmadas;
- painel contextual dos quatro setores ao interagir com o diretório;
- memória de setores consultados durante a sessão;
- painel numérico com o progresso atual da investigação;
- transmissões ocasionais e discretas do sistema;
- última transmissão interrompida antes do rodapé;
- retorno inteligente dos arquivos secretos, com rolagem e destaque do dossiê consultado.

## História — `historia.html`

A página de História foi reorganizada como um arquivo cronológico recuperado. Ela possui:

- cabeçalho confidencial com classificação, integridade e estado da reconstrução;
- abertura identificada como **Sinopse**, com letras reconstruídas individualmente e interferência discreta;
- índice fixo para resumo, Dia Zero, documentos e testemunhos;
- filtros dos registros por Braddock, Hanson e Pentágono;
- indicadores editoriais de fonte e confiabilidade em cada cena;
- transcrição de rádio baseada somente nos acontecimentos já definidos;
- memorando censurado que sinaliza explicitamente informações ainda não confirmadas;
- testemunhos reservados para futuros trechos reais da obra, sem conteúdo narrativo inventado.

## Galeria — `galeria.html`

A Galeria foi transformada em um arquivo visual recuperado com:

- doze registros visuais de Mick; as imagens de Mei foram retiradas da Galeria enquanto essa parte é reestruturada;
- preservação da proporção original das imagens em composição tipo arquivo/mosaico;
- filtros por personagem e por retrato, ambiente ou registro pessoal;
- códigos, integridade, procedência e contexto editorial sem inventar datas ou acontecimentos;
- contador dinâmico dos registros visíveis;
- visualizador em tela cheia com metadados, teclado e navegação anterior/próximo.

## Ameaça — `ameaca.html`

A página de Ameaça é um relatório público de sobrevivência sobre os infectados, sem revelar o Projeto DOOM. Ela apresenta:

- progressão observada entre alteração inicial, ruptura, conversão e variações avançadas;
- padrões de campo como atração por estímulos, resposta imprevisível e formação de aglomerações;
- hipóteses sobre memória residual, adaptação e evoluções ainda não classificadas;
- separação interativa entre observações confirmadas, dados em análise e ocorrências não identificadas;
- aviso explícito de que a origem do fenômeno não foi determinada;
- remoção de toda referência pública à Antártida, amostra, cadeia de custódia, falha de contenção e designação DOOM;
- ausência de ligação direta para o arquivo ultrassecreto, preservando sua descoberta como parte do puzzle.

A atmosfera de `ameaca.html` foi aprofundada para acompanhar `themeameaca.mp3`. Névoa contaminada, sombras de infectados nas bordas, faixa de alerta, pulsos orgânicos e falhas breves no título tornam o relatório progressivamente mais inquietante. Um visor de proximidade reage à rolagem e aos cartões inspecionados, elevando o risco diante de padrões não identificados. Os registros ganham varredura e profundidade no hover, a cronologia reage à aproximação e um cursor de rastreamento informa dinamicamente o alcance da evidência observada. Movimentos intensos são desativados quando o sistema solicita animações reduzidas.

A entrada da página passou a usar uma intro obrigatória em tela cheia. `img-ameaca/zumbi.jpg` ocupa o fundo sob baixa luminosidade, névoa animada e alertas graduais de imagens sensíveis, sinal contaminado, movimento detectado e risco desconhecido. O visitante precisa acionar `ACESSAR RELATÓRIO DE AMEAÇA`; o clique abre a névoa, libera a rolagem e garante uma tentativa de reprodução de `themeameaca.mp3` dentro de uma interação autorizada pelo navegador.

Logo após o cabeçalho, a seção `Antes de Chamarem de Surto` reconstrói as 72 horas anteriores ao reconhecimento público da crise. Seis transmissões ficcionais registram desaparecimentos na Costa Oeste, suspeita de canibalismo na Europa Central, pacientes violentos no Leste Asiático, corpos desaparecidos na América do Sul, ataques familiares na Costa Leste e uma evacuação final em local não confirmado. A linguagem inicial usa termos como agressores, pacientes, droga sintética e falha documental, sem mencionar zumbis, explicar a origem ou expor o Projeto DOOM. Uma faixa de notícias, estados de retenção e reação do visor de proximidade reforçam a escalada. O painel identifica explicitamente o material como ficcional e mantém locais e datas exatas não recuperados.

`img-ameaca/zumbi.jpg` foi incorporada após a progressão observada como `EVENTO 04 // AGLOMERAÇÃO`. O registro fotográfico é tratado com baixa luminosidade, dessaturação, enquadramento técnico, varredura vermelha e metadados de cerco. A imagem ganha detalhes e movimento de paralaxe durante a inspeção; ao aproximar o cursor, o visor de risco muda para `CERCO IMINENTE` e o rastreador marca alcance crítico. A composição central da imagem recebe a mensagem de que o campo de visão foi comprometido segundos após a captura.

A página termina com o arquivo selado `img-ameaca/primeiraevidencia.avif`. Antes da imagem, o visitante encontra apenas a pergunta `O primeiro registro?` e a hipótese de que o arquivo seja anterior às primeiras transmissões oficiais, embora seus metadados tenham sido destruídos. O comando `RECUPERAR EVIDÊNCIA VISUAL` expande o encerramento e revela a imagem com baixa luminosidade, aproximação lenta, ruído e moldura cinematográfica. A legenda usa o próprio nome do arquivo — `PRIMEIRA EVIDÊNCIA` — acompanhada de autoria, local e momento desconhecidos. Durante a revelação, o visor muda para `REGISTRO ANTERIOR DETECTADO`; a imagem pode ser novamente ocultada pelo mesmo controle.

## Projeto DOOM — `projeto-doom.html`

O arquivo de nível 05 concentra com exclusividade as informações secretas sobre a origem do agente biológico. Ele apresenta:

- descoberta confirmada da amostra no gelo antártico;
- protocolo de acesso obrigatório com inicialização digitada, cinco fragmentos escondidos pelo site e credencial persistente do laboratório;
- mapa interativo do laboratório com Recepção, Observação, Criogenia, Testes, Contenção e Arquivo Central;
- terminal de inspeção que diferencia setores recuperados, registros ausentes e áreas ainda bloqueadas;
- cadeia de custódia expansível entre recuperação, expedição, transporte, pesquisa, ruptura e Dia Zero;
- documentos classificados e perguntas de continuidade ainda pendentes;
- campos preparados para receber fatos novos durante a reescrita, sem antecipar respostas;
- acesso protegido pelo protocolo do Projeto DOOM; o relatório público de Ameaça não conduz mais diretamente a este arquivo.

## Continuidade da família Braddock

- **Mei Braddock** é o único nome usado nos arquivos acessíveis; seu registro civil completo é um segredo conhecido apenas por Mick;
- da mesma forma, somente Mei conhece o nome completo de Mick, que permanece ausente dos arquivos;
- os quatro filhos usam a herança materna e paterna nos nomes: **Chris Sato Braddock**, **Maya Sato Braddock**, **Hanna Sato Braddock** e **Elisabeth "Elisa" Sato Braddock**;
- Maya substitui o antigo nome Diana;
- Hanna substitui o antigo nome Emma;
- Elisabeth é a quarta e mais nova filha dos Braddock e usa **Elisa** como apelido.

Chris Sato Braddock recebeu um dossiê próprio em `personagem.html?id=chris`. Ele tem 17 anos, é o primogênito de Mick e Mei, mantém uma relação excelente com os pais e as irmãs Maya, Hanna e Elisabeth e herdou do pai o impulso de proteger pessoas vulneráveis. No início do Dia D, começava seu primeiro ano na universidade, ainda sem profissão ou curso confirmados. Chris é músico amador, toca guitarra e usa a música como forma de expressão. Namora Suyang Lee, uma jovem coreana cuja casa foi projetada e construída por Mei. `img-chris/chris.png` é a identificação principal; guitarra, registro com Mick e retrato individual formam as três evidências públicas. O arquivo `evidencias.html?id=chris` possui agora sete registros: dois com Suyang, um com Mick e quatro novos fragmentos de sua rotina (`chris0.png` a `chris3.png`). A identidade visual exclusiva transforma o quarto de músico em um palco interativo: tons violetas, cordas de guitarra, equalizador, iluminação que acompanha o cursor, palheta reativa e notas que surgem nos cliques. Uma pedaleira visual oferece os modos `CLEAN`, `DRIVE` e `ECHO`; cada modo altera cores, vibração, intensidade, sombras e rastros da interface. Os efeitos mais fortes são removidos quando o visitante prefere movimentos reduzidos.

O arquivo restrito de Chris também recebeu uma atmosfera musical própria, tratada como uma sessão privada recuperada. Cordas de guitarra atravessam o cofre, um equalizador acompanha a interface e cada fotografia é apresentada como um `TAKE`. Ao passar sobre os registros surgem marcações de braço de guitarra e o comando `PLAY TRACK`; o cursor-palheta identifica dinamicamente o número da evidência. Clicar em uma imagem produz palhetada e notas visuais, enquanto o visualizador abre sob iluminação violeta de palco. As animações são reduzidas ou removidas conforme a preferência de acessibilidade.

Maya Sato Braddock recebeu um dossiê próprio em `personagem.html?id=maya`. Ela é a segunda filha de Mick e Mei, tem 15 anos e está próxima de completar 16, sendo dois anos mais nova que Chris. Maya é uma adolescente moderna, ligada às tendências e apaixonada por moda; usa roupas, cores e acessórios como expressão de identidade e independência. As fotografias também preservam sua rotina de livros, anotações e concentração. `img-maya/maya.png` é a identificação principal e `maya1.png`, `maya2.png` e `maya3.png` compõem as três evidências da página. Seis imagens familiares e sociais ficam em `evidencias.html?id=maya`, incluindo registros com Mei e amigos. A página principal funciona como um `lookbook` editorial: passarela ao fundo, faixa de coleção, molduras de revista, marcações `VIEW LOOK`, paleta interativa com os modos âmbar, rosa, azul e monocromático, além de um cursor de prova que identifica cada evidência como um look. Os efeitos respeitam a preferência por movimentos reduzidos.

O arquivo restrito de Maya funciona como um closet pessoal misturado a recortes de revista, amizades e lembranças familiares. A interface inclui fita métrica lateral, painel de referências, amostras de tecido, etiquetas coloridas e fotografias identificadas como `PRIVATE LOOK`. Ao inspecionar uma imagem, aparecem moldura editorial e o comando `OPEN EDIT`; o cursor em forma de alfinete identifica dinamicamente o número do registro. Abrir uma fotografia produz um flash e transforma o visualizador em uma página editorial iluminada. As animações são reduzidas quando solicitado pelo sistema.

## Personagens — `personagens.html`

A página contém:

- pesquisa por nome, função ou família;
- filtros para Braddock, Hanson e Pentágono;
- contador de resultados;
- fichas em estilo de terminal;
- modal acessível com registro completo;
- navegação anterior/próximo no modal;
- imagens preservando sua proporção, sem exigir conversão manual para banners;
- blocos maiores para acomodar os retratos;
- botão **Abrir arquivo secreto** ao lado do status, na parte inferior da ficha.

No momento, Mick, Mei e James Hanson possuem arquivos secretos. Mick e Mei têm conjuntos fotográficos; Hanson já possui uma identificação principal, mas seu lote de evidências continua aguardando validação narrativa.

James William Hanson recebeu um dossiê dinâmico próprio em `personagem.html?id=hanson`. A versão inicial havia corrigido a antiga patente de General para Capitão; em 8 de agosto de 2026, a definição canônica foi atualizada novamente para Major, patente O-4 do Exército dos Estados Unidos. Stayci Hanson foi substituída por Natasha Becker Hanson. O arquivo reúne biografia, perfil operacional, especializações, identificação física e os acontecimentos confirmados do início do Dia D. A identificação principal utiliza `img-hanson/home.png`. Quatro evidências cronológicas mostram o ingresso no Exército, treinamento de resistência, instrução tática e a promoção anterior a Capitão, mantida como marco histórico de sua carreira. A imagem `jh.png`, ambientada durante o colapso urbano, permanece reservada até seu contexto narrativo ser confirmado.

Natasha Evelyn Becker Hanson recebeu um dossiê próprio em `personagem.html?id=natasha`. A personagem foi definida como jornalista investigativa e virologista, com formação em Ciências Biomédicas por Harvard, pesquisa avançada em doenças infecciosas e Jornalismo Investigativo por Columbia. O arquivo preserva James William Hanson como nome canônico do marido e reúne sua investigação pré-Dia D sobre laboratórios privados, relatórios e pesquisadores desaparecidos. `img-nat/natstudy.png` é a capa; `img-nat/nat.png` e `img-nat/natstudy.png` aparecem como evidências. O tema exclusivo usa tons de biossegurança, varredura biológica e marcações de análise documental. A localização exata de Natasha na manhã do colapso permanece não confirmada.

As galerias Hanson foram ampliadas. James possui agora dez evidências, incluindo retratos militares, café, licença nas montanhas, encontro com antigos companheiros e operação urbana. Natasha possui nove evidências, combinando investigação, laboratório, rotina doméstica, jardim, lazer e registros civis. A foto do bar não é descrita como consumo de álcool, preservando a definição canônica de que James nunca bebe. O contador da home foi atualizado para 45 evidências catalogadas.

O tema exclusivo de Natasha foi aprofundado como uma interface de investigação biológica. Ele inclui cursor de amostragem com identificação dinâmica de evidências, varredura de biossegurança, moldura de fonte verificada, análise luminosa sobre documentos, pulsos celulares na cronologia e reações forenses nas fotografias e painéis. Os movimentos são desativados quando o sistema solicita redução de animações.

O tema de Natasha passou a unir biologia, natureza e jornalismo investigativo. A atmosfera inclui células flutuantes, folhas orgânicas, uma hélice de DNA discreta, fio de notícias confidenciais, credencial de imprensa, documentos tratados como notas de campo e mensagens alternadas entre a mesa de virologia e a redação. A intenção narrativa é apresentá-la como uma repórter científica corajosa, elegante e obstinada, com energia de grande jornalista investigativa sem reproduzir diretamente uma personagem existente.

O cofre de Natasha usa o “Protocolo Fonte Protegida”. Os arquivos `proibido.png`, `proibido1.png` e cinco novas fotografias únicas (`bhn.png` e `natasha1.png` a `natasha4.png`) aparecem como sete cartões censurados, sem carregar as imagens enquanto bloqueados. Ao clicar, o visitante deve reconstruir a credencial `FONTE → AMOSTRA → VERDADE`. A autorização fica registrada na sessão do navegador e revela os arquivos com animação de desclassificação. `nats.png` e `nbh.png` não são exibidos separadamente porque são cópias byte a byte de `natasha3.png` e `natasha4.png`. Somados aos seis registros comuns, o cofre de Natasha possui treze evidências.

O modelo de arquivos especiais foi aplicado à galeria de Mei com identidade arquitetônica. Onze imagens profissionais, urbanas e cotidianas permanecem visíveis. Nove registros pessoais das séries `mell` e `mellissa` foram movidos para um “Arquivo Estrutural Privado”, sem duplicação na galeria comum. O desbloqueio exige a sequência `PLANTA → ESTRUTURA → ABRIGO`, utiliza grade de projeto em azul técnico e salva a autorização apenas durante a sessão. `mel.png`, por ser um retrato urbano, permanece entre os arquivos comuns. O total de evidências de Mei continua em 20.

A evidência `EVID. 002`, identificada originalmente como `LOTE DD-MEI // ARQ_002` (`img-mei/mei0.png`), foi incorporada ao Arquivo Estrutural Privado. As evidências `EVID. 003` e `EVID. 004` permanecem visíveis normalmente. A galeria usa uma sequência unificada de registros públicos e privados, mantendo posição e numeração originais. Mei possui dez arquivos especiais dentro das mesmas 20 evidências.

Novas trilhas foram associadas às páginas conforme seus nomes. `themehanson.mp3` toca no dossiê de James, `thememei.mp3` no de Mei, `themenat.mp3` no de Natasha e `thememick.mp3` no de Mick. `themeameaca.mp3` voltou a acompanhar `ameaca.html`, em loop, enquanto `themelab.mp3` permanece ligado à antecâmara do Projeto DOOM. Todas as trilhas usam repetição contínua, tentativa de reprodução automática e nova tentativa no primeiro clique ou tecla quando o navegador bloqueia autoplay.

O Projeto DOOM deixou de reutilizar uma autorização permanente salva no navegador. A chave legada `dd_doom_lab_access_v1` é removida, e toda nova entrada em `projeto-doom.html` passa obrigatoriamente pelo protocolo de inicialização e pela reconstrução da credencial. Os cinco fragmentos encontrados continuam armazenados para preservar o progresso da investigação; somente o passe direto para o laboratório foi eliminado.

O interior do Projeto DOOM foi temporariamente selado até que sua parte central seja escrita. Mesmo com todos os fragmentos e a credencial correta, o visitante não entra no mapa do laboratório. Em seu lugar, surge uma antecâmara informando “Instalação incompleta”, com câmara de contenção vazia, tubos de amostra, setores em construção, arquivo biológico não recuperado e contenção selada. A tela confirma que a credencial é autêntica, preserva o valor do puzzle e oferece retorno à Home ou ao relatório de Ameaça. A estrutura interna permanece no código para desenvolvimento futuro, mas não é revelada ao público.

O cofre de evidências de Mick (`evidencias.html?id=mick`) recebeu uma atmosfera exclusiva do FBI. A mesma `thememick.mp3` do dossiê toca em loop na galeria. O visual inclui grade de vigilância, varredura verde, terminal de rede do FBI, marcações de alvo sobre as fotografias, reação das evidências ao passar o mouse e cursor tático que identifica dinamicamente o número do registro observado.

O cofre de Mei (`evidencias.html?id=mei`) também recebeu uma atmosfera exclusiva. `thememei.mp3` acompanha a galeria em loop. Linhas móveis de projeto atravessam a tela, as evidências são tratadas como pranchas em escala 1:50, a grade técnica aparece sobre os cartões, o enquadramento reage à inspeção e um cursor de medição exibe coordenadas em tempo real. O estilo azul de arquitetura também permanece nos arquivos privados e no protocolo estrutural.

Os cartões de James e Natasha na página `personagens.html` agora exibem retratos no mesmo padrão dos cartões em destaque de Mick e Mei. James usa `img-hanson/home.png` com identificação `SUBJECT_06 // U.S. ARMY`; Natasha usa `img-nat/natstudy.png` com identificação `SUBJECT_07 // BIOINT`. As mesmas imagens também alimentam o retrato do modal de ficha completa.

Posteriormente, a grade de personagens foi uniformizada: Mick, Mei, James e Natasha deixaram de exibir fotografias diretamente nos cards. Todos os blocos agora mantêm o mesmo formato textual, e os retratos são revelados somente no modal ao clicar no card. Os atributos `data-image` continuam vinculando cada personagem à sua imagem. Os botões de arquivo secreto navegam diretamente para os dossiês sem abrir o modal por baixo.

As galerias de James e Natasha foram divididas entre dossiê público e cofre confidencial. Cada página principal exibe somente três imagens: James mantém ingresso, treinamento e promoção; Natasha mantém pesquisa documental, mural investigativo e laboratório. O restante está em `evidencias.html?id=hanson` (sete arquivos) e `evidencias.html?id=natasha` (seis arquivos), acessível pelo bloco de acesso restrito ao fim de cada dossiê. O cofre preserva temas visuais próprios para os arquivos militar e biológico. O total geral de 45 evidências não foi alterado.

### Publicação no GitHub — 19/07/2026

Esta atualização foi publicada com sucesso na branch `main` do repositório `maycon-rezende/apocalipse`. O envio foi concluído no commit `df56ddb` (`Atualiza dossies de James e Natasha`), avançando o repositório remoto de `abc1634` para `df56ddb`. Após o `push`, a branch local `main` e `origin/main` foram verificadas e estavam sincronizadas.

O pacote publicado inclui os dossiês completos de James e Natasha, seus efeitos exclusivos, cartões com retratos, novas imagens, separação das galerias públicas e confidenciais, atualização dos contadores da home e revisão deste resumo de continuidade.

### Segunda publicação no GitHub — 19/07/2026

As atualizações posteriores desta sessão também foram publicadas com sucesso na branch `main` do repositório `maycon-rezende/apocalipse`. O commit `3d5882e` (`Expande galerias e protocolos do projeto`) avançou o repositório remoto de `df56ddb` para `3d5882e`. Depois do envio, `main` e `origin/main` foram verificadas e estavam sincronizadas.

Esse pacote publicado reúne:

- uniformização dos cards de personagens, deixando os retratos para o modal de ficha rápida;
- protocolos privados e independentes para Natasha e Mei;
- bloqueio `FONTE → AMOSTRA → VERDADE` no arquivo protegido de Natasha;
- bloqueio `PLANTA → ESTRUTURA → ABRIGO` no Arquivo Estrutural Privado de Mei;
- preservação da numeração original dos registros públicos e privados da galeria de Mei;
- inclusão das imagens `proibido` da Natasha e de novos ativos ainda reservados;
- efeitos exclusivos do FBI no cofre de Mick e efeitos arquitetônicos no cofre de Mei;
- novas trilhas para James, Natasha, Mei, Ameaça e laboratório;
- remoção do passe permanente do Projeto DOOM;
- exigência da credencial em toda entrada no projeto;
- bloqueio narrativo do interior do laboratório por meio da tela “Instalação incompleta”;
- atualização do total geral para 47 evidências catalogadas;
- preservação inicial das imagens de Chris em `img-chris/` para desenvolvimento futuro.

Os novos arquivos de áudio publicados foram `themeameaca.mp3`, `themehanson.mp3`, `themelab.mp3`, `thememei.mp3` e `themenat.mp3`. Os ativos `img-nat/ensaio.png`, `img-nat/meifantasia.png`, `img-nat/proibido0.png`, `img-nat/proibido2.png`, `img-chris/chris.png` e `img-chris/chrisguitar.png` foram enviados como material reservado e ainda não possuem exibição definitiva no site.

O tema exclusivo de Hanson representa uma central de comando tático: grade militar verde-oliva, varredura horizontal, rede de comando ativa, marcações angulares na identificação, pulsos de ordem na linha do tempo, leitura operacional nos painéis e cursor quadrado de seleção com direção em graus. Ao interagir, o cursor expande sobre alvos de comando e responde ao clique como emissão de uma ordem.

## Arquivos secretos — `personagem.html`

Uma única página dinâmica lê o parâmetro da URL:

- `personagem.html?id=mick`
- `personagem.html?id=mei`

Cada arquivo apresenta:

- identificação confidencial;
- histórico recuperado;
- nota do investigador;
- linha do tempo do Dia Zero;
- localização no momento do surto;
- evidências fotográficas numeradas;
- ampliação das evidências em lightbox.

Quando uma informação ainda não foi definida na história, o texto usa “não confirmado”, “registro incompleto” ou conteúdo classificado em vez de inventar fatos.

As fotografias não são apresentadas como uma galeria tradicional. Elas aparecem como documentos e evidências anexadas ao caso. Os blocos são compactos, possuem a mesma largura e preservam a proporção original das imagens.

## Efeitos exclusivos dos personagens

### Mick Braddock

Por ser agente do FBI, o arquivo de Mick possui:

- trilha sonora exclusiva em `audio/thememick.mp3`, reproduzida em loop somente no dossiê de Mick;
- varredura verde de vigilância;
- retículo sobre a fotografia de identificação;
- indicador “SUBJECT TRACKED”;
- pulsos na linha do tempo;
- reação nas evidências ao passar o mouse;
- cursor exclusivo em formato de mira tática;
- ponto vermelho central;
- mudança da mira sobre elementos interativos;
- pulso vermelho ao clicar.

### Mei Braddock

Por ser arquiteta, o arquivo de Mei possui:

- grade técnica semelhante a uma planta arquitetônica;
- linhas horizontais e verticais de medição;
- detalhes em azul técnico.
- cursor exclusivo de desenho técnico;
- coordenadas X/Y acompanhando o movimento do mouse;
- marcações de enquadramento e escala `1:50`;
- linhas de cotagem animadas nos documentos;
- reação visual técnica sobre as evidências.

O dossiê também registra seu background: nascimento em Kyoto, educação bilíngue, influência profissional de Daniel Collins e Aiko Sato Collins, perda dos pais aos 12 e 15 anos, mudança para Seattle, convivência com William e Margaret Collins, amizade e namoro com Mick, formação em Arquitetura e fundação do Braddock Atelier aos 28 anos. Na interface ela aparece somente como **Mei Braddock**; seu nome civil não é exibido nem mesmo no campo confidencial e permanece conhecido apenas por Mick.

O sistema já aplica os temas automaticamente conforme o parâmetro `id` da URL.

## Evidências encontradas

Os arquivos individuais possuem um segundo nível de material em `evidencias.html`:

- Mick possui seis registros fotográficos disponíveis;
- Mei possui vinte registros catalogados;
- Hanson possui quatro registros cronológicos disponíveis no dossiê principal;
- cada item recebe número de evidência e código de lote;
- as imagens preservam sua proporção original;
- os registros aparecem conforme a rolagem;
- clicar em uma fotografia abre a evidência em tela cheia;
- o botão de retorno leva ao dossiê correto.

No arquivo de Mei, a terceira evidência preliminar exibida em `personagem.html` usa atualmente `img-mei/meicaseira.png`.

## Acesso restrito de Mei

Enquanto as fotografias de Mei ainda estão sendo preparadas:

- o acesso visível foi substituído por um símbolo arquitetônico discreto `⌖`;
- o símbolo abre `acesso-restrito.html`;
- a tela apresenta o setor como “obra em andamento” e “área interditada”;
- uma credencial é solicitada antes da abertura do cofre;
- a senha é comparada por hash e não aparece em texto aberto no código;
- uma tentativa incorreta exibe “Acesso negado”;
- a autorização é mantida apenas durante a sessão do navegador;
- abrir diretamente as evidências de Mei sem autorização redireciona para o portal restrito.

Esta proteção é adequada apenas para a fase atual de demonstração do site estático. Antes de uma publicação profissional, o material deverá ser liberado ou protegido por autenticação no servidor.

## Cursor geral do site

As páginas gerais usam um cursor de “terminal de sobrevivência”, enquanto os arquivos individuais preservam seus efeitos próprios.

Características:

- ponteiro angular âmbar;
- núcleo vermelho;
- pequeno rastro de interferência;
- `[ ACESSAR ]` sobre links e botões;
- `[ ANALISAR ]` sobre imagens;
- glitch rápido ao clicar;
- cursor de texto normal em campos editáveis;
- desativação automática em dispositivos de toque;
- redução das animações conforme as preferências de acessibilidade.

O cursor geral está ligado a:

- `index.html`;
- `home.html`;
- `historia.html`;
- `personagens.html`;
- `galeria.html`;
- `ameaca.html`.

Ele não é carregado em `personagem.html`, permitindo que Mick mantenha sua mira exclusiva.

## Imagens disponíveis

### Mick / Braddock

Pasta `img-bradock/`, incluindo retratos e evidências como:

- `mick.png`;
- `mick2.png`;
- `mick3.png`;
- `mick4.png`.

### Mei

Pasta `img-mei/`, incluindo:

- `mei1.png`;
- `meiurbana.png`;
- `meiurbana2.png`;
- `mellissa2.png`;
- outras variações disponíveis na mesma pasta.

## Decisões importantes

- Não transformar manualmente todas as imagens em banners.
- Preservar a proporção original dos arquivos.
- Evitar galerias convencionais nas páginas dos personagens.
- Tratar as fotos como evidências de um arquivo secreto.
- Não inventar eventos da história que ainda não foram definidos.
- Criar efeitos específicos de acordo com a personalidade ou profissão de cada personagem.
- Manter “DOOMSDAY” como nome principal da obra.
- Usar “APOCALIPSEZ” como tradução/sombra e representação visual do caos, com o Z representando o Dia Zero.

## Versionamento e GitHub

O projeto é versionado no repositório:

- `https://github.com/maycon-rezende/apocalipse.git`
- branch principal: `main`.

A partir desta atualização, as mudanças relevantes do projeto também serão registradas neste resumo e enviadas ao GitHub. Antes de cada envio, devem ser conferidos os arquivos alterados, a validade do JavaScript e os caminhos locais utilizados pelas páginas.

### Última sincronização

Em 17 de julho de 2026, o projeto foi sincronizado com a branch `main` no commit `392afe6` (`Expande arquivos narrativos e visuais do DoomsDay`). O envio incluiu:

- significado narrativo de DOOM, DAY e do Z de Dia Zero;
- composição **APOCALIPSEZ** no `index.html` e na sombra da Home;
- abertura da Home executada somente uma vez por sessão;
- novos painéis operacionais, mapa, dossiês expansíveis e retorno inteligente na Home;
- transição compartilhada de rasgos entre páginas e dossiês;
- trilha exclusiva de Mick em `audio/thememick.mp3`;
- reformulação inicial das páginas História e Ameaça;
- Galeria ampliada para todos os 41 registros de Mick e Mei;
- melhorias visuais nos cards de personagens;
- novas imagens adicionadas às pastas `img-bradock/` e `img-mei/`.

Após o envio, o commit local e `origin/main` foram conferidos e estavam sincronizados no hash `392afe6a57a27559a7d7e88c8217ee7dbd092ff2`.

### Atualização atual — 17 de julho de 2026

Esta versão também foi preparada e sincronizada com o GitHub na branch `main`. A atualização inclui:

- correção de continuidade: Elisabeth passa definitivamente a ser Mei Braddock;
- atualização dos nomes das filhas para Maya e Hanna;
- remoção das fotografias de Mei da Galeria, que será reconstruída futuramente com imagens do apocalipse e do caos;
- criação do arquivo ultrassecreto `projeto-doom.html`;
- protocolo de inicialização anterior ao acesso ao Projeto DOOM;
- puzzle com cinco fragmentos escondidos na Home, em Personagens, nos dossiês de Mick e Mei e no relatório de Ameaça;
- credencial final organizada como origem, amostra, integridade, Dia Zero e risco;
- armazenamento local do progresso e da autorização do usuário;
- tela de laboratório bloqueado com retorno aos arquivos públicos;
- mapa interativo do laboratório com seis setores e terminal de inspeção;
- áreas preparadas para futuros experimentos, documentos, gravações e registros secretos;
- correção da tela da credencial para mostrar os fragmentos recuperados em vez de losangos genéricos;
- novos arquivos compartilhados `doom-puzzle.css` e `doom-puzzle.js`.

Com esta sincronização, o resumo do projeto e o repositório GitHub voltam a representar o mesmo estado do site.

### Publicação no GitHub — 20 de julho de 2026

As atualizações recentes do site foram publicadas com sucesso na branch `main` do repositório `maycon-rezende/apocalipse`. O envio avançou o repositório de `3d5882e` para o commit `f625342` (`Expande ameacas e dossies da familia Braddock`). O commit reuniu 49 arquivos, com 310 inserções e 82 remoções.

A publicação incluiu:

- reconstrução pública de `ameaca.html` como relatório sobre comportamento e evolução dos infectados, sem revelar a origem ou o Projeto DOOM;
- transferência da origem antártica, amostra, contenção e cadeia de custódia para o arquivo secreto do projeto;
- intro de perigo em tela cheia, trilha `themeameaca.mp3`, névoa, silhuetas, visor de proximidade e cursor de rastreamento;
- painel ficcional de notícias das 72 horas anteriores ao reconhecimento do surto;
- incorporação de `img-ameaca/zumbi.jpg` como evento de aglomeração e `primeiraevidencia.avif` como encerramento selado;
- criação e aprofundamento dos dossiês de Chris Sato Braddock e Maya Sato Braddock;
- atualização dos nomes de Chris, Maya e Hanna com o sobrenome materno `Sato`;
- preservação de Mei apenas como `Mei Braddock`, mantendo os nomes civis completos dela e de Mick fora dos arquivos acessíveis;
- identidade musical de Chris com cordas, equalizador, palheta, pedaleira `CLEAN / DRIVE / ECHO` e cofre em formato de sessão privada;
- identidade de moda de Maya com lookbook, passarela, paletas editoriais e cofre em formato de closet pessoal;
- ampliação das galerias de Chris e Maya com registros pessoais, familiares e sociais;
- ampliação do protocolo censurado de Natasha, mantendo as novas imagens protegidas até a credencial correta;
- manutenção do interior do Projeto DOOM selado e da credencial obrigatória a cada nova entrada;
- inclusão das novas imagens reservadas nas pastas de Chris, Maya, Natasha, Hanson e Ameaças.

Após o `push`, `HEAD` e `origin/main` foram conferidos e apontavam para o mesmo hash completo: `f62534237e85f994b65d4270f030f5dd7f1ed37a`. A árvore de trabalho estava limpa imediatamente após a publicação. Esta anotação foi acrescentada localmente depois dessa conferência e será incluída no próximo envio ao GitHub.

### Cofre militar de James Hanson — 21 de julho de 2026

A galeria confidencial de James em `evidencias.html?id=hanson` recebeu uma identidade militar completa. O cofre agora funciona como um arquivo de inteligência visual do Exército: grade cartográfica, orientação em graus, varredura tática, marcações de alvo, identificação operacional dos registros, paleta verde-oliva e cursor de comando que reconhece cada evidência. A trilha `themehanson.mp3` também acompanha essa área.

As fotografias são desclassificadas gradualmente quando entram no campo de visão. Cada registro começa escuro, dessaturado e encoberto, sendo revelado lentamente por uma linha de varredura; os cartões entram em sequência, com atrasos progressivos, em vez de surgirem todos ao mesmo tempo. A ampliação preserva a mesma linguagem de reconhecimento militar.

### Cofre eco-investigativo de Natasha — 21 de julho de 2026

A galeria restrita de Natasha em `evidencias.html?id=natasha` ganhou uma atmosfera exclusiva que combina jornalismo investigativo, inteligência biológica e natureza. O ambiente possui rede de fontes, células orgânicas, partículas flutuantes, linhas de pauta, varredura de análise, identificação `SOURCE MATERIAL // N.B.H.`, cursor em forma de lente investigativa e a trilha `themenat.mp3`. Os cartões reagem como materiais sendo verificados e o lightbox revela as fotografias como registros em desenvolvimento.

Quatro novas imagens foram incorporadas ao conteúdo protegido: `hansinatasha.png`, `hanson.png`, `onça.png` e `proibido3.png`. Seguindo a regra definida para os novos registros de Natasha, todas permanecem censuradas até a credencial `FONTE → AMOSTRA → VERDADE`. O cofre passa a reunir 17 evidências, sendo seis registros visíveis e onze fontes protegidas.

### Ampliação dos cofres de James e da família Braddock — 21 de julho de 2026

As galerias restritas foram atualizadas com os arquivos recentes das respectivas pastas. James recebeu `cjh.jpg`, elevando seu cofre militar para oito registros. Mick recebeu `mickpraia.png`, totalizando sete evidências no arquivo do FBI. Chris passou de sete para doze registros com novas fotografias ligadas a Suyang e à rotina universitária. Maya passou de seis para dezoito registros, reunindo novas imagens de amizade, escola, irmãos, música e vida social no seu closet pessoal. As fotografias principais dos dossiês continuam separadas para evitar repetição direta entre a página pública e o cofre.

O cofre arquitetônico de Mei também foi ampliado de 20 para 24 registros. As novas imagens `mei4.png`, `bradock.png`, `bradockmei.png` e `meibradocl.png` foram classificadas como registros comuns por mostrarem trabalho, estudo e identidade familiar sem expor o nome civil secreto. O conjunto associado a `mell/mellissa` e o registro `mei0` continuam protegidos pela credencial `PLANTA → ESTRUTURA → ABRIGO`.

### Publicação no GitHub — 21 de julho de 2026

As ampliações e identidades visuais das galerias privadas foram publicadas com sucesso na branch `main` do repositório `maycon-rezende/apocalipse`. O commit `b6ef02c` (`Amplia galerias privadas dos personagens`) avançou o repositório remoto de `f625342` para `b6ef02c`.

O pacote publicado contém a reformulação militar do cofre de James, a correção da revelação gradual das fotografias, o novo cofre eco-investigativo de Natasha, a trilha exclusiva dela, quatro fontes protegidas adicionais e a ampliação dos arquivos de Mick, Chris, Maya e Mei. Foram enviados 16 arquivos, com 82 inserções, nove remoções e 14 novas imagens incorporadas às galerias.

Após o `push`, `HEAD` e `origin/main` foram conferidos e apontavam para o mesmo hash completo: `b6ef02c3e373c74166f8063dab0aaa4489438a47`. Esta anotação foi acrescentada ao resumo local depois da publicação e será incluída no próximo envio ao GitHub.

### Autorização individual das fontes de Natasha — 21 de julho de 2026

O protocolo das fotografias proibidas de Natasha deixou de autorizar o conjunto inteiro. Cada execução correta de `FONTE → AMOSTRA → VERDADE` libera somente a evidência que originou o puzzle; todas as outras permanecem censuradas e exigem suas próprias verificações. A antiga autorização global foi substituída por uma lista individual de registros autorizados na sessão.

A primeira autorização ainda mantém a fotografia fortemente desfocada e identificada como `FONTE PARCIAL`. A revelação integral depende da consulta aos quatro setores recuperados da home — História, Personagens, Ameaças e Galeria — aproveitando o sistema de exploração que o projeto já registrava. O lightbox preserva o blur e informa claramente o requisito enquanto a investigação estiver incompleta.

### Trilhas exclusivas de Chris e Maya — 21 de julho de 2026

Chris e Maya receberam trilhas próprias no mesmo sistema musical dos demais personagens. `audio/themechris.mp3` toca em loop no dossiê e no cofre musical de Chris; `audio/thememaya.mp3` acompanha o dossiê e o closet restrito de Maya. As páginas tentam iniciar a reprodução automaticamente e repetem a tentativa na primeira interação ou tecla caso o navegador bloqueie o autoplay.

### Autorização individual dos projetos de Mei — 21 de julho de 2026

O conjunto privado de Mei passou a seguir a mesma progressão individual criada para Natasha. O portal de entrada do cofre continua obrigatório, mas cada fotografia privada exige separadamente a sequência `PLANTA → ESTRUTURA → ABRIGO`; concluir um puzzle não libera os demais projetos.

O primeiro nível mostra somente uma versão fortemente desfocada, marcada como `PROJETO PARCIAL`. O cartão e o lightbox usam linguagem arquitetônica azul própria, com o aviso `PLANTA INCOMPLETA`. A imagem integral é revelada apenas após a consulta aos quatro setores recuperados da home. A autorização global antiga de Mei foi substituída por uma lista individual de projetos liberados durante a sessão.

### Reclassificação visual de Mei — 21 de julho de 2026

O card de Mei em `personagens.html` e o dossiê em `personagem.html?id=mei` passaram a usar somente retratos profissionais ligados à arquitetura e ao Braddock Atelier. O card utiliza `arquiteta2.png`; o dossiê usa a mesma imagem como capa e mantém `arquiteta1.png`, `arquiteta3.png` e `arquitetamei.png` como evidências públicas.

Os registros com shorts curtos, roupas íntimas, saias curtas ou decotes acentuados foram transferidos para o modo proibido do cofre. A galeria de Mei agora possui 29 registros: quatro projetos profissionais visíveis e 25 imagens privadas, cada uma sujeita ao desbloqueio individual, ao blur parcial e à exploração dos quatro setores. A chave individual foi atualizada para `dd_mei_private_items_v3` para impedir que autorizações antigas apontem para fotografias diferentes após a reorganização.

### Nova apresentação elegante de Mei — 22 de julho de 2026

O card e a capa do dossiê de Mei passaram a usar `elegante2.png`. As três fotografias exibidas em sua página principal agora são `elegante.png`, `elegante1.png` e `elegante2.png`, escolhidas por mostrarem a rotina profissional no Braddock Atelier, uma visita técnica à obra e sua imagem executiva. Os registros anteriores da página — `arquiteta1.png`, `arquiteta2.png`, `arquiteta3.png` e `arquitetamei.png` — permanecem no cofre como material comum, sem censura.

As imagens `elegante3.png` a `elegante6.png` foram incorporadas ao modo proibido por apresentarem um tom mais pessoal ou decotes destacados. O cofre de Mei passa a reunir 33 registros. `elegante7.png` foi encontrada na pasta, mas permaneceu fora do site porque o conjunto solicitado terminava no número 6.

### Vidas Paralelas — transformação de `galeria.html` — 22 de julho de 2026

A antiga galeria concentrada em Mick foi reconstruída como `VIDAS PARALELAS // ARQUIVO_DD`. A página agora documenta três núcleos que não possuíam qualquer ligação antes do Dia D: Braddock como núcleo civil, Hanson como núcleo operacional e Jordan como núcleo institucional. As linhas permanecem visualmente separadas e convergem somente no marcador do Dia Zero, representando o mesmo colapso atingindo vidas independentes — não um encontro prévio entre as famílias.

O arquivo reúne 13 fotografias recuperadas dos Braddock e Hanson, organizadas por família, trabalho e rotina. Cada registro possui código, integridade, pessoas identificadas, vínculo interno, período e descrição investigativa em um novo lightbox. A família Jordan possui três lacunas catalogadas para Samuel, sua esposa e seus filhos, apresentadas como material visual ainda não recuperado. A página também recebeu filtros por núcleo e categoria, contadores dinâmicos, painel de convergência e encerramento narrativo próprio.

Após a primeira montagem, a exposição foi enxugada para evitar dezenas de fotografias soltas na mesma tela. A entrada de `galeria.html` agora funciona como um diretório com apenas três grandes blocos — Braddock, Hanson e Jordan — cada um contendo uma prévia compacta. Ao selecionar um núcleo, a própria página abre em `?familia=...` e exibe exclusivamente as evidências correspondentes, com filtros internos por família, trabalho e rotina e um comando para retornar ao diretório. Os Jordan continuam acessíveis como três lacunas, sem rostos inventados.

### Novos registros elegantes de Mei — 22 de julho de 2026

As imagens `elegante7.png`, `elegante8.png`, `elegante9.png` e `elegante10.png` foram adicionadas à galeria de Mei como registros comuns. Elas não passam pelo protocolo individual, não recebem blur e podem ser abertas diretamente no lightbox. O cofre passa de 33 para 37 registros. `ajeitada.png`, por possuir outra nomenclatura, permaneceu fora até receber uma classificação específica.

## Próximos passos possíveis

### Galerias familiares Braddock e Hanson — 23 de julho de 2026

O diretório `VIDAS PARALELAS` foi aprofundado para que cada núcleo possua uma função narrativa própria. O retorno das páginas internas foi corrigido em dois níveis: o comando dentro do arquivo e o botão do menu superior agora voltam diretamente ao diretório dos três núcleos em `galeria.html`, sem redirecionar para a home ou para o topo introdutório da página.

O arquivo da Família Braddock passou a utilizar exclusivamente as imagens de `img-familyb`. As fotografias deixaram de funcionar como retratos soltos e formam uma cronologia visual da última manhã normal da família: café da manhã, saída da residência, entrada no veículo, trânsito progressivamente interrompido, helicópteros, Mick deixando o carro e a revelação do caos na avenida. A grade foi alterada para leitura horizontal por linhas — `01 | 02`, `03 | 04` e assim por diante — preservando a ordem correta também no celular. O conjunto possui 12 evidências; as antigas imagens `familiabradock.png` e `familiabradock1.png` permanecem na pasta, mas foram retiradas da página para evitar repetição.

O arquivo da Família Hanson agora utiliza as 15 imagens de `img-familyh`. Diferentemente dos Braddock, esse conjunto não representa o Dia D: trata-se de um álbum anterior ao colapso, dedicado à vida de James e Natasha como casal. Os registros incluem a chegada de James uniformizado, reencontros, cenas na residência, vida social e cafés da manhã. A página informa explicitamente que as datas são indeterminadas e que nenhuma dessas fotografias integra a cronologia do fatídico dia. Futuras imagens identificadas pelo nome ou pela legenda como pertencentes ao Dia D deverão formar uma sequência separada.

A entrada da galeria também foi atualizada com prévias extraídas das novas pastas e contadores de `12 EVIDÊNCIAS` para os Braddock e `15 EVIDÊNCIAS` para os Hanson. Os filtros sem registros são ocultados dentro de cada núcleo, e todos os arquivos continuam disponíveis no lightbox com identificação das pessoas, vínculo interno, contexto e integridade.

### Publicação no GitHub — 23 de julho de 2026

As atualizações acumuladas desde o commit `171e952` foram preparadas para publicação na branch `main` do repositório `maycon-rezende/apocalipse`. O pacote reúne a expansão recente do cofre de Mei, os ajustes locais das evidências privadas, a reconstrução de `galeria.html`, as pastas familiares `img-familyb` e `img-familyh` e os novos recursos visuais adicionados ao projeto. Esta seção integra o próprio envio para que o repositório remoto e o resumo local permaneçam sincronizados.

### Identidade `Age of Doomsday` — 24 de julho de 2026

A intro e a Home receberam a identidade ampliada `AGE OF DOOMSDAY`, preservando a estrutura original do projeto. `DOOMSDAY` continua sendo o título central e a transformação para `APOCALIPSE Z` permanece intacta; `AGE / OF` foi acrescentado acima do nome, em duas linhas. Na intro, o complemento também se transforma de forma sincronizada em `A ERA / DO`, formando ao final `A ERA DO APOCALIPSE Z`.

As letras de `AGE OF → A ERA DO` passaram a utilizar as mesmas classes, keyframes, durações, desfoque e deslocamento vertical empregados em `DOOMSDAY → APOCALIPSE Z`. `AGE` e `A ERA` usam vermelho; `OF` e `DO` usam gelo. As quatro letras de `DOOM` também receberam o tom congelado como pista visual da origem antártica do vírus, enquanto `DAY` permanece vermelho e representa o dia do colapso.

Na Home, `AGE / OF` agora se forma progressivamente antes de `DOOMSDAY`, usando o mesmo princípio de letras desfocadas que convergem para a forma final. O sangue foi reposicionado com base no retângulo real do título, passando a cair exatamente do topo das letras de `DOOMSDAY` em qualquer tamanho de tela.

### Novas rotinas Braddock e Dia D de Natasha — 24 de julho de 2026

A galeria de Vidas Paralelas passou a oferecer apenas os filtros `Família` e `Rotina`; `Todos` e `Trabalho` foram removidos. `Família` é a visualização inicial. Os registros anteriores de cada núcleo foram reunidos nessa categoria, enquanto os conjuntos adicionados nesta atualização foram isolados em `Rotina`.

O núcleo Braddock recebeu nove imagens de Mei com as filhas, armazenadas em `img-familyb` e apresentadas como momentos domésticos em família. As crianças não são individualizadas nas legendas ou metadados. A sequência principal da última manhã normal permanece preservada em `Família`. O arquivo `natashavendonoticiario.png`, embora esteja fisicamente em `img-familyb`, não foi exibido entre os Braddock por pertencer à personagem Natasha e duplicar o registro de noticiário do núcleo Hanson. O núcleo Braddock totaliza 21 evidências catalogadas.

O núcleo Hanson recebeu sete imagens que acompanham Natasha no Dia D. A sequência começa no apartamento dos pais, passa pelo mercado e pelas últimas compras, mostra seu retorno com os mantimentos e o noticiário assistido com os pais, e termina com Natasha observando pela janela o surto alcançar o bairro. Esses registros foram ordenados de `01` a `07` dentro de `Rotina`; as 15 memórias anteriores de James e Natasha permanecem em `Família`. O lightbox agora informa períodos específicos — manhã, tarde e anoitecer do Dia D — em vez de classificar todas as imagens como anteriores ao colapso. O núcleo Hanson totaliza 22 evidências.

### Publicação no GitHub — 24 de julho de 2026

As novas imagens familiares, a sequência do Dia D de Natasha, os filtros revisados e a identidade `Age of Doomsday` foram publicados na branch `main` do repositório `maycon-rezende/apocalipse`. O commit `991523d` (`Amplia rotinas familiares e identidade Age of Doomsday`) avançou o repositório remoto de `78470ba` para `991523d`. Após o envio, `HEAD` e `origin/main` apontavam para `991523d8ee0e92b427dc8eeb793a257005621a2a` e a árvore de trabalho estava limpa.

- Testar a posição do sangue em diferentes tamanhos de tela.
- Refinar o alinhamento da sombra “APOCALIPSEZ” em celulares.
- Testar visualmente as novas transições de poeira, recuperação e diretório em diferentes navegadores.
- Definir onde Mick e Mei estavam exatamente no Dia Zero.
- Criar imagens e arquivos secretos para os demais personagens.
- Revisar os personagens secundários ainda sem página própria; Hanna e Elisabeth permanecerão deliberadamente sem dossiês ou galerias individuais enquanto forem crianças.
- Revisar o tempo completo das animações de `index.html` e `home.html`.
- Fazer uma revisão final de desempenho, acessibilidade e responsividade.

### Galeria sonora e abertura de Vidas Paralelas — 25 de julho de 2026

`galeria.html` recebeu uma abertura cinematográfica intitulada `Vidas interrompidas`, com flashes de evidências, vinheta, ruído, rastreamento vermelho e acesso por clique. A trilha `resident-evil.mp3` acompanha somente essa abertura e desaparece gradualmente quando o diretório é revelado. A segunda parte usa `vidas-paralelas.mp3` enquanto o visitante escolhe entre os núcleos familiares.

Os núcleos possuem entradas próprias com o comando `INICIAR RECONSTRUÇÃO`, garantindo a autorização de áudio exigida pelos navegadores. `familym.mp3` acompanha os Braddock e `familyhanson.mp3` acompanha os Hanson. A primeira faixa testada nos Hanson foi retirada da página por não corresponder ao núcleo. O efeito `clique.mp3` confirma o acesso antes de a trilha familiar entrar em fade. `halloween.mp3`, inicialmente testada na galeria, foi transferida para `historia.html`, onde toca sem indicador visual de áudio.

### Família, Rotina e Dia D — 25 de julho de 2026

Os arquivos familiares foram reorganizados nas categorias `Família`, `Rotina` e `Dia D`. Os retratos familiares permanecem separados das cenas cotidianas e da cronologia do colapso. O núcleo Braddock passou a apresentar dois retratos de família, nove registros de Mei com as filhas, sete novos registros de Mick com Chris e a sequência completa do Dia D, do café da manhã ao caos na avenida.

O núcleo Hanson preserva as memórias de James e Natasha em `Família`. `Dia D` reúne duas linhas paralelas: Natasha no apartamento dos pais, mercado, noticiário e chegada do surto; James retornando de missão, passando pela enfermaria, apresentando-se ao comando, acompanhando os primeiros relatórios e atravessando a instalação durante a mobilização de emergência. As sequências usam códigos `N` e `J`. O arquivo `enfermaria.png` não foi catalogado por ser uma cópia binariamente idêntica de `indo-para-enfermaria.png`.

### Família Salazar — Samuel e Elena — 25 de julho de 2026

O antigo agrupamento `Pentágono` em `personagens.html` foi renomeado para `Família Salazar`. Samuel Jordan Salazar e Elena Morales Salazar receberam cards completos e páginas individuais. Samuel é Coronel do Exército dos Estados Unidos, Oficial Sênior de Planejamento Estratégico do Departamento de Defesa e integrante de uma força-tarefa internacional vinculada à ONU no Dia D. Elena é psicóloga clínica especializada em trauma, TEPT, luto, ansiedade e intervenção em crises. Sua ficha registra fluência em catalão, espanhol, inglês, italiano, francês e alemão.

A página de Samuel recebeu identidade de comando estratégico: radar, grade de coordenadas, enquadramento `COLONEL // O-6`, painéis táticos e cursor de aquisição. A página de Elena utiliza respiração visual, pulsos de estabilidade, linguagem clínica e cursor de escuta. Os backgrounds completos, a relação do casal, os três filhos e a separação da família durante o início do surto foram incorporados sem manter campos provisórios.

### Cofres restritos de Samuel e Elena — 25 de julho de 2026

`evidencias.html` passou a reconhecer `?id=samuel` e `?id=elena`. O cofre de Samuel reúne as quatro imagens disponíveis em uma interface de inteligência estratégica com radar, nós de ameaça, coordenadas dinâmicas, confirmação de alvo e decodificação do lightbox. O cofre de Elena reúne as dez imagens disponíveis em um prontuário protegido com círculos de respiração, onda de equilíbrio, cursor de memória e recuperação gradual de foco. O conjunto inclui os novos registros de Elena com seus irmãos.

As duas galerias usam revelação progressiva, respeitam `prefers-reduced-motion` e estão preparadas para receber novas imagens sem alteração estrutural.

### Correção e publicação anterior da Home — 24 de julho de 2026

A remoção manual do parágrafo `// ARQUIVO RECUPERADO // DD-01` deixou uma referência JavaScript obrigatória e interrompia a abertura da Home. As chamadas foram protegidas com optional chaining. A correção foi publicada no commit `2e48126` (`Corrige abertura da home sem cabecalho recuperado`) e o GitHub Pages foi verificado com resposta HTTP 200.

### Ampliação dos cofres Salazar — 25 de julho de 2026

O cofre estratégico de Samuel recebeu seis novas imagens — leitura, paisagem, descanso e novos retratos — e passou de quatro para dez evidências. O prontuário protegido de Elena recebeu sete novos registros e passou de dez para dezessete evidências. Toda a pasta de cada personagem foi comparada com o manifesto de `evidencias.html`; nenhuma imagem ficou fora e não há referências duplicadas.

As ampliações foram publicadas na branch `main` no commit `ebd5f83` (`Amplia cofres visuais de Samuel e Elena`). O GitHub Pages concluiu a implantação com sucesso na execução `30182170435`, usando o hash completo `ebd5f83d797e8e75a2a6127bedd2430ef7164970`.

### Investigação analógica e expansão de Vidas Paralelas — 27 de julho de 2026

`ameaca.html` foi aprofundada como uma investigação analógica conduzida de forma anônima. A página ganhou casos anteriores ao Dia D, matérias expansíveis, documentos conectáveis, fórum ficcional, central de investigação e interações que permitem ao visitante participar da apuração sem revelar de imediato que Natasha está por trás da pesquisa. A primeira evidência foi reposicionada para não cobrir a fotografia, a imagem passou a ser apresentada integralmente e o ambiente recebeu efeitos de fundo, névoa e interferência compatíveis com a trilha de ameaça.

`galeria.html` passou de arquivo fotográfico para uma videoteca de memórias familiares em estilo analog horror. A abertura identifica uma fita-mestre recuperada; cada núcleo aparece como uma fita VHS própria e as páginas internas possuem reprodutor com avanço, pausa, retrocesso, progresso, filtros e marcação individual de frames. A Família Salazar deixou o estado de sinal ausente e recebeu sua fita familiar com os registros de férias de `img-familys`.

O arquivo recebeu um modo de inspeção óptica. Uma lente móvel permite varrer cada fotografia e localizar uma instabilidade exclusiva daquele frame. As descobertas ficam salvas durante a sessão, entram em uma linha temporal fragmentada e podem ser comparadas entre Braddock, Hanson e Salazar. Frames intrusos também surgem por aproximadamente um segundo durante a reprodução; capturá-los exige reação rápida e registra contaminações entre fitas.

O Quadro de Evidências reúne automaticamente descobertas da lente e frames corrompidos. O visitante escolhe dois cartões e solicita uma correlação. O terminal diferencia vínculo interno, correlação insuficiente, janela temporal compatível, sobreposição entre fitas e repetição crítica da mesma imagem em núcleos diferentes. As conexões analisadas permanecem arquivadas na sessão.

A Fita Ø foi implementada como índice órfão. Seu puzzle somente é liberado depois de três frames corrompidos, inspeções em dois núcleos e duas correlações arquivadas. O desafio pede a identificação do frame que não pertence à sequência familiar. A reprodução correta mostra apenas um corredor de origem desconhecida, data ilegível anterior ao Dia D, perda de sinal e a mensagem de que a fita não foi encontrada com as outras. O conteúdo principal permanece inacessível para não antecipar a história. Depois da reprodução, `ORIGEM Ø // SEM PROPRIETÁRIO` entra no quadro.

A Memória Contaminada é ativada somente depois da Fita Ø. Um registro específico de cada família passa a apresentar falhas: o interior do carro dos Braddock, Natasha diante da janela e o novo pôr do sol dos Salazar. O visitante pode abrir um comparador deslizante entre versão anterior e versão atual, registrar a divergência e enviar a descoberta ao quadro de evidências.

O núcleo Braddock recebeu 21 memórias anteriores ao Dia D: seis registros da gravidez de Mei, oito fotografias de viagens de Mick e Mei — incluindo um novo retrato de inverno — e sete retratos do casal, incluindo quatro registros de um jantar. O núcleo Salazar recebeu `ferias4.png` como quinto registro da fita de férias. A legenda desse novo arquivo usa apenas `Família Salazar`, pois a quantidade de filhos mostrada visualmente precisa ser reconciliada futuramente com a ficha textual que atualmente informa três filhos.

Esta atualização reúne `ameaca.html`, `galeria.html`, `RESUMO_DO_PROJETO.md`, as novas imagens Braddock e a pasta `img-familys`. O duplicado `img-familyh/enfermaria.png` continua deliberadamente fora do catálogo e da publicação porque replica `indo-para-enfermaria.png`.

### Publicação da investigação analógica — 27 de julho de 2026

A transformação da Galeria, a expansão investigativa de Ameaças, a Memória Contaminada e os novos arquivos familiares foram publicados na branch `main` do repositório `maycon-rezende/apocalipse`. O commit `fef33f7` (`Transforma galeria em arquivo analog horror`) avançou o repositório remoto de `abc10dc` para `fef33f7`, incluindo 28 arquivos, 347 inserções, 11 remoções e 25 novas imagens familiares.

### Quatro filhos Braddock e proteção das crianças — 27 de julho de 2026

A continuidade oficial da família foi corrigida: Mick e Mei possuem quatro filhos, na ordem **Chris**, **Maya**, **Hanna** e **Elisabeth “Elisa” Sato Braddock**. Chris permanece o primogênito, Maya é a segunda filha, Hanna é a terceira e Elisa é a caçula.

Hanna e Elisa não possuem cards, páginas individuais, galerias restritas ou fotografias isoladas. Enquanto forem crianças, aparecerão somente em imagens familiares acompanhadas pelos pais ou irmãos. As legendas da Galeria deixam de identificar individualmente as crianças e usam `filhas Braddock` ou `Família Braddock`. Essa é uma regra editorial permanente do projeto para evitar exposição e impedir que a interface incentive a procura por imagens individuais das duas.

### Fita de identificação — Personagens em analog horror — 27 de julho de 2026

`personagens.html` recebeu uma abertura própria em formato de fita de reconhecimento. O terminal monta o diretório, verifica os núcleos familiares, informa que registros de menores foram ocultados e libera oito perfis autorizados. A abertura é exibida uma vez por sessão e usa o clique de acesso para iniciar `themepersona.mp3` dentro das regras de reprodução dos navegadores.

Depois da abertura, um HUD VHS permanece sobre a página com estado de gravação, contador e identificação `MINORS REDACTED`. Os dossiês recebem varredura durante a interação e, ocasionalmente, um dos oito perfis adultos ou adolescentes apresenta uma falha breve de checksum acompanhada por mensagens de integridade parcial. Essas interferências são apenas visuais e nunca criam arquivos, cards ou identidades individuais para Hanna e Elisa. Animações intensas são desativadas quando o visitante solicita movimento reduzido.

### Fitas individuais dos sujeitos — 27 de julho de 2026

`personagem.html` também passou a integrar a linguagem analog horror. Antes de cada dossiê, o sistema abre uma fita de sujeito gerada dinamicamente com nome, função, código operacional, fotografia de identificação e cor ligada à identidade visual daquele personagem. Mick, Mei, Chris, Maya, James, Natasha, Samuel e Elena mantêm seus efeitos exclusivos; a fita funciona como uma camada comum de autenticação e não substitui suas atmosferas próprias.

Cada fita é mostrada uma vez por personagem durante a sessão. Após a autenticação, o arquivo exibe HUD de gravação, contador e código do sujeito. Em intervalos discretos surgem avisos de memória incompatível, trecho removido, data sobrescrita ou arquivamento desconhecido pelo próprio personagem. As evidências fotográficas também recebem uma falha curta ao serem abertas, reforçando que são anexos recuperados e não galerias pessoais.

### Câmara oculta de Mei — 27 de julho de 2026

As seis fotografias individuais de Mei durante a gravidez foram retiradas da fita familiar Braddock e transferidas para o arquivo visual normal da personagem. A galeria familiar volta a concentrar registros do núcleo e de sua rotina conjunta.

O cofre de Mei foi dividido em arquivo comum e câmara oculta. Todas as imagens anteriormente marcadas como privadas deixaram de aparecer entre os registros normais. A entrada da câmara foi incorporada à página como um detalhe arquitetônico discreto e exige três verificações sucessivas antes de revelar o anexo não catalogado. Mesmo após a abertura, cada fotografia privada preserva sua credencial individual e o desfoque condicionado à exploração dos quatro setores. As respostas e o ponto exato de entrada não são documentados neste resumo.

### Dois modos de experiência — 27 de julho de 2026

O projeto passou a possuir uma base global para duas apresentações simultâneas. O **Arquivo Original** é o modo padrão e preserva a navegação narrativa sem obrigar o visitante a assistir às fitas, HUDs, interferências e anomalias analog horror. Na Home, o controle `ACESSAR TRANSMISSÃO CORROMPIDA` ativa conscientemente a **Experiência Analog Horror**.

A escolha é persistida no navegador e acompanha o visitante em todas as páginas por meio de `experience-mode.js` e `experience-mode.css`. Fora da Home, um controle discreto permite ativar ou desativar a transmissão. As introduções analog horror de `personagens.html`, `personagem.html` e `galeria.html` agora respeitam a preferência global; no modo original elas não bloqueiam a tela nem iniciam suas rotinas de anomalia. Essa infraestrutura será a chave para desenvolver cada nova seção nos dois modos sem duplicar páginas ou conteúdo.

As transmissões corrompidas foram preservadas como elemento compartilhado pelos dois modos. No Arquivo Original, interferências mais raras atravessam a página como vazamentos de origem desconhecida; na Experiência Analog Horror, o intervalo diminui e as mensagens se tornam mais específicas e ameaçadoras. Assim, a versão normal mantém o mistério sem assumir toda a apresentação VHS.

Na Galeria, a separação foi aprofundada por `gallery-mode.js`. O Arquivo Original remove o reprodutor familiar, os rolos, os comandos `PLAY/REW`, o relógio comparador e as identificações VHS; os núcleos voltam a funcionar como arquivos fotográficos diretos. As trilhas deixam de depender do botão de reprodução da fita: `vidas-paralelas.mp3` acompanha o diretório, `familym.mp3` acompanha os Braddock, `familyhanson.mp3` acompanha os Hanson e a trilha paralela permanece como ambiente provisório dos Salazar. O modo Analog Horror conserva integralmente a videoteca e seus controles.

O núcleo Braddock recebeu oito novos registros anteriores ao Dia D: `family.png` foi catalogado como retrato familiar, `ferias-casal.png` como memória de viagem de Mick e Mei e a sequência `mae&filha.png` até `mae&filha5.png` como rotina de Mei com uma das filhas. As legendas preservam a regra editorial de não individualizar crianças nas imagens.

Dois arquivos adicionais que estavam na pasta Hanson foram reorganizados em `img-familyb`: `mei-gravida.png` entrou como registro normal da galeria de Mei, acompanhando o conjunto de maternidade, e `passeio-bradocks.png` entrou em Família no núcleo Braddock. `img-familyh/enfermaria.png` não recebeu um segundo cartão porque seu conteúdo e hash são idênticos a `indo-para-enfermaria.png`, já catalogado como `J-02 // Enfermaria` no Dia D de James Hanson.

### Transformação cinematográfica da Home — 27 de julho de 2026

A troca entre Arquivo Original e Experiência Analog Horror deixou de ser um simples recarregamento. `home-mode.js` e `home-mode.css` introduzem uma sequência própria de invasão do sinal: rupturas horizontais, terminal de sobrescrita, progresso de sincronização, clarões e mensagens escalonadas antecedem a entrada no modo corrompido. O retorno possui uma restauração mais curta, com linguagem e cor distintas. A preferência continua persistida pelo controlador global.

Quando a Home recarrega em Analog Horror, ela recebe HUD `MIRROR FEED`, relógio de gravação, estado de transmissão sincronizada, interferências ocasionais, navegação rebatizada como setores e instabilidade no título. O comunicado presidencial conserva integralmente o pronunciamento, mas passa a exibir marcas de cópia desviada e origem não confirmada. Seções investigativas recebem uma malha técnica discreta e anotações da transmissão alternativa. O Arquivo Original não carrega esses elementos, mantendo apenas os vazamentos corrompidos globais anteriormente aprovados.

A integração também corrigiu o bloqueio da abertura original: o controlador de modos não remove mais `body.locked` enquanto o crawl da Home está em execução. O seletor permanece fora da navegação por teclado até ser revelado junto da tagline, e a abertura só é marcada como concluída depois de terminar. Em preferência de movimento reduzido, o crawl e a troca de modo usam sequências curtas, sem a espera de dezenove segundos.

### Novos registros de Mei e do casal Braddock — 28 de julho de 2026

`img-mei/mei-gravida.png` e `img-mei/poses.png` foram incorporados como registros normais da galeria de Mei. Ambos pertencem ao conjunto do chá de bebê de Chris e permanecem fora da câmara privada, seguindo a classificação já adotada para as demais fotografias de maternidade.

A sequência `img-familyb/chadebebe.png` até `chadebebe4.png` foi catalogada em Família no núcleo Braddock. Os cinco registros mostram Mick e Mei durante o chá de bebê do primogênito e foram organizados em ordem documental, com legendas que situam o evento anos antes do Dia D.

`img-familyb/casal-bradock1.png` também foi incorporado em Família como uma memória noturna de Mick e Mei durante um jantar em casa, anterior ao Dia D e independente das sequências de viagem e maternidade.

### Novos registros da rotina do casal Hanson — 28 de julho de 2026

O núcleo Hanson recebeu oito novas fotografias de James e Natasha em `Rotina`, todas anteriores ao Dia D. A sequência `casal-hanson.png`, `casal-hanson1.png`, `casal-hanson2.png`, `casal-hanson3.png`, `casal-hanso4.png`, `casal-hanson4.png`, `casal-hanson5.png` e `casal-hanson6.png` reúne uma cerimônia militar, momentos domésticos, café da manhã, viagem às montanhas, passeio pela cidade, jantar e descanso do casal.

Os novos registros usam os códigos `H-R01` a `H-R08` e permanecem separados tanto das memórias gerais de `Família` quanto das duas cronologias de `Dia D`. As oito imagens foram verificadas e são distintas. O arquivo `img-familyh/enfermaria.png` continua sem um segundo cartão por ser duplicata exata de `indo-para-enfermaria.png`.

### Capítulo 1 — novo leitor da História — 29 de julho de 2026

`historia.html` deixou de usar depoimentos e horários provisórios inventados e passou a funcionar como um leitor canônico do manuscrito em andamento. A página apresenta os três núcleos do Dia D sem misturá-los: Mick Braddock e James Hanson possuem trechos já escritos e expansíveis; Samuel Jordan Salazar permanece visível como a terceira perspectiva, porém bloqueado com o estado `EM REDAÇÃO`, sem antecipar acontecimentos do Pentágono.

A cronologia pública começa com os relatos anteriores às 05h00, acompanha Hanson no centro de controle, a corrida dos Braddock às 06h00, a ordem militar das 06h40, a lei marcial depois das 07h00 e os cinco helicópteros observados por Mei em menos de dez minutos. Oito segundos aparecem somente como um intervalo biológico censurado. A origem antártica do DOOM, o retorno dos soldados contaminados, a queda da base, o conteúdo de Samuel e os destinos dos personagens continuam protegidos como spoilers.

O Arquivo Original ganhou uma apresentação de manuscrito literário, enquanto a Experiência Analog Horror converte o mesmo conteúdo em transmissão recuperada com CRT, ruído, HUD e mensagens de corrupção. A trilha `halloween.mp3` foi preservada sem controle de áudio visível. Abas acessíveis, expansão individual dos trechos, navegação pela linha do tempo, persistência da perspectiva durante a sessão, movimento reduzido e adaptação para telas menores foram incorporados.

A revisão ortográfica do material recebido foi armazenada em `textos/Age of DOOMSDAY - Capitulo 1 - revisao.md`; o arquivo RTF original do autor não foi sobrescrito. A revisão confirma Old City, Filadélfia, como local de Suyang e registra a continuidade planejada: Samuel no Pentágono, conclusão de Hanson e retorno à perspectiva de Mick.

A nova página História, seus estilos, interações, manuscrito revisado e esta atualização do resumo foram publicados na branch `main` do repositório `maycon-rezende/apocalipse`. O commit principal da transformação é `434a2be` (`Transforma pagina Historia em leitor canonico`).

### Ameaças em dois modos e base bilíngue — 29 de julho de 2026

`ameaca.html` passou a possuir duas apresentações realmente distintas sem duplicar conteúdo ou progresso. No **Arquivo Original**, a página assume a forma de um dossiê civil de investigação, com papel escuro, tons de campo, leitura jornalística e biológica e acesso direto ao relatório. A introdução de perigo, o enquadramento VHS, o HUD, o tracking, a névoa, o medidor de proximidade, o cursor de mira e as anomalias intensas ficam exclusivos da **Experiência Analog Horror**. As transmissões corrompidas globais e mais raras continuam atravessando o modo original como vazamentos deliberados.

Os dois modos utilizam a mesma investigação, os mesmos casos, fórum, fitas, puzzles, trilha e estado salvo em `dd_threat_investigation_v1`. Alternar a experiência não reinicia descobertas nem cria duas versões divergentes da narrativa. O comportamento foi isolado por `threat-mode.js` e `threat-mode.css`, enquanto as rotinas intensas somente são iniciadas quando o modo analógico está ativo e a preferência de movimento do visitante permite.

O projeto também recebeu a primeira infraestrutura compartilhada para português e inglês. O seletor `PT // EN` foi incorporado ao controle global de experiência e funciona nas mesmas páginas, sem criar cópias `-en`. A escolha usa `dd_locale_v1`; o parâmetro `?lang=en` ou `?lang=pt-BR` possui prioridade e permite compartilhar um endereço em idioma específico. Idioma e modo são independentes, formando quatro combinações possíveis: Original/PT, Original/EN, Analog/PT e Analog/EN. A troca de idioma preserva os demais estados salvos no navegador.

`historia.html` é a primeira página integralmente internacionalizada. Navegação, metadados, introdução, perspectivas, trechos canônicos do manuscrito, cronologia, registros, estados de escrita, mensagens dinâmicas e acessibilidade possuem equivalentes em inglês. Em português, o título permanece `DIA D`, com `DIA` em fogo e o último `D` vermelho; em inglês, torna-se `D-DAY`, com `D-` em fogo e `DAY` vermelho. Códigos de arquivo, nomes próprios, IDs, respostas de puzzles e chaves de persistência não são traduzidos.

Nas páginas ainda não internacionalizadas, o seletor informa que apenas a interface global está disponível no idioma escolhido. Essa decisão permite ampliar o inglês página por página sem exibir uma tradução incompleta como se fosse integral. A estrutura atual está em `i18n/core.js`, `i18n/pt-BR.js` e `i18n/en.js`, com 186 chaves equivalentes em cada idioma.

A implementação foi validada estruturalmente e em renders locais de Ameaças nos dois modos e História em inglês. Scripts, scripts embutidos, destinos de `aria-controls`, IDs, recursos locais, chaves de tradução e blocos CSS passaram nas verificações. Estas alterações integram o pacote de publicação registrado em 1º de agosto de 2026.

### Home bilíngue e quatro combinações de experiência — 1º de agosto de 2026

`home.html` tornou-se a segunda página pública integralmente internacionalizada. A abertura, a navegação, o título, o comunicado presidencial completo, o arquivo DD-01, a cronologia do Dia Zero, o diretório de setores, a Central de Sinais, o testemunho final, mensagens dinâmicas, estados de retorno, cursores, transições e textos de acessibilidade possuem equivalentes em português e inglês.

O título em chamas preserva `APOCALIPSE Z` em português e assume `APOCALYPSE Z` em inglês. A Experiência Analog Horror também foi traduzida por completo: HUD, terminal de sincronização, identificação dos setores, marcas da transmissão desviada e avisos de integridade acompanham o idioma escolhido. Em larguras intermediárias, os nomes dos setores passam a usar versões compactas para preservar a navegação.

O parâmetro válido `?lang=` agora também atualiza `dd_locale_v1`. Assim, um endereço compartilhado em inglês ou português mantém o idioma ao navegar para outra página. A alteração não modifica códigos, puzzles, áudios, chaves narrativas nem estados salvos; Arquivo Original e Analog Horror continuam utilizando o mesmo conteúdo e progresso.

Os catálogos compartilhados foram ampliados de 186 para 391 chaves equivalentes em cada idioma. A Home foi verificada nas combinações Original/PT, Original/EN e Analog/EN, incluindo desktop, tela móvel e abertura do pronunciamento presidencial. A checagem estrutural confirmou 179 referências de tradução, 39 IDs, 17 recursos locais, sintaxe válida dos scripts e integridade dos blocos CSS.

### Abertura da Galeria no Arquivo Original — 2 de agosto de 2026

A abertura `Vidas interrompidas` voltou a aparecer também no Arquivo Original. O modo normal utiliza uma apresentação cinematográfica de memórias, com fotografia aquecida, movimento sutil e os comandos `ARQUIVO DE MEMÓRIAS // VIDAS PARALELAS` e `Abrir arquivo de memórias`. Tracking, flashes, terminologia de fita e interferências VHS continuam exclusivos da Experiência Analog Horror.

A correção removeu três bloqueios simultâneos: ocultação por CSS, remoção do elemento durante o carregamento e pausa forçada da trilha de abertura. O fundo permanece bloqueado até o visitante abrir o arquivo. Rotas internas de família e retornos com `?diretorio=1` continuam pulando a abertura, evitando repetição ao navegar. `gallery-mode.js` também deixou de criar uma segunda instância de `vidas-paralelas.mp3` no diretório, eliminando sobreposição de áudio sem alterar as trilhas próprias dos núcleos familiares.

### Primeira edição internacional — `/en-preview/` — 2 de agosto de 2026

O projeto recebeu a primeira estrutura publicável da edição internacional. O diretório `/en-preview/` é gerado automaticamente por `scripts/build-en-preview.js` a partir das páginas e catálogos compartilhados; seus HTMLs não devem ser editados manualmente. A primeira entrega contém Intro, Home e História em inglês. Setores ainda não traduzidos são encaminhados para uma tela inglesa de reconstrução, impedindo que conteúdo em português apareça no meio da experiência internacional.

As páginas geradas utilizam `data-locale-lock="en"`. Esse bloqueio tem prioridade sobre parâmetros de URL e preferências antigas do navegador, não altera o idioma salvo da edição brasileira e impede a montagem do seletor `PT // EN`. A escolha entre Arquivo Original e Analog Horror continua disponível. O preview usa `noindex,nofollow` enquanto estiver incompleto e compartilha imagens, músicas, estilos, scripts, puzzles e estados com a base principal, sem duplicar os arquivos pesados do projeto.

`index.html` foi integralmente internacionalizado. Metadados, Open Graph, Twitter, acessibilidade, depoimentos, tagline, entrada e transformação do título agora possuem chaves próprias. O português continua formando `A ERA DO APOCALIPSE Z`; o inglês preserva `AGE OF` e transforma o título em `APOCALYPSE Z`. Os catálogos passaram a possuir 407 chaves equivalentes em cada idioma.

O utilitário `scripts/qa-en-preview.js` valida paridade dos catálogos, idioma travado, proteção contra indexação, destinos internos, recursos compartilhados e referências de tradução. A primeira execução confirmou quatro páginas, 292 vínculos i18n e 60 referências locais. A validação visual cobriu Intro, Home no Arquivo Original, História móvel no Analog Horror e a tela de setor pendente. Ela também eliminou uma seta duplicada no retorno da História e reposicionou o HUD móvel para não colidir com o controle de experiência.

### Revisão de Samuel Salazar e Major Hanson — 8 de agosto de 2026

A nova versão de `Age of DOOMSDAY.rtf` foi comparada com a revisão anterior. Somente o material inédito de Samuel Salazar foi revisado nesta etapa: o registro do Pentágono entre 04h30 e 05h00, com a identificação dos ataques simultâneos e a emissão do alerta vermelho; e o bloco entre 06h30 e 07h10, com o briefing, a confirmação das mordidas, o colapso hospitalar, a recomendação de lei marcial, a retirada da Casa Branca e a evacuação do Pentágono. Ortografia, concordância, pontuação e clareza foram corrigidas sem alterar acontecimentos, horários ou a voz do autor. O RTF original não foi sobrescrito; a versão editorial permanece em `textos/Age of DOOMSDAY - Capitulo 1 - revisao.md`.

O reencontro posterior entre Salazar, Anderson e Major Hanson foi corrigido no manuscrito como um trecho isolado, acompanhado de nota sobre o contexto intermediário ainda não revisado. Ele não foi publicado na página História para evitar antecipar a convergência antes da conclusão do núcleo militar de Hanson.

`historia.html` agora apresenta as três perspectivas recebidas. Samuel deixou de ser um arquivo bloqueado e recebeu dois excertos parciais, expansão própria, cronologia intercalada e a evidência confirmada `DD-PENTAGON-0430`. O progresso passou para `3 DE 3 RECEBIDAS`, enquanto o manuscrito continua corretamente marcado como em andamento. A linha temporal registra 04h30, dois acontecimentos paralelos às 05h00, 06h30, 06h40, 07h10 e os horários dos Braddock. Os rótulos Analog Horror também reconhecem a recuperação do terceiro relógio.

James Hanson foi atualizado em todo o site de Capitão/Captain/CAPT./O-3 para Major/Major/MAJ./O-4, incluindo Home, História, diretório de personagens, dossiê, acessibilidade e cofre restrito. A legenda `Promoção a Capitão // cerimônia oficial` foi preservada por representar uma etapa anterior real de sua carreira. IDs, caminhos de imagens, chaves e códigos de personagem não foram renomeados.

O perfil de Samuel foi alinhado ao manuscrito novo: ele permanece no Pentágono de 04h30 até depois das 07h10 e segue posteriormente para a embarcação vinculada à ONU; Elena está na Espanha com os três filhos; e a lotação do Pentágono foi corrigida para Arlington, Virgínia.

Os catálogos principais mantêm paridade com 439 chaves por idioma, e o módulo de personagens mantém 170 chaves por idioma. Foram validados seis scripts externos, seis scripts embutidos, 183 vínculos de tradução da História, 20 IDs, destinos `aria-controls`, integridade dos blocos CSS e ausência de referências atuais a Capitão Hanson. O navegador visual não estava disponível nesta sessão; portanto, a inspeção final de layout permanece como verificação manual recomendada antes da próxima publicação.

### Daniel Turner e Dra. Sophie Grey — 9 de agosto de 2026

Os três rascunhos recebidos foram revisados sem sobrescrever os RTFs originais. “Deniel” foi corrigido para **Daniel**, e **Daniel Turner** foi escolhido como nome canônico: “Redfield” criava uma associação imediata com outra franquia de horror biológico, “Smith” era genérico e “Redfield Turner” excessivamente longo. Daniel passou a ser tratado como oficial de operações clandestinas da CIA. O incidente de 1997 foi preservado como registro provisório: desaparecimentos e violência em uma comunidade isolada levam à descoberta de uma empresa de fachada e a uma infiltração sob identidade falsa.

Para Sophie Grey, a **segunda versão** foi escolhida como cânone. Sophie é uma pesquisadora biomédica que trabalhou em uma instituição privada antes de sobreviver a um grave incidente e romper com ela. A primeira versão — agente da CIA, missão em Budapeste, investigação de tráfico humano e infiltração como parceira de Daniel — foi descartada sem ser fundida à nova. A versão completa classificada preserva a Dominus, o encontro com Daniel, a evacuação do complexo e o casamento; esses fatos não aparecem no dossiê público e continuam reservados para a futura revelação do Projeto DOOM.

As revisões editoriais foram salvas em `textos/Daniel Turner - revisao canonica.md` e `textos/Dra. Sophie Grey - revisao canonica.md`. A arte `img-sophie/agente-grey.png` permanece no projeto como referência da versão descartada, mas não é carregada pelo site. `img-sophie/medica-grey.png` também ficou sem referência pública porque expõe diretamente a Dominus e a inscrição Projeto Omega. Uma cópia sanitizada, `img-sophie/sophie-grey-public.png`, foi criada para o site sem logotipos, nomes de projeto, crachá legível ou texto corporativo.

`personagens.html` passou de oito para dez registros e recebeu o filtro **Registros classificados**, com os cards `ficha_10.dat` de Daniel e `ficha_11.dat` de Sophie. Os cards revelam somente a camada autorizada. `personagem.html?id=daniel` e `personagem.html?id=grey` receberam biografias, cronologias, perfis operacionais, anexos e atmosferas exclusivas: inteligência clandestina e redações para Daniel; laboratório e análise biomédica para Grey. O cofre de evidências reconhece os dois novos sujeitos e usa apenas a imagem sanitizada no arquivo de Sophie.

O diretório, os dossiês e os cofres foram ampliados em português e inglês. IDs, rotas, chaves de armazenamento, puzzles existentes e os oito personagens anteriores foram preservados. A existência da Dominus, a natureza dos experimentos, qualquer ligação com a Antártida ou com DOOM, a identidade dos responsáveis pelo ataque e o destino de Daniel e Sophie continuam classificados.

### DD-01 // Simulação de Contenção — 9 de agosto de 2026

O site recebeu seu primeiro minigame em `simulacao.html`, apresentado como um executável tático recuperado do pacote DD-01. A página usa Canvas com pixel art totalmente procedural, sem engine, biblioteca ou imagens externas. A experiência funciona como um shooter vertical de arena: o jogador precisa permanecer em movimento, administrar munição e habilidade e neutralizar três ondas formadas por errantes, corredores e brutos. Kits médicos e caixas de munição podem ser recuperados durante a partida; pontuação, combo, vitória, derrota, reinício e recorde individual completam o ciclo de aproximadamente dois a quatro minutos.

Três unidades estão disponíveis. Mick Braddock é equilibrado e usa **Foco Tático**, que acelera e perfura disparos; Mei Braddock privilegia mobilidade e sobrevivência com **Impulso Evasivo**; o Major Hanson possui a maior resistência e poder de impacto, ativando **Última Linha**. Vida, velocidade, dano, cadência, carregador, reserva, recarga e habilidade são parâmetros reais do jogo, não apenas descrições visuais.

Os controles de desktop usam WASD ou setas, Espaço, R, Shift e Esc/P. Telas sensíveis ao toque recebem direcional, tiro, recarga, habilidade e pausa com alvos de pelo menos 48 pixels. A simulação pausa ao perder foco ou ocultar a aba, preserva o comportamento padrão de botões e possui live regions, resumos acessíveis dos personagens, foco visível e suporte a movimento reduzido. Os efeitos sonoros são sintetizados com Web Audio somente após uma ação do visitante e podem ser silenciados. Apenas `dd_simulation_records_v1` e `dd_simulation_settings_v1` são armazenados localmente; nenhum dado da partida é transmitido.

O Arquivo Original apresenta um treinamento militar retrô e legível. A Experiência Analog Horror mantém exatamente as mesmas regras e dificuldade, alterando somente paleta, CRT, interferência e mensagens narrativas. Durante uma partida, as transmissões globais são temporariamente suspensas para não cobrir a arena nem interferir nos comandos.

A Home reconhece cinco setores e dez personagens. O quinto setor evoluiu para **Protocolos interativos** e a Simulação de Contenção permanece disponível como `DD-01` dentro dessa central; a navegação analógica agora a identifica como `SETOR 05 // PROTOCOLOS`. Os módulos `i18n/simulation-pt-BR.js` e `i18n/simulation-en.js` possuem 121 chaves equivalentes. Após a inclusão do segundo protocolo, `/en-preview/` passou a conter treze páginas. A auditoria global mais recente confirmou 617 vínculos i18n, 211 referências locais e 1.628 chaves combinadas, além de sintaxe válida, IDs sem duplicatas e rotas inglesas preservadas. A conexão do navegador visual não iniciou neste ambiente; permanece recomendado um playtest manual antes da próxima publicação.

#### Guia técnico — como o minigame foi construído

O minigame foi desenvolvido diretamente sobre a estrutura do site, usando apenas tecnologias nativas do navegador. Não foi instalada nenhuma engine, framework ou biblioteca de jogos. Também não foram usados sprites, imagens externas ou arquivos de áudio adicionais: personagens, infectados, projéteis, itens, cenário e efeitos são desenhados por código, enquanto os sons são sintetizados no momento da partida.

**Tecnologias utilizadas**

- HTML5 semântico para seleção de personagem, HUD, overlays, botões, instruções e regiões acessíveis;
- CSS3 com Grid, Flexbox, media queries, custom properties e `image-rendering: pixelated`;
- JavaScript puro, sem dependências;
- Canvas 2D para desenho, animação, partículas, projéteis, personagens e infectados;
- `requestAnimationFrame` para o loop principal do jogo;
- Web Audio API para tiros, impactos, recarga, habilidades, alertas, vitória e derrota;
- Pointer Events para os controles de toque;
- `localStorage` exclusivamente para recordes e preferência de áudio;
- infraestrutura i18n já existente no projeto para português e inglês;
- `experience-mode.js` e as classes globais do projeto para alternar Arquivo Original e Analog Horror;
- scripts Node.js do próprio repositório para gerar e verificar `/en-preview/`.

**Passo a passo da implementação**

1. **Definição do escopo.** O primeiro protótipo foi limitado a três personagens, três ondas e três tipos de infectados. A meta foi criar partidas de aproximadamente dois a quatro minutos, com começo, progressão e resultado completos, sem transformar o site em uma aplicação pesada.

2. **Criação da página.** `simulacao.html` recebeu uma navegação de retorno à Home, controle de áudio, título do protocolo, seleção de unidades, área de jogo, HUDs laterais, instruções, controles mobile, overlays de contagem regressiva, pausa e resultado, além de uma região invisível para avisos de leitores de tela.

3. **Montagem do visual.** `simulacao.css` criou a aparência de terminal militar retrô, os cards dos personagens, os retratos em pixel art feitos com elementos CSS, a moldura do monitor, o painel de vida e munição, os controles de toque e os layouts responsivos. O modo analógico utiliza a mesma página, acrescentando CRT, interferência, vinheta, contraste e tons vermelhos.

4. **Definição da resolução lógica.** O Canvas trabalha internamente em `320 × 480` pixels. O CSS amplia essa área para o tamanho disponível na tela, mantendo `imageSmoothingEnabled = false` e `image-rendering: pixelated`. Dessa maneira, os gráficos continuam nítidos e deliberadamente pixelados em monitores e celulares diferentes.

5. **Criação dos personagens por dados.** O objeto `CHARACTERS` centraliza vida, velocidade, dano, intervalo entre tiros, tamanho do carregador, reserva de munição, tempo de recarga, duração e espera da habilidade, além das cores de cada unidade. Isso permite balancear o jogo sem reescrever suas funções.

6. **Especialização das unidades.** Mick foi configurado como personagem equilibrado e recebeu **Foco Tático**; Mei possui menos vida, grande mobilidade e **Impulso Evasivo**; o Major Hanson é mais lento, porém possui maior vida, dano e a habilidade **Última Linha**. As diferenças modificam de fato o comportamento da partida.

7. **Construção da máquina de estados.** O motor controla os estados `select`, `countdown`, `running`, `paused` e `result`. Cada transição mostra e oculta somente os elementos necessários, direciona o foco do teclado, interrompe comandos indevidos e impede que duas partidas continuem simultaneamente.

8. **Loop principal.** `requestAnimationFrame` calcula o intervalo entre quadros, atualiza movimento, disparos, recarga, habilidades, ondas, inimigos, itens, partículas, combo e colisões e, por fim, redesenha o Canvas. O delta de tempo é limitado para evitar saltos bruscos quando o navegador sofre uma pequena interrupção.

9. **Criação dos infectados.** O objeto `ENEMY_TYPES` define errantes, corredores e brutos. Cada categoria possui vida, velocidade, dano, tamanho, valor de pontuação e cor próprios. Os infectados surgem fora da área visível e perseguem a posição atual do jogador.

10. **Sistema de ondas.** O array `WAVES` informa quantidade total, intervalo de surgimento e proporção de cada tipo de infectado. A primeira onda apresenta principalmente errantes; a segunda introduz corredores e brutos; a terceira aumenta a quantidade e a presença dos inimigos mais perigosos.

11. **Combate e colisões.** Os tiros avançam verticalmente, verificam interseção com os infectados e aplicam o dano do personagem escolhido. Contato com um inimigo reduz a vida e ativa um pequeno período de invulnerabilidade, evitando que todos os pontos de vida sejam removidos no mesmo quadro. Projéteis, partículas, inimigos derrotados e objetos que deixam a arena são removidos das listas.

12. **Itens, pontuação e combo.** Infectados podem liberar caixas de munição ou kits médicos. Abates consecutivos aumentam o combo enquanto o jogador continua acertando dentro do intervalo previsto. O resultado final e o maior recorde de cada personagem aparecem no overlay de encerramento.

13. **Áudio procedural.** A Web Audio API cria os efeitos usando osciladores, curvas de frequência, ganho e ruído sintetizado. Hanson recebe disparos mais graves, Mei sons mais rápidos e Mick um perfil intermediário. O contexto de áudio só é criado depois de um clique ou toque, respeitando as regras de reprodução automática dos navegadores.

14. **Controles de desktop.** WASD e setas movimentam; Espaço dispara; `R` recarrega; Shift ativa a habilidade; Esc ou `P` pausa. O listener ignora comandos de jogo quando o foco está em botões, links ou campos interativos, permitindo usar Espaço e Enter normalmente na interface.

15. **Controles mobile.** Pointer Events controlam o direcional e os botões de tiro, recarga e habilidade. `pointerdown`, `pointerup`, `pointercancel` e perda de captura impedem comandos presos. Todos os alvos essenciais possuem pelo menos `48 × 48` pixels, e o bloqueio de gesto ocorre apenas sobre o Canvas e os controles.

16. **Pausa segura.** A partida pausa quando o usuário pressiona o comando, muda de janela ou oculta a aba. A contagem regressiva também é cancelada e reconstruída corretamente. Durante o jogo, `body.locked` impede que as transmissões globais e o dock de experiência cubram a arena.

17. **Acessibilidade.** Os cards funcionam como um grupo de seleção por rádio, possuem resumos textuais dos atributos e aceitam navegação por setas. Vida usa `progress`, mudanças importantes são anunciadas por `aria-live`, todos os botões mantêm foco visível e `prefers-reduced-motion` desativa movimentos e flashes não essenciais.

18. **Arquivo Original e Analog Horror.** O estado vem de `window.DD_ANALOG_MODE` e das classes `original-experience` ou `analog-experience`. Apenas a apresentação é alterada; quantidade de inimigos, dano, velocidade, colisões, recordes e dificuldade permanecem idênticos nos dois modos.

19. **Internacionalização.** Textos estáticos e dinâmicos usam chaves `simulation.*`. Os módulos `simulation-pt-BR.js` e `simulation-en.js` possuem a mesma estrutura e são carregados antes de `i18n/core.js`. Assim, troca de idioma, atributos ARIA, HUD, avisos, resultados e nomes das habilidades permanecem sincronizados.

20. **Integração com a Home.** Um sexto link foi adicionado à navegação e um quinto card ao diretório DD-01. Com a criação de mais protocolos, `home-mode.js` passou a reconhecer `protocolos.html` e transforma o link em `SETOR 05 // PROTOCOLOS` quando a experiência analógica está ativa. O painel contextual, a memória de setores consultados e os contadores também foram ampliados. `simulacao.html` retorna à central, enquanto a marca Age of Doomsday continua levando à Home.

21. **Geração da edição inglesa.** `scripts/build-en-preview.js` passou a reconhecer `simulacao.html` e o módulo `simulation`. O gerador cria `en-preview/simulacao.html`, bloqueia o idioma em inglês e reescreve o retorno para `en-preview/home.html`, compartilhando os mesmos estilos, scripts e recordes da edição principal.

22. **Validação.** A sintaxe foi verificada com `node --check`; as 121 chaves do módulo foram comparadas nos dois idiomas; os 40 IDs da página foram auditados para impedir duplicatas e referências ausentes; scripts embutidos foram compilados; o gerador internacional e `scripts/qa-en-preview.js` foram executados; e `git diff --check` confirmou a integridade textual dos arquivos.

**Mapa dos arquivos do minigame**

- `simulacao.html`: estrutura, HUD, seleção, overlays, instruções e controles;
- `simulacao.css`: visual, pixel art CSS, responsividade, acessibilidade visual e modo analógico;
- `simulacao.js`: regras, loop, renderização Canvas, áudio, entrada, ondas, colisões e persistência;
- `i18n/simulation-pt-BR.js`: textos em português;
- `i18n/simulation-en.js`: textos em inglês;
- `home.html`: entrada visual e link do Setor 05;
- `home-mode.js`: identificação analógica do novo setor;
- `scripts/build-en-preview.js`: geração da página inglesa;
- `scripts/qa-en-preview.js`: auditoria da edição internacional.

**Dados preservados no navegador**

- `dd_simulation_records_v1`: melhor pontuação de Mick, Mei e Hanson;
- `dd_simulation_settings_v1`: preferência de áudio do minigame;
- `dd_experience_mode_v1`: modo Original ou Analog Horror, compartilhado com o restante do site;
- `dd_locale_v1`: idioma escolhido, compartilhado com o restante do site.

**Comandos para validar ou continuar o trabalho**

```powershell
node --check simulacao.js
node --check i18n/simulation-pt-BR.js
node --check i18n/simulation-en.js
node --check home-mode.js
node scripts/build-en-preview.js
node scripts/qa-en-preview.js
git diff --check
```

### Correção da tela preta na introdução — 9 de agosto de 2026

O GitHub Pages estava publicando todos os arquivos corretamente, mas a introdução permanecia inteiramente preta. A causa era a ausência acidental do elemento `#start-gate`: o JavaScript ainda procurava esse controle e tentava registrar seus eventos, recebia `null` e era interrompido antes de executar `runIntro()`. Como testemunhos, título e chamada de entrada começam com opacidade zero, nenhum conteúdo se tornava visível.

O controle inicial foi restaurado em `index.html` com teclado, ARIA e as traduções `intro.start` e `intro.startLabel`. A edição inglesa foi regenerada. `scripts/qa-en-preview.js` agora valida que os nove elementos essenciais da introdução existem exatamente uma vez tanto na fonte quanto no preview, impedindo que uma remoção semelhante seja publicada novamente.

### Ampliação do arquivo visual de Sophie Grey — 9 de agosto de 2026

O dossiê de Sophie Grey passou a usar três imagens na consulta principal: o retrato biomédico sanitizado e dois registros urbanos sem referências à instituição classificada. O cofre `evidencias.html?id=grey` reúne dez imagens correlacionadas, preservando o tema exclusivo de análise biomédica e mantendo o material doméstico e pessoal fora da ficha comum.

As imagens `img-sophie/agente-grey.png` e `img-sophie/medica-grey.png` continuam deliberadamente fora das páginas e da publicação. A primeira pertence à versão não canônica em que Grey seria agente; a segunda revela nomes e elementos classificados antes do momento correto da história. A capa pública permanece `img-sophie/sophie-grey-public.png`, derivada e sanitizada para não expor esses spoilers.

Ao modificar atributos dos personagens, inimigos ou ondas, editar primeiro os objetos `CHARACTERS`, `ENEMY_TYPES` e `WAVES` em `simulacao.js`. Depois, executar os comandos de validação, gerar novamente `/en-preview/` e realizar pelo menos uma partida manual com cada personagem em desktop e celular.

### Setor 05 e DD-02 // Frequência Morta — 9 de agosto de 2026

O quinto setor foi transformado em `protocolos.html`, uma central própria para experiências jogáveis e investigativas. A Home não recebeu novos links para cada minigame: o único acesso global continua sendo **Protocolos**, evitando o crescimento descontrolado da navegação. Dentro da central, `DD-01 // Simulação de Contenção` e `DD-02 // Frequência Morta` aparecem como executáveis disponíveis; `DD-03` e `DD-04` são apenas espaços bloqueados, sem títulos ou pistas que antecipem conteúdo futuro.

A central lê defensivamente os recordes `dd_simulation_records_v1` e o estado `dd_dead_frequency_v1`. Ela mostra a melhor pontuação geral e os recordes de Mick, Mei e Hanson, além do número real de etapas concluídas no DD-02. Os valores não são aceitos apenas porque o armazenamento afirma `complete: true`: frequência, ganho, fase, ordem dos fragmentos e retransmissor são normalizados e comparados às soluções. JSON quebrado, números inválidos, etapas fora de sequência e snapshots forjados retornam para um estado seguro. Os painéis são atualizados em `pageshow`, no evento `storage` e após troca de idioma.

#### Estrutura do DD-02

`frequencia-morta.html` funciona como um console investigativo sem cronômetro. O visitante pode concluir as quatro operações no próprio ritmo, e o áudio é apenas atmosférico. Cada etapa desbloqueia a próxima, salva o estado local e direciona o foco para o novo título. Tentativas incorretas liberam três níveis progressivos de dicas, sem remover pontos nem reiniciar o progresso.

1. **Sintonia primária.** O receptor cobre de `40.00` a `43.00 MHz`, com passo de `0.01`. A instrução não entrega a solução; qualidade do sinal e mensagens indicam a aproximação. A primeira dica explica o ajuste pelas setas, a segunda reduz o intervalo e a terceira informa `41.73 MHz`. A confirmação só aceita o alvo dentro da tolerância de `0.005`.

2. **Sincronia de portadora.** Um Canvas desenha simultaneamente a onda de referência e a recebida. Os controles de ganho e fase modificam o traço, uma porcentagem informa a correspondência e uma descrição textual comunica os mesmos valores para quem não enxerga ou não possui Canvas. A solução canônica é ganho `68%` e fase `126°`, com tolerâncias de dois pontos de ganho e três graus.

3. **Buffer de transmissão.** Quatro fragmentos começam na ordem `gamma → alpha → delta → beta`. Cada item possui botões próprios para mover acima ou abaixo; arrastar não é necessário. A sequência correta pode ser deduzida pelos horários `23:41:08`, `23:41:11`, `23:41:16` e `23:41:22`, resultando em `alpha → beta → gamma → delta`.

4. **Triangulação de eco.** O mapa abstrato apresenta Alexandria, Fairfax, Arlington e McLean. Cada nó informa força, atraso e número de vetores coincidentes. Arlington A-17 combina sinal de `96%`, eco de `18 ms` e os três vetores, sendo a única origem intermediária coerente. O grupo utiliza semântica de rádio, aceita clique, Tab, setas, Home e End e exige confirmação separada.

Ao final, o arquivo revela uma transmissão federal incompleta anterior ao Dia D. Ela confirma alerta vermelho e ocorrências simultâneas, mas não identifica a voz, não menciona Samuel, Dominus, Projeto Omega, Antártida ou Projeto DOOM. O resultado registra apenas que o pacote atravessou o retransmissor Arlington A-17. Dessa forma, o puzzle acrescenta atmosfera e continuidade sem entregar o responsável pela mensagem.

#### Como o DD-02 foi construído

- `frequencia-morta.html` contém missão, progresso global, quatro fieldsets sequenciais, Canvas, lista de fragmentos, mapa, resultado e live regions;
- `frequencia-morta.css` constrói receptor, dial, monitor, fragmentos, mapa, retransmissores, estados bloqueado/ativo/concluído, responsividade e aparência analógica;
- `frequencia-morta.js` controla estado, normalização, validações, dicas, Canvas, Web Audio, foco, eventos, persistência e conclusão;
- `i18n/frequency-pt-BR.js` e `i18n/frequency-en.js` possuem 124 chaves equivalentes;
- o Canvas da segunda etapa usa senoides calculadas por ganho e fase, limita o DPR a dois e redesenha após mudanças ou redimensionamento;
- a Web Audio API sintetiza portadora, estática, sucesso e erro somente depois de ação do visitante;
- Pointer Events não são necessários para resolver o puzzle: ranges, botões e radios funcionam igualmente com mouse, teclado e toque;
- `prefers-reduced-motion` remove transições não essenciais, `forced-colors` recebe ajustes e todos os alvos interativos possuem pelo menos 48 pixels;
- `window.confirm` protege o reset completo contra acionamento acidental;
- bindings `data-i18n` são removidos dos nós hidratados dinamicamente para impedir que uma troca de idioma sobrescreva seus estados calculados.

#### Estado local do DD-02

```js
{
  version: 1,
  frequency: 40.00..43.00,
  gain: 0..100,
  phase: 0..180,
  order: ["alpha", "beta", "gamma", "delta"],
  selectedRelay: null | "alexandria" | "fairfax" | "arlington" | "mclean",
  solved: [boolean, boolean, boolean, boolean],
  complete: boolean,
  attempts: [integer, integer, integer, integer],
  muted: boolean
}
```

Ao restaurar o estado, cada etapa depende da anterior e também de sua resposta real. `complete` deriva da quarta etapa validada; por isso, um estado inconsistente como `solved[3] = true` e `complete = false` reabre a triangulação em vez de ocultar o resultado ou criar um soft-lock.

#### Arquivos da central e do puzzle

- `protocolos.html`, `protocolos.css` e `protocolos.js` — central, cards, recordes e progresso;
- `i18n/protocols-pt-BR.js` e `i18n/protocols-en.js` — 47 chaves equivalentes da central;
- `frequencia-morta.html`, `frequencia-morta.css` e `frequencia-morta.js` — puzzle completo;
- `i18n/frequency-pt-BR.js` e `i18n/frequency-en.js` — tradução integral do DD-02;
- `home.html` e `home-mode.js` — acesso e identificação do Setor 05;
- `simulacao.html` — retorno atualizado para a central;
- `scripts/build-en-preview.js` e `scripts/qa-en-preview.js` — geração e auditoria das duas novas páginas inglesas.

`scripts/build-en-preview.js` agora gera treze páginas e carrega os módulos `protocols` e `frequency`. A execução de `scripts/qa-en-preview.js` confirmou 617 bindings, 211 referências locais e 1.628 chaves PT/EN combinadas. Também foram verificados sintaxe, 50 IDs obrigatórios do DD-02, 124/124 chaves, ordem solucionável dos fragmentos, tolerâncias alcançáveis, estados corrompidos, rotas inglesas e integridade textual. O backend do navegador visual permaneceu indisponível; portanto, a inspeção manual de layout e uma resolução completa em desktop e celular continuam recomendadas antes da publicação.

**Comandos de validação do Setor 05**

```powershell
node --check protocolos.js
node --check frequencia-morta.js
node --check i18n/protocols-pt-BR.js
node --check i18n/protocols-en.js
node --check i18n/frequency-pt-BR.js
node --check i18n/frequency-en.js
node scripts/build-en-preview.js
node scripts/qa-en-preview.js
git diff --check
```

### Continuidade e integração de trilhas — 16 de novembro de 2026

O arquivo secreto de Daniel agora usa `audio/themedeniel.mp3`, respeitando o mesmo padrão de trilha individual dos demais personagens. A Central do Setor 05 inicia `audio/themeprotocolo.mp3` em loop, tenta autoplay e retoma na primeira interação caso o navegador bloqueie a reprodução. Essa trilha não é carregada durante a Simulação de Contenção, que mantém seus efeitos próprios gerados pela Web Audio API.

A edição inglesa foi regenerada e sua auditoria passou: 13 páginas, 619 vínculos i18n, 212 referências locais e 1.628 chaves de tradução. A inspeção visual não pôde ser feita porque o serviço de controle do navegador expirou; por isso, a conferência visual e o teste real de reprodução continuam pendentes.

As oito imagens presentes em `img-emily/` foram preservadas localmente, mas não foram publicadas nem associadas a uma ficha: ainda não há background canônico ou confirmação do papel de Emily na história. O material poderá ser integrado quando essa definição chegar.

As imagens `img-sophie/agente-grey.png` e `img-sophie/medica-grey.png` foram identificadas no commit público anterior embora o resumo já determinasse que não deveriam ser publicadas. A retirada do estado atual do repositório não apaga as cópias existentes no histórico Git; uma remoção retroativa do histórico exigiria uma decisão separada e coordenada.

**Próximas etapas verificadas:**

- testar DD-01 com cada personagem e DD-02 no ritmo normal, em desktop e celular;
- revisar a edição inglesa página por página até não restarem avisos de interface parcialmente traduzida;
- integrar os arquivos de Emily somente após receber e confirmar seu background e a finalidade de cada imagem;
- conferir a reprodução das trilhas em navegadores com autoplay bloqueado.

### Conexão unidirecional — DoomsDay → A Era da Extinção — 17 de novembro de 2026

A home de DoomsDay apresenta um convite chamativo para **A Era da Extinção**, cerca de duas décadas após o Dia D. O primeiro clique abre `transicao-extincao.html`, uma introdução própria do DoomsDay; somente após a leitura e um segundo clique, a pessoa segue para o site externo. A mudança desta etapa limita-se ao DoomsDay e não depende de um link de retorno na Extinção.

A transição funciona em português e inglês, respeita o seletor de idioma e oferece um retorno explícito ao arquivo do Dia D. A saída externa é manual — não há redirecionamento automático. Na História, **Arquivos isolados** reúne referências a Jack Connor como mentor de Mick, Mark Connor nas lembranças militares de Hanson e à Dra. Alice Myers Connor, que ajudou Mei durante a gravidez de Chris. Os dossiês de Mick, Hanson e Mei também recebem esses fragmentos. A página Ameaça contém uma notícia interrompida sobre os Hellsings; o objeto capturado permanece sem identificação.

A validação inglesa deve incluir a nova página de transição no gerador e na verificação automatizada. A inspeção visual no navegador ainda não foi possível na sessão anterior.

### Padronização do sobrenome Braddock — 16 de novembro de 2026

O sobrenome da família passou a ser escrito **Braddock**, com dois “d”, em todo o texto visível do site em português e inglês, nos dossiês, na galeria, na simulação, nos arquivos narrativos e neste resumo. A marca foi ajustada para **Braddock Atelier**. IDs internos, chaves de tradução, seletores e caminhos de imagens como `img-bradock/` foram preservados para não quebrar rotas nem referências de mídia.

### Seletor compacto de idioma — 16 de novembro de 2026

O seletor PT-BR/EN foi transferido do canto inferior direito para junto da marca no cabeçalho, no alto à esquerda. As duas opções textuais foram substituídas por ícones SVG das bandeiras do Brasil e dos Estados Unidos e um único controle alternável: à esquerda/ligado, Português do Brasil; à direita/desligado, inglês dos EUA. A bandeira ativa recebe destaque visual, e o botão expõe seu estado por `role="switch"`, `aria-checked` e texto acessível. Na introdução, que não possui marca no cabeçalho, o controle usa um encaixe discreto no alto à esquerda.

A escolha continua sendo persistida por `DoomsdayI18n` e sincronizada com `?lang=`; o restante dos controles da experiência analógica permanece no canto inferior direito. A auditoria da edição inglesa passou novamente: 13 páginas, 619 vínculos i18n, 212 referências locais e 1.628 chaves. A prévia visual não foi confirmada porque o serviço de controle do navegador expirou neste ambiente.

### Construção inicial do laboratório do Projeto DOOM — 17 de novembro de 2026

`projeto-doom.html` começou a assumir uma identidade própria de laboratório interativo BLACK VAULT / HADES, sem criar nem alterar um segundo repositório. O puzzle de credenciais continua obrigatório; depois de resolvido, agora há uma tela de autorização e um botão explícito para entrar no laboratório. A trilha de acesso restrito continua na antecâmara, e `audio/themelab.mp3` segue associada ao interior.

O mapa agora tem seis setores interativos: Hades, amostra congelada, arquivo Dominus, observação, morfologia e série Rei/Rainha. A cronologia clicável registra 1979, 1982, 1990, 12 de agosto de 1992 e 27 de dezembro de 1993. As duas divisões e as afirmações sobre Leviathan são atribuídas ao diário de Laurence, em vez de tratadas como narração neutra. A página também apresenta um classificador ficcional de categoria 6, sem instruções laboratoriais ou procedimentos aplicáveis a patógenos reais.

Os espaços de estágios de transformação, Rei e Rainha e quadro de equipe foram criados como áreas lacradas/de desenvolvimento. Os documentos fornecidos não descrevem a morfologia dos infectados, estágios, características dos espécimes Rei/Rainha, sobrenome ou função de Erin, nem a composição completa da equipe; esses campos permanecem explicitamente pendentes para preservar o cânone e receber futuras imagens e definições do autor.

Os catálogos PT-BR e inglês foram ampliados, e `en-preview/projeto-doom.html` foi regenerada pelo build oficial. A auditoria inglesa passou com 14 páginas, 778 vínculos i18n, 227 referências locais e 1.826 chaves combinadas. A interface ainda precisa de inspeção visual em desktop e celular. As alterações permanecem locais; nenhuma publicação ao GitHub foi feita nesta etapa. As modificações pendentes preexistentes em `home.html` e o diretório não rastreado `img-emily/` foram preservados e não fazem parte desta atualização.

### Abertura cinematográfica da rede Dominium — 23 de novembro de 2026

A sequência começa com o vídeo da aproximação ao complexo Leviathan, mostra a equipe a pé em um quadro estático e segue com o clipe da equipe entrando na instalação. Os vídeos permanecem mudos para não competir com a trilha.

A trilha temporária do SoundCloud dura 2:08. Em 0:43, a chegada a Hades recebe tremor e impacto visual. Em 1:38, a música silencia e a cápsula fica em suspense; cerca de dois segundos depois, uma montagem rápida de cinco imagens mostra Laurence observando a amostra, manipulando os patógenos, iniciando a transformação, assumindo a forma híbrida e olhando para trás como criatura livre. A sequência substitui temporariamente o vídeo de transformação, que não é mais necessário para a reprodução atual e poderá ser refeito depois.

Quando a trilha retorna em 1:53, o próprio tique-taque da música acompanha o surgimento progressivo das letras de **DOMINIUM**. A trilha termina em 2:08, sem o tique-taque sintetizado separado. O título final foi reduzido e o indicador inferior “Arquivo final” removido. A primeira interação fica registrada enquanto o player carrega; quando o SoundCloud estiver pronto, a abertura inicia e reaplica volume 70. Se o provedor não responder, a sequência visual continua sem travar. A reprodução audível ainda precisa ser confirmada no navegador/celular.

As novas imagens são pré-carregadas e cruzadas com transição suave, com um leve movimento de câmera para dar sensação de vídeo e evitar intervalos de tela preta. Os estilos mantêm as proporções responsivas já usadas na abertura. A montagem inglesa foi regenerada: 19 páginas, 1.269 vínculos i18n, 386 referências locais e 2.577 chaves. `node --check` dos scripts alterados e `git diff --check` passaram. A reprodução audível ainda precisa ser confirmada em um navegador/celular real, pois a checagem local não permite ouvir a saída do dispositivo.

### Ajuste do primeiro toque no celular — 23 de novembro de 2026

O botão de início não descarta mais o toque dado enquanto o player SoundCloud ainda carrega. A intenção de iniciar fica guardada e, quando o evento `READY` chegar, a abertura começa automaticamente sem exigir um segundo toque. O botão permanece utilizável durante a preparação; se o player emitir erro ou não ficar pronto em dez segundos, a sequência visual segue sem bloqueio e identifica que o canal de áudio não conectou. O teste de som real ainda depende da confirmação no celular.

### Continuação da intro dentro do Hades — 23 de novembro de 2026

Depois do elevador, a segurança deixa de aparecer. A sequência passa do corredor de Hades para o turno científico: primeiro a equipe trabalhando (`img-dominus/equipe-lab-1.png`), depois registros da Dra. Grey com Daniel e da Dra. Grey com a Dra. Frost. A imagem ampla da equipe funciona como storyboard visual até o vídeo de trabalho do laboratório ser produzido.

Em seguida, a intro percorre a ala de testes (`img-dominus/ala-de-testes.png`) e a ala dos infectados (`img-dominus/ala-estagio-2.png`). Esta última recebe escurecimento e breves falhas de luz, respeitando a preferência por movimento reduzido. Os textos mantêm os registros incompletos e não revelam a identidade ou o propósito final das amostras.

A sequência mantém o quadro de Laurence diante da amostra por cerca de cinco segundos e termina aproximadamente 1,1 segundo antes do corte da trilha em 1:38, evitando que o avanço da última cena dispute o mesmo instante com o evento do SoundCloud. Se o player iniciar, mas atrasar os eventos de progresso, uma proteção de relógio local conduz o silêncio, o retorno em 1:53 e o encerramento em 2:08 sem alterar a faixa. Não foi necessário gerar imagens novas; foram reaproveitados arquivos já disponíveis na pasta do projeto.

A versão inglesa acompanha os novos letreiros. A validação automatizada e a checagem visual no celular ainda são necessárias; o vídeo de trabalho da equipe poderá substituir o storyboard quando estiver pronto.

### Trilha e claridade da intro da Dominium — 24 de novembro de 2026

O início da trilha foi ajustado para preservar o gesto do usuário: o botão de abertura aguarda o evento `READY` do SoundCloud e só então fica habilitado. A chamada `play()` ocorre diretamente no clique/Enter válido, em vez de guardar um toque e reproduzir mais tarde, fora do gesto — situação que pode fazer navegadores móveis bloquearem o áudio. Se o player falhar ou não iniciar, a sequência continua em modo silencioso. A saída audível ainda depende de confirmação no aparelho, pois a captura visual não comprova som físico.

A ala dos infectados agora usa `video/dominium-intro/intro-corredor-escuro.mp4`, mantendo os seis segundos da cena anterior e uma imagem de fallback (`img-dominus/ala-estagio-2.png`), sem deslocar os marcos de 1:38, 1:53 e 2:08 da música. O vídeo permanece mudo; a trilha continua sendo a única fonte de áudio.

A exposição foi elevada na abertura inteira, com atenção especial ao celular: filtros de brilho e camadas escuras foram reduzidos, inclusive no trecho final e na ala infectada, preservando o contraste de terror sem exigir brilho máximo para ler as imagens. `node --check`, `git diff --check`, o build inglês e o QA automatizado passaram. A revisão visual local foi bloqueada pelo portão de acesso por falta de sessão validada; não contornei essa proteção. A confirmação de áudio audível e aparência no telefone continua pendente de teste no aparelho.

### Setor interativo de Criogenia — 25 de novembro de 2026

O laboratório Hades recebeu um módulo próprio de **Criogenia**, acessível pela navegação principal e por um novo cartão na visão geral. A sala apresenta a câmara `D-37 / ANT-DOOM-00`, uma representação visual da amostra e três consultas interativas: inspeção visual, verificação de custódia e teste de isolamento.

As respostas do terminal foram escritas para separar fatos recuperados de lacunas narrativas. D-37, DOOM, Categoria 6 e Hades/L-04 aparecem como identificações do arquivo; temperatura, pressão, responsáveis, procedimentos, duração do armazenamento e rota completa continuam explicitamente ausentes. Os controles apenas consultam o registro e não simulam procedimentos laboratoriais reais.

Três documentos expansíveis complementam a sala: etiqueta da amostra, vínculo antártico e lacuna de custódia. O módulo é responsivo, navegável por teclado, respeita redução de movimento e possui textos equivalentes em português e inglês. A prévia inglesa de `projeto-doom.html` foi regenerada e os identificadores de cache do CSS e do JavaScript foram atualizados. Os arquivos não rastreados já existentes em `img-dominus/` e `video/dominium-intro/` foram preservados e não fazem parte desta alteração.

### Restauração da trilha correta da intro Dominium — 25 de novembro de 2026

O fallback `audio/themelab.mp3`, acrescentado por engano, foi removido. A abertura voltou a usar exclusivamente a faixa **Avengers Doomsday Special Look**, de Galactic Skull, fornecida pelo player incorporado do SoundCloud; essa é a música escolhida originalmente e sincronizada com o silêncio em 1:38, o retorno em 1:53 e o encerramento em 2:08.

O botão continua aguardando o evento `READY` do SoundCloud para que `play()` seja chamado diretamente no clique ou no Enter do usuário. A versão inglesa recebeu a mesma correção, e o endereço do JavaScript avançou para `v=8`, evitando que celulares reutilizem a implementação incorreta armazenada no cache. A saída audível ainda deve ser confirmada no aparelho, pois a faixa está hospedada fora do projeto e depende da conexão com o SoundCloud.

### Ponto de retomada — jogo da Ala dos Infectados — 1º de dezembro de 2026

O trabalho atual está concentrado em transformar a **Ala dos Infectados** em uma experiência jogável dentro de `dominium-infected.html`. A primeira versão do jogo já foi integrada e publicada nos commits `1ccb0e2` (**Implementa ala interativa de infectados**) e `fa0c024` (**Transforma ala dos infectados em jogo**). Essa base possui tela de entrada, corredor, três celas, registros visuais, escolha de célula, objetivo de exploração, arquivo visual, idioma PT/EN, HUD e fluxo de retorno para Hades. Os arquivos principais da base são `dominium-infected.html`, `dominium-infected-game.js` e `dominium-infected-game.css`.

A conversa interrompida estava avançando para a segunda camada: uma exploração 3D procedural da ala, ainda local e não publicada. O estado encontrado no checkout contém `dominium-infected-3d.js` e `dominium-infected-3d.css`, além da integração pendente em `dominium-infected.html`, `dominium-infected-game.js` e nos dicionários `i18n/dominium-pt-BR.js` e `i18n/dominium-en.js`. A exploração prevê observação central, celas 01–03, necrotério, corredor, uma ala perdida inicialmente bloqueada, terminal, diário, chave, registros recuperados e progressão da porta perdida.

Os controles planejados são **WASD/setas para caminhar**, **mouse ou toque para olhar**, **Espaço para interagir** e **J para abrir os registros**. A interface também prevê controles de movimento para celular. A montagem 3D usa Canvas e código nativo, sem engine externa. A tentativa anterior abriu a cena inicial no Edge, mas não confirmou deslocamento ao pressionar `W`; portanto, foco/captura do Canvas e movimento ainda precisam de teste real antes de declarar a exploração pronta.

#### Estado técnico deixado pela conversa interrompida

- Modificados localmente: `dominium-infected.html`, `dominium-infected-game.js`, `i18n/dominium-pt-BR.js` e `i18n/dominium-en.js`.
- Ainda não rastreados localmente para essa camada: `dominium-infected-3d.js` e `dominium-infected-3d.css`.
- Imagens de apoio já presentes incluem `img-dominus/cobaia-001-estagio-1.png` e `img-dominus/cobaia-001-progressao.png`; outros assets novos da Dominium permanecem separados até serem usados e validados.
- A integração faz carregamento tardio do módulo 3D, preserva o arquivo visual 2D como rota alternativa e permite voltar da exploração para a célula selecionada.
- Nenhuma alteração dessa camada 3D foi publicada ainda.

#### Regra de continuidade adotada

Depois de cada marco do jogo, este resumo deve receber uma anotação com: objetivo concluído, arquivos alterados, teste realizado, limitações observadas e próximo passo. Antes de qualquer commit ou publicação, o estado do resumo e do checkout deve ser conferido para que a conversa possa ser retomada mesmo se o histórico do chat falhar novamente.

#### Próximo passo seguro

Validar a experiência localmente começando pelo portão da exploração: confirmar que o Canvas recebe foco, que WASD/setas realmente deslocam o jogador, que mouse/toque alteram a visão e que o encadeamento terminal → diário → chave → ala perdida funciona. Só depois dessa validação devemos decidir o balanceamento, registrar o resultado neste arquivo e preparar a publicação dos arquivos 3D.

### Entrada e foco da exploração 3D — 2 de dezembro de 2026

A primeira correção da retomada reforçou a entrada do jogo sem mudar a progressão narrativa. O Canvas da exploração agora possui foco de teclado explícito e declara seus atalhos por `aria-keyshortcuts`. Os listeners de teclado usam captura na janela, o movimento é limpo quando a aba perde foco ou fica invisível e o Canvas recupera o foco quando o Pointer Lock é aceito. A intenção é impedir que `W`, setas ou outras teclas sejam perdidos ao entrar na simulação ou fiquem presos ao trocar de janela.

`node --check dominium-infected-3d.js`, `node --check dominium-infected-game.js` e `git diff --check` passaram. A prévia visual não foi concluída porque o serviço de navegador local ficou indisponível neste ambiente; portanto, o deslocamento ainda precisa ser confirmado manualmente antes da publicação. Nenhum arquivo 3D foi publicado neste marco.

### Ambientação e texturas procedurais da Ala dos Infectados — 3 de dezembro de 2026

A exploração 3D recebeu texturas geradas localmente por Canvas, sem baixar imagens externas: piso industrial, concreto, concreto escurecido, painéis, aço, superfície fria de necrotério, revestimento vermelho de contenção e faixas diagonais de risco. Os materiais foram associados à arquitetura existente para dar variação de rugosidade e aparência sem aumentar a lista de arquivos de mídia.

As alas também ganharam identidade visual: faixa central limpa no corredor e no posto de observação, marcações de contenção nas entradas das celas e soleiras, piso frio azul-esverdeado e armários no necrotério, e piso vermelho gasto na Ala Perdida. As faixas amarelo-avermelhadas ficaram restritas aos limiares e zonas de acesso, para preservar a leitura do espaço. Detalhes metálicos reforçam paredes e a janela de observação.

`node --check dominium-infected-3d.js`, `node --check dominium-infected-game.js` e `git diff --check` passaram. A renderização ainda precisa ser conferida visualmente no navegador; o teste de movimentação e a inspeção de desempenho em desktop e celular continuam pendentes. Esta etapa permanece local e não foi publicada no GitHub.

### Leitura visual e densidade do mapa 3D — 3 de dezembro de 2026

Após a captura enviada pelo autor, foi identificado por que o cenário parecia não ter carregado: `addFloor()` ainda colocava `GridHelper` de depuração sobre cada piso, produzindo linhas de grade típicas de uma cena provisória; ao mesmo tempo, concreto, painéis e piso tinham metalness alto sem mapa de reflexos, escurecendo quase toda a arquitetura. O vinhete do overlay também estava forte.

A grade de depuração foi removida. Os materiais agora têm rugosidade e metalness adequadas a concreto, piso, painéis e aço; luz ambiente/direcional e exposição foram ajustadas para revelar as superfícies sem tirar o clima de contenção. O corredor recebeu módulos de parede, telas, indicadores e letreiros; as celas ganharam janelas de observação e molduras; o posto central ganhou consoles laterais e travessas luminosas no teto. Poeira suspensa agora deriva sutilmente, e o overlay de CRT/escurecimento foi suavizado.

`node --check dominium-infected-3d.js`, `node --check dominium-infected-game.js` e `git diff --check` passaram. A tentativa de prévia local não chegou ao projeto porque o navegador recusou conexão ao servidor local, então a renderização desta correção ainda aguarda validação visual pelo autor no navegador. Os arquivos seguem locais e não foram publicados.

### Ala Perdida jogável — circuito auxiliar e pacote de sinal — 3 de dezembro de 2026

A etapa seguinte transformou a ramificação escura da Ala Perdida em um objetivo jogável. Depois de abrir a porta com a chave do necrotério, o jogador encontra um painel de três circuitos com a sequência indicada no próprio cenário (**02 → 01 → 03**). Acionar um circuito fora de ordem reinicia a sequência; completar a ordem restaura duas luzes frias, ativa as telas e energiza o buffer no fim do corredor.

O buffer libera um terceiro registro, descrito apenas como telemetria fragmentada, sem identidade, data ou vínculo confirmado com uma cela. O HUD e o caderno agora acompanham **03 registros**, e o objetivo progride para reativar o circuito, recuperar o pacote e concluir o setor. A sequência parcial, energia restaurada e pacote recuperado são persistidos no save local; Reiniciar Exploração limpa esses estados. A localização também permanece marcada como Ala Perdida ao avançar pelo corredor de serviço. Os novos textos estão disponíveis em português e inglês.

Validações: `node --check` passou para `dominium-infected-3d.js`, `dominium-infected-game.js` e os dois catálogos da Dominium; `git diff --check` passou. A pasta `en-preview/` existente recusou gravação (`EPERM`), então preservei seu conteúdo e rodei o gerador e a auditoria em uma pasta temporária: **22 páginas, 1.521 vínculos i18n, 457 referências locais e 2.853 chaves**, tudo aprovado; a saída temporária foi removida. O fluxo ainda precisa de teste jogável no navegador, pois a prévia local continua inacessível neste ambiente. Texturas mais realistas ficam para a etapa posterior solicitada pelo autor. Nada foi publicado no GitHub.

### Ala dos Infectados — primeira exploração da Cela 01 — 3 de dezembro de 2026

A Cela 01 agora tem uma entrada física no corredor 3D: a porta de contenção abre com interação, o estado fica salvo no navegador e a passagem leva a um interior próprio. A sala ganhou leito de observação, vidro de monitoramento, iluminação e um terminal visual. O terminal abre o minijogo já existente de reconstituição dos quatro quadros; ao sair dele, o jogador retorna diretamente à exploração 3D. A maca fornece um registro ambiental breve, sem revelar nome, origem ou cronologia e sem afirmar que os quadros pertencem a esta cela. Celas 02 e 03 seguem seladas e inalteradas.

O mapa e o HUD identificam a Cela 01 como uma área visitável, com traduções em português e inglês. A porta e a área visitada são persistidas e reiniciadas pelo comando já existente de reiniciar exploração. `node --check` passou para o módulo 3D, o controlador do jogo e os dois catálogos; `git diff --check` passou. A prévia inglesa temporária e o QA foram aprovados: **22 páginas, 1.522 vínculos i18n, 457 referências locais e 2.862 chaves**; a pasta temporária foi removida. O serviço de prévia local continua indisponível, então a navegação jogável/visual ainda aguarda conferência no navegador do autor. Alterações locais apenas; nada foi publicado no GitHub.

### Amostra 01 visível na Cela 01 — 3 de dezembro de 2026

A Cela 01 agora mostra a cobaia dentro de um compartimento de observação. Foi reutilizado o PNG recortado transparente já existente, sem criar ou substituir imagens do projeto. A aparência acompanha os quatro estágios da amostra: interagir com a cobaia avança a mesma sequência que o monitor de observação já controlava, e o estágio permanece sincronizado entre os dois pontos. Nenhum nome ou vínculo com os quadros do arquivo foi acrescentado. Trata-se de um sprite 2D dentro do cenário 3D, não de um modelo articulado.

`node --check` nos arquivos JS alterados e `git diff --check` passaram. A prévia inglesa temporária/QA passou: **22 páginas, 1.522 vínculos i18n, 457 referências locais e 2.863 chaves**; a pasta de teste foi removida. A inspeção visual no navegador continua pendente porque o serviço de prévia local não está disponível. Código e assets foram publicados no GitHub no commit `cfd7a43`, branch `main`.
