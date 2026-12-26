/* =====================================================
   ELEMENTOS
===================================================== */

const inicio = document.getElementById("inicio");
const libro = document.getElementById("libro");
const pagina = document.getElementById("pagina");

const abrirLibro = document.getElementById("abrirLibro");
const volverInicio = document.getElementById("volverInicio");

const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");

const numeroPagina = document.getElementById("numeroPagina");
const barraProgresoLectura = document.getElementById("barraProgresoLectura");
const contenedorProgresoLectura = barraProgresoLectura?.parentElement;

const botonMenu = document.getElementById("botonMenu");
const biblioteca = document.getElementById("biblioteca");
const cerrarBiblioteca = document.getElementById("cerrarBiblioteca");
const listaBiblioteca = document.getElementById("listaBiblioteca");
const listaFavoritos = document.getElementById("listaFavoritos");
const favoritoActual = document.getElementById("favoritoActual");
const pantallaCompleta = document.getElementById("pantallaCompleta");
const botonSorprendeme = document.getElementById("sorprendeme");
const botonNotificaciones = document.getElementById("activarNotificaciones");
let ultimaReflexionAleatoria = -1;
let animacionAzarEnCurso = false;


/* =====================================================
   CONTENIDO DEL LIBRO
===================================================== */

const paginas = [

    {
        tipo: "editorial",
        seccion: "PRESENTACIÓN DE LA OBRA",
        titulo: "Una invitación a la sabiduría",
        texto: `
            Sabiduría Eterna nace del deseo de detenernos a pensar, mirar la vida con mayor profundidad y encontrar enseñanzas en las experiencias que nos forman.

            En estas páginas se reúnen pensamientos sobre el valor propio, las relaciones, la fortaleza, el conocimiento, la fe y la familia. Cada reflexión es una invitación a observar el mundo desde otra perspectiva y a descubrir qué podemos aprender de cada etapa del camino.

            No pretende ofrecer respuestas definitivas ni enseñar una única manera de vivir. Su propósito es acompañar al lector, despertar preguntas y recordarnos que la sabiduría no consiste solamente en conocer palabras, sino en convertir lo aprendido en una forma más consciente de vivir.
        `
    },

    {
        tipo: "editorial",
        seccion: "DEDICATORIA",
        titulo: "A quienes buscan comprender",
        texto: `
            A quienes alguna vez necesitaron una palabra para continuar; a quienes han aprendido de sus errores, han encontrado fuerza en los momentos difíciles y todavía conservan la voluntad de crecer.

            A quienes valoran el conocimiento, la bondad, la fe, el amor y la familia.

            Que estas páginas sean una compañía en los días de reflexión y un recordatorio de que siempre podemos aprender, cambiar y mirar la vida con un corazón más sabio.
        `
    },

    {
        tipo: "editorial",
        seccion: "FRASE DE APERTURA",
        titulo: "Una verdad para comenzar",
        destacadaEditorial: true,
        texto: `
            «La sabiduría no se encuentra únicamente en las respuestas, sino también en las preguntas que nos enseñan a comprender la vida».
        `
    },

    {
        tipo: "editorial",
        seccion: "PRÓLOGO",
        titulo: "El comienzo de un camino interior",
        texto: `
            La vida está llena de preguntas. Algunas encuentran respuesta con el tiempo; otras nos acompañan durante años y nos enseñan a observar con más atención. En ese recorrido, cada experiencia puede convertirse en una oportunidad para comprendernos mejor.

            La filosofía nos invita a pensar; las reflexiones nos permiten detenernos; la fe puede ofrecernos esperanza, y el amor nos recuerda el valor de aquello que compartimos con los demás.

            Este libro reúne ideas nacidas de distintas miradas y experiencias. No está hecho para leerse con prisa ni para aceptar cada frase sin pensar. Está hecho para abrirse, recorrer sus páginas, cuestionar, recordar y encontrar aquello que tenga sentido para cada lector.

            Que cada capítulo sea una pausa. Que cada lectura deje una pregunta valiosa. Y que, al cerrar el libro, algo de lo leído pueda acompañarte en la vida cotidiana.
        `
    },

    {
        tipo: "capitulo",
        numero: "Capítulo I",
        titulo: "Dios, fe y oración",
        descripcion:
            "Oraciones, gratitud y reflexiones sobre la fe, la esperanza y la confianza en Dios.",
        frase: "La fe se fortalece cuando la esperanza se convierte en oración y nuestras acciones reflejan lo que creemos."
    },

{
        tipo: "reflexion",
        titulo: "Fuerza, amor y dominio propio",
        referencia: "Reflexión basada en 2 Timoteo 1:7.",
        texto: "La Escritura nos recuerda que Dios no nos ha dado un espíritu de cobardía, sino de poder, amor y dominio propio. Cuando aparezcan el miedo o la incertidumbre, recuerda que puedes buscar en la fe la fortaleza para actuar con serenidad, amor y sabiduría."
    },

    {
        tipo: "reflexion",
        titulo: "La promesa de Rut",
        referencia: "Rut 1:16-17.",
        texto: "«A donde tú vayas, iré yo, y donde vivas, viviré. Tu pueblo será mi pueblo, y tu Dios será mi Dios». Estas palabras expresan la lealtad y el compromiso de Rut con Noemí. Nos recuerdan el valor de acompañar a quienes amamos con fidelidad y respeto."
    },

    {
        tipo: "reflexion",
        titulo: "La juventud y sus decisiones",
        referencia: "Reflexión basada en Eclesiastés 11:9-10.",
        texto: "Joven, disfruta de tu juventud y alegra tu corazón. Sigue tus caminos con responsabilidad, pero recuerda que tus decisiones tienen importancia. Aparta de tu vida aquello que te hace daño y procura vivir cada etapa con alegría, conciencia y sabiduría."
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

    {
        tipo: "reflexion",
        titulo: "La fe también exige acción",
        texto: "“Reza como si todo dependiera de Dios... Pero actúa como si todo dependiera de ti.” —Anónimo\n\nConfiar no es cruzarse de brazos. Pedir ayuda al cielo no significa abandonar tu tarea en la tierra. Esta frase nos recuerda que fe y acción no son opuestas, sino aliadas.\n\nLa fe te da dirección. La acción, el camino.\n\nEsperar sin moverte es miedo disfrazado de espiritualidad. Moverte sin confiar es ego disfrazado de valentía.\n\nHoy, haz ambas cosas: eleva tu mirada, pero también tus pasos.\n\nDios abrirá las puertas, pero tú debes llamar."
    },

    {
        tipo: "reflexion",
        titulo: "Oración de agradecimiento",
        texto: "Dios mío, gracias por darme más de lo que necesito y protegerme mucho más de lo que merezco. Donde hay fe, hay amor; donde hay amor, hay paz; donde hay paz, está Dios. Y donde está Dios, nada falta.\n\nSeñor, te amo. Amén."
    },

    {
        tipo: "reflexion",
        titulo: "Confía y deja que Dios actúe",
        texto: "ÉXODO 14:14\n\n“Jehová peleará por vosotros, y vosotros estaréis tranquilos.”\n\nNo te desesperes, no cargues con un peso que tú solo no te corresponde, hoy tu deber es soltar el control, mantener la paz y confiar, deja que Dios se encargue de tus batallas, la victoria ya está asegurada para ti."
    },

    {
        tipo: "reflexion",
        titulo: "Una oración por los tiempos que vienen",
        destacada: true,
        texto: `
            Solo le pido a Dios que los tiempos que vengan sean mejores, que me dé la fuerza para cambiar todo lo que me afecte, y que con su magia y amor llene todos mis vacíos.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El Padre nuestro",
        texto: `
            Padre nuestro, que estás en el cielo, santificado sea tu nombre; venga a tu reino; hágase tu voluntad en la tierra así como en el cielo. Danos el pan de cada día; perdona nuestros pecados, así como nosotros perdonamos a los que nos ofenden; no nos dejes caer en tentación, y líbranos del mal. Amén.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Las puertas que Dios abre",
        texto: `
            La puerta que te abriré es mucho más grande que la que se cerró. No te lamentes, no mires atrás con tristeza ni insistas en retener lo que ya terminó. Si la cerré fue porque no sostenía tu propósito ni te llevaría al destino que tengo preparado para ti. Si permití que se terminara fue porque algo infinitamente mayor, más valioso y lleno de bendición viene en camino.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La alegría del arrepentimiento",
        texto: `
            Del mismo modo les digo que habrá más alegría en los cielos por un pecador que se arrepiente, que por 99 personas justas que no deben arrepentirse.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Dios transforma nuestro corazón",
        texto: `
            Un humano no puede cambiar verdaderamente por sí solo; necesita reconocer que hay alguien más grande que él: Dios, nuestro Creador. Porque podemos tener dinero, inteligencia, fuerza y muchas capacidades, pero si no tenemos a Dios en nuestro corazón, siempre habrá algo que nos hará falta. Dios no nos creó para vivir haciendo daño, guardando rencor, envidiando al prójimo o creyéndonos superiores a los demás. Nos creó para amar, perdonar, ayudar, ser humildes y hacer el bien incluso cuando nadie nos está mirando. Recuerda algo: no se trata de ser perfectos, se trata de reconocer nuestros errores, arrepentirnos y permitir que Dios transforme nuestro corazón. Porque el verdadero cambio no comienza cuando cambia el mundo que nos rodea, sino cuando dejamos que Dios cambie lo que llevamos dentro.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Nunca olvides agradecer a Dios",
        texto: `
            Nunca te olvides de Dios en los buenos momentos, porque él estuvo contigo cuando todo parecía caer en pedazos. Recuerda siempre agradecer por lo bueno y también por lo malo. Gracias, Dios.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Oración para comenzar el día",
        texto: `
            Gracias, Señor, por permitirme despertar esta mañana y regalarme un nuevo día de vida. Hoy pongo mi vida en tus manos, mis pensamientos, mis pasos y todo lo que hay en mi corazón. Bendíceme, Señor, guíame por tu camino y no permitas que me aparte de ti. Dame fuerzas para enfrentar este día con fe, sabiduría para tomar buenas decisiones, y paz para confiar en que todo lo que venga estará bajo tu cuidado y tu perfecta voluntad.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El Señor es mi pastor",
        texto: `
            El Señor es mi pastor, nada me faltará. Él me hace descansar en verdes praderas, me guía hacia arroyos de aguas tranquilas, recobra mis fuerzas y me lleva por el camino de la rectitud, haciendo honor a su nombre. Aunque pase por el valle más oscuro, no temeré peligro alguno, porque él está conmigo.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Vivir para agradar a Dios",
        texto: `
            Gálatas 1:10
            
            No vivas para agradar al mundo; vive para agradar a Dios.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Salmo 71:1-8",
        referencia: "Salmo 71:1-8.",
        texto: `
            En ti, oh Señor, me he refugiado; no sea yo avergonzado jamás.

            Socórreme y líbrame en tu justicia; inclina tu oído y sálvame.

            Sé para mí una roca de refugio, adonde recurra yo continuamente.

            Tú has dado mandamiento para salvarme, porque tú eres mi roca y mi fortaleza.

            Dios mío, líbrame de la mano del impío, de la mano del perverso y violento.

            Porque tú, oh Señor mi Dios, eres mi esperanza, seguridad mía desde mi juventud.

            En ti he sido sustentado desde el vientre; de las entrañas de mi madre tú fuiste el que me sacó.

            De ti será siempre mi alabanza. Y tú mi refugio fuerte.

            Sea llena mi boca de tu alabanza, de tu gloria todo el día.
        `
    },

    {
        tipo: "reflexion",
        titulo: "No tengas miedo: Dios está contigo",
        referencia: "Reflexión inspirada en Isaías 41:10-13.",
        texto: `
            No tengas miedo, porque yo estoy contigo.
            
            No te desalientes, porque Yo soy tu Dios.
            
            Yo te daré fuerzas, te ayudaré y te sostendré con mi mano victoriosa.
            
            No importa cuán difícil sea la batalla que estés enfrentando, no estás solo.
            
            Dios promete estar a tu lado, fortalecerte y sostenerte.
            
            Cuando sientas que ya no puedes más, recuerda que mi poder es mayor que cualquier dificultad.
            
            Confía en el Señor tu Dios y no tengas miedo.
        `
    },

    {
        tipo: "capitulo",
        numero: "Capítulo II",
        titulo: "Valor propio",
        descripcion:
            "Aprender a reconocer el valor que existe dentro de nosotros.",
        frase: "Reconocer nuestro valor es el primer paso para vivir con dignidad."
    },

    {
        tipo: "reflexion",
        titulo: "Tu verdadero valor",
        destacada: true,
        texto: `
            Tu valor no está en lo que muestras, sino en lo que eres.
            No te midas por lo que tienes, sino por lo que llevas dentro.
            Tu verdadero valor no lo decide tu ropa, tu dinero o tus logros,
            sino tu esencia, tu bondad y tu corazón.
        `
    },

    {
        tipo: "reflexion",
        titulo: "No te destruyas por los demás",
        texto: `
            No te destruyas para mantener a los demás enteros. No tengas miedo de perder a alguien que no se siente afortunado de tenerte. Deja de estar siempre disponible para las personas que ni siquiera te dan prioridad. Aprende a dar la misma importancia que recibes. Nunca permitas que las opiniones de otros dominen tu vida. A veces es mejor olvidar lo que sientes y recordar lo que vales.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Una mujer maravillosa",
        texto: "Buenos días, mujer. No importa si hoy despiertas despeinada, si tienes mil pendientes o si el cansancio te acompaña, sigues siendo una mujer maravillosa.\n\nAsí que arréglate el alma con una sonrisa, sal a conquistar tus pequeños sueños y recuerda que no necesitas demostrarle nada a nadie: tu valor no depende de los ojos que te miran.\n\nEres mucho más que un rostro bonito, eres tus sueños, tus luchas y tus ganas de salir adelante. Nunca permitas que las dificultades de la vida te hagan olvidar lo extraordinaria que eres."
    },

    {
        tipo: "capitulo",
        numero: "Capítulo III",
        titulo: "Relaciones y entorno",
        descripcion:
            "Sobre las personas que nos rodean, sus intenciones y nuestros límites.",
        frase: "Las personas que elegimos cerca también influyen en el camino que construimos."
    },

{
        tipo: "reflexion",
        titulo: "No todos somos iguales",
        texto: "No todas las personas mienten ni todos actuamos de la misma manera. Cada quien demuestra con sus decisiones lo que valora, lo que está dispuesto a cuidar y aquello que puede perder. No permitas que una mala experiencia te haga desconfiar de todo el mundo; aprende a observar los hechos y a dar confianza con prudencia."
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

    {
        tipo: "reflexion",
        titulo: "No se puede volar junto a quienes te despluman",
        texto: `
            Antes de reinar, comerás polvo; serás vendido por tus amigos y familiares. Y es que no se puede volar junto a los que te despluman. Así que deja de suspirar y comienza solo, porque los sueños no están hechos de pereza ni apatía. Tu éxito será el fracaso de un mediocre, y tus amigos te perdonarán todo menos el éxito.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Cuando la oscuridad revela las compañías",
        texto: `
            No confíes demasiado en nadie, porque cuando la vida se llena de oscuridad, hasta tu propia sombra desaparece; imagínate las personas. Y es ahí cuando entiendes que siempre estuviste solo.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Una persona con quien hablar sin máscaras",
        referencia: "Fiódor Dostoyevski, El idiota, parte III, capítulo VIII; palabras del personaje Aglaya.",
        texto: `
            "Quiero hablar de todo con al menos una persona, como hablo conmigo mismo."

            Con esa frase, Dostoievski resumió la conexión que todos buscamos. Queremos al menos una persona con quien hablar sin máscaras: de lo incómodo y lo torpe, de los miedos que nos dan vergüenza nombrar, de las contradicciones que nos atraviesan. No buscamos que nos resuelva nada, solo sentir que nuestros pensamientos no rebotan siempre contra las paredes de nuestra cabeza. Cuando alguien escucha de verdad, con paciencia y sin juicio, la carga se vuelve más ligera y, por un momento, sientes que por fin ya no estás solo dentro de ti.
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
        titulo: "Aléjate de quien te resta",
        texto: `
            No te acerques a un tonto por ningún lado, porque donde menos
            lo esperes, te arrastra hacia abajo. La necedad es contagiosa.

            Quien no piensa, no reflexiona y no aprende, no puede ayudarte
            a crecer. Aléjate de quien no aporta, porque te resta.
        `
    },

    {
        tipo: "capitulo",
        numero: "Capítulo IV",
        titulo: "Generosidad y nobleza",
        descripcion:
            "El valor de ayudar, compartir y entregar nuestro tiempo.",
        frase: "La nobleza se demuestra en el bien que hacemos, incluso cuando nadie lo ve."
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

    {
        tipo: "reflexion",
        titulo: "La riqueza de poder ayudar",
        texto: `
            Un día tendrás tanto dinero que el mayor problema ya no será conseguirlo, sino decidir a cuántas personas podrás ayudar con todo lo que Dios puso en tus manos. Y cuando llegue ese día, recuerda todas las veces que empezaste sin nada, cuando nadie creía en ti.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La verdadera clase",
        texto: `
            La verdadera clase se nota en cómo tratas a los demás cuando no estás obligado a hacerlo.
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
        tipo: "capitulo",
        numero: "Capítulo V",
        titulo: "Propósito y libertad",
        descripcion:
            "Vivir de acuerdo con nuestros propios principios y aprender a poner límites.",
        frase: "La libertad comienza cuando nuestras decisiones reflejan nuestros principios."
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

    {
        tipo: "reflexion",
        titulo: "El tiempo es la verdadera riqueza",
        destacada: true,
        texto: `
            La vida no es solo trabajar; hay que dejarle un buen capítulo para la locura que tenga cada uno. Porque una cosa que haces por obligación, no sos libre; sos libre cuando gastas tiempo de tu vida en cosas que a ti te motivan, que te gustan. Entonces no es solo una cuestión de riqueza, es una cuestión de felicidad, porque pasas por la vida y tú no compras con plata, compras con el tiempo de tu vida que gastaste para tener esa plata. Pero el tiempo de la vida no se repone. La vida es una aventura, y no queda tiempo de tu vida para gastarlo en los afectos; al final es lo único que te vas a llevar.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El valor de atreverse a cambiar",
        texto: `
            A veces el miedo al cambio nos ata a lugares donde ya no somos felices. Creemos que irnos dolerá demasiado, pero nos olvidamos de cuánto nos duele quedarnos. Sí, irte costará: llorarás, dudarás, sentirás el vacío de lo desconocido. Pero creo que hay algo peor que llorar por unos días: llorar todos los días en el mismo sitio, por las mismas razones. Elige el dolor que te mueve, no el que te estanca, porque al final quedarse donde no eres feliz también tiene un precio, y suele ser mucho más alto.
        `
    },

    {
        tipo: "capitulo",
        numero: "Capítulo VI",
        titulo: "Pensamiento crítico",
        descripcion:
            "Pensar por nosotros mismos en un mundo lleno de información.",
        frase: "Pensar con criterio es aprender a distinguir antes de aceptar."
    },

    {
        tipo: "reflexion",
        titulo: "Pensar antes de creer",
        destacada: true,
        texto: `
            En un mundo lleno de ruido, la verdadera riqueza no es tener
            información, es saber distinguir la información de la desinformación.
            Cualquiera puede repetir lo que escuchó. Pocos saben pensar por sí mismos.

            No creas todo lo que oyes: investiga, reflexiona, verifica.
            La mentira viaja rápido, pero la verdad llega firme.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Leer de derecha a izquierda",
        texto: `
            La pereza mata la ambición La ira mata la sabiduría El miedo mata los sueños El ego mata el crecimiento La envidia mata la paz La duda mata la confianza.
            
            Ahora lee eso de derecha a izquierda.
        `
    },

    {
        tipo: "capitulo",
        numero: "Capítulo VII",
        titulo: "Amor y emociones",
        descripcion:
            "Reflexiones sobre el amor, las emociones, los vínculos y el valor de la familia.",
        frase: "El amor se expresa en el respeto, la compañía sincera y el cuidado de quienes forman parte de nuestra vida."
    },

{
        tipo: "reflexion",
        titulo: "El sol, la noche y tú",
        texto: "Me enamoré del sol, sabiendo que anochecería. Después me enamoré de la noche, sabiendo que amanecería. Más tarde me enamoré de ti, aun sabiendo que quizá nunca sentirías lo mismo. Y aunque presentía que podía doler, tardé en comprender que no debía entregar mis ilusiones a quien no podía corresponderlas."
    },

    {
        tipo: "reflexion",
        titulo: "El capítulo más hermoso",
        texto: "Fuiste el capítulo más hermoso de mi historia, pero también uno de los más difíciles de cerrar. Hay personas que dejan recuerdos importantes, aunque sus caminos ya no continúen junto al nuestro."
    },

    {
        tipo: "reflexion",
        titulo: "Un amor sin juegos",
        texto: "En mis planes no está jugar contigo ni mucho menos lastimarte. Quiero construir un cariño sincero, en el que haya respeto, confianza y libertad para que ambos podamos ser nosotros mismos."
    },

    {
        tipo: "reflexion",
        titulo: "Qué hermoso fue enamorarme de ti",
        texto: "Qué hermoso fue enamorarme de ti, y descubrir que no tenía ni idea de lo que se sentía amar y ser amado de verdad."
    },

    {
        tipo: "reflexion",
        titulo: "Siempre serás mi persona favorita",
        texto: "Siempre serás mi persona favorita, no importa el tiempo, la distancia ni nada, siempre serás tú "
    },

    {
        tipo: "reflexion",
        titulo: "Una historia que elijo creer",
        texto: "¿Que si te quiero? Jaja... Te estoy esperando sabiendo que no tengo ni el 7% de posibilidad de hacer vida contigo... pero elijo creer en lo imposible..."
    },

    {
        tipo: "reflexion",
        titulo: "Si no eres el amor de mi vida",
        texto: "Si no eres el amor de mi vida, diré que me equivoqué de vida, pero no de amor."
    },

    {
        tipo: "reflexion",
        titulo: "Bonita",
        texto: "Ella es bonita, no bonita de aquellas que roban portadas, ella es bonita de aquellas que con una sola sonrisa te roban el alma "
    },

    {
        tipo: "reflexion",
        titulo: "Amarte fue mi castigo",
        texto: "Amarte fue mi castigo. Perderte fue mi destino. Besarte fue mi ilusión. Olvidarte fue mi misión. Recordarte fue mi pasión y sufrir fue mi lección..."
    },

    {
        tipo: "reflexion",
        titulo: "Como un atardecer y un amanecer",
        texto: "Eres tan bonita como un atardecer y brillas tan hermosa como el amanecer. Me gustaría permanecer siempre a tu lado."
    },

    {
        tipo: "reflexion",
        titulo: "Las almas que se reconocen",
        texto: "Dicen que las almas que se encuentran y se reconocen nunca se sueltan. Y tú, amor mío, eres la chispa divina, la gracia escondida, el amor de mi vida, mi otra mitad perdida. Eres todo lo que busco y también todo lo que anhelo.",
        referencia: "Escrito por: Club del Escritor de la vida."
    },

    {
        tipo: "reflexion",
        titulo: "El amor es paciente y verdadero",
        texto: "1 Corintios 13, 4-7\n\n4 El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece; 5 no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor; 6 no se goza de la injusticia, mas se goza de la verdad. 7 Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta."
    },

    {
        tipo: "reflexion",
        titulo: "Hermosa ante los ojos de Dios",
        texto: "Eres hermosa y pura ante los ojos de Dios, y serás igual de hermosa y pura ante los ojos de aquel joven que Dios preparó para ti, desde antes de la fundación del mundo."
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

    {
        tipo: "reflexion",
        titulo: "La tristeza también tiene su momento",
        texto: `
            Cuando la tristeza me visita, no la niego ni la escondo. La dejo entrar, la escucho, le doy su espacio. Paso tiempo con ella, la reconozco, y cuando su momento ha pasado, la dejo ir. Porque la tristeza también tiene su propósito, pero no está hecha para quedarse. Mi corazón, a pesar de todo, sigue comprometido con la felicidad. Y eso significa permitir que las emociones vayan y vengan, sin quedarme atrapado en ninguna de ellas.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Cuando el silencio habla",
        texto: `
            Mi silencio es mi peor versión, porque a mí me encanta hablar, reír y bromear; hacer ruido de mil formas. Cuando llega el silencio, es porque algo dentro de mí necesita atención. 
        `
    },

    {
        tipo: "reflexion",
        titulo: "Un mundo sin tu risa",
        texto: `
            No es que no pueda vivir sin ti; es que simplemente no quiero vivir en un mundo en el que tu risa no exista.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Encontrarte antes",
        referencia: "Marina Annenskaya.",
        texto: `
            Si pudiera vivir nuevamente mi vida, en la próxima te encontraría antes para amarte más tiempo.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Lo que nunca llegamos a ser",
        referencia: "Adrián SC.",
        texto: `
            Dicen que todo comienzo tiene un final, pero entonces, ¿por qué siento que nosotros nos quedamos a la mitad?
            
            Como una pausa en el tiempo que nunca llegó a conocer un desenlace, solo preguntas sin respuestas.
            
            ¿Qué habría pasado si nuestra historia hubiera sido diferente?
            
            ¿Qué habría sido de nosotros, de aquellos planes que alguna vez hicimos y de los hijos que nunca llegamos a conocer?
            
            Pero supongo que hay preguntas que nunca encontrarán respuesta y comienzos que nunca llegan a tener un final.
            
            Y quizá lo más triste no sea que nos hayamos perdido, sino que nunca sabremos cómo habría sido nuestra historia si hubiéramos podido vivirla hasta el final.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Decir que me gustas se queda pequeño",
        referencia: "Pablo Fernández · Un poeta solitario.",
        texto: `
            EN ESPAÑOL DECIMOS: «ME GUSTAS MUCHO», PERO EN POESÍA DECIMOS:

Que tienes esa bonita manera de aparecer en mis pensamientos y convertir cualquier día ordinario en uno especial.
            
            Que tu sonrisa tiene algo de magia, porque basta imaginarla para encontrar un motivo de alegría, y que tus ojos son ese lugar donde podría perderme sin desear encontrar el camino de regreso.
            
            Que no solamente me pareces hermosa, sino que admiro la mujer que eres, tus virtudes, tus ocurrencias, tus sueños y hasta esos pequeños detalles que quizá tú no alcanzas a notar, pero que te hacen maravillosa.
            
            Que si pudiera pedirle un regalo a la vida, no sería una fortuna ni una eternidad de promesas; pediría la oportunidad de coincidir contigo, compartir tus alegrías, cuidar tus tristezas y ser una de las razones por las que sonrías cada mañana.
            
            Porque decir que me gustas se queda pequeño cuando lo que siento es esta bonita ilusión de conocerte cada día, admirarte en cada etapa y seguir encontrando motivos para elegirte.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Cómo dejar de pensarte",
        referencia: "Club del Escritor de la vida",
        texto: `
            Cómo le digo a mi mente que deje de pensarte. A mi corazón que deje de extrañarte. A mis ojos que dejen de buscarte. Al silencio que deje de nombrarte. A mi insomnio que deje de recordarte. A mi alma que deje de añorarte.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Las espinas de una rosa",
        texto: `Toda rosa tiene sus espinas. Muéstrame cuáles son las tuyas y yo te mostraré unas manos dispuestas a acompañarte incluso en tus momentos difíciles.`
    },

    {
        tipo: "reflexion",
        titulo: "Encontrarte en todas partes",
        texto: `A veces no te extraño por estar lejos; te extraño porque todo me habla de ti: una canción, un atardecer, una calle y hasta el silencio me recuerda a ti.

Qué curioso es amar a la distancia, no tenerte cerca y encontrarte en todas partes; porque aunque mis ojos no puedan verte, mi corazón encuentra mil formas de recordarte.`
    },

    {
        tipo: "reflexion",
        titulo: "Mi mujer fuerte",
        texto: "Casi no te lo conté, pero gracias por cuidar tan bien de mí. Siempre serás la primera persona que amé y admiré. Siempre serás mi ejemplo de perseverancia...\n\nMI MUJER FUERTE...."
    },

    {
        tipo: "reflexion",
        titulo: "Mi madre, mi luz y mi orgullo",
        texto: "Mamita, tú eres mi luz en la oscuridad, mi orgullo, mi todo. Te amo más que a mi vida, mamá. "
    },

    {
        tipo: "reflexion",
        titulo: "Gracias por tus oraciones, mamita",
        texto: "Gracias, mamita, por tus oraciones, por tu amor y por siempre pedirle a Dios por mí. Tenerte en mi vida es mi mayor bendición. Te amo mucho."
    },

    {
        tipo: "reflexion",
        titulo: "El amor incondicional de una madre",
        destacada: true,
        texto: `
            Mamá, gracias por darme lo que nunca nadie podrá darme jamás: tus palabras sinceras y tu amor incondicional. Te amo, mami.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Todo lo que soy lleva tu huella",
        texto: `
            Mamá, hoy quiero recordarte cuánto te admiro y te agradezco por cada sacrificio, cada consejo y cada momento en que estuviste a mi lado. Todo lo que soy lleva tu huella. Te quiero mucho, hoy y siempre.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El amor más grande de mi vida",
        texto: `
            Que si amo a mi madre... yo la adoro. Eso es lo más lindo que tengo en la vida. ¿Y cómo no dar la vida por ella, si ella me la dio?
        `
    },

    {
        tipo: "reflexion",
        titulo: "Una historia que nos une: mis hermanos",
        texto: `
            Para mis hermanos: solo nosotros sabemos lo que vivimos, lo que tuvimos, lo que nos faltó y los recuerdos que marcaron nuestra infancia. Nos une mucho más que la sangre; nos une una historia que nadie más podrá entender. Los amo, y deseo de corazón verlos felices, cumpliendo sus sueños y recibiendo todo lo bonito que merecen.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La fuerza que aprendí de mi madre",
        texto: `
            Fui criado por una mujer que, aunque la vida no siempre la trató bien, nunca dejó de darlo todo por sus hijos. Vi sus sacrificios, sus desvelos, sus lágrimas y las batallas que libró en silencio. De ella aprendí a ser fuerte, a levantarme después de cada caída y a no rendirme. Quizá no tuvo todo lo que merecía, pero nos dio mucho más de lo que tenía. Si hoy soy quien soy, es porque llevo un pedacito de ella en mí. Gracias a Dios por darme una madre como ella. Te amo, mamita.
        `
    },

    {
        tipo: "capitulo",
        numero: "Capítulo VIII",
        titulo: "Fortaleza y resiliencia",
        descripcion:
            "Caer, aprender, levantarse y proteger aquello que realmente importa.",
        frase: "La fortaleza no consiste en no caer, sino en aprender y continuar."
    },

{
        tipo: "reflexion",
        titulo: "Aún quedan momentos hermosos",
        texto: "Aún te quedan momentos hermosos por vivir. Lo mejor de tu historia no tiene por qué haber ocurrido ya. Aunque hoy atravieses una etapa difícil, todavía puedes conocer nuevos lugares, aprender, descubrir oportunidades y encontrar motivos para agradecer. No confundas una temporada complicada con todo lo que puede llegar a ser tu vida."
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

    {
        tipo: "reflexion",
        titulo: "Jamás te des por vencido",
        texto: `
            En el camino hacia tus sueños vas a encontrar obstáculos, momentos de incertidumbre y situaciones que pondrán a prueba tu determinación.

            Habrá días en los que avanzar parezca imposible, pero recordá que una dificultad no significa que tengas que abandonar.

            Cada caída puede enseñarte algo. Cada error puede ayudarte a mejorar. Y cada vez que decidís volver a intentarlo, fortalecés tu carácter y tu confianza.

            No necesitás tener todo resuelto. Necesitás mantener viva tu visión y seguir dando pasos, incluso cuando el camino se vuelva difícil.

            No abandones una gran misión solamente porque estás atravesando un momento complicado.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Agradecer haberlo atravesado",
        texto: `
            Cuando este año termine, no voy a celebrar que haya pasado; voy a agradecer haberlo atravesado. Fue un periodo difícil que me obligó a reconstruirme y, en el proceso, me enseñó quién soy y qué realmente importa. No fue un año fácil, pero sí uno que me cambió.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Sigue de pie y actúa",
        texto: `
            Aunque no veas resultados, sigue de pie y actúa. No te rindas. Aunque nadie te aplauda y estés cansado, continúa avanzando con paciencia. No necesitas demostrarle nada a los demás: concéntrate en tus objetivos y da un paso a la vez. La constancia puede llevarte más lejos que esperar el momento perfecto.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La victoria y la derrota",
        texto: "La vida es una constante batalla donde se gana o se pierde. Si ganaste, celébralo con humildad. Si perdiste, acéptalo con dignidad.\n\n— Hans Soler."
    },

    {
        tipo: "capitulo",
        numero: "Capítulo IX",
        titulo: "Sabiduría de los filósofos",
        descripcion:
            "Pensamientos atribuidos a grandes pensadores sobre la vida, el carácter y el sentido.",
        frase: "Los grandes pensadores nos dejan preguntas que cada generación debe volver a examinar."
    },

{
        tipo: "reflexion",
        titulo: "Ser mejor y saberlo demasiado",
        referencia: "Relato tradicional sobre la humildad.",
        texto: "Un monje alcanzó una disciplina que nadie en su monasterio igualaba. Ayunaba más, meditaba durante más horas y procuraba no cometer errores. Con los años, comenzó a mirar a los demás por encima del hombro. Su orgullo terminó alejándolo de aquello que debía cultivar: la humildad.\n\nLa enseñanza es sencilla: esforzarse por mejorar es valioso, pero sentirse superior por ello puede convertir una virtud en motivo de soberbia. Ser mejor no significa creerse más que los demás."
    },

    {
        tipo: "reflexion",
        titulo: "El pozo y el agua",
        referencia: "Cuento tradicional atribuido a Birbal.",
        texto: "Un hombre vendió su pozo a otro, pero al día siguiente regresó para cobrarle por el agua que permanecía dentro. «Te vendí el pozo, no el agua», afirmó. El comprador acudió a Birbal, quien le respondió al vendedor que, si el agua era suya y el pozo pertenecía al comprador, debía pagar por ocuparlo o retirar el agua.\n\nQuien intenta aprovecharse de los demás mediante trampas puede terminar atrapado en sus propias contradicciones. La honestidad también consiste en respetar los acuerdos."
    },

    {
        tipo: "reflexion",
        titulo: "Nietzsche — La felicidad y la superación",
        referencia: "Reflexión basada en una idea de El Anticristo, §2; no es una cita textual.",
        texto: `
            Nietzsche relacionó la felicidad con la sensación de crecimiento y superación. En El Anticristo, §2, vincula la felicidad con sentir que aumenta la propia fuerza y que se supera una resistencia.

            Esta idea no significa buscar poder sobre otras personas. Puede entenderse como una invitación a desarrollar nuestras capacidades, afrontar dificultades y superarnos sin convertir la vida en una competencia permanente.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La libertad de pensar por uno mismo",
        referencia: "Reflexión contemporánea; no es una cita textual de Nietzsche.",
        texto: `
            Pensar por uno mismo exige examinar las ideas que recibimos y atrevernos a cambiar de opinión cuando encontramos mejores razones. No se trata de llevar la contraria a los demás, sino de no entregarles nuestra capacidad de juicio.

            Escucha distintas perspectivas, conserva tu criterio y procura que tus decisiones reflejen tus principios, no solamente el deseo de agradar.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La prudencia al compartir tus planes",
        referencia: "Reflexión contemporánea; no es una cita textual de Maquiavelo.",
        texto: `
            No es necesario contar todos tus proyectos a cualquier persona. Antes de compartir algo importante, piensa si esa persona sabrá escucharte con respeto y discreción. La prudencia no consiste en desconfiar de todo el mundo, sino en elegir con cuidado qué compartes y con quién.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Maquiavelo — El patrimonio y el poder",
        referencia: "Nicolás Maquiavelo, El príncipe, capítulo XVII.",
        texto: `
            Maquiavelo escribió que los hombres olvidan más pronto la muerte de su padre que la pérdida de su patrimonio. La frase aparece en el capítulo XVII de El príncipe, en el contexto de su advertencia a los gobernantes sobre no apoderarse de los bienes de sus súbditos.

            La naturaleza humana es así: muchos valoran más lo material que lo espiritual.

            No confíes ciegamente en quien dice quererte, porque cuando ya no
            tengas nada, muchos también dejarán de tenerte.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La amistad y la conveniencia",
        referencia: "Reflexión contemporánea; no es una cita de Maquiavelo.",
        texto: `
            Una amistad pierde equilibrio cuando una persona solo da y la otra únicamente recibe. La diferencia de recursos o responsabilidades no impide una amistad sincera; lo importante es que exista respeto, consideración y reciprocidad.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Las apariencias y los hechos",
        referencia: "Reflexión contemporánea; no es una cita textual de Maquiavelo.",
        texto: `
            Las palabras pueden causar una buena impresión, pero son las acciones las que permiten conocer mejor a una persona. Observa si existe coherencia entre lo que alguien promete y lo que hace, sin juzgar únicamente por una impresión o un momento aislado.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Séneca — La felicidad y la virtud",
        referencia: "Reflexión inspirada en De vita beata (Sobre la vida feliz); no es una cita textual.",
        texto: `
            En Sobre la vida feliz, Séneca examina qué significa vivir bien y relaciona la felicidad con la sabiduría y la virtud. Desde esa perspectiva, una vida valiosa no depende únicamente de las circunstancias externas: también importa cómo pensamos, elegimos y actuamos.

            La serenidad no consiste en controlar todo lo que sucede, sino en cultivar el juicio y el carácter para responder de la mejor manera posible.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Marco Aurelio — No te inquietes por el futuro",
        referencia: "Paráfrasis inspirada en Meditaciones, libro 7, §8; no es una cita textual.",
        texto: `
            No permitas que el futuro te inquiete antes de tiempo. Si llega aquello que hoy te preocupa, podrás afrontarlo con la misma razón que te ayuda a responder a las dificultades del presente.

            Atiende lo que está en tus manos ahora y no conviertas todas las posibilidades en certezas. Prepararte con serenidad es más útil que sufrir por adelantado.
        `
    },

    {
        tipo: "reflexion",
        titulo: "Estoicismo — Todo está conectado",
        texto: `
            La sympatheia era una idea del estoicismo antiguo que expresaba la interconexión de todas las partes del universo. Desde esa perspectiva, nuestras acciones afectan a otras personas y al mundo que compartimos. No significa que todo lo que hacemos vuelva automáticamente a nosotros, sino que formamos parte de una realidad relacionada.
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

    {
        tipo: "reflexion",
        titulo: "Sócrates y el valor de reconocer lo que no sabemos",
        referencia: "Reflexión inspirada en el método socrático; no es una cita histórica.",
        texto: `
            La filosofía de Sócrates destaca la importancia de examinar nuestras propias ideas y reconocer los límites de nuestro conocimiento. Desde esa perspectiva, pedir orientación no es una señal de debilidad: puede ser una forma honesta de aprender.

            El diálogo, las preguntas y la disposición a revisar lo que creemos saber ayudan a acercarnos a una comprensión más clara. Escuchar a otras personas no significa entregarles nuestras decisiones; significa considerar sus razones y pensar por cuenta propia.
        `
    },

    {
        tipo: "reflexion",
        titulo: "La sabiduría se vive",
        destacada: true,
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

    {
        tipo: "capitulo",
        numero: "Capítulo X",
        titulo: "Disciplina y éxito",
        descripcion:
            "El trabajo constante, la preparación y el valor de comenzar.",
        frase: "La disciplina convierte las intenciones en pasos y los pasos en resultados."
    },

{
        tipo: "reflexion",
        titulo: "La dificultad de hoy, la facilidad de mañana",
        texto: "Las excusas hacen que hoy sea fácil, pero mañana más difícil. La disciplina hace que hoy sea difícil, pero mañana más fácil. Cada pequeño esfuerzo que realizas con constancia puede convertirse en una oportunidad y en una capacidad que antes no tenías."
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

    {
        tipo: "reflexion",
        titulo: "La persistencia y la confianza en uno mismo",
        texto: `
            Jamás, jamás se den por vencidos, y creo que esto es más importante que cualquier otra cosa. Si resuelve con anticipación que una vez que haya pensado lograr su meta, nunca se dará por vencido, nunca se rendirá, que nada podrá detenerlo, que todas las dificultades serán solamente incentivos para continuar, que se convertirá en un paranoide inverso y que considerará todos los problemas, buscando el lado bueno de estos, sin buscar la lección que va a aprender, que buscará la forma de voltear esta situación para su provecho: si sigue haciendo eso, si se mantiene optimista, si mantiene la actitud de expectativas de confianza, debe y podrá tener éxito.

            Y finalmente, con respecto a la persistencia —la cualidad que determina todo su éxito— déjeme decirle esto: su persistencia es la medida de su creencia en sí mismo, y cada vez que persista ante la adversidad, su creencia en sí mismo aumentará, hasta llegar a un punto en que no va a parar hasta alcanzar su meta y lograr sus objetivos. Se lo aseguro.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El arrepentimiento de lo que nunca intentamos",
        texto: `
            Algún día vas a recordar esta etapa de tu vida y desearás haber hecho algunas cosas de otra manera. Vas a pensar en ese proyecto que nunca comenzaste, en aquella habilidad que siempre quisiste desarrollar, en las veces que sabías que debías cambiar pero preferiste esperar. Y quizás lo más doloroso no sea recordar los errores que cometiste, sino darte cuenta de que hubo cosas que ni siquiera intentaste. No fracasaste en ellas; simplemente las dejaste pendientes, hasta que la vida siguió avanzando sin esperarte, porque el tiempo tiene una característica que deberías tomar mucho más en serio.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El peso del arrepentimiento",
        texto: `
            ¿Sabes qué puede pesar más que un error? El arrepentimiento de mirar atrás y pensar: «Debí haberlo intentado». En lugar de arriesgarlo todo impulsivamente, atrévete a dar hoy un primer paso sensato hacia aquello que valoras.
        `
    },

    {
        tipo: "reflexion",
        titulo: "El poder del enfoque y la perseverancia",
        texto: `
            La constancia puede llevarte más lejos que esperar a que todo llegue por sí solo. Avanzar requiere paciencia, enfoque y esfuerzo, pero también descanso y equilibrio. No confundas la perseverancia con exigirte sin medida: un objetivo importante se construye paso a paso.
        `
    },

    {
        tipo: "capitulo",
        numero: "Capítulo XI",
        titulo: "Verdad y sinceridad",
        descripcion:
            "La verdad, el silencio y aquello que necesitamos aprender a expresar.",
        frase: "La verdad puede ser difícil, pero la sinceridad nos permite caminar con claridad."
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

    {
        tipo: "reflexion",
        titulo: "La confianza se construye con coherencia",
        texto: `Una gota de mentira puede contaminar un mar de confianza. La honestidad y la sinceridad dan solidez a nuestras relaciones; la puntualidad también demuestra respeto por el tiempo de los demás. Y las acciones deben respaldar las palabras: una promesa tiene sentido cuando se convierte en hechos.`
    },

    {
        tipo: "capitulo",
        numero: "Capítulo XII",
        titulo: "Crecimiento personal",
        descripcion:
            "Cambiar nuestra mirada, aprender de las caídas y construir carácter.",
        frase: "Crecer es revisar nuestras ideas y permitir que la experiencia nos enseñe."
    },

{
        tipo: "reflexion",
        titulo: "Soltar para volver a florecer",
        texto: "Los árboles dejan caer sus hojas en otoño, quizás para recordarnos que soltar no significa perder, sino prepararnos para volver a florecer. Hay etapas que terminan y cambios que no podemos evitar. Aceptarlos con paciencia también forma parte de crecer."
    },

    {
        tipo: "reflexion",
        titulo: "Quejarse sin cambiar también es aceptar",
        texto: "“Cuando uno se queja de una situación y no la cambia, la está aceptando.” —Anónimo\n\nQuejarse sin actuar es otra forma de rendirse, pero sin asumirlo.\n\nEs permanecer en un lugar que no te gusta, esperando que algo externo lo transforme por ti. Pero la vida no funciona así.\n\nCada vez que te quejas sin hacer nada, estás diciendo: “esto me duele, pero no tanto como para moverme”.\n\nCambiar duele, pero quedarte también. Solo tú decides cuál es el dolor que quieres cargar.\n\nHoy, pregúntate: ¿Estás dispuesto a seguir aceptando lo que te roba la paz?"
    },

    {
        tipo: "reflexion",
        titulo: "Confía en tu propio proceso",
        texto: "No te compares con nadie. Tu proceso es único, tu momento llegará y todo aquello por lo que estás luchando tendrá sentido. Confía en ti y sigue adelante."
    },

    {
        tipo: "reflexion",
        titulo: "Habla con tus demonios",
        texto: "“No luches con tus demonios, habla con ellos.” —Anónimo\n\nLos demonios que más temes no vienen a destruirte, vienen a enseñarte.\n\nCada miedo, cada herida, cada sombra interna guarda un mensaje esperando ser escuchado.\n\nSi los ignoras, gritan. Si los atacas, se defienden. Pero si los miras con calma y les preguntas por qué están ahí, algo cambia.\n\nA veces, lo que más te atormenta solo quiere tu atención.\n\nHoy, en vez de huir de eso que te inquieta, siéntate con ello.\n\nEscucha.\n\nPuede que ahí esté tu mayor crecimiento."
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

    {
        tipo: "reflexion",
        titulo: "El tiempo de florecer",
        texto: `A veces, la vida nos enseña que no todas las raíces se ven, no todas las heridas se cuentan y no todas las flores brotan al mismo tiempo. Cada persona tiene su historia, su proceso y su manera de florecer.`
    },

    {
        tipo: "reflexion",
        titulo: "Date tiempo para ti",
        texto: `Está bien necesitar un momento a solas, llorar o descansar cuando sientes que necesitas una pausa. Tómate tu tiempo; no tienes por qué apresurarte ni exigirte resolverlo todo de inmediato.

No eres una mala persona por dedicarte un tiempo para ti. Tampoco eres una mala amistad por tardar en responder un mensaje.

Recuerda: no eres todo lo que tus pensamientos te hacen creer.`
    },

    {
        tipo: "reflexion",
        titulo: "La luz que llevas dentro",
        texto: `Ojalá la vida te abrace en todos esos días en que nadie lo haga, que nunca te falten motivos para sonreír y que, incluso cuando el mundo se apague, encuentres luz dentro de ti.

Y si algún día dudas de lo mucho que vales, recuerda que hasta las estrellas son hermosas sin saber que alguien las contempla.`
    },

    {
        tipo: "editorial",
        seccion: "SOBRE ESTA OBRA",
        titulo: "Una obra para seguir creciendo",
        texto: `
            Sabiduría Eterna es una recopilación de filosofía, pensamientos y reflexiones sobre distintos aspectos de la vida. Sus capítulos recorren temas como el valor propio, las relaciones humanas, la generosidad, la libertad, el pensamiento crítico, la fortaleza, el crecimiento personal, la fe y la familia.

            Esta obra permanece abierta al aprendizaje. Sus páginas pueden crecer con nuevas ideas y nuevas reflexiones, conservando siempre el propósito de invitar a pensar y a vivir con mayor conciencia.

            Gracias por dedicar parte de tu tiempo a recorrer estas páginas. La lectura termina, pero la reflexión continúa en cada decisión, en cada acto de bondad y en cada paso que damos.
        `
    },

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
    },

    {
        tipo: "creditos",
        seccion: "EDICIÓN DIGITAL",
        titulo: "SABIDURÍA ETERNA",
        texto: `
            Filosofía · Conocimiento · Reflexiones

            Una obra dedicada a explorar la vida, el carácter, el pensamiento, la fe, el amor y el valor de la familia.

            Su propósito es invitar a la reflexión, despertar preguntas y recordar que el conocimiento adquiere verdadero sentido cuando se convierte en una forma más consciente de vivir.

            Edición digital · 2026

            Esta obra permanece abierta al aprendizaje y al crecimiento. Cada nueva lectura puede abrir una nueva manera de comprender.
        `
    }

];

// Agrupa reflexiones breves y consecutivas del mismo tema en una página.
const gruposDeLectura = [
    ["Una oración por los tiempos que vienen", "El Padre nuestro"],
    ["La alegría del arrepentimiento", "Dios transforma nuestro corazón"],
    ["Vivir para agradar a Dios", "Salmo 71:1-8"],
    ["La constancia del bien", "El regalo más valioso"],
    ["La riqueza de poder ayudar", "La verdadera clase"],
    ["Qué hermoso fue enamorarme de ti", "Siempre serás mi persona favorita"],
    ["Una historia que elijo creer", "Si no eres el amor de mi vida"],
    ["Bonita", "Amarte fue mi castigo"],
    ["Como un atardecer y un amanecer", "Hermosa ante los ojos de Dios"],
    ["Mi madre, mi luz y mi orgullo", "Gracias por tus oraciones, mamita"]
];

for (const [tituloPrincipal, tituloSecundario] of gruposDeLectura) {
    const indicePrincipal = paginas.findIndex(item => item.titulo === tituloPrincipal);
    const indiceSecundario = paginas.findIndex(item => item.titulo === tituloSecundario);
    if (indicePrincipal < 0 || indiceSecundario !== indicePrincipal + 1) continue;

    const principal = paginas[indicePrincipal];
    const secundario = paginas[indiceSecundario];
    principal.apartados = [
        ...(principal.apartados || [{ titulo: principal.titulo, texto: principal.texto }]),
        { titulo: secundario.titulo, texto: secundario.texto }
    ];
    if (secundario.referencia) {
        principal.referenciasAgrupadas = [
            ...(principal.referenciasAgrupadas || []),
            secundario.referencia
        ];
    }
    paginas.splice(indiceSecundario, 1);
}


/* =====================================================
   PÁGINA ACTUAL
===================================================== */

let paginaActual = 0;
let direccionAnimacion = "adelante";
const CLAVE_LECTURA = "sabiduriaEterna_ultimaPagina";
const CLAVE_LECTURA_TITULO = "sabiduriaEterna_ultimaPaginaTitulo";
const CLAVE_FAVORITOS = "sabiduriaEterna_favoritos";
const CLAVE_CAPITULOS_VISITADOS = "sabiduriaEterna_capitulosVisitados";

const VERSION_CONTENIDO = "10";
const TITULOS_PAGINAS_VERSION_9 = [
    "Una invitación a la sabiduría",
    "A quienes buscan comprender",
    "Una verdad para comenzar",
    "El comienzo de un camino interior",
    "Dios, fe y oración",
    "Fuerza, amor y dominio propio",
    "La promesa de Rut",
    "La juventud y sus decisiones",
    "Una nueva oportunidad",
    "La fe también exige acción",
    "Oración de agradecimiento",
    "Confía y deja que Dios actúe",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "Vivir para agradar a Dios",
    "Salmo 71:1-8",
    "No tengas miedo: Dios está contigo",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Una mujer maravillosa",
    "Relaciones y entorno",
    "No todos somos iguales",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Una persona con quien hablar sin máscaras",
    "El poder del silencio",
    "Aléjate de quien te resta",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "La verdadera clase",
    "Bondad con límites",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Leer de derecha a izquierda",
    "Amor y emociones",
    "El sol, la noche y tú",
    "El capítulo más hermoso",
    "Un amor sin juegos",
    "Qué hermoso fue enamorarme de ti",
    "Siempre serás mi persona favorita",
    "Una historia que elijo creer",
    "Si no eres el amor de mi vida",
    "Bonita",
    "Amarte fue mi castigo",
    "Como un atardecer y un amanecer",
    "Las almas que se reconocen",
    "El amor es paciente y verdadero",
    "Hermosa ante los ojos de Dios",
    "El miedo a perder",
    "El amor que permanece",
    "La tristeza también tiene su momento",
    "Cuando el silencio habla",
    "Un mundo sin tu risa",
    "Encontrarte antes",
    "Lo que nunca llegamos a ser",
    "Decir que me gustas se queda pequeño",
    "Cómo dejar de pensarte",
    "Fortaleza y resiliencia",
    "Aún quedan momentos hermosos",
    "Cuida lo que tendrás mañana",
    "No entregues tu paz",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Agradecer haberlo atravesado",
    "Sigue de pie y actúa",
    "La victoria y la derrota",
    "Sabiduría de los filósofos",
    "Ser mejor y saberlo demasiado",
    "El pozo y el agua",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "Disciplina y éxito",
    "La dificultad de hoy, la facilidad de mañana",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "La confianza se construye con coherencia",
    "Crecimiento personal",
    "Soltar para volver a florecer",
    "Quejarse sin cambiar también es aceptar",
    "Confía en tu propio proceso",
    "Habla con tus demonios",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "El tiempo de florecer",
    "Date tiempo para ti",
    "La luz que llevas dentro",
    "El amor y el valor de la familia",
    "Las espinas de una rosa",
    "Encontrarte en todas partes",
    "Mi mujer fuerte",
    "Mi madre, mi luz y mi orgullo",
    "Gracias por tus oraciones, mamita",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "La fuerza que aprendí de mi madre",
    "Una obra para seguir creciendo",
    "El camino continúa",
    "SABIDURÍA ETERNA"
];
const TITULOS_PAGINAS_VERSION_8 = [
    "Una invitación a la sabiduría",
    "A quienes buscan comprender",
    "Una verdad para comenzar",
    "El comienzo de un camino interior",
    "Dios, fe y oración",
    "Una nueva oportunidad",
    "La fe también exige acción",
    "Oración de agradecimiento",
    "Confía y deja que Dios actúe",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "Vivir para agradar a Dios",
    "Salmo 71: una roca de refugio",
    "No tengas miedo: Dios está contigo",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Una mujer maravillosa",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Una persona con quien hablar sin máscaras",
    "El poder del silencio",
    "Aléjate de quien te resta",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "La verdadera clase",
    "Bondad con límites",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Leer de derecha a izquierda",
    "Amor y emociones",
    "Qué hermoso fue enamorarme de ti",
    "Siempre serás mi persona favorita",
    "Una historia que elijo creer",
    "Si no eres el amor de mi vida",
    "Bonita",
    "Amarte fue mi castigo",
    "Como un atardecer y un amanecer",
    "Las almas que se reconocen",
    "El amor es paciente y verdadero",
    "Hermosa ante los ojos de Dios",
    "El miedo a perder",
    "El amor que permanece",
    "La tristeza también tiene su momento",
    "Cuando el silencio habla",
    "Un mundo sin tu risa",
    "Encontrarte antes",
    "Lo que nunca llegamos a ser",
    "Decir que me gustas se queda pequeño",
    "Cómo dejar de pensarte",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "No entregues tu paz",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Agradecer haberlo atravesado",
    "Sigue de pie y actúa",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Crecimiento personal",
    "Quejarse sin cambiar también es aceptar",
    "Confía en tu propio proceso",
    "Habla con tus demonios",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "El amor y el valor de la familia",
    "Mi mujer fuerte",
    "Mi madre, mi luz y mi orgullo",
    "Gracias por tus oraciones, mamita",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "La fuerza que aprendí de mi madre",
    "Una obra para seguir creciendo",
    "El camino continúa"
];
const TITULOS_PAGINAS_VERSION_7 = [
    "Una invitación a la sabiduría",
    "A quienes buscan comprender",
    "Una verdad para comenzar",
    "El comienzo de un camino interior",
    "Fe y esperanza",
    "Una nueva oportunidad",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Una mujer maravillosa",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "La verdadera clase",
    "Quejarse sin cambiar también es aceptar",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Leer de derecha a izquierda",
    "Qué hermoso fue enamorarme de ti",
    "Siempre serás mi persona favorita",
    "Una historia que elijo creer",
    "Si no eres el amor de mi vida",
    "Bonita",
    "Amarte fue mi castigo",
    "Como un atardecer y un amanecer",
    "Las almas que se reconocen",
    "El amor es paciente y verdadero",
    "Hermosa ante los ojos de Dios",
    "Amor y emociones",
    "El miedo a perder",
    "El amor que permanece",
    "Una persona con quien hablar sin máscaras",
    "La tristeza también tiene su momento",
    "Cuando el silencio habla",
    "Un mundo sin tu risa",
    "Encontrarte antes",
    "Lo que nunca llegamos a ser",
    "Decir que me gustas se queda pequeño",
    "Cómo dejar de pensarte",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "El poder del silencio",
    "No entregues tu paz",
    "Bondad con límites",
    "Aléjate de quien te resta",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Agradecer haberlo atravesado",
    "Sigue de pie y actúa",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "Confía en tu propio proceso",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Habla con tus demonios",
    "Crecimiento personal",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "Reflexiones finales",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "La fe también exige acción",
    "Oración de agradecimiento",
    "Confía y deja que Dios actúe",
    "Dios, la fe y el poder de la oración",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "Vivir para agradar a Dios",
    "Salmo 71: una roca de refugio",
    "No tengas miedo: Dios está contigo",
    "Mi mujer fuerte",
    "Mi madre, mi luz y mi orgullo",
    "Gracias por tus oraciones, mamita",
    "El amor y el valor de la familia",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "La fuerza que aprendí de mi madre",
    "Una obra para seguir creciendo",
    "El camino continúa",
    "Créditos de la obra"
];
const TITULOS_PAGINAS_VERSION_6 = [
    "Una invitación a la sabiduría",
    "A quienes buscan comprender",
    "Una verdad para comenzar",
    "El comienzo de un camino interior",
    "Fe y esperanza",
    "Una nueva oportunidad",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "La verdadera clase",
    "Quejarse sin cambiar también es aceptar",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Leer de derecha a izquierda",
    "Qué hermoso fue enamorarme de ti",
    "Siempre serás mi persona favorita",
    "Una historia que elijo creer",
    "Si no eres el amor de mi vida",
    "Bonita",
    "Amarte fue mi castigo",
    "Como un atardecer y un amanecer",
    "Las almas que se reconocen",
    "El amor es paciente y verdadero",
    "Hermosa ante los ojos de Dios",
    "Amor y emociones",
    "El miedo a perder",
    "El amor que permanece",
    "Una persona con quien hablar sin máscaras",
    "La tristeza también tiene su momento",
    "Cuando el silencio habla",
    "Un mundo sin tu risa",
    "Encontrarte antes",
    "Lo que nunca llegamos a ser",
    "Decir que me gustas se queda pequeño",
    "Cómo dejar de pensarte",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "El poder del silencio",
    "No entregues tu paz",
    "Bondad con límites",
    "Aléjate de quien te resta",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Agradecer haberlo atravesado",
    "Sigue de pie y actúa",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "Confía en tu propio proceso",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Habla con tus demonios",
    "Crecimiento personal",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "Reflexiones finales",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "La fe también exige acción",
    "Oración de agradecimiento",
    "Una oración para comenzar el día con fe",
    "Confía y deja que Dios actúe",
    "Dios, la fe y el poder de la oración",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "Vivir para agradar a Dios",
    "Salmo 71: una roca de refugio",
    "No tengas miedo: Dios está contigo",
    "Mi mujer fuerte",
    "Mi madre, mi luz y mi orgullo",
    "Gracias por tus oraciones, mamita",
    "El amor y el valor de la familia",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "La fuerza que aprendí de mi madre",
    "Una obra para seguir creciendo",
    "El camino continúa",
    "Créditos de la obra"
];
const TITULOS_PAGINAS_VERSION_5 = [
    "Una invitación a la sabiduría",
    "A quienes buscan comprender",
    "Una verdad para comenzar",
    "El comienzo de un camino interior",
    "Fe y esperanza",
    "Una nueva oportunidad",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "La verdadera clase",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Leer de derecha a izquierda",
    "Amor y emociones",
    "El miedo a perder",
    "El amor que permanece",
    "Una persona con quien hablar sin máscaras",
    "La tristeza también tiene su momento",
    "Cuando el silencio habla",
    "Un mundo sin tu risa",
    "Encontrarte antes",
    "Lo que nunca llegamos a ser",
    "Decir que me gustas se queda pequeño",
    "Cómo dejar de pensarte",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "El poder del silencio",
    "No entregues tu paz",
    "Bondad con límites",
    "Aléjate de quien te resta",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Agradecer haberlo atravesado",
    "Sigue de pie y actúa",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Crecimiento personal",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "Reflexiones finales",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "Dios, la fe y el poder de la oración",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "Vivir para agradar a Dios",
    "Salmo 71: una roca de refugio",
    "No tengas miedo: Dios está contigo",
    "El amor y el valor de la familia",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "La fuerza que aprendí de mi madre",
    "Una obra para seguir creciendo",
    "El camino continúa",
    "Créditos de la obra"
];
const TITULOS_PAGINAS_VERSION_4 = [
    "Una invitación a la sabiduría",
    "A quienes buscan comprender",
    "Una verdad para comenzar",
    "El comienzo de un camino interior",
    "Fe y esperanza",
    "Una nueva oportunidad",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Amor y emociones",
    "El miedo a perder",
    "El amor que permanece",
    "Una persona con quien hablar sin máscaras",
    "La tristeza también tiene su momento",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "El poder del silencio",
    "No entregues tu paz",
    "Bondad con límites",
    "Aléjate de quien te resta",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Sigue de pie y actúa",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Crecimiento personal",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "Reflexiones finales",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "Dios, la fe y el poder de la oración",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "El amor y el valor de la familia",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "Una obra para seguir creciendo",
    "El camino continúa",
    "Créditos de la obra"
];
const TITULOS_PAGINAS_VERSION_3 = [
    "Una invitación a la sabiduría",
    "A quienes buscan comprender",
    "El comienzo de un camino interior",
    "Fe y esperanza",
    "Una nueva oportunidad",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Amor y emociones",
    "El miedo a perder",
    "El amor que permanece",
    "Una persona con quien hablar sin máscaras",
    "La tristeza también tiene su momento",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "El poder del silencio",
    "No entregues tu paz",
    "Bondad con límites",
    "Aléjate de quien te resta",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Sigue de pie y actúa",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Crecimiento personal",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "Reflexiones finales",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "Dios, la fe y el poder de la oración",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "El amor y el valor de la familia",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "Una obra para seguir creciendo",
    "El camino continúa"
];
const TITULOS_PAGINAS_VERSION_2 = [
    "Fe y esperanza",
    "Una nueva oportunidad",
    "Valor propio",
    "Tu verdadero valor",
    "No te destruyas por los demás",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "No se puede volar junto a quienes te despluman",
    "Cuando la oscuridad revela las compañías",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "La riqueza de poder ayudar",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "El tiempo es la verdadera riqueza",
    "El valor de atreverse a cambiar",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Amor y emociones",
    "El miedo a perder",
    "El amor que permanece",
    "Una persona con quien hablar sin máscaras",
    "La tristeza también tiene su momento",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "El poder del silencio",
    "No entregues tu paz",
    "Bondad con límites",
    "Aléjate de quien te resta",
    "Todavía puedes",
    "Levántate",
    "Jamás te des por vencido",
    "Sigue de pie y actúa",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Sócrates y el valor de pedir ayuda",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "La persistencia y la confianza en uno mismo",
    "El arrepentimiento de lo que nunca intentamos",
    "El peso del arrepentimiento",
    "El poder del enfoque y la perseverancia",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Crecimiento personal",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "Reflexiones finales",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "Dios, la fe y el poder de la oración",
    "Una oración por los tiempos que vienen",
    "El Padre nuestro",
    "Las puertas que Dios abre",
    "La alegría del arrepentimiento",
    "Dios transforma nuestro corazón",
    "Nunca olvides agradecer a Dios",
    "Oración para comenzar el día",
    "El Señor es mi pastor",
    "El amor y el valor de la familia",
    "El amor incondicional de una madre",
    "Todo lo que soy lleva tu huella",
    "El amor más grande de mi vida",
    "Una historia que nos une: mis hermanos",
    "El camino continúa"
];
const CLAVE_VERSION_CONTENIDO = "sabiduriaEterna_versionContenido";
const TITULOS_PAGINAS_ANTIGUAS = [
    "Fe y esperanza",
    "Una nueva oportunidad",
    "Valor propio",
    "Tu verdadero valor",
    "Relaciones y entorno",
    "Cuando tu crecimiento incomoda",
    "La envidia no detiene tu camino",
    "No necesitas explicarte",
    "Generosidad y nobleza",
    "La constancia del bien",
    "El regalo más valioso",
    "Propósito y libertad",
    "Tu propio propósito",
    "Aprender a decir no",
    "Pensamiento crítico",
    "Pensar antes de creer",
    "Amor y emociones",
    "El miedo a perder",
    "El amor que permanece",
    "Fortaleza y resiliencia",
    "Cuida lo que tendrás mañana",
    "El poder del silencio",
    "No entregues tu paz",
    "Bondad con límites",
    "Aléjate de quien te resta",
    "Todavía puedes",
    "Levántate",
    "Sabiduría de los filósofos",
    "Nietzsche — Propósito y sentido",
    "Nietzsche — Ser diferente",
    "Maquiavelo — Guarda tus pensamientos",
    "Maquiavelo — Lo material",
    "Maquiavelo — Amistades desiguales",
    "Maquiavelo — Las dos caras",
    "Séneca — La felicidad interior",
    "Marco Aurelio — El miedo al futuro",
    "Estoicismo — Todo está conectado",
    "Estoicismo — No sufras antes de tiempo",
    "Estoicismo — Protege tu centro",
    "Disciplina y éxito",
    "La disciplina transforma",
    "Prepárate antes de la oportunidad",
    "Empieza hoy",
    "Verdad y sinceridad",
    "La verdad no necesita memoria",
    "Lo que callas también habla",
    "Crecimiento personal",
    "Cambia tu mirada",
    "Desde el fondo solo queda subir",
    "El carácter se construye cada día",
    "Reflexiones finales",
    "La sabiduría se vive",
    "Nunca dejes de aprender",
    "El camino continúa"
];

function migrarDatosGuardados() {
    try {
        const versionAnterior = localStorage.getItem(CLAVE_VERSION_CONTENIDO) || "1";
        if (versionAnterior === VERSION_CONTENIDO) return;

        const titulosAnteriores = versionAnterior === "9"
            ? TITULOS_PAGINAS_VERSION_9
            : versionAnterior === "8"
            ? TITULOS_PAGINAS_VERSION_8
            : versionAnterior === "7"
            ? TITULOS_PAGINAS_VERSION_7
            : versionAnterior === "6"
            ? TITULOS_PAGINAS_VERSION_6
            : versionAnterior === "5"
            ? TITULOS_PAGINAS_VERSION_5
            : versionAnterior === "4"
            ? TITULOS_PAGINAS_VERSION_4
            : versionAnterior === "3"
                ? TITULOS_PAGINAS_VERSION_3
                : versionAnterior === "2"
                ? TITULOS_PAGINAS_VERSION_2
                : TITULOS_PAGINAS_ANTIGUAS;

        const indicePorTitulo = new Map();
        paginas.forEach((item, indice) => {
            if (item.titulo) indicePorTitulo.set(item.titulo, indice);
            (item.apartados || []).forEach(apartado => {
                if (apartado.titulo) indicePorTitulo.set(apartado.titulo, indice);
            });
        });
        indicePorTitulo.set("Salmo 71: una roca de refugio", paginas.findIndex(item => item.titulo === "Salmo 71:1-8"));

        const favoritosAntiguos = JSON.parse(localStorage.getItem(CLAVE_FAVORITOS) || "[]");
        if (Array.isArray(favoritosAntiguos)) {
            const favoritosNuevos = favoritosAntiguos
                .map(indice => titulosAnteriores[indice])
                .map(titulo => indicePorTitulo.get(titulo))
                .filter(indice => Number.isInteger(indice) && paginas[indice]?.tipo === "reflexion");
            localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify([...new Set(favoritosNuevos)]));
        }

        const lecturaAntigua = Number(localStorage.getItem(CLAVE_LECTURA));
        if (Number.isInteger(lecturaAntigua) && lecturaAntigua >= 0) {
            const tituloAnterior = titulosAnteriores[lecturaAntigua];
            const nuevaUbicacion = indicePorTitulo.get(tituloAnterior);
            if (Number.isInteger(nuevaUbicacion)) {
                localStorage.setItem(CLAVE_LECTURA, String(nuevaUbicacion));
            }
        }

        localStorage.setItem(CLAVE_VERSION_CONTENIDO, VERSION_CONTENIDO);
    } catch (error) {
        // Si el almacenamiento está bloqueado, el libro sigue funcionando normalmente.
    }
}

migrarDatosGuardados();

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
    try {
        localStorage.setItem(CLAVE_LECTURA, String(paginaActual));
        const contenido = paginas[paginaActual];
        if (contenido?.titulo) {
            localStorage.setItem(CLAVE_LECTURA_TITULO, JSON.stringify({
                tipo: contenido.tipo,
                titulo: contenido.titulo
            }));
        }
    } catch (error) {}
}

function recuperarUltimaLectura() {
    try {
        const referencia = JSON.parse(localStorage.getItem(CLAVE_LECTURA_TITULO) || "null");
        if (referencia && typeof referencia.titulo === "string") {
            const indice = paginas.findIndex(item =>
                item.tipo === referencia.tipo && (
                    item.titulo === referencia.titulo ||
                    (item.apartados || []).some(apartado => apartado.titulo === referencia.titulo)
                )
            );
            if (indice >= 0) return indice;
        }

        const ultima = Number(localStorage.getItem(CLAVE_LECTURA));
        return Number.isInteger(ultima) && ultima >= 0 && ultima < paginas.length ? ultima : 0;
    } catch (error) {
        return 0;
    }
}

function cargarCapitulosVisitados() {
    try {
        const guardados = JSON.parse(localStorage.getItem(CLAVE_CAPITULOS_VISITADOS) || "[]");
        return Array.isArray(guardados) ? [...new Set(guardados.filter(x => typeof x === "string"))] : [];
    } catch (error) { return []; }
}

function registrarCapituloVisitado() {
    let capitulo = null;
    for (let i = paginaActual; i >= 0; i--) {
        if (paginas[i]?.tipo === "capitulo") { capitulo = paginas[i].numero; break; }
    }
    if (!capitulo) return;
    const visitados = cargarCapitulosVisitados();
    if (!visitados.includes(capitulo)) {
        visitados.push(capitulo);
        try { localStorage.setItem(CLAVE_CAPITULOS_VISITADOS, JSON.stringify(visitados)); } catch (error) {}
        if (biblioteca?.classList.contains("abierta")) crearBiblioteca();
    }
}

function cambiarPagina(nuevaPagina, direccion) {
    if (nuevaPagina < 0 || nuevaPagina >= paginas.length || nuevaPagina === paginaActual) return;
    detenerLecturaVoz();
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
    registrarCapituloVisitado();
    pagina.classList.remove("pasando-adelante", "pasando-atras");
    pagina.innerHTML = "";
    void pagina.offsetWidth;
    pagina.classList.add(direccionAnimacion === "atras" ? "pasando-atras" : "pasando-adelante");


    /* ==========================================
       PÁGINAS EDITORIALES
    =========================================== */

    if (contenido.tipo === "editorial" || contenido.tipo === "creditos") {
        const texto = contenido.texto
            .trim()
            .split("\n\n")
            .map(parrafo => `<p>${parrafo.trim()}</p>`)
            .join("");

        pagina.innerHTML = `
            <article class="reflexion pagina-editorial ${contenido.destacadaEditorial ? "pagina-apertura" : ""}">
                <div class="editorial-kicker">${contenido.seccion}</div>
                <h2>${contenido.titulo}</h2>
                <div class="decoracion"></div>
                ${texto}
                <div class="editorial-sello" aria-hidden="true">✦</div>
            </article>
        `;
    }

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
                <blockquote class="frase-capitulo">${contenido.frase || ""}</blockquote>

            </div>
        `;
    }


    /* ==========================================
       REFLEXIÓN
    =========================================== */

    else if (contenido.tipo === "reflexion") {

        const apartados = contenido.apartados || [
            { titulo: contenido.titulo, texto: contenido.texto }
        ];

        const secciones = apartados.map((apartado, indice) => {
            const textoApartado = apartado.texto
                .trim()
                .split("\n\n")
                .map(parrafo => `<p>${parrafo.trim()}</p>`)
                .join("");
            return `
                ${indice === 0 ? "" : `<h3 class="subtitulo-reflexion">${apartado.titulo}</h3>`}
                ${textoApartado}
            `;
        }).join("");

        const referencias = [
            contenido.referencia,
            ...(contenido.referenciasAgrupadas || [])
        ].filter(Boolean).map(referencia =>
            `<div class="referencia-literaria">${referencia}</div>`
        ).join("");

        pagina.innerHTML = `
            <article class="reflexion">
                <h2>${contenido.titulo}</h2>
                ${secciones}
                ${referencias}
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

    // Actualiza la línea dorada de avance sin alterar el contenido del libro.
    const porcentajeLectura = Math.round(((paginaActual + 1) / paginas.length) * 100);
    if (barraProgresoLectura) {
        barraProgresoLectura.style.width = `${porcentajeLectura}%`;
    }
    if (contenedorProgresoLectura) {
        contenedorProgresoLectura.setAttribute("aria-valuemax", String(paginas.length));
        contenedorProgresoLectura.setAttribute("aria-valuenow", String(paginaActual + 1));
        contenedorProgresoLectura.setAttribute("aria-valuetext", `Página ${paginaActual + 1} de ${paginas.length}, ${porcentajeLectura}%`);
    }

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

    paginaActual = recuperarUltimaLectura();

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

// El botón superior de cerrar libro se retiró para simplificar la barra.


/* =====================================================
   VOLVER AL INICIO
===================================================== */

volverInicio.addEventListener("click", () => {

    detenerLecturaVoz();
    pausarMusica();
    cerrarPanelHerramientasAudio();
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

// Paseo de páginas: avanza durante varios segundos, retrocede dos hojas
// y termina en una reflexión elegida al azar dentro de la zona central del libro.
if (botonSorprendeme) {
    botonSorprendeme.addEventListener("click", async () => {
        if (animacionAzarEnCurso) return;

        const reflexiones = paginas
            .map((contenido, indice) => contenido?.tipo === "reflexion" ? indice : -1)
            .filter(indice => indice >= 0);

        if (!reflexiones.length) return;

        animacionAzarEnCurso = true;
        botonSorprendeme.disabled = true;
        botonSorprendeme.setAttribute("aria-busy", "true");
        botonSorprendeme.classList.add("sorteo-en-curso");

        const pausa = ms => new Promise(resolve => window.setTimeout(resolve, ms));
        const pasarHoja = (direccion) => {
            let siguienteIndice;
            if (direccion === "adelante") {
                siguienteIndice = (paginaActual + 1) % paginas.length;
            } else {
                siguienteIndice = (paginaActual - 1 + paginas.length) % paginas.length;
            }
            cambiarPagina(siguienteIndice, direccion);
        };

        try {
            // 20 hojas seguidas mantienen el efecto visible durante varios segundos.
            for (let i = 0; i < 20; i++) {
                pasarHoja("adelante");
                await pausa(360);
            }

            // Dos retrocesos claros antes de revelar la página final.
            for (let i = 0; i < 2; i++) {
                pasarHoja("atras");
                await pausa(520);
            }

            const mitadInicial = Math.floor(paginas.length * 0.25);
            const mitadFinal = Math.ceil(paginas.length * 0.75);
            let candidatas = reflexiones.filter(indice =>
                indice >= mitadInicial &&
                indice <= mitadFinal &&
                indice !== ultimaReflexionAleatoria
            );

            if (!candidatas.length) {
                candidatas = reflexiones.filter(indice => indice !== ultimaReflexionAleatoria);
            }
            if (!candidatas.length) candidatas = reflexiones;

            const elegida = candidatas[Math.floor(Math.random() * candidatas.length)];
            await pausa(450);
            cambiarPagina(elegida, elegida >= paginaActual ? "adelante" : "atras");
            ultimaReflexionAleatoria = elegida;
        } finally {
            await pausa(350);
            botonSorprendeme.disabled = false;
            botonSorprendeme.removeAttribute("aria-busy");
            botonSorprendeme.classList.remove("sorteo-en-curso");
            animacionAzarEnCurso = false;
        }
    });
}



/* =====================================================
   NOTIFICACIONES DIARIAS · SUPABASE WEB PUSH
===================================================== */
if (botonNotificaciones) {
    const PUSH_API = "https://wrajswxpgfqogwzqbhra.supabase.co/functions/v1/sabiduria-push";
    const convertirClaveVapid = (clave) => {
        const normalizada = clave.replace(/-/g, "+").replace(/_/g, "/");
        const binaria = atob(normalizada + "=".repeat((4 - normalizada.length % 4) % 4));
        return Uint8Array.from(binaria, caracter => caracter.charCodeAt(0));
    };
    const actualizarEstadoPush = (activa, titulo) => {
        botonNotificaciones.textContent = activa ? "✓" : "♢";
        botonNotificaciones.setAttribute("aria-pressed", String(activa));
        botonNotificaciones.title = titulo || (activa ? "Notificaciones diarias activadas" : "Activar reflexión diaria");
        botonNotificaciones.setAttribute("aria-label", activa ? "Notificaciones diarias activadas" : "Activar notificaciones diarias");
    };

    const comprobarPush = async () => {
        try {
            if (!("serviceWorker" in navigator) || !("PushManager" in window)) return actualizarEstadoPush(false, "Este navegador no admite notificaciones push.");
            const registro = await navigator.serviceWorker.getRegistration("./");
            const suscripcion = registro ? await registro.pushManager.getSubscription() : null;
            if (suscripcion) {
                const respuesta = await fetch(PUSH_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "subscribe", subscription: suscripcion.toJSON() }) });
                if (respuesta.ok) return actualizarEstadoPush(true, "Notificaciones diarias activadas");
            }
            actualizarEstadoPush(false);
        } catch (error) {
            actualizarEstadoPush(false, "No se pudo comprobar la suscripción push.");
            console.warn("[Sabiduría Eterna] Estado Web Push:", error);
        }
    };

    comprobarPush();

    botonNotificaciones.addEventListener("click", async () => {
        const textoOriginal = botonNotificaciones.textContent;
        botonNotificaciones.disabled = true;
        botonNotificaciones.textContent = "…";
        try {
            if (!("serviceWorker" in navigator) || !("PushManager" in window)) throw new Error("Este navegador no admite notificaciones web push.");
            if (!("Notification" in window)) throw new Error("Las notificaciones no están disponibles en este navegador.");
            if (Notification.permission === "denied") throw new Error("Las notificaciones están bloqueadas en los ajustes del navegador.");
            const permiso = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
            if (permiso !== "granted") throw new Error("No se concedió el permiso para las notificaciones.");
            const registro = await navigator.serviceWorker.ready;
            const claveRespuesta = await fetch(PUSH_API + "?action=public-key", { cache: "no-store" });
            if (!claveRespuesta.ok) throw new Error("No se pudo preparar el servicio de notificaciones.");
            const { publicKey } = await claveRespuesta.json();
            if (!publicKey) throw new Error("El servidor no entregó la clave pública de notificaciones.");
            const claveServidor = convertirClaveVapid(publicKey);
            let suscripcion = await registro.pushManager.getSubscription();
            if (suscripcion) {
                const claveAnterior = suscripcion.options?.applicationServerKey;
                const claveAnteriorBytes = claveAnterior ? new Uint8Array(claveAnterior) : null;
                const coincide = claveAnteriorBytes && claveAnteriorBytes.byteLength === claveServidor.byteLength &&
                    claveAnteriorBytes.every((byte, indice) => byte === claveServidor[indice]);
                if (!coincide) {
                    await fetch(PUSH_API, { method: "POST", headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ action: "unsubscribe", endpoint: suscripcion.endpoint }) });
                    await suscripcion.unsubscribe();
                    suscripcion = null;
                }
            }
            if (!suscripcion) {
                suscripcion = await registro.pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: claveServidor
                });
            }
            const respuesta = await fetch(PUSH_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "subscribe", subscription: suscripcion.toJSON() }) });
            const resultado = await respuesta.json().catch(() => ({}));
            if (!respuesta.ok || !resultado.subscribed) throw new Error(resultado.error || "No se pudo registrar este dispositivo.");
            actualizarEstadoPush(true, "Notificaciones diarias activadas");
        } catch (error) {
            actualizarEstadoPush(false, error?.message || "No se pudo activar la reflexión diaria.");
            console.error("[Sabiduría Eterna] Error al activar Web Push:", error);
        } finally {
            botonNotificaciones.disabled = false;
            if (botonNotificaciones.textContent === "…") botonNotificaciones.textContent = textoOriginal;
        }
    });
}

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

    // Al abrir el índice, reconstruye el progreso y marca el capítulo de la página actual.
    if (abierta) {
        crearBiblioteca();
        filtrarBiblioteca();
    }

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
    const capitulos = paginas.filter(item => item.tipo === "capitulo");
    const capituloActual = paginas.slice(0, paginaActual + 1).filter(item => item.tipo === "capitulo").at(-1);
    const visitados = cargarCapitulosVisitados();
    const totalVisitados = capitulos.filter(item => visitados.includes(item.numero)).length;
    const porcentaje = capitulos.length ? Math.round(totalVisitados / capitulos.length * 100) : 0;

    const resumen = document.createElement("section");
    resumen.className = "progreso-indice";
    resumen.innerHTML = `
        <div class="progreso-cabecera"><span>PROGRESO DE LECTURA</span><strong>${totalVisitados} de ${capitulos.length} capítulos</strong></div>
        <div class="progreso-ruta" role="progressbar" aria-label="Capítulos visitados" aria-valuemin="0" aria-valuemax="${capitulos.length}" aria-valuenow="${totalVisitados}"><span style="width:${porcentaje}%"></span></div>
        <p>${porcentaje}% del recorrido explorado</p>
    `;
    listaBiblioteca.appendChild(resumen);

    const partes = {
        "Capítulo I": "PARTE I · FE, VALOR Y RELACIONES",
        "Capítulo V": "PARTE II · PROPÓSITO Y PENSAMIENTO",
        "Capítulo VII": "PARTE III · AMOR Y FORTALEZA",
        "Capítulo IX": "PARTE IV · FILOSOFÍA Y DISCIPLINA",
        "Capítulo XI": "PARTE V · VERDAD, CRECIMIENTO Y FAMILIA"
    };
    let grupoActual = null;
    paginas.forEach((item, indice) => {
        if (item.tipo === "editorial" || item.tipo === "creditos") {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "item-biblioteca item-editorial";
            boton.innerHTML = `<span class="indice-numero">✦</span><span class="indice-titulo">${item.titulo}</span><span class="indice-flecha">↗</span>`;
            boton.addEventListener("click", () => { cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras"); actualizarEstadoBiblioteca(false); });
            listaBiblioteca.appendChild(boton);
            return;
        }
        if (item.tipo === "capitulo") {
            if (partes[item.numero]) {
                const encabezado = document.createElement("div");
                encabezado.className = "indice-parte";
                encabezado.textContent = partes[item.numero];
                listaBiblioteca.appendChild(encabezado);
            }
            grupoActual = document.createElement("section");
            grupoActual.className = "grupo-capitulo";
            const visitado = visitados.includes(item.numero);
            const boton = document.createElement("button");
            boton.type = "button";
            const esActual = capituloActual?.numero === item.numero;
            boton.className = "item-biblioteca item-capitulo" + (visitado ? " capitulo-visitado" : "") + (esActual ? " capitulo-actual" : "");
            boton.innerHTML = `<span class="indice-numero">${item.numero}</span><span class="indice-titulo">${item.titulo}</span>${esActual ? '<span class="indice-actual">ESTÁS AQUÍ</span>' : ""}<span class="indice-estado" aria-label="${visitado ? "Visitado" : "Pendiente"}">${visitado ? "✓" : "○"}</span>`;
            boton.setAttribute("aria-label", `Abrir ${item.numero}: ${item.titulo}. ${visitado ? "Capítulo visitado" : "Capítulo pendiente"}`);
            boton.addEventListener("click", () => { cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras"); actualizarEstadoBiblioteca(false); });
            const descripcion = document.createElement("p");
            descripcion.className = "descripcion-capitulo";
            descripcion.textContent = item.descripcion;
            const siguienteCapitulo = paginas.findIndex((pagina, posicion) => posicion > indice && pagina.tipo === "capitulo");
            const finCapitulo = siguienteCapitulo === -1 ? paginas.length : siguienteCapitulo;
            const totalReflexiones = paginas.slice(indice + 1, finCapitulo).filter(pagina => pagina.tipo === "reflexion").length;
            const conteo = document.createElement("div");
            conteo.className = "conteo-reflexiones";
            conteo.textContent = totalReflexiones + (totalReflexiones === 1 ? " reflexión" : " reflexiones");
            const lecturas = document.createElement("div");
            lecturas.className = "lecturas-capitulo";
            grupoActual.appendChild(boton);
            grupoActual.appendChild(descripcion);
            grupoActual.appendChild(conteo);
            grupoActual.appendChild(lecturas);
            listaBiblioteca.appendChild(grupoActual);
            return;
        }
        if (item.tipo === "reflexion" && grupoActual) {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "item-biblioteca item-reflexion" + (item.destacada ? " indice-destacado" : "");
            boton.innerHTML = `<span class="punto-indice">${item.destacada ? "✧" : "✦"}</span><span>${item.titulo}</span>`;
            // El texto completo se usa solo para buscar; no se muestra en el índice.
            boton.dataset.searchText = item.texto || "";
            boton.addEventListener("click", () => { cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras"); actualizarEstadoBiblioteca(false); });
            grupoActual.querySelector(".lecturas-capitulo").appendChild(boton);
            return;
        }
        if (item.tipo === "final") {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "item-biblioteca item-cierre";
            boton.textContent = `✦ ${item.titulo}`;
            boton.addEventListener("click", () => { cambiarPagina(indice, indice >= paginaActual ? "adelante" : "atras"); actualizarEstadoBiblioteca(false); });
            listaBiblioteca.appendChild(boton);
        }
    });
    crearListaFavoritos();
}

function normalizarBusqueda(valor) {
    return String(valor || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("es");
}

function filtrarBiblioteca() {
    if (!listaBiblioteca) return;
    const campo = document.getElementById("buscarContenido");
    const contador = document.getElementById("resultadoBusqueda");
    const consulta = normalizarBusqueda(campo?.value || "");
    let resultados = 0;

    [...listaBiblioteca.children].forEach(elemento => {
        if (elemento.classList.contains("progreso-indice")) {
            elemento.hidden = Boolean(consulta);
            return;
        }

        if (elemento.classList.contains("grupo-capitulo")) {
            const titulo = elemento.querySelector(".item-capitulo");
            const descripcion = elemento.querySelector(".descripcion-capitulo");
            const reflexiones = [...elemento.querySelectorAll(".item-reflexion")];
            const coincideTitulo = !consulta || normalizarBusqueda(titulo?.textContent).includes(consulta);
            const coincideDescripcion = Boolean(consulta) && normalizarBusqueda(descripcion?.textContent).includes(consulta);
            let coincidenciasReflexiones = 0;

            reflexiones.forEach(boton => {
                const coincideTituloReflexion = normalizarBusqueda(boton.textContent).includes(consulta);
                const coincideTextoReflexion = normalizarBusqueda(boton.dataset.searchText).includes(consulta);
                const coincide = !consulta || coincideTitulo || coincideTituloReflexion || coincideTextoReflexion;
                boton.hidden = !coincide;
                if (coincide && consulta) coincidenciasReflexiones++;
            });

            const visible = !consulta || coincideTitulo || coincideDescripcion || coincidenciasReflexiones > 0;
            elemento.hidden = !visible;
            if (titulo) titulo.hidden = Boolean(consulta) && !coincideTitulo;
            if (descripcion) descripcion.hidden = Boolean(consulta) && !coincideDescripcion && !coincideTitulo;
            resultados += consulta && visible ? (coincideTitulo || coincideDescripcion ? 1 : coincidenciasReflexiones) : 0;
            return;
        }

        if (elemento.classList.contains("item-editorial") || elemento.classList.contains("item-cierre")) {
            const coincide = !consulta || normalizarBusqueda(elemento.textContent).includes(consulta);
            elemento.hidden = !coincide;
            if (consulta && coincide) resultados++;
        }
    });

    [...listaBiblioteca.querySelectorAll(".indice-parte")].forEach(encabezado => {
        const siguiente = encabezado.nextElementSibling;
        encabezado.hidden = Boolean(consulta) && (!siguiente || siguiente.hidden);
    });

    if (contador) {
        contador.textContent = consulta
            ? (resultados ? `${resultados} coincidencia${resultados === 1 ? "" : "s"} encontrada${resultados === 1 ? "" : "s"}` : "No se encontraron coincidencias. Prueba con otra palabra.")
            : "Explora los capítulos y sus reflexiones.";
    }
}

function crearListaFavoritos() {
    if (!listaFavoritos) return;
    listaFavoritos.innerHTML = "";
    const guardados = favoritos.filter(indice => paginas[indice]?.tipo === "reflexion");
    const contador = document.getElementById("contadorFavoritos");
    if (contador) {
        contador.textContent = String(guardados.length);
        contador.setAttribute("aria-label", `${guardados.length} reflexiones favoritas`);
    }

    if (!guardados.length) {
        const vacio = document.createElement("div");
        vacio.className = "favoritos-vacios";

        const simbolo = document.createElement("span");
        simbolo.className = "favoritos-vacios-icono";
        simbolo.setAttribute("aria-hidden", "true");
        simbolo.textContent = "☆";

        const mensaje = document.createElement("strong");
        mensaje.textContent = "Tu colección comienza aquí";

        const ayuda = document.createElement("span");
        ayuda.textContent = "Cuando encuentres una reflexión especial, pulsa la estrella del lector y aparecerá guardada en este espacio.";

        vacio.append(simbolo, mensaje, ayuda);
        listaFavoritos.appendChild(vacio);
        return;
    }

    guardados.forEach(indice => {
        const reflexion = paginas[indice];
        const capitulo = paginas.slice(0, indice + 1).filter(item => item.tipo === "capitulo").at(-1);

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "item-biblioteca item-favorito";

        const estrella = document.createElement("span");
        estrella.className = "favorito-estrella";
        estrella.setAttribute("aria-hidden", "true");
        estrella.textContent = "★";

        const contenido = document.createElement("span");
        contenido.className = "favorito-contenido";

        const titulo = document.createElement("span");
        titulo.className = "favorito-titulo";
        titulo.textContent = reflexion.titulo;

        const contexto = document.createElement("span");
        contexto.className = "favorito-contexto";
        contexto.textContent = capitulo ? capitulo.titulo : "Reflexión de la obra";

        const flecha = document.createElement("span");
        flecha.className = "favorito-flecha";
        flecha.setAttribute("aria-hidden", "true");
        flecha.textContent = "↗";

        contenido.append(titulo, contexto);
        boton.append(estrella, contenido, flecha);
        boton.setAttribute("aria-label", `Abrir reflexión favorita: ${reflexion.titulo}`);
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

const buscarContenido = document.getElementById("buscarContenido");
if (buscarContenido) buscarContenido.addEventListener("input", filtrarBiblioteca);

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


/* =====================================================
   RINCÓN MUSICAL Y LECTURA EN VOZ ALTA
   Ambiente sereno, volumen inteligente y narración pausada.
===================================================== */
(() => {
    const botonPanel = document.getElementById("abrirHerramientasAudio");
    const panel = document.getElementById("panelHerramientasAudio");
    const cerrarPanel = document.getElementById("cerrarHerramientasAudio");
    const audio = document.getElementById("musicaFondo");
    const selectorMusica = document.getElementById("seleccionMusica");
    const botonMusica = document.getElementById("reproducirMusica");
    const anteriorMusica = document.getElementById("musicaAnterior");
    const siguienteMusica = document.getElementById("musicaSiguiente");
    const volumen = document.getElementById("volumenMusica");
    const valorVolumen = document.getElementById("valorVolumenMusica");
    const estadoMusica = document.getElementById("estadoMusica");
    const selectorVoz = document.getElementById("seleccionVoz");
    const iniciarVoz = document.getElementById("iniciarVoz");
    const pausarVoz = document.getElementById("pausarVoz");
    const detenerVoz = document.getElementById("detenerVoz");
    const estadoVoz = document.getElementById("estadoVoz");
    const selectorIdiomaVoz = document.getElementById("seleccionIdiomaVoz");
    const probarVoz = document.getElementById("probarVoz");
    if (!botonPanel || !panel || !audio) return;

    const baseMusica = "https://germanl7.github.io/SABIDURIA-ETERNA/";
    const pistas = [
        { titulo: "Lectura serena · Música instrumental (1)", partes: ["Musica_1_Parte_01.m4a", "Musica_1_Parte_02.m4a", "Musica_1_Parte_03.m4a", "Musica_1_Parte_04.m4a"].map(nombre => baseMusica + nombre) },
        { titulo: "Lectura serena · Música instrumental 2", partes: ["Musica_2_Parte_01.m4a", "Musica_2_Parte_02.m4a", "Musica_2_Parte_03.m4a", "Musica_2_Parte_04.m4a", "Musica_2_Parte_05.m4a", "Musica_2_Parte_06.m4a", "Musica_2_Parte_07.m4a", "Musica_2_Parte_08.m4a", "Musica_2_Parte_09.m4a", "Musica_2_Parte_10.m4a", "Musica_2_Parte_11.m4a", "Musica_2_Parte_12.m4a", "Musica_2_Parte_13.m4a"].map(nombre => baseMusica + nombre) },
        { titulo: "Evening · Guitarra, cello y oboe", src: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Evening.mp3", autor: "Evening — Kevin MacLeod" },
        { titulo: "Ethereal Relaxation · Percusión suave y cuerdas", src: "https://incompetech.com/music/royalty-free/mp3-royaltyfree/Ethereal%20Relaxation.mp3", autor: "Ethereal Relaxation — Kevin MacLeod" }
    ];

    let pistaActual = 0;
    let partePistaActual = 0;
    let vozSeleccionada = null;
    let lecturaContinua = false;
    let utteranceActual = null;
    let leyendo = false;
    let narracionActiva = false;
    let volumenBase = 0.24;
    let temporizadorFade = null;
    let temporizadorFragmento = null;
    let idFade = 0;
    let colaVoz = [];
    let indiceColaVoz = 0;
    let modoMuestraVoz = false;
    let vocesSistema = [];

    try {
        const pistaGuardada = Number(localStorage.getItem("sabiduriaEterna_pistaMusica"));
        if (Number.isInteger(pistaGuardada) && pistaGuardada >= 0 && pistaGuardada < pistas.length) pistaActual = pistaGuardada;
        const volumenGuardado = Number(localStorage.getItem("sabiduriaEterna_volumenMusica"));
        if (Number.isFinite(volumenGuardado) && volumenGuardado >= 0 && volumenGuardado <= 1) volumenBase = volumenGuardado;
    } catch (error) {}

    function volumenObjetivo() { return narracionActiva ? volumenBase * 0.2 : volumenBase; }

    function atenuarMusica(destino = volumenObjetivo(), duracion = 650, alTerminar = null) {
        const miFade = ++idFade;
        if (temporizadorFade) clearInterval(temporizadorFade);
        const inicio = audio.volume;
        const diferencia = destino - inicio;
        const pasos = Math.max(1, Math.round(duracion / 35));
        let paso = 0;
        if (duracion <= 0 || Math.abs(diferencia) < 0.005) {
            audio.volume = destino;
            if (alTerminar) alTerminar();
            return;
        }
        temporizadorFade = setInterval(() => {
            if (miFade !== idFade) return;
            paso++;
            const progreso = Math.min(1, paso / pasos);
            const suave = progreso * progreso * (3 - 2 * progreso);
            audio.volume = Math.max(0, Math.min(1, inicio + diferencia * suave));
            if (progreso >= 1) {
                clearInterval(temporizadorFade);
                temporizadorFade = null;
                if (alTerminar) alTerminar();
            }
        }, 35);
    }

    function actualizarEstadoMusica(mensaje) {
        if (estadoMusica) estadoMusica.textContent = mensaje;
        if (botonMusica) {
            botonMusica.textContent = audio.paused ? "▶ Reproducir" : "Ⅱ Pausar";
            botonMusica.setAttribute("aria-label", audio.paused ? "Reproducir música" : "Pausar música");
        }
    }

    function establecerPista(indice) {
        pistaActual = (indice + pistas.length) % pistas.length;
        partePistaActual = 0;
        const pista = pistas[pistaActual];
        audio.src = pista.partes ? pista.partes[0] : pista.src;
        audio.load();
        if (selectorMusica) selectorMusica.value = String(pistaActual);
        try { localStorage.setItem("sabiduriaEterna_pistaMusica", String(pistaActual)); } catch (error) {}
        actualizarEstadoMusica("Seleccionada: " + pistas[pistaActual].titulo);
    }

    async function reproducirMusica() {
        if (!audio.src) establecerPista(pistaActual);
        try {
            await audio.play();
            atenuarMusica(volumenObjetivo(), 900);
            actualizarEstadoMusica("Reproduciendo: " + pistas[pistaActual].titulo);
        } catch (error) {
            actualizarEstadoMusica("No se pudo reproducir esta melodía. Comprueba tu conexión o elige otra.");
        }
    }

    function pausarMusica() {
        atenuarMusica(0, 420, () => audio.pause());
        actualizarEstadoMusica("La música se está apagando suavemente…");
    }

    function cambiarPista(indice, continuar = !audio.paused) {
        const nuevoIndice = (indice + pistas.length) % pistas.length;
        if (nuevoIndice === pistaActual && audio.src) {
            if (continuar && audio.paused) reproducirMusica();
            return;
        }
        if (!continuar) { establecerPista(nuevoIndice); return; }
        atenuarMusica(0, 380, () => {
            audio.pause();
            establecerPista(nuevoIndice);
            reproducirMusica();
        });
    }

    function cerrarPanelHerramientasAudio() {
        panel.hidden = true;
        botonPanel.setAttribute("aria-expanded", "false");
    }
    window.cerrarPanelHerramientasAudio = cerrarPanelHerramientasAudio;
    window.pausarMusica = pausarMusica;

    botonPanel.addEventListener("click", () => {
        const abrir = panel.hidden;
        panel.hidden = !abrir;
        botonPanel.setAttribute("aria-expanded", String(abrir));
    });
    if (cerrarPanel) cerrarPanel.addEventListener("click", cerrarPanelHerramientasAudio);

    // Cierra el panel de audio al tocar cualquier zona vacía fuera de él.
    document.addEventListener("pointerdown", (evento) => {
        if (panel.hidden) return;
        const destino = evento.target;
        if (panel.contains(destino) || botonPanel.contains(destino)) return;
        cerrarPanelHerramientasAudio();
    });
    if (selectorMusica) selectorMusica.addEventListener("change", () => cambiarPista(Number(selectorMusica.value)));
    if (botonMusica) botonMusica.addEventListener("click", () => audio.paused ? reproducirMusica() : pausarMusica());
    if (anteriorMusica) anteriorMusica.addEventListener("click", () => cambiarPista(pistaActual - 1));
    if (siguienteMusica) siguienteMusica.addEventListener("click", () => cambiarPista(pistaActual + 1));

    if (volumen) {
        volumen.value = String(volumenBase);
        audio.volume = 0;
        if (valorVolumen) valorVolumen.textContent = Math.round(volumenBase * 100) + "%";
        volumen.addEventListener("input", () => {
            volumenBase = Number(volumen.value);
            if (valorVolumen) valorVolumen.textContent = Math.round(volumenBase * 100) + "%";
            if (!audio.paused) atenuarMusica(volumenObjetivo(), 180);
            try { localStorage.setItem("sabiduriaEterna_volumenMusica", String(volumenBase)); } catch (error) {}
        });
    }
    audio.addEventListener("ended", () => {
        const pista = pistas[pistaActual];
        if (pista.partes && partePistaActual + 1 < pista.partes.length) {
            partePistaActual++;
            audio.src = pista.partes[partePistaActual];
            audio.load();
            audio.play().then(() => atenuarMusica(volumenObjetivo(), 500)).catch(() => actualizarEstadoMusica("Toca reproducir para continuar esta música."));
            actualizarEstadoMusica("Continuando: " + pista.titulo + " · parte " + (partePistaActual + 1));
        } else {
            cambiarPista(pistaActual + 1, true);
        }
    });
    audio.addEventListener("error", () => {
        if (estadoMusica) estadoMusica.textContent = "Esta pista no está disponible ahora. Puedes elegir otra de la colección.";
    });
    establecerPista(pistaActual);
    actualizarEstadoMusica("Cuatro melodías disponibles.");

    function ajustarMusicaParaNarracion(activa) {
        narracionActiva = activa;
        if (!audio.paused) atenuarMusica(volumenObjetivo(), 550);
    }

    function nombreIdioma(codigo) {
        try { return new Intl.DisplayNames(["es"], { type: "language" }).of(codigo) || codigo; }
        catch (error) { return codigo; }
    }

    function actualizarSelectorVoces() {
        if (!selectorVoz || !selectorIdiomaVoz) return;
        const idioma = selectorIdiomaVoz.value || "es";
        const anterior = vozSeleccionada ? vozSeleccionada.voiceURI : "";
        const disponibles = vocesSistema
            .map((voz, indice) => ({ voz, indice }))
            .filter(item => (item.voz.lang || "").toLowerCase().split(/[-_]/)[0] === idioma)
            .sort((a, b) => Number(Boolean(b.voz.default)) - Number(Boolean(a.voz.default)) || a.voz.name.localeCompare(b.voz.name));
        selectorVoz.innerHTML = "";
        const inicial = document.createElement("option");
        inicial.value = "";
        inicial.textContent = disponibles.length ? "Elige la voz que prefieras…" : "No hay voces instaladas para este idioma";
        selectorVoz.appendChild(inicial);
        disponibles.forEach(({ voz, indice }) => {
            const opcion = document.createElement("option");
            opcion.value = String(indice);
            opcion.textContent = voz.name + " · " + voz.lang;
            selectorVoz.appendChild(opcion);
        });
        const conservada = disponibles.find(item => item.voz.voiceURI === anterior);
        if (conservada) selectorVoz.value = String(conservada.indice);
        else if (disponibles.length) selectorVoz.value = String(disponibles[0].indice);
        vozSeleccionada = selectorVoz.value === "" ? null : vocesSistema[Number(selectorVoz.value)] || null;
        if (estadoVoz) estadoVoz.textContent = vozSeleccionada
            ? "Voz lista: " + vozSeleccionada.name + "."
            : "No hay voces instaladas para este idioma. Prueba otro idioma o instala una voz en tu dispositivo.";
    }

    function obtenerVoces() {
        if (!("speechSynthesis" in window) || !selectorVoz || !selectorIdiomaVoz) return;
        const actuales = window.speechSynthesis.getVoices();
        if (actuales.length) {
            const unicas = new Map();
            actuales.forEach(voz => {
                const clave = voz.voiceURI || (voz.name + "|" + voz.lang);
                if (!unicas.has(clave)) unicas.set(clave, voz);
            });
            vocesSistema = [...unicas.values()];
        }
        const idiomas = [...new Set(vocesSistema.map(voz => (voz.lang || "").toLowerCase().split(/[-_]/)[0]).filter(Boolean))]
            .sort((a, b) => a.localeCompare(b));
        const idiomaAnterior = selectorIdiomaVoz.value;
        selectorIdiomaVoz.innerHTML = "";
        idiomas.forEach(idioma => {
            const opcion = document.createElement("option");
            opcion.value = idioma;
            opcion.textContent = nombreIdioma(idioma) + " · " + idioma.toUpperCase();
            selectorIdiomaVoz.appendChild(opcion);
        });
        if (!idiomas.length) {
            const opcion = document.createElement("option");
            opcion.value = "es";
            opcion.textContent = "Español (sin voces instaladas)";
            selectorIdiomaVoz.appendChild(opcion);
            selectorVoz.innerHTML = '<option value="">No se encontraron voces en este dispositivo</option>';
            vozSeleccionada = null;
            if (estadoVoz) estadoVoz.textContent = "No se encontraron voces instaladas. Revisa los ajustes de voz del dispositivo.";
            return;
        }
        selectorIdiomaVoz.value = idiomas.includes(idiomaAnterior) ? idiomaAnterior : (idiomas.includes("es") ? "es" : idiomas[0]);
        actualizarSelectorVoces();
    }

    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        if (estadoVoz) estadoVoz.textContent = "Este navegador no ofrece lectura en voz alta. Prueba con Chrome o Edge actualizado.";
        if (iniciarVoz) iniciarVoz.disabled = true;
        if (selectorVoz) selectorVoz.disabled = true;
        if (probarVoz) probarVoz.disabled = true;
    } else {
        obtenerVoces();
        window.speechSynthesis.addEventListener?.("voiceschanged", obtenerVoces);
        window.speechSynthesis.onvoiceschanged = obtenerVoces;
    }

    if (selectorIdiomaVoz) selectorIdiomaVoz.addEventListener("change", () => {
        vozSeleccionada = null;
        actualizarSelectorVoces();
    });
    if (selectorVoz) selectorVoz.addEventListener("change", () => {
        vozSeleccionada = selectorVoz.value === "" ? null : vocesSistema[Number(selectorVoz.value)] || null;
        if (estadoVoz) estadoVoz.textContent = vozSeleccionada
            ? "Voz seleccionada: " + vozSeleccionada.name + ". Puedes escuchar una muestra."
            : "Selecciona una voz disponible para escuchar cómo narra.";
    });

    function actualizarControlesVoz() {
        const disponible = "speechSynthesis" in window;
        const pausada = disponible && window.speechSynthesis.paused;
        if (pausarVoz) {
            pausarVoz.disabled = !leyendo;
            pausarVoz.textContent = pausada ? "▶ Continuar" : "Ⅱ Pausar";
        }
        if (detenerVoz) detenerVoz.disabled = !leyendo;
    }

    function detenerLecturaVoz() {
        if (temporizadorFragmento) clearTimeout(temporizadorFragmento);
        temporizadorFragmento = null;
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        colaVoz = [];
        indiceColaVoz = 0;
        leyendo = false;
        utteranceActual = null;
        modoMuestraVoz = false;
        lecturaContinua = false;
        ajustarMusicaParaNarracion(false);
        actualizarControlesVoz();
        if (estadoVoz) estadoVoz.textContent = "Lectura detenida. La música vuelve a su volumen habitual.";
    }
    window.detenerLecturaVoz = detenerLecturaVoz;

    function dividirTextoParaVoz(texto, limite = 1050) {
        const frases = texto.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [texto];
        const partes = [];
        let actual = "";
        frases.forEach(frase => {
            const limpia = frase.trim();
            if (!limpia) return;
            if ((actual + " " + limpia).trim().length > limite && actual) {
                partes.push(actual.trim());
                actual = limpia;
            } else actual = (actual + " " + limpia).trim();
        });
        if (actual) partes.push(actual);
        return partes;
    }

    function reproducirSiguienteFragmento() {
        if (indiceColaVoz >= colaVoz.length) {
            leyendo = false;
            utteranceActual = null;
            ajustarMusicaParaNarracion(false);
            actualizarControlesVoz();
            if (modoMuestraVoz) {
                if (estadoVoz) estadoVoz.textContent = "Muestra terminada. Puedes probar otra voz.";
                modoMuestraVoz = false;
                return;
            }
            if (lecturaContinua && paginaActual < paginas.length - 1) {
                if (estadoVoz) estadoVoz.textContent = "Página terminada. Pasando a la siguiente…";
                paginaActual++;
                direccionAnimacion = "adelante";
                mostrarPagina();
                temporizadorFragmento = setTimeout(() => {
                    temporizadorFragmento = null;
                    if (!lecturaContinua) return;
                    const textoSiguiente = (document.getElementById("pagina")?.innerText || "").replace(/\s+/g, " ").trim();
                    if (textoSiguiente) iniciarCola(textoSiguiente, false);
                    else detenerLecturaVoz();
                }, 420);
                return;
            }
            lecturaContinua = false;
            if (estadoVoz) estadoVoz.textContent = "Has llegado al final del libro. La lectura ha terminado.";
            return;
        }
        const fragmento = new SpeechSynthesisUtterance(colaVoz[indiceColaVoz]);
        fragmento.lang = vozSeleccionada?.lang || "es-CO";
        if (vozSeleccionada) fragmento.voice = vozSeleccionada;
        fragmento.rate = 0.9;
        fragmento.pitch = 1.0;
        fragmento.onstart = () => {
            leyendo = true;
            utteranceActual = fragmento;
            ajustarMusicaParaNarracion(true);
            if (estadoVoz) estadoVoz.textContent = modoMuestraVoz
                ? "Escuchando una muestra con ritmo tranquilo…"
                : "Leyendo despacio. La música acompaña en segundo plano…";
            actualizarControlesVoz();
        };
        fragmento.onend = () => {
            indiceColaVoz++;
            temporizadorFragmento = setTimeout(reproducirSiguienteFragmento, 220);
        };
        fragmento.onerror = (evento) => {
            if (evento.error === "canceled" || evento.error === "interrupted") return;
            leyendo = false;
            utteranceActual = null;
            ajustarMusicaParaNarracion(false);
            actualizarControlesVoz();
            if (estadoVoz) estadoVoz.textContent = "No fue posible reproducir esta voz. Prueba otra disponible.";
        };
        utteranceActual = fragmento;
        window.speechSynthesis.speak(fragmento);
    }

    function iniciarCola(texto, esMuestra = false) {
        if (!("speechSynthesis" in window)) return;
        if (temporizadorFragmento) clearTimeout(temporizadorFragmento);
        temporizadorFragmento = null;
        ajustarMusicaParaNarracion(false);
        window.speechSynthesis.cancel();
        colaVoz = dividirTextoParaVoz(texto);
        indiceColaVoz = 0;
        modoMuestraVoz = esMuestra;
        leyendo = true;
        actualizarControlesVoz();
        reproducirSiguienteFragmento();
    }

    if (probarVoz) probarVoz.addEventListener("click", () => {
        lecturaContinua = false;
        if (!vozSeleccionada) {
            if (estadoVoz) estadoVoz.textContent = "Primero selecciona una voz de la lista.";
            return;
        }
        iniciarCola("Bienvenido a Sabiduría Eterna. Tómate tu tiempo. Estas páginas son una invitación a pensar, respirar con calma y descubrir nuevas ideas.", true);
    });
    if (iniciarVoz) iniciarVoz.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        lecturaContinua = true;
        const texto = (document.getElementById("pagina")?.innerText || "").replace(/\s+/g, " ").trim();
        if (!texto) {
            if (estadoVoz) estadoVoz.textContent = "No hay texto disponible en esta página.";
            return;
        }
        iniciarCola(texto, false);
    });
    if (pausarVoz) pausarVoz.addEventListener("click", () => {
        if (!("speechSynthesis" in window) || !leyendo) return;
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
            ajustarMusicaParaNarracion(true);
        } else {
            window.speechSynthesis.pause();
            ajustarMusicaParaNarracion(false);
        }
        actualizarControlesVoz();
        if (estadoVoz) estadoVoz.textContent = window.speechSynthesis.paused
            ? "Lectura en pausa. La música vuelve a escucharse suavemente."
            : "Continuando la lectura…";
    });
    if (detenerVoz) detenerVoz.addEventListener("click", detenerLecturaVoz);

    // Al abrir la notificación, llevar directamente a la reflexión correspondiente al día en Colombia.
    const parametrosEnlace = new URLSearchParams(window.location.search);
    if (parametrosEnlace.get("reflexion") === "diaria") {
        const indicesReflexiones = paginas
            .map((contenido, indice) => contenido?.tipo === "reflexion" ? indice : -1)
            .filter(indice => indice >= 0);

        if (indicesReflexiones.length) {
            const fechaColombia = new Intl.DateTimeFormat("en-CA", {
                timeZone: "America/Bogota",
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }).format(new Date());
            const diaColombia = Math.floor(Date.parse(fechaColombia + "T00:00:00Z") / 86400000);
            const indiceDiario = indicesReflexiones[
                ((diaColombia % indicesReflexiones.length) + indicesReflexiones.length) % indicesReflexiones.length
            ];

            abrirLibro.click();
            if (indiceDiario !== paginaActual) {
                cambiarPagina(indiceDiario, indiceDiario > paginaActual ? "adelante" : "atras");
            }
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }

})();
