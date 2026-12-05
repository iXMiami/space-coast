/* Space Coast · structured content for interactive chapters (EN / ES / PT)
   Only services published by the company are listed: hotels, resorts and
   vacation condominiums (rooms, lobby, common areas, pool) + regular cleaning.
   Laundry operations are NOT shown as a service until confirmed. */
(function () {
  const IMG = (id, w = 1200, q = 72) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
  const SRCSET = (id) => [640, 1080, 1600].map(w => `${IMG(id, w)} ${w}w`).join(", ");

  /* The Living Hotel — zones. `box` is the camera framing in the SVG (x, y, w, h). */
  const zones = [
    { id: "rooms", img: "photo-1549638441-b787d2e11f14", need: "Guest rooms",
      en: { n: "Guest rooms", k: "Tower · floors 2–7", p: "Check-outs and stay-overs prepared to your brand standard: bedding, bathroom, amenities, surfaces and a final inspection before each room is released.", t: ["Check-out", "Stay-over", "Deep clean", "Inspection"] },
      es: { n: "Habitaciones", k: "Torre · pisos 2–7", p: "Salidas y estancias preparadas según el estándar de su marca: camas, baño, amenidades, superficies e inspección final antes de liberar cada habitación.", t: ["Salida", "Estancia", "Limpieza profunda", "Inspección"] },
      pt: { n: "Quartos", k: "Torre · andares 2–7", p: "Check-outs e quartos ocupados preparados no padrão da sua bandeira: cama, banheiro, amenities, superfícies e inspeção final antes de liberar cada quarto.", t: ["Check-out", "Ocupado", "Limpeza profunda", "Inspeção"] } },
    { id: "lobby", img: "photo-1758448500688-3ababa93fd67", need: "Lobby & public areas",
      en: { n: "Lobby & front of house", k: "Ground floor", p: "The first impression of the property. Entrances, front desk, lounge, breakfast area and public restrooms kept immaculate through every rush.", t: ["Entrances", "Front desk", "Breakfast area", "Restrooms"] },
      es: { n: "Lobby y recepción", k: "Planta baja", p: "La primera impresión de la propiedad. Entradas, recepción, salón, área de desayuno y baños públicos impecables en cada hora pico.", t: ["Entradas", "Recepción", "Desayuno", "Baños"] },
      pt: { n: "Lobby e recepção", k: "Térreo", p: "A primeira impressão da propriedade. Entradas, recepção, lounge, área de café da manhã e banheiros públicos impecáveis em todos os horários de pico.", t: ["Entradas", "Recepção", "Café da manhã", "Banheiros"] } },
    { id: "corridors", img: "photo-1631049780150-c197bf723954", need: "Corridors & common areas",
      en: { n: "Corridors & elevators", k: "Vertical core", p: "Hallways, elevators, stairwells and landings, scheduled around occupancy so they are ready before guests notice.", t: ["Hallways", "Elevators", "Stairwells", "Ice & vending"] },
      es: { n: "Pasillos y ascensores", k: "Núcleo vertical", p: "Pasillos, ascensores, escaleras y descansos, programados según la ocupación para estar listos antes de que el huésped lo note.", t: ["Pasillos", "Ascensores", "Escaleras", "Hielo y vending"] },
      pt: { n: "Corredores e elevadores", k: "Núcleo vertical", p: "Corredores, elevadores, escadas e halls, programados conforme a ocupação para estarem prontos antes que o hóspede perceba.", t: ["Corredores", "Elevadores", "Escadas", "Gelo e vending"] } },
    { id: "fitness", img: "photo-1662386392805-573808794a21", need: "Fitness & meeting rooms",
      en: { n: "Fitness facilities", k: "Amenity wing", p: "Equipment, mirrors, floors and towel stations cleaned on a schedule that fits early-morning and evening peaks.", t: ["Equipment", "Mirrors & glass", "Towel station"] },
      es: { n: "Gimnasio", k: "Ala de amenidades", p: "Equipos, espejos, pisos y estaciones de toallas limpios en un horario que acompaña los picos de la mañana y la noche.", t: ["Equipos", "Espejos y vidrio", "Toallas"] },
      pt: { n: "Academia", k: "Ala de amenities", p: "Equipamentos, espelhos, piso e estação de toalhas limpos em horários que acompanham os picos da manhã e da noite.", t: ["Equipamentos", "Espelhos e vidro", "Toalhas"] } },
    { id: "meeting", img: "photo-1777264935754-aa53096c2d68", need: "Fitness & meeting rooms",
      en: { n: "Meeting rooms", k: "Amenity wing", p: "Reset between sessions: tables, chairs, glass and floors, ready for the next group on the hotel's timeline.", t: ["Turnaround", "Glass", "Floors"] },
      es: { n: "Salas de reuniones", k: "Ala de amenidades", p: "Preparadas entre sesiones: mesas, sillas, vidrios y pisos, listos para el próximo grupo según la agenda del hotel.", t: ["Rotación", "Vidrios", "Pisos"] },
      pt: { n: "Salas de reunião", k: "Ala de amenities", p: "Preparadas entre uma sessão e outra: mesas, cadeiras, vidros e piso prontos para o próximo grupo, no horário do hotel.", t: ["Virada de sala", "Vidros", "Piso"] } },
    { id: "pool", img: "photo-1629326657424-09f56582e701", need: "Pool & outdoor",
      en: { n: "Pool areas", k: "Pool deck", p: "Deck, loungers, cabanas and towel points. On the coast, the pool is half the reason people booked.", t: ["Pool deck", "Loungers", "Cabanas", "Towels"] },
      es: { n: "Área de piscina", k: "Deck", p: "Deck, camastros, cabañas y puntos de toallas. En la costa, la piscina es la mitad de la razón de la reserva.", t: ["Deck", "Camastros", "Cabañas", "Toallas"] },
      pt: { n: "Área da piscina", k: "Deck", p: "Deck, espreguiçadeiras, cabanas e pontos de toalha. No litoral, a piscina é metade do motivo da reserva.", t: ["Deck", "Espreguiçadeiras", "Cabanas", "Toalhas"] } },
    { id: "outdoor", img: "photo-1783936535299-6ff0f8bbd1d0", need: "Pool & outdoor",
      en: { n: "Outdoor spaces", k: "Grounds", p: "Walkways, terraces and outdoor seating kept tidy so the arrival feels cared for from the parking lot to the door.", t: ["Walkways", "Terraces", "Seating"] },
      es: { n: "Áreas exteriores", k: "Exteriores", p: "Senderos, terrazas y áreas de descanso en orden para que la llegada se sienta cuidada desde el estacionamiento hasta la puerta.", t: ["Senderos", "Terrazas", "Asientos"] },
      pt: { n: "Áreas externas", k: "Áreas externas", p: "Caminhos, terraços e áreas de estar organizados para que a chegada pareça cuidada do estacionamento até a porta.", t: ["Caminhos", "Terraços", "Áreas de estar"] } },
    { id: "common", img: "photo-1758448511255-ac2a24a135d7", need: "Corridors & common areas",
      en: { n: "Common areas", k: "Shared spaces", p: "Lounges, business corners, vending and guest laundry rooms: the shared spaces that quietly shape a review.", t: ["Lounges", "Business corner", "Guest laundry room"] },
      es: { n: "Áreas comunes", k: "Espacios compartidos", p: "Salones, business center, vending y lavandería de huéspedes: los espacios compartidos que, en silencio, definen una reseña.", t: ["Salones", "Business center", "Lavandería de huéspedes"] },
      pt: { n: "Áreas comuns", k: "Espaços compartilhados", p: "Lounges, business center, vending e lavanderia de hóspedes: os espaços compartilhados que, em silêncio, definem uma avaliação.", t: ["Lounges", "Business center", "Lavanderia de hóspedes"] } }
  ];

  const bases = [
    { id: "mlb", code: "MLB", city: "Melbourne", state: "Florida", st: "FL", addr: "2415 S Babcock St. B", hq: true, apply: "Melbourne, FL", stateId: "12" },
    { id: "ftm", code: "FTM", city: "Fort Mill", state: "South Carolina", st: "SC", addr: "8123 Charlotte Highway", apply: "Fort Mill, SC", stateId: "45" },
    { id: "hvr", code: "HVR", city: "Hoover", state: "Alabama", st: "AL", addr: "1572 Montgomery Highway", apply: "Hoover, AL", stateId: "01" }
  ];

  const day = [
    { t: "06:00", a: "AM", tint: "rgba(120,150,190,.55)" },
    { t: "09:00", a: "AM", tint: "rgba(255,230,190,.35)" },
    { t: "11:00", a: "AM", tint: "rgba(255,250,240,.2)" },
    { t: "02:00", a: "PM", tint: "rgba(255,244,220,.25)" },
    { t: "03:00", a: "PM", tint: "rgba(255,214,150,.4)" },
    { t: "Evening", a: "", tint: "rgba(255,150,100,.45)" }
  ];

  /* Strings used by JS-rendered UI and form validation */
  const ui = {
    en: { request: "Request a crew for this space", hq: "Headquarters", office: "Office", reqHere: "Request a crew here", jobsHere: "Careers in this region", call: "Call", email: "Email",
      required: "Please fill in this field.", email_bad: "Please enter a valid email address.", phone_bad: "Please enter a valid phone number.", choose: "Please choose an option.", chooseOne: "Please select at least one.", consent: "Please confirm to continue.", date_past: "Please choose a future date.",
      sending: "Validating…", demoT: "Preview: validated, not sent.", demoP: "Everything checks out. In demonstration mode nothing is transmitted. On the live site, this would go to the Space Coast team:", okT: "Request sent.", okP: "Thank you. The Space Coast team received your request and will contact you.", failT: "We couldn't send this.", failP: "Please try again, or call +1 (321) 458-5559.", eve: "Evening",
      rv: { property: "Property", location: "Location", propertyType: "Type", needs: "Needs", crewSize: "Crew size", startDate: "Start date", shifts: "Shifts" }, none: "—", soundOn: "Ambient sound (on)", soundOff: "Ambient sound (off)" },
    es: { request: "Solicitar un equipo para este espacio", hq: "Sede central", office: "Oficina", reqHere: "Solicitar un equipo aquí", jobsHere: "Empleos en esta región", call: "Llamar", email: "Correo",
      required: "Complete este campo.", email_bad: "Ingrese un correo electrónico válido.", phone_bad: "Ingrese un número de teléfono válido.", choose: "Elija una opción.", chooseOne: "Seleccione al menos una opción.", consent: "Confirme para continuar.", date_past: "Elija una fecha futura.",
      sending: "Validando…", demoT: "Vista previa: validado, no enviado.", demoP: "Todo está correcto. En modo de demostración no se transmite nada. En el sitio oficial, esto llegaría al equipo de Space Coast:", okT: "Solicitud enviada.", okP: "Gracias. El equipo de Space Coast recibió su solicitud y se pondrá en contacto.", failT: "No pudimos enviarlo.", failP: "Inténtelo de nuevo o llame al +1 (321) 458-5559.", eve: "Noche",
      rv: { property: "Propiedad", location: "Ubicación", propertyType: "Tipo", needs: "Necesidades", crewSize: "Equipo", startDate: "Inicio", shifts: "Turnos" }, none: "—", soundOn: "Sonido ambiente (activado)", soundOff: "Sonido ambiente (desactivado)" },
    pt: { request: "Solicitar equipe para este espaço", hq: "Sede", office: "Escritório", reqHere: "Solicitar equipe aqui", jobsHere: "Vagas nesta região", call: "Ligar", email: "E-mail",
      required: "Preencha este campo.", email_bad: "Informe um e-mail válido.", phone_bad: "Informe um telefone válido.", choose: "Escolha uma opção.", chooseOne: "Selecione pelo menos uma opção.", consent: "Confirme para continuar.", date_past: "Escolha uma data futura.",
      sending: "Validando…", demoT: "Prévia: validado, não enviado.", demoP: "Está tudo certo. No modo demonstrativo nada é transmitido. No site oficial, isto iria para a equipe da Space Coast:", okT: "Solicitação enviada.", okP: "Obrigado. A equipe da Space Coast recebeu sua solicitação e entrará em contato.", failT: "Não conseguimos enviar.", failP: "Tente novamente ou ligue para +1 (321) 458-5559.", eve: "Noite",
      rv: { property: "Propriedade", location: "Local", propertyType: "Tipo", needs: "Necessidades", crewSize: "Equipe", startDate: "Início", shifts: "Turnos" }, none: "—", soundOn: "Som ambiente (ligado)", soundOff: "Som ambiente (desligado)" }
  };

  window.SC = { IMG, SRCSET, zones, bases, day, ui };
})();
