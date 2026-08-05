window.Shorebase = {
  db: [],
  load() {
    return fetch("https://darkerguy.github.io/shorebase/beaches.json").then(response => response.json()).then(resp => {
      this.db = resp;
      return resp;
    });
  },
  loadFromObj(obj) {
    this.db = typeof obj === "string" ? JSON.parse(obj) : obj;
    return this.db;
  },
  loadSync() {
    const request = new XMLHttpRequest();
    request.open("GET", "https://darkerguy.github.io/shorebase/beaches.json", false);
    request.send(null);
    this.db = JSON.parse(request.responseText);
    return this.db;
  },
  get(name) {
    return this.db.find(beach => beach.name === name)
  },
  search(filters = {}) {
    let results = this.db;

    for (const [key, value] of Object.entries(filters)) {
      const list = Array.isArray(value) ? value : [value];

      const include = list.filter(v => !(typeof v === "string" && v.startsWith("!")));
      const exclude = list
        .filter(v => typeof v === "string" && v.startsWith("!"))
        .map(v => v.slice(1));
      if (include.length > 0) {
        results = results.filter(b => include.includes(b[key]));
      }
      if (exclude.length > 0) {
        results = results.filter(b => !exclude.includes(b[key]));
      }
    }

    return results;
  },
  random() {
    return this.db[Math.floor(Math.random() * this.db.length)];
  },
  countries() {
    return [...new Set(this.db.map(b => b.country))];
  },
  exists(name) {
    return this.db.some(b => b.name === name);
  },
  emojis() {
    return [...new Set(this.db.map(b => b.icon).filter(Boolean))];
  },
}