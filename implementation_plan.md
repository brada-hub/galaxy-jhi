# Mini-Juego Romántico: "Destapa mis sentimientos"

Vamos a transformar la carta en un pequeño juego interactivo (puzzle) muy tierno. 

## Propósito
El usuario mencionó que mover figuras al azar no tenía mucho sentido, y sugirió crear "huequitos" donde se deban colocar las figuras. Al colocar la figura correcta en su huequito, se "destapará" un mensaje bonito. Quiere que esto suceda 5 veces (5 mensajes ocultos).

## Diseño Visual
1. **La Carta Base:** El texto de la carta será más corto al principio, diciendo algo como: *"Tengo muchas cosas que decirte, pero quiero que las descubras tú misma. Arrastra cada figura a su lugar..."*
2. **Los 5 Huequitos (Slots):** Habrá 5 siluetas punteadas en el centro de la carta.
   - Silueta de Corazón 💖
   - Silueta de Osito 🧸
   - Silueta de Flor 🌸
   - Silueta de Estrella ✨
   - Silueta de Carta 💌
3. **Las 5 Figuras (Stickers):** En la parte inferior de la pantalla estarán las 5 figuras a color, listas para ser arrastradas.
4. **La Recompensa (Revelación):** Cuando Jhilda arrastre la figura correcta a su silueta, la figura se quedará fija allí y revelará un hermoso mensaje oculto justo debajo de ella.

## Mensajes Ocultos (Borrador)
- **💖 Corazón:** "Me encanta la forma en la que sonríes."
- **🧸 Osito:** "Tienes una esencia súper tierna que me fascina."
- **🌸 Flor:** "Hay una magia única en ti que ilumina todo."
- **✨ Estrella:** "Cada vez que hablamos, haces mi día más brillante."
- **💌 Carta:** "No quería dejar pasar la oportunidad de decirte lo especial que eres para mí."

## Detalles Técnicos
- Usaremos `framer-motion` (ya instalado) para el drag and drop.
- Usaremos `getBoundingClientRect()` en el evento `onDragEnd` para detectar la colisión entre el sticker y el "huequito".
- Si el usuario suelta el sticker en el lugar equivocado, este regresará suavemente a su posición original (`dragSnapToOrigin`).
- Se manejará un estado de React `unlocked = [false, false, false, false, false]` para ir revelando los mensajes uno por uno.

> [!IMPORTANT]
> **Aprobación Requerida:** 
> Revisa los 5 mensajes ocultos que he propuesto. ¿Te gustan o prefieres que los cambiemos por frases más específicas tuyas? Si te parece bien toda la idea del mini-juego, aprueba este plan y me pondré a programarlo de inmediato.
