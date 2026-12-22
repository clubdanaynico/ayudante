const casos = [
  [
    "El bolsillo que sonaba",
    "Cruzar dos pistas",
    "Si se queda con el primer «clinc», deja que imite el sonido y pregúntale qué más recordaba la directora.",
    "¿Qué podrías averiguar con la mano y qué con los oídos?",
    "Señala los dos disfraces que tintinean. ¿En qué se diferencian sus bolsillos?",
    "«El pulpo suena, pero está seco. Abriría el de foca porque suena y está mojado». Basta con que señale ambos datos y explique el descarte."
  ],
  [
    "La carta sin firma",
    "Ordenar en el tiempo",
    "Si el sombrero de Bruno parece una buena pista, pregunta «¿Qué dice la carta que nos ayude a comprobarlo?».",
    "¿Qué hizo ayer quien escribe y para qué volvió hoy?",
    "Busca la hora en que paró de llover. ¿Qué entradas quedan entre ese momento y el mediodía?",
    "Alma entró a las 11:30. Puede señalar la hora y explicar que Bruno entró cuando aún llovía e Inés llegó después de las doce."
  ],
  [
    "Una rueda al agua",
    "Interpretar medidas",
    "Si confunde el eje con la rueda, trazad los dos círculos con el dedo.",
    "¿Qué parte debe encajar en la barra y cuál toca el suelo?",
    "Rayo y Sol encajan en el eje. ¿Qué pasaría si una rueda fuera más alta que las otras?",
    "Rayo tiene el agujero de 2 cm y el diámetro de 30 cm. Sirve decir «Con Sol se torcería el carro» mientras señala los 35 cm. Comprueba que pueda explicar tanto el ajuste del eje como la altura del carro."
  ],
  [
    "El cartel al revés",
    "Ordenar una secuencia",
    "Puede asociar Brisa con el viento. Pregunta de dónde sale esa idea y dónde están las pistas del calendario.",
    "¿Qué nos dice el tiempo que hace? ¿Qué nos dice el reverso del cartel?",
    "Si Ola actuara el miércoles, ¿cuándo actuaría Coral? Prueba también con el viernes y Brisa.",
    "Ola va el jueves porque necesita un día antes para Coral y otro después para Brisa. Puede mostrarlo tocando las tres casillas en orden."
  ],
  [
    "Un trueno de bolsillo",
    "Entender una condición",
    "Jugad a hacer los sonidos de la obra. Pregunta «¿Qué prefieres hacer, el trueno o el suspiro del ratón?». Después, cambiad de papel.",
    "¿Qué sonido debe oír el público justo después del trueno?",
    "Prueba con tres golpes y luego con uno. ¿Cuándo queda sitio para el suspiro?",
    "Lince da un solo golpe breve. La explicación puede ser «con Tigre seguiría sonando el trueno cuando suspira el ratón»."
  ],
  [
    "El desayuno de las olas",
    "Seguir instrucciones",
    "Si piensa en la mesa, jugad a subir desde la mesa hasta la tostada. ¿Qué hay en medio?",
    "¿Qué tendrá que hacer Dana con las lentejas antes de imitar las olas?",
    "El mantel se dobla, pero está pegado. Busca en el texto la palabra que lo descarta.",
    "El papel de envolver está suelto, cruje y se puede doblar. Puede representar cómo lo dobla, mete las lentejas y lo mueve. Si dice «envoltorio», acepta la idea y pídele que señale el nombre impreso para sacar la inicial."
  ],
  [
    "La carrera más lenta",
    "Interpretar una broma",
    "Di «¡sale como una flecha!» muy deprisa y deja que te enseñe cuánto avanzó la tortuga.",
    "¿Cuánto recorrió en un minuto? ¿Te parece que Nico hablaba en serio?",
    "Vuelve al sobre. ¿Sirve cualquier golpe o importa cómo suena?",
    "La lona deja oír pasos suaves. Si reconoce que el metal suena demasiado fuerte y que con la alfombra no se oye nada, ha comparado las pruebas."
  ],
  [
    "El pez de los domingos",
    "Combinar requisitos",
    "La rapidez puede distraer de la segunda condición. Lee la nota del taller antes de mirar los minutos. Pídele que encuentre en la tabla de la página 38 cómo queda cada pegamento al secarse.",
    "¿Qué se tiene que seguir viendo cuando el pegamento se seque?",
    "Si empiezan a las once y media, ¿cuánto tiempo queda? De los transparentes, ¿cuál llega a tiempo?",
    "Alga se seca a las 11:50 y queda transparente. Nube es más rápido pero tapa las escamas. Cristal tardaría hasta las 12:30."
  ],
  [
    "La radio del cangrejo",
    "Revisar una primera impresión",
    "Lee el primer renglón y pregunta «¿Cómo te imaginas la escena?». Después, leed el segundo. ¿Qué ha cambiado?",
    "¿Qué te habías imaginado al oír «gigante»? ¿Qué tamaño tiene el quiosco?",
    "Busca Radio en la maqueta. Sube una casilla y avanza dos a la derecha, de una en una.",
    "El recorrido es Radio, Puente, Plaza y Yate. También interesa que explique por qué el cangrejo parece enorme junto a un quiosco de galleta."
  ],
  [
    "El paraguas bajo techo",
    "Distinguir dos órdenes",
    "Representad la lluvia con las manos. Una cosa es lo que pasa en el escenario y otra lo que se ve en pantalla.",
    "¿Dónde están los papelitos al terminar la grabación de verdad?",
    "Para que vuelvan del suelo a la caja, ¿hay que girar la imagen o cambiar el sentido del tiempo?",
    "Primero Retroceso y luego Avance. Puede mostrar los dos movimientos y explicar que girar la pantalla solo pone a Nico cabeza abajo."
  ],
  [
    "La playa en un frasco",
    "Deducir por el sonido",
    "La portada muestra un frasco en la mano de Dana. Pregunta cómo lo comprobaría con los ojos cerrados.",
    "¿Qué ruido harían dos piedras? ¿Y muchos granitos juntos?",
    "Descarta el chapoteo y los golpes. ¿Qué color acompaña al ruido que queda?",
    "El rojo produce muchos roces pequeños, como los granos de arroz. Acertar el color por el dibujo es un buen comienzo. Pide la pista sonora."
  ],
  [
    "Una noticia con hipo",
    "Reconstruir una noticia",
    "Si lee las tiras de arriba abajo, proponle contar la noticia en la radio. «Estamos en directo. ¿Qué pasó primero?».",
    "¿Se puede perder el hilo antes de lanzar la cometa?",
    "Busca «Después» y «Finalmente». Señala qué tira va antes de esas dos.",
    "Abajo, arriba y centro. La cometa se llama Estrella. Vale cualquier titular que recoja lo ocurrido. Para la forma de la cometa, seguid el relato de la página 54."
  ],
  [
    "La sombra con patas",
    "Explicar un cambio",
    "Usad una mano como si fuera el gato de cartón. Dejad fijos el lugar de la luz y el de la sábana.",
    "¿Qué movieron en las tres pruebas? ¿Qué dejaron quieto?",
    "Señala la sombra más grande y después la posición del gato que la produjo.",
    "La sombra aumenta al acercar el recorte a la lámpara. Puede demostrar la dirección con la mano y explicar por qué el cartón era más fácil de mover que Karma. Si dice «foco», el razonamiento es válido. Para el código, buscad juntos la etiqueta «Lámpara»."
  ],
  [
    "El banco que se quejaba",
    "Cambiar de perspectiva",
    "Deja que elija el recorrido de Dana o el de Nico. Seguid cada recorrido con un dedo desde extremos opuestos. ¿Dónde suena el crujido? Las flechas muestran el sentido de cada recorrido. Las tres casillas recogen el orden en que Nico se sentó.",
    "¿Quién empieza por Luna? ¿Quién empieza por Sol?",
    "Con Dana, retrocede un paso desde Sol. Con Nico, avanza uno desde Sol. ¿Dónde quedan los dedos?",
    "Los dos señalan Ola. «Antes» y «después» cambian porque van en sentidos opuestos. Una demostración con los dedos también explica por qué ambos tienen razón."
  ],
  [
    "La visita de las doce",
    "Actualizar una fecha",
    "Si se queda con la primera fecha, releed solo la última parte del mensaje del relojero.",
    "¿Qué día iban a limpiar al principio? ¿Qué día limpiarán al final?",
    "Señala el nuevo día de limpieza. ¿Qué significa «el día después»? Ahora cuenta diez minutos hacia atrás desde las doce.",
    "La limpieza pasa al miércoles y la visita es el jueves a las 11:50. Puede justificar la goma de Nico contando qué dato tuvo que corregir."
  ],
  [
    "La campana número trece",
    "Distinguir prueba y sospecha",
    "Recread la llegada de la directora. Pregunta «¿Quieres contar todos los sonidos o entrar al final como doña Matilde?». Después, cambiad de papel.",
    "¿En qué momento entró doña Matilde? ¿Qué dos ruidos alcanzó a oír?",
    "¿El relojero quería todos los golpes? Busca la pista que contiene solo lo que pidió.",
    "Río conserva las doce campanadas. El tintineo y el portazo explican los catorce sonidos. Estar al lado de la taza no demuestra que Karma la tocara. Matilde entró después de las campanadas porque solo alcanzó a oír los dos últimos ruidos."
  ],
  [
    "Una voz en el pasillo",
    "Reconocer un patrón",
    "Pídele que invente una palabra y haz tú de eco. Repítela dos veces a propósito. ¿Qué tendrías que cambiar para sonar como el pasillo?",
    "¿Qué pasa cuando Dana se queda callada?",
    "Di «¡Pepino!». ¿Cuántas veces debe contestar el pasillo y en qué momento?",
    "Aire repite una vez con un pequeño retraso. Bajar el volumen solo cambia lo fuerte que se oye la voz. Puede demostrar la diferencia jugando al eco."
  ],
  [
    "El anuncio imposible",
    "Elegir con un límite",
    "Separad el tiempo de la voz del de la música. Si calcular le cuesta, haz tú la resta y deja que compare los anuncios.",
    "¿Qué dos datos necesita un vecino para ir al ensayo?",
    "Quedan 16 segundos para hablar. De las grabaciones que caben, ¿cuál dice también el lugar?",
    "Duna dura 15 segundos e indica las cinco y el patio del teatro. Faro omite el lugar y Cabo dura demasiado. Es el anuncio del ensayo."
  ],
  [
    "El mensaje de la nevera",
    "Recuperar información",
    "Leed la nota primero doblada y luego entera. Marcad con la voz la pausa después de «pera». ¿Qué le hace cambiar de idea a Dana cuando Nico señala el registro?",
    "¿Qué cambia cuando aparece la línea del medio? ¿Qué dato comparten las cuatro compañeras?",
    "Busca a quienes llegaron en bici. Entre ellas, descarta a quien presenta noticias y a quien hace fotos.",
    "Iris cumple las condiciones. Puede explicar que la bolsa azul por sí sola no distingue a nadie y señalar en el registro qué nombres descarta."
  ],
  [
    "La entrevista al revés",
    "Relacionar preguntas y respuestas",
    "Pregunta «¿Quieres hacer las preguntas o ponerle voz al pulpo?». Representad la entrevista y luego intercambiad los papeles.",
    "¿A qué pregunta podrías contestar «En una bota»?",
    "Ordena los temas según las respuestas del pulpo. ¿Qué tarjeta empieza por el lugar y acaba por el miedo?",
    "Ostra sigue el orden lugar, comida y miedo. Una pregunta inventada funciona si su respuesta encaja, aunque sea disparatada."
  ],
  [
    "La radio de la abuela",
    "Orientarse en una serie",
    "Si se detiene en la primera canción, releed por qué la música puede confundir a Nico. ¿Por qué oír el gol le ayuda a corregir el rumbo?",
    "¿Cuántas emisoras ponen música? ¿Qué grito oye Nico cuando se pasa?",
    "Recorre el dial de Sal a Muelle. Al llegar a los deportes, vuelve una emisora.",
    "Puerto está justo antes de los deportes. Puede señalar el recorrido y explicar por qué escuchar música no bastaba."
  ],
  [
    "Dos barcos y un estornudo",
    "Descartar un horario",
    "¿Qué parte del aviso se oyó y cuál tapó el estornudo? Deja que elija entre dar el aviso por la radio o escuchar desde el muelle. Después, cambiad de papel.",
    "A las nueve ya ha salido el primer barco. ¿En qué horario sería imposible?",
    "En el horario que queda, busca la segunda salida. ¿Qué dato del aviso cambia y cuál se mantiene?",
    "Lira sale a las 9:30 y cambia al muelle dos. El aviso puede decirse de muchas maneras. Lo importante es que se entienda a qué hora y dónde embarcar."
  ],
  [
    "La huella de cinco dedos",
    "Valorar una prueba",
    "Distinguid lo que vio Julia de lo que alguien gritó desde el balcón. ¿Qué otra explicación propone Nico para el olor?",
    "¿De dónde viene el olor a menta? ¿Qué vio Julia aunque no viera la cara?",
    "Busca quiénes llevaban guantes de lana. ¿Cuál de esas personas usó el color de la marca?",
    "El guante es de Aroa por la lana y la pintura verde. La huella no permite saber si fue un accidente o si lo hizo a propósito."
  ],
  [
    "Los zapatos del gigante",
    "Aplicar dos condiciones",
    "Si elige Zarza, pídele que te enseñe qué parte de la adivinanza sí cumple. Después buscad la otra.",
    "Karma tapa la mano. ¿Dónde se puede volver a leer la adivinanza?",
    "Di «nariz» y «oreja». Señala el final de la primera palabra y el principio de la segunda. Comprueba los dos extremos de Zarza.",
    "Zarza empieza por Z pero termina en A. Zorro empieza por Z y termina en O. Puede imitar los pasos alternando las dos mitades de coco. Las dos cajas dan la misma inicial. Pide que explique por qué la última letra decide entre ellas."
  ],
  [
    "El mapa de los olores",
    "Seguir una ruta",
    "Ofrece tu dedo como ficha y deja que te indique por dónde ir. Si os perdéis, volved al último puesto que recordéis y releed el siguiente paso.",
    "¿Dónde empieza la ruta? ¿Hacia dónde queda el norte en el mapa de Dana?",
    "Tras subir y girar al este, baja una casilla. ¿En qué puesto estás? ¿Cuántos pasos hacia el sur pedía Julia?",
    "Centro, Pan, Jabón, Limón y Algas. El destino del recorrido es Algas. Su inicial completa la palabra de la semana, que indica el lugar de la función."
  ]
];
