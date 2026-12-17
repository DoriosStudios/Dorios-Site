---
title: Dorios’ Insight
slug: /addons/insight
description: Cómo usar el libro de configuración, ajustar el HUD y consultar información de bloques y entidades.
---

Dorios’ Insight muestra información del bloque o la entidad que estás mirando. El HUD también puede mostrar la durabilidad del equipo y estadísticas adicionales del jugador. Los menús descritos corresponden a la **versión de desarrollo 1.2.5**.

## Abrir la configuración {#settings}

<img src="/img/wiki/insight/insight_book.png" alt="Libro de configuración de Dorios’ Insight" width="64" height="64" />

El complemento te entrega el libro de configuración **Dorios' Insight Settings** la primera vez que entras en el mundo. Usa el libro o ejecuta `/utilitycraft:insightmenu` para abrir tus opciones personales. Si necesitas otro libro, combina un **pico de madera** y un **ojo de araña** en cualquier posición de la mesa de trabajo.

| Menú | Qué puedes ajustar |
| --- | --- |
| **Configuración general** | Activa el panel de objetivos, fija el alcance entre 1 y 32 bloques y el intervalo de actualización entre 1 y 40 ticks. Un intervalo corto permite ver antes los cambios de objetivo. |
| **Elementos del HUD** | Elige los indicadores de durabilidad de las manos y la armadura, las barras adicionales de armadura y saturación, los avisos de bioma y la barra de acción secundaria. El panel y los indicadores de equipo tienen ajustes independientes para móvil. |
| **Configuración de bloques** | Muestra la herramienta recomendada y su nivel, las coordenadas o el contenido de recipientes. Las máquinas compatibles también indican energía, líquidos, gas, estado de funcionamiento o nivel de overclock. |
| **Configuración de entidades** | Consulta salud, armadura, aire, efectos y domesticación. Activa los identificadores, familias, etiquetas o propiedades para distinguir objetivos concretos. |
| **Apariencia** | Ajusta la posición del panel y el tamaño del texto. Elige cómo mostrar las estadísticas de las entidades y las barras del jugador. |
| **Perfiles del HUD** | Guarda hasta tres configuraciones personales con nombre. Aplica una para recuperarla o elige el perfil predeterminado. El alcance, el intervalo y la activación general se ajustan por separado. |

## Elegir qué aparece en pantalla {#hud}

Para minar, activa la herramienta recomendada y su nivel en **Configuración de bloques** y apunta al bloque. En ese menú puedes habilitar la vista previa del contenido para revisar un contenedor compatible antes de abrirlo. Para explorar, activa el aviso de bioma en **Elementos del HUD**. Al entrar en otra zona verás su bioma y dimensión.

En **Apariencia → Barras**, elige hasta tres barras disponibles. La de experiencia siempre está disponible. La de maná requiere Dorios’ Trinkets, la de almas requiere Alylica’s Dungeons y la de locura aparece en mundos que proporcionan la puntuación `zx:insanity`. Un valor de 5,000 llena la mitad de la barra de locura.

[Receta del libro de configuración](https://github.com/DoriosStudios/Dorios-Insight/blob/751a500911817370d445a12a66e29eeb045d07cb/BP/recipes/insight_settings.json)
