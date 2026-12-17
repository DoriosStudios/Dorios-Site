---
title: Dorios’ Insight
slug: /addons/insight
description: Como usar o livro de configurações, ajustar o HUD e consultar informações de blocos e entidades.
---

Dorios’ Insight mostra informações sobre o bloco ou a entidade que você está olhando. O HUD também pode exibir a durabilidade dos equipamentos e estatísticas adicionais do jogador. Os menus abaixo correspondem à **versão de desenvolvimento 1.2.5**.

## Abrir as configurações {#settings}

<img src="/img/wiki/insight/insight_book.png" alt="Livro de configurações do Dorios’ Insight" width="64" height="64" />

O add-on entrega o livro de configurações **Dorios' Insight Settings** quando você entra no mundo pela primeira vez. Use o livro ou execute `/utilitycraft:insightmenu` para abrir suas opções pessoais. Se precisar de outro livro, combine uma **picareta de madeira** e um **olho de aranha** em qualquer posição na bancada.

| Menu | O que você pode ajustar |
| --- | --- |
| **Configurações gerais** | Ligue o painel de alvos, ajuste o alcance de 1 a 32 blocos e escolha o intervalo de atualização de 1 a 40 ticks. Um intervalo menor faz o painel responder mais rápido à mudança de alvo. |
| **Elementos do HUD** | Escolha os indicadores de durabilidade de cada mão e da armadura, as barras extras de armadura e saturação, o aviso de bioma e a barra de ação secundária. O painel de alvos e os indicadores de equipamento têm layouts móveis independentes. |
| **Configurações de blocos** | Mostre ferramenta e nível indicados, coordenadas e conteúdo de recipientes. Máquinas compatíveis também informam energia, fluidos, gás, estado de operação ou nível de overclock. |
| **Configurações de entidades** | Consulte vida, armadura, fôlego, efeitos e domesticação. Ative identificadores, famílias, tags ou propriedades para distinguir alvos específicos. |
| **Aparência** | Ajuste a posição do painel e o tamanho do texto, escolha como exibir as estatísticas das entidades e configure as barras do jogador. |
| **Perfis de HUD** | Salve até três layouts pessoais com nome. Aplique um perfil para recuperá-lo ou selecione o padrão. O alcance, o intervalo e a ativação geral têm ajustes próprios. |

## Escolher o que aparece na tela {#hud}

Para minerar, ative a ferramenta e o nível indicados em **Configurações de blocos** e mire no bloco. Nesse mesmo menu, ative a prévia de recipientes para consultar um armazenamento compatível antes de abri-lo. Para explorar, ligue o aviso de bioma em **Elementos do HUD**. Ao entrar em uma nova área, o aviso mostra o bioma e a dimensão.

Em **Aparência → Barras**, selecione até três barras disponíveis. A de XP está sempre disponível. A de mana depende do Dorios’ Trinkets, a de almas depende do Alylica’s Dungeons e a de insanidade aparece em mundos que fornecem a pontuação `zx:insanity`. Uma pontuação de 5.000 preenche metade da barra de insanidade.

[Receita do livro de configurações](https://github.com/DoriosStudios/Dorios-Insight/blob/751a500911817370d445a12a66e29eeb045d07cb/BP/recipes/insight_settings.json)
