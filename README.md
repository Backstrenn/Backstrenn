<img src="img/topo.svg" width="100%" alt="Hian Moreira">

Engenharia reversa de binários. Abro o arquivo, entendo a regra e escrevo a ferramenta que faltava.

<br>

<img src="img/acha-chassi.svg" width="100%" alt="Acha Chassi">

Lê o `.bin` e encontra o chassi, com a montadora, o grau de confiança e o endereço em hexadecimal. Roda no navegador e nada sai do computador.

`Python` `JavaScript`

<br>

<img src="img/vin-lock.svg" width="100%" alt="VIN Lock">

Editor de trava de chassi para Windows. Reconhece o veículo ao abrir, confere a assinatura antes de gravar e recusa o que não conhece sem alterar um byte.

`Python` `JavaScript`

<br>

<img src="img/bin2xdf.svg" width="100%" alt="BIN2XDF">

Entra o binário, sai o XDF pronto para o TunerPro. Acha os mapas pelos eixos e pela assinatura, direto no navegador.

`JavaScript`

<br>

<img src="img/sumi-player.svg" width="100%" alt="Sumi Player">

Player de anime com realce de imagem em tempo real sobre o mpv: 10 shaders próprios somados às redes do [Anime4K](https://github.com/bloc97/Anime4K).

`GLSL` `Lua` `PowerShell` `C#`

<br>

<img src="img/cofre.svg" width="100%" alt="Cofre de arquivos">

Nuvem própria, sem framework: upload em partes que continua de onde parou, níveis de acesso, lixeira e backup automático.

`PHP` `JavaScript`

<br>

<img src="img/tecnologias.svg" width="100%" alt="Tecnologias: JavaScript, TypeScript, React Native, PHP, Firebase, Python, GLSL, Lua, PowerShell e C#">

<img src="img/linha-do-tempo.svg" width="100%" alt="Linha do tempo. 2024: sistema de tarefas, folha de pagamento em Java, painel de guias, lista de tarefas, site responsivo, gerenciador de orçamento, Estoque Fácil e site institucional. 2025: app mobile, protótipo de jogo em Godot, análise da Netflix com Hadoop, WhipApp e automação por Wi-Fi com Arduino. 2026: Acha Chassi, Cofre de arquivos, Sumi Player, VIN Lock e BIN2XDF.">

<details>
<summary><code>$ cat mensagem.hex</code></summary>

```text
6e 61 6f 20 65 78 69 73 74 65 20 6d 61 67 69 63
61 2c 20 73 6f 20 62 79 74 65 20 71 75 65 20 6e
69 6e 67 75 65 6d 20 6c 65 75 20 61 69 6e 64 61
2e 20 6d 65 20 63 68 61 6d 61 3a 20 40 68 69 61
6e 6d 6f 72 65 69 72 61 6d 61 72 71 75 65 73
```

`xxd -r -p mensagem.hex`

</details>
