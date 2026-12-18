// Configuració d'aula reutilitzable. No desa dades ni necessita servidor.
(() => {
  "use strict";
  function parse(search = "") {
    const params = new URLSearchParams(search);
    const active = params.get("aula") === "1";
    return Object.freeze({
      active,
      silent: active && params.get("silenci") === "1",
      category: active && params.has("disciplina") ? params.get("disciplina") : null,
      course: active && params.has("curs") ? params.get("curs") : null,
      ids: active && params.has("jocs") ? Object.freeze([...new Set(params.getAll("jocs"))]) : null
    });
  }
  function selectGames(games, config) {
    if (!config.active) return games;
    const ids = config.ids === null ? null : new Set(config.ids);
    return games.filter(g =>
      (config.category === null || g.category === config.category) &&
      (config.course === null || g.course === config.course) &&
      (ids === null || ids.has(g.id)));
  }
  function serialize(config) {
    const params = new URLSearchParams();
    if (!config.active) return params;
    params.set("aula", "1");
    if (config.category !== null) params.set("disciplina", config.category);
    if (config.course !== null) params.set("curs", config.course);
    if (config.silent) params.set("silenci", "1");
    if (config.ids !== null) {
      // Un valor buit representa explícitament cap joc, mai tots.
      for (const id of config.ids.length ? config.ids : [""]) params.append("jocs", id);
    }
    return params;
  }
  const current = parse(window.location?.search);
  function link(path, config = current) {
    if (!config.active) return path;
    const url = new URL(path, window.location.href);
    for (const key of ["aula", "disciplina", "curs", "silenci", "jocs"]) url.searchParams.delete(key);
    for (const [key, value] of serialize(config)) url.searchParams.append(key, value);
    return url.href;
  }
  function disableAudioControls() {
    if (!current.silent) return;
    for (const id of ["sound", "volume", "music", "music-volume"]) {
      const control = document.getElementById(id);
      if (!control) continue;
      control.disabled = true;
      control.title = "Àudio desactivat pel docent";
    }
  }
  window.ArcadeClassroom = Object.freeze({parse, selectGames, serialize, link, current});
  disableAudioControls();
})();
