# Influência da umidade no aproveitamento energético da biomassa

Simulador didático em português do Brasil para Circuitos e Energias Renováveis.

Prof. Dr. Cleber Amorim — Departamento de Engenharia Rural e Socioeconomia — FCA/UNESP — 2026.

## Utilização

Ajuste a massa total, a umidade em base úmida, o PCI da matéria seca e a temperatura inicial. Cada controle deslizante está sincronizado com seu campo numérico. Configurações avançadas permitem alterar o calor específico e o calor latente; a temperatura de vaporização permanece fixa em 100 °C.

O gráfico principal compara a redução da matéria seca (tracejado) com o saldo após aquecer e vaporizar a água (contínuo). Os seletores permitem ocultar curvas; os gráficos oferecem zoom, consulta por ponteiro e exportação PNG. A área preenchida representa a penalidade térmica da água. A cascata parte da energia da mesma massa completamente seca e subtrai a substituição por água, o calor sensível e o calor latente.

**Modo aula:** destaca o gráfico, amplia fontes, mantém umidade e PCI acessíveis e esconde informações secundárias. Use a sequência para revelar composição, primeira curva e segunda curva. A tela cheia depende da permissão e do suporte do navegador; quando indisponível, use a opção de tela cheia do próprio navegador. Restaurar valores recupera todas as entradas iniciais.

## Modelo físico

Com massa total m em kg, U = umidade percentual / 100, PCI seco em MJ/kg e temperaturas em °C:

- m = ms + ma; ma = mU; ms = m(1 − U).
- Es = ms × PCIs.
- Qs = ma × ca × (Tv − Ti) / 1000, com ca em kJ/(kg·°C).
- QL = ma × Lv / 1000, com Lv em kJ/kg.
- Qa = Qs + QL; Edisp = Es − Qa.
- edisp = Edisp/m = PCIs − U[PCIs + ca(Tv − Ti)/1000 + Lv/1000].
- e1 = (1 − U)PCIs; e2 = edisp.
- Ucrit = PCIs/[PCIs + ca(Tv − Ti)/1000 + Lv/1000].
- Redução (%) = 100[1 − edisp/PCIs].
- Energia em kWh = energia em MJ / 3,6.

A forma y = a − bx usa x = U (fração), a = PCIs e b = PCIs + ca(Tv − Ti)/1000 + Lv/1000. O coeficiente angular é −b. No eixo em porcentagem, a inclinação por ponto percentual é −b/100. Alterar m modifica energias totais e massas, preservando energia específica e Ucrit.

Hipóteses: combustão completa; PCI da matéria seca; propriedades constantes; pressão atmosférica normal; ausência de recuperação do calor de condensação e desprezo das demais perdas térmicas. O saldo não é uma determinação normativa do PCI úmido nem o rendimento de uma caldeira. Ucrit não é um limite real de estabilidade da combustão. Saldos negativos representam déficit energético no modelo.

## Arquivos

- `index.html`: estrutura, conteúdo acadêmico e seções expansíveis.
- `style.css`: identidade visual, layout responsivo e modo aula.
- `model.js`: modelo físico puro, independente da interface.
- `app.js`: controles, indicadores, Plotly, KaTeX e sequência de apresentação.
- `vendor/`: Plotly 3.3.0, tradução pt-BR, KaTeX 0.16.25, fontes e licenças oficiais. Nenhuma CDN é necessária em execução.
- `tests/model.test.js`: testes numéricos com o executor nativo do Node.js.
- `package.json`: comandos de execução e teste, sem dependências npm.
- `.github/workflows/pages.yml`: validação automática do modelo por GitHub Actions.

## Executar e testar localmente

Na pasta do projeto, execute `python3 -m http.server 8000` e abra http://localhost:8000. Também é possível usar `npm start`. Use HTTP local, pois os módulos JavaScript não devem ser carregados diretamente por `file://`.

Com Node.js 22 ou posterior, execute `npm test`. Não é necessário `npm install`.

## Validação

Para m = 1 kg, U = 30%, PCIs = 15,7 MJ/kg, Ti = 25 °C, Tv = 100 °C, ca = 4,18 kJ/(kg·°C) e Lv = 2257 kJ/kg:

| Grandeza | Resultado |
|---|---:|
| Massa seca | 0,70 kg |
| Massa de água | 0,30 kg |
| Energia da matéria seca | 10,99 MJ |
| Calor sensível | 0,09405 MJ |
| Calor latente | 0,67710 MJ |
| Energia consumida pela água | 0,77115 MJ |
| Saldo energético | 10,21885 MJ |
| Energia específica | 10,21885 MJ/kg |
| Redução | 34,91% |
| Umidade crítica do modelo | 85,93% |

Seis testes automatizados cobrem os valores de referência, umidade nula (15,7 MJ/kg), umidade de 100% (−2,5705 MJ/kg), escala de massa, linearidade, saldo nulo e conservação de massa/energia em combinações dos extremos das entradas. Todos passaram. Na interface foram verificados campos, atualização de gráficos, restauração, configuração avançada, curvas e revelação progressiva; layout inspecionado em desktop e largura de 390 px. A solicitação de tela cheia pela automação foi recusada pelo navegador, e a alternativa prevista foi exibida; a entrada efetiva em tela cheia precisa ser conferida por clique manual no navegador utilizado em aula.

## Publicar e modificar

Para publicação simples, em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**, branch **main**, pasta **/(root)** e salve. O GitHub publica os arquivos estáticos sem servidor ou autenticação de visitantes.

O workflow incluído executa os testes a cada envio à branch main. A publicação usa o workflow gerenciado do GitHub Pages (Deploy from a branch). O teste e a publicação são verificações independentes; rode os testes localmente antes de enviar alterações.

Para futuras alterações, edite `style.css` (aparência), `app.js` (interface e gráficos) e `model.js` (cálculos e valores iniciais). Execute `npm test` e confira a interface antes de enviar alterações à branch `main`. A publicação do Pages é atualizada automaticamente após cada envio. Evite alterar o modelo físico sem atualizar também as equações, as unidades e os testes.

As bibliotecas de terceiros mantêm suas licenças em `vendor/`. Não foram acrescentadas referências científicas não fornecidas.
