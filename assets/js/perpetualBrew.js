const badgeConfig = {
  upcoming: { text: "Upcoming", cls: "pb-badge--upcoming" },
  live: { text: "🫖 Open Now", cls: "pb-badge--live" },
  closed: { text: "Closed", cls: "pb-badge--ended" },
};

const setBadge = (state) => {
  const badge = document.getElementById("pb-live-badge");
  badge.className = "pb-badge";
  badge.classList.add(badgeConfig[state].cls);
  badge.textContent = badgeConfig[state].text;
};

const getTodayISOET = () => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
};

const determineState = (entries) => {
  const now = new Date();
  const todayISO = getTodayISOET();

  const live = entries.find((e) => e.start <= now && now < e.end);
  if (live) return { state: "live", shown: live };

  const laterToday = entries.filter((e) => e.day === todayISO && e.start > now);
  if (laterToday.length > 0) {
    laterToday.sort((a, b) => a.start - b.start);
    return { state: "upcoming", shown: laterToday[0] };
  }

  // Today's events have all passed (or no events today) — show next future event
  const future = entries.filter((e) => e.start > now);
  future.sort((a, b) => a.start - b.start);
  return { state: "closed", shown: future.length > 0 ? future[0] : null };
};

const populatePerpetualBrew = () => {
  const entries = perpetualBrewSchedule.map((e) => ({
    day: e.day,
    host: e.host,
    start: buildDateET(e.day, e.startTime),
    end: buildDateET(e.day, e.endTime),
  }));

  const { state, shown } = determineState(entries);

  setBadge(state);

  if (shown) {
    document.getElementById("pb-host").textContent = shown.host;
    document.getElementById("pb-date").textContent = shown.start.toLocaleString(
      "en-US",
      dateDisplayOptions,
    );
    document.getElementById("pb-time").textContent = formatTimeRange(
      shown.start,
      shown.end,
    );
    const forecastEl = document.getElementById("pb-forecast");
    forecastEl.textContent = "Loading…";
    fetchForecast(
      state === "live" ? new Date() : shown.start,
      perpetualBrewLat,
      perpetualBrewLon,
    )
      .then(({ description, temp, wind }) => {
        forecastEl.textContent = `${description} · ${temp}°F · ${wind} mph winds`;
      })
      .catch(() => {
        forecastEl.textContent = "Forecast unavailable";
      });
  }

  document.getElementById("pb-subtitle").textContent =
    perpetualBrewCupsServed != undefined
      ? `${perpetualBrewCupsServed} cups served this month!`
      : "";
};

document.addEventListener("DOMContentLoaded", populatePerpetualBrew);
