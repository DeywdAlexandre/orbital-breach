# ORBITAL BREACH

Atirador tático sci-fi 3D em **Three.js + Vite** no estilo *bridge shooter / multiplier runner*, com puzzles de ordem de operações, portões atiráveis, caixas de armamento, chefões multi-fase e controle por toque para celulares.

## Jogar Online

Acesse pelo navegador do celular ou computador:
**[https://deywdalexandre.github.io/orbital-breach/](https://deywdalexandre.github.io/orbital-breach/)**

## Controles

- **Celular / Touchscreen:** deslize o dedo horizontalmente pela tela para guiar o esquadrão entre os portões e desviar de barreiras e feixes.
- **Computador:** mova o mouse, arraste horizontalmente ou use `A` / `D` (`←` / `→`). `P` / `Esc` pausa.

## Destaques

- **6 Setores com puzzles táticos:** portões de multiplicação/divisão, portões negativos recarregáveis por disparo, corredores de sacrifício, elos duplos (`🔗 ELO`), barreiras laser destrutíveis e 6 chefões distintos.
- **Modo Infinito:** ondas e chefões escaláveis com recorde salvo localmente.
- **Hangar de Melhorias:** gaste créditos ganhos nas missões para aumentar esquadrão inicial, dano e cadência.
- **Arquitetura modular:** todo o código-fonte em `src/` é dividido em módulos curtos (`< 500` linhas por arquivo).

## Desenvolvimento Local

```bash
npm install
npm run fetch-assets   # opcional: baixa os .glb e VFX CC0 do GitHub para public/assets/
npm run dev            # servidor local de desenvolvimento
npm run build          # gera o pacote estático em dist/
```

## Créditos e Licenças

Modelos 3D e texturas de partículas CC0 1.0 listados em [CREDITS.md](./CREDITS.md).
