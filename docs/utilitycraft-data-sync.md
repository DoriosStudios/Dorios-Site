# Atualização dos dados da wiki

## Versões publicadas

A sincronização de 17/12/2026 usa o UtilityCraft v3.6.3 (d02253eab305)
e o Ascendant Technology v0.9.4d-beta (ee59ea8d82c6). A versão exibida
acompanha os dados importados mesmo quando o contador de downloads recebe
uma versão mais recente.

## Sincronização

Na pasta website, prepare os clones uma vez e sincronize os dois projetos.

```powershell
$config = Get-Content -Raw scripts/wiki-visual-sources.config.json | ConvertFrom-Json
foreach ($p in $config.projects) {
    $dest = "../../wiki-sources/$($p.tag)/$($p.bridgeProject)"
    if (!(Test-Path -LiteralPath $dest)) {
        git clone --depth 1 --branch $p.tag $p.repository $dest
    }
}
npm run sync:wiki -- --releases-only
```

Ao atualizar uma release, altere a tag e o SHA completo do commit na configuração
e repita o procedimento. Revise as descrições nos três idiomas. Os caminhos
UTILITYCRAFT_PROJECT_PATH e ASCENDANT_TECHNOLOGY_PROJECT_PATH também aceitam
clones limpos da revisão fixada. A sincronização exige os dois clones.
Sem os clones, os geradores de build preservam os dados existentes.
A sincronização geral sem a opção --releases-only também importa outros
projetos locais. As receitas compartilhadas podem incluir integrações do Heavy Machinery.

## Dados e conteúdo

- Os manifests registram versão, revisão, alterações locais, itens, blocos,
  entidades, receitas, variantes e imagens referenciadas pelos packs.
- Os extratores mantêm a origem de cada receita, inclusive adições de extensões
  às máquinas do UtilityCraft.
- As receitas de vapor são lidas da configuração compartilhada de Steam Boiler,
  Vaporizer e do processador legado.
- A alquimia inclui preparo, amplificação e extensão das formas canônicas de
  poções. Custos de preparo são por lote de até seis frascos; melhorias mantêm
  nível, duração e forma conforme a operação. Efeitos instantâneos não recebem
  receitas de extensão. Propriedades das poções incluem a duração reduzida das
  versões prolongadas.
- Heavy Machinery combina o catálogo atual dos packs com sua documentação
  editorial. Conteúdo transferido para UtilityCraft deixa de ser listado como
  conteúdo próprio. As URLs existentes com sublinhados são preservadas.
- Nomes traduzidos são extraídos dos arquivos `pt_BR.lang` e `es_MX.lang`.
  Descrições editoriais novas recebem traduções próprias.
- Quantidades de máquinas e sistemas de energia vêm dos mesmos adaptadores
  usados nas páginas da wiki.

Registros recebidos dinamicamente de outros addons durante uma partida não são
inventados como receitas estáticas. Itens de poção com durações personalizadas
em propriedades dinâmicas seguem as regras descritas, sem representar cada
estado possível como uma receita separada.

## Verificação

```powershell
node --test scripts/wiki-editorial.test.cjs plugins/addon-wiki-routes/route-data.test.js
npm run validate:catalog
npm run validate:machine-recipes
```

O build completo usa `npm run build`. Compilações com um recorte representativo
de rotas verificam as páginas selecionadas e devem ser identificadas como tal.
