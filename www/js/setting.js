const defaultSettings = {
    eew_tw: true,
    eew_test: false,
    RFPLUS: true,
    eew_jp: false,
    report: true,
    pga: true,
    agreePolicy: false
};

let subscribers = {}; // { key: [callback] }

function subscribe(key, callback) {
    if (!subscribers[key]) {
        subscribers[key] = [];
    }
    subscribers[key].push(callback);
}

function notifySubscribers(key, value) {
    if (!subscribers[key]) return;
    subscribers[key].forEach(cb => cb(value));
}

function loadAll() {
    const saved = localStorage.getItem("settings");
    return saved ? JSON.parse(saved) : { ...defaultSettings };
}

function getSetting(key) {
    const obj = loadAll();
    return obj[key] ?? defaultSettings[key];
}

function setSetting(key, value) {
    const obj = loadAll();

    if (obj[key] === value) return;
    console.log(key, value);
    obj[key] = value;
    localStorage.setItem("settings", JSON.stringify(obj));

    notifySubscribers(key, value);
}

const setting = {
    subscribe,
    get: getSetting,
    set: setSetting
};

export default setting;