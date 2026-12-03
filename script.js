/* =====================================================
   ELEMENTOS
===================================================== */

const inicio = document.getElementById("inicio");
const libro = document.getElementById("libro");
const pagina = document.getElementById("pagina");

const abrirLibro = document.getElementById("abrirLibro");
const cerrarLibro = document.getElementById("cerrarLibro");
const volverInicio = document.getElementById("volverInicio");

const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");

const numeroPagina = document.getElementById("numeroPagina");

const botonMenu = document.getElementById("botonMenu");
const biblioteca = document.getElementById("biblioteca");
const cerrarBiblioteca = document.getElementById("cerrarBiblioteca");
const listaBiblioteca = document.getElementById("listaBiblioteca");
const listaFavoritos = document.getElementById("listaFavoritos");
const favoritoActual = document.getElementById("favoritoActual");
const pantallaCompleta = document.getElementById("pantallaCompleta");


/* =====================================================
   CONTENIDO DEL LIBRO
===================================================== */

const paginas = [

    /* ============================
       PORTADA DEL CAPÍTULO 1
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo I",
        titulo: "Fe y esperanza",
        descripcion:
            "Reflexiones sobre los nuevos comienzos, la esperanza y la fuerza para continuar."
    },

    {
        tipo: "reflexion",
        titulo: "Una nueva oportunidad",
        texto: `
            Dios siempre te da otra oportunidad. Cuando menos lo esperas,
            la vida te regala una nueva oportunidad para ser feliz, para
            empezar de nuevo y para corregir lo que salió mal.
            No te rindas, porque lo que para ti parece el fin,
            para Dios puede ser un nuevo comienzo.
        `
    },


    /* ============================
       CAPÍTULO 2
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo II",
        titulo: "Valor propio",
        descripcion:
            "Aprender a reconocer el valor que existe dentro de nosotros."
    },

    {
        tipo: "reflexion",
        titulo: "Tu verdadero valor",
        texto: `
            Tu valor no está en lo que muestras, sino en lo que eres.
            No te midas por lo que tienes, sino por lo que llevas dentro.
            Tu verdadero valor no lo decide tu ropa, tu dinero o tus logros,
            sino tu esencia, tu bondad y tu corazón.
        `
    },


    /* ============================
       CAPÍTULO 3
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo III",
        titulo: "Relaciones y entorno",
        descripcion:
            "Sobre las personas que nos rodean, sus intenciones y nuestros límites."
    },

    {
        tipo: "reflexion",
        titulo: "Cuando tu crecimiento incomoda",
        texto: `
            No todos los que te aman quieren que progreses. Algunos te quieren,
            pero no quieren que seas más que ellos. Hay personas que te quieren bien,
            pero no soportan verte crecer. Cuidado con quién compartes tus sueños,
            porque algunos sonríen contigo pero no celebran tus victorias.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La envidia no detiene tu camino",
        texto: `
            El odio de los falsos es la prueba de que vas por el camino correcto.
            Cuando los que no te conocen te juzgan, y los que se dicen amigos te
            envidian, no es fracaso: es señal de que estás avanzando.
            Quien no brilla, siempre querrá apagar la luz de los demás.
        `
    },

    {
        tipo: "reflexion",
        titulo: "No necesitas explicarte",
        texto: `
            No le des explicaciones a quien ya decidió juzgarte.
            Quien juzga sin escuchar, no busca la verdad, busca confirmar su prejuicio.
            No pierdas tu tiempo defendiéndote de quienes ya se hicieron una idea
            de ti antes de conocerte. Tu silencio vale más que mil palabras
            para quien no quiere entender.
        `
    },


    /* ============================
       CAPÍTULO 4
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo IV",
        titulo: "Generosidad y nobleza",
        descripcion:
            "El valor de ayudar, compartir y entregar nuestro tiempo."
    },

    {
        tipo: "reflexion",
        titulo: "La constancia del bien",
        texto: `
            Ayudar una vez es generosidad. Ayudar siempre, es nobleza.
            Cualquiera puede dar una moneda una sola vez. Pero quien ayuda
            sin esperar nada a cambio, una y otra vez, demuestra un alma
            grande y un corazón noble. La constancia en el bien es la virtud
            más rara y valiosa.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El regalo más valioso",
        texto: `
            El regalo más caro no cuesta dinero: es el tiempo de alguien.
            Porque el tiempo es algo que nunca se recupera. Cuando alguien
            te regala su tiempo, te está dando una parte de su vida que jamás
            podrá recuperar. Valora a quien te da su tiempo, porque te está
            dando lo más valioso que tiene.
        `
    },


    /* ============================
       CAPÍTULO 5
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo V",
        titulo: "Propósito y libertad",
        descripcion:
            "Vivir de acuerdo con nuestros propios principios y aprender a poner límites."
    },

    {
        tipo: "reflexion",
        titulo: "Tu propio propósito",
        texto: `
            El problema es que crees que has venido al mundo para complacer
            a los demás. Y no es así: viniste para cumplir tu propósito,
            no las expectativas de otros.

            Vives para ti, no para lo que otros quieren que seas.
            No pidas permiso para brillar, ni perdón por ser tú.
            La mayor traición a ti mismo es vivir la vida que otros
            eligieron para ti.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Aprender a decir no",
        texto: `
            Si no sabes decir NO, tu SÍ no vale nada. Porque cuando no tienes
            límites, nadie respeta tu espacio, tu tiempo ni tu voluntad.
            Aprender a decir NO es el primer paso para ser libre.
            Quien acepta todo sin querer, se convierte en esclavo de los
            deseos de los demás.
        `
    },


    /* ============================
       CAPÍTULO 6
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo VI",
        titulo: "Pensamiento crítico",
        descripcion:
            "Pensar por nosotros mismos en un mundo lleno de información."
    },

    {
        tipo: "reflexion",
        titulo: "Pensar antes de creer",
        texto: `
            En un mundo lleno de ruido, la verdadera riqueza no es tener
            información, es saber distinguir la información de la desinformación.
            Cualquiera puede repetir lo que escuchó. Pocos saben pensar por sí mismos.

            No creas todo lo que oyes: investiga, reflexiona, verifica.
            La mentira viaja rápido, pero la verdad llega firme.
        `
    },


    /* ============================
       CAPÍTULO 7
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo VII",
        titulo: "Amor y emociones",
        descripcion:
            "Reflexiones sobre el amor, el miedo a perder y la verdadera compañía."
    },

    {
        tipo: "reflexion",
        titulo: "El miedo a perder",
        texto: `
            El amor verdadero tiene miedo de perder, porque valora lo que tiene.
            Y así como mi gato teme quedarse solo, nosotros también tememos perder
            a quienes dan sentido a nuestra vida.

            El miedo a perder no es debilidad: es señal de que amas con el alma.
            Quien nada teme, nada ama. Y quien ama, siempre lleva en el pecho
            el temor de quedarse solo.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El amor que permanece",
        texto: `
            El amor que depende de que todo vaya bien, no es amor: es conveniencia.
            El verdadero amor no se rompe cuando llegan las tormentas,
            sino que se fortalece.

            Quien te ama solo cuando todo es perfecto, no te ama a ti:
            ama la comodidad. El amor real es el que se queda cuando cae todo,
            y en lugar de culpar, sostiene.
        `
    },


    /* ============================
       CAPÍTULO 8
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo VIII",
        titulo: "Fortaleza y resiliencia",
        descripcion:
            "Caer, aprender, levantarse y proteger aquello que realmente importa."
    },

    {
        tipo: "reflexion",
        titulo: "Cuida lo que tendrás mañana",
        texto: `
            La vejez cobra la cuenta. Lo que no cuidaste cuando eras joven,
            te cobra con creces cuando envejeces. El cuerpo, la salud y el
            tiempo no perdonan.

            Si gastas tu juventud sin cuidado, la vejez te lo recordará cada día.
            Cuida hoy lo que quieres tener mañana.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El poder del silencio",
        texto: `
            La persona más peligrosa en una sala no es la que grita,
            ni la que amenaza. Es la que calla, observa y calcula.

            Quien grita pierde el control. Quien calla lo tiene todo planeado.
            No temas al que levanta la voz, teme al que observa sin decir
            una palabra.
        `
    },

    {
        tipo: "reflexion",
        titulo: "No entregues tu paz",
        texto: `
            Si alguien te provoca, recuerda: no te puede ofender quien no te importa.
            Tu ira nace de darle importancia a quien no la merece.

            Nadie puede hacerte sentir mal sin tu permiso. Si te enojas,
            es porque le diste poder sobre ti. Mantén la calma:
            la indiferencia es la mejor respuesta.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Bondad con límites",
        texto: `
            ¿Eres demasiado bueno? Cuidado. La bondad sin límites se convierte
            en debilidad, y la debilidad invita a que te aprovechen.

            No seas malo, pero tampoco seas ingenuo. Sé bueno, pero pon límites.
            Quien todo lo permite, al final pierde todo. La nobleza no significa
            dejar que te pasen por encima.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Aléjate de quien te resta",
        texto: `
            No te acerques a un tonto por ningún lado, porque donde menos
            lo esperes, te arrastra hacia abajo. La necedad es contagiosa.

            Quien no piensa, no reflexiona y no aprende, no puede ayudarte
            a crecer. Aléjate de quien no aporta, porque te resta.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Todavía puedes",
        texto: `
            El error más grande no es fallar. El error más grande es creer
            que no puedes.

            Una vez que te convences de que no eres capaz, dejas de intentarlo.
            Fallar es parte del camino. Rendirse antes de empezar es el verdadero
            fracaso.

            Nunca te digas "no puedo". Di: "aún no puedo, pero lo lograré".
        `
    },

    {
        tipo: "reflexion",
        titulo: "Levántate",
        texto: `
            Levántate. No importa cuántas veces caigas, ni cuánto te duela.

            Lo que define tu vida no es cuántas veces te caes,
            sino cuántas veces te levantas con más fuerza.

            El fracaso no es caer, es quedarse en el suelo.
            La caída es parte del camino, no el final.
        `
    },


    /* ============================
       CAPÍTULO 9
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo IX",
        titulo: "Sabiduría de los filósofos",
        descripcion:
            "Pensamientos atribuidos a grandes pensadores sobre la vida, el carácter y el sentido."
    },

    {
        tipo: "reflexion",
        titulo: "Nietzsche — Propósito y sentido",
        texto: `
            Nietzsche lo descubrió: no buscas felicidad. Buscas poder,
            propósito y sentido.

            La felicidad es solo el efecto secundario de sentir que avanzas.
            No persigas la felicidad directamente: se escapa.

            Persigue metas, supera retos, vive con propósito.
            Y cuando menos lo esperes, la felicidad vendrá sola.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Nietzsche — Ser diferente",
        texto: `
            Nietzsche criticó a quienes buscan la seguridad a costa de su libertad.

            Decía: el hombre que no se atreve a ser diferente,
            se convierte en esclavo de la opinión ajena.

            No vivas para complacer a la multitud. No dejes que el miedo
            te robe la originalidad.

            Quien prefiere la comodidad a su esencia,
            pierde lo único que de verdad tiene: sí mismo.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Maquiavelo — Guarda tus pensamientos",
        texto: `
            Maquiavelo dijo: Nunca reveles completamente tu pensamiento.
            Deja que los demás crean que te entienden, pero nunca dejes
            que sepan todo lo que sabes.

            Quien conoce todos tus planes, tiene poder sobre ti.
            Mantén cierta distancia, guarda tus secretos y nunca des toda
            tu verdad a quien no ha demostrado merecerla.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Maquiavelo — Lo material",
        texto: `
            Maquiavelo dijo: Los hombres olvidan más rápido la muerte de su padre
            que la pérdida de su patrimonio.

            La naturaleza humana es así: muchos valoran más lo material que lo espiritual.

            No confíes ciegamente en quien dice quererte, porque cuando ya no
            tengas nada, muchos también dejarán de tenerte.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Maquiavelo — Amistades desiguales",
        texto: `
            Maquiavelo dijo: No seas amigo de alguien que tiene más poder que tú,
            sin que te necesite.

            Porque cuando ya no le sirvas, te olvidará más rápido de lo que te conoció.

            La amistad desigual no dura. Si solo tú das y el otro solo recibe,
            no es amistad: es conveniencia.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Maquiavelo — Las dos caras",
        texto: `
            Maquiavelo dijo: La gente tiene dos caras.

            Una cuando te necesita, y otra cuando ya le diste todo.
            No te sorprendas, solo viste la que quiso mostrarte.

            No te fíes de quien te sonríe solo cuando algo quiere.
            Observa cómo trata a los demás cuando nada necesita.
            Ahí está su verdadera cara.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Séneca — La felicidad interior",
        texto: `
            Séneca dijo: La felicidad no es algo que se consigue,
            sino algo que se aprende.

            No busques la felicidad fuera de ti: está dentro.
            No depende de lo que te pase, sino de cómo reaccionas
            a lo que te pasa.

            La verdadera fuerza no es controlar lo que nos rodea,
            sino dominar lo que llevamos dentro.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Marco Aurelio — El miedo al futuro",
        texto: `
            Marco Aurelio dijo: Le tienes miedo a algo que no existe.

            El futuro aún no sucede, y cuando llegue, será tal como tú
            lo enfrentes, no como lo imaginas.

            El miedo vive en el futuro, no en el presente.
            Sufres por algo que quizás nunca pase.

            El ahora es tuyo.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Estoicismo — Todo está conectado",
        texto: `
            La ley estoica de la Sympatheia dice: Tú eres parte del todo,
            y el todo está en ti.

            Lo que haces a los demás, te lo haces a ti mismo.
            El universo está conectado. No estás solo ni separado.

            Todo lo que das, vuelve. Todo lo que hieres, te duele.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Estoicismo — No sufras antes de tiempo",
        texto: `
            No sufras por lo que aún no ha pasado.

            El dolor anticipado es doble dolor: sufres ahora y quizás
            no pase nada.

            Vive el momento, no la amenaza. Controla lo que puedes,
            acepta lo que no puedes y no te tortures antes de tiempo.

            El presente es tuyo, el futuro aún no existe.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Estoicismo — Protege tu centro",
        texto: `
            Si no proteges tu centro, perderás tu batalla.

            Tu centro es tu paz, tus principios, tu esencia.
            Si lo dejas que se contamine, que se rompa, que se lleve,
            ya no eres tú.

            Todo lo externo puede cambiar, pero tu centro debe permanecer firme.
            Mientras tengas tu centro intacto, no has perdido nada.
        `
    },


    /* ============================
       CAPÍTULO 10
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo X",
        titulo: "Disciplina y éxito",
        descripcion:
            "El trabajo constante, la preparación y el valor de comenzar."
    },

    {
        tipo: "reflexion",
        titulo: "La disciplina transforma",
        texto: `
            La disciplina es la diferencia entre querer y lograr.

            Quien solo quiere, espera. Quien se disciplina, trabaja,
            insiste, cae, se levanta y avanza hasta que lo consigue.

            El deseo no cambia nada. La acción cambia todo.
            Y la acción constante, sin excepciones, es la disciplina.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Prepárate antes de la oportunidad",
        texto: `
            Prepárate. No esperes a que llegue la oportunidad para empezar
            a trabajar.

            Trabaja hoy, prepara hoy, crece hoy.
            Así cuando llegue el momento, no tendrás que desear estar listo:
            ya lo estarás.

            La suerte no es casualidad: es el encuentro entre preparación
            y oportunidad.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Empieza hoy",
        texto: `
            Piensa en cuándo empezar, pero no pienses demasiado.

            Porque el momento perfecto no existe: lo creas cuando te atreves
            a dar el primer paso.

            Mejor imperfecto hoy que perfecto nunca.
            El análisis excesivo es una forma de miedo disfrazada de prudencia.

            Empieza con lo que tienes, donde estás.
        `
    },


    /* ============================
       CAPÍTULO 11
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo XI",
        titulo: "Verdad y sinceridad",
        descripcion:
            "La verdad, el silencio y aquello que necesitamos aprender a expresar."
    },

    {
        tipo: "reflexion",
        titulo: "La verdad no necesita memoria",
        texto: `
            La verdad no necesita recordar lo que dijo. La mentira sí.

            Porque la verdad es una sola y siempre es la misma.
            La mentira cambia según el momento, y tarde o temprano
            se contradice sola.

            Quien dice la verdad, nunca tiene miedo de que le pregunten.
            Quien miente, vive preocupado por qué dijo y qué olvidó.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Lo que callas también habla",
        texto: `
            Lo que no dices no desaparece. Solo encuentra otra forma de salir:
            en tu silencio, en tu enojo, en tu enfermedad.

            Lo que callas, te pesa. Lo que expresas con calma, te libera.
            Guardarse todo no es prudencia: es acumular.

            Lo que se habla, se resuelve. Lo que se calla,
            se convierte en carga.
        `
    },


    /* ============================
       CAPÍTULO 12
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo XII",
        titulo: "Crecimiento personal",
        descripcion:
            "Cambiar nuestra mirada, aprender de las caídas y construir carácter."
    },

    {
        tipo: "reflexion",
        titulo: "Cambia tu mirada",
        texto: `
            No necesitas cambiar tus circunstancias para cambiar tu vida.
            Cambia tu forma de verlas, y tu vida cambiará sin moverte
            de donde estás.

            La felicidad no está afuera, está en cómo miras lo que ya tienes.
            Si no eres feliz aquí, no lo serás allá.

            Cambia tu mente, y el mundo que ves se transforma contigo.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Desde el fondo solo queda subir",
        texto: `
            El que ya tocó fondo sabe algo que el que nunca cayó
            no puede entender: que desde abajo no se cae más,
            solo se sube.

            Y esa certeza da una valentía que nada la puede igualar.
            Quien ya perdió todo, no tiene miedo de perder nada.
            Esa libertad absoluta es la mayor fuerza.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El carácter se construye cada día",
        texto: `
            No eres lo que decides ser en un momento de inspiración.
            Eres lo que eliges ser una y otra vez, incluso cuando no tienes ganas.

            El carácter no se construye en los momentos altos,
            sino en los bajos.

            Cualquiera puede ser bueno cuando todo va bien.
            El verdadero carácter se demuestra cuando estás cansado,
            triste o enojado, y aun así eliges hacer lo correcto.
        `
    },


    /* ============================
       CAPÍTULO FINAL
    ============================= */

    {
        tipo: "capitulo",
        numero: "Capítulo XIII",
        titulo: "Reflexiones finales",
        descripcion:
            "La sabiduría comienza cuando dejamos de escuchar solamente y empezamos a vivir."
    },

    {
        tipo: "reflexion",
        titulo: "La sabiduría se vive",
        texto: `
            No busques fuera lo que solo puedes encontrar dentro.

            La sabiduría no está en acumular frases, sino en vivirlas.
            Todo lo que necesitas saber ya está en ti.

            Los maestros, los libros, las frases solo te ayudan a recordarlo.
            Pero la transformación no ocurre al escuchar,
            ocurre al ponerlo en práctica cada día.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Nunca dejes de aprender",
        texto: `
            La verdadera sabiduría no está en saberlo todo,
            sino en saber que siempre puedes aprender.

            Cada día es una nueva oportunidad para entender un poco más la vida.
            Nadie lo sabe todo.

            Quien cree saberlo todo, dejó de aprender.
            Mantén la humildad: el universo es inmenso,
            y siempre hay algo nuevo que descubrir.
        `
    },


    /* ============================
       FIN
    ============================= */

    {
        tipo: "final",
        titulo: "El camino continúa",
        texto: `
            Las palabras terminan aquí,
            pero el camino apenas comienza.

            Lee menos para recordar
            y vive más para comprender.

            Que estas reflexiones no sean solamente frases
            dentro de un libro.

            Que se conviertan en decisiones,
            acciones y cambios.

            Porque al final,
            la verdadera sabiduría
            no consiste en saber qué hacer...

            sino en atreverse a hacerlo.
        `
    }

];


/* =====================================================
   PÁGINA ACTUAL
===================================================== */

let paginaActual = 0;
let direccionAnimacion = "adelante";
const CLAVE_LECTURA = "sabiduriaEterna_ultimaPagina";
const CLAVE_FAVORITOS = "sabiduriaEterna_favoritos";
let favoritos = cargarFavoritos();

function cargarFavoritos() {
    try {
        const guardados = JSON.parse(localStorage.getItem(CLAVE_FAVORITOS) || "[]");
        if (!Array.isArray(guardados)) return [];
        return [...new Set(guardados)].filter(
            n => Number.isInteger(n) && n >= 0 && n < paginas.length && paginas[n]?.tipo === "reflexion"
        );
    } catch (error) {
        return [];
    }
}

function guardarLectura() {
    try { localStorage.setItem(CLAVE_LECTURA, String(paginaActual)); } catch (error) {}
}

function cambiarPagina(nuevaPagina, direccion) {
    if (nuevaPagina < 0 || nuevaPagina >= paginas.length || nuevaPagina === paginaActual) return;
    direccionAnimacion = direccion || (nuevaPagina > paginaActual ? "adelante" : "atras");
    paginaActual = nuevaPagina;
    mostrarPagina();
}

function actualizarBotonFavorito() {
    if (!favoritoActual) return;
    const esReflexion = paginas[paginaActual]?.tipo === "reflexion";
    const guardado = favoritos.includes(paginaActual);
    favoritoActual.disabled = !esReflexion;
    favoritoActual.textContent = guardado ? "★" : "☆";
    favoritoActual.setAttribute("aria-pressed", String(guardado));
    favoritoActual.setAttribute("aria-label", guardado ? "Quitar de favoritos" : "Guardar reflexión favorita");
    favoritoActual.title = esReflexion ? (guardado ? "Quitar de favoritos" : "Guardar en favoritos") : "Disponible en las reflexiones";
}

function guardarFavoritos() {
    try { localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(favoritos)); } catch (error) {}
    actualizarBotonFavorito();
    crearListaFavoritos();
}


/* =====================================================
   MOSTRAR PÁGINA
===================================================== */

function mostrarPagina() {

    const contenido = paginas[paginaActual];

    guardarLectura();
    pagina.classList.remove("pasando-adelante", "pasando-atras");
    pagina.innerHTML = "";
    void pagina.offsetWidth;
    pagina.classList.add(direccionAnimacion === "atras" ? "pasando-atras" : "pasando-adelante");


    /* ==========================================
       PORTADA DE CAPÍTULO
    =========================================== */

    if (contenido.tipo === "capitulo") {

        pagina.innerHTML = `
            <div class="portada-capitulo">

                <div class="capitulo-kicker">SABIDURÍA ETERNA</div>

                <div class="numero-capitulo">
                    ${contenido.numero}
                </div>

                <h1>
                    ${contenido.titulo}
                </h1>

                <div class="decoracion"></div>

                <p>
                    ${contenido.descripcion}
                </p>

            </div>
        `;
    }


    /* ==========================================
       REFLEXIÓN
    =========================================== */

    else if (contenido.tipo === "reflexion") {

        const texto = contenido.texto
            .trim()
            .split("\n\n")
            .map(parrafo => `<p>${parrafo.trim()}</p>`)
            .join("");

        pagina.innerHTML = `
            <article class="reflexion">

                <h2>
                    ${contenido.titulo}
                </h2>

                ${texto}

            </article>
        `;
    }


    /* ==========================================
       FINAL DEL LIBRO
    =========================================== */

    else if (contenido.tipo === "final") {

        const texto = contenido.texto
            .trim()
            .split("\n\n")
            .map(parrafo => `<p>${parrafo.trim()}</p>`)
            .join("");

        pagina.innerHTML = `
            <article class="reflexion pagina-final">

                <div class="final-kicker">CIERRE DE LA OBRA</div>

                <h2>
                    ${contenido.titulo}
                </h2>

                <div class="decoracion"></div>

                ${texto}

                <div class="final-sello" aria-hidden="true">✦</div>

            </article>
        `;
    }


    /* ==========================================
       ACTUALIZAR CONTROLES
    =========================================== */

    numeroPagina.textContent =
        `${paginaActual + 1} / ${paginas.length}`;

       pagina.setAttribute(
        "data-pagina",
        paginaActual + 1
       );

    anterior.disabled =
        paginaActual === 0;


    siguiente.disabled =
        paginaActual === paginas.length - 1;


    /* ==========================================
       VOLVER AL PRINCIPIO DE LA PÁGINA
    =========================================== */

    pagina.scrollTop = 0;
    actualizarBotonFavorito();
}


/* =====================================================
   ABRIR LIBRO
===================================================== */

abrirLibro.addEventListener("click", () => {

    inicio.classList.add("oculto");

    libro.classList.remove("oculto");
    actualizarEstadoBiblioteca(false);

    try {
        const ultima = Number(localStorage.getItem(CLAVE_LECTURA));
        paginaActual = Number.isInteger(ultima) && ultima >= 0 && ultima < paginas.length ? ultima : 0;
    } catch (error) { paginaActual = 0; }

    mostrarPagina();

});


/* =====================================================
   SALIR DE PANTALLA COMPLETA
===================================================== */

function salirPantallaCompleta() {
    if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    }

    // También limpia el modo ampliado alternativo de navegadores sin Fullscreen API.
    libro.classList.remove("pantalla-completa");
}


/* =====================================================
   CERRAR LIBRO
===================================================== */

cerrarLibro.addEventListener("click", () => {

    salirPantallaCompleta();
    actualizarEstadoBiblioteca(false);
    libro.classList.add("oculto");

    inicio.classList.remove("oculto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================================
   VOLVER AL INICIO
===================================================== */

volverInicio.addEventListener("click", () => {

    salirPantallaCompleta();
    actualizarEstadoBiblioteca(false);
    libro.classList.add("oculto");

    inicio.classList.remove("oculto");

    paginaActual = 0;
    guardarLectura();
    mostrarPagina();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =====================================================
   SIGUIENTE
===================================================== */

siguiente.addEventListener("click", () => {

    if (paginaActual < paginas.length - 1) {

        cambiarPagina(paginaActual + 1, "adelante");

    }

});


/* =====================================================
   ANTERIOR
===================================================== */

anterior.addEventListener("click", () => {

    if (paginaActual > 0) {

        cambiarPagina(paginaActual - 1, "atras");

    }

});



// Guardar o quitar la reflexión visible de favoritos.
if (favoritoActual) {
    favoritoActual.addEventListener("click", () => {
        if (paginas[paginaActual]?.tipo !== "reflexion") return;
        favoritos = favoritos.includes(paginaActual)
            ? favoritos.filter(indice => indice !== paginaActual)
            : [...favoritos, paginaActual];
        guardarFavoritos();
    });
}

// Pantalla completa, con modo ampliado alternativo si el navegador no ofrece Fullscreen API.
if (pantallaCompleta) {
    pantallaCompleta.addEventListener("click", async () => {
        try {
            if (!document.fullscreenElement && libro.requestFullscreen) {
                await libro.requestFullscreen();
            } else if (document.fullscreenElement && document.exitFullscreen) {
                await document.exitFullscreen();
            } else {
                libro.classList.toggle("pantalla-completa");
            }
        } catch (error) {
            libro.classList.toggle("pantalla-completa");
        }
    });
}

document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && libro.classList.contains("pantalla-completa")) {
        libro.classList.remove("pantalla-completa");
    }
});

// Al salir con Escape se conserva la página; en pantalla completa primero se sale de esa vista.

/* =====================================================
   TECLADO
===================================================== */

document.addEventListener("keydown", (evento) => {

    if (libro.classList.contains("oculto")) {
        return;
    }


    if (evento.key === "ArrowRight") {

        if (paginaActual < paginas.length - 1) {

            cambiarPagina(paginaActual + 1, "adelante");

        }

    }


    if (evento.key === "ArrowLeft") {

        if (paginaActual > 0) {

            cambiarPagina(paginaActual - 1, "atras");

        }

    }


    if (evento.key === "Escape") {
        if (biblioteca && biblioteca.classList.contains("abierta")) {
            actualizarEstadoBiblioteca(false);
            return;
        }
        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen();
            return;
        }
        if (libro.classList.contains("pantalla-completa")) {
            libro.classList.remove("pantalla-completa");
            return;
        }
        libro.classList.add("oculto");
        inicio.classList.remove("oculto");
    }

});


/* =====================================================
   INICIAR
===================================================== */

/*
  La primera página se dibuja al abrir el libro.
  No se debe ejecutar mostrarPagina() al cargar el sitio,
  porque esa función guarda la página actual y sobrescribiría
  la última lectura guardada con la página 1.
*/

/* =====================================================
   BIBLIOTECA E ÍNDICE
===================================================== */

const fondoBiblioteca = document.getElementById("fondoBiblioteca");

function actualizarEstadoBiblioteca(abierta) {
    if (!biblioteca) return;

    biblioteca.classList.toggle("abierta", abierta);
    biblioteca.setAttribute("aria-hidden", String(!abierta));

    if (fondoBiblioteca) {
        fondoBiblioteca.classList.toggle("activo", abierta);
    }

    if (botonMenu) {
        botonMenu.setAttribute("aria-expanded", String(abierta));
    }
}

function crearBiblioteca() {
    if (!listaBiblioteca) return;
    listaBiblioteca.innerHTML = "";

    let grupoActual = null;

    paginas.forEach((item, indice) => {
        if (item.tipo === "capitulo") {
            grupoActual = document.createElement("section");
            grupoActual.className = "grupo-capitulo";

            const botonCapitulo = document.createElement("button");
            botonCapitulo.type = "button";
            botonCapitulo.className = "item-biblioteca item-capitulo";
            botonCapitulo.innerHTML = `<span class="indice-numero">${item.numero}</span><span class="indice-titulo">${item.titulo}</span><span class="indice-flecha">↗</span>`;
            botonCapitulo.setAttribute("aria-label", `Abrir ${item.numero}: ${item.titulo}`);
            botonCapitulo.addEventListener("click", () => {
                cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras");
                actualizarEstadoBiblioteca(false);
            });

            const descripcion = document.createElement("p");
            descripcion.className = "descripcion-capitulo";
            descripcion.textContent = item.descripcion;

            const lecturas = document.createElement("div");
            lecturas.className = "lecturas-capitulo";

            grupoActual.appendChild(botonCapitulo);
            grupoActual.appendChild(descripcion);
            grupoActual.appendChild(lecturas);
            listaBiblioteca.appendChild(grupoActual);
            return;
        }

        if (item.tipo === "reflexion" && grupoActual) {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "item-biblioteca item-reflexion";
            boton.innerHTML = `<span class="punto-indice">✦</span><span>${item.titulo}</span>`;
            boton.addEventListener("click", () => {
                cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras");
                actualizarEstadoBiblioteca(false);
            });
            grupoActual.querySelector(".lecturas-capitulo").appendChild(boton);
            return;
        }

        if (item.tipo === "final") {
            const botonFinal = document.createElement("button");
            botonFinal.type = "button";
            botonFinal.className = "item-biblioteca item-cierre";
            botonFinal.textContent = `✦ ${item.titulo}`;
            botonFinal.addEventListener("click", () => {
                cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras");
                actualizarEstadoBiblioteca(false);
            });
            listaBiblioteca.appendChild(botonFinal);
        }
    });

    crearListaFavoritos();
}

function crearListaFavoritos() {
    if (!listaFavoritos) return;
    listaFavoritos.innerHTML = "";
    const guardados = favoritos.filter(indice => paginas[indice]?.tipo === "reflexion");

    if (!guardados.length) {
        const vacio = document.createElement("p");
        vacio.className = "favoritos-vacios";
        vacio.textContent = "Todavía no has guardado reflexiones.";
        listaFavoritos.appendChild(vacio);
        return;
    }

    guardados.forEach(indice => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "item-biblioteca item-favorito";
        boton.textContent = `★ ${paginas[indice].titulo}`;
        boton.addEventListener("click", () => {
            cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras");
            actualizarEstadoBiblioteca(false);
        });
        listaFavoritos.appendChild(boton);
    });
}

if (botonMenu) {
    botonMenu.addEventListener("click", () => actualizarEstadoBiblioteca(true));
}

if (cerrarBiblioteca) {
    cerrarBiblioteca.addEventListener("click", () => actualizarEstadoBiblioteca(false));
}

if (fondoBiblioteca) {
    fondoBiblioteca.addEventListener("click", () => actualizarEstadoBiblioteca(false));
}

crearBiblioteca();

/* PASAR PÁGINAS DESLIZANDO EL DEDO O ARRASTRANDO EL RATÓN. */
(() => {
  const superficie = document.querySelector(".libro-hoja");
  if (!superficie) return;

  let inicioX = 0;
  let inicioY = 0;
  let gestoActivo = false;

  superficie.addEventListener("pointerdown", (evento) => {
    if (evento.pointerType === "mouse" && evento.button !== 0) return;
    inicioX = evento.clientX;
    inicioY = evento.clientY;
    gestoActivo = true;
  }, { passive: true });

  superficie.addEventListener("pointerup", (evento) => {
    if (!gestoActivo) return;
    gestoActivo = false;

    const cambioX = evento.clientX - inicioX;
    const cambioY = evento.clientY - inicioY;

    // Solo cambia de página con un gesto claramente horizontal.
    if (Math.abs(cambioX) < 65 || Math.abs(cambioX) < Math.abs(cambioY) * 1.35) return;

    if (cambioX < 0 && paginaActual < paginas.length - 1) {
      cambiarPagina(paginaActual + 1, "adelante");
    } else if (cambioX > 0 && paginaActual > 0) {
      cambiarPagina(paginaActual - 1, "atras");
    }
  }, { passive: true });

  superficie.addEventListener("pointercancel", () => {
    gestoActivo = false;
  }, { passive: true });
})();
