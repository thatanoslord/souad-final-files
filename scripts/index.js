
(function () {

    function initServicesAccordion() {

        document.querySelectorAll('.services-accordion').forEach(function (accordion) {

            if (accordion.dataset.initialized === 'true') return;

            accordion.dataset.initialized = 'true';

            const cards = accordion.querySelectorAll('.service-card');

            cards.forEach(function (card) {

                const header = card.querySelector('.service-header');

                header.addEventListener('click', function () {

                    const wasOpen = card.classList.contains('is-open');

                    cards.forEach(function (otherCard) {

                        otherCard.classList.remove('is-open');

                        otherCard.querySelector('.service-header')
                            .setAttribute('aria-expanded', 'false');

                    });

                    if (!wasOpen) {

                        card.classList.add('is-open');

                        header.setAttribute('aria-expanded', 'true');

                    }

                });

            });

        });

    }

    if (document.readyState === 'loading') {

        document.addEventListener('DOMContentLoaded', initServicesAccordion);

    } else {

        initServicesAccordion();

    }

    window.addEventListener('elementor/frontend/init', initServicesAccordion);

})();




// booking section

(() => {
  // WhatsApp number: country code, without + or spaces
  const WA_NUMBER = "212648851604";

  const SLOTS_AM = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
  ];

  const SLOTS_PM = [
    "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00"
  ];

  const $ = id => document.getElementById(id);

  const now = new Date();

  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const state = {
    year: now.getFullYear(),
    month: now.getMonth(),
    day: null,
    slot: null
  };

  const MAX_AHEAD = 2;

  const isWorkday = date =>
    date.getDay() >= 1 && date.getDay() <= 5;

  const slotIsPast = (date, time) =>
    date.getTime() === today.getTime() &&
    (
      Number(time.slice(0, 2)) * 60 +
      Number(time.slice(3))
    ) <= now.getHours() * 60 + now.getMinutes();

  const longDate = date =>
    new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);


  // RENDER CALENDAR
  function render() {
    const first = new Date(
      state.year,
      state.month,
      1
    );

    $("bkMonth").textContent =
      new Intl.DateTimeFormat("fr-FR", {
        month: "long",
        year: "numeric"
      }).format(first);

    const monthsAhead =
      (state.year - now.getFullYear()) * 12 +
      state.month - now.getMonth();

    $("bkPrev").disabled = monthsAhead <= 0;
    $("bkNext").disabled = monthsAhead >= MAX_AHEAD;


    // DAYS OF THE WEEK
    const dow = $("bkDow");
    dow.innerHTML = "";

    for (let i = 0; i < 7; i++) {
      const span = document.createElement("span");

      span.textContent =
        new Intl.DateTimeFormat("fr-FR", {
          weekday: "short"
        }).format(new Date(2024, 0, 1 + i));

      dow.append(span);
    }


    // CALENDAR DAYS
    const grid = $("bkGrid");
    grid.innerHTML = "";

    const offset = (first.getDay() + 6) % 7;

    const daysInMonth =
      new Date(state.year, state.month + 1, 0).getDate();

    for (let i = 0; i < offset; i++) {
      grid.append(document.createElement("span"));
    }

    for (let n = 1; n <= daysInMonth; n++) {
      const date = new Date(
        state.year,
        state.month,
        n
      );

      const button = document.createElement("button");

      button.type = "button";
      button.className = "bk-day-btn";
      button.textContent = n;
      button.dataset.day = n;

      const allSlotsPast = [
        ...SLOTS_AM,
        ...SLOTS_PM
      ].every(t => slotIsPast(date, t));

      const disabled =
        date < today ||
        !isWorkday(date) ||
        allSlotsPast;

      if (!isWorkday(date)) {
        button.classList.add("we");
      }

      if (date.getTime() === today.getTime()) {
        button.classList.add("today");
      }

      button.disabled = disabled;

      button.setAttribute(
        "aria-label",
        longDate(date) +
        (disabled ? " – indisponible" : "")
      );

      button.setAttribute(
        "aria-pressed",
        String(
          !!state.day &&
          state.day.getTime() === date.getTime()
        )
      );

      button.addEventListener("click", () => {
        state.day = date;
        state.slot = null;

        render();

        grid.querySelector(
          `[data-day="${n}"]`
        )?.focus();
      });

      grid.append(button);
    }


    // SELECTED DAY
    $("bkDay").textContent = state.day
      ? longDate(state.day)
      : "Choisissez une date";


    // TIME SLOTS
    [
      ["bkAm", SLOTS_AM],
      ["bkPm", SLOTS_PM]
    ].forEach(([id, times]) => {

      const container = $(id);
      container.innerHTML = "";

      times.forEach(time => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "slot";
        button.textContent = time;

        button.disabled =
          !state.day ||
          slotIsPast(state.day, time);

        button.setAttribute(
          "aria-pressed",
          String(state.slot === time)
        );

        button.addEventListener("click", () => {
          state.slot = time;

          render();

          container.querySelectorAll(".slot")[
            times.indexOf(time)
          ]?.focus();
        });

        container.append(button);
      });
    });


    // APPOINTMENT SUMMARY
    const ready = !!(
      state.day &&
      state.slot
    );

    $("bkSum").replaceChildren();

    if (ready) {
      const strong = document.createElement("strong");
      strong.textContent = longDate(state.day);

      const detail = document.createElement("span");

      detail.textContent =
        `À ${state.slot} · ${$("bkSubj").value}`;

      $("bkSum").append(strong, detail);

    } else {
      $("bkSum").textContent =
        "Choisissez une date et un créneau.";
    }


    // CONFIRMATION BUTTON
    $("bkGo").disabled =
      !ready || !$("bkOk").checked;

    $("bkDone").textContent = "";
  }


  // KEYBOARD NAVIGATION
  $("bkGrid").addEventListener("keydown", event => {

    const movement = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: 7,
      ArrowUp: -7
    };

    if (
      !(event.key in movement) ||
      !event.target.dataset.day
    ) return;

    const buttons = [
      ...$("bkGrid").querySelectorAll(".bk-day-btn")
    ];

    let index =
      buttons.indexOf(event.target) +
      movement[event.key];

    while (
      index >= 0 &&
      index < buttons.length &&
      buttons[index].disabled
    ) {
      index += Math.sign(movement[event.key]);
    }

    if (buttons[index]) {
      event.preventDefault();
      buttons[index].focus();
    }
  });


  // PREVIOUS MONTH
  $("bkPrev").addEventListener("click", () => {

    if (--state.month < 0) {
      state.month = 11;
      state.year--;
    }

    render();
  });


  // NEXT MONTH
  $("bkNext").addEventListener("click", () => {

    if (++state.month > 11) {
      state.month = 0;
      state.year++;
    }

    render();
  });


  // SUBJECT CHANGE
  $("bkSubj").addEventListener("change", render);


  // CONSENT CHECKBOX
  $("bkOk").addEventListener("change", render);


  // CONFIRM APPOINTMENT THROUGH WHATSAPP
  $("bkGo").addEventListener("click", () => {

    if (
      !state.day ||
      !state.slot ||
      !$("bkOk").checked
    ) return;

    const message =
      `Demande de rendez-vous\n` +
      `Objet : ${$("bkSubj").value}\n` +
      `Date : ${longDate(state.day)}\n` +
      `Heure : ${state.slot}`;

    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );

    $("bkDone").textContent =
      "Votre demande WhatsApp est prête. Le cabinet doit confirmer le rendez-vous.";
  });


  // INITIALIZE CALENDAR
  render();

})();
