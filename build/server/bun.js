globalThis.environmentName = "bun";
let location = {
        href: "https://floof.supercord.dev/server/bun.js",
        hostname: "floof.supercord.dev"
    },
    _fetch = fetch,
    _setInterval = (fetch = async (...args) => {
        args[0] = args[0].startsWith("http") ? args[0] : "https://floof.supercord.dev" + args[0];
        let text = await (await _fetch(...args)).text();
        return {
            text: async () => text,
            json: async () => JSON.parse(text)
        }
    }, setInterval);
async function generateAnalytics() {
    let os = await import("os");
    return btoa(JSON.stringify(await {
        screen: "0x0",
        hardware: {
            gl: 0,
            gl2: 0,
            minCores: os.cpus().length,
            minMem: Math.min(8, Math.round(os.totalmem() / 1024 / 1024 / 1024)),
            gpu: "Unknown",
            os: {
                win32: "Windows",
                darwin: "Mac OS",
                linux: "Linux",
                android: "Android",
                freebsd: "FreeBSD",
                openbsd: "OpenBSD",
                sunos: "SunOS"
            } [os.platform()] || "Unknown",
            bench: 0
        },
        browser: "undefined" != typeof Bun ? {
            name: "Bun",
            version: Bun.version
        } : "undefined" != typeof Deno ? {
            name: "Deno",
            version: Deno.version.deno
        } : "undefined" != typeof process ? {
            name: "Node.js",
            version: process.version
        } : {
            name: "Unknown",
            version: "0.0.0"
        },
        locale: Intl.DateTimeFormat().resolvedOptions().locale,
        tzOff: -(new Date).getTimezoneOffset() / 60,
        dst: +((new Date).getTimezoneOffset() < Math.max(new Date((new Date).getFullYear(), 0, 1).getTimezoneOffset(), new Date((new Date).getFullYear(), 6, 1).getTimezoneOffset())),
        isMobile: 0
    }))
}
setInterval = (fn, time, ...args) => {
    let lastTime = performance.now();
    return _setInterval(() => {
        var now = performance.now(),
            delta = now - lastTime;
        time <= delta && (fn(), lastTime = now)
    }, time / 10, ...args)
};
let ANALYTICS_DATA = await generateAnalytics();
(() => {
    var t, e, i, s, a = {
            28(t, e, i) {
                i.d(e, ["I7", 0, (t, e = 0) => {
                    let i = "",
                        s = e;
                    for (; 0 !== t[s] && s < t.length;) i += String.fromCharCode(t[s]), s++;
                    return decodeURIComponent(escape(i))
                }, "PW", 0, (t, e = 0) => t[e] | t[e + 1] << 8, "_O", 0, t => {
                    var e = unescape(encodeURIComponent(t)),
                        i = new Uint8Array(e.length + 1);
                    for (let t = 0; t < e.length; t++) i[t] = e.charCodeAt(t);
                    return i[e.length] = 0, i
                }])
            },
            110(t, e, i) {
                i.d(e, {
                    AU: () => v,
                    DQ: () => u,
                    E4: () => T,
                    F6: () => c,
                    Gf: () => function(t, e, i) {
                        t = [t.length, ...t.flatMap(t => [t.name, t.color])];
                        return t.push(...(t => {
                            var i, e = [t.length];
                            for (i of t) {
                                let t = (t => {
                                    let e = [t.id, t.name, t.cooldown, 0],
                                        i = e.length - 1;
                                    return 0 !== t.tiers[0].extraHealth && (e[i] |= 1), 0 !== t.tiers[0].constantHeal && (e[i] |= 2), t.tiers.some(t => 1 < t.count) && (e[i] |= 4), 0 !== t.tiers[0].damageReduction && (e[i] |= 8), 1 !== t.tiers[0].speedMultiplier && (e[i] |= 16), 0 !== t.tiers[0].extraSize && (e[i] |= 32), 0 !== t.tiers[0].healing && (e[i] |= 64), 0 < t.tiers[0].extraRadians && (e[i] |= 128), t.tiers[0].poison && (e[i] |= 1024), 0 < t.tiers[0].extraRange && (e[i] |= 2048), t.tiers[0].spawnable && (e[i] |= 8192), (0 < t.tiers[0].extraVision || t.tiers[0].extraVision < 0) && (e[i] |= 16384), t.tiers[0].pentagramAbility && (e[i] |= 32768), t.tiers[0].lightning && (e[i] |= 65536), 0 < t.tiers[0].extraPickupRange && (e[i] |= 131072), 0 < t.healSpit?.heal && (e[i] |= 262144), null !== t.tiers[0].damageReflection && (e[i] |= 524288), 1 !== t.tiers[0].density && (e[i] |= 1048576), null !== t.tiers[0].revive && (e[i] |= 2097152), t.tiers[0].absorbsDamage && (e[i] |= 4194304), 0 < t.tiers[0].shield && (e[i] |= 8388608), null !== t.tiers[0].boost && (e[i] |= 16777216), (0 < t.tiers[0].healBack || t.tiers[0].healBack < 0) && (e[i] |= 67108864), 0 < t.extraLighting && (e[i] |= 134217728), 0 !== t.tiers[0].armor && (e[i] |= 536870912), null !== t.tiers[0].icon && (e[i] |= 2147483648), e.push(...t.tiers.flatMap((s, n) => {
                                        var o = [s.health, s.damage, s.description];
                                        return 1 & e[i] && o.push(s.extraHealth), 2 & e[i] && o.push(s.constantHeal), 4 & e[i] && o.push(s.count), 8 & e[i] && o.push(s.damageReduction), 16 & e[i] && o.push(s.speedMultiplier), 32 & e[i] && o.push(s.extraSize), 64 & e[i] && o.push(s.healing), 128 & e[i] && o.push(s.extraRadians), 1024 & e[i] && o.push(s.poison.damage, s.poison.duration / 22.5), 2048 & e[i] && o.push(s.extraRange), 8192 & e[i] && o.push(s.spawnable.index, s.spawnable.rarity, s.spawnable.timer), 16384 & e[i] && o.push(s.extraVision), 32768 & e[i] && o.push(s.pentagramAbility.cooldown, s.pentagramAbility.range, s.pentagramAbility.damage, s.pentagramAbility.poison.damage, s.pentagramAbility.poison.duration, s.pentagramAbility.speedDebuff.multiplier, s.pentagramAbility.speedDebuff.duration), 65536 & e[i] && o.push(s.lightning.bounces, s.lightning.range, s.lightning.damage, s.lightning.charges), 131072 & e[i] && o.push(s.extraPickupRange), 262144 & e[i] && o.push(t.healSpit.heal * Math.pow(a.HEALTH_SCALE, n)), 524288 & e[i] && o.push(s.damageReflection.reflection, s.damageReflection.cap), 1048576 & e[i] && o.push(s.density), 2097152 & e[i] && o.push(s.revive.health, s.revive.cooldown), 4194304 & e[i] && o.push(s.absorbsDamage.maxDamage, s.absorbsDamage.period / 22.5), 8388608 & e[i] && o.push(s.shield), 16777216 & e[i] && o.push(s.boost.length, s.boost.delay / 22.5), 67108864 & e[i] && o.push(s.healBack), 536870912 & e[i] && o.push(s.armor), 2147483648 & e[i] && o.push(s.icon.size, s.icon.count, s.icon.name, s.icon.rotation), o
                                    })), 0 < t.drawing?.toString().length && (e[i] |= 256, e.push(t.drawing.toString())), t.enemySpeedDebuff && (e[i] |= 512, e.push(t.enemySpeedDebuff.speedMultiplier, t.enemySpeedDebuff.duration)), t.wearable && (e[i] |= 4096), t.healWhenUnder < 1 && (e[i] |= 33554432, e.push(t.healWhenUnder)), 134217728 & e[i] && e.push(t.extraLighting), t.extraDamage && (e[i] |= 268435456, e.push(t.extraDamage.minHp, t.extraDamage.maxHp, t.extraDamage.multiplier)), t.splits && (e[i] |= 1073741824, e.push(t.splits.count)), e.map(t => Number.isFinite(t) ? +t.toFixed(2) : t)
                                })(i);
                                e.push(...t)
                            }
                            return e
                        })(e)), t.push(...(t => {
                            var i, e = [t.length];
                            for (i of t) {
                                let t = (t => {
                                    let e = [t.id, t.name, +t.isSystem, t.drops, 0],
                                        i = e.length - 1;
                                    return 0 !== t.tiers[0].damageReduction && (e[i] |= 1), t.tiers[0].poison && (e[i] |= 2), t.tiers[0].lightning && (e[i] |= 4), t.damageReflection && (e[i] |= 8), 0 !== t.tiers[0].armor && (e[i] |= 16), t.healing && (e[i] |= 32), t.tiers[0].projectile && (e[i] |= 64), t.wavesIconSize && (e[i] |= 256), e.push(...t.tiers.flatMap((t, s) => {
                                        var a = [t.health, t.damage];
                                        return 1 & e[i] && a.push(t.damageReduction), 2 & e[i] && a.push(t.poison.damage, t.poison.duration / 22.5), 4 & e[i] && a.push(t.lightning.damage), 16 & e[i] && a.push(t.armor), 64 & e[i] && a.push(t.projectile.health, t.projectile.damage, t.projectile.petalIndex, t.projectile.range), a
                                    })), 8 & e[i] && e.push(t.damageReflection.reflection, t.damageReflection.cap), 32 & e[i] && e.push(t.healing), 0 < t.drawing?.toString().length && (e[i] |= 128, e.push(t.drawing.toString())), 256 & e[i] && e.push(t.wavesIconSize), e.map(t => Number.isFinite(t) ? +t.toFixed(2) : t)
                                })(i);
                                e.push(...t)
                            }
                            return e
                        })(i)), t
                    },
                    H1: () => b,
                    LX: () => P,
                    VC: () => f,
                    XE: () => h,
                    ai: () => function(t) {
                        var e = S[t];
                        if (!e) return {
                            id: [0, 0],
                            terrain: S[0][0]
                        };
                        var i = Math.random() * e.length | 0;
                        return {
                            id: [t, i],
                            terrain: e[i]
                        }
                    },
                    cK: () => s,
                    dX: () => async function() {
                        var t = await fetch("/assets/terrains.json"),
                            t = await t.json();
                        Object.assign(S, t)
                    },
                    de: () => l,
                    fh: () => d,
                    hg: () => A,
                    jU: () => m,
                    lm: () => o,
                    mP: () => w,
                    rx: () => n,
                    so: () => p,
                    w6: () => g,
                    wv: () => y,
                    z: () => a
                });
                let s = [{
                    name: "Ascension",
                    color: "#7EEF6D"
                }, {
                    name: "Leviathan",
                    color: "#FFE65D",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(255,230,93,0.35)",
                        particledotcolor: "rgba(255,250,210,0.95)",
                        particleshadowcolor: "rgba(90,70,0,0.35)"
                    }
                }, {
                    name: "Primeval",
                    color: "#455FCF",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(69,95,207,0.35)",
                        particledotcolor: "rgba(210,220,255,0.95)",
                        particleshadowcolor: "rgba(10,20,75,0.4)"
                    }
                }, {
                    name: "Primordial",
                    color: "#7633CB",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(118,51,203,0.35)",
                        particledotcolor: "rgba(225,195,255,0.95)",
                        particleshadowcolor: "rgba(35,5,75,0.4)"
                    }
                }, {
                    name: "Zenith",
                    color: "#C13328",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(193,51,40,0.35)",
                        particledotcolor: "rgba(255,205,195,0.95)",
                        particleshadowcolor: "rgba(70,10,5,0.4)"
                    }
                }, {
                    name: "Raven",
                    color: "#1ED2CB",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(30,210,203,0.35)",
                        particledotcolor: "rgba(205,255,250,0.95)",
                        particleshadowcolor: "rgba(0,65,65,0.4)"
                    }
                }, {
                    name: "Exotic",
                    color: "#ff2b75",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(255,43,117,0.35)",
                        particledotcolor: "rgba(255,210,230,0.95)",
                        particleshadowcolor: "rgba(80,0,30,0.4)"
                    }
                }, {
                    name: "Ancient",
                    color: "#2affa3",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(42,255,163,0.35)",
                        particledotcolor: "rgba(210,255,235,0.95)",
                        particleshadowcolor: "rgba(0,75,40,0.4)"
                    }
                }, {
                    name: "Heavenly",
                    color: "#494849",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(73,72,73,0.35)",
                        particledotcolor: "rgba(220,215,225,0.95)",
                        particleshadowcolor: "rgba(0,0,0,0.45)"
                    }
                }, {
                    name: "Moksha",
                    color: "#ff5500",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(255,85,0,0.35)",
                        particledotcolor: "rgba(255,220,180,0.95)",
                        particleshadowcolor: "rgba(80,25,0,0.4)"
                    }
                }, {
                    name: "Divine",
                    color: "#f4a6c8",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(244,166,200,0.35)",
                        particledotcolor: "rgba(255,225,239,0.95)",
                        particleshadowcolor: "rgba(80,25,50,0.35)"
                    }
                }, {
                    name: "Supreme",
                    color: "#8df5a5",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(141,245,165,0.35)",
                        particledotcolor: "rgba(225,255,231,0.95)",
                        particleshadowcolor: "rgba(20,75,35,0.35)"
                    }
                }, {
                    name: "Omnipotent",
                    color: "#520380",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(82,3,128,0.35)",
                        particledotcolor: "rgba(225,190,255,0.95)",
                        particleshadowcolor: "rgba(0,0,0,0.35)"
                    }
                }, {
                    name: "Archangelic",
                    color: "#f5f5f5",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(245,245,245,0.35)",
                        particledotcolor: "rgba(255,255,255,0.95)",
                        particleshadowcolor: "rgba(100,100,100,0.35)"
                    }
                }, {
                    name: "Celestial",
                    color: "#00bfff",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(0,191,255,0.35)",
                        particledotcolor: "rgba(210,245,255,0.95)",
                        particleshadowcolor: "rgba(0,40,80,0.35)"
                    }
                }, {
                    name: "Cultist",
                    color: "#f29a78",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(242,154,120,0.35)",
                        particledotcolor: "rgba(255,225,210,0.95)",
                        particleshadowcolor: "rgba(90,35,20,0.35)"
                    }
                }, {
                    name: "Radical",
                    color: "#101b50",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(16,27,80,0.4)",
                        particledotcolor: "rgba(175,195,255,0.95)",
                        particleshadowcolor: "rgba(0,0,0,0.5)"
                    }
                }, {
                    name: "Ethereal",
                    color: "#ee8cb5",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(238,140,181,0.35)",
                        particledotcolor: "rgba(255,220,240,0.95)",
                        particleshadowcolor: "rgba(80,25,50,0.35)"
                    }
                }, {
                    name: "Galactic",
                    color: "#830227",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(131,2,39,0.4)",
                        particledotcolor: "rgba(255,170,190,0.95)",
                        particleshadowcolor: "rgba(0,0,0,0.4)"
                    }
                }, {
                    name: "Eternal",
                    color: "#0cc151",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(12,193,81,0.35)",
                        particledotcolor: "rgba(210,255,225,0.95)",
                        particleshadowcolor: "rgba(0,50,20,0.35)"
                    }
                }, {
                    name: "Artensic",
                    color: "#a98bd6",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(169,139,214,0.35)",
                        particledotcolor: "rgba(230,215,255,0.95)",
                        particleshadowcolor: "rgba(45,20,70,0.4)"
                    }
                }, {
                    name: "Voidshed",
                    color: "#512078",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(81,32,120,0.4)",
                        particledotcolor: "rgba(210,175,255,0.95)",
                        particleshadowcolor: "rgba(0,0,0,0.45)"
                    }
                }, {
                    name: "Fractured",
                    color: "#c49a72",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(196,154,114,0.35)",
                        particledotcolor: "rgba(255,225,190,0.95)",
                        particleshadowcolor: "rgba(65,35,15,0.4)"
                    }
                }, {
                    name: "Chaos",
                    color: "#171717",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(23,23,23,0.5)",
                        particledotcolor: "rgba(190,190,190,0.95)",
                        particleshadowcolor: "rgba(0,0,0,0.6)"
                    }
                }, {
                    name: "Catalyst",
                    color: "#c26608",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(194,102,8,0.35)",
                        particledotcolor: "rgba(255,210,150,0.95)",
                        particleshadowcolor: "rgba(65,30,0,0.4)"
                    }
                }, {
                    name: "All-Knowing",
                    color: "#4c3848",
                    gradient_3: {
                        particlecount: 3,
                        particleglowcolor: "rgba(76,56,72,0.35)",
                        particledotcolor: "rgba(225,200,220,0.95)",
                        particleshadowcolor: "rgba(0,0,0,0.45)"
                    }
                }];
                class a {
                    static HEALTH_SCALE = 20;
                    static DAMAGE_SCALE = 20;
                    constructor(t, e, i) {
                        this.health = e * Math.pow(a.HEALTH_SCALE, t), this.damage = i * Math.pow(a.DAMAGE_SCALE, t), this.extraHealth = 0, this.constantHeal = 0, this.healing = 0, this.count = 1, this.clumps = !1, this.damageReduction = 0, this.damageReflection = null, this.speedMultiplier = 1, this.extraSize = 0, this.extraRange = 0, this.reloadReduction = 0, this.poison = null, this.spawnable = null, this.pentagramAbility = null, this.lightning = null, this.extraVision = 0, this.extraPickupRange = 0, this.density = 1, this.revive = null, this.absorbsDamage = null, this.shield = 0, this.boost = null, this.healBack = 0, this.armor = 0, this.icon = null, this.description = "Not much is known about this mysterious petal."
                    }
                }
                class n {
                    static HEALTH_SCALE = 24.5;
                    static DAMAGE_SCALE = 20;
                    static SIZE_SCALE = 1.025;
                    constructor(t, e, i, s) {
                        this.health = e * Math.pow(n.HEALTH_SCALE, t), this.damage = i * Math.pow(n.DAMAGE_SCALE, t), this.size = s * Math.pow(n.SIZE_SCALE, t), this.damageReduction = 0, this.projectile = null, this.poison = null, this.lightning = null, this.antHoleSpawns = null
                    }
                }
                class o {
                    static idAccumulator = 0;
                    #t() {
                        var t = [];
                        for (let e = 0; e < s.length; e++) t.push(new a(e, this.health, this.damage));
                        return t
                    }
                    constructor(t, e, i, s) {
                        this.id = o.idAccumulator++, this.name = t, this.cooldown = e, this.health = i, this.damage = s, this.sizeRatio = 1, this.launchable = !1, this.launchedSpeed = 0, this.launchedRange = 0, this.wingMovement = !1, this.yinYangMovement = !1, this.wearable = !1, this.enemySpeedDebuff = null, this.splits = null, this.tiers = this.#t(), this.attractsLightning = !1, this.drawing = null, this.shootsOut = -1, this.healsInDefense = !1, this.phases = !1, this.canPlaceDown = !1, this.healWhenUnder = 1, this.huddles = !1, this.ignoreWalls = !1, this.extraLighting = 0
                    }
                    setName(t) {
                        return this.name = t, this
                    }
                    setHuddles(t) {
                        return this.huddles = Boolean(t), this
                    }
                    setCooldown(t) {
                        return this.cooldown = t, this
                    }
                    setHealth(t) {
                        this.health = t;
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].health = t * Math.pow(a.HEALTH_SCALE, e);
                        return this
                    }
                    setDamage(t) {
                        this.damage = t;
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].damage = t * Math.pow(a.DAMAGE_SCALE, e);
                        return this
                    }
                    setSize(t) {
                        return this.sizeRatio = t, this
                    }
                    setMulti(t, e, i = !1) {
                        for (let s = 0; s < this.tiers.length; s++) {
                            var a = t instanceof Array ? t[s] ?? t[t.length - 1] : t;
                            this.tiers[s].count = a, this.tiers[s].clumps = Boolean(e), i && (this.damage /= a, this.tiers[s].damage /= a)
                        }
                        return this
                    }
                    setDrawing(t) {
                        if (t instanceof b) return this.drawing = t, this;
                        throw new Error("Invalid drawing type")
                    }
                    setExtraRadians(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].extraRadians = t * Math.pow(1.15, e);
                        return this
                    }
                    setExtraHealth(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].extraHealth = t * Math.pow(a.HEALTH_SCALE, e);
                        return this
                    }
                    setReloadReduction(t, e = 0) {
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].reloadReduction = t + e * i;
                        return this
                    }
                    setConstantHeal(t, e = !1, i = 1) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].constantHeal = t / 22.5 * Math.pow(a.HEALTH_SCALE, e);
                        return this.healsInDefense = e, this.healWhenUnder = i, this
                    }
                    setWingMovement(t) {
                        return this.wingMovement = t, this
                    }
                    setDamageReduction(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].damageReduction = t * Math.pow(1.1, e);
                        return this
                    }
                    setSpeedMultiplier(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].speedMultiplier = Math.pow(t, 1 + e / 2.25);
                        return this
                    }
                    setExtraSize(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].extraSize = t + Math.pow(1.5, e);
                        return this
                    }
                    setDescription(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].description = t instanceof Array ? t[e] ?? t[t.length - 1] : t;
                        return this
                    }
                    setLaunchable(t, e) {
                        return this.launchable = !0, this.launchedSpeed = t, this.launchedRange = e, this
                    }
                    setHealing(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].healing = t * Math.pow(a.HEALTH_SCALE, e);
                        return this
                    }
                    setYinYang(t) {
                        return this.yinYangMovement = t, this
                    }
                    setEnemySpeedMultiplier(t, e) {
                        return this.enemySpeedDebuff = {
                            speedMultiplier: t,
                            duration: 22.5 * e
                        }, this
                    }
                    setPoison(t, e) {
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].poison = {
                            damage: t * Math.pow(a.DAMAGE_SCALE, i) / 22.5,
                            duration: 22.5 * e
                        };
                        return this
                    }
                    setShootOut(t) {
                        return this.shootsOut = t, this
                    }
                    setExtraRange(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].extraRange = t * Math.pow(1.15, e);
                        return this
                    }
                    setWearable(t) {
                        return this.wearable = t, this
                    }
                    setSpawnable(t, e, i) {
                        for (let s = 0; s < this.tiers.length; s++) this.tiers[s].spawnable = {
                            index: t,
                            rarity: e instanceof Array ? e[s] ?? e[e.length - 1] : e,
                            timer: 22.5 * i
                        };
                        return this
                    }
                    setExtraVision(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].extraVision = t * Math.pow(1.45, e);
                        return this
                    }
                    setSplits(t, e) {
                        return this.splits = {
                            index: t,
                            count: e
                        }, this
                    }
                    setHealSpit(t, e, i) {
                        return this.healSpit = {
                            cooldown: t,
                            range: e,
                            heal: i
                        }, this
                    }
                    setPentagramAbility(t, e, i, s, n) {
                        for (let o = 0; o < this.tiers.length; o++) this.tiers[o].pentagramAbility = {
                            cooldown: t,
                            range: e * Math.pow(1.15, o),
                            damage: i * Math.pow(a.DAMAGE_SCALE, o),
                            poison: {
                                damage: s.damage / 22.5 * Math.pow(a.DAMAGE_SCALE, o),
                                duration: 22.5 * s.duration * Math.pow(1.1, o)
                            },
                            speedDebuff: {
                                multiplier: n.multiplier,
                                duration: 22.5 * n.duration * Math.pow(1.1, o)
                            }
                        };
                        return this
                    }
                    setLightning(t, e, i, s = 1, n = !1) {
                        for (let o = 0; o < this.tiers.length; o++) this.tiers[o].lightning = {
                            bounces: t instanceof Array ? t[o] ?? t[t.length - 1] : t,
                            range: e * Math.pow(1.15, o),
                            damage: i * Math.pow(a.DAMAGE_SCALE, o),
                            charges: s instanceof Array ? s[o] ?? s[s.length - 1] : s,
                            lightningOnParentHit: n
                        };
                        return this
                    }
                    setExtraPickupRange(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].extraPickupRange = t * Math.pow(1.35, e);
                        return this
                    }
                    setDamageReflection(t, e = 0) {
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].damageReflection = {
                            reflection: t * Math.pow(4 / 3, i),
                            cap: e * Math.pow(1.05, i)
                        };
                        return this
                    }
                    setAttractsLightning(t) {
                        return this.attractsLightning = t, this
                    }
                    setDensity(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].density = t * Math.pow(1.25, e);
                        return this
                    }
                    setRevive(t, e) {
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].revive = {
                            health: Math.min(1, t * Math.pow(1.1883, i)),
                            cooldown: 22.5 * e[Math.min(i, e.length - 1)]
                        };
                        return this.revives = !0, this
                    }
                    setPhases(t) {
                        return this.phases = Boolean(t), this
                    }
                    setAbsorbsDamage(t, e) {
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].absorbsDamage = {
                            maxDamage: t instanceof Array ? t[i] ?? t[t.length - 1] : t * Math.pow(a.DAMAGE_SCALE, i),
                            period: e instanceof Array ? e[i] ?? e[e.length - 1] : e
                        };
                        return this
                    }
                    setPlaceDown(t) {
                        return this.canPlaceDown = Boolean(t), this
                    }
                    setShield(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].shield = t instanceof Array ? t[e] ?? t[t.length - 1] : t * Math.pow(a.HEALTH_SCALE, e);
                        return this
                    }
                    setBoost(t, e) {
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].boost = {
                            length: t instanceof Array ? t[i] ?? t[t.length - 1] : t,
                            delay: e instanceof Array ? e[i] ?? e[e.length - 1] : e
                        };
                        return this
                    }
                    setHealBack(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].healBack = t instanceof Array ? t[e] ?? t[t.length - 1] : t;
                        return this
                    }
                    setAttractsAggro(t) {
                        return this.attractsAggro = Boolean(t), this
                    }
                    setIgnoreWalls(t) {
                        return this.ignoreWalls = Boolean(t), this
                    }
                    setLighting(t) {
                        return this.extraLighting = t, this
                    }
                    setExtraDamage(t, e, i) {
                        return this.extraDamage = {
                            minHp: t,
                            maxHp: e,
                            multiplier: i
                        }, this
                    }
                    setArmor(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].armor = t * Math.pow(a.DAMAGE_SCALE, e);
                        return this
                    }
                    setIcon(t, e, i, s) {
                        for (let a = 0; a < this.tiers.length; a++) {
                            var n = e instanceof Array ? e[a] ?? e[e.length - 1] : e;
                            this.tiers[a].icon = {
                                size: t,
                                count: n,
                                name: i,
                                rotation: s * Math.PI / 180
                            }
                        }
                        return this
                    }
                }
                class r {
                    index = 0;
                    minRarity = 0;
                    chance = 1
                }
                class h {
                    static idAccumulator = 0;
                    #t() {
                        var t = [];
                        for (let e = 0; e < s.length; e++) t.push(new n(e, this.health, this.damage, this.size));
                        return t
                    }
                    constructor(t, e, i, s, a) {
                        this.id = h.idAccumulator++, this.name = t, this.health = e, this.damage = i, this.size = s, this.speed = a, this.aggressive = !1, this.neutral = !1, this.spawnable = !0, this.sandstormMovement = !1, this.damageReflection = {
                            reflection: 0,
                            cap: 0
                        }, this.tiers = this.#t(), this.drops = [], this.drawing = null, this.hatchables = null, this.poopable = null, this.isSystem = !1, this.movesInBursts = !1, this.moveInSines = !1, this.pushability = 1, this.sizeRand = {
                            min: 1,
                            max: 0
                        }, this.wavesIconSize = 3.5
                    }
                    setSystem(t) {
                        return this.isSystem = Boolean(t), this
                    }
                    setMovesInBursts(t) {
                        return this.movesInBursts = Boolean(t), this
                    }
                    setAggressive(t) {
                        return this.aggressive = Boolean(t), this
                    }
                    setNeutral(t) {
                        return this.neutral = Boolean(t), this
                    }
                    setSandstormMovement(t) {
                        return this.sandstormMovement = Boolean(t), this
                    }
                    setCentipedeMovement(t) {
                        return this.centipedeMovement = Boolean(t), this
                    }
                    setBumblebeeMovement(t) {
                        return this.bumblebeeMovement = Boolean(t), this
                    }
                    setDesertCentipedeMovement(t) {
                        return this.desertCentipedeMovement = Boolean(t), this
                    }
                    setDamageReduction(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].damageReduction = t * Math.pow(1.1, e);
                        return this
                    }
                    setDamageReflection(t, e = 0) {
                        return this.damageReflection = {
                            reflection: t,
                            cap: e
                        }, this
                    }
                    setArmor(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].armor = t * Math.pow(a.DAMAGE_SCALE, e);
                        return this
                    }
                    setProjectile(t = {}) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].projectile = {
                            petalIndex: t.petalIndex ?? 0,
                            cooldown: t.cooldown ?? 10,
                            health: (t.health ?? 1) * Math.pow(a.HEALTH_SCALE, e),
                            damage: (t.damage ?? 1) * Math.pow(a.DAMAGE_SCALE, e),
                            speed: t.speed ?? 5,
                            range: (t.range ?? 50) * Math.pow(.8 * n.SIZE_SCALE, e),
                            size: t.size ?? .35,
                            multiShot: t.multiShot ?? null,
                            runs: t.runs ?? !1,
                            nullCollision: t.nullCollision ?? !1,
                            aimbot: t.aimbot ?? !1
                        };
                        return this
                    }
                    addDrop(t, e = 1, i = 0) {
                        if (t < 0 || 255 < t) throw new Error("Invalid drop index");
                        var s = new r;
                        return s.index = t, s.minRarity = i, s.chance = e, this.drops.push(s), this
                    }
                    setPoison(t, e) {
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].poison = {
                            damage: t * Math.pow(a.DAMAGE_SCALE, i) / 22.5,
                            duration: 22.5 * e
                        };
                        return this
                    }
                    setLightning(t, e, i, s) {
                        for (let n = 0; n < this.tiers.length; n++) this.tiers[n].lightning = {
                            cooldown: t instanceof Array ? t[n] ?? t[t.length - 1] : t,
                            bounces: e instanceof Array ? e[n] ?? e[e.length - 1] : e,
                            range: i * Math.pow(1.15, n),
                            damage: s * Math.pow(a.DAMAGE_SCALE, n)
                        };
                        return this
                    }
                    setSize(t, e = n.SIZE_SCALE, i = 1, s = 0) {
                        this.size = t;
                        for (let i = 0; i < this.tiers.length; i++) this.tiers[i].size = t * Math.pow(e, i);
                        return this.sizeRand = {
                            min: i,
                            max: s
                        }, this
                    }
                    setDrawing(t) {
                        if (t instanceof b) return this.drawing = t, this;
                        throw new Error("Invalid drawing type")
                    }
                    setAntHoleSpawns(t) {
                        for (let e = 0; e < this.tiers.length; e++) this.tiers[e].antHoleSpawns = t.map(({
                            index: t,
                            count: i,
                            minHealthRatio: s
                        }) => ({
                            index: t,
                            count: i instanceof Array ? i[e] ?? i[i.length - 1] : i,
                            minHealthRatio: s ?? 1
                        }));
                        return this
                    }
                    setHatchables(t) {
                        if (t instanceof Array) {
                            for (let e = 0; e < t.length; e++)
                                if (t[e].index < 0 || 255 < t[e].index) throw new Error("Invalid hatchable index");
                            this.hatchables = t
                        } else {
                            if (t.index < 0 || 255 < t.index) throw new Error("Invalid hatchable index");
                            this.hatchables = [t]
                        }
                        return this
                    }
                    setPoopable(t) {
                        if (t.index < 0 || 255 < t.index) throw new Error("Invalid poopable index");
                        return this.poopable = t, this
                    }
                    segmentWith(t) {
                        return this.segment = t, this
                    }
                    setMoveInSines(t) {
                        return this.moveInSines = Boolean(t), this
                    }
                    setSpins(t, e = !1) {
                        return this.spins = {
                            rate: t,
                            constant: Boolean(e)
                        }, this
                    }
                    setFleeAtLowHealth(t) {
                        return this.fleeAtLowHealth = t, this
                    }
                    setHealing(t = 0) {
                        return this.healing = t, this
                    }
                    setPushability(t) {
                        return this.pushability = t, this
                    }
                    branchWith(t, e, i) {
                        return this.branch = {
                            index: t,
                            branches: e,
                            branchLength: i
                        }, this
                    }
                    setStrafes(t, e, i) {
                        return this.strafes = {
                            length: t,
                            cooldown: e,
                            speedMult: i
                        }, this
                    }
                    setWavesIconSize(t) {
                        return this.wavesIconSize = t, this
                    }
                }
                let l = {
                        KICK: 0,
                        READY: 1,
                        MESSAGE: 2,
                        WORLD_UPDATE: 3,
                        DEATH: 4,
                        ROOM_UPDATE: 5,
                        UPDATE_ASSETS: 6,
                        JSON_MESSAGE: 7,
                        PONG: 8,
                        TERRAIN: 9,
                        CHAT_MESSAGE: 10,
                        CRAFT_INIT: 11,
                        CRAFT_RESULT: 12,
                        TITLE: 13,
                        SQUAD: 14,
                        TRADE: 15,
                        REVIVE: 16,
                        CUSTOM_GRADIENTS: 111,
                        TERRAIN_SCORES: 113,
                        DROPS_AMOUNT_UPDATE: 250,
                        DROP_TABLES: 253,
                        MOBS_KILLED: 252,
                        UNUSED_INVENTORY_UPDATE: 110
                    },
                    d = {
                        VERIFY: 0,
                        SPAWN: 1,
                        INPUTS: 2,
                        CHANGE_LOADOUT: 3,
                        DEV_CHEAT: 4,
                        PING: 5,
                        CHAT_MESSAGE: 6,
                        INVENTORY_CHANGE_LOADOUT: 7,
                        CRAFT_REQUEST: 8,
                        TRADE_ACTION: 9,
                        SUICIDE: 10
                    },
                    c = {
                        TELEPORT: 0,
                        GODMODE: 1,
                        CHANGE_TEAM: 2,
                        SPAWN_MOB: 3,
                        SET_PETAL: 4,
                        SET_XP: 5,
                        INFO_DUMP: 6
                    },
                    g = {
                        NEW: 0,
                        DIE: 1,
                        POSITION: 2,
                        SIZE: 4,
                        FACING: 8,
                        FLAGS: 16,
                        HEALTH: 32,
                        DISPLAY: 64,
                        ROPE_BODIES: 128
                    },
                    p = {
                        HIT: 1,
                        POISON: 2,
                        ATTACK: 4,
                        DEFEND: 8,
                        TDM: 16,
                        FRIEND: 32,
                        WEARABLES: 64
                    },
                    u = {
                        ANTENNAE: 1,
                        THIRD_EYE: 2,
                        CUTTER: 4,
                        AMULET: 8,
                        AIR: 16,
                        ARMOR: 32
                    },
                    m = {
                        CLOSE_CLIENT: 0,
                        PIPE_PACKET: 1,
                        ANALYTICS_DATA: 3
                    },
                    y = {
                        STANDARD: 0,
                        PLAYER: 1,
                        PETAL: 2,
                        MOB: 3,
                        PROJECTILE: 4
                    },
                    f = {
                        DEFAULT: 0,
                        GARDEN: 1,
                        DESERT: 2,
                        OCEAN: 3,
                        ANT_HELL: 4,
                        HELL: 5,
                        SEWERS: 6,
                        DARK_FOREST: 7,
                        HALLOWEEN: 8,
                        CRYPT: 9
                    },
                    A = {
                        [f.DEFAULT]: {
                            name: "Default",
                            color: "#718083",
                            tile: "tiles/allMobs.svg"
                        },
                        [f.GARDEN]: {
                            name: "Garden",
                            color: "#1EA660",
                            tile: "tiles/garden.svg"
                        },
                        [f.DESERT]: {
                            name: "Desert",
                            color: "#ECDCB8",
                            tile: "tiles/heavenly_tile.svg"
                        },
                        [f.OCEAN]: {
                            name: "Ocean",
                            color: "#6D96BE",
                            tile: "tiles/ocean.svg",
                            alt: "tiles/oceanAlt.svg"
                        },
                        [f.ANT_HELL]: {
                            name: "Ant Hell",
                            color: "#8E603F",
                            tile: "tiles/antHell.svg"
                        },
                        [f.HELL]: {
                            name: "Hell",
                            color: "#973332",
                            tile: "tiles/hell.svg"
                        },
                        [f.SEWERS]: {
                            name: "Sewers",
                            color: "#676733",
                            tile: "tiles/sewer.svg"
                        },
                        [f.DARK_FOREST]: {
                            name: "Dark Forest",
                            color: "#2C5037",
                            tile: "tiles/forest.svg"
                        },
                        [f.HALLOWEEN]: {
                            name: "Halloween",
                            color: "#CF5704",
                            tile: "tiles/pumpkin.svg"
                        },
                        [f.CRYPT]: {
                            name: "Crypt",
                            color: "#000000",
                            tile: "tiles/pumpkin.svg"
                        }
                    };
                class b {
                    static actions = {
                        circle: [0, "x", "y", "radius"],
                        rect: [1, "x", "y", "width", "height"],
                        text: [2, "x", "y", "size", "text"],
                        line: [3, "x1", "y1", "x2", "y2"],
                        arc: [4, "x", "y", "radius", "startAngle", "endAngle"],
                        beginPath: [5],
                        closePath: [6],
                        moveTo: [7, "x", "y"],
                        lineTo: [8, "x", "y"],
                        stroke: [9, "color", "lineWidth", "strokeDarkness"],
                        fill: [10, "color"],
                        paint: [11, "color", "lineWidth", "strokeDarkness"],
                        polygon: [12, "sides", "radius", "rotation"],
                        spikeBall: [13, "sides", "radius", "rotation"],
                        dipPolygon: [14, "sides", "radius", "dipMult", "rotation"],
                        opacity: [15, "opacity"],
                        blur: [16, "color", "strength"],
                        noBlur: [17],
                        ellipse: [18, "x", "y", "radiusX", "radiusY", "rotation"],
                        quadraticCurveTo: [19, "cx", "cy", "x", "y"],
                        bezierCurveTo: [20, "cx1", "cy1", "cx2", "cy2", "x", "y"],
                        rotate: [21, "degrees"]
                    };
                    static reverseActions = Object.fromEntries(Object.keys(b.actions).map(t => [b.actions[t][0], t]));
                    static fromString(t) {
                        var e = new b;
                        return e.actions = t.split(";").map(t => {
                            var [t, ...i] = t.split(",").map(t => {
                                var e;
                                if ("" !== t) return "#" === t[0] || "string" == typeof t && ("date" === t || t.startsWith("date_")) || (e = parseFloat(t), isNaN(e)) ? t : e
                            });
                            return [t, ...i]
                        }), e
                    }
                    constructor() {
                        this.actions = []
                    }
                    addAction(t, ...e) {
                        var i = b.actions[t];
                        if (!i) throw new Error("Unknown action: " + t);
                        if (e.length !== i.length - 1) throw new Error(`Invalid number of arguments for action ${t}, please provide ` + i.slice(1).join(", "));
                        return this.actions.push([i[0], ...e]), this
                    }
                    getActions(t) {
                        return this.actions.filter(e => e[0] === b.actions[t][0])
                    }
                    toString() {
                        return this.actions.map(t => t.join(",")).join(";")
                    }
                }
                class w {
                    constructor(t, e, i) {
                        this.reader = !0, this._e = i, t && this.repurpose(t, e)
                    }
                    repurpose(t, e) {
                        this.view = t, this._o = e || 0
                    }
                    getUint8() {
                        return this.view.getUint8(this._o++, this._e)
                    }
                    getInt8() {
                        return this.view.getInt8(this._o++, this._e)
                    }
                    getUint16() {
                        return this.view.getUint16((this._o += 2) - 2, this._e)
                    }
                    getInt16() {
                        return this.view.getInt16((this._o += 2) - 2, this._e)
                    }
                    getUint32() {
                        return this.view.getUint32((this._o += 4) - 4, this._e)
                    }
                    getInt32() {
                        return this.view.getInt32((this._o += 4) - 4, this._e)
                    }
                    getFloat32() {
                        return this.view.getFloat32((this._o += 4) - 4, this._e)
                    }
                    getFloat64() {
                        return this.view.getFloat64((this._o += 8) - 8, this._e)
                    }
                    getStringUTF8() {
                        let t, e = "";
                        for (; 0 !== (t = this.view.getUint8(this._o++));) e += String.fromCharCode(t);
                        return decodeURIComponent(escape(e))
                    }
                }
                class v {
                    constructor(t) {
                        return this.writer = !0, this.tmpBuf = new DataView(new ArrayBuffer(8)), this._e = t, this.reset(), this
                    }
                    reset(t = this._e) {
                        this._e = t, this._b = [], this._o = 0
                    }
                    setUint8(t) {
                        return 0 <= t && t < 256 && this._b.push(t), this
                    }
                    setInt8(t) {
                        return -128 <= t && t < 128 && this._b.push(t), this
                    }
                    setUint16(t) {
                        return this.tmpBuf.setUint16(0, t, this._e), this._move(2), this
                    }
                    setInt16(t) {
                        return this.tmpBuf.setInt16(0, t, this._e), this._move(2), this
                    }
                    setUint32(t) {
                        return this.tmpBuf.setUint32(0, t, this._e), this._move(4), this
                    }
                    setInt32(t) {
                        return this.tmpBuf.setInt32(0, t, this._e), this._move(4), this
                    }
                    setFloat32(t) {
                        return this.tmpBuf.setFloat32(0, t, this._e), this._move(4), this
                    }
                    setFloat64(t) {
                        return this.tmpBuf.setFloat64(0, t, this._e), this._move(8), this
                    }
                    _move(t) {
                        for (let e = 0; e < t; e++) this._b.push(this.tmpBuf.getUint8(e))
                    }
                    setStringUTF8(t) {
                        var e = unescape(encodeURIComponent(t));
                        for (let t = 0, i = e.length; t < i; t++) this._b.push(e.charCodeAt(t));
                        return this._b.push(0), this
                    }
                    build() {
                        return new Uint8Array(this._b)
                    }
                }
                let S = {};
                let T = {
                    TOP: 1,
                    RIGHT: 2,
                    BOTTOM: 4,
                    LEFT: 8
                };
                let P = {
                    FFA: 0,
                    TDM: 1,
                    WAVES: 2,
                    LINE: 3,
                    MAZE: 4,
                    MMO: 5
                }
            },
            874(t, e, i) {
                i.d(e, {
                    Br: () => function(t, e = !1) {
                        return /^[aeiou]/i.test(t) ? (e ? "An" : "an") + " " + t : (e ? "A" : "a") + " " + t
                    },
                    FL: () => function(t, e) {
                        t -= e;
                        return Math.atan2(Math.sin(t), Math.cos(t))
                    },
                    Iv: () => c,
                    Tj: () => a,
                    UU: () => function(t) {
                        return Math.pow(t, 2.35) + Math.exp(t / 25)
                    },
                    ZL: () => function(t, e, i) {
                        let s = t % e / e,
                            a = Math.floor(t / e);
                        return Math.random() < s && a++, Math.random() < .082 && (a++, Math.random() < .023) && a++, Math.random() < .091 && a--, Math.random() < .074 && a--, Math.random() < .025 && a--, Math.min(i, Math.max(0, a))
                    },
                    jd: () => function(t, e) {
                        var i = Math.min(25, Math.min(t, e + 1)),
                            e = Math.max(0, i - 2);
                        if (i < e) return e;
                        let a = e,
                            n = Math.pow(.6375, i);
                        for (let t = e; t < i; t++) Math.random() < n && a++;
                        return a
                    },
                    nU: () => function(t, e, i) {
                        var s = (1 - i) * Math.cos(t) + i * Math.cos(e),
                            t = (1 - i) * Math.sin(t) + i * Math.sin(e);
                        return Math.atan2(t, s)
                    },
                    t1: () => function(t, e) {
                        var i = t.x - e.x,
                            t = t.y - e.y;
                        return i * i + t * t
                    }
                });
                let a = {
                    Ascension: "#7EEF6D",
                    Leviathan: "#FFE65D",
                    Primeval: "#455FCF",
                    Primordial: "#7633CB",
                    Zenith: "#C13328",
                    Raven: "#1ED2CB",
                    Exotic: "#ff2b75",
                    Ancient: "#2affa3",
                    Heavenly: "#494849",
                    Moksha: "#ff5500",
                    Divine: "#f4a6c8",
                    Supreme: "#8df5a5",
                    Omnipotent: "#520380",
                    Archangelic: "#f5f5f5",
                    Celestial: "#00bfff",
                    Cultist: "#f29a78",
                    Radical: "#101b50",
                    Ethereal: "#ee8cb5",
                    Galactic: "#830227",
                    Eternal: "#0cc151",
                    Artensic: "#a98bd6",
                    Voidshed: "#512078",
                    Fractured: "#c49a72",
                    Chaos: "#171717",
                    Catalyst: "#c26608",
                    "All-Knowing": "#4c3848",
                    account: "#7EEF6D",
                    absorb: "#895adc",
                    skillTree: "#dc5a5a",
                    inventory: "#5a9edb",
                    settings: "#C8C8C8",
                    crafting: "#DB9D5A",
                    mobGallery: "#DBD64A",
                    team1: "#00B2E1",
                    team2: "#F14E54",
                    white: "#FFFFFF",
                    peach: "#FFF0B7",
                    sponge: "#FFD09F",
                    cumWhite: "#ffffC9",
                    black: "#000000",
                    rosePink: "#FC93C5",
                    jellyPink: "#e3b8df",
                    irisPurple: "#CD75DE",
                    pollenGold: "#FEE86B",
                    peaGreen: "#8CC05B",
                    sandGold: "#DDC758",
                    grapePurple: "#C973D8",
                    leafGreen: "#3AB54A",
                    uraniumLime: "#66BB2A",
                    honeyGold: "#F5D230",
                    hornet: "#FED263",
                    lightningTeal: "#00FFFF",
                    rockGray: "#7B727C",
                    stingerBlack: "#222222",
                    lighterBlack: "#353535",
                    cactusGreen: "#39C660",
                    cactusLightGreen: "#75D68F",
                    bubbleGrey: "#B8B8B8",
                    playerYellow: "#FFE763",
                    scorpionBrown: "#C69A2D",
                    diepBlue: "#00BEFF",
                    diepSquare: "#ffe46b",
                    diepTriangle: "#fc7676",
                    diepPentagon: "#768cfc",
                    ladybugRed: "#EB4034",
                    evilLadybugRed: "#962921",
                    shinyLadybugGold: "#ebeb34",
                    hellMobColor: "#AA1C1D",
                    beeYellow: "#FFE763",
                    pincer: "#2a2a2a",
                    antHole: "#A8711E",
                    ants: "#555555",
                    fireAnt: "#a82a01",
                    termite: "#d3a35b",
                    wasp: "#c8803c",
                    jellyfish: "#EFEFEF",
                    spider: "#4f412e",
                    darkGreen: "#118240",
                    beetlePurple: "#915db0",
                    roach: "#9D4F23",
                    roachHead: "#6C3419",
                    sand: "#E1C85D",
                    jelly: "#D5B5D3",
                    jelly: "#D5B5D3",
                    orange: "#F1BC48",
                    starfish: "#c74a48",
                    book: "#c28043",
                    shrubGreen: "#0b7240",
                    crabBodyOrange: "#dc704b",
                    crabLimbBrown: "#4d2621",
                    stickBrown: "#6A4923",
                    defaultGray: "#718083",
                    gardenGreen: "#1EA660",
                    desertYellow: "#ECDCB8",
                    oceanBlue: "#6D96BE",
                    antHellBrown: "#8E603F",
                    hellRed: "#973332",
                    sewersGreen: "#676733",
                    darkForestGreen: "#2C5037",
                    halloweenOrange: "#CF5704",
                    holyAntHole: "#FFF0CC"
                };
                let c = (() => {
                    var t = new Date,
                        e = t.getMonth() + 1,
                        t = t.getDate();
                    return 10 === e && 31 <= t || 11 === e && t <= 7
                })()
            },
            58(t, e, i) {
                i.a(t, async (t, e) => {
                    try {
                        var s = i(111),
                            a = i(110),
                            n = i(446),
                            o = i(904),
                            r = i(830),
                            h = i(28),
                            l = i(874),
                            d = i(534);

                        function g() {
                            if (0 < s.A.mobTable?.length) return s.A.mobTable[Math.random() * s.A.mobTable.length | 0];
                            let t = 0;
                            for (; t++ < 100;) {
                                let t = Math.random() * n.ey.length | 0,
                                    e = n.ey[t].name.toLowerCase();
                                if (0 < n.ey[t].tiers[0].antHoleSpawns?.length && .9 < Math.random()) return t;
                                if (!((e.includes("ant") || e.includes("termite")) && .2 < Math.random())) {
                                    if (e.includes("demon") && .995 < Math.random()) return t;
                                    if (!n.ey[t].isSystem) return t
                                }
                            }
                            return 0
                        }
                        setInterval(() => {
                            let t = performance.now();
                            switch (s.A.spatialHash.clear(), s.A.viewsSpatialHash.clear(), d.A.configure(s.A.width, s.A.height), s.A.entities.forEach(t => t.update()), s.A.entities.forEach(t => {
                                    t._AABB && t.collide()
                                }), s.A.gamemode) {
                                case a.LX.FFA:
                                case a.LX.TDM:
                                    let t = s.A.width,
                                        e = 1024 + 256 * (s.A.clients.size - 1);
                                    t !== e && (s.A.width = s.A.height = e, s.A.maxMobs = 10 + 2 * (s.A.clients.size - 1), s.A.clients.forEach(t => t.sendRoom()));
                                    break;
                                case a.LX.WAVES:
                                    if (s.A.isWaves && s.A.livingMobCount <= 0) {
                                        s.A.currentWave++, s.A.maxMobs = Math.min(64, 6 + 2 * s.A.currentWave), s.A.width = s.A.height = Math.min(1024 + 81 * s.A.currentWave, Math.pow(128, 2)), s.A.clients.forEach(t => t.sendRoom());
                                        let t = (t => {
                                            var e = [];
                                            if (0 < s.A.mobTable?.length)
                                                for (let i = 0; i < t; i++) e.push(s.A.mobTable[Math.random() * s.A.mobTable.length | 0]);
                                            else {
                                                let i = !1,
                                                    a = 0,
                                                    o = 0;
                                                for (let s = 0; s < t; s++)
                                                    for (;;) {
                                                        if (.925 < Math.random() && o < 3) {
                                                            o++, e.push(-1);
                                                            break
                                                        }
                                                        let s = Math.random() * n.ey.length | 0,
                                                            r = n.ey[s].name.toLowerCase();
                                                        if (!n.ey[s].isSystem) {
                                                            if (0 < n.ey[s].tiers[0].antHoleSpawns?.length) {
                                                                if (i) continue;
                                                                i = !0
                                                            } else if (r.includes("ant") || r.includes("termite") || r.includes("system")) continue;
                                                            if (!(r.includes("queen") && r.includes("egg") || (r.includes("shiny") || r.includes("angelic")) && .01 < Math.random())) {
                                                                if (r.includes("demon")) {
                                                                    if (a >= .125 * t) continue;
                                                                    a++
                                                                }
                                                                e.push(s);
                                                                break
                                                            }
                                                        }
                                                    }
                                            }
                                            return e
                                        })(s.A.maxMobs);
                                        for (let e = 0; e < s.A.maxMobs; e++) {
                                            var i; - 1 === t[e] ? new o.cS(s.A.random(), Math.max(0, l.ZL(s.A.currentWave, 4.83 * Math.pow(1.012, s.A.currentWave), n.cK.length - 1)), s.A.currentWave) : ((i = new o.Bw(s.A.random())).define(n.ey[t[e]], l.ZL(s.A.currentWave, 4.83 * Math.pow(1.012, s.A.currentWave), n.cK.length - 1)), s.A.aliveMobs.push(i))
                                        }
                                    }
                                    break;
                                case a.LX.LINE: {
                                    let t = s.A.width,
                                        e = s.A.height;
                                    s.A.width = 16384, s.A.height = 4096, s.A.maxMobs = 10 + 2 * (s.A.clients.size - 1), t === s.A.width && e === s.A.height || s.A.clients.forEach(t => t.sendRoom())
                                }
                                break;
                                case a.LX.MAZE:
                                    s.A.maxMobs = s.A.biome === a.VC.ANT_HELL ? 32 + 12 * s.A.clients.size : 24 + 6 * s.A.clients.size
                            }
                            if (!s.A.isWaves && s.A.livingMobCount < s.A.maxMobs && .9 < Math.random() && s.A.gamemode !== a.LX.MMO)
                                if (s.A.gamemode === a.LX.MAZE) {
                                    let t = n.ey[g()],
                                        e = s.A.spawnNearPlayer(t);
                                    if (void 0 !== e.tile?.spawn) {
                                        let i = s.A.mapData.mobSpawners.find(t => {
                                            t.id, e.tile
                                        });
                                        if (i && i.availableMobs.length) {
                                            let s = i.availableMobs[i.availableMobs.length * Math.random() | 0];
                                            t = n.ey[s[0]], !0 !== s[1] && (e.rarity = Math.min(s[1], i.maxRarity))
                                        }
                                    }
                                    new o.Bw(e.position).define(t, e.rarity), e.rarity >= s.A.announceRarity && -1 < s.A.announceRarity && (n.cK[e.rarity] ? s.A.clients.forEach(i => i.systemMessage(l.Br(n.cK[e.rarity].name, !0) + " " + t.name + " has spawned!", n.cK[e.rarity].color)) : console.error("Rarity returns undefined: " + e.rarity))
                                } else if (s.A.isLineMap) {
                                let t = n.ey[g()],
                                    e = s.A.lineMapMobSpawn(t);
                                new o.Bw(e.position).define(t, e.rarity)
                            } else new o.Bw(s.A.random()).define(n.ey[g()], o.Bw.TEMPORARY_RANDOM_RARITY());
                            s.A.lag.totalTime += performance.now() - t, s.A.lag.ticks++
                        }, 1e3 / 22.5);
                        let p = 0;
                        switch (setInterval(() => {
                                s.A.lag.mspt = s.A.lag.totalTime / Math.max(1, s.A.lag.ticks), s.A.lag.fps = s.A.lag.ticks, s.A.lag.totalTime = 0, s.A.lag.ticks = 0, r.A.isSandbox || ++p
                            }, 1e3), setInterval(() => {
                                s.A.drops.forEach(t => t.update()), s.A.lightning.forEach(t => t.update())
                            }, 256), setInterval(() => s.A.clients.forEach(t => t.worldUpdate()), 40), s.A.router = new r.A, globalThis.environmentName) {
                            case "browser":
                                self.onmessage = async ({
                                    data: t
                                }) => {
                                    switch (t[0]) {
                                        case 0:
                                            s.A.router.addClient(h.PW(t, 1), h.I7(t, 4), t[3]);
                                            break;
                                        case 1:
                                            s.A.router.pipeMessage(h.PW(t, 1), new DataView(t.buffer, t.byteOffset + 3, t.byteLength - 3));
                                            break;
                                        case 2:
                                            s.A.router.removeClient(h.PW(t, 1));
                                            break;
                                        case "start":
                                            s.A.router.begin(t), t[2] && new y
                                    }
                                }, s.A.router.postMessage = t => self.postMessage(t);
                                break;
                            case "node":
                                throw new Error("Node environment not supported");
                            case "bun": {
                                "true" !== Bun.env.ENV_DONE && (await Bun.write("./.env", ["ENV_DONE=false", "ROUTING_SERVER=https://routing.supercord.dev", "GAME_NAME=dedicated lobby", "MODDED=false", "GAMEMODE=maze", "SECRET=" + Array.from(crypto.getRandomValues(new Uint8Array(24))).map(t => t.toString(16).padStart(2, "0")).join(""), "ADMIN_KEYS=devkey,devkey2", "BIOME=0", "HOST=dedicated.floof.supercord.dev", "PORT=3005", "TLS_DIRECTORY=false"].join("\n")), console.warn("Please fill out the .env file with the correct values. Set ENV_DONE to 'true' when done."), process.exit()), "true" !== Bun.env.MODDED && "false" !== Bun.env.MODDED && (console.error("MODDED must be 'true' or 'false'"), process.exit()), ["ffa", "tdm", "waves", "line", "maze", "mmo"].includes(Bun.env.GAMEMODE) || (console.error("GAMEMODE must be 'ffa', 'tdm', 'waves', 'line', 'maze', or 'mmo'"), process.exit()), /^[0-9a-f]{48}$/i.test(Bun.env.SECRET) || (console.error("SECRET must be a 48 character hex string"), process.exit()), Bun.env.ADMIN_KEYS.split(",").every(t => "string" == typeof t) || (console.error("ADMIN_KEYS must be a comma separated list of strings"), process.exit()), -1 == Bun.env.BIOME && (console.log("BIOME is set to -1, selecting random biome"), Bun.env.BIOME = l.Iv ? a.VC.HALLOWEEN : 8 * Math.random() | 0);
                                let f = Bun.env.ADMIN_KEYS.split(",").filter(t => 3 < t.length),
                                    A = 1,
                                    b = new Map,
                                    w = new Map,
                                    v = Bun.serve({
                                        async fetch(t) {
                                            var s, e = t.headers.get("cookie"),
                                                e = await fetch("undefined/api/user/id", {
                                                    headers: {
                                                        cookie: e
                                                    }
                                                }).then(t => t.json());
                                            return !e?.error && (s = v.requestIP(t))?.address ? v.upgrade(t, {
                                                data: {
                                                    socketID: A++,
                                                    searchParams: new URLSearchParams(t.url.split("?").slice(1).join("?")),
                                                    begin: performance.now(),
                                                    ip: s.address,
                                                    userId: e
                                                }
                                            }) ? void 0 : new Response("Hello world") : new Response(":(")
                                        },
                                        websocket: {
                                            perMessageDeflate: !0,
                                            async open(t) {
                                                t.binaryType = "arraybuffer";
                                                var e = s.A.router.addClient(t.data.socketID, t.data.userId, f.includes(t.data.searchParams.get("clientKey")));
                                                if (e) {
                                                    b.set(t.data.socketID, t);
                                                    var i = (w.get(t.data.ip) ?? 0) + 1;
                                                    if (100 < i) return e.kick("Too many connections from this IP");
                                                    w.set(t.data.ip, i)
                                                } else t.close(4001, "Rejected")
                                            },
                                            close(t) {
                                                s.A.router.removeClient(t.data.socketID), b.delete(t.data.socketID), E.readyState === WebSocket.OPEN && t.data.searchParams.has("analytics") && E.send(new Uint8Array([a.jU.ANALYTICS_DATA, ...h._O(t.data.searchParams.get("analytics")), ...h._O((performance.now() - t.data.begin).toFixed(2))]));
                                                var e = (w.get(t.data.ip) ?? 0) - 1;
                                                e <= 0 ? w.delete(t.data.ip) : w.set(t.data.ip, e)
                                            },
                                            message(t, e) {
                                                "string" != typeof e && s.A.router.pipeMessage(t.data.socketID, new DataView(e))
                                            }
                                        },
                                        port: +Bun.env.DEDICATED_LOBBY_PORT,
                                        tls: "false" !== Bun.env.TLS_DIRECTORY ? {
                                            key: Bun.file(Bun.env.TLS_DIRECTORY + "/privkey.pem"),
                                            cert: Bun.file(Bun.env.TLS_DIRECTORY + "/fullchain.pem")
                                        } : void 0
                                    }),
                                    M = -Math.floor((new Date).getTimezoneOffset() / 60),
                                    E = new WebSocket(`${Bun.env.ROUTING_SERVER.replace("http","ws")}/ws/lobby?gameName=${Bun.env.GAME_NAME}&isModded=${"true"==Bun.env.MODDED?"yes":"no"}&gamemode=${Bun.env.GAMEMODE}&secretKey=${Bun.env.SECRET}&isPrivate=no&biome=${Bun.env.BIOME}&directConnect=${Bun.env.HOST},${M}&analytics=` + ANALYTICS_DATA, {
                                        origin: Bun.env.HOST,
                                        headers: {
                                            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0.0.0 Safari/537.36"
                                        }
                                    }),
                                    D = (E.binaryType = "arraybuffer", []);
                                E.onopen = () => {
                                    console.log("Connected to server"), s.A.router.begin(["start", Bun.env.GAMEMODE, "true" == Bun.env.MODDED, crypto.randomUUID(), +Bun.env.BIOME, "true" == Bun.env.CRAFTING]), E.onmessage = t => {
                                        t = new Uint8Array(t.data);
                                        if (255 === t[0]) {
                                            if (1 !== t[1]) throw new Error("Request rejected by server");
                                            console.log("Lobby Verified", (new TextDecoder).decode(t.slice(2, -1)))
                                        }
                                    }, D.forEach(t => t())
                                }, E.onclose = () => {
                                    console.log("Disconnected from server"), s.A.clients.forEach(t => t.kick("Connection to lobby server lost")), setTimeout(() => process.exit(), 1e3)
                                }, s.A.router.postMessage = t => {
                                    switch (t[0]) {
                                        case a.jU.PIPE_PACKET:
                                            var e = b.get(h.PW(t, 1));
                                            null != e && e.readyState === WebSocket.OPEN && e.send(t.slice(3));
                                            break;
                                        case a.jU.CLOSE_CLIENT:
                                            b.get(h.PW(t, 1))?.close();
                                            break;
                                        default:
                                            E.readyState === WebSocket.OPEN ? (E.send(t), console.log("Lobby ready state: " + E.readyState)) : (console.log("Lobby ready state: Closed."), D.push(() => E.send(t)))
                                    }
                                }
                            }
                            break;
                            default:
                                throw new Error("Invalid environment")
                        }
                        let u = !1;

                        function m() {
                            s.A.router.postMessage(new Uint8Array([2, ...h._O(JSON.stringify(a.Gf(n.cK, n.GJ, n.ey)))])), u && setTimeout(() => s.A.clients.forEach(t => t.talk(a.de.UPDATE_ASSETS)), 250), u = !0
                        }
                        m();
                        class y {
                            static TRANSFERRABLE_TYPES = {
                                PetalConfig: 0,
                                MobConfig: 1
                            };
                            static assignTransferrableType(t, e) {
                                let i;
                                if (e === y.TRANSFERRABLE_TYPES.PetalConfig) {
                                    i = Object.assign(new n.lm("", 0, 0, 0), structuredClone(t));
                                    for (let e in t) {
                                        var s = structuredClone(t[e]);
                                        switch (e) {
                                            case "drawing":
                                                i.drawing = Object.assign(new a.H1, s);
                                                break;
                                            case "tiers":
                                                for (let t = 0; t < s.length; t++) i.tiers[t] = Object.assign(new a.z(0, 0, 0), s[t])
                                        }
                                    }
                                }
                                return i
                            }
                            #e = null;
                            constructor() {
                                this.#e = new BroadcastChannel("floofModdingAPI"), this.#e.onmessage = t => this.parseModdingAPICommand(t.data)
                            }
                            floofModdingResponse(t, e, i, s = null, a = null) {
                                this.#e.postMessage([t, {
                                    ok: e,
                                    message: i,
                                    data: s
                                }, a])
                            }
                            validateArg(t, e, i, s, a) {
                                return typeof i !== s ? (this.floofModdingResponse(t, !1, `Argument ${e} must be of type ` + s), !1) : !a || !(i < a[0] || i > a[1]) || (this.floofModdingResponse(t, !1, `Argument ${e} must be between ${a[0]} and ` + a[1]), !1)
                            }
                            parseModdingAPICommand(t) {
                                let [e, i, ...r] = t;
                                switch (i) {
                                    case "spawnMob": {
                                        if (2 !== r.length) return void this.floofModdingResponse(e, !1, "spawnMob(index, rarity) requires 2 arguments!");
                                        if (!this.validateArg(e, "index", r[0], "number", [0, n.ey.length - 1]) || !this.validateArg(e, "rarity", r[1], "number", [0, n.cK.length - 1])) return;
                                        let t = new o.Bw(s.A.random());
                                        t.define(n.ey[r[0]], r[1]), this.floofModdingResponse(e, !0, "Mob spawned successfully", {
                                            id: t.id,
                                            index: t.index,
                                            rarity: t.rarity,
                                            indexName: n.ey[t.index].name,
                                            rarityName: n.cK[t.rarity].name,
                                            position: {
                                                x: t.x,
                                                y: t.y
                                            }
                                        }), s.A.isWaves && (s.A.aliveMobs.push(t), s.A.maxMobs++)
                                    }
                                    break;
                                    case "setRoomInfo":
                                        if (r.length < 1 || 5 < r.length) this.floofModdingResponse(e, !1, "setRoomInfo(dynamic, width*, height*, mobCount*, currentWave*) requires 1 argument, has 4 extra optional arguments!");
                                        else if (this.validateArg(e, "dynamic", r[0], "boolean")) {
                                            if (!0 === r[0]) {
                                                if (1 !== r.length) return void this.floofModdingResponse(e, !1, "setRoomInfo(true) requires no extra arguments!")
                                            } else if (!(this.validateArg(e, "width", r[1], "number", [256, 131072]) && this.validateArg(e, "height", r[2], "number", [256, 131072]) && this.validateArg(e, "mobCount", r[3], "number", [0, 4096]) && this.validateArg(e, "currentWave", r[4], "number", [0, 4096]))) return;
                                            s.A.dynamicRoom = r[0], s.A.dynamicRoom || (s.A.width = r[1], s.A.height = r[2], s.A.maxMobs = r[3], s.A.currentWave = r[4] - 1, s.A.livingMobCount = 0), s.A.clients.forEach(t => t.sendRoom()), this.floofModdingResponse(e, !0, "Room info set successfully", {
                                                dynamic: s.A.dynamicRoom,
                                                width: s.A.width,
                                                height: s.A.height,
                                                mobCount: s.A.maxMobs,
                                                wave: s.A.currentWave
                                            })
                                        }
                                        break;
                                    case "getRoomInfo":
                                        0 !== r.length ? this.floofModdingResponse(e, !1, "getRoomInfo() requires 0 arguments!") : this.floofModdingResponse(e, !0, "Room info fetched successfully", {
                                            dynamic: s.A.dynamicRoom,
                                            width: s.A.width,
                                            height: s.A.height,
                                            mobCount: s.A.maxMobs,
                                            wave: s.A.wave
                                        });
                                        break;
                                    case "getPlayers":
                                        if (0 !== r.length) this.floofModdingResponse(e, !1, "getPlayers() requires 0 arguments!");
                                        else {
                                            let t = [];
                                            s.A.clients.forEach(e => {
                                                t.push({
                                                    clientID: e.id,
                                                    username: e.username,
                                                    slots: {
                                                        primary: e.slots.map(t => ({
                                                            index: t.id,
                                                            rarity: t.rarity,
                                                            indexName: n.GJ[t.id].name,
                                                            rarityName: n.cK[t.rarity].name
                                                        })),
                                                        secondary: e.secondarySlots.map(t => t ? {
                                                            index: t.id,
                                                            rarity: t.rarity,
                                                            indexName: n.GJ[t.id].name,
                                                            rarityName: n.cK[t.rarity].name
                                                        } : null),
                                                        highestRarity: e.highestRarity
                                                    },
                                                    level: {
                                                        xp: Math.round(e.xp),
                                                        level: e.level,
                                                        progress: +e.levelProgress.toFixed(4)
                                                    },
                                                    body: e.body ? {
                                                        id: e.body.id,
                                                        position: {
                                                            x: e.body.x,
                                                            y: e.body.y
                                                        }
                                                    } : null
                                                })
                                            }), this.floofModdingResponse(e, !0, "Players fetched successfully", t)
                                        }
                                        break;
                                    case "getMobs":
                                        if (0 !== r.length) this.floofModdingResponse(e, !1, "getMobs() requires 0 arguments!");
                                        else {
                                            let h = [];
                                            s.A.entities.forEach(t => {
                                                t.type === a.wv.MOB && h.push({
                                                    id: t.id,
                                                    index: t.index,
                                                    rarity: t.rarity,
                                                    indexName: n.ey[t.index].name,
                                                    rarityName: n.cK[t.rarity].name,
                                                    position: {
                                                        x: t.x,
                                                        y: t.y
                                                    }
                                                })
                                            }), this.floofModdingResponse(e, !0, "Mobs fetched successfully", h)
                                        }
                                        break;
                                    case "getPetalInfo":
                                        1 !== r.length ? this.floofModdingResponse(e, !1, "getPetalInfo(index) requires 1 argument!") : this.validateArg(e, "index", r[0], "number", [0, n.GJ.length - 1]) && this.floofModdingResponse(e, !0, "Petal info fetched successfully", n.GJ[r[0]], y.TRANSFERRABLE_TYPES.PetalConfig);
                                        break;
                                    case "createCustomPetal": {
                                        if (1 !== r.length) return void this.floofModdingResponse(e, !1, "createCustomPetal(options) requires 1 argument!");
                                        let t = r[0];
                                        t.drawing && (t.drawing = a.H1.fromString(t.drawing)), t.id = n.GJ.length, n.GJ.push(y.assignTransferrableType(t, y.TRANSFERRABLE_TYPES.PetalConfig)), m(), this.floofModdingResponse(e, !0, "Custom petal created successfully", t, y.TRANSFERRABLE_TYPES.PetalConfig)
                                    }
                                    break;
                                    case "editPetal": {
                                        if (1 !== r.length) return void this.floofModdingResponse(e, !1, "editPetal(options) requires 1 argument!");
                                        if (null == n.GJ[r[0].id]) return void this.floofModdingResponse(e, !1, "Petal does not exist");
                                        let t = r[0];
                                        t.drawing && (t.drawing = a.H1.fromString(t.drawing)), n.GJ[t.id] = y.assignTransferrableType(t, y.TRANSFERRABLE_TYPES.PetalConfig), m(), s.A.entities.forEach(e => {
                                            e.type === a.wv.PLAYER && e.petalSlots.forEach(e => {
                                                e.config.id === t.id && (e.destroy(), e.define(n.GJ[t.id], e.rarity))
                                            })
                                        }), this.floofModdingResponse(e, !0, "Petal edited successfully", t, y.TRANSFERRABLE_TYPES.PetalConfig)
                                    }
                                    break;
                                    case "setSlot": {
                                        if (4 !== r.length) return void this.floofModdingResponse(e, !1, "setSlot(clientID, slotID, index, rarity) requires 4 arguments!");
                                        if (!(this.validateArg(e, "clientID", r[0], "number") && this.validateArg(e, "slotID", r[1], "number") && this.validateArg(e, "index", r[2], "number", [0, n.GJ.length - 1]) && this.validateArg(e, "rarity", r[3], "number", [0, n.cK.length - 1]))) return;
                                        let t = s.A.clients.get(r[0]);
                                        if (!t) return void this.floofModdingResponse(e, !1, "Client not found. Try to fetch the players and find the client ID you need");
                                        if (!t.body) return void this.floofModdingResponse(e, !1, "Client does not have a body");
                                        if (r[1] < 0 || r[1] >= t.body.petalSlots.length) return void this.floofModdingResponse(e, !1, `Slot ${r[1]} does not exist`);
                                        t.slots[r[1]].id = r[2], t.slots[r[1]].rarity = r[3], t.body.setSlot(r[1], r[2], r[3]), this.floofModdingResponse(e, !0, "Slot set successfully", {
                                            clientID: t.id,
                                            slotIndex: r[1],
                                            petalIndex: r[2],
                                            rarity: r[3],
                                            indexName: n.GJ[r[2]].name,
                                            rarityName: n.cK[r[3]].name
                                        })
                                    }
                                    break;
                                    case "deletePetal":
                                        if (1 !== r.length) this.floofModdingResponse(e, !1, "deletePetal(index) requires 1 argument!");
                                        else if (this.validateArg(e, "index", r[0], "number", [0, n.GJ.length - 1])) {
                                            r[0] < n.vx ? n.GJ[r[0]] = new n.lm("Deleted Petal", 0, 0, 0) : n.GJ.splice(r[0], 1);
                                            for (let t = 0; t < n.GJ.length; t++) n.GJ[t].id = t;
                                            n.lm.idAccumulator = n.GJ.length, s.A.entities.forEach(t => {
                                                t.type === a.wv.PLAYER && t.petalSlots.forEach(t => {
                                                    t.config.id === r[0] && (t.destroy(), t.define(n.GJ[0], t.rarity))
                                                })
                                            }), m(), this.floofModdingResponse(e, !0, "Petal deleted successfully", {
                                                index: r[0]
                                            })
                                        }
                                        break;
                                    case "setSlotAmount": {
                                        if (2 !== r.length) return void this.floofModdingResponse(e, !1, "setSlotAmount(clientID, amount) requires 2 arguments!");
                                        if (!this.validateArg(e, "clientID", r[0], "number") || !this.validateArg(e, "amount", r[1], "number", [1, 10])) return;
                                        let t = s.A.clients.get(r[0]);
                                        if (!t) return void this.floofModdingResponse(e, !1, "Client not found. Try to fetch the players and find the client ID you need");
                                        if (!t.body) return void this.floofModdingResponse(e, !1, "Client does not have a body");
                                        t.body.initSlots(r[1]), this.floofModdingResponse(e, !0, "Slot amount set successfully", {
                                            clientID: t.id,
                                            body: {
                                                id: t.body.id,
                                                slots: t.body.petalSlots.map(t => ({
                                                    index: t.index,
                                                    rarity: t.rarity,
                                                    indexName: n.GJ[t.index].name,
                                                    rarityName: n.cK[t.rarity].name
                                                })),
                                                position: {
                                                    x: t.body.x,
                                                    y: t.body.y
                                                }
                                            }
                                        })
                                    }
                                    break;
                                    case "spawnAIPlayer": {
                                        if (2 !== r.length) return void this.floofModdingResponse(e, !1, "spawnAIPlayer(rarity, level) requires 2 arguments!");
                                        if (!this.validateArg(e, "rarity", r[0], "number", [0, n.cK.length - 1]) || !this.validateArg(e, "amount", r[1] - 1, "number", [1, 999])) return;
                                        let t = new o.cS(s.A.random(), r[0], r[1] - 1);
                                        this.floofModdingResponse(e, !0, "AI Flower spawned successfully", {
                                            id: t.id,
                                            level: t.client.level,
                                            highestRarity: t.client.highestRarity,
                                            position: {
                                                x: t.x,
                                                y: t.y
                                            }
                                        })
                                    }
                                    default:
                                        this.floofModdingResponse(e, !1, `Function ${i} does not exist!`)
                                }
                            }
                        }
                        e()
                    } catch (S) {
                        e(S)
                    }
                }, 1)
            },
            904(t, e, i) {
                i.d(e, {
                    cS: () => f,
                    Bw: () => A,
                    ai: () => m,
                    M_: () => E
                });
                var s = i(110),
                    a = i(874),
                    n = i(446),
                    o = i(111);
                class r {
                    constructor(t = 0, e = 0) {
                        this.x = t, this.y = e
                    }
                    get magnitude() {
                        return Math.sqrt(this.x * this.x + this.y * this.y)
                    }
                    get angle() {
                        return Math.atan2(this.y, this.x)
                    }
                    multiply(t) {
                        return this.x *= t, this.y *= t, this
                    }
                    divide(t) {
                        return this.x /= t, this.y /= t, this
                    }
                    add(t) {
                        return this.x += t.x, this.y += t.y, this
                    }
                    subtract(t) {
                        return this.x -= t.x, this.y -= t.y, this
                    }
                    normalize() {
                        return this.divide(Math.max(1e-4, this.magnitude))
                    }
                    addDirection(t, e) {
                        return this.x += e * Math.cos(t), this.y += e * Math.sin(t), this
                    }
                    zero() {
                        return this.x = 0, this.y = 0, this
                    }
                }
                var h = i(984);
                let l = new n.lm("Empty", 0, 0, 0);
                n.lm.idAccumulator--, l.id = 255, l.tiers.forEach(t => {
                    t.count = 0
                });
                class d {
                    constructor(t) {
                        this.health = t, this.maxHealth = t, this.lastDamaged = 0, this.damageReduction = 0, this.invulnerable = !1, this.onDamage = null, this.shield = 0
                    }
                    set(t, e = !0) {
                        this.health = t * (e ? this.ratio : 1), this.maxHealth = t, this.shield = Math.min(this.shield, this.maxHealth)
                    }
                    damage(t) {
                        if (this.invulnerable) return 0;
                        let e = 0;
                        return 0 < this.shield && (e = Math.min(this.shield, t), this.shield -= e), this.shield <= 0 && (t = Math.max(0, Math.min(this.health, t - e - (t - e) * Math.min(.75, this.damageReduction))), this.health = this.health - t, e += t), this.lastDamaged = Date.now(), this.onDamage && this.onDamage(e), e
                    }
                    deteriorateShield() {
                        this.shield = Math.max(0, this.shield - .015 * this.maxHealth / 23)
                    }
                    get ratio() {
                        return Math.max(0, this.health) / this.maxHealth
                    }
                    get shieldRatio() {
                        return Math.max(0, this.shield) / this.maxHealth
                    }
                    get isDead() {
                        return this.health <= 0
                    }
                }
                class c {
                    constructor(t, e) {
                        this.player = t, this.index = e, this.rarity = 0, this.petals = [], this.cooldowns = [], this.boundMobs = [], this.config = null, this.amount = 1, this.clumps = !1
                    }
                    get displayRatio() {
                        return 0 === this.amount || this.config.wearable ? 1 : this.petals.every(t => t && 0 < t.health.ratio) ? this.petals.reduce((t, e) => t + e.health.ratio, 0) / this.amount : Math.max(...this.cooldowns) / Math.max(1, this.cooldownTime)
                    }
                    define(t, e = 0) {
                        this.config = t, this.amount = this.config.tiers[e].count, this.clumps = this.config.tiers[e].clumps && 1 < this.amount, this.petals = new Array(this.amount).fill(null), this.cooldowns = new Array(this.amount).fill(0), this.boundMobs = new Array(this.amount).fill(null).map(() => []), this.player.health.set(Math.max(1e-10, this.player.health.maxHealth + this.config.tiers[e].extraHealth)), this.player.health.damageReduction += this.config.tiers[e].damageReduction, this.player.size += this.config.tiers[e].extraSize, this.player.speed *= this.config.tiers[e].speedMultiplier, this.rarity = e, 0 < this.config.wearable && (this.player.wearing[this.config.wearable] ??= 0, this.player.wearing[this.config.wearable]++, 0 < this.config.tiers[this.rarity].damageReflection?.reflection) && 1 === this.player.wearing[this.config.wearable] && (this.player.damageReflection.reflection += this.config.tiers[this.rarity].damageReflection.reflection, this.player.damageReflection.cap += this.config.tiers[this.rarity].damageReflection.cap), this.config.tiers[this.rarity].extraVision && (this.player.extraVision += this.config.tiers[this.rarity].extraVision), this.config.tiers[this.rarity].absorbsDamage && this.player.absorbStacks.set(this.index, new g(this.config.tiers[this.rarity].absorbsDamage.maxDamage, this.config.tiers[this.rarity].absorbsDamage.period)), this.config.attractsAggro && (this.player.aggroLevel += this.rarity), this.player.client && (this.player.client.camera.lightingBoost += this.config.extraLighting)
                    }
                    destroy() {
                        if (this.petals.forEach(t => t?.destroy()), this.player.health.set(this.player.health.maxHealth - this.config.tiers[this.rarity].extraHealth), this.player.health.damageReduction -= this.config.tiers[this.rarity].damageReduction, this.player.size -= this.config.tiers[this.rarity].extraSize, this.player.speed /= this.config.tiers[this.rarity].speedMultiplier, this.cooldowns = new Array(this.amount).fill(-100), this.boundMobs.forEach(t => {
                                t.forEach(t => {
                                    t.segmentBodies && t.segmentBodies.forEach(t => {
                                        t.destroy()
                                    }), t.destroy()
                                })
                            }), 0 < this.config.wearable && (this.player.wearing[this.config.wearable]--, 0 < this.config.tiers[this.rarity].damageReflection?.reflection) && 0 === this.player.wearing[this.config.wearable] && (this.player.damageReflection.reflection -= this.config.tiers[this.rarity].damageReflection.reflection, this.player.damageReflection.cap -= this.config.tiers[this.rarity].damageReflection.cap), this.config.tiers[this.rarity].extraVision && (this.player.extraVision -= this.config.tiers[this.rarity].extraVision), this.config.tiers[this.rarity].absorbsDamage) {
                            let t = 0;
                            this.player.absorbStacks.forEach(e => {
                                e.stacks.forEach(e => {
                                    t += e.damagePerTick * e.remainingTicks
                                })
                            }), this.player.health.damage(t), this.player.absorbStacks.delete(this.index)
                        }
                        this.config.attractsAggro && (this.player.aggroLevel -= this.rarity), this.player.client && (this.player.client.camera.lightingBoost -= this.config.extraLighting)
                    }
                    get cooldownTime() {
                        return this.config.tiers[this.rarity].revive?.cooldown ?? this.config.cooldown
                    }
                    get radianSlots() {
                        return this.clumps ? 1 : this.amount
                    }
                    update(t, e, i) {
                        let r = this.player.size + 52.5 * (this.config.huddles ? .65 : i),
                            h = 1;
                        for (let t of this.player.petalSlots) "Golden Leaf" === t?.config?.name && (h *= 1 / (1 - t.config.tiers[t.rarity].reloadReduction / 100));
                        !0 === this.config.wingMovement && this.player.attack && (r += (1 + Math.sin(performance.now() / 125 + this.index)) * (4 * this.player.size));
                        for (let i = 0; i < this.amount; i++) {
                            let l = this.petals[i];
                            if (l) {
                                if (0 !== this.config.tiers[this.rarity].constantHeal && this.player.health.ratio <= this.config.healWhenUnder && 0 < this.player.health.ratio && (!this.config.healsInDefense || !this.player.attack && this.player.defend) && (this.player.health.health = Math.min(this.player.health.maxHealth, this.player.health.health + this.config.tiers[this.rarity].constantHeal)), this.config.healSpit && (l.range--, l.range <= 0) && (l.range = this.config.healSpit.cooldown, o.A.spatialHash.retrieve({
                                        _AABB: {
                                            x1: this.player.x - this.config.healSpit.range,
                                            y1: this.player.y - this.config.healSpit.range,
                                            x2: this.player.x + this.config.healSpit.range,
                                            y2: this.player.y + this.config.healSpit.range
                                        }
                                    }).forEach(t => {
                                        t.parent.id !== this.player.id || t.type !== s.wv.PLAYER || 1 <= t.health.ratio || (t.health.health = Math.min(t.health.maxHealth, t.health.health + this.config.healSpit.heal * Math.pow(s.z.HEALTH_SCALE, this.rarity)))
                                    })), this.config.tiers[this.rarity].pentagramAbility && (l.range--, l.range <= 0)) {
                                    let t = this.config.tiers[this.rarity].pentagramAbility,
                                        e = (l.range = t.cooldown, l.findTarget(t.range, !0));
                                    e && new w(this.player, e, 25 * Math.pow(this.rarity + 1, 1.15), 1e3, this.rarity).define(t.damage, t.poison.damage, t.poison.duration, t.speedDebuff.multiplier, t.speedDebuff.duration)
                                }
                                if (-1 < this.config.shootsOut && (l.range -= 3, l.range <= 0) && (this.player.attack || this.player.defend)) {
                                    let t = new u(this.player, -1, -1),
                                        e = (t.x = l.x, t.y = l.y, t.index = this.config.shootsOut, n.GJ[this.config.shootsOut]),
                                        i = e.tiers[this.rarity],
                                        s = (t.rarity = this.rarity, t.size = e.sizeRatio * Math.pow(1.3, this.rarity), t.health.set(i.health), t.damage = i.damage, t.speed = 0, t.spinSpeed = 0, t.launched = !0, t.range = 100, t.nullCollision = !0, t.ignoreWalls = e.ignoreWalls, i.poison && (t.poison.toApply.damage = i.poison.damage, t.poison.toApply.timer = i.poison.duration), e.enemySpeedDebuff && (t.speedDebuff.toApply.multiplier = e.enemySpeedDebuff.speedMultiplier, t.speedDebuff.toApply.timer = e.enemySpeedDebuff.duration), Math.atan2(l.y - this.player.y, l.x - this.player.x));
                                    t.velocity.x = Math.cos(s) * (this.player.attack ? 25 : 5), t.velocity.y = Math.sin(s) * (this.player.attack ? 25 : 5), l.health.health = 0
                                }
                                if (this.config.tiers[this.rarity].healing) {
                                    let t = [],
                                        e = (o.A.spatialHash.retrieve({
                                            _AABB: {
                                                x1: this.player.x - 150,
                                                y1: this.player.y - 150,
                                                x2: this.player.x + 150,
                                                y2: this.player.y + 150
                                            }
                                        }).forEach(e => {
                                            e.type !== s.wv.MOB && e.type !== s.wv.PETAL && e.team === this.player.team && t.push(e)
                                        }), null);
                                    if (this.player.health.ratio < 1) e = this.player;
                                    else {
                                        let i = t.filter(t => t !== this.player && t.health?.ratio < 1);
                                        0 < i.length && (e = i.sort((t, e) => a.t1(l, t) - a.t1(l, e))[0])
                                    }
                                    if (e) {
                                        if (l.range--, l.moveAngle = Math.atan2(e.y - l.y, e.x - l.x), l.range <= 0) {
                                            a.t1(l, e) < e.size && (e.health.health = Math.min(e.health.maxHealth, e.health.health + this.config.tiers[this.rarity].healing), l.destroy());
                                            continue
                                        }
                                    } else l.range = 22.5
                                }
                                if (0 < this.config.tiers[this.rarity].shield) {
                                    let t = [],
                                        e = (o.A.spatialHash.retrieve({
                                            _AABB: {
                                                x1: this.player.x - 150,
                                                y1: this.player.y - 150,
                                                x2: this.player.x + 150,
                                                y2: this.player.y + 150
                                            }
                                        }).forEach(e => {
                                            e.type !== s.wv.MOB && e.type !== s.wv.PETAL && e.team === this.player.team && t.push(e)
                                        }), null);
                                    if (this.player.health.shieldRatio < .95) e = this.player;
                                    else {
                                        let i = t.filter(t => t !== this.player && t.health?.shieldRatio < .95);
                                        0 < i.length && (e = i.sort((t, e) => a.t1(l, t) - a.t1(l, e))[0])
                                    }
                                    if (e) {
                                        if (l.range--, l.moveAngle = Math.atan2(e.y - l.y, e.x - l.x), l.range <= 0) {
                                            a.t1(l, e) < e.size && (e.health.shield = Math.min(e.health.maxHealth, e.health.shield + this.config.tiers[this.rarity].shield), l.destroy());
                                            continue
                                        }
                                    } else l.range = 22.5
                                }
                                if (!l.launched) {
                                    let s = 0,
                                        a = 0;
                                    if (this.clumps) {
                                        let n = e / t * Math.PI * 2 + this.player.petalRotation,
                                            o = this.player.x + Math.cos(n) * r,
                                            h = this.player.y + Math.sin(n) * r,
                                            d = i / this.amount * Math.PI * 2 - this.player.petalRotation,
                                            c = 2.5 * l.size;
                                        2 === this.config.wingMovement && (c *= 1 + 4 * Math.sin(performance.now() / 125 + 5 * l.id)), s = o + Math.cos(d) * c, a = h + Math.sin(d) * c
                                    } else {
                                        let n = (e + i) / t * Math.PI * 2 + this.player.petalRotation;
                                        s = this.player.x + Math.cos(n) * r, a = this.player.y + Math.sin(n) * r
                                    }
                                    let n = s - l.x,
                                        o = a - l.y;
                                    l.moveStrength = Math.max(1, Math.cbrt(n * n + o * o) / l.speed), l.moveAngle = Math.atan2(o, n)
                                }
                                if (this.config.revives && this.seekCorpse(l), this.config.launchable && !l.launched && (l.facing = (e + i) / t * Math.PI * 2 + this.player.petalRotation, l.range -= 3, this.player.defend && 0 == this.config.launchedSpeed || this.player.attack) && l.range <= 0) {
                                    l.launched = !0, l.speed *= this.config.launchedSpeed, l.range = this.config.launchedRange;
                                    let [t, e] = l.findTargetAngleWithinRadianArc(l.facing, 2 * Math.PI / (7.5 - .4 * this.rarity));
                                    l.launchedAt = e, l.moveAngle = t, l.facing = l.moveAngle, l.moveStrength = 1, this.player.petalSlots[l.slotIndex].petals[l.petalIndex] = null, l.slotIndex = -1, l.petalIndex = -1
                                }
                                if (this.config.splits && (l.range -= 2, l.range <= 0) && this.player.attack) {
                                    for (let t = 0; t < this.config.splits.count; t++) {
                                        let e = new u(this.player, -1, -1);
                                        e.rarity = this.rarity, e.index = this.config.splits.index, e.size = l.size / this.config.splits.count * 3, e.health.set(l.health.health), e.damage = l.damage, e.poison = l.poison, e.speed = .8 * l.speed, e.spinSpeed = l.spinSpeed, e.launched = !0, e.range = 100, e.facing = e.moveAngle = 2 * Math.PI / this.config.splits.count * t + l.facing + l.moveAngle, e.x = l.x, e.y = l.y
                                    }
                                    l.health.health = 0
                                }
                                if (!0 === this.config.wingMovement && (l.facing += .15), this.config.tiers[this.rarity].spawnable && (l.range--, l.range <= 0)) {
                                    let t = new A(l);
                                    t.parent = this.player, t.team = this.player.team, t.friendly = !0, o.A.livingMobCount--, t.define(n.ey[this.config.tiers[this.rarity].spawnable.index], this.config.tiers[this.rarity].spawnable.rarity), t.health.maxHealth *= 6, t.health.health *= 6, this.boundMobs[i].push(t), l.health.health = 0, t.segmentBodies && t.segmentBodies.forEach(e => {
                                        e.size = t.size, e.health = t.health, e.damage = t.damage
                                    })
                                }
                            } else 0 < this.boundMobs[i].length && (this.boundMobs[i] = this.boundMobs[i].filter(t => t && !t.health.isDead), 0 < this.boundMobs[i].length) || (this.cooldowns[i] += h, this.cooldowns[i] >= this.cooldownTime && (this.petals[i] = new u(this.player, this.index, i), this.petals[i].define(this.config, this.rarity), this.cooldowns[i] = 0))
                        }
                        return this.clumps ? e + 1 : e + this.amount
                    }
                    seekCorpse(t) {
                        let e = null,
                            i = 200;
                        for (let t of o.A.corpses.values()) {
                            var s;
                            o.A.isTDM && t.team !== this.player.team || (s = Math.hypot(t.x - this.player.x, t.y - this.player.y)) < i && (e = t, i = s)
                        }
                        null === e || (t.moveStrength = 0, t.velocity.x = 0, t.velocity.y = 0, t.x += .25 * (e.x - t.x), t.y += .25 * (e.y - t.y), 8 < Math.hypot(e.x - t.x, e.y - t.y)) ? t.reviveTicks = 0 : (t.x = e.x, t.y = e.y, 23 <= ++t.reviveTicks && (o.A.corpses.delete(e.client.id), e.client.revive(e, this.config.tiers[this.rarity].revive.health), t.destroy()))
                    }
                    get gui() {
                        return {
                            index: this.config.id,
                            rarity: this.rarity,
                            alive: this.petals.some(t => 0 < t?.health.ratio),
                            cooldown: Math.min(...this.cooldowns) / this.cooldownTime
                        }
                    }
                }
                class g {
                    constructor(t = 1024, e = 96, i = 8) {
                        this.maxDamage = t, this.ticks = e, this.maxStacks = i, this.stacks = []
                    }
                    addStack(t) {
                        return !(this.stacks.length >= this.maxStacks || t <= 0 || t >= this.maxDamage || (this.stacks.push({
                            damagePerTick: t / this.ticks,
                            remainingTicks: this.ticks
                        }), 0))
                    }
                    tick() {
                        let t = 0;
                        for (let e = 0; e < this.stacks.length; e++) t += this.stacks[e].damagePerTick, --this.stacks[e].remainingTicks <= 0 && this.stacks.splice(e--, 1);
                        return t
                    }
                }
                class p {
                    static idAccumulator = 1;
                    constructor(t = {
                        x: 0,
                        y: 0
                    }) {
                        this.id = p.idAccumulator++, (this.parent = this).x = t.x, this.y = t.y, this.size = 20, this.width = 1, this.height = 1, this.facing = 0, this.speed = 4, this.velocity = new r(0, 0), this.health = new d(10), this.type = s.wv.STANDARD, this.friction = .5, this.damage = 5, this.pushability = 1, this.density = 1, this.damageReflection = {
                            reflection: 0,
                            cap: 0
                        }, this.healBack = 0, this.aggroLevel = 0, this.canBeViewed = !0, this.nullCollision = !1, this.hit = 0, this.collisionIDs = new Set, this.damagedBy = {}, this.speedDebuff = {
                            multiplier: 1,
                            timer: 0,
                            toApply: {
                                multiplier: 1,
                                timer: 0
                            }
                        }, this.poison = {
                            damage: 0,
                            timer: 0,
                            toApply: {
                                damage: 0,
                                timer: 0
                            }
                        }, this.absorbStacks = new Map, this.lastGoodPosition = {
                            x: this.x,
                            y: this.y
                        }, this.guns = [], o.A.entities.set(this.id, this)
                    }
                    bindToRoom() {
                        if (o.A.isRadial) {
                            var t = Math.atan2(this.y, this.x),
                                e = this.x * this.x + this.y * this.y,
                                i = o.A.width / 2;
                            if (i * i < e) {
                                let e = Math.sqrt(i * i - 1);
                                this.x = Math.cos(t) * e, this.y = Math.sin(t) * e
                            }
                        } else this.x = Math.max(-o.A.width / 2, Math.min(o.A.width / 2, this.x)), this.y = Math.max(-o.A.height / 2, Math.min(o.A.height / 2, this.y))
                    }
                    findTarget(t, e = !1) {
                        let i = o.A.spatialHash.retrieve({
                            _AABB: {
                                x1: this.x - t,
                                y1: this.y - t,
                                x2: this.x + t,
                                y2: this.y + t
                            }
                        }).values().filter(t => !(t.parent.id === this.parent.id || t.parent.team === this.parent.team || t.type === s.wv.PETAL));
                        if (0 === i.length) return null;
                        if (e) return i[Math.floor(Math.random() * i.length)];
                        let n = null,
                            r = 0;
                        for (let t of i) {
                            let e = a.t1(this, t),
                                i = t.parent.aggroLevel;
                            (null === n || i > n.parent.aggroLevel || i === n.parent.aggroLevel && e < r) && (n = t, r = e)
                        }
                        return n
                    }
                    update() {
                        if (this.health.isDead) this.destroy();
                        else {
                            if (0 < this.poison.timer && (this.health.damage(this.poison.damage), this.poison.timer--), 0 < this.absorbStacks.size) {
                                let t = 0;
                                this.absorbStacks.forEach(e => {
                                    t += e.tick()
                                }), this.health.damage(t)
                            }
                            0 < this.speedDebuff.timer && (this.velocity.multiply(this.speedDebuff.multiplier), this.speedDebuff.timer--), this.x += this.velocity.x, this.y += this.velocity.y, 0 < this.speedDebuff.timer && this.velocity.divide(this.speedDebuff.multiplier), this.velocity.multiply(this.friction), this._AABB = o.A.spatialHash.getAABB(this), this.canBeViewed && o.A.viewsSpatialHash.insert(this), o.A.spatialHash.insert(this), this.collisionIDs.clear(), this.hit = Math.max(0, this.hit - 1), 0 < this.dandelionCooldown && this.dandelionCooldown--
                        }
                    }
                    collide() {
                        o.A.spatialHash.retrieve(this).forEach(t => {
                            if (!(this.collisionIDs.has(t.id) || t.collisionIDs.has(this.id) || this.id === t.id || this.parent.id === t.parent.id && this.type !== t.type || (this.collisionIDs.add(t.id), t.collisionIDs.add(this.id), this.parent.team === t.parent.team && (this.type === s.wv.PETAL || t.type === s.wv.PETAL || this.type === s.wv.PLAYER && t.type === s.wv.MOB || t.type === s.wv.PLAYER && this.type === s.wv.MOB)) || this.type === s.wv.MOB && t.type === s.wv.MOB && this.team === t.team && -1 < this.segmentID && -1 < t.segmentID && this.segmentID === t.segmentID)) {
                                let e = this.x - t.x,
                                    i = this.y - t.y,
                                    a = e * e + i * i;
                                if (!(0 == a || this.size + t.size < Math.sqrt(a))) {
                                    if (this.parent.team !== t.parent.team && !this.spawnInvincibility && !t.spawnInvincibility) {
                                        if (!this.nullCollision && !t.nullCollision) {
                                            let e = 0,
                                                i = 0;
                                            if (i += this.damage, e += t.damage, this.type === s.wv.PETAL && "Golden Mandible" === this.config?.name) {
                                                let t = this.parent.petalSlots.filter(t => "Golden Mandible" === t.config?.name).length;
                                                i *= 1 + .5 * t
                                            }
                                            if (t.type === s.wv.PETAL && "Golden Mandible" === t.config?.name) {
                                                let i = t.parent.petalSlots.filter(t => "Golden Mandible" === t.config?.name).length;
                                                e *= 1 + .5 * i
                                            }
                                            if (i -= t.armor, e -= this.armor, this.type === s.wv.PETAL && this.parent?.type === s.wv.PLAYER) {
                                                let t = this.velocity.magnitude;
                                                if (4.5 < t) {
                                                    let e = 1 - Math.exp(.008 * -(t - 4.5));
                                                    e = Math.min(e, .2351), Math.random() < e && (i *= 1.45)
                                                }
                                            }
                                            if (t.type === s.wv.PETAL && t.parent?.type === s.wv.PLAYER) {
                                                let i = t.velocity.magnitude;
                                                if (4.5 < i) {
                                                    let t = 1 - Math.exp(.008 * -(i - 4.5));
                                                    t = Math.min(t, .2351), Math.random() < t && (e *= 1.45)
                                                }
                                            }
                                            if (this.extraDamage && t.health.ratio > this.extraDamage.minHp && t.health.ratio < this.extraDamage.maxHp && (i += this.damage * this.extraDamage.multiplier), t.extraDamage && this.health.ratio > t.extraDamage.minHp && this.health.ratio < t.extraDamage.maxHp && (e += t.damage * t.extraDamage.multiplier), 0 < this.absorbStacks.size) {
                                                let t = !1;
                                                this.absorbStacks.forEach(i => {
                                                    !t && i.addStack(e) && (t = !0)
                                                }), t || this.health.damage(e)
                                            } else this.health.damage(e);
                                            if (0 < t.absorbStacks.size) {
                                                let e = !1;
                                                t.absorbStacks.forEach(t => {
                                                    !e && t.addStack(i) && (e = !0)
                                                }), e || t.health.damage(i)
                                            } else t.health.damage(i);
                                            if ("Starfish" === this.config?.name && this.type === s.wv.MOB && "Dandelion" === t.config?.name && (this.dandelionCooldown = 1 + .5 * t.rarity), 0 < this.damageReflection?.reflection && !t.parent.spawnInvincibility && (0 < this.damageReflection.cap ? t.parent.health.damage(Math.min(t.parent.health.maxHealth * this.damageReflection.cap, this.damageReflection.reflection * e)) : t.parent.health.damage(this.damageReflection.reflection * e)), 0 < t.damageReflection?.reflection && !this.parent.spawnInvincibility && (0 < t.damageReflection.cap ? this.parent.health.damage(Math.min(this.parent.health.maxHealth * t.damageReflection.cap, t.damageReflection.reflection * i)) : this.parent.health.damage(t.damageReflection.reflection * i)), 0 !== this.healBack && (this.parent.health.health = Math.min(this.parent.health.maxHealth, this.parent.health.health + this.healBack * i)), 0 !== t.healBack && (t.parent.health.health = Math.min(t.parent.health.maxHealth, t.parent.health.health + t.healBack * e)), Number.isFinite(this.health?.health) && Number.isFinite(t.health?.health) && (this.hit = 3, t.hit = 3), this.type === s.wv.MOB && this.neutral && (this.target = t.parent), t.type === s.wv.MOB && t.neutral && (t.target = this.parent), this.type === s.wv.PLAYER || this.type === s.wv.MOB)
                                                if (this.parent && "Leech" === this.config?.name) {
                                                    let i = this.parent.damagedBy[t.parent.id] || [0, t.parent.type, t.parent.type === s.wv.PLAYER ? t.parent.name : t.parent.index, t.parent.type === s.wv.PLAYER && t.parent.client ? t.parent.client.id : null];
                                                    i[0] += e, this.parent.damagedBy[t.parent.id] = i
                                                } else {
                                                    let i = this.damagedBy[t.parent.id] || [0, t.parent.type, t.parent.type === s.wv.PLAYER ? t.parent.name : t.parent.index, t.parent.type === s.wv.PLAYER && t.parent.client ? t.parent.client.id : null];
                                                    i[0] += e, this.damagedBy[t.parent.id] = i
                                                } if (t.type === s.wv.PLAYER || t.type === s.wv.MOB)
                                                if (t.parent && "Leech" === t.config?.name) {
                                                    let e = t.parent.damagedBy[this.parent.id] || [0, this.parent.type, this.parent.type === s.wv.PLAYER ? this.parent.name : this.parent.index, this.parent.type === s.wv.PLAYER && this.parent.client ? this.parent.client.id : null];
                                                    e[0] += i, t.parent.damagedBy[this.parent.id] = e
                                                } else {
                                                    let e = t.damagedBy[this.parent.id] || [0, this.parent.type, this.parent.type === s.wv.PLAYER ? this.parent.name : this.parent.index, this.parent.type === s.wv.PLAYER && this.parent.client ? this.parent.client.id : null];
                                                    e[0] += i, t.damagedBy[this.parent.id] = e
                                                } this.type === s.wv.PLAYER && this.petalSlots.forEach(t => {
                                                t.petals.forEach(t => {
                                                    t?.lightning?.lightningOnParentHit && (new v(this).define(t.lightning.damage, t.lightning.range, t.lightning.bounces, t.rarity).bounce(), t.lightning.chargesLeft--, t.health.health = t.health.maxHealth / t.lightning.charges * t.lightning.chargesLeft)
                                                })
                                            }), this.type === s.wv.PETAL && null !== this.lightning && 0 < this.lightning.chargesLeft && !this.lightning.lightningOnParentHit && (new v(this.parent).define(this.lightning.damage, this.lightning.range, this.lightning.bounces).bounce(), 1 < this.lightning.charges) && (this.lightning.chargesLeft--, this.health.health = this.health.maxHealth / this.lightning.charges * this.lightning.chargesLeft), t.type === s.wv.PLAYER && t.petalSlots.forEach(e => {
                                                e.petals.forEach(e => {
                                                    e?.lightning?.lightningOnParentHit && (new v(t).define(e.lightning.damage, e.lightning.range, e.lightning.bounces, e.rarity).bounce(), e.lightning.chargesLeft--, e.health.health = e.health.maxHealth / e.lightning.charges * e.lightning.chargesLeft)
                                                })
                                            }), t.type === s.wv.PETAL && null !== t.lightning && 0 < t.lightning.chargesLeft && !t.lightning.lightningOnParentHit && (new v(t.parent).define(t.lightning.damage, t.lightning.range, t.lightning.bounces).bounce(), 1 < t.lightning.charges) && (t.lightning.chargesLeft--, t.health.health = t.health.maxHealth / t.lightning.charges * t.lightning.chargesLeft)
                                        }
                                        0 < this.speedDebuff.toApply.timer && (t.speedDebuff.multiplier = this.speedDebuff.toApply.multiplier, t.speedDebuff.timer = this.speedDebuff.toApply.timer), 0 < t.speedDebuff.toApply.timer && (this.speedDebuff.multiplier = t.speedDebuff.toApply.multiplier, this.speedDebuff.timer = t.speedDebuff.toApply.timer), 0 < this.poison.toApply.timer && (t.poison.damage = this.poison.toApply.damage, t.poison.timer = this.poison.toApply.timer), 0 < t.poison.toApply.timer && (this.poison.damage = t.poison.toApply.damage, this.poison.timer = t.poison.toApply.timer)
                                    }
                                    if (!(this.nullCollision || t.nullCollision || this.phases || t.phases)) {
                                        let s = Math.atan2(i, e),
                                            n = this.size + t.size,
                                            o = n - Math.sqrt(a),
                                            r = this.size / n,
                                            h = t.size / n;
                                        this.velocity.x += Math.cos(s) * o * this.pushability * t.density * h, this.velocity.y += Math.sin(s) * o * this.pushability * t.density * h, t.velocity.x -= Math.cos(s) * o * t.pushability * this.density * r, t.velocity.y -= Math.sin(s) * o * t.pushability * this.density * r
                                    }
                                }
                            }
                        })
                    }
                    collideTerrain() {
                        let t = o.A.terrainSpatialHash.retrieve(this),
                            e = [];
                        if (t.forEach(t => {
                                var i;
                                t.polygon.circleIntersects(this.x, this.y, this.size) && (i = t.polygon.resolve(this.x, this.y, this.size), this.x = i.x, this.y = i.y, this.config?.bumblebeeMovement && (this.movementAngle = Math.random() * Math.PI * 2), e.push(t))
                            }), 0 < e.length ? this.velocity.multiply(.5) : this.lastGoodPosition = {
                                x: this.x,
                                y: this.y
                            }, 2 === e.length) {
                            let t = Math.abs(e[0].gridX - e[1].gridX),
                                i = Math.abs(e[0].gridY - e[1].gridY);
                            if (t === i || 1 < t || 1 < i) return;
                            var s = {
                                x: 0,
                                y: 0,
                                size: 0
                            };
                            for (let t of e) s.x += t.x, s.y += t.y, s.size += t.size;
                            s.x /= e.length, s.y /= e.length, s.size /= e.length;
                            var a = this.x - s.x,
                                n = this.y - s.y;
                            if (Math.sqrt(a * a + n * n) < this.size) return;
                            let o = Math.atan2(this.y - s.y, this.x - s.x);
                            this.x = s.x + Math.cos(o) * (s.size + this.size + 3), this.y = s.y + Math.sin(o) * (s.size + this.size + 3)
                        }
                        let i = this.x > -o.A.width / 2 && this.x < o.A.width / 2 && this.y > -o.A.height / 2 && this.y < o.A.height / 2;
                        i && (this._AABB = o.A.spatialHash.getAABB(this), o.A.terrainSpatialHash.retrieve(this).forEach(t => {
                            i && t.polygon.circleIntersects(this.x, this.y, this.size) && (i = !1)
                        })), i || (this.x = this.lastGoodPosition.x, this.y = this.lastGoodPosition.y)
                    }
                    getTopDamagers(t = 3, e = -1) {
                        var i = [];
                        for (let t in this.damagedBy) {
                            let [a, o, r, h] = this.damagedBy[t]; - 1 !== e && o !== e || (o !== s.wv.PLAYER || i.some(t => t.clientID === h) || i.push({
                                id: +t,
                                type: o,
                                damage: a,
                                name: r,
                                clientID: h
                            }), o === s.wv.MOB && i.push({
                                id: +t,
                                type: o,
                                damage: a,
                                name: n.ey[r].name
                            }))
                        }
                        return i.sort((t, e) => e.damage - t.damage), i.slice(0, t)
                    }
                    destroy() {
                        this.health.health = 0, o.A.entities.delete(this.id), o.A.isWaves && (o.A.aliveMobs = o.A.aliveMobs.filter(t => t.id !== this.id))
                    }
                }
                class u extends p {
                    constructor(t, e, i) {
                        super(t), this.parent = t, this.slotIndex = e, this.petalIndex = i, this.moveAngle = 0, this.moveDist = 1, this.speed = 6, this.size = 7.5, this.health.set(10), this.type = s.wv.PETAL, this.friction = .7, this.index = 0, this.spinSpeed = .1, this.launched = !1, this.range = 33.75, this.moveStrength = 1, this.launchedAt = null, this.attractsLightning = !1, this.placeDown = !1, this.rarity = 0, this.armor = 0, this.lightning = null, this.burst = !1, this.faceInRelation = !1, this.ignoreWalls = !1, this.reviveTicks = 0
                    }
                    define(t, e) {
                        var i = t.tiers[e];
                        this.rarity = e, this.health.set(i.health), this.damage = i.damage, this.config = t, this.size *= t.sizeRatio, this.index = t.id, this.spinSpeed = t.launchable ? 0 : .1, this.armor = 0, t.enemySpeedDebuff && (this.speedDebuff.toApply.multiplier = t.enemySpeedDebuff.speedMultiplier, this.speedDebuff.toApply.timer = t.enemySpeedDebuff.duration), i.poison && (this.poison.toApply.damage = i.poison.damage, this.poison.toApply.timer = i.poison.duration), i.spawnable && (this.range = i.spawnable.timer, this.spinSpeed = 0), i.lightning && (this.lightning = i.lightning, this.lightning.chargesLeft = i.lightning.charges), t.canPlaceDown && (this.placeDown = !0), i.density && (this.density = i.density), t.phases && (this.health.invulnerable = !0, this.phases = !0), this.attractsLightning = t.attractsLightning, i.boost && (this.burst = {
                            speed: i.boost.length,
                            ticks: i.boost.delay
                        }), t.healWhenUnder < 1 && (this.spinSpeed = 0), "Starfish" === t.name && (this.faceInRelation = 0), i.healBack && (this.healBack = i.healBack), t.extraDamage && (this.extraDamage = t.extraDamage), 0 !== i.armor && (this.armor = i.armor), !t.wearable && 0 < i.damageReflection?.reflection && (this.damageReflection = {
                            reflection: i.damageReflection.reflection,
                            cap: i.damageReflection.cap
                        }), this.ignoreWalls = t.ignoreWalls
                    }
                    findTargetAngleWithinRadianArc(t, e) {
                        let i = t,
                            n = 1 / 0,
                            r = null;
                        return o.A.entities.forEach(o => {
                            var h, l;
                            o.parent.id === this.parent.id || o.parent.team === this.parent.team || o.type === s.wv.PETAL || (h = Math.atan2(o.y - this.y, o.x - this.x), Math.abs(a.FL(t, h)) > e / 2) || (l = (l = this.x - o.x) * l + (l = this.y - o.y) * l) < n && (i = h, n = l, r = o)
                        }), [i, r]
                    }
                    update() {
                        var t, e;
                        return this.dandelionBind ? (this.x = this.dandelionBind.x + Math.cos(this.facing) * (this.size + 1.2 * this.dandelionBind.size), this.y = this.dandelionBind.y + Math.sin(this.facing) * (this.size + 1.2 * this.dandelionBind.size), super.update()) : !1 !== this.burst && (this.burst.ticks--, this.parent.type === s.wv.PLAYER) && this.parent.defend && this.burst.ticks <= 0 ? (t = Math.atan2(this.parent.y - this.y, this.parent.x - this.x), e = this.burst.speed / this.parent.friction, this.parent.velocity.x += Math.cos(t) * e, this.parent.velocity.y += Math.sin(t) * e, void this.destroy()) : (this.launched && null !== this.launchedAt && !this.launchedAt.health.isDead && (this.moveAngle = a.nU(this.moveAngle, Math.atan2(this.launchedAt.y - this.y, this.launchedAt.x - this.x), .35), this.facing = this.moveAngle), this.placeDown && this.parent.attack ? super.update() : (this.velocity.x += Math.cos(this.moveAngle) * this.speed * this.moveStrength, this.velocity.y += Math.sin(this.moveAngle) * this.speed * this.moveStrength, this.facing += this.spinSpeed, !1 !== this.faceInRelation && (this.facing = Math.atan2(this.y - this.parent.y, this.x - this.parent.x) + this.faceInRelation), void(this.launched && (this.range--, this.range <= 0) ? this.destroy() : super.update())))
                    }
                    collide() {
                        this.launched && !1 === this.ignoreWalls && o.A.terrainSpatialHash.retrieve(this).forEach(t => {
                            t.polygon.circleIntersects(this.x, this.y, this.size) && this.destroy()
                        }), super.collide()
                    }
                    destroy() {
                        -1 < this.slotIndex && (this.parent.petalSlots[this.slotIndex].petals[this.petalIndex] = null), super.destroy()
                    }
                }
                class m extends p {
                    constructor(t = {
                        x: 0,
                        y: 0
                    }) {
                        super(t), this.name = "guest", this.nameColor = "#FFFFFF", this.type = s.wv.PLAYER, this.team = this.id, this.health.set(40), this.moveAngle = 0, this.moveStrength = 0, this.attack = !1, this.defend = !1, this.petalRotation = 0, this.size = 17, this.extraPickupRange = 0, this.armor = 0, this.petalSlots = [], this.initSlots(5), this.client = null, this.wearing = [], this.extraVision = 0, this.lightVision = 2
                    }
                    get level() {
                        return this.client ? this.client.level : 1
                    }
                    get rarity() {
                        if (this.client) return this.client.highestRarity;
                        let t = 0;
                        return this.petalSlots.forEach(e => {
                            t = Math.max(t, e.rarity)
                        }), t
                    }
                    initSlots(t) {
                        if (t > this.petalSlots.length) {
                            for (let e = this.petalSlots.length; e < t; e++)
                                if (this.client?.slots[e]) {
                                    let t = new c(this, e);
                                    t.define(n.GJ[0], 0), this.petalSlots.push(t)
                                } else if (this.client) {
                                let t = new c(this, e);
                                t.define(l, 0), this.petalSlots.push(t)
                            }
                        } else
                            for (let e = this.petalSlots.length - 1; e >= t; e--) this.petalSlots[e].destroy(), this.petalSlots.pop()
                    }
                    setSlot(t, e, i) {
                        this.petalSlots[t] && (this.petalSlots[t].destroy(), this.petalSlots[t].define(n.GJ[e], i))
                    }
                    clearSlot(t) {
                        this.petalSlots[t] && (this.petalSlots[t].destroy(), this.petalSlots[t].define(l, 0))
                    }
                    update() {
                        0 < this.health.shield && this.health.deteriorateShield(), this.velocity.x += Math.cos(this.moveAngle) * this.moveStrength, this.velocity.y += Math.sin(this.moveAngle) * this.moveStrength, this.bindToRoom(), this.facing = this.moveAngle, super.update(), this.health.lastDamaged + 15e3 < Date.now() && (this.health.health = Math.min(this.health.maxHealth, this.health.health + .0025 * this.health.maxHealth))
                    }
                    collide() {
                        super.collide(), this.collideTerrain();
                        let t = 0,
                            e = 0,
                            i = 0,
                            s = this.petalSlots.reduce((t, s) => (s.config.yinYangMovement && e++, s.config.tiers[s.rarity].extraRange > i && (i = s.config.tiers[s.rarity].extraRange), t + s.radianSlots), 0),
                            a, n = (a = e % 3 == 0 ? 1 : e % 3 == 1 ? -1 : 0, this.petalRotation += .125 * a, this.extraPickupRange = 0, (1 + .5 * this.attack - .4 * this.defend) * (1 + i * this.attack));
                        this.petalSlots.forEach(e => {
                            t = e.update(s, t, n), e.config.tiers[e.rarity].extraRadians && (this.petalRotation += e.config.tiers[e.rarity].extraRadians * a), this.extraPickupRange = Math.max(this.extraPickupRange, e.config.tiers[e.rarity].extraPickupRange)
                        })
                    }
                    destroy() {
                        if (this.petalSlots.forEach(t => t.destroy()), super.destroy(), null !== this.client) {
                            !this.health.isDead || this.client instanceof y || o.A.corpses.set(this.client.id, {
                                id: this.id,
                                client: this.client,
                                team: this.team,
                                x: this.x,
                                y: this.y,
                                size: this.size
                            });
                            let t = this.getTopDamagers(10),
                                e = this.petalSlots.reduce((t, e) => e.config === l ? t : t + Math.pow(e.rarity + 1, 3), 0),
                                i = (this.client.addXP(.1 * -Math.random() * this.client.xp), {});
                            this.getTopDamagers(1 / 0).forEach(t => {
                                i[t.name] = (i[t.name] || 0) + t.damage
                            });
                            var a = Object.keys(i).sort((t, e) => i[e] - i[t])[0] ?? "the game";
                            t.forEach(t => {
                                t.type === s.wv.PLAYER && null !== t.clientID && (t = o.A.clients.get(t.clientID)) && t.addXP(e)
                            }), this.client.talk(s.de.DEATH, a), this.client.body = null, o.A.alivePlayers = o.A.alivePlayers.filter(t => t.id !== this.client.id)
                        }
                    }
                }
                class y {
                    constructor(t) {
                        this.id = t, this.body = null, this.camera = {
                            lightingBoost: 1
                        }, this.level = 1, this.xp = 1, this.slots = new Array(5).fill(null).map(() => ({
                            id: 0,
                            rarity: 2
                        })), this.secondarySlots = new Array(5).fill(null).map(() => null)
                    }
                    talk() {}
                    addXP(t) {
                        if (Number.isFinite(t)) {
                            for (this.xp += t; this.xp < a.UU(this.level - 1);) this.level--, this.body && !this.body.health.isDead && (this.body.health.set(this.healthAdjustement + this.body.petalSlots.reduce((t, e) => t + e.config.tiers[e.rarity].extraHealth, 0)), this.body.damage = this.bodyDamageAdjustment);
                            for (; this.xp >= a.UU(this.level);) this.level++, this.body && !this.body.health.isDead && (this.body.health.set(this.healthAdjustement + this.body.petalSlots.reduce((t, e) => t + e.config.tiers[e.rarity].extraHealth, 0)), this.body.damage = this.bodyDamageAdjustment);
                            var e = 5 + Math.min(5, Math.floor(this.level / 10));
                            if (e !== this.slots.length)
                                if (e > this.slots.length)
                                    for (let t = this.slots.length; t < e; t++) this.slots.push({
                                        id: 0,
                                        rarity: 0
                                    }), this.secondarySlots.push(null);
                                else if (e < this.slots.length)
                                for (let t = this.slots.length - 1; t >= e; t--) this.slots.pop(), this.secondarySlots.pop();
                            this.body && !this.body.health.isDead && this.body.initSlots(e)
                        }
                    }
                    get healthAdjustement() {
                        return 40 + 5 * Math.pow(this.level, 1.5)
                    }
                    get bodyDamageAdjustment() {
                        return +Math.pow(this.level, 1.5) + 5
                    }
                    get highestRarity() {
                        let t = 0;
                        for (var e of this.slots) e.rarity > t && (t = e.rarity);
                        for (let e of this.secondarySlots) e && e.rarity > t && (t = e.rarity);
                        return t
                    }
                }
                class f extends m {
                    static names = ["Abe", "Abraham", "Adam", "Adrian", "Al", "Alan", "Albert", "Alex", "Alexander", "Alfred", "Allan", "Allen", "Alvin", "Andre", "Andrew", "Andy", "Anthony", "Antonio", "Archie", "Arnold", "Arthur", "Austin", "Barry", "Ben", "Benjamin", "Bernard", "Bill", "Billy", "Bob", "Bobby", "Brad", "Bradley", "Brandon", "Brent", "Brett", "Brian", "Bruce", "Bryan", "Calvin", "Carl", "Cary", "Casey", "Cecil", "Chad", "Charles", "Charlie", "Chester", "Chris", "Christian", "Christopher", "Chuck", "Clarence", "Clifford", "Clint", "Clyde", "Cody", "Colin", "Corey", "Craig", "Curtis", "Dale", "Dan", "Daniel", "Danny", "Darrell", "Darren", "Dave", "David", "Dean", "Dennis", "Derek", "Derrick", "Don", "Donald", "Doug", "Douglas", "Duane", "Dustin", "Dwayne", "Dwight", "Dylan", "Earl", "Ed", "Eddie", "Edgar", "Edward", "Edwin", "Eli", "Eric", "Ernest", "Eugene", "Evan", "Floyd", "Francis", "Frank", "Franklin", "Fred", "Freddie", "Gabriel", "Garry", "Gary", "Gene", "Geoffrey", "George", "Gerald", "Gilbert", "Glen", "Glenn", "Gordon", "Greg", "Gregory", "Guy", "Harold", "Harry", "Harvey", "Henry", "Herbert", "Homer", "Horace", "Howard", "Hugh", "Ian", "Ira", "Isaac", "Jack", "Jacob", "Jake", "James", "Jamie", "Jason", "Jay", "Jeff", "Jeffery", "Jeffrey", "Jeremiah", "Jeremy", "Jerome", "Jerry", "Jesse", "Jim", "Jimmy", "Joe", "Joel", "John", "Johnny", "Jon", "Jonathan", "Jordan", "Jose", "Joseph", "Josh", "Joshua", "Juan", "Julian", "Justin", "Karl", "Keith", "Ken", "Kenneth", "Kenny", "Kent", "Kevin", "Kirk", "Kurt", "Kyle", "Lance", "Larry", "Lawrence", "Lee", "Leo", "Leon", "Leonard", "Leroy", "Leslie", "Lewis", "Lloyd", "Lonnie", "Louis", "Lucas", "Luther", "Marc", "Marcus", "Mario", "Marion", "Mark", "Marshall", "Martin", "Marvin", "Matt", "Matthew", "Maurice", "Max", "Melvin", "Michael", "Micheal", "Mike", "Mitchell", "Nathan", "Nathaniel", "Neil", "Nelson", "Nicholas", "Norman", "Oliver", "Oscar", "Otis", "Patrick", "Paul", "Perry", "Peter", "Phil", "Philip", "Phillip", "Ralph", "Randall", "Randy", "Ray", "Raymond", "Reginald", "Rex", "Richard", "Rick", "Rickey", "Ricky", "Robert", "Rodney", "Roger", "Ron", "Ronald", "Ronnie", "Ross", "Roy", "Russell", "Ryan", "Sam", "Samuel", "Scott", "Sean", "Seth", "Shane", "Shannon", "Shaun", "Shawn", "Sidney", "Stanley", "Stephen", "Steve", "Steven", "Ted", "Terry", "Theodore", "Thomas", "Tim", "Timothy", "Todd", "Tom", "Tommy", "Tony", "Tracy", "Travis", "Troy", "Tyler", "Tyrone", "Vernon", "Victor", "Vincent", "Virgil", "Wade", "Wallace", "Walter", "Warren", "Wayne", "Wesley", "Willard", "William", "Willie", "Zachary", "Zane", "Thot Clapper", "Grim Reaper", "real dev", "fake dev", "the void", "&#*!@$^*&$", "error 404", "ej", "Amara", "Lucifer", "Castiel"];
                    constructor(t = {
                        x: 0,
                        y: 0
                    }, e = 0, i = 5) {
                        super(t), this.team = -69, this.target = null, this.targetTick = 0, this.randomMovementTick = 0, this.name = ":" + f.names[Math.floor(Math.random() * f.names.length)] + ":", this.client = new y(1024 + this.id), (this.client.body = this).client.addXP(a.UU(i) + 1), this.index = 255;
                        for (let t = 0; t < this.petalSlots.length; t++) {
                            let i = Math.max(0, e - 2 * Math.random() | 0),
                                s = n.hf(e);
                            this.client.slots[t] = {
                                id: s,
                                rarity: i
                            }, this.petalSlots[t].define(n.GJ[s], i)
                        }
                        o.A.livingMobCount++, o.A.isWaves && o.A.aliveMobs.push(this)
                    }
                    update() {
                        this.target && this.target.health.isDead && (this.target = null), this.target ? (this.moveAngle = Math.atan2(this.target.y - this.y, this.target.x - this.x), this.moveStrength = this.speed, this.health.ratio < .334 ? (this.defend = !0, this.attack = !1, this.moveAngle += Math.PI + .5 * Math.sin(performance.now() / 2500)) : (this.defend = !1, this.attack = !0)) : this.attack = this.defend = !1, super.update()
                    }
                    collide() {
                        super.collide(), this.targetTick-- <= 0 && (this.targetTick = 30, this.target = this.findTarget(1024, !0))
                    }
                    destroy() {
                        super.destroy(), o.A.isWaves && (o.A.aliveMobs = o.A.aliveMobs.filter(t => t.id !== this.id)), o.A.livingMobCount--, this.getTopDamagers(10).filter(t => t.type === s.wv.PLAYER).forEach(t => {
                            var e = o.A.clients.get(t.clientID);
                            if (e)
                                for (let t = 0; t < this.petalSlots.length; t++) Math.random() < .85 || new b({
                                    x: this.x + 75 * Math.random() - 37.5,
                                    y: this.y + 75 * Math.random() - 37.5
                                }, e, this.petalSlots[t].config.id, Math.min(e.highestRarity + 1, this.petalSlots[t].rarity))
                        })
                    }
                }
                class A extends p {
                    static segmentedLength = 0;
                    static TEMPORARY_RANDOM_RARITY() {
                        var t = Math.random();
                        return .99995 < t ? 5 : .995 < t ? 4 : .9 < t ? 3 : .8 < t ? 2 : .6 < t ? 1 : 0
                    }
                    constructor(t = {
                        x: 0,
                        y: 0
                    }) {
                        super(t), this.type = s.wv.MOB, this.index = 0, this.rarity = 0, this.facing = Math.random() * Math.PI * 2, this.movementAngle = Math.random() * Math.PI * 2, this.moveStrength = 0, this.tick = 0, this.team = -69, this.aggressive = !1, this.neutral = !1, this.head = null, this.target = null, this.targetTick = 0, this.extraTicker = 0, this.projectile = null, this.givesXP = !0, o.A.livingMobCount++, this.config = n.ey[0], this.lastSeen = performance.now() + 1e4, this.hatchable = null, this.poopable = null, this.deathEvent = null, this.movesInBursts = !1, this.spins = {
                            rate: 0,
                            constant: !1
                        }, this.fleeAtLowHealth = 0, this.healing = 0, this.segmentID = -1, this.ropeBodies = null, this._countsTowardsMobCount = !0
                    }
                    get countsTowardsMobCount() {
                        return this._countsTowardsMobCount
                    }
                    set countsTowardsMobCount(t) {
                        var e = this._countsTowardsMobCount;
                        e !== t && (this._countsTowardsMobCount = t, e && !t && o.A.livingMobCount--, !e) && t && o.A.livingMobCount++
                    }
                    define(t, e = 0) {
                        this.config = t, e = Math.min(t.tiers.length - 1, e);
                        let i = t.tiers[e];
                        if (this.health.set(i.health), this.damage = i.damage, this.size = i.size * (.98 + .04 * Math.random()) * (t.sizeRand.min + Math.random() * t.sizeRand.max), this.speed = t.speed, this.index = t.id, this.rarity = e, this.aggressive = t.aggressive, this.neutral = t.neutral, this.spins = t.spins, this.healing = t.healing, this.fleeAtLowHealth = t.fleeAtLowHealth, this.armor = 0, this.spawnInvincibility = !0, setTimeout(() => {
                                this.spawnInvincibility = !1
                            }, 334), this.health.damageReduction += i.damageReduction, i.projectile && (this.projectile = {
                                ...i.projectile,
                                tick: 0
                            }), i.poison && (this.poison.toApply.damage = i.poison.damage, this.poison.toApply.timer = i.poison.duration), "Demon" === t.name && (this.extraTicker = 100), t.damageReflection && (this.damageReflection.reflection = t.damageReflection.reflection, this.damageReflection.cap = t.damageReflection.cap), i.armor && (this.armor = i.armor), i.antHoleSpawns) {
                            let t = structuredClone(i.antHoleSpawns),
                                e = t => {
                                    var e = Math.random() * Math.PI * 2,
                                        t = this.size + t + 1;
                                    return {
                                        x: this.x + Math.cos(e) * t,
                                        y: this.y + Math.sin(e) * t
                                    }
                                };
                            for (let e = 0; e < t.length; e++) t[e].maxCount = t[e].count;
                            for (let i of t)
                                if (4 < i.count)
                                    for (let t = 0, s = 4 * Math.random() | 0; t < s; t++) setTimeout(() => {
                                        var t = Math.max(0, this.rarity - (2 * Math.random() | 0)),
                                            s = new A(e(n.ey[i.index].tiers[t].size));
                                        s.define(n.ey[i.index], t), s.team = this.team, s.friendly = this.friendly, i.count--, i.maxCount--, o.A.isWaves && (o.A.maxMobs++, o.A.aliveMobs.push(s))
                                    }, 64);
                            this.health.onDamage = () => {
                                for (var i of t)
                                    if (!(i.count <= 0) && (!i.minHealthRatio || this.health.ratio <= i.minHealthRatio))
                                        for (; 0 < i.count && (i.minHealthRatio < 1 || this.health.ratio <= (i.count + 1) / i.maxCount);) {
                                            let t = 1 === i.maxCount ? this.rarity : Math.max(0, this.rarity - (2 * Math.random() | 0)),
                                                s = new A(e(n.ey[i.index].tiers[t].size));
                                            s.define(n.ey[i.index], t), s.aggressive = !0, s.team = this.team, s.friendly = this.friendly, i.count--, o.A.isWaves && (o.A.maxMobs++, o.A.aliveMobs.push(s))
                                        }
                            }
                        }
                        if (0 < t.hatchables?.length && (this.hatchable = structuredClone(t.hatchables[Math.random() * t.hatchables.length | 0])), t.poopable && (this.poopable = {
                                index: t.poopable.index,
                                ticker: 0,
                                interval: t.poopable.interval
                            }), t.segment) {
                            let e = A.segmentedLength++,
                                i = 3,
                                s = Math.max(.1, .8 - this.rarity / 9 * .31);
                            for (let t = 0; t < 27 && Math.random() < s; t++) i++;
                            let a = this;
                            this.segmentID = e, this.segmentBodies = [];
                            for (let s = 0; s < i; s++) {
                                let i = new A(this);
                                i.head = a, i.define(n.ey[t.segment], this.rarity), i.countsTowardsMobCount = !1, i.segmentID = e, i.team = this.team, i.friendly = this.friendly, i.x = a.x - Math.cos(this.facing) * (this.size + i.size + 1), i.y = a.y - Math.sin(this.facing) * (this.size + i.size + 1), i.facing = this.facing, this.segmentBodies.push(i), o.A.isWaves && !i.friendly && o.A.aliveMobs.push(i), a = i
                            }
                        }
                        if (t.branch) {
                            let e = A.segmentedLength++;
                            for (let i = 0; i < t.branch.branches; i++) {
                                var s = t.branch.branchLength;
                                let a = this;
                                this.segmentID = e;
                                for (let r = 0; r < s; r++) {
                                    let s = new A(this),
                                        r = (s.head = a, s.define(n.ey[t.branch.index], this.rarity), s.countsTowardsMobCount = !1, s.segmentID = e, s.team = this.team, s.friendly = this.friendly, this.facing + i * (2 * Math.PI) / t.branch.branches);
                                    s.x = a.x - Math.cos(r) * (this.size + s.size + 1), s.y = a.y - Math.sin(r) * (this.size + s.size + 1), this.facing = r / 3, s.facing = r, o.A.isWaves && !s.friendly && o.A.aliveMobs.push(s), a = s
                                }
                            }
                        }
                        if ("Leech" === t.name && !this.head) {
                            let t = 4 + 5 * Math.random() | 0,
                                e = this,
                                i = A.segmentedLength++;
                            this.segmentID = i, this.ropeBodies = [];
                            for (let s = 0; s < t; s++) {
                                let t = new A(this);
                                t.head = e, t.define(n.ey[this.index], this.rarity), t.size = this.size, t.givesXP = !1, t.health = this.health, t.canBeViewed = !1, t.countsTowardsMobCount = !1, t.segmentID = i, t.team = this.team, t.parent = this, t.x = e.x - Math.cos(this.facing) * (this.size + t.size + 1), t.y = e.y - Math.sin(this.facing) * (this.size + t.size + 1), t.facing = this.facing, this.ropeBodies.push(t), e = t
                            }
                        }
                        if (this.movesInBursts = t.movesInBursts, "Dandelion" === this.config.name) {
                            let t = [];
                            this.id--, p.idAccumulator--;
                            for (let e = 0; e < 8; e++) {
                                let i = 2 * Math.PI / 8 * e,
                                    s = new u(this, -1, -1);
                                s.team = this.team, s.define(n.GJ[n.zw("Dandelion")], this.rarity), s.facing = i, s.pushability = 0, s.dandelionBind = this, s.size = this.size / 2, s.damage *= .5, s.health.set(.85 * s.health.maxHealth), s.x = this.x + Math.cos(i) * (this.size + 1.2 * s.size), s.y = this.y + Math.sin(i) * (this.size + 1.2 * s.size), t.push(s)
                            }
                            let e = !1;
                            this.health.onDamage = () => {
                                t.forEach(t => {
                                    t.dandelionBind = !1, t.moveAngle = t.facing, t.launched = !0, t.range = 67.5
                                }), e = !0
                            }, this.deathEvent = () => {
                                e || t.forEach(t => t.destroy())
                            }, this.id = p.idAccumulator++, o.A.entities.set(this.id, this)
                        }
                        "Spirit" === this.config.name && (this.deathEvent = () => {
                            var t = n.ey.filter(t => {
                                    if (!t.isSystem) return !0
                                }),
                                e = new A(this);
                            e.friendly = this.friendly, e.team = this.team, e.define(t[Math.random() * t.length | 0], this.rarity)
                        }), t.strafes && (this.strafes = {
                            ...t.strafes,
                            cTick: 0,
                            mTick: 0,
                            direction: 0
                        }), this.pushability = t.pushability
                    }
                    update() {
                        var t;
                        if (this.parent.type === s.wv.PLAYER && this.parent.health.isDead) this.destroy();
                        else if (o.A.mobsExpire && (null === this.head || this.head.health.isDead) && this.lastSeen + (this.health.ratio <= .8 ? 12e4 : 3e4) < performance.now()) this.damagedBy = [], this.destroy();
                        else if (0 < this.healing && 0 < this.health.ratio && !this.dandelionCooldown && (this.health.health = Math.min(this.health.maxHealth, this.health.health + this.health.maxHealth * this.healing)), null !== this.hatchable && (this.hatchable.time--, this.hatchable.time <= 0)) this.destroy(), (t = new A(this)).define(n.ey[this.hatchable.index], this.rarity), t.target = this.parent.target, t.team = this.team, t.friendly = this.friendly, o.A.isWaves && !t.friendly && o.A.aliveMobs.push(t), this.hatchable = null;
                        else {
                            if (null !== this.head) {
                                if (this.head.health.isDead) return this.head = null, void(this.countsTowardsMobCount = !0);
                                let t = Math.atan2(this.head.y - this.y, this.head.x - this.x);
                                this.x = this.head.x - Math.cos(t) * (this.size + this.head.size + 1), this.y = this.head.y - Math.sin(t) * (this.size + this.head.size + 1), this.facing = t
                            } else if (0 < this.speed) {
                                if (this.tick--, this.tick2 && this.tick2--, 0 < this.target?.health.ratio) {
                                    if (null !== this.poopable && (this.poopable.ticker++, this.poopable.ticker >= this.poopable.interval - 22.5 && this.velocity.multiply(-.1), this.poopable.ticker >= this.poopable.interval)) {
                                        this.poopable.ticker = 0;
                                        let t = new A(this);
                                        t.x -= Math.cos(this.facing) * this.size * 2, t.y -= Math.sin(this.facing) * this.size * 2, t.define(n.ey[this.poopable.index], Math.max(0, this.rarity - 1)), t.team = this.team, t.parent = this, t.friendly = this.friendly, o.A.isWaves && (o.A.maxMobs++, o.A.aliveMobs.push(t))
                                    }
                                    if ("Demon" === this.config.name && (this.extraTicker--, this.extraTicker <= 0)) {
                                        let t = Math.random() * Math.PI * 2,
                                            e = Math.random() * (8 * this.target.size);
                                        new w(this, {
                                            x: this.target.x + Math.cos(t) * e,
                                            y: this.target.y + Math.sin(t) * e
                                        }, 1.25 * this.size * (1 + .2 * Math.random() - .1), 1500 + 1500 * Math.random()), this.extraTicker = 100 + 100 * Math.random()
                                    }
                                    if (this.config.sandstormMovement) {
                                        let t = Math.atan2(this.target.y - this.y, this.target.x - this.x);
                                        if (a.t1(this, this.target) > Math.pow(5 * this.size + 4 * this.target.size + 50, 2)) this.movementAngle = t, this.moveStrength = this.speed, this.extraTicker = t + Math.PI + Math.random() * Math.PI / 1.5 - Math.PI / 3;
                                        else {
                                            let e = (.7 * Math.sin(this.extraTicker) + .6) * (10 * this.target.size + 5 * this.size),
                                                i = this.target.x + Math.cos(this.extraTicker) * e,
                                                s = this.target.y + Math.sin(this.extraTicker) * e,
                                                n = a.t1(this, {
                                                    x: i,
                                                    y: s
                                                }),
                                                o = Math.atan2(s - this.y, i - this.x);
                                            n < 1.25 * this.size && (this.extraTicker = t + Math.PI + Math.random() * Math.PI - Math.PI / 2), this.movementAngle = o, this.moveStrength = this.speed
                                        }
                                    } else this.movesInBursts ? (this.tick <= 0 && (this.tick = 35 - this.rarity, this.movementAngle = Math.atan2(this.target.y - this.y, this.target.x - this.x), this.moveStrength = this.speed), this.moveStrength *= .7) : this.strafes?.cTick < this.strafes?.cooldown ? this.strafes.cTick++ : (this.movementAngle = Math.atan2(this.target.y - this.y, this.target.x - this.x), this.config.tiers[this.rarity].lightning ? a.t1(this, this.target) < .85 * Math.pow(this.config.tiers[this.rarity].lightning.range, 2) ? this.moveStrength = 0 : this.moveStrength = this.speed : (this.projectile && !this.strafes || this.strafes?.mTick > this.strafes?.length) && !1 === this.projectile.runs && a.t1(this, this.target) < .85 * Math.pow(this.projectile.range * this.projectile.speed, 2) ? this.moveStrength = 0 : this.moveStrength = this.speed, this.health.ratio < this.fleeAtLowHealth && (this.movementAngle += Math.PI, this.moveStrength *= .85), this.strafes && (this.strafes.mTick < this.strafes.length ? (this.movementAngle += (0 == this.strafes.direction ? Math.PI : -Math.PI) / 2, this.moveStrength *= this.strafes.speedMult, this.strafes.cTick = this.strafes.cooldown, Math.random() < .025 && (this.strafes.direction = !this.strafes.direction)) : (this.strafes.mTick = 0, this.strafes.cTick = 0), this.strafes.mTick++))
                                } else this.movesInBursts ? this.moveStrength *= .7 : this.config.centipedeMovement ? this.parent.type === s.wv.PLAYER ? (this.movementAngle = Math.atan2(this.parent.y - this.y, this.parent.x - this.x), this.moveStrength = a.t1(this, this.parent) < this.size + 2 * this.parent.size ? 0 : this.speed) : this.tick <= 0 && (this.tick = 90, this.moveStrength !== this.speed / 5 && (this.movementAngle = Math.random() * Math.PI * 2, this.moveStrength = this.speed / 5), .5 < Math.random() ? this.movementAngle += 1.2 * (.4 * Math.random() + .6) : this.movementAngle -= 1.2 * (.4 * Math.random() + .6)) : this.config.desertCentipedeMovement ? this.tick <= 0 && (this.tick = 2.25, this.clockwise ? this.movementAngle -= .15 : this.movementAngle += .15, (!this.tick2 || this.tick2 <= 0) && (this.tick2 = 90, this.movementAngle = Math.random() * Math.PI * 2, this.clockwise = .5 < Math.random()), this.moveStrength !== this.speed) && (this.movementAngle = Math.random() * Math.PI * 2, this.moveStrength = this.speed) : this.config.bumblebeeMovement ? this.tick <= 0 && (this.tick = 135, this.movementAngle = Math.random() * Math.PI * 2, this.moveStrength = this.speed) : (this.parent.type === s.wv.PLAYER ? (this.movementAngle = Math.atan2(this.parent.y - this.y, this.parent.x - this.x), this.moveStrength = a.t1(this, this.parent) < this.size + 2 * this.parent.size ? 0 : this.speed) : this.tick <= 0 && (this.tick = 90, this.movementAngle = Math.random() * Math.PI * 2, this.moveStrength = this.speed), this.moveStrength *= .95);
                                this.config.moveInSines && (this.config.bumblebeeMovement ? this.movementAngle += .1 * Math.sin(performance.now() / 120 + this.id) * (.5 * this.velocity.magnitude) : this.movementAngle += .1 * Math.sin(performance.now() / 120 + this.id) * this.velocity.magnitude), this.velocity.x += Math.cos(this.movementAngle) * this.moveStrength, this.velocity.y += Math.sin(this.movementAngle) * this.moveStrength, this.spins ? this.facing += (0 == this.spins.constant ? this.velocity.magnitude : 1) / this.speed * .1 * this.spins.rate : this.facing = this.movementAngle, this.strafes && this.target && this.strafes.cTick == this.strafes.cooldown && (this.facing -= (0 == this.strafes.direction ? Math.PI : -Math.PI) / 2)
                            }
                            if (null !== this.projectile) {
                                if (this.projectile.tick++, this.projectile.aimbot && 0 < this.target?.velocity.magnitude) {
                                    let t = Math.sqrt(a.t1(this, this.target)) / this.projectile.speed / 2,
                                        e = this.target.x + this.target.velocity.x * t,
                                        i = this.target.y + this.target.velocity.y * t;
                                    this.facing = Math.atan2(i - this.y, e - this.x)
                                }
                                if (("Bumblebee" === this.config.name || 0 < this.target?.health.ratio) && this.projectile.tick >= this.projectile.cooldown)
                                    if (this.projectile.tick = 0, this.projectile.multiShot)
                                        for (let t = 0; t < this.projectile.multiShot.count; t++) setTimeout(() => {
                                            if (!this.health.isDead && null !== this.target && !this.target.health.isDead) {
                                                var t = new u(this, -1, -1);
                                                t.define(n.GJ[this.projectile.petalIndex], this.rarity), t.index = this.projectile.petalIndex, t.size = this.size * this.projectile.size, t.health.set(this.projectile.health), t.damage = this.projectile.damage, t.speed = this.projectile.speed, t.launched = !0, t.range = this.projectile.range, t.spinSpeed = 0, t.nullCollision = this.projectile.nullCollision;
                                                let e = this.facing;
                                                0 < this.projectile.multiShot.spread && (e += (Math.random() - .5) * this.projectile.multiShot.spread, t.speed *= 1 + (Math.random() - .5) * this.projectile.multiShot.spread), t.facing = t.moveAngle = e
                                            }
                                        }, t * this.projectile.multiShot.delay);
                                    else {
                                        let t = new u(this, -1, -1);
                                        t.define(n.GJ[this.projectile.petalIndex], this.rarity), t.index = this.projectile.petalIndex, t.size = this.size * this.projectile.size, t.health.set(this.projectile.health), t.damage = this.projectile.damage, t.speed = this.projectile.speed, t.launched = !0, t.range = this.projectile.range, t.spinSpeed = 0, t.nullCollision = this.projectile.nullCollision, t.facing = t.moveAngle = this.facing, "Tank" === this.config.name && (t.x += Math.cos(this.facing) * this.size * 1.25, t.y += Math.sin(this.facing) * this.size * 1.25)
                                    }
                            }
                            this.bindToRoom(), super.update()
                        }
                    }
                    collide() {
                        var t;
                        super.collide(), this.collideTerrain(), this.targetTick--, this.aggressive && ((this.targetTick <= 0 || null === this.target || this.target.health.isDead) && (this.targetTick = 25 + 100 * Math.random() | 0, this.target = this.findTarget(12 * this.size + 50)), 0 < this.target?.health.ratio) && this.config.tiers[this.rarity].lightning && (t = this.config.tiers[this.rarity].lightning, this.extraTicker--, this.extraTicker <= 0) && (new v(this).define(t.damage, t.range, t.bounces).bounce(), this.extraTicker = t.cooldown * (.95 + .1 * Math.random()))
                    }
                    destroy() {
                        if (this.deathEvent && this.deathEvent(), super.destroy(), !this.friendly && this.countsTowardsMobCount && o.A.livingMobCount--, this.givesXP) {
                            var t = this.getTopDamagers(3, s.wv.PLAYER);
                            let e = "";
                            if (h.A.resolveLooters(this.getTopDamagers(1 / 0, s.wv.PLAYER), this.health.maxHealth).forEach(({
                                    client: t
                                }) => {
                                    t.addXP((.3 * Math.random() + .7) * Math.pow(3, this.rarity + 1)), this.friendly || t.recordMobKill(this.index, this.rarity);
                                    var i, s, e = [];
                                    for (i of n.ey[this.index].drops) Math.random() > i.chance || (s = a.jd(this.rarity, t.highestRarity + 5)) < i.minRarity || e.push(new b(this, t, i.index, s));
                                    for (let t = 0; t < e.length; t++) e[t].x += 30 * Math.cos(t / e.length * Math.PI * 2), e[t].y += 30 * Math.sin(t / e.length * Math.PI * 2)
                                }), !1 === this.config.isSystem && !this.friendly && !["Queen Ant Egg", "Termite Overmind Egg", "Queen Fire Ant Egg"].includes(this.config.name) && this.rarity >= o.A.announceRarity) {
                                if (0 < t.length) {
                                    e = a.Br(s.cK[this.rarity].name, !0) + " " + this.config.name + " was killed by ";
                                    for (let i = 0, s = t.length; i < s; i++)
                                        if (o.A.clients.has(t[i].clientID)) {
                                            let a = o.A.clients.get(t[i].clientID).username;
                                            e += i === s - 1 ? 1 === s ? a : 2 === s ? " and " + a : ", and " + a : 0 === i ? a : ", " + a
                                        }
                                } else e = a.Br(s.cK[this.rarity].name, !0) + " " + this.config.name + " despawned";
                                o.A.clients.forEach(t => t.systemMessage(e, s.cK[this.rarity].color))
                            }
                        }
                    }
                }
                class b {
                    static idAccumulator = 1;
                    constructor(t = {
                        x: 0,
                        y: 0
                    }, e, i, s) {
                        this.id = b.idAccumulator++, this.x = t.x, this.y = t.y, this.client = e, this.size = 30, this.index = i, this.rarity = s, this.duration = 20 * Math.pow(1.1, s), this.creation = performance.now(), this.client.addDrop(this), o.A.drops.set(this.id, this)
                    }
                    update() {
                        var t;
                        this.creation + 1e3 * this.duration < performance.now() && this.destroy(), null === this.client.body || this.client.body.health.isDead || (t = this.x - this.client.body.x) * t + (t = this.y - this.client.body.y) * t < Math.pow(this.size + this.client.body.size + this.client.body.extraPickupRange, 2) && this.client.pickupDrop(this) && this.destroy()
                    }
                    destroy() {
                        this.client.removeDrop(this), o.A.drops.delete(this.id)
                    }
                }
                class w {
                    static idAccum = 1;
                    constructor(t, e, i, s, a = t.rarity ?? 0) {
                        this.id = w.idAccum++, this.parent = t, this.x = e.x, this.y = e.y, this.size = i, this.createdAt = Date.now(), this.timer = s, this.rarity = a, o.A.pentagrams.set(this.id, this), setTimeout(this.destroy.bind(this), s), this.damage = Math.pow(this.rarity + 1, 3), this.poisonDamage = .5 / 22.5 * Math.pow(this.rarity + 1, 3), this.poisonTime = 112.5, this.speedDebuff = .75, this.speedDebuffTime = 112.5
                    }
                    define(t, e, i, s, a) {
                        return this.damage = t, this.poisonDamage = e, this.poisonTime = i, this.speedDebuff = s, this.speedDebuffTime = a, this
                    }
                    destroy() {
                        o.A.pentagrams.delete(this.id), this.parent.health.isDead || o.A.entities.forEach(t => {
                            var e;
                            t.parent.id !== this.parent.id && t.parent.team !== this.parent.team && (e = this.x - t.x) * e + (e = this.y - t.y) * e < this.size * this.size && (t.health.damage(this.damage), t.parent && "Leech" === t.config?.name ? (t.parent.damagedBy[this.parent.id] ??= [0, this.parent.type, this.parent.type === s.wv.PLAYER ? this.parent.name : this.parent.index, this.parent.type === s.wv.PLAYER && this.parent.client ? this.parent.client.id : null], t.parent.damagedBy[this.parent.id][0] += this.damage) : (t.damagedBy[this.parent.id] ??= [0, this.parent.type, this.parent.type === s.wv.PLAYER ? this.parent.name : this.parent.index, this.parent.type === s.wv.PLAYER && this.parent.client ? this.parent.client.id : null], t.damagedBy[this.parent.id][0] += this.damage), t.poison.timer = this.poisonTime, t.poison.damage = this.poisonDamage, t.speedDebuff.timer = this.speedDebuffTime, t.speedDebuff.multiplier = this.speedDebuff)
                        })
                    }
                }
                class v {
                    static idAccum = 1;
                    constructor(t) {
                        this.id = v.idAccum++, this.parent = t, this.points = [{
                            x: t.x,
                            y: t.y,
                            id: -1
                        }], this.damage = 0, this.range = 0, this.bounces = 0, this.remainTick = 3, o.A.lightning.set(this.id, this)
                    }
                    define(t, e, i) {
                        return this.damage = t, this.range = e, this.bounces = i, this
                    }
                    bounce() {
                        for (let t = 0; t < this.bounces; t++) {
                            let t = this.points[this.points.length - 1],
                                e = o.A.spatialHash.retrieve({
                                    _AABB: {
                                        x1: t.x - this.range,
                                        y1: t.y - this.range,
                                        x2: t.x + this.range,
                                        y2: t.y + this.range
                                    }
                                }),
                                i = null,
                                a = 1 / 0;
                            if (e.forEach(e => {
                                    var n;
                                    e.parent.id === this.parent.id || e.parent.team === this.parent.team || this.points.some(t => t.id === e.id) || e.type === s.wv.PETAL && !e.attractsLightning || (e.type === s.wv.PETAL ? (i = e, a = 0) : (n = (n = t.x - e.x) * n + (n = t.y - e.y) * n) < a && (i = e, a = n))
                                }), null === i) break;
                            if (this.points.push({
                                    x: i.x,
                                    y: i.y,
                                    id: i.id
                                }), i.type === s.wv.PETAL) break
                        }
                        for (let t = 1; t < this.points.length; t++) {
                            var e = o.A.entities.get(this.points[t].id);
                            !e || e.type === s.wv.PLAYER && (this.points[t].x += Math.random() * e.size * 2 - e.size, this.points[t].y += Math.random() * e.size * 2 - e.size, a.t1(this.points[t], e) > e.size * e.size) || (e.health.damage(this.damage), e.parent && "Leech" === e.config?.name ? (e.parent.damagedBy[this.parent.id] ??= [0, this.parent.type, this.parent.type === s.wv.PLAYER ? this.parent.name : this.parent.index, this.parent.type === s.wv.PLAYER && this.parent.client ? this.parent.client.id : null], e.parent.damagedBy[this.parent.id][0] += this.damage) : (e.damagedBy[this.parent.id] ??= [0, this.parent.type, this.parent.type === s.wv.PLAYER ? this.parent.name : this.parent.index, this.parent.type === s.wv.PLAYER && this.parent.client ? this.parent.client.id : null], e.damagedBy[this.parent.id][0] += this.damage), e.type === s.wv.MOB && e.neutral && (e.target = this.parent))
                        }
                    }
                    update() {
                        this.remainTick-- <= 0 && this.destroy()
                    }
                    destroy() {
                        o.A.lightning.delete(this.id)
                    }
                }
                class M {
                    constructor(t, e, i, s, a) {
                        this.numSides = t.length, this.numPoints = 2 * this.numSides, this.sides = new Float32Array(this.numPoints), this.points = new Float32Array(this.numPoints), this.x = 0, this.y = 0, this.radius = 0, this.rotation = 0, this._AABB = {
                            x1: 0,
                            y1: 0,
                            x2: 0,
                            y2: 0
                        };
                        for (let e = 0; e < this.numSides; e++) this.sides[2 * e] = t[e].x, this.sides[2 * e + 1] = t[e].y;
                        this.transform(e, i, s, a)
                    }
                    transform(t, e, i, s) {
                        if (this.x !== t || this.y !== e || this.radius !== i || this.rotation !== s) {
                            var a = Math.cos(s),
                                n = Math.sin(s);
                            for (let s = 0; s < this.numPoints; s += 2) {
                                var o = this.sides[s],
                                    r = this.sides[s + 1];
                                this.points[s] = t + (o * a - r * n) * i, this.points[s + 1] = e + (o * n + r * a) * i
                            }
                            this.x = t, this.y = e, this.radius = i, this.rotation = s, this._AABB = this.getAABB()
                        }
                    }
                    getAABB() {
                        let t = 1 / 0,
                            e = 1 / 0,
                            i = -1 / 0,
                            s = -1 / 0;
                        for (let a = 0; a < this.numPoints; a += 2) {
                            var n = this.points[a],
                                o = this.points[a + 1];
                            n < t && (t = n), o < e && (e = o), n > i && (i = n), o > s && (s = o)
                        }
                        return {
                            x1: t,
                            y1: e,
                            x2: i,
                            y2: s
                        }
                    }
                    pointIsInside(t, e) {
                        let i = !1,
                            s = this.points[this.numPoints - 2],
                            a = this.points[this.numPoints - 1];
                        for (let n = 0; n < this.numPoints; n += 2) {
                            var o = this.points[n],
                                r = this.points[n + 1];
                            e < a != e < r && t < (o - s) * (e - a) / (r - a) + s && (i = !i), s = o, a = r
                        }
                        return i
                    }
                    circleIntersectsEdge(t, e, i, s, a, n, o) {
                        var i = i - t,
                            s = s - e,
                            c = Math.max(0, Math.min(1, (i * (a - t) + s * (n - e)) / (i * i + s * s))),
                            t = t + i * c - a,
                            i = e + s * c - n;
                        return t * t + i * i <= o * o
                    }
                    circleIntersects(t, e, i) {
                        if (this.pointIsInside(t, e)) return !0;
                        for (let s = 0; s < this.numPoints; s += 2)
                            if (this.circleIntersectsEdge(this.points[s], this.points[s + 1], this.points[(s + 2) % this.numPoints], this.points[(s + 3) % this.numPoints], t, e, i)) return !0;
                        return !1
                    }
                    getClosestPointOnEdge(t, e, i, s, a, n) {
                        i -= t, s -= e, a = Math.max(0, Math.min(1, (i * (a - t) + s * (n - e)) / (i * i + s * s)));
                        return {
                            x: t + i * a,
                            y: e + s * a
                        }
                    }
                    resolve(t, e, i) {
                        i += 3;
                        let s = 1 / 0,
                            a = null;
                        for (let i = 0; i < this.numPoints; i += 2) {
                            let n = this.getClosestPointOnEdge(this.points[i], this.points[i + 1], this.points[(i + 2) % this.numPoints], this.points[(i + 3) % this.numPoints], t, e),
                                o = n.x - t,
                                r = n.y - e,
                                h = o * o + r * r;
                            h < s && (s = h, a = n)
                        }
                        let n = a.x - t,
                            o = a.y - e,
                            r = Math.atan2(o, n),
                            h = (t = a.x - Math.cos(r) * i, e = a.y - Math.sin(r) * i, Math.atan2(e - a.y, t - a.x));
                        return this.pointIsInside(t, e) && (h += Math.PI), {
                            x: a.x + Math.cos(h) * i,
                            y: a.y + Math.sin(h) * i,
                            angle: h
                        }
                    }
                }
                class E {
                    static idAccum = 1;
                    constructor(t, e, i) {
                        this.id = E.idAccum++, this.x = t.x, this.y = t.y, this.size = e;
                        t = s.ai(i);
                        this.type = t.id, this.polygon = new M(t.terrain, this.x, this.y, this.size, 0), this.gridX = 0, this.gridY = 0, o.A.terrain.set(this.id, this)
                    }
                    destroy() {
                        o.A.terrain.delete(this.id), o.A.updateTerrain()
                    }
                }
            },
            830(t, e, i) {
                i.d(e, {
                    A: () => j
                });
                var s = i(110),
                    a = i(111),
                    n = i(904),
                    o = i(446),
                    r = i(874);
                let h = new class {
                    maxAttempts = [2, 4, 7, 13, 25, 50, 100, 200, 500, 1e3, 2e3];
                    calculateChance(t, e) {
                        return t < o.cK.length - 1 ? 1 / Math.max(1, this.maxAttempts[t] - e) : 0
                    }
                    handleCraftRequest(t, e, i, a) {
                        var n = o.cK[e]?.name,
                            r = o.cK[e + 1]?.name,
                            h = o.GJ[i].name;
                        if (t.inventory[n][i] ??= 0, "Basic" === h) return t.talk(s.de.CRAFT_RESULT, {
                            error: !0,
                            errorMsg: "Error: You cannot craft Basics!"
                        });
                        if (e >= o.cK.length - 1 || void 0 === r) return t.talk(s.de.CRAFT_RESULT, {
                            error: !0,
                            errorMsg: `Error: You cannot craft using ${n} petals!`
                        });
                        if (1e6 < a) return t.talk(s.de.CRAFT_RESULT, {
                            error: !0,
                            errorMsg: "Error: You cannot craft using more than 1,000,000 petals at a time!"
                        });
                        if (a > t.inventory[n][i]) return t.talk(s.de.CRAFT_RESULT, {
                            error: !0,
                            errorMsg: "Error: You cannot craft using petals that you do not own!"
                        });
                        if (t.handlingCraft) return t.talk(s.de.CRAFT_RESULT, {
                            error: !0,
                            errorMsg: "Error: Already processing another craft request!"
                        });
                        t.handlingCraft = !0;
                        let l = 0,
                            d = 0;
                        for (; 5 <= a && 5 <= t.inventory[n][i];) {
                            d++;
                            let s = this.calculateChance(e, t.craftAttempts[n][i]);
                            if (Math.random() < s) t.inventory[r][i] ??= 0, t.inventory[r][i]++, a -= 5, t.inventory[n][i] -= 5, t.craftAttempts[n][i] = 0, l++;
                            else {
                                let e = Math.floor(1 + 4 * Math.random());
                                a -= e, t.inventory[n][i] -= e, t.craftAttempts[n][i]++
                            }
                        }
                        return t.handlingCraft = !1, t.talk(s.de.CRAFT_RESULT, {
                            error: !1,
                            rarity: e,
                            petalId: i,
                            crafted: l,
                            attempts: d,
                            pity: this.calculateChance(e, t.craftAttempts[n][i])
                        })
                    }
                };
                var l = i(984);
                let d = [],
                    c = (fetch(("undefined" != typeof Bun ? Bun.env.GAME_SERVER : "") + "/profanity.txt").then(t => t.text()).then(t => {
                        d.push(...t.replaceAll("\r", "").split("\n").map(t => t.trim())), console.log("Profanity list loaded", d.length, "words")
                    }), [/\b([sŚśṤṥŜŝŠšṦṧṠṡŞşṢṣṨṩȘșS̩s̩ꞨꞩⱾȿꟅʂᶊᵴ][a4ÁáÀàĂăẮắẰằẴẵẲẳÂâẤấẦầẪẫẨẩǍǎÅåǺǻÄäǞǟÃãȦȧǠǡĄąĄ́ą́Ą̃ą̃ĀāĀ̀ā̀ẢảȀȁA̋a̋ȂȃẠạẶặẬậḀḁȺⱥꞺꞻᶏẚＡａ][nŃńǸǹŇňÑñṄṅŅņṆṇṊṋṈṉN̈n̈ƝɲŊŋꞐꞑꞤꞥᵰᶇɳȵꬻꬼИиПпＮｎ][dĎďḊḋḐḑD̦d̦ḌḍḒḓḎḏĐđÐðƉɖƊɗᵭᶁᶑȡ])*[nŃńǸǹŇňÑñṄṅŅņṆṇṊṋṈṉN̈n̈ƝɲŊŋꞐꞑꞤꞥᵰᶇɳȵꬻꬼИиПпＮｎ]+[iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌoÓóÒòŎŏÔôỐốỒồỖỗỔổǑǒÖöȪȫŐőÕõṌṍṎṏȬȭȮȯO͘o͘ȰȱØøǾǿǪǫǬǭŌōṒṓṐṑỎỏȌȍȎȏƠơỚớỜờỠỡỞởỢợỌọỘộO̩o̩Ò̩ò̩Ó̩ó̩ƟɵꝊꝋꝌꝍⱺＯｏІіa4ÁáÀàĂăẮắẰằẴẵẲẳÂâẤấẦầẪẫẨẩǍǎÅåǺǻÄäǞǟÃãȦȧǠǡĄąĄ́ą́Ą̃ą̃ĀāĀ̀ā̀ẢảȀȁA̋a̋ȂȃẠạẶặẬậḀḁȺⱥꞺꞻᶏẚＡａ]*[gǴǵĞğĜĝǦǧĠġG̃g̃ĢģḠḡǤǥꞠꞡƓɠᶃꬶＧｇqꝖꝗꝘꝙɋʠ]+(l[e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅ]+t+|[e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅa4ÁáÀàĂăẮắẰằẴẵẲẳÂâẤấẦầẪẫẨẩǍǎÅåǺǻÄäǞǟÃãȦȧǠǡĄąĄ́ą́Ą̃ą̃ĀāĀ̀ā̀ẢảȀȁA̋a̋ȂȃẠạẶặẬậḀḁȺⱥꞺꞻᶏẚＡａ]*[rŔŕŘřṘṙŖŗȐȑȒȓṚṛṜṝṞṟR̃r̃ɌɍꞦꞧⱤɽᵲᶉꭉ]*|n[ÓóÒòŎŏÔôỐốỒồỖỗỔổǑǒÖöȪȫŐőÕõṌṍṎṏȬȭȮȯO͘o͘ȰȱØøǾǿǪǫǬǭŌōṒṓṐṑỎỏȌȍȎȏƠơỚớỜờỠỡỞởỢợỌọỘộO̩o̩Ò̩ò̩Ó̩ó̩ƟɵꝊꝋꝌꝍⱺＯｏ0]+[gǴǵĞğĜĝǦǧĠġG̃g̃ĢģḠḡǤǥꞠꞡƓɠᶃꬶＧｇqꝖꝗꝘꝙɋʠ]+|[a4ÁáÀàĂăẮắẰằẴẵẲẳÂâẤấẦầẪẫẨẩǍǎÅåǺǻÄäǞǟÃãȦȧǠǡĄąĄ́ą́Ą̃ą̃ĀāĀ̀ā̀ẢảȀȁA̋a̋ȂȃẠạẶặẬậḀḁȺⱥꞺꞻᶏẚＡａ]*)*[sŚśṤṥŜŝŠšṦṧṠṡŞşṢṣṨṩȘșS̩s̩ꞨꞩⱾȿꟅʂᶊᵴ]*\b/, /[fḞḟƑƒꞘꞙᵮᶂ]+[aÁáÀàĂăẮắẰằẴẵẲẳÂâẤấẦầẪẫẨẩǍǎÅåǺǻÄäǞǟÃãȦȧǠǡĄąĄ́ą́Ą̃ą̃ĀāĀ̀ā̀ẢảȀȁA̋a̋ȂȃẠạẶặẬậḀḁȺⱥꞺꞻᶏẚＡａ@4]+[gǴǵĞğĜĝǦǧĠġG̃g̃ĢģḠḡǤǥꞠꞡƓɠᶃꬶＧｇqꝖꝗꝘꝙɋʠ]+([ÓóÒòŎŏÔôỐốỒồỖỗỔổǑǒÖöȪȫŐőÕõṌṍṎṏȬȭȮȯO͘o͘ȰȱØøǾǿǪǫǬǭŌōṒṓṐṑỎỏȌȍȎȏƠơỚớỜờỠỡỞởỢợỌọỘộO̩o̩Ò̩ò̩Ó̩ó̩ƟɵꝊꝋꝌꝍⱺＯｏ0e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅiÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌ]+[tŤťṪṫŢţṬṭȚțṰṱṮṯŦŧȾⱦƬƭƮʈT̈ẗᵵƫȶ]+([rŔŕŘřṘṙŖŗȐȑȒȓṚṛṜṝṞṟR̃r̃ɌɍꞦꞧⱤɽᵲᶉꭉ]+[yÝýỲỳŶŷY̊ẙŸÿỸỹẎẏȲȳỶỷỴỵɎɏƳƴỾỿ]+|[rŔŕŘřṘṙŖŗȐȑȒȓṚṛṜṝṞṟR̃r̃ɌɍꞦꞧⱤɽᵲᶉꭉ]+[iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌ]+[e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅ]+)?)?[sŚśṤṥŜŝŠšṦṧṠṡŞşṢṣṨṩȘșS̩s̩ꞨꞩⱾȿꟅʂᶊᵴ]*\b/, /\b[kḰḱǨǩĶķḲḳḴḵƘƙⱩⱪᶄꝀꝁꝂꝃꝄꝅꞢꞣ]+[iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌyÝýỲỳŶŷY̊ẙŸÿỸỹẎẏȲȳỶỷỴỵɎɏƳƴỾỿ]+[kḰḱǨǩĶķḲḳḴḵƘƙⱩⱪᶄꝀꝁꝂꝃꝄꝅꞢꞣ]+[e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅ]([rŔŕŘřṘṙŖŗȐȑȒȓṚṛṜṝṞṟR̃r̃ɌɍꞦꞧⱤɽᵲᶉꭉ]+[yÝýỲỳŶŷY̊ẙŸÿỸỹẎẏȲȳỶỷỴỵɎɏƳƴỾỿ]+|[rŔŕŘřṘṙŖŗȐȑȒȓṚṛṜṝṞṟR̃r̃ɌɍꞦꞧⱤɽᵲᶉꭉ]+[iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌ]+[e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅ]+)?[sŚśṤṥŜŝŠšṦṧṠṡŞşṢṣṨṩȘșS̩s̩ꞨꞩⱾȿꟅʂᶊᵴ]*\b/, /\b[tŤťṪṫŢţṬṭȚțṰṱṮṯŦŧȾⱦƬƭƮʈT̈ẗᵵƫȶ]+[rŔŕŘřṘṙŖŗȐȑȒȓṚṛṜṝṞṟR̃r̃ɌɍꞦꞧⱤɽᵲᶉꭉ]+([aÁáÀàĂăẮắẰằẴẵẲẳÂâẤấẦầẪẫẨẩǍǎÅåǺǻÄäǞǟÃãȦȧǠǡĄąĄ́ą́Ą̃ą̃ĀāĀ̀ā̀ẢảȀȁA̋a̋ȂȃẠạẶặẬậḀḁȺⱥꞺꞻᶏẚＡａ4]+[nŃńǸǹŇňÑñṄṅŅņṆṇṊṋṈṉN̈n̈ƝɲŊŋꞐꞑꞤꞥᵰᶇɳȵꬻꬼИиПпＮｎ]+([iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌ]+[e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅ]+|[yÝýỲỳŶŷY̊ẙŸÿỸỹẎẏȲȳỶỷỴỵɎɏƳƴỾỿ]+|[e3ЄєЕеÉéÈèĔĕÊêẾếỀềỄễỂểÊ̄ê̄Ê̌ê̌ĚěËëẼẽĖėĖ́ė́Ė̃ė̃ȨȩḜḝĘęĘ́ę́Ę̃ę̃ĒēḖḗḔḕẺẻȄȅE̋e̋ȆȇẸẹỆệḘḙḚḛɆɇE̩e̩È̩è̩É̩é̩ᶒⱸꬴꬳＥｅ]+[rŔŕŘřṘṙŖŗȐȑȒȓṚṛṜṝṞṟR̃r̃ɌɍꞦꞧⱤɽᵲᶉꭉ]+|[oÓóÒòŎŏÔôỐốỒồỖỗỔổǑǒÖöȪȫŐőÕõṌṍṎṏȬȭȮȯO͘o͘ȰȱØøǾǿǪǫǬǭŌōṒṓṐṑỎỏȌȍȎȏƠơỚớỜờỠỡỞởỢợỌọỘộO̩o̩Ò̩ò̩Ó̩ó̩ƟɵꝊꝋꝌꝍⱺＯｏ]+[iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌ]+[dĎďḊḋḐḑD̦d̦ḌḍḒḓḎḏĐđÐðƉɖƊɗᵭᶁᶑȡ]+)|[oÓóÒòŎŏÔôỐốỒồỖỗỔổǑǒÖöȪȫŐőÕõṌṍṎṏȬȭȮȯO͘o͘ȰȱØøǾǿǪǫǬǭŌōṒṓṐṑỎỏȌȍȎȏƠơỚớỜờỠỡỞởỢợỌọỘộO̩o̩Ò̩ò̩Ó̩ó̩ƟɵꝊꝋꝌꝍⱺＯｏ]+[iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌ]+[dĎďḊḋḐḑD̦d̦ḌḍḒḓḎḏĐđÐðƉɖƊɗᵭᶁᶑȡ]+)[sŚśṤṥŜŝŠšṦṧṠṡŞşṢṣṨṩȘșS̩s̩ꞨꞩⱾȿꟅʂᶊᵴ]*\b/, /\b[cĆćĈĉČčĊċÇçḈḉȻȼꞒꞓꟄꞔƇƈɕ]+[ÓóÒòŎŏÔôỐốỒồỖỗỔổǑǒÖöȪȫŐőÕõṌṍṎṏȬȭȮȯO͘o͘ȰȱØøǾǿǪǫǬǭŌōṒṓṐṑỎỏȌȍȎȏƠơỚớỜờỠỡỞởỢợỌọỘộO̩o̩Ò̩ò̩Ó̩ó̩ƟɵꝊꝋꝌꝍⱺＯｏ0]{2,}[nŃńǸǹŇňÑñṄṅŅņṆṇṊṋṈṉN̈n̈ƝɲŊŋꞐꞑꞤꞥᵰᶇɳȵꬻꬼИиПпＮｎ]+[sŚśṤṥŜŝŠšṦṧṠṡŞşṢṣṨṩȘșS̩s̩ꞨꞩⱾȿꟅʂᶊᵴ]*\b/, /\b[cĆćĈĉČčĊċÇçḈḉȻȼꞒꞓꟄꞔƇƈɕ]+[hĤĥȞȟḦḧḢḣḨḩḤḥḪḫH̱ẖĦħⱧⱨꞪɦꞕΗНн]+[iÍíi̇́Ììi̇̀ĬĭÎîǏǐÏïḮḯĨĩi̇̃ĮįĮ́į̇́Į̃į̇̃ĪīĪ̀ī̀ỈỉȈȉI̋i̋ȊȋỊịꞼꞽḬḭƗɨᶖİiIıＩｉ1lĺľļḷḹl̃ḽḻłŀƚꝉⱡɫɬꞎꬷꬸꬹᶅɭȴＬｌ]+[nŃńǸǹŇňÑñṄṅŅņṆṇṊṋṈṉN̈n̈ƝɲŊŋꞐꞑꞤꞥᵰᶇɳȵꬻꬼИиПпＮｎ]+[kḰḱǨǩĶķḲḳḴḵƘƙⱩⱪᶄꝀꝁꝂꝃꝄꝅꞢꞣ]+[sŚśṤṥŜŝŠšṦṧṠṡŞşṢṣṨṩȘșS̩s̩ꞨꞩⱾȿꟅʂᶊᵴ]*\b/]);
                class g {
                    id = 0;
                    name = "";
                    nameColor = "#FFFFFF";
                    rarity = 0;
                    level = 0;
                    isNew = !0;
                    x = 0;
                    y = 0;
                    size = 0;
                    facing = 0;
                    flags = 0;
                    healthRatio = 1;
                    shieldRatio = 0;
                    team = 0;
                    wearing = 0;
                    updatePosition = !1;
                    updateSize = !1;
                    updateFacing = !1;
                    updateFlags = !1;
                    updateHealth = !1;
                    updateDisplay = !1;
                    update(t) {
                        this.x === t.x && this.y === t.y || (this.x = t.x, this.y = t.y, this.updatePosition = !0), this.size !== t.size && (this.size = t.size, this.updateSize = !0), this.facing !== t.facing && (this.facing = t.facing, this.updateFacing = !0);
                        let e = 0;
                        0 < t.hit && (e |= s.so.HIT), t.attack && (e |= s.so.ATTACK), t.defend && (e |= s.so.DEFEND), 0 < t.poison.timer && (e |= s.so.POISON);
                        var i = Math.min(255, Math.max(0, t.team < 0 ? -t.team : 0));
                        i !== this.team && (this.team = i, e |= s.so.TDM);
                        let a = 0;
                        for (let e in s.DQ) 0 < t.wearing[s.DQ[e]] && (a |= s.DQ[e]);
                        a !== this.wearing && (this.wearing = a, e |= s.so.WEARABLES), e !== this.flags && (this.flags = e, this.updateFlags = !0), this.healthRatio === t.health.ratio && this.shieldRatio === t.health.shieldRatio || (this.healthRatio = t.health.ratio, this.shieldRatio = t.health.shieldRatio, this.updateHealth = !0), this.rarity === t.rarity && this.level === t.level && this.name === t.name && this.nameColor === t.nameColor || (this.rarity = t.rarity, this.level = t.level, this.name = t.name, this.nameColor = t.nameColor, this.updateDisplay = !0)
                    }
                    pipe(t) {
                        (this.isNew || this.updatePosition || this.updateSize || this.updateFacing || this.updateFlags || this.updateHealth || this.updateDisplay) && (this.isNew ? (this.isNew = !1, this.updatePosition = !1, this.updateSize = !1, this.updateFacing = !1, this.updateFlags = !1, t.setUint32(this.id), t.setUint8(s.w6.NEW), t.setStringUTF8(this.name), t.setStringUTF8(this.nameColor), t.setUint8(this.rarity), t.setUint16(this.level), t.setFloat32(this.x), t.setFloat32(this.y), t.setFloat32(this.size), t.setFloat32(this.facing), t.setUint8(this.flags), this.flags & s.so.TDM && t.setUint8(this.team), this.flags & s.so.WEARABLES && t.setUint8(this.wearing), t.setUint8(255 * this.healthRatio + .5 | 0), t.setUint8(255 * this.shieldRatio + .5 | 0)) : (t.setUint32(this.id), t.setUint8((this.updatePosition ? s.w6.POSITION : 0) | (this.updateSize ? s.w6.SIZE : 0) | (this.updateFacing ? s.w6.FACING : 0) | (this.updateFlags ? s.w6.FLAGS : 0) | (this.updateHealth ? s.w6.HEALTH : 0) | (this.updateDisplay ? s.w6.DISPLAY : 0)), this.updatePosition && (this.updatePosition = !1, t.setFloat32(this.x), t.setFloat32(this.y)), this.updateSize && (this.updateSize = !1, t.setFloat32(this.size)), this.updateFacing && (this.updateFacing = !1, t.setFloat32(this.facing)), this.updateFlags && (this.updateFlags = !1, t.setUint8(this.flags), this.flags & s.so.TDM && t.setUint8(this.team), this.flags & s.so.WEARABLES) && t.setUint8(this.wearing), this.updateHealth && (this.updateHealth = !1, t.setUint8(255 * this.healthRatio + .5 | 0), t.setUint8(255 * this.shieldRatio + .5 | 0)), this.updateDisplay && (this.updateDisplay = !1, t.setStringUTF8(this.name), t.setStringUTF8(this.nameColor), t.setUint8(this.rarity), t.setUint16(this.level))))
                    }
                }
                class p {
                    id = 0;
                    index = 0;
                    rarity = 0;
                    isNew = !0;
                    x = 0;
                    y = 0;
                    size = 0;
                    facing = 0;
                    hit = !1;
                    updatePosition = !1;
                    updateSize = !1;
                    updateFacing = !1;
                    updateFlags = !1;
                    update(t) {
                        this.x === t.x && this.y === t.y || (this.x = t.x, this.y = t.y, this.updatePosition = !0), this.size !== t.size && (this.size = t.size, this.updateSize = !0), this.facing !== t.facing && (this.facing = t.facing, this.updateFacing = !0), this.hit !== t.hit && (this.hit = 0 < t.hit, this.updateFlags = !0)
                    }
                    pipe(t) {
                        (this.isNew || this.updatePosition || this.updateSize || this.updateFacing || this.updateFlags) && (this.isNew ? (this.isNew = !1, this.updatePosition = !1, this.updateSize = !1, this.updateFacing = !1, this.updateFlags = !1, t.setUint32(this.id), t.setUint8(s.w6.NEW), t.setUint8(this.index), t.setUint8(this.rarity), t.setFloat32(this.x), t.setFloat32(this.y), t.setFloat32(this.size), t.setFloat32(this.facing), t.setUint8(this.hit ? s.so.HIT : 0)) : (t.setUint32(this.id), t.setUint8((this.updatePosition ? s.w6.POSITION : 0) | (this.updateSize ? s.w6.SIZE : 0) | (this.updateFacing ? s.w6.FACING : 0) | (this.updateFlags ? s.w6.FLAGS : 0)), this.updatePosition && (this.updatePosition = !1, t.setFloat32(this.x), t.setFloat32(this.y)), this.updateSize && (this.updateSize = !1, t.setFloat32(this.size)), this.updateFacing && (this.updateFacing = !1, t.setFloat32(this.facing)), this.updateFlags && (this.updateFlags = !1, t.setUint8(this.hit ? s.so.HIT : 0))))
                    }
                }
                class u {
                    id = 0;
                    index = 0;
                    rarity = 0;
                    isNew = !0;
                    x = 0;
                    y = 0;
                    size = 0;
                    facing = 0;
                    flags = 0;
                    healthRatio = 1;
                    ropeBodies = [];
                    updatePosition = !1;
                    updateSize = !1;
                    updateFacing = !1;
                    updateFlags = !1;
                    updateHealth = !1;
                    updateRopeBodies = !1;
                    update(t) {
                        this.x === t.x && this.y === t.y || (this.x = t.x, this.y = t.y, this.updatePosition = !0), this.size !== t.size && (this.size = t.size, this.updateSize = !0), this.facing !== t.facing && (this.facing = t.facing, this.updateFacing = !0);
                        let e = 0;
                        if (0 < t.hit && (e |= s.so.HIT), 0 < t.ropeBodies?.length) {
                            this.updateRopeBodies = !0, this.ropeBodies = [{
                                x: 0,
                                y: 0
                            }];
                            for (let i = 0; i < t.ropeBodies.length; i++) 0 < t.ropeBodies[i].hit && 0 == (e & s.so.HIT) && (e |= s.so.HIT), this.ropeBodies.push({
                                x: (t.ropeBodies[i].x - this.x) / this.size,
                                y: (t.ropeBodies[i].y - this.y) / this.size
                            })
                        }
                        null !== t.target && (e |= s.so.ATTACK), 0 < t.poison.timer && (e |= s.so.POISON), t.friendly && (e |= s.so.FRIEND), e !== this.flags && (this.flags = e, this.updateFlags = !0), this.healthRatio !== t.health.ratio && (this.healthRatio = t.health.ratio, this.updateHealth = !0)
                    }
                    pipe(t) {
                        if (this.isNew || this.updatePosition || this.updateSize || this.updateFacing || this.updateFlags || this.updateHealth || this.updateRopeBodies)
                            if (this.isNew) this.isNew = !1, this.updatePosition = !1, this.updateSize = !1, this.updateFacing = !1, this.updateFlags = !1, t.setUint32(this.id), t.setUint8(s.w6.NEW), t.setUint8(this.index), t.setUint8(this.rarity), t.setFloat32(this.x), t.setFloat32(this.y), t.setFloat32(this.size), t.setFloat32(this.facing), t.setUint8(this.flags), t.setUint8(255 * this.healthRatio + .5 | 0);
                            else if (t.setUint32(this.id), t.setUint8((this.updatePosition ? s.w6.POSITION : 0) | (this.updateSize ? s.w6.SIZE : 0) | (this.updateFacing ? s.w6.FACING : 0) | (this.updateFlags ? s.w6.FLAGS : 0) | (this.updateHealth ? s.w6.HEALTH : 0) | (this.updateRopeBodies ? s.w6.ROPE_BODIES : 0)), this.updatePosition && (this.updatePosition = !1, t.setFloat32(this.x), t.setFloat32(this.y)), this.updateSize && (this.updateSize = !1, t.setFloat32(this.size)), this.updateFacing && (this.updateFacing = !1, t.setFloat32(this.facing)), this.updateFlags && (this.updateFlags = !1, t.setUint8(this.flags)), this.updateHealth && (this.updateHealth = !1, t.setUint8(255 * this.healthRatio + .5 | 0)), this.updateRopeBodies) {
                            this.updateRopeBodies = !1, t.setUint8(this.ropeBodies.length);
                            for (let e = 0; e < this.ropeBodies.length; e++) t.setFloat32(this.ropeBodies[e].x), t.setFloat32(this.ropeBodies[e].y)
                        }
                    }
                }
                class m {
                    id = 0;
                    isNew = !0;
                    x = 0;
                    y = 0;
                    size = 0;
                    creation = 0;
                    timer = 0;
                    pipe(t) {
                        this.isNew && (this.isNew = !1, t.setUint32(this.id), t.setUint8(s.w6.NEW), t.setFloat32(this.x), t.setFloat32(this.y), t.setFloat32(this.size), t.setStringUTF8(this.creation), t.setUint32(this.timer + .5 | 0))
                    }
                    kill(t) {
                        t.setUint32(this.id), t.setUint8(s.w6.DIE)
                    }
                }
                class y {
                    x = 0;
                    y = 0;
                    fov = 500;
                    lightingBoost = 0;
                    playerCache = new Map;
                    petalCache = new Map;
                    mobCache = new Map;
                    markerCache = new Map;
                    lightningCache = new Set;
                    dropsToAdd = [];
                    dropsToRemove = [];
                    see(t) {
                        let e = a.A.viewsSpatialHash.retrieve({
                            _AABB: {
                                x1: this.x - this.fov / 1.85,
                                y1: this.y - this.fov / 1.85,
                                x2: this.x + this.fov / 1.85,
                                y2: this.y + this.fov / 1.85
                            }
                        });
                        e.forEach(t => {
                            switch (t.type) {
                                case s.wv.PLAYER:
                                    var e;
                                    this.playerCache.has(t.id) || ((e = new g).id = t.id, e.name = t.name, e.nameColor = t.nameColor, e.isNew = !0, this.playerCache.set(t.id, e)), this.playerCache.get(t.id).update(t);
                                    break;
                                case s.wv.PETAL:
                                    if (!this.petalCache.has(t.id)) {
                                        let e = new p;
                                        e.id = t.id, e.index = t.index, e.rarity = t.rarity, e.isNew = !0, this.petalCache.set(t.id, e)
                                    }
                                    this.petalCache.get(t.id).update(t);
                                    break;
                                case s.wv.MOB:
                                    if (t.lastSeen = performance.now(), !this.mobCache.has(t.id)) {
                                        let e = new u;
                                        e.id = t.id, e.index = t.index, e.rarity = t.rarity, e.isNew = !0, this.mobCache.set(t.id, e)
                                    }
                                    this.mobCache.get(t.id).update(t)
                            }
                        }), this.playerCache.forEach(i => {
                            e.has(i.id) ? i.pipe(t) : (t.setUint32(i.id), t.setUint8(s.w6.DIE), this.playerCache.delete(i.id))
                        }), t.setUint32(0), this.petalCache.forEach(i => {
                            e.has(i.id) ? i.pipe(t) : (t.setUint32(i.id), t.setUint8(s.w6.DIE), this.petalCache.delete(i.id))
                        }), t.setUint32(0), this.mobCache.forEach(i => {
                            e.has(i.id) ? i.pipe(t) : (t.setUint32(i.id), t.setUint8(s.w6.DIE), this.mobCache.delete(i.id))
                        }), t.setUint32(0), this.dropsToAdd.forEach(e => {
                            t.setUint32(e.id), t.setFloat32(e.x), t.setFloat32(e.y), t.setFloat32(e.size), t.setUint8(e.index), t.setUint8(e.rarity), t.setUint16(e.duration)
                        }), t.setUint32(0), this.dropsToRemove.forEach(e => {
                            t.setUint32(e.id)
                        }), t.setUint32(0), this.dropsToAdd.length = 0, this.dropsToRemove.length = 0, a.A.pentagrams.forEach(e => {
                            var i;
                            this.markerCache.has(e.id) || ((i = new m).id = e.id, i.isNew = !0, i.x = e.x, i.y = e.y, i.size = e.size, i.creation = e.createdAt, i.timer = e.timer, this.markerCache.set(e.id, i), i.pipe(t))
                        }), this.markerCache.forEach(e => {
                            a.A.pentagrams.has(e.id) || (e.kill(t), this.markerCache.delete(e.id))
                        }), t.setUint32(0), a.A.lightning.forEach(e => {
                            if (!this.lightningCache.has(e.id)) {
                                t.setUint32(e.id), t.setUint16(e.points.length);
                                for (var i of e.points) t.setFloat32(i.x), t.setFloat32(i.y);
                                this.lightningCache.add(e.id)
                            }
                        }), t.setUint32(0), this.lightningCache.forEach(t => {
                            a.A.lightning.has(t) || this.lightningCache.delete(t)
                        })
                    }
                }
                class f {
                    constructor(t) {
                        this.userId = t.userId, this.username = t.username, this.level = t.level, this.xp = t.xp, this.slots = t.slots, this.secondarySlots = t.secondarySlots, this.body = t.body, this.team = t.team, this.inventory = t.inventory, this.craftAttempts = t.craftAttempts, this.mobsKilled = t.mobsKilled, C.disconnects.set(this.userId, this), this.body && (this.body.client = null), this.timeout = setTimeout(() => {
                            C.disconnects.delete(this.userId), this.body && !this.body.health.isDead && this.body.destroy()
                        }, 864e5)
                    }
                }
                let b = "#7eef6d",
                    w = "#ff5555";
                class T {
                    static requests = new Map;
                    static declined = new Map;
                    static pairKey(t, e) {
                        return `${t.userId??t.username}>` + (e.userId ?? e.username)
                    }
                    static find(t) {
                        var e = t.toLowerCase();
                        for (let t of a.A.clients.values())
                            if (t.verified && t.username.toLowerCase() === e) return t;
                        return null
                    }
                    static handleCommand(t, e) {
                        var s, e = /^\/trade(?:\s+([\s\S]*))?$/i.exec(e);
                        return !!e && ((s = performance.now()) - t.lastTradeCommand < 500 || (t.lastTradeCommand = s, T.request(t, (e[1] ?? "").trim())), !0)
                    }
                    static request(t, e) {
                        if (!e) return t.systemMessage("Usage: /trade [username]", "#ffaa00");
                        let i = T.find(e);
                        if (!i || i === t) return t.systemMessage("Player not found.", w);
                        if (t.trade) return t.systemMessage("You are already in a trade.", w);
                        if (i.trade) return t.systemMessage(i.username + " is busy.", w);
                        e = i.id + ">" + t.id;
                        if (T.requests.delete(e)) return t.talk(s.de.TRADE, {
                            request: null
                        }), new T(i, t);
                        e = (T.declined.get(T.pairKey(t, i)) ?? 0) - Date.now();
                        if (0 < e) return t.systemMessage(`${i.username} declined your trade. Try again in ${Math.ceil(e/6e4)} min.`, w);
                        let r = t.id + ">" + i.id,
                            h = {};
                        T.requests.set(r, h), setTimeout(() => {
                            T.requests.get(r) === h && (T.requests.delete(r), a.A.clients.get(i.id) === i) && i.talk(s.de.TRADE, {
                                request: null
                            })
                        }, 3e4), t.systemMessage(`Trade request sent to ${i.username}.`, "#5a9fdb"), i.talk(s.de.TRADE, {
                            request: t.username
                        })
                    }
                    static respond(t, e, i) {
                        var e = T.find(e),
                            n = e && e.id + ">" + t.id;
                        return t.talk(s.de.TRADE, {
                            request: null
                        }), e && T.requests.has(n) ? i ? T.request(t, e.username) : (T.requests.delete(n), T.declined.set(T.pairKey(e, t), Date.now() + 6e5), void e.systemMessage(t.username + " declined your trade request.", w)) : t.systemMessage("That trade request has expired.", w)
                    }
                    static handleAction(t, e) {
                        let i;
                        try {
                            i = JSON.parse(e)
                        } catch {
                            return
                        }
                        if ("accept" === i?.a || "decline" === i?.a) return T.respond(t, String(i.name ?? ""), "accept" === i.a);
                        t.trade?.act(t, i ?? {})
                    }
                    static leave(t) {
                        t.trade?.close(t.username + " cancelled the trade.", t)
                    }
                    static move(t, e, i) {
                        for (var [s, a] of t) {
                            let [t, n] = s.split(":").map(Number), r = o.cK[t].name;
                            e.inventory[r][n] -= a, i.inventory[r][n] = (i.inventory[r][n] ?? 0) + a
                        }
                    }
                    constructor(t, e) {
                        this.sides = [t, e].map(t => ({
                            client: t,
                            offer: new Map,
                            ready: !1,
                            seq: 0
                        })), this.timer = null, this.endsAt = 0, (t.trade = e.trade = this).sync()
                    }
                    side(t) {
                        return this.sides.find(e => e.client === t)
                    }
                    other(t) {
                        return this.sides.find(e => e.client !== t)
                    }
                    serialize(t) {
                        var e = t => ({
                            name: t.client.username,
                            ready: t.ready,
                            seq: t.seq,
                            offer: [...t.offer].map(([t, e]) => {
                                var [t, s] = t.split(":").map(Number);
                                return {
                                    rarity: t,
                                    id: s,
                                    count: e
                                }
                            })
                        });
                        return {
                            open: !0,
                            countdown: this.timer ? Math.max(0, this.endsAt - Date.now()) : 0,
                            you: e(this.side(t)),
                            them: e(this.other(t))
                        }
                    }
                    sync() {
                        for (var {
                                client: t
                            }
                            of this.sides) t.talk(s.de.TRADE, this.serialize(t))
                    }
                    close(t = null, e = null) {
                        this.stop();
                        for (var {
                                client: i
                            }
                            of this.sides) i.trade = null, i !== e && (i.talk(s.de.TRADE, {
                            open: !1
                        }), t) && i.systemMessage(t, w)
                    }
                    start() {
                        this.stop(), this.endsAt = Date.now() + 5e3, this.timer = setTimeout(() => this.complete(), 5e3)
                    }
                    stop() {
                        clearTimeout(this.timer), this.timer = null
                    }
                    covered(t) {
                        for (var [e, i] of t.offer) {
                            var [e, a] = e.split(":").map(Number);
                            if ((t.client.inventory[o.cK[e].name]?.[a] ?? 0) < i) return !1
                        }
                        return !0
                    }
                    act(t, {
                        a: e,
                        rarity: i,
                        id: a,
                        count: n,
                        value: o,
                        seq: r
                    }) {
                        switch (e) {
                            case "add":
                            case "remove":
                                this.side(t).seq = Number(r) || 0, this.change(t, "add" === e, i, a, n);
                                break;
                            case "ready":
                                this.side(t).seq = Number(r) || 0, this.setReady(t, !!o);
                                break;
                            case "cancel":
                                this.close(t.username + " cancelled the trade.", t), t.talk(s.de.TRADE, {
                                    open: !1
                                })
                        }
                    }
                    change(t, e, i, s, a) {
                        var r, l, n = o.cK[i];
                        if (!(!n || !Number.isInteger(s) || s < 0 || s >= o.GJ.length)) return l = (r = this.side(t)).offer.get(i = i + ":" + s) ?? 0, n = t.inventory[n.name]?.[s] ?? 0, (s = Math.min(Math.max(1, Math.floor(a) || 1), e ? n - l : l)) < 1 ? this.sync() : e && !r.offer.has(i) && 30 <= r.offer.size ? (this.sync(), t.systemMessage("You are offering too many different petals.", w)) : (0 < (a = l + (e ? s : -s)) ? r.offer.set(i, a) : r.offer.delete(i), this.sides.forEach(t => t.ready = !1), this.stop(), void this.sync())
                    }
                    setReady(t, e) {
                        if (e && this.sides.every(t => 0 === t.offer.size)) return t.systemMessage("Offer at least one petal first.", w);
                        this.side(t).ready !== e && (this.side(t).ready = e, this.sides.every(t => t.ready) ? this.start() : this.stop(), this.sync())
                    }
                    complete() {
                        this.stop();
                        var [t, e] = this.sides;
                        if (!this.sides.every(t => this.covered(t))) return this.sides.forEach(t => {
                            t.ready = !1, t.client.systemMessage("One of the offers is no longer available.", w)
                        }), this.sync();
                        T.move(t.offer, t.client, e.client), T.move(e.offer, e.client, t.client), this.close(), t.client.systemMessage(`Trade with ${e.client.username} complete.`, b), e.client.systemMessage(`Trade with ${t.client.username} complete.`, b)
                    }
                }
                class C {
                    static clients = new Map;
                    static disconnects = new Map;
                    constructor(t, e, i = 0) {
                        this.id = t, this.verified = !1, this.username = "unknown", this.userId = e, this.nameColor = ["#FFFFFF", "#D85555"][+i], this.masterPermissions = +i, this.inventory = {}, this.craftAttempts = {}, this.handlingCraft = !1, this.mobsKilled = {}, this.mobsKilledDirty = !0, this.lastMobsKilledSent = 0, this.camera = new y, this.lastSentInventory = {}, this.body = null, a.A.clients.set(t, this), console.log(`Client ${t} connected`), this.team = !1, a.A.isTDM && (this.team = 0) < a.A.teamCount && (this.team = (this.id - 1) % a.A.teamCount + 1), this.slots = new Array(5).fill(null).map(() => ({
                            id: 0,
                            rarity: 0
                        })), this.slotRatios = new Array(5).fill(0).map(() => 0), this.secondarySlots = new Array(5).fill(null).map(() => null), this.level = 1, this.xp = 1, this.lastChat = 0, this.squad = null, this.lastSquadCommand = 0, this.frownyMessages = 0, this.trade = null, this.lastTradeCommand = 0
                    }
                    addXP(t) {
                        if (Number.isFinite(t)) {
                            for (this.xp += t; this.xp < r.UU(this.level - 1);) this.level--, this.body && !this.body.health.isDead && (this.body.health.set(this.healthAdjustement + this.body.petalSlots.reduce((t, e) => t + e.config.tiers[e.rarity].extraHealth, 0)), this.body.damage = this.bodyDamageAdjustment);
                            for (; this.xp >= r.UU(this.level);) this.level++, this.body && !this.body.health.isDead && (this.body.health.set(this.healthAdjustement + this.body.petalSlots.reduce((t, e) => t + e.config.tiers[e.rarity].extraHealth, 0)), this.body.damage = this.bodyDamageAdjustment);
                            let e = 5 + Math.min(5, Math.floor(this.level / 10));
                            if (e !== this.slots.length) {
                                if (e > this.slots.length)
                                    for (let t = this.slots.length; t < e; t++) this.slots.push({
                                        id: 0,
                                        rarity: 0
                                    }), this.secondarySlots.push(null);
                                else if (e < this.slots.length)
                                    for (let t = this.slots.length - 1; t >= e; t--)
                                        for (let {
                                                id: t,
                                                rarity: e
                                            }
                                            of [this.slots.pop(), this.secondarySlots.pop()].filter(t => null !== t)) this.inventory[o.cK[e].name][t] ? this.inventory[o.cK[e].name][t]++ : this.inventory[o.cK[e].name][t] = 1;
                                this.body && !this.body.health.isDead && this.body.initSlots(e)
                            }
                            this.levelProgress = this.level < 2 ? this.xp / r.UU(this.level) : (this.xp - r.UU(this.level - 1)) / (r.UU(this.level) - r.UU(this.level - 1))
                        }
                    }
                    recordMobKill(t, e) {
                        t = this.mobsKilled[t] ??= {
                            tiers: {}
                        };
                        t.tiers[e] = (t.tiers[e] ?? 0) + 1, this.mobsKilledDirty = !0
                    }
                    get healthAdjustement() {
                        return 40 + 5 * Math.pow(this.level, 1.5)
                    }
                    get bodyDamageAdjustment() {
                        return +Math.pow(this.level, 1.5) + 5
                    }
                    get highestRarity() {
                        let t = 0;
                        for (var e of this.slots) e && e.rarity > t && (t = e.rarity);
                        for (let e of this.secondarySlots) e && e.rarity > t && (t = e.rarity);
                        return t
                    }
                    pickupDrop(t) {
                        for (let e = 0; e < this.secondarySlots.length; e++)
                            if (!this.secondarySlots[e]) return this.secondarySlots[e] = {
                                id: t.index,
                                rarity: t.rarity
                            }, !0;
                        var e = o.cK[t.rarity].name;
                        return this.inventory[e][t.index] || (this.inventory[e][t.index] = 0), this.inventory[e][t.index] += 1, !0
                    }
                    onMessage(t) {
                        switch (t.getUint8()) {
                            case s.fh.PING:
                                this.talk(s.de.PONG);
                                break;
                            case s.fh.VERIFY:
                                if (this.verified) return this.kick("Already verified");
                                this.username = t.getStringUTF8(), this.username.toLowerCase(), this.verified = !0, console.log(`Client ${this.id} verified as ` + this.username), this.talk(s.de.READY), this.sendRoom(), a.A.sendTerrain(this.id), o.cK.forEach(t => {
                                    this.inventory[t.name] = {}, this.craftAttempts[t.name] = {}
                                }), this.userId === a.A.secretKey && this.masterPermissions < 1 && (this.nameColor = "#F5D230");
                                var e = C.disconnects.get(this.userId);
                                e && (this.level = e.level, this.xp = e.xp, this.slots = e.slots, this.secondarySlots = e.secondarySlots, this.team = e.team, this.inventory = e.inventory, this.craftAttempts = e.craftAttempts, this.mobsKilled = e.mobsKilled ?? {}, this.mobsKilledDirty = !0, this.addXP(0), e.body && (this.body = e.body, this.body.client = this), clearTimeout(e.timeout), C.disconnects.delete(this.userId), console.log(`Client ${this.id} reconnected as ` + this.username)), a.A.playerCount++, a.A.useCraftingProtocol && this.talk(s.de.CRAFT_INIT);
                                break;
                            case s.fh.SUICIDE:
                                this.verified && this.body && !this.body.health.isDead && (this.body.health.health = 0, this.body.health.lastDamaged = Date.now());
                                break;
                            case s.fh.SPAWN:
                                this.verified ? this.body && !this.body.health.isDead || (this.spawn(a.A.getPlayerSpawn(this)), this.body.spawnInvincibility = !0, setTimeout(() => {
                                    this.body && (this.body.spawnInvincibility = !1)
                                }, 2e3)) : this.kick("Not verified");
                                break;
                            case s.fh.INPUTS: {
                                if (!this.verified) return void this.kick("Not verified");
                                if (null === this.body) return;
                                let e = t.getUint8();
                                if (64 & ~e && 128 & ~e) {
                                    let t = -!(2 & ~e) + !(8 & ~e),
                                        i = -!(1 & ~e) + !(4 & ~e);
                                    0 == t && 0 == i ? this.body.moveStrength = 0 : (this.body.moveAngle = Math.atan2(i, t), this.body.moveStrength = this.body.speed)
                                } else this.body.moveAngle = t.getFloat32(), this.body.moveStrength = Math.min(1, Math.max(0, t.getFloat32())) * this.body.speed;
                                this.body.attack = !(16 & ~e), this.body.defend = !(32 & ~e)
                            }
                            break;
                            case s.fh.CHANGE_LOADOUT: {
                                if (!this.verified) return void this.kick("Not verified");
                                if (!this.body || this.body.health.isDead) return;
                                let e = t.getUint8(),
                                    i = t.getUint8(),
                                    s = t.getUint8(),
                                    a = t.getUint8();
                                switch (e) {
                                    case 0:
                                        if (i < 0 || i >= this.slots.length) return;
                                        switch (s) {
                                            case 0:
                                                if (a < 0 || a >= this.slots.length) return;
                                                let t = this.slots[i];
                                                this.slots[i] = this.slots[a], this.slots[a] = t, this.syncBodySlot(i), this.syncBodySlot(a);
                                                break;
                                            case 1:
                                                if (a < 0 || a >= this.secondarySlots.length) return;
                                                let e = this.slots[i];
                                                this.slots[i] = this.secondarySlots[a], this.secondarySlots[a] = e, this.syncBodySlot(i)
                                        }
                                        break;
                                    case 1:
                                        if (i < 0 || i >= this.secondarySlots.length || null === this.secondarySlots[i]) return;
                                        switch (s) {
                                            case 0:
                                                if (a < 0 || a >= this.slots.length) return;
                                                let t = this.slots[a];
                                                this.slots[a] = this.secondarySlots[i], this.secondarySlots[i] = t, this.syncBodySlot(a);
                                                break;
                                            case 1:
                                                if (a < 0 || a >= this.secondarySlots.length) return;
                                                let e = this.secondarySlots[i];
                                                this.secondarySlots[i] = this.secondarySlots[a], this.secondarySlots[a] = e
                                        }
                                }
                            }
                            this.body && this.body.initSlots(this.slots.length);
                            break;
                            case s.fh.INVENTORY_CHANGE_LOADOUT: {
                                if (!this.verified) return void this.kick("Not verified");
                                if (!this.body || this.body.health.isDead) return;
                                let e = t.getUint8(),
                                    i = t.getUint8(),
                                    s = t.getUint8(),
                                    a = t.getUint8(),
                                    n = t.getUint8(),
                                    r = t.getUint8(),
                                    h = o.cK[n]?.name;
                                switch (s) {
                                    case 0:
                                        if (a >= this.slots.length || !o.cK[i] || !this.inventory[o.cK[i].name][e]) return;
                                        if (this.slots[a]) {
                                            if (this.slots[a].id !== r || this.slots[a].rarity !== n) return;
                                            this.inventory[h][r] || (this.inventory[h][r] = 0), this.inventory[h][r] += 1, this.slots[a].id = e, this.slots[a].rarity = i, this.body.setSlot(a, this.slots[a].id, this.slots[a].rarity), this.inventory[o.cK[i].name][e]--
                                        } else {
                                            if (255 !== r) return;
                                            this.slots[a] = {
                                                id: e,
                                                rarity: i
                                            }, this.inventory[o.cK[i].name][e]--, this.syncBodySlot(a)
                                        }
                                        break;
                                    case 1:
                                        if (a >= this.secondarySlots.length || !o.cK[i] || !this.inventory[o.cK[i].name][e]) return;
                                        if (255 === r ? this.secondarySlots[a] : this.secondarySlots[a]?.id !== r || this.secondarySlots[a]?.rarity !== n) return;
                                        255 === r ? (this.secondarySlots[a] = {
                                            id: e,
                                            rarity: i
                                        }, this.inventory[o.cK[i].name][e]--) : (this.inventory[h][r] || (this.inventory[h][r] = 0), this.inventory[h][r] += 1, this.secondarySlots[a].id = e, this.secondarySlots[a].rarity = i, this.inventory[o.cK[i].name][e]--);
                                        break;
                                    case 2:
                                        if (!this.secondarySlots[a]) return;
                                        r = this.secondarySlots[a]?.id, h = o.cK[this.secondarySlots[a]?.rarity]?.name, this.inventory[h][r] || (this.inventory[h][r] = 0), this.inventory[h][r] += 1, this.secondarySlots[a] = null;
                                        break;
                                    case 3:
                                        if (a >= this.slots.length || !this.slots[a]) return;
                                        if (r = this.slots[a].id, !(h = o.cK[this.slots[a].rarity]?.name)) return;
                                        this.inventory[h][r] || (this.inventory[h][r] = 0), this.inventory[h][r] += 1, this.slots[a] = null, this.syncBodySlot(a)
                                }
                            }
                            break;
                            case s.fh.DEV_CHEAT:
                                if (this.verified) {
                                    if (!(this.masterPermissions < 1 || !this.body || this.body.health.isDead)) switch (t.getUint8()) {
                                        case s.F6.TELEPORT:
                                            this.body.x += t.getFloat32(), this.body.y += t.getFloat32();
                                            break;
                                        case s.F6.GODMODE:
                                            this.body.health.invulnerable = !this.body.health.invulnerable;
                                            break;
                                        case s.F6.CHANGE_TEAM: {
                                            let e = a.A.entities.get(t.getUint32());
                                            e && (this.body.team = e.team)
                                        }
                                        break;
                                        case s.F6.SPAWN_MOB: {
                                            let e = t.getUint32(),
                                                i = t.getUint8(),
                                                r = t.getUint8();
                                            if (i < 0 || i >= o.GJ.length) return this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !1,
                                                message: "Index out of range"
                                            });
                                            if (r < 0 || r >= o.cK.length) return this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !1,
                                                message: "Rarity out of range"
                                            });
                                            let h = new n.Bw(a.A.random());
                                            h.define(o.ey[i], r), this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !0,
                                                mob: {
                                                    id: h.id,
                                                    index: i,
                                                    rarity: r,
                                                    position: {
                                                        x: h.x,
                                                        y: h.y
                                                    }
                                                }
                                            })
                                        }
                                        break;
                                        case s.F6.SET_PETAL: {
                                            let e = t.getUint32(),
                                                i = t.getUint32(),
                                                n = t.getUint8(),
                                                r = t.getUint8(),
                                                h = t.getUint8(),
                                                l = a.A.clients.get(i);
                                            if (!l) return this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !1,
                                                message: "Client not found"
                                            });
                                            if (n < 0 || n >= l.slots.length) return this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !1,
                                                message: "Slot not found"
                                            });
                                            if (r < 0 || r >= o.GJ.length) return this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !1,
                                                message: "Index out of range"
                                            });
                                            if (h < 0 || h >= o.cK.length) return this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !1,
                                                message: "Rarity out of range"
                                            });
                                            l.slots[n] = {
                                                id: r,
                                                rarity: h
                                            }, l.body && l.body.setSlot(n, r, h), this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !0,
                                                message: "Petal set"
                                            })
                                        }
                                        break;
                                        case s.F6.SET_XP: {
                                            let e = t.getUint32(),
                                                i = t.getUint32(),
                                                n = t.getUint32(),
                                                o = a.A.clients.get(i);
                                            if (!o) return this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !1,
                                                message: "Client not found"
                                            });
                                            o.addXP(n - o.xp), this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: e,
                                                ok: !0,
                                                message: "XP set"
                                            })
                                        }
                                        break;
                                        case s.F6.INFO_DUMP:
                                            this.talk(s.de.JSON_MESSAGE, {
                                                promiseID: t.getUint32(),
                                                ok: !0,
                                                entitiesSize: a.A.entities.size,
                                                clients: Array.from(a.A.clients.values()).map(t => ({
                                                    id: t.id,
                                                    username: t.username,
                                                    verified: t.verified,
                                                    masterPermissions: t.masterPermissions,
                                                    team: t.team,
                                                    level: t.level,
                                                    xp: t.xp
                                                })),
                                                key: a.A.secretKey
                                            })
                                    }
                                } else this.kick("Not verified");
                                break;
                            case s.fh.CHAT_MESSAGE: {
                                if (!this.verified) return void this.kick("Not verified");
                                let e = t.getStringUTF8(),
                                    i = !1,
                                    s = l.A.parseChat(e);
                                if (null !== s) {
                                    if (!this.squad) return this.systemMessage("You are not in any squad.", "#ff5555");
                                    if (!s) return this.systemMessage("Usage: /squad [msg]", "#ffaa00");
                                    e = s, i = !0
                                } else if (l.A.handleCommand(this, e) || T.handleCommand(this, e)) return;
                                if ("/title" === e || e.startsWith("/title ")) {
                                    if (this.masterPermissions < 2) return this.systemMessage("You are not allowed to run this command.", "#ff5555");
                                    let t = e.slice(6).trim();
                                    return t ? 128 < t.length ? this.systemMessage("Title is too long.", "#CACA22") : void C.broadcastTitle(t) : this.systemMessage("Usage: /title [text]", "#ffaa00")
                                }
                                if (!/^[\w\s,.!?'"@#%^&*()_\-+=:;<>\/\\|[\]{}~`\u00A0-\uFFFF]{1,128}$/.test(e)) return this.systemMessage("That message is too long or contains invalid characters.", "#CACA22"), this.frownyMessages++, void(5 <= this.frownyMessages && this.kick("Abusing chat"));
                                if (10 < e.length) {
                                    let t = new Set(e),
                                        i = e.split("");
                                    for (let s of t)
                                        if (i.filter(t => t === s).length > e.length / 3) return this.systemMessage("Please refrain from spamming.", "#22CACA"), this.frownyMessages++, void(5 <= this.frownyMessages && this.kick("Abusing chat"))
                                }
                                if ((t => c.some(e => e.test(t)))(e)) return this.systemMessage("Please refrain from saying slurs.", "#CA2222"), this.frownyMessages++, void(5 <= this.frownyMessages && this.kick("Abusing chat"));
                                if (performance.now() - this.lastChat < 500) return void this.systemMessage("You're chatting too fast.", "#22CACA");
                                this.lastChat = performance.now(), i ? this.squad.members.forEach(t => t.chatMessage("[Squad] " + this.username, e, l.k.COLOR)) : a.A.clients.forEach(t => t.chatMessage(this.username, e, this.squad && t.squad === this.squad ? l.k.COLOR : this.nameColor))
                            }
                            break;
                            case s.fh.TRADE_ACTION:
                                if (!this.verified) return this.kick("Not verified");
                                T.handleAction(this, t.getStringUTF8());
                                break;
                            case s.fh.CRAFT_REQUEST:
                                if (!a.A.useCraftingProtocol) return this.systemMessage("Error: This lobby has crafting disabled!", r.Tj.legendary);
                                h.handleCraftRequest(this, t.getUint8(), t.getUint8(), t.getUint32())
                        }
                    }
                    chatMessage(t, e, i) {
                        this.talk(s.de.CHAT_MESSAGE, {
                            type: 0,
                            username: t,
                            message: e,
                            color: i
                        })
                    }
                    systemMessage(t, e) {
                        this.talk(s.de.CHAT_MESSAGE, {
                            type: 1,
                            message: t,
                            color: e
                        })
                    }
                    title(t, e = "#FFFFFF", i = 5) {
                        this.talk(s.de.TITLE, {
                            text: t,
                            color: e,
                            duration: i
                        })
                    }
                    static broadcastTitle(t, e = "#FFFFFF", i = 5) {
                        for (var s of a.A.clients.values()) s.title(t, e, i)
                    }
                    talk(t, e) {
                        var i = new s.AU(!0);
                        switch (i.setUint8(s.jU.PIPE_PACKET), i.setUint16(this.id), i.setUint8(t), t) {
                            case s.de.KICK:
                            case s.de.DEATH:
                                i.setStringUTF8(e);
                                break;
                            case s.de.ROOM_UPDATE:
                                i.setFloat32(e.width), i.setFloat32(e.height), i.setUint8(e.isRadial ? 1 : 0), i.setUint8(e.biome);
                                break;
                            case s.de.JSON_MESSAGE:
                                i.setStringUTF8(JSON.stringify(e));
                                break;
                            case s.de.CHAT_MESSAGE:
                                i.setUint8(e.type), 0 === e.type && i.setStringUTF8(e.username), i.setStringUTF8(e.message), i.setStringUTF8(e.color);
                                break;
                            case s.de.TITLE:
                                i.setStringUTF8(e.text), i.setStringUTF8(e.color), i.setFloat32(e.duration);
                                break;
                            case s.de.SQUAD:
                            case s.de.TRADE:
                            case s.de.MOBS_KILLED:
                                i.setStringUTF8(JSON.stringify(e));
                                break;
                            case s.de.CRAFT_INIT:
                                if (!a.A.useCraftingProtocol) return;
                                for (let t = 0; t < o.cK.length; t++)
                                    for (let e = 0; e < o.GJ.length; e++) {
                                        this.craftAttempts[o.cK[t].name] ??= {}, this.craftAttempts[o.cK[t].name][e] ??= 0;
                                        let s = this.craftAttempts[o.cK[t].name][e];
                                        i.setFloat32(h.calculateChance(t, s))
                                    }
                                break;
                            case s.de.CRAFT_RESULT:
                                if (!a.A.useCraftingProtocol) return;
                                e.error ? (i.setUint8(1), i.setStringUTF8(e.errorMsg)) : (i.setUint8(0), i.setUint8(e.rarity), i.setUint8(e.petalId), i.setUint32(e.crafted), i.setUint32(e.attempts), i.setFloat32(e.pity))
                        }
                        a.A.router.postMessage(i.build())
                    }
                    onClose() {
                        T.leave(this), l.A.leave(this, !0), this.verified ? (console.log(`Client ${this.id} (${this.username}) disconnected.`), new f(this), this.body?.destroy()) : console.log(`Client ${this.id} disconnected`), a.A.alivePlayers = a.A.alivePlayers.filter(t => t.id !== this.id), a.A.corpses.delete(this.id), a.A.playerCount = Math.max(0, a.A.playerCount - 1), a.A.clients.delete(this.id)
                    }
                    terminate() {
                        a.A.router.postMessage(new Uint8Array([s.jU.CLOSE_CLIENT, this.id]))
                    }
                    spawn(t) {
                        a.A.corpses.delete(this.id), this.body = new n.ai(t), this.body.name = this.username, this.body.nameColor = this.nameColor, (this.body.client = this).body.health.set(this.healthAdjustement), this.body.damage = this.bodyDamageAdjustment, this.addXP(0), this.body.initSlots(this.slots.length);
                        for (let t = 0; t < this.slots.length; t++) this.slots[t] && this.body.setSlot(t, this.slots[t].id, this.slots[t].rarity);
                        a.A.isTDM && (this.body.team = -this.team), l.A.applyTeam(this), a.A.alivePlayers.push(this)
                    }
                    revive(t, e) {
                        this.spawn(t), this.body.health.health = this.body.health.maxHealth * e, this.talk(s.de.REVIVE)
                    }
                    syncBodySlot(t) {
                        var e;
                        this.body && ((e = this.slots[t]) ? this.body.setSlot(t, e.id, e.rarity) : this.body.clearSlot(t))
                    }
                    kick(t = "Unknown Reason") {
                        this.talk(s.de.KICK, t), this.body?.destroy(), this.terminate()
                    }
                    worldUpdate() {
                        if (this.verified) {
                            if (null !== this.body) {
                                this.camera.x = this.body.x, this.camera.y = this.body.y, this.camera.fov = 1256 + this.body.extraVision, this.slotRatios = [];
                                for (let t = 0; t < this.body.petalSlots.length; t++) this.slotRatios.push(this.body.petalSlots[t].displayRatio)
                            }
                            let t = new s.AU(!0);
                            t.setUint8(s.jU.PIPE_PACKET), t.setUint16(this.id), t.setUint8(s.de.WORLD_UPDATE), t.setFloat32(this.camera.x), t.setFloat32(this.camera.y), t.setFloat32(this.camera.fov), t.setUint8(this.camera.lightingBoost), t.setUint32(this.body ? this.body.id : 0), this.camera.see(t), t.setUint8(this.slots.length);
                            for (let e = 0; e < this.slots.length; e++) {
                                var i = this.slots[e];
                                t.setUint8(i ? 1 : 0), i && (t.setUint8(i.id), t.setUint8(i.rarity), t.setFloat32(this.slotRatios[e] ?? 0))
                            }
                            t.setUint8(this.secondarySlots.length);
                            for (let e = 0; e < this.secondarySlots.length; e++) {
                                let i = this.secondarySlots[e];
                                t.setUint8(i ? 1 : 0), i && (t.setUint8(i.id), t.setUint8(i.rarity))
                            }
                            if (a.A.isWaves) {
                                t.setUint8(1), t.setUint16(a.A.currentWave), t.setUint16(a.A.livingMobCount), t.setUint16(a.A.maxMobs), t.setUint16(a.A.aliveMobs.length);
                                for (var e of a.A.aliveMobs) t.setUint8(e.index), t.setUint8(e.rarity)
                            } else t.setUint8(0);
                            t.setUint8(a.A.alivePlayers.length);
                            for (let e of a.A.alivePlayers) t.setUint8(e.team), t.setUint8(e.highestRarity), t.setFloat32(e.xp / 1e4), t.setStringUTF8(e.username);
                            t.setUint8(a.A.playerCount), t.setUint8(a.A.corpses.size);
                            for (let e of a.A.corpses.values()) t.setUint32(e.id), t.setFloat32(e.x), t.setFloat32(e.y), t.setFloat32(e.size), t.setUint8(Math.min(255, Math.max(0, e.team < 0 ? -e.team : 0)));
                            if (t.setUint16(this.level), t.setFloat32(this.levelProgress), o.cK.forEach(e => {
                                    this.lastSentInventory[e.name] ??= {};
                                    let i = this.inventory[e.name],
                                        s = [];
                                    for (let t in i) i[t] !== this.lastSentInventory[e.name][t] && (s.push(t), this.lastSentInventory[e.name][t] = i[t]);
                                    t.setUint16(s.length), s.forEach(e => {
                                        t.setUint16(parseInt(e)), t.setUint16(i[e])
                                    })
                                }), a.A.router.postMessage(t.build()), this.mobsKilledDirty && 750 < performance.now() - this.lastMobsKilledSent && (this.mobsKilledDirty = !1, this.lastMobsKilledSent = performance.now(), this.talk(s.de.MOBS_KILLED, this.mobsKilled)), globalThis._MAP_CELLS?.length && (this.__sentTerrainScores ??= !1, !this.__sentTerrainScores)) {
                                this.__sentTerrainScores = !0;
                                let t = globalThis._MAP_CELLS ?? [],
                                    e = new s.AU(!0);
                                e.setUint8(s.jU.PIPE_PACKET), e.setUint16(this.id), e.setUint8(s.de.TERRAIN_SCORES), e.setUint32(t.length);
                                for (let i of t) e.setUint32(i.x), e.setUint32(i.y), e.setFloat32(i.score ?? 0);
                                a.A.router.postMessage(e.build())
                            }
                            if (!this.__sentDropTables) {
                                this.__sentDropTables = !0;
                                let t = (() => {
                                    var t = globalThis.DROP_TABLES;
                                    return t ? JSON.stringify(t) : null
                                })();
                                if (t) {
                                    let e = new s.AU(!0);
                                    e.setUint8(s.jU.PIPE_PACKET), e.setUint16(this.id), e.setUint8(s.de.DROP_TABLES), e.setStringUTF8(t), a.A.router.postMessage(e.build())
                                }
                            }
                        }
                    }
                    sendRoom() {
                        this.talk(s.de.ROOM_UPDATE, a.A)
                    }
                    addDrop(t) {
                        this.camera.dropsToAdd.push(t)
                    }
                    removeDrop(t) {
                        this.camera.dropsToRemove.push(t)
                    }
                }
                class P {
                    constructor(t, e) {
                        this.width = t, this.height = e, this.grid = new Array(t * e).fill(0), this.spacing = 4, this.gridChance = 1, this.toPlaceAmount = .4, this.maxNeighbors = 4, this.maxDiagonalNeighbors = 0, this.removeSingles = !1, this.removeBlocks = !1
                    }
                    get(t, e) {
                        return this.grid[e * this.width + t]
                    }
                    set(t, e, i) {
                        this.grid[e * this.width + t] = i
                    }
                    get toPlace() {
                        return this.width * this.height * this.toPlaceAmount
                    }
                    getOnes() {
                        return this.grid.reduce((t, e) => t + e, 0)
                    }
                    getNeighbors(t, e) {
                        var i = 0 < e ? this.get(t, e - 1) : 0,
                            s = e < this.height - 1 ? this.get(t, e + 1) : 0,
                            a = t < this.width - 1 ? this.get(t + 1, e) : 0,
                            n = 0 < t ? this.get(t - 1, e) : 0,
                            o = 0 < e && t < this.width - 1 ? this.get(t + 1, e - 1) : 0,
                            r = 0 < e && 0 < t ? this.get(t - 1, e - 1) : 0,
                            h = e < this.height - 1 && t < this.width - 1 ? this.get(t + 1, e + 1) : 0,
                            t = e < this.height - 1 && 0 < t ? this.get(t - 1, e + 1) : 0;
                        return {
                            cardinal: [i, s, a, n],
                            diagonal: [o, r, h, t],
                            north: i,
                            south: s,
                            east: a,
                            west: n,
                            northEast: o,
                            northWest: r,
                            southEast: h,
                            southWest: t
                        }
                    }
                    stepOne() {
                        for (let t = 1; t < this.width - 1; t += this.spacing)
                            for (let e = 1; e < this.height - 1; e += this.spacing) Math.random() < this.gridChance && this.set(t, e, 1)
                    }
                    stepTwo() {
                        let t = 0;
                        for (; this.getOnes() < this.toPlace && t++ < 1048576;) {
                            let t = Math.floor(Math.random() * this.width),
                                e = Math.floor(Math.random() * this.height),
                                i = this.getNeighbors(t, e),
                                s = i.cardinal.filter(t => !!t).length,
                                a = i.diagonal.filter(t => !!t).length;
                            0 === this.get(t, e) && (0 === s || 0 < s) && s <= this.maxNeighbors && a <= this.maxDiagonalNeighbors && this.set(t, e, 1)
                        }
                    }
                    stepThree() {
                        for (let t = 0; t < this.width; t++) this.set(t, 0, 0), this.set(t, this.height - 1, 0);
                        for (let t = 0; t < this.height; t++) this.set(0, t, 0), this.set(this.width - 1, t, 0);
                        let t = [];
                        ! function e(i, s) {
                            var a;
                            t.some(({
                                x: t,
                                y: e
                            }) => t === i && e === s) || (t.push({
                                x: i,
                                y: s
                            }), a = this.getNeighbors(i, s), 0 < i && 0 === a.west && e.call(this, i - 1, s), i < this.width - 1 && 0 === a.east && e.call(this, i + 1, s), 0 < s && 0 === a.north && e.call(this, i, s - 1), s < this.height - 1 && 0 === a.south && e.call(this, i, s + 1))
                        }.call(this, 0, 0);
                        var e = [];
                        for (let i = 1; i < this.width - 1; i++)
                            for (let s = 1; s < this.height - 1; s++) 0 !== this.get(i, s) || t.some(({
                                x: t,
                                y: e
                            }) => t === i && e === s) || e.push({
                                x: i,
                                y: s
                            });
                        for (let {
                                x: t,
                                y: i
                            }
                            of e) this.set(t, i, 1)
                    }
                    stepFour() {
                        for (let t = 1; t < this.width - 1; t++)
                            for (let e = 1; e < this.height - 1; e++) 1 === this.get(t, e) && 0 === this.getNeighbors(t, e).cardinal.filter(t => !!t).length && this.set(t, e, 0)
                    }
                    stepFive() {
                        for (var t;
                            (t = this.findATwoByTwo()) && null !== t && 2 <= t.width && 2 <= t.height;)
                            for (let e = t.x; e < t.x + t.width; e++)
                                for (let i = t.y; i < t.y + t.height; i++) this.set(e, i, 0)
                    }
                    findATwoByTwo() {
                        var t = {
                            x: 0,
                            y: 0,
                            width: 0,
                            height: 0
                        };
                        for (let e = 0; e < this.width - 1; e++)
                            for (let i = 0; i < this.height - 1; i++)
                                if (1 === this.get(e, i) && 1 === this.get(e + 1, i) && 1 === this.get(e, i + 1) && 1 === this.get(e + 1, i + 1)) return t.x = e, t.y = i, t.width = 2, t.height = 2, t;
                        return t
                    }
                    reset() {
                        for (let t = 0; t < this.width; t++)
                            for (let e = 0; e < this.height; e++) this.set(t, e, 0)
                    }
                    generate() {
                        this.stepOne();
                        let t = 0;
                        for (; this.getOnes() < this.toPlace && t++ < 8;) this.stepTwo(), this.stepThree(), this.removeSingles && this.stepFour(), this.removeBlocks && this.stepFive();
                        this.removeSingles && this.stepFour()
                    }
                    getBlocks() {
                        let t = [],
                            e = this.to2DArray();

                        function i() {
                            return e.reduce((t, e) => t + e.reduce((t, e) => t + e, 0), 0)
                        }
                        for (; 0 < i();) {
                            let i = (() => {
                                let t = {
                                    x: 0,
                                    y: 0,
                                    width: 0,
                                    height: 0
                                };

                                function i(t, i) {
                                    let s = 0,
                                        n = 0,
                                        o = 0;
                                    for (let r = 1; t + r <= e.length; r++) {
                                        let h = 0;
                                        for (; i + h < e[t].length && a(t, i, r, h + 1);) h++;
                                        if (r * h > s && (s = r * h, n = r, o = h), 0 === h) break
                                    }
                                    return {
                                        width: n,
                                        height: o
                                    }
                                }

                                function s(t, i) {
                                    let s = 0,
                                        n = 0,
                                        o = 0;
                                    for (let r = 1; i + r <= e[t].length; r++) {
                                        let h = 0;
                                        for (; t + h < e.length && a(t, i, h + 1, r);) h++;
                                        if (h * r > s && (s = h * r, n = h, o = r), 0 === h) break
                                    }
                                    return {
                                        width: n,
                                        height: o
                                    }
                                }

                                function a(t, i, s, a) {
                                    for (let n = t; n < t + s; n++)
                                        for (let t = i; t < i + a; t++)
                                            if (1 !== e[n][t]) return;
                                    return 1
                                }
                                for (let a = 0; a < e.length; a++)
                                    for (let n = 0; n < e[a].length; n++)
                                        if (1 === e[a][n]) {
                                            let e = 0,
                                                o = 0,
                                                r = 0;
                                            var h = i(a, n),
                                                l = s(a, n);
                                            h.width * h.height > e && (e = h.width * h.height, o = h.width, r = h.height), l.width * l.height > e && (e = l.width * l.height, o = l.width, r = l.height), e > t.width * t.height && (t = {
                                                x: a,
                                                y: n,
                                                width: o,
                                                height: r
                                            })
                                        } return t
                            })();
                            if (0 < i.width * i.height) {
                                t.push({
                                    x: i.x,
                                    y: i.y,
                                    width: i.width,
                                    height: i.height
                                });
                                for (let t = i.x; t < i.x + i.width; t++)
                                    for (let s = i.y; s < i.y + i.height; s++) e[t][s] = 0
                            }
                        }
                        return t
                    }
                    to2DArray() {
                        var t = [];
                        for (let e = 0; e < this.width; e++) {
                            t.push([]);
                            for (let i = 0; i < this.height; i++) {
                                let s = this.get(e, i);
                                3 <= (s = 2 == (s = 1 == s ? {
                                    type: -1
                                } : s) ? {
                                    type: 1,
                                    rarity: 0
                                } : s) && (s = {
                                    type: 2,
                                    rarity: s - 3
                                }), t[e].push(s)
                            }
                        }
                        return t
                    }
                }
                class R {
                    constructor(t) {
                        this.maze = t, this.grid = []
                    }
                    reset() {
                        for (let t = 0; t < this.maze.height; t++) {
                            this.grid[t] = [];
                            for (let e = 0; e < this.maze.width; e++) this.grid[t][e] = this.maze.get(e, t)
                        }
                    }
                    heuristicCostEstimate(t, e, i, s) {
                        return Math.abs(t - i) + Math.abs(e - s)
                    }
                    findPath(t, e, i, s) {
                        this.reset();
                        let a = [],
                            n = [],
                            o = {
                                x: t,
                                y: e,
                                g: 0,
                                h: this.heuristicCostEstimate(t, e, i, s),
                                parent: null
                            };
                        for (a.push(o); 0 < a.length;) {
                            let t = a[0];
                            for (let e = 1; e < a.length; e++) a[e].g + a[e].h < t.g + t.h && (t = a[e]);
                            if (t.x === i && t.y === s) {
                                let e = [];
                                for (; t.parent;) e.push([t.x, t.y]), t = t.parent;
                                return e.reverse()
                            }
                            a.splice(a.indexOf(t), 1), n.push(t);
                            let e = this.getNeighbors(t);
                            for (let o of e)
                                if (!n.find(t => t.x === o.x && t.y === o.y)) {
                                    let e = t.g + 1,
                                        r = !1;
                                    a.find(t => t.x === o.x && t.y === o.y) ? e < o.g && (r = !0) : (a.push(o), r = !0), r && (o.parent = t, o.g = e, o.h = this.heuristicCostEstimate(o.x, o.y, i, s))
                                }
                        }
                        return []
                    }
                    getNeighbors(t) {
                        var e = [],
                            {
                                x: t,
                                y: s
                            } = t;
                        return 0 < t && 1 !== this.grid[s][t - 1] && e.push({
                            x: t - 1,
                            y: s,
                            g: 0,
                            h: 0,
                            parent: null
                        }), t < this.maze.width - 1 && 1 !== this.grid[s][t + 1] && e.push({
                            x: t + 1,
                            y: s,
                            g: 0,
                            h: 0,
                            parent: null
                        }), 0 < s && 1 !== this.grid[s - 1][t] && e.push({
                            x: t,
                            y: s - 1,
                            g: 0,
                            h: 0,
                            parent: null
                        }), s < this.maze.height - 1 && 1 !== this.grid[s + 1][t] && e.push({
                            x: t,
                            y: s + 1,
                            g: 0,
                            h: 0,
                            parent: null
                        }), e
                    }
                }
                let O = "/server/maps/carbonmaze.json",
                    N = [];
                async function q(t) {
                    if (r.Iv && t === s.VC.HALLOWEEN || 1 < Math.random()) N = (i => {
                        var s = new P(56, 56);
                        if (s.spacing = 4, s.gridChance = 1, s.toPlaceAmount = .425, s.maxNeighbors = 4, s.maxDiagonalNeighbors = 2, s.removeSingles = !0, s.removeBlocks = !1, s.generate(), i) {
                            for (let i = 0; i < 56; i++) s.set(i, 0, 1), s.set(i, 55, 1);
                            for (let i = 0; i < 56; i++) s.set(0, i, 1), s.set(55, i, 1)
                        }
                        let a = 0,
                            n = 0;
                        for (; a = Math.floor(56 * Math.random()), n = Math.floor(56 * Math.random()), 0 !== s.get(a, n););
                        s.set(a, n, 2);
                        var o = new R(s);
                        let r = 0;
                        for (let t = 0; t < s.width; t++)
                            for (let e = 0; e < s.height; e++)
                                if (0 === s.get(t, e)) {
                                    let i = o.findPath(a, n, t, e);
                                    s.set(t, e, i.length + 10), r = Math.max(r, i.length)
                                } for (let t = 0; t < s.width; t++)
                            for (let e = 0; e < s.height; e++) 10 < s.get(t, e) && s.set(t, e, Math.floor((s.get(t, e) - 10) / r * 9) + 3);
                        return s.to2DArray()
                    })(!1);
                    else {
                        switch (t) {
                            case s.VC.DEFAULT:
                            case s.VC.GARDEN:
                            case s.VC.DESERT:
                            case s.VC.OCEAN:
                            case s.VC.ANT_HELL:
                            case s.VC.HELL:
                            case s.VC.SEWERS:
                            case s.VC.DARK_FOREST:
                            case s.VC.CRYPT:
                                O = "/server/maps/carbonmaze.json";
                                break;
                            default:
                                throw new Error("Invalid biome type")
                        }
                        if ("string" == typeof O) {
                            let t = await fetch(O);
                            N = await t.json()
                        } else N = O
                    }
                    globalThis._MAP_CELLS = N.cells;
                    let e = new Map;
                    for (let t = 0; t < N.cells.length; t++) {
                        let i = N.cells[t];
                        e.set(i.y * N.width + i.x, i)
                    }
                    a.A.mapCellLookup = e;
                    let i = {
                        width: N.width,
                        height: N.height,
                        mobSpawners: N.mobSpawners,
                        maxRarity: N.maxRarity,
                        cells: N.cells,
                        get: (t, i) => e.get(i * N.width + t) ?? null
                    };
                    a.A.terrainGridWidth = i.width, a.A.terrainGridHeight = i.height;
                    var o = a.A.width / a.A.terrainGridWidth / 2,
                        h = {
                            [s.wv.PLAYER]: [],
                            [s.wv.MOB]: []
                        };
                    for (let t = 0; t < i.width; t++)
                        for (let e = 0; e < i.height; e++)
                            if (0 === i.get(t, e).type) {
                                let r = e <= 0 || 0 === i.get(t, e - 1).type,
                                    h = t >= i.width - 1 || 0 === i.get(t + 1, e).type,
                                    l = e >= i.height - 1 || 0 === i.get(t, e + 1).type,
                                    d = t <= 0 || 0 === i.get(t - 1, e).type,
                                    c = 0;
                                r || (c |= s.E4.TOP), h || (c |= s.E4.RIGHT), l || (c |= s.E4.BOTTOM), d || (c |= s.E4.LEFT);
                                var g = new n.M_({
                                    x: (t - a.A.terrainGridWidth / 2 + .5) * o * 2,
                                    y: (e - a.A.terrainGridWidth / 2 + .5) * o * 2
                                }, o, c);
                                g.gridX = t, g.gridY = e
                            } else {
                                let n = {
                                    x: t / a.A.terrainGridWidth - .5,
                                    y: e / a.A.terrainGridHeight - .5,
                                    rarity: Math.round(i.get(t, e).score * i.maxRarity)
                                };
                                h[s.wv[1 === i.get(t, e).type || 2 === i.get(t, e).type ? "PLAYER" : "MOB"]].push(n), a.A.maxMapDistFromSpawn = Math.max(a.A.maxMapDistFromSpawn, n.dist)
                            } a.A.mapSpawns = h, a.A.mapData = N, a.A.updateTerrain()
                }

                function G(t) {
                    var i, e = [];
                    for (i in t)
                        for (let s = 0; s < t[i]; s++) e.push(+i);
                    return e
                }
                globalThis.environmentName ??= "browser";
                class j {
                    static encoder = new TextEncoder;
                    static decoder = new TextDecoder;
                    static isSandbox = "node" !== globalThis.environmentName && "bun" !== globalThis.environmentName && void 0 !== location && "localhost" !== location.hostname;
                    static u16ToU8 = t => [255 & t, t >> 8];
                    static u8ToU16 = (t, e = 0) => t[e] | t[e + 1] << 8;
                    static getText = (t, e, i) => j.decoder.decode(t.slice(e, e + i));
                    static setText = t => j.encoder.encode(t);
                    addClient(t, e, i) {
                        let s = !1;
                        if (!i)
                            for (let t of a.A.clients.values())
                                if (t.userId === e) {
                                    s = "DAR-7";
                                    break
                                } t = new C(t, e, i);
                        return 35 < a.A.clients.size ? (t.kick("Lobby is full, create another one"), null) : !1 !== s ? (t.kick(s), null) : t
                    }
                    pipeMessage(t, e) {
                        t = a.A.clients.get(t);
                        t && t.onMessage(new s.mP(e, 0, !0))
                    }
                    removeClient(t) {
                        t = a.A.clients.get(t);
                        t && t.onClose()
                    }
                    async begin(t) {
                        switch (await s.dX(), (t => {
                                if (null == s.hg[t]) throw new Error("Invalid biome");
                                a.A.biome = t;
                                var e = {
                                    [s.VC.GARDEN]: G({
                                        [o.hs("Ladybug")]: 5,
                                        [o.hs("Bee")]: 5,
                                        [o.hs("Bumblebee")]: 2,
                                        [o.hs("Rock")]: 4,
                                        [o.hs("Hornet")]: 6,
                                        [o.hs("Baby Ant")]: 3,
                                        [o.hs("Ant Egg")]: 1,
                                        [o.hs("Worker Ant")]: 4,
                                        [o.hs("Soldier Ant")]: 5,
                                        [o.hs("Spider")]: 4,
                                        [o.hs("Leafbug")]: 3,
                                        [o.hs("Centipede")]: 2,
                                        [o.hs("Ant Hole")]: 1,
                                        [o.hs("Dandelion")]: 2
                                    }),
                                    [s.VC.DESERT]: G({
                                        [o.hs("Holy Ant Hole")]: 1,
                                        [o.hs("Holy Soldier Ant")]: 3,
                                        [o.hs("Holy Worker Ant")]: 6,
                                        [o.hs("Holy Baby Ant")]: 6,
                                        [o.hs("Angel")]: 3,
                                        [o.hs("Hellbound")]: 3,
                                        [o.hs("Golden Beetle")]: .5,
                                        [o.hs("Golden Bush")]: 2,
                                        [o.hs("Divine Crystal")]: 2,
                                        [o.hs("Divine Orb")]: 1
                                    }),
                                    [s.VC.OCEAN]: G({
                                        [o.hs("Jellyfish")]: 5,
                                        [o.hs("Sponge")]: 5,
                                        [o.hs("Bubble")]: 4,
                                        [o.hs("Shell")]: 4,
                                        [o.hs("Starfish")]: 3,
                                        [o.hs("Leech")]: 3,
                                        [o.hs("Crab")]: 2.5
                                    }),
                                    [s.VC.SEWERS]: G({
                                        [o.hs("Fly")]: 5,
                                        [o.hs("Moth")]: 4,
                                        [o.hs("Firefly")]: 4,
                                        [o.hs("Maggot")]: 3,
                                        [o.hs("Roach")]: 3,
                                        [o.hs("Spider")]: 3,
                                        [o.hs("Rock")]: 2,
                                        [o.hs("Evil Ladybug")]: 2,
                                        [o.hs("Evil Centipede")]: 1
                                    }),
                                    [s.VC.ANT_HELL]: G({
                                        [o.hs("Baby Ant")]: 5,
                                        [o.hs("Worker Ant")]: 5,
                                        [o.hs("Soldier Ant")]: 5,
                                        [o.hs("Queen Ant")]: 1,
                                        [o.hs("Ant Egg")]: 2,
                                        [o.hs("Baby Fire Ant")]: 5,
                                        [o.hs("Worker Fire Ant")]: 5,
                                        [o.hs("Soldier Fire Ant")]: 5,
                                        [o.hs("Queen Fire Ant")]: 1,
                                        [o.hs("Fire Ant Egg")]: 2,
                                        [o.hs("Baby Termite")]: 5,
                                        [o.hs("Worker Termite")]: 5,
                                        [o.hs("Soldier Termite")]: 5,
                                        [o.hs("Termite Overmind")]: 1,
                                        [o.hs("Termite Egg")]: 2
                                    }),
                                    [s.VC.HELL]: G({
                                        [o.hs("Hell Beetle")]: 25,
                                        [o.hs("Hell Spider")]: 25,
                                        [o.hs("Hell Yellowjacket")]: 20,
                                        [o.hs("Hell Centipede")]: 5,
                                        [o.hs("Demon")]: 2,
                                        [o.hs("Angelic Ladybug")]: 1
                                    }),
                                    [s.VC.HALLOWEEN]: G({
                                        [o.hs("Hell Beetle")]: 5,
                                        [o.hs("Hell Spider")]: 5,
                                        [o.hs("Hell Yellowjacket")]: 5,
                                        [o.hs("Hell Centipede")]: 5,
                                        [o.hs("Spider")]: 5,
                                        [o.hs("Pumpkin")]: 5,
                                        [o.hs("Jack O' Lantern")]: 5,
                                        [o.hs("Spirit")]: 4,
                                        [o.hs("Wilt")]: 3,
                                        [o.hs("Demon")]: 2,
                                        [o.hs("Termite Mound")]: 1
                                    }),
                                    [s.VC.DARK_FOREST]: G({
                                        [o.hs("Evil Centipede")]: 2,
                                        [o.hs("Evil Ladybug")]: 12.5,
                                        [o.hs("Termite Mound")]: 2,
                                        [o.hs("Soldier Termite")]: 16,
                                        [o.hs("Worker Termite")]: 8,
                                        [o.hs("Baby Termite")]: 8,
                                        [o.hs("Termite Egg")]: 1,
                                        [o.hs("Termite Overmind")]: 1,
                                        [o.hs("Wasp")]: 32.5,
                                        [o.hs("Spider")]: 25,
                                        [o.hs("Fly")]: 12.5,
                                        [o.hs("Stickbug")]: 8,
                                        [o.hs("Shrub")]: 15
                                    })
                                } [t];
                                if (e) {
                                    if (e.some(t => t < 0)) throw new Error("Invalid mob table for " + s.hg[t].name);
                                    a.A.mobTable = e
                                }
                            })(t[4]), t[1]) {
                            case "maze":
                                a.A.isTDM = !0, a.A.width = a.A.height = 12288, a.A.gamemode = s.LX.MAZE, a.A.mobsExpire = !0, a.A.teamCount = 0, a.A.announceRarity = 10, await q(a.A.biome);
                                break;
                            case "ffa":
                                a.A.isTDM = !1, a.A.gamemode = s.LX.FFA;
                                break;
                            case "mmo":
                                a.A.isTDM = !1, a.A.gamemode = s.LX.MMO, a.A.biome = s.VC.CRYPT, a.A.mobsExpire = !0, await q(a.A.biome);
                                break;
                            case "tdm":
                                a.A.isTDM = !0, a.A.gamemode = s.LX.TDM;
                                break;
                            case "waves":
                                a.A.isTDM = !0, a.A.teamCount = 0, a.A.isWaves = !0, a.A.isRadial = !0, a.A.gamemode = s.LX.WAVES;
                                break;
                            case "line":
                                a.A.isTDM = !0, a.A.teamCount = 0, a.A.isLineMap = !0, a.A.gamemode = s.LX.LINE, a.A.mobsExpire = !0;
                                break;
                            default:
                                throw new Error("Invalid gamemode")
                        }
                        a.A.secretKey = t[3], a.A.useCraftingProtocol = t[5], console.log(["Lobby Created:", "  - Gamemode: " + t[1], "  - Biome: " + s.hg[t[4]].name, "  - Modded: " + (t[2] ? "Yes" : "No"), "  - Crafting: " + (t[5] ? "Yes" : "No"), "  - Spawn Table: " + (a.A.mobTable ? (t => {
                            var s, e = {};
                            for (let i of t) e[i] = (e[i] || 0) + 1;
                            let i = [];
                            for (s in e) i.push({
                                id: s,
                                chance: e[s] / t.length
                            });
                            return i.sort((t, e) => e.chance - t.chance), i.map(t => o.ey[t.id].name + ": " + (100 * t.chance).toFixed(2) + "%").join(", ")
                        })(a.A.mobTable) : "None")].join("\n"))
                    }
                    postMessage(t) {}
                }
            },
            534(t, e, i) {
                function s(t, e) {
                    return t + a.OFFSET << a.SHIFT | e + a.OFFSET
                }
                i.d(e, {
                    A: () => a
                });
                class a {
                    static OFFSET = 0;
                    static SHIFT = 0;
                    static _w = -1;
                    static _h = -1;
                    static configure(t, e) {
                        t === this._w && e === this._h || (this._w = t, this._h = e, this.OFFSET = Math.max(Math.ceil(t / 2 / 64), Math.ceil(e / 2 / 64)) + 1, this.SHIFT = Math.ceil(Math.log2(2 * this.OFFSET + 1)))
                    }
                    constructor() {
                        this.grid = new Map
                    }
                    clear() {
                        this.grid.clear()
                    }
                    insert(t) {
                        let e = t._AABB.x1 >> 6,
                            i = t._AABB.y1 >> 6,
                            a = t._AABB.x2 >> 6,
                            n = t._AABB.y2 >> 6;
                        for (let o = i; o <= n; o++)
                            for (let i = e; i <= a; i++) {
                                let e = s(i, o);
                                this.grid.has(e) ? this.grid.get(e).push(t) : this.grid.set(e, [t])
                            }
                    }
                    retrieve(t) {
                        let e = new Map,
                            i = t._AABB.x1 >> 6,
                            a = t._AABB.y1 >> 6,
                            n = t._AABB.x2 >> 6,
                            o = t._AABB.y2 >> 6;
                        for (let r = a; r <= o; r++)
                            for (let a = i; a <= n; a++) {
                                let i = s(a, r);
                                if (this.grid.has(i)) {
                                    let n = this.grid.get(i);
                                    for (let i = 0; i < n.length; i++) !e.has(n[i].id) && this.hitDetection(t, n[i]) && e.set(n[i].id, n[i])
                                }
                            }
                        return e
                    }
                    hitDetection(t, e) {
                        return !(t._AABB.x1 > e._AABB.x2 || t._AABB.y1 > e._AABB.y2 || t._AABB.x2 < e._AABB.x1 || t._AABB.y2 < e._AABB.y1)
                    }
                    getAABB(t) {
                        var e = t.width * t.size,
                            i = t.height * t.size;
                        return {
                            x1: t.x - e,
                            y1: t.y - i,
                            x2: t.x + e,
                            y2: t.y + i
                        }
                    }
                }
            },
            984(t, e, i) {
                i.d(e, {
                    A: () => d
                });
                var s = i(111),
                    a = i(110);
                let n = {
                        MAX_MEMBERS: 6,
                        MAX_LEVEL_DIFFERENCE: 30,
                        LOOT_PERCENT_PER_MEMBER: .05,
                        MAX_LOOT_ENTRIES: 5,
                        REQUIRE_CONTRIBUTION: !1,
                        COLOR: "#b95adb",
                        CODE_LENGTH: 5,
                        COMMAND_COOLDOWN_MS: 500
                    },
                    r = "#000000",
                    h = "#ffaa00",
                    l = ["squad_code", "squad", "new_squad", "leave_squad", "join_squad", "find_public_squad", "set_squad_public", "set_squad_private", "kick_squad"];
                class d {
                    static idAccumulator = 1;
                    static squads = new Map;
                    static generateCode() {
                        for (let t = 0; t < 100; t++) {
                            let t = "";
                            for (let e = 0; e < n.CODE_LENGTH; e++) t += "ABCDEFGHJKLMNPQRSTUVWXYZ23456789" [32 * Math.random() | 0];
                            if (!d.squads.has(t)) return t
                        }
                        return Math.random().toString(36).slice(2, 8).toUpperCase()
                    }
                    constructor(t) {
                        this.id = d.idAccumulator++, this.code = d.generateCode(), this.isPublic = !1, this.members = [], this.leader = t, this.banned = new Set, d.squads.set(this.code, this), this.add(t)
                    }
                    get isFull() {
                        return this.members.length >= n.MAX_MEMBERS
                    }
                    get averageLevel() {
                        return this.members.reduce((t, e) => t + e.level, 0) / Math.max(1, this.members.length)
                    }
                    isLevelInRange(t) {
                        return Math.abs(t.level - this.averageLevel) <= n.MAX_LEVEL_DIFFERENCE
                    }
                    add(t) {
                        this.members.push(t), t.squad = this, d.applyTeam(t)
                    }
                    remove(t) {
                        this.members = this.members.filter(e => e !== t), t.squad = null, d.applyTeam(t), 0 !== this.members.length ? this.leader === t && (this.leader = this.members[0]) : d.squads.delete(this.code)
                    }
                    broadcast(t, e = n.COLOR, i = null) {
                        for (var s of this.members) s !== i && s.systemMessage(t, e)
                    }
                    sendUpdate() {
                        for (var t of this.members) t.talk(a.de.SQUAD, this.serialize(t))
                    }
                    serialize(t) {
                        return {
                            inSquad: !0,
                            code: this.code,
                            isPublic: this.isPublic,
                            max: n.MAX_MEMBERS,
                            you: t.id,
                            leader: this.leader.id,
                            members: this.members.map(t => {
                                var e = t.body;
                                return {
                                    id: t.id,
                                    name: t.username,
                                    level: t.level,
                                    rarity: t.highestRarity,
                                    alive: !!e,
                                    x: e ? e.x : null,
                                    y: e ? e.y : null,
                                    hp: e ? e.health.ratio : 0,
                                    shield: e ? e.health.shieldRatio : 0
                                }
                            })
                        }
                    }
                    static applyTeam(t) {
                        var e = t.body;
                        e && !s.A.isTDM && (e.team = t.squad ? 1e9 + t.squad.id : e.id)
                    }
                    static sendNoSquad(t) {
                        t.talk(a.de.SQUAD, {
                            inSquad: !1
                        })
                    }
                    static create(t) {
                        if (t.squad) return t.systemMessage("You are already in a squad.", r);
                        var e = new d(t);
                        t.systemMessage(`You've joined a squad! (Code: ${e.code})`, n.COLOR), e.sendUpdate()
                    }
                    static join(t, e) {
                        var e = (e ?? "").trim().toUpperCase();
                        return e ? t.squad ? t.systemMessage(t.squad.code === e ? "You are already in that squad." : "You are already in a squad.", r) : (e = d.squads.get(e)) ? e.banned.has(t.id) ? t.systemMessage("Banned from that squad.", r) : e.isFull ? t.systemMessage("Squad is full.", r) : e.isLevelInRange(t) ? void d.#i(t, e) : t.systemMessage("Your level is out of range to join that squad.", r) : t.systemMessage("Squad not found.", r) : t.systemMessage("Usage: /join_squad [code]", h)
                    }
                    static findPublic(t) {
                        if (t.squad) return t.systemMessage("You are already in a squad.", r);
                        t.systemMessage("Finding public squad...", h);
                        var e = [...d.squads.values()].filter(e => e.isPublic && !e.isFull && !e.banned.has(t.id) && e.isLevelInRange(t));
                        if (0 === e.length) return t.systemMessage("No joinable public squad found for your level.", r);
                        e.sort((t, e) => e.members.length - t.members.length), d.#i(t, e[0])
                    }
                    static #i(t, e) {
                        e.add(t), e.broadcast(`${t.username} has joined the squad. (${e.members.length}/${n.MAX_MEMBERS})`, n.COLOR, t), t.systemMessage(`You've joined a squad! (Code: ${e.code})`, n.COLOR), e.sendUpdate()
                    }
                    static leave(t, e = !1) {
                        var i = t.squad;
                        i ? (i.remove(t), e || d.sendNoSquad(t), 0 < i.members.length && (i.broadcast(`${t.username} has left the squad. (${i.members.length}/${n.MAX_MEMBERS})`), i.sendUpdate())) : e || t.systemMessage("You are not in any squad.", r)
                    }
                    static setPublic(t, e) {
                        var i = t.squad;
                        return i ? i.leader !== t ? t.systemMessage("Only squad leader can do that.", r) : (i.isPublic = e, i.broadcast(`Squad is now ${e?"public":"private"}.`), void i.sendUpdate()) : t.systemMessage("You are not in any squad.", r)
                    }
                    static showCode(t) {
                        if (!t.squad) return t.systemMessage("You are not in any squad.", r);
                        t.systemMessage("Your squad code: " + t.squad.code, n.COLOR)
                    }
                    static kick(t, e) {
                        var i = t.squad;
                        if (!i) return t.systemMessage("You are not in any squad.", r);
                        if (i.leader !== t) return t.systemMessage("Only squad leader can do that.", r);
                        let s = (e ?? "").trim().toLowerCase();
                        return s ? (e = i.members.find(t => t.username.toLowerCase() === s)) && e !== t ? (i.banned.add(e.id), i.remove(e), e.systemMessage("You were kicked from squad.", r), d.sendNoSquad(e), i.broadcast(`${e.username} has left the squad. (${i.members.length}/${n.MAX_MEMBERS})`), void i.sendUpdate()) : t.systemMessage("Squad member not found.", r) : t.systemMessage("Usage: /kick_squad [username]", h)
                    }
                    static parseChat(t) {
                        t = /^\/squad(?:\s+([\s\S]*))?$/i.exec(t);
                        return t ? (t[1] ?? "").trim() : null
                    }
                    static handleCommand(t, e) {
                        if (!e.startsWith("/")) return !1;
                        var i = e.slice(1).trim().split(/\s+/),
                            e = i.shift().toLowerCase().replaceAll("-", "_");
                        if (!l.includes(e)) return !1;
                        var a = performance.now();
                        if (!(a - (t.lastSquadCommand ?? 0) < n.COMMAND_COOLDOWN_MS)) switch (t.lastSquadCommand = a, e) {
                            case "new_squad":
                                d.create(t);
                                break;
                            case "join_squad":
                                d.join(t, i[0]);
                                break;
                            case "leave_squad":
                                d.leave(t);
                                break;
                            case "find_public_squad":
                                d.findPublic(t);
                                break;
                            case "set_squad_public":
                                d.setPublic(t, !0);
                                break;
                            case "set_squad_private":
                                d.setPublic(t, !1);
                                break;
                            case "squad_code":
                                d.showCode(t);
                                break;
                            case "kick_squad":
                                d.kick(t, i.join(" "))
                        }
                        return !0
                    }
                    static resolveLooters(t, e) {
                        let i = Math.max(1, e),
                            a = n.LOOT_PERCENT_PER_MEMBER,
                            o = new Map;
                        for (let e of t) {
                            let t = s.A.clients.get(e.clientID);
                            if (t) {
                                let i = t.squad ?? t,
                                    a = o.get(i);
                                a || (a = {
                                    squad: t.squad,
                                    damage: 0,
                                    contributors: []
                                }, o.set(i, a)), a.damage += e.damage, a.contributors.push(t)
                            }
                        }
                        let r = [];
                        return [...o.values()].map(t => ({
                            ...t,
                            size: t.squad ? t.squad.members.length : 1,
                            damagePercent: t.damage / i
                        })).filter(t => t.damagePercent >= t.size * a - 1e-9).sort((t, e) => e.damage - t.damage).slice(0, n.MAX_LOOT_ENTRIES).forEach(t => {
                            var i;
                            for (i of t.squad && !n.REQUIRE_CONTRIBUTION ? t.squad.members : t.contributors) r.push({
                                client: i,
                                squadSize: t.size,
                                damagePercent: t.damagePercent
                            })
                        }), r
                    }
                }
                setInterval(() => d.squads.forEach(t => t.sendUpdate()), 200), i.d(e, ["k", 0, n])
            },
            446(t, e, i) {
                i.d(e, {
                    GJ: () => n,
                    cK: () => a,
                    ey: () => r,
                    hf: () => c,
                    hs: () => h,
                    lm: () => s.lm
                });
                var s = i(110);
                let a = structuredClone(s.cK),
                    n = [new s.lm("Basic", 22.5, 10, 10).setDescription("A simple petal. Not too strong, not too weak."), new s.lm("Light", 5.625, 6.5, 17).setMulti([1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 7, 7], 0, !0).setSize(.75).setDescription("It's very light and recharges quickly, at the cost of damage."), new s.lm("Faster", 14.625, 12, 7).setSize(.75).setExtraRadians(.03).setDescription("This one makes your petals spin faster."), new s.lm("Heavy", 45, 100, 2.5).setSize(1.25).setDensity(3).setDescription("A more chunky petal that hits harder but takes longer to recharge."), new s.lm("Stinger", 101.25, 1, 75).setMulti([1, 1, 2, 2, 3, 3, 4, 4, 5, 5], 1, !0).setDescription("A fragile petal that deals lots of damage."), new s.lm("Rice", 0, .5, 5).setSize(1.25).setDescription("A bit weak, but recharges instantly."), new s.lm("Rock", 45, 50, 5.5).setSize(1.3).setDescription("It's a rock, not much to say about it."), new s.lm("Cactus", 45, 18, 6).setSize(1.25).setExtraHealth(35).setHuddles(1).setDescription("A petal that gives you extra health. Pretty magical if you ask me."), new s.lm("Leaf", 22.5, 8, 6).setSize(1.2).setConstantHeal(5.5).setDescription("A petal that heals you over time by the power of photosynthesis."), new s.lm("Wing", 28.125, 10, 10).setSize(1.3).setWingMovement(!0).setDescription("It comes and it goes."), new s.lm("Bone", 33.75, 10, 6).setSize(1.6).setArmor(6).setDescription("A petal that reduces incoming damage."), new s.lm("Dirt", 33.75, 8, 8).setSize(1.3).setExtraHealth(55).setSpeedMultiplier(.925).setExtraSize(2.5).setHuddles(1).setDescription("The extra soil gives your flower more mass, but it does slow you down a bit..."), new s.lm("Magnolia", 33.75, 8, 8).setConstantHeal(3).setExtraHealth(20).setSize(1.5).setDescription("A purely magical petal that heals you over time while simultaneously making you tougher."), new s.lm("Corn", 112.5, 425, 2).setSize(1.6).setDescription("It's a piece of corn. They say ants like to snack on it."), new s.lm("Sand", 10.125, 5, 8).setSize(.85).setMulti(4, !0).setDescription("Some fine grains of sand. They recharge quickly and can pack a punch."), new s.lm("Orange", 16.875, 12.5, 7.5).setMulti(3, !0).setDescription("A bunch of oranges. They're pretty juicy."), new s.lm("Missile", 22.5, 4, 18.5).setLaunchable(.7, 45).setSize(1.35).setDescription("You can actually shoot this one!"), new s.lm("Pea.projectile", 2250, 3, 3).setDescription("[object null object]"), new s.lm("Rose", 33.75, 5, 5).setHealing(12.5).setHuddles(1).setDescription("Not great at combat, but it's healing properties are amazing."), new s.lm("Yin Yang", 22.5, 9, 11).setYinYang(1).setDescription("The mysterious petal of balance."), new s.lm("Pollen", 16.875, 13, 13).setSize(.6).setLaunchable(0, 75).setMulti([1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5], !1, !0).setDescription("It makes you sneeze. Don't drop it!"), new s.lm("Honey", 11.25, 7.5, 7.5).setSize(1.1).setEnemySpeedMultiplier(.45, 5).setDescription("It's sticky and will slow your enemies down."), new s.lm("Iris", 22.5, 10, 5).setSize(.8).setPoison(12.5, 5).setDescription("Packs an unexpected punch in its secret weapon: poison."), new s.lm("Web", 45, 7, 7).setDescription("Sticky!"), new s.lm("Web.projectile", 2250, 1e5, 0).setSize(30).setEnemySpeedMultiplier(.334, .05).setIgnoreWalls(1).setDescription("[object null object]"), new s.lm("Third Eye", 0, 0, 0).setExtraRange(.5).setMulti(0, !1).setWearable(s.DQ.THIRD_EYE).setDescription("Through the eye of the beholder comes extra range."), new s.lm("Pincer", 22.5, 7.5, 7.5).setSize(1.2).setPoison(2, 5).setEnemySpeedMultiplier(.6, 5).setDescription("Poisonous, and it slows down your enemies. A perfect double whammy."), new s.lm("Beetle Egg", 45, 25, 1).setSize(1.5).setHuddles(1).setDescription("Something might pop out of this!"), new s.lm("Antennae", 0, 0, 0).setExtraVision(150).setMulti(0, !1).setWearable(s.DQ.ANTENNAE).setDescription("These feelers give you some extra vision."), new s.lm("Peas", 33.75, 20, 17.5).setSize(1.15).setDescription("A pod of peas. They'll explode if you're not careful."), new s.lm("Stick", 22.5, 25, 1).setSize(1.25).setHuddles(1).setMulti(2, !1).setDescription("A bundle of sticks... I wonder what'll happen if you spin them around in the desert..."), new s.lm("Scorpion Missile.projectile", 2250, 5, 2.5).setPoison(2.5, 5).setDescription("[object null object]"), new s.lm("Dahlia", 16.875, 5, 5).setHealing(3).setSize(.5).setHuddles(1).setMulti(3, !0).setDescription("A very consistent trickle heal."), new s.lm("Primrose", 22.5, 12.5, 7.5).setSize(1.3).setHuddles(1).setHealSpit(67.5, 125, 10).setDescription("Said to be from a mystical covenant of witches who specialized in healing nature."), new s.lm("Fire Spellbook", 28.125, 15, 5).setSize(1.2).setPentagramAbility(90, 150, 10, {
                        damage: 5,
                        duration: 5
                    }, {
                        multiplier: .5,
                        duration: 5
                    }).setHuddles(1).setDescription("A tome of ancient spells. It's said to be able to focus the power of a fallen Demon."), new s.lm("Deity", 0, 50, 50).setSize(1.15).setMulti(3, !0).setHealSpit(10, 1e3, 5).setConstantHeal(1e3).setExtraHealth(1e4).setEnemySpeedMultiplier(.1, 10).setDamageReduction(.2).setExtraRadians(.01).setExtraRange(1.05).setExtraVision(5).setPoison(5, 10).setSpeedMultiplier(1.05).setWingMovement(1).setLightning([5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10], 512, 128).setDescription("A petal that channels the power of all that came before."), new s.lm("Lightning", 22.5, 1e-15, 5).setLightning([3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 9], 256, 7).setDescription("Shockingly shocking!"), new s.lm("Powder", 16.875, 3, 5).setSize(1.65).setSpeedMultiplier(1.03).setHuddles(1).setDescription("This special cocaine will make you go fast!"), new s.lm("Ant Egg", 56.25, 25, 1).setSize(1.1).setMulti(4, !1).setHuddles(1).setDescription("A petal that spawns ants. They'll help you out!"), new s.lm("Yucca", 33.75, 8, 6).setSize(1.2).setConstantHeal(7.5, !0).setDescription("A strange leaf that heals you but only when you're in defensive mode."), new s.lm("Magnet", 45, 9, 6).setSize(1.55).setExtraPickupRange(125).setAttractsLightning(1).setHuddles(1).setDescription("This petal's magnetic field will attract nearby items. Does not stack."), new s.lm("Amulet", 0, 0, 0).setMulti(0, !1).setWearable(s.DQ.AMULET).setDamageReflection(.175, .275).setDescription("What an oddity! It's said to reflect a portion of incoming conventional damage. Does not stack."), new s.lm("Jelly", 23, 9, 7).setDensity(20).setDescription("Super bouncy! Knocks all your enemies around. Very fun to use and cause problems with."), new s.lm("Yggdrasil", 1012.5, 10, 0).setRevive(.15, [125, 120, 115, 110, 105, 100, 95, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 40, 35, 30, 25, 20, 15, 10, 7, 5]).setHuddles(1).setDescription("Rumored to bring pla- no. it revives players. A dead, drying leaf. Ironic."), new s.lm("Glass", 45, 1e-15, 2.5).setPhases(1).setDescription("A shard of glass that phases through enemies."), new s.lm("Dandelion", 22.5, 10, 8).setMulti(2, !1).setSize(1.4).setLaunchable(.575, 35).setEnemySpeedMultiplier(.65, 6).setDescription("A paralyzing force."), new s.lm("Sponge", 33.75, 24, 0).setSize(4 / 3).setHuddles(1).setAbsorbsDamage(35, [67.5, 67.5, 67.5, 90, 90, 90, 112.5, 112.5, 112.5, 135, 157.5, 180]).setDescription("It absorbs conventional damage done to your flower. If incoming damage is too great, you will suffer all of the damage the sponge has contained at once."), new s.lm("Pearl", 45, 23, 6.5).setSize(2).setPlaceDown(1).setDescription("A pearl that can be placed on the ground. You can call it back to you at any time."), new s.lm("Shell", 33.75, 13, 6).setSize(1.5).setShield(12.5).setHuddles(1).setDescription("A shell that provides extra protection through a shield."), new s.lm("Bubble", 11.25, 1e-15, 1e-15).setSize(1.3).setBoost([5, 7, 11, 15, 20, 25, 30, 35, 40, 45, 50, 55].map(t => 2 * t | 0), [1, .9, .8, .7, .6, .5, .5, .4, .3, .2, .1, .1].map(t => 22.5 * t | 0)).setDescription("It will boost you when you pop it."), new s.lm("Air", 0, 0, 0).setMulti(0, !1).setWearable(s.DQ.AIR).setExtraSize(3).setDescription("Literally nothing at all, but it puffs you up."), new s.lm("Starfish", 33.75, 9, 11).setSize(1.4).setConstantHeal(9, !1, .7).setDescription("A leg of a starfish. It will heal you quite effectively while you are under 70% health."), new s.lm("Fang", 28.125, 8, 10).setSize(1.15).setHealBack([.2, .25, .3, .35, .4, .45, -.5, .55, .6, .65, .7, .75]).setDescription("The fang of a dangerous Leech. It will heal back the damage it causes."), new s.lm("Goo", 39.375, 10, 10).setSize(1.3).setPoison(2, 5).setEnemySpeedMultiplier(.7, 5).setLaunchable(1, 35).setDescription("This sticky goo isn't good for you..."), new s.lm("Maggot Poo", 22.5, 5, 5.5).setSize(1.3).setDamageReflection(.05).setLaunchable(0, 75).setDescription("A steaming pile of shi- I mean, poo."), new s.lm("Lightbulb", 22.5, 10, 10).setSize(1.4).setAttractsAggro(1).setHuddles(1).setLighting(1).setDescription("Mobs will prioritize your shiny bulb when in use. The priority increases with each rarity, and stacks with itself."), new s.lm("Battery", 50.625, 1e-15, 0).setPhases(1).setSize(1.34).setLightning(4, 256, 5, [2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7], !0).setDescription("A battery that can release electric charges when its parent is hit."), new s.lm("Dust", 16.875, 6, 7.5).setMulti(3, !0).setLaunchable(.7, 55).setDensity(1.5).setDescription("A cloud of dust that can be launched at enemies."), new s.lm("Armor", 0, 0, 0).setMulti(0, !1).setWearable(s.DQ.ARMOR).setExtraHealth(-10).setDamageReduction(.25).setDescription("This petal greatly protects you, but at a cost..."), new s.lm("Wasp Missile.projectile", 2250, 4, 4).setPoison(2, 8).setDescription("[object null object]"), new s.lm("Shrub", 33.75, 15, 6).setSize(1.2).setExtraHealth(15).setPoison(3, 2).setDescription("Extra HP with a bonus: poison!"), new s.lm("projectile.grape", 2250, 1, 4).setPoison(.75, 6).setDescription("[object null object]"), new s.lm("Grapes", 33.75, 15, 10).setSize(1.15).setPoison(7.5, 5).setDescription("With an added bonus: Poison!"), new s.lm("Lantern", 45, 5, 5).setHuddles(1).setDescription("This fragile lantern shines so bright...").setLighting(3), new s.lm("web.player.launched", 2250, 1e5, 0).setSize(30).setEnemySpeedMultiplier(.334, .05).setIgnoreWalls(1).setDescription("[object null object]"), new s.lm("Branch", 67.5, 10, 10).setSize(1.5).setHuddles(1).setMulti(2, !1).setDescription("A fragile branch from the Wilt."), new s.lm("Leech Egg", 45, 25, 1).setSize(1.5).setHuddles(1).setDescription("Summons leeches to help protect you!"), new s.lm("Hornet Egg", 45, 25, 1).setSize(1.5).setMulti(2, !1).setHuddles(1).setDescription("Hey wait a minute... This isn't a Beetle Egg!"), new s.lm("Candy", 22.5, 5, 5).setSize(.9).setMulti(5, !0).setDescription("Ooh, tasty!"), new s.lm("Claw", 45, .25, 8).setExtraDamage(.75, 1, 7.5).setDescription("Sharp against the strong, weak against the weak."), new s.lm("Bullet.projectile", 1e3, 12, 2).setDescription("[object null object]"), new s.lm("Square Egg", 45, 50, 1).setSize(1.2).setHuddles(1).setDescription("This isn't from this world..."), new s.lm("Triangle Egg", 67.5, 100, 2).setSize(1.5).setHuddles(1).setDescription("This isn't from this world..."), new s.lm("Pentagon Egg", 90, 200, 4).setSize(1.8).setHuddles(1).setDescription("This isn't from this world..."), new s.lm("Jericho Flower", 22.5, 11.25, 12).setSize(1.2).setConstantHeal(5.5).setDescription("The rumored leaf of ressurection. A scam, though, as it only heals.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", -1.2, 0).addAction("quadraticCurveTo", -1.25, -.45, -.8, -.55).addAction("quadraticCurveTo", -.35, -1.05, .1, -.65).addAction("quadraticCurveTo", .65, -.75, 1.2, 0).addAction("quadraticCurveTo", .65, .75, .1, .65).addAction("quadraticCurveTo", -.35, 1.05, -.8, .55).addAction("quadraticCurveTo", -1.25, .45, -1.2, 0).addAction("closePath").addAction("fill", "#55B94A").addAction("beginPath").addAction("moveTo", -1.2, 0).addAction("quadraticCurveTo", -1.25, -.45, -.8, -.55).addAction("quadraticCurveTo", -.35, -1.05, .1, -.65).addAction("quadraticCurveTo", .65, -.75, 1.2, 0).addAction("quadraticCurveTo", .65, .75, .1, .65).addAction("quadraticCurveTo", -.35, 1.05, -.8, .55).addAction("quadraticCurveTo", -1.25, .45, -1.2, 0).addAction("closePath").addAction("stroke", "#286B25", .12, 0).addAction("beginPath").addAction("moveTo", -1.05, 0).addAction("quadraticCurveTo", 0, .05, .9, 0).addAction("stroke", "#1A7915", .07, 0).addAction("beginPath").addAction("moveTo", -.55, 0).addAction("lineTo", -.75, -.4).addAction("moveTo", -.05, 0).addAction("lineTo", -.15, -.5).addAction("moveTo", .45, 0).addAction("lineTo", .65, -.4).addAction("stroke", "#51D54A", .045, 0).addAction("beginPath").addAction("moveTo", -.55, 0).addAction("lineTo", -.75, .4).addAction("moveTo", -.05, 0).addAction("lineTo", -.15, .5).addAction("moveTo", .45, 0).addAction("lineTo", .65, .4).addAction("stroke", "#51D54A", .045, 0)), new s.lm("Holy Wing", 33.75, 10, 15).setSize(1.6).setWingMovement(!0).setDescription("The wing of the heavenly guard.").setDrawing((new s.H1).addAction("rotate", 45).addAction("beginPath").addAction("arc", 0, 0, 1, -.63, 3.7699).addAction("quadraticCurveTo", 0, .6, .77, -.63).addAction("closePath").addAction("paint", "#FFF1A8", .25, .25)), new s.lm("Holy Corn", 112.5, 225, 4).setSize(1.6).setDescription("corn. tanky, now heavenly.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", .85, .85).addAction("quadraticCurveTo", 1.3, 0, .85, -.85).addAction("bezierCurveTo", .55, -1.3, -.05, -.95, -.9, -.55).addAction("quadraticCurveTo", -.1, 0, -.9, .55).addAction("bezierCurveTo", -.05, .95, .55, 1.3, .85, .85).addAction("closePath").addAction("paint", "#FFF0A6", .25, .25)), new s.lm("Holy Rice", 1.125, 1, .5).setSize(6).setDescription("Impeccable recharge time. awesome shield.").setDrawing((new s.H1).addAction("rotate", 45).addAction("beginPath").addAction("moveTo", -.7, .1).addAction("quadraticCurveTo", 0, -.4, .7, .1).addAction("stroke", "#FFF0A6", .4, 0)), new s.lm("Holy Light", 5.625, 6.5, 17).setMulti([1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 7, 7], 0, !0).setDescription("A hollow, holy light that recharges quickly.").setDrawing((new s.H1).addAction("beginPath").addAction("arc", 0, 0, .5, 0, 6.2832).addAction("closePath").addAction("paint", "#FFECA1", .2, .2).addAction("beginPath").addAction("arc", 0, 0, .25, 0, 6.2832).addAction("closePath").addAction("paint", "#B58A27", .15, .15)), new s.lm("Devil's Horn", 56.25, 3, 40).setMulti([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2], 0, !0).setDescription("A wicked, curved horn from the depths of hell.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", 0, 0).addAction("bezierCurveTo", .2, -2.8, 3.6, -3.1, 3, -1).addAction("lineTo", 3, 1).addAction("bezierCurveTo", 3.8, -2.2, .4, -1.5, 0, 0).addAction("closePath").addAction("fill", "#8736B5").addAction("stroke", "#45145F", .225, 0)), new s.lm("Demon Shard", 22.5, 10, 10).setHealBack([.05, .1, .15, .2, .25, .3, .35, .4, .45, .5, .55, .6, .65, .7, .75, .8, , 85, .9, .95, 1, 1.1, 1.2, 1.3, 1.4, 1.5]).setDescription("A cursed shard that steals life from anything it strikes.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", -.2, -1.8).addAction("lineTo", 1.2, -1.1).addAction("lineTo", 1.7, .3).addAction("lineTo", .5, 1.7).addAction("lineTo", -1.2, 1.2).addAction("lineTo", -1.7, -.3).addAction("closePath").addAction("fill", "#9B285C").addAction("beginPath").addAction("moveTo", -.2, -1.8).addAction("lineTo", -.8, -.5).addAction("lineTo", .3, 0).addAction("lineTo", .5, -.9).addAction("closePath").addAction("fill", "#A83265").addAction("beginPath").addAction("moveTo", -.2, -1.8).addAction("lineTo", 1.2, -1.1).addAction("lineTo", .5, -.9).addAction("lineTo", .3, 0).addAction("closePath").addAction("fill", "#A12B60").addAction("beginPath").addAction("moveTo", 1.2, -1.1).addAction("lineTo", 1.7, .3).addAction("lineTo", .3, 0).addAction("lineTo", .5, -.9).addAction("closePath").addAction("fill", "#942454").addAction("beginPath").addAction("moveTo", 1.7, .3).addAction("lineTo", .5, 1.7).addAction("lineTo", .3, 0).addAction("closePath").addAction("fill", "#A32B60").addAction("beginPath").addAction("moveTo", .5, 1.7).addAction("lineTo", -1.2, 1.2).addAction("lineTo", -.8, -.5).addAction("lineTo", .3, 0).addAction("closePath").addAction("fill", "#9E2A5D").addAction("beginPath").addAction("moveTo", -1.2, 1.2).addAction("lineTo", -1.7, -.3).addAction("lineTo", -.8, -.5).addAction("closePath").addAction("fill", "#962656").addAction("beginPath").addAction("moveTo", -.2, -1.8).addAction("lineTo", 1.2, -1.1).addAction("lineTo", 1.7, .3).addAction("lineTo", .5, 1.7).addAction("lineTo", -1.2, 1.2).addAction("lineTo", -1.7, -.3).addAction("closePath").addAction("stroke", "#48132F", .2, 0)), new s.lm("Halo", 45, 5, 5).setHealing(15).setHuddles(1).setDescription("The Halo of an Angel. It is said to act as a source of healing.").setDrawing((new s.H1).addAction("beginPath").addAction("arc", 0, 0, .65, 0, 6.2832).addAction("closePath").addAction("paint", "#FFD84D", .2, .2).addAction("beginPath").addAction("arc", 0, 0, .38, 0, 6.2832).addAction("closePath").addAction("paint", "#B58A27", .15, .15)), new s.lm("Flying Curse", 33.75, 15, 10).setSize(1.3).setWingMovement(!0).setPoison(12.5, 5).setDescription("A cursed wing that returns like a boomerang, poisoning anything it strikes.").setDrawing((new s.H1).addAction("rotate", 45).addAction("beginPath").addAction("arc", 0, 0, 1, -.63, 3.7699).addAction("quadraticCurveTo", 0, .6, .77, -.63).addAction("closePath").addAction("paint", "#9d1093", .25, .25)), new s.lm("Golden Leaf", 22.5, 10, 0).setReloadReduction(1, 1).setDescription("A golden leaf that reduces the reload time of all equipped petals.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", -.6609, .4525).addAction("quadraticCurveTo", -.2989, .6336, .1536, .5431).addAction("quadraticCurveTo", .5157, .4525, .7872, .2715).addAction("quadraticCurveTo", 1.104, .0453, .8777, -.181).addAction("quadraticCurveTo", .6062, -.4525, .1536, -.5431).addAction("quadraticCurveTo", -.2989, -.6336, -.7062, -.4073).addAction("quadraticCurveTo", -1.2493, .0453, -.6609, .4525).addAction("closePath").addAction("fill", "#edf81e").addAction("stroke", "#bfbf4d", .2, 0).addAction("beginPath").addAction("moveTo", .6, 0).addAction("quadraticCurveTo", 0, .1, -.6, 0).addAction("moveTo", -1, 0).addAction("quadraticCurveTo", -1.3, -.05, -1.35, -.1).addAction("stroke", "#b4b750", .2, 0).addAction("closePath")), new s.lm("Golden Berry", 22.5, 1, 1).setHuddles(1).setSpeedMultiplier(1.04).setSize(1).setDescription("A little golden berry. Heaven's cocaine.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", 0, -.9).addAction("bezierCurveTo", .8, -.9, 1, -.2, .85, .45).addAction("bezierCurveTo", .7, 1.1, -.7, 1.1, -.85, .45).addAction("bezierCurveTo", -1, -.2, -.8, -.9, 0, -.9).addAction("closePath").addAction("fill", "#F2C94C").addAction("stroke", "#A87922", .15, 0).addAction("beginPath").addAction("moveTo", 0, -.85).addAction("lineTo", .12, -1.3).addAction("stroke", "#795126", .18, 0).addAction("beginPath").addAction("moveTo", .08, -1.15).addAction("quadraticCurveTo", .65, -1.55, .85, -1.05).addAction("quadraticCurveTo", .45, -.9, .08, -1.15).addAction("closePath").addAction("fill", "#E8C84A").addAction("stroke", "#A87922", .12, 0)), new s.lm("Beetle Shell", 45, 5, 5).setExtraHealth(45).setSize(1.2).setDescription("A tough, gold3n beetle shell.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", 0, -1).addAction("bezierCurveTo", .8, -1, 1.05, -.35, .95, .4).addAction("bezierCurveTo", .85, 1, .35, 1.15, 0, 1.15).addAction("bezierCurveTo", -.35, 1.15, -.85, 1, -.95, .4).addAction("bezierCurveTo", -1.05, -.35, -.8, -1, 0, -1).addAction("closePath").addAction("fill", "#E5B52F").addAction("stroke", "#805719", .16, 0).addAction("beginPath").addAction("moveTo", -.08, -.85).addAction("bezierCurveTo", -.65, -.85, -.85, -.2, -.75, .4).addAction("bezierCurveTo", -.6, .8, -.3, .95, -.08, .95).addAction("closePath").addAction("fill", "#F5D66B").addAction("beginPath").addAction("moveTo", .08, -.85).addAction("bezierCurveTo", .65, -.85, .85, -.2, .75, .4).addAction("bezierCurveTo", .6, .8, .3, .95, .08, .95).addAction("closePath").addAction("fill", "#C99520").addAction("beginPath").addAction("moveTo", 0, -.95).addAction("lineTo", 0, 1.05).addAction("stroke", "#805719", .12, 0)), new s.lm("Crystal", 112.5, 1, 50).setSize(1.2).setDescription("A fragile crystal with devastating power.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", 0, -1.3).addAction("lineTo", .85, -.55).addAction("lineTo", .75, .75).addAction("lineTo", 0, 1.2).addAction("lineTo", -.75, .75).addAction("lineTo", -.85, -.55).addAction("closePath").addAction("fill", "#A9DDF5").addAction("stroke", "#527F9B", .15, 0).addAction("beginPath").addAction("moveTo", 0, -1.3).addAction("lineTo", 0, 1.2).addAction("lineTo", -.75, .75).addAction("lineTo", -.85, -.55).addAction("closePath").addAction("fill", "#D9F3FF").addAction("beginPath").addAction("moveTo", 0, -1.3).addAction("lineTo", .85, -.55).addAction("lineTo", .75, .75).addAction("lineTo", 0, 1.2).addAction("closePath").addAction("fill", "#83C5E8")), new s.lm("Golden Mandible", 22.5, 15, 5).setDescription("The jaws of a beetle. stacks damage with itself.").setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", -2.79, -3.6).addAction("quadraticCurveTo", -2.55, -2.75, -1.65, -2.28).addAction("lineTo", -2.31, -1.2).addAction("lineTo", -.57, -1.5).addAction("quadraticCurveTo", -.36, -1.35, -.33, -1.14).addAction("quadraticCurveTo", -.8, -.9, -1.17, -.54).addAction("quadraticCurveTo", -1.25, -.35, -1.17, -.18).addAction("quadraticCurveTo", -.65, -.15, .15, -.06).addAction("quadraticCurveTo", .75, .15, .93, .72).addAction("quadraticCurveTo", 1.05, 1.2, .75, 1.86).addAction("quadraticCurveTo", .3, 2.55, -.15, 3.06).addAction("quadraticCurveTo", -.3, 3.3, -.21, 3.54).addAction("quadraticCurveTo", .45, 3.75, 1.29, 3.6).addAction("quadraticCurveTo", 2.1, 3.45, 2.85, 2.58).addAction("quadraticCurveTo", 3, 1.95, 2.85, 1.32).addAction("quadraticCurveTo", 2.75, -.1, 1.83, -1.26).addAction("quadraticCurveTo", .7, -2.8, -1.65, -3.42).addAction("quadraticCurveTo", -2.35, -3.55, -2.79, -3.6).addAction("closePath").addAction("fill", "#E5AD27").addAction("stroke", "#80520B", .2, 0))],
                    o = t => n.findIndex(e => e.name === t),
                    r = (n[o("Web")].setShootOut(o("web.player.launched")), n[o("Peas")].setSplits(o("Pea.projectile"), 4), n[o("Grapes")].setSplits(o("projectile.grape"), 4), [new s.XE("Ladybug", 25, 10, 25, 2.5).addDrop(o("Light")).addDrop(o("Rose"), .6), new s.XE("Rock", 75, 5, 27.5, 0).addDrop(o("Rock")).addDrop(o("Heavy"), .5, 2), new s.XE("Bee", 15, 25, 25, 4).setMoveInSines(1).setNeutral(1).addDrop(o("Stinger"), .7).addDrop(o("Pollen")).addDrop(o("Honey"), .4), new s.XE("Spider", 20, 10, 20, 4).setAggressive(1).setPoison(5, 3).setProjectile({
                        petalIndex: o("Web") + 1,
                        cooldown: 22.5,
                        health: 1 / 0,
                        damage: 0,
                        speed: 0,
                        range: 175,
                        size: 1,
                        runs: !0,
                        nullCollision: !0
                    }).addDrop(o("Faster")).addDrop(o("Web"), .5).addDrop(o("Third Eye"), .025, 5), new s.XE("Beetle", 30, 10, 30, 3).setAggressive(1).addDrop(o("Iris")).addDrop(o("Pincer"), .8).addDrop(o("Beetle Egg"), .225), new s.XE("Leafbug", 35, 3.5, 30, 2.5).setNeutral(1).setDamageReduction(.13).addDrop(o("Leaf")).addDrop(o("Bone"), .5).addDrop(o("Cactus"), .25), new s.XE("Roach", 30, 5, 30, 5.5).setNeutral(1).addDrop(o("Antennae"), 1, 2).addDrop(o("Magnolia"), .6).addDrop(o("Bone"), .6), new s.XE("Hornet", 35, 15, 30, 3).setAggressive(1).setProjectile({
                        petalIndex: o("Missile"),
                        cooldown: 45,
                        health: 4,
                        damage: 5,
                        speed: 3.75,
                        range: 55
                    }).addDrop(o("Missile")).addDrop(o("Antennae"), 1, 2).addDrop(o("Orange")), new s.XE("Mantis", 35, 10, 32.5, 2).setAggressive(1).setProjectile({
                        petalIndex: o("Pea.projectile"),
                        cooldown: 140.625,
                        health: 1.25,
                        damage: 1.5,
                        speed: 4.5,
                        range: 55,
                        size: .2,
                        multiShot: {
                            count: 3,
                            delay: 256
                        }
                    }).addDrop(o("Peas")).addDrop(o("Antennae"), .5, 2), new s.XE("Pupa", 40, 10, 30, 1).setAggressive(1).setProjectile({
                        petalIndex: o("Rock"),
                        cooldown: 78.75,
                        health: .8,
                        damage: 1.1,
                        speed: 4,
                        range: 45,
                        size: .3,
                        multiShot: {
                            count: 5,
                            delay: 10,
                            spread: .2
                        }
                    }).addDrop(o("Rock")).addDrop(o("Wing")).addDrop(o("Heavy"), .5, 2), new s.XE("Sandstorm", 45, 15, 35, 3).setSandstormMovement(1).setSize(35, s.rx.SIZE_SCALE, .9, .25).addDrop(o("Sand")).addDrop(o("Glass"), .7).addDrop(o("Stick"), .2, 2), new s.XE("Scorpion", 45, 7.5, 32.5, 3).setAggressive(1).setStrafes(30, 15, 1.25).setProjectile({
                        petalIndex: o("Scorpion Missile.projectile"),
                        cooldown: 45,
                        health: 2,
                        damage: 2,
                        speed: 5,
                        range: 65,
                        size: .2
                    }).addDrop(o("Pincer")).addDrop(o("Iris")), new s.XE("Demon", 100, 7.5, 35, 1).setAggressive(1).setPushability(.8).setProjectile({
                        petalIndex: o("Missile"),
                        cooldown: 112.5,
                        health: 1,
                        damage: 1,
                        speed: 5,
                        range: 120,
                        size: .1334,
                        multiShot: {
                            count: 4,
                            delay: 128,
                            spread: .5
                        }
                    }).addDrop(o("Bone")).addDrop(o("Lightning"), .2).addDrop(o("Fire Spellbook"), .03), new s.XE("Jellyfish", 40, 15, 30, 2.5).setAggressive(1).setLightning([75, 75, 75, 65, 65, 65, 55, 55, 55, 45, 35, 25], [2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 8], 125, 2).addDrop(o("Lightning")).addDrop(o("Jelly")), new s.XE("Cactus", 50, 20, 30, 0).setPushability(.5).addDrop(o("Cactus")).addDrop(o("Stinger"), .8), new s.XE("Baby Ant", 10, 5, 15, 2).addDrop(o("Light"), .5).addDrop(o("Faster"), .5).addDrop(o("Rice"), .5), new s.XE("Worker Ant", 15, 5, 15, 3.25).setNeutral(1).addDrop(o("Light"), .5).addDrop(o("Leaf"), .5).addDrop(o("Corn"), .5), new s.XE("Soldier Ant", 25, 5, 15, 3.5).setAggressive(1).addDrop(o("Faster"), .5).addDrop(o("Wing"), .5), new s.XE("Queen Ant", 100, 5, 25, 3.5).setAggressive(1).setPushability(.8).addDrop(o("Dahlia")).addDrop(o("Dirt"), .5).addDrop(o("Ant Egg"), .8), new s.XE("Ant Hole", 100, 1, 25, 0).setPushability(0).addDrop(o("Dirt")).addDrop(o("Ant Egg"), .5), new s.XE("Baby Fire Ant", 10, 10, 15, 2).addDrop(o("Light"), .5).addDrop(o("Yucca"), .5), new s.XE("Worker Fire Ant", 15, 10, 15, 3.25).setNeutral(1).addDrop(o("Light"), .5).addDrop(o("Yucca"), .5), new s.XE("Soldier Fire Ant", 25, 10, 15, 3.5).setAggressive(1).addDrop(o("Faster"), .5).addDrop(o("Glass"), .5), new s.XE("Queen Fire Ant", 100, 10, 25, 3.5).setAggressive(1).setPushability(.8).addDrop(o("Primrose"), .5).addDrop(o("Dirt"), .5).addDrop(o("Ant Egg"), .8), new s.XE("Fire Ant Hole", 100, 2, 25, 0).setPushability(0).addDrop(o("Dirt")).addDrop(o("Ant Egg"), .5).addDrop(o("Magnet"), .5, 2), new s.XE("Baby Termite", 15, 5, 15, 2).setDamageReduction(.1).setDamageReflection(.05, .5).addDrop(o("Bone"), .5).addDrop(o("Amulet"), .15), new s.XE("Worker Termite", 20, 5, 15, 3.25).setNeutral(1).setDamageReduction(.1).setDamageReflection(.05, .5).addDrop(o("Bone"), .5).addDrop(o("Amulet"), .15), new s.XE("Soldier Termite", 30, 5, 15, 3.5).setAggressive(1).setDamageReduction(.1).setDamageReflection(.05, .5).addDrop(o("Bone"), .5).addDrop(o("Amulet"), .15), new s.XE("Termite Overmind", 150, 2, 30, .5).setAggressive(1).setPushability(.5).setDamageReduction(.1).setDamageReflection(.05, .5).addDrop(o("Ant Egg"), .5).addDrop(o("Amulet"), .4), new s.XE("Termite Mound", 150, 1, 30, 0).setDamageReduction(.1).setPushability(0).addDrop(o("Dirt")).addDrop(o("Armor"), .75).addDrop(o("Magnet"), .5), new s.XE("Ant Egg", 20, 1, 15, 0).addDrop(o("Ant Egg")), new s.XE("Queen Ant Egg", 20, 1, 15, 0), new s.XE("Fire Ant Egg", 20, 2, 15, 0).addDrop(o("Ant Egg")), new s.XE("Queen Fire Ant Egg", 20, 2, 15, 0), new s.XE("Termite Egg", 30, 1, 15, 0).addDrop(o("Ant Egg")), new s.XE("Evil Ladybug", 25, 15, 25, 2.5).setAggressive(1).setDamageReduction(.125).addDrop(o("Dahlia")).addDrop(o("Yin Yang"), .15), new s.XE("Shiny Ladybug", 25, 10, 25, 2.5).setNeutral(1).addDrop(o("Primrose")).addDrop(o("Yggdrasil"), .15, 3), new s.XE("Angelic Ladybug", 55, 15, 25, 2.5).setNeutral(1).setDamageReflection(.05, .5).addDrop(o("Dahlia")).addDrop(o("Yin Yang"), .15).addDrop(o("Third Eye"), .05, 3), new s.XE("Centipede", 25, 10, 22.5, 3.5).setNeutral(1).setCentipedeMovement(1).addDrop(o("Peas"), .5).addDrop(o("Leaf"), .5), new s.XE("Centipede", 25, 10, 22.5, 3.5).setSystem(1).setNeutral(1).setCentipedeMovement(1).addDrop(o("Peas"), .5).addDrop(o("Leaf"), .5), new s.XE("Desert Centipede", 20, 10, 22.5, 5).setDesertCentipedeMovement(1).addDrop(o("Powder"), .5).addDrop(o("Sand"), .5), new s.XE("Desert Centipede", 20, 10, 22.5, 5).setSystem(1).setDesertCentipedeMovement(1).addDrop(o("Powder"), .5).addDrop(o("Sand"), .5), new s.XE("Evil Centipede", 25, 10, 22.5, 3.5).setAggressive(1).setCentipedeMovement(1).addDrop(o("Iris"), .5).addDrop(o("Grapes"), .5), new s.XE("Evil Centipede", 25, 10, 22.5, 3.5).setSystem(1).setAggressive(1).setCentipedeMovement(1).addDrop(o("Iris"), .5).addDrop(o("Grapes"), .5), new s.XE("Dandelion", 25, 10, 22.5, 0).setPushability(.5).addDrop(o("Dandelion")).addDrop(o("Pollen"), .5), new s.XE("Sponge", 35, 3, 30, 0).addDrop(o("Sponge")), new s.XE("Bubble", 1, 1, 30, 0).addDrop(o("Bubble"), .8).addDrop(o("Air"), .8), new s.XE("Shell", 40, 10, 32.5, 25).setMovesInBursts(1).setNeutral(1).addDrop(o("Shell"), .8).addDrop(o("Pearl"), .5).addDrop(o("Magnet"), .2), new s.XE("Starfish", 30, 10, 30, 4).setAggressive(1).setSpins(1).setHealing(.007).setFleeAtLowHealth(.35).addDrop(o("Starfish"), .85).addDrop(o("Sand"), .85), new s.XE("Leech", 25, 3.5, 16, 5.5).setAggressive(1).addDrop(o("Fang")).addDrop(o("Faster")), new s.XE("Maggot", 30, 10, 35, 2).setAggressive(1).setProjectile({
                        petalIndex: o("Goo"),
                        cooldown: 61.875,
                        health: 2,
                        damage: 1,
                        speed: 3,
                        range: 45,
                        size: .35
                    }).addDrop(o("Goo")).addDrop(o("Maggot Poo"), .5).addDrop(o("Dirt"), .65), new s.XE("Firefly", 30, 10, 25, 4).setMoveInSines(1).addDrop(o("Wing")).addDrop(o("Lightbulb"), .6).addDrop(o("Battery"), .4), new s.XE("Bumblebee", 25, 15, 30, 5).setMoveInSines(1).setBumblebeeMovement(1).setProjectile({
                        petalIndex: o("Pollen"),
                        cooldown: 11.25,
                        health: 1,
                        damage: 1,
                        speed: 0,
                        range: 90
                    }).addDrop(o("Pollen")).addDrop(o("Honey")), new s.XE("Moth", 25, 10, 25, 3).setMoveInSines(1).setNeutral(1).setFleeAtLowHealth(1).addDrop(o("Wing")).addDrop(o("Lightbulb"), .6).addDrop(o("Dust"), .4), new s.XE("Fly", 15, 2.5, 20, 6).setAggressive(1).setMoveInSines(1).addDrop(o("Wing")).addDrop(o("Faster"), .8).addDrop(o("Third Eye"), .02, 5), new s.XE("Square", 50, 3.5, 30, 0).addDrop(o("Square Egg")), new s.XE("Triangle", 100, 5.5, 32.5, 0).addDrop(o("Triangle Egg")), new s.XE("Pentagon", 150, 7.5, 35, 0).addDrop(o("Pentagon Egg")), new s.XE("Hell Beetle", 35, 15, 35, 4).setAggressive(1).setPushability(.8).addDrop(o("Dust"), .8).addDrop(o("Pincer"), .8).addDrop(o("Beetle Egg"), .8), new s.XE("Hell Spider", 25, 15, 20, 4).setAggressive(1).setPoison(5, 3).setPushability(.8).addDrop(o("Faster")).addDrop(o("Web"), .5).addDrop(o("Dahlia"), .5).setProjectile({
                        petalIndex: o("Web") + 1,
                        cooldown: 22.5,
                        health: 1 / 0,
                        damage: 0,
                        speed: 0,
                        range: 175,
                        size: 1,
                        runs: !0,
                        nullCollision: !0
                    }), new s.XE("Hell Yellowjacket", 65, 5, 25, 4).setAggressive(1).setProjectile({
                        petalIndex: o("Missile"),
                        cooldown: 90,
                        health: 4,
                        damage: 4,
                        speed: 4.5,
                        range: 65,
                        aimbot: !0
                    }).setPushability(.8).addDrop(o("Missile")).addDrop(o("Antennae"), 1, 2), new s.XE("Termite Overmind Egg", 20, 1, 15, 0), new s.XE("Spirit", 1e-15, 0, 35, 1).setSpins(4, 1).addDrop(o("Candy"), .1), new s.XE("Wasp", 40, 15, 35, 3).setAggressive(1).setProjectile({
                        petalIndex: o("Wasp Missile.projectile"),
                        cooldown: 112.5,
                        health: 13,
                        damage: 1.25,
                        speed: 2.5,
                        range: 185,
                        multiShot: {
                            count: 3,
                            delay: 256,
                            spread: .2
                        }
                    }).addDrop(o("Missile")).setPushability(.8).addDrop(o("Antennae"), 1, 2).addDrop(o("Pollen"), .4), new s.XE("Stickbug", 15, 4, 10, 6.5).setAggressive(1).setPoison(2, 4).addDrop(o("Iris"), .75).addDrop(o("Powder")), new s.XE("Shrub", 25, 10, 30, 0).setPoison(3, 5).setPushability(.5).addDrop(o("Iris"), .75).addDrop(o("Shrub"), .6).addDrop(o("Leaf")), new s.XE("Hell Centipede", 25, 10, 22.5, 4).setAggressive(1).setSize(22.5, s.rx.SIZE_SCALE, .75, .25).addDrop(o("Powder"), .5).addDrop(o("Dust"), .5), new s.XE("Hell Centipede", 25, 10, 22.5, 4).setSystem(1).setAggressive(1).setSize(22.5, s.rx.SIZE_SCALE, .75, .25).addDrop(o("Powder"), .5).addDrop(o("Dust"), .5), new s.XE("Wilt", 25, 10, 30, 0).setPushability(0).addDrop(o("Branch")).addDrop(o("Leaf"), .6), new s.XE("Wilt", 25, 10, 15, 2.75).setSystem(1).setAggressive(1).addDrop(o("Branch")).addDrop(o("Leaf"), .6), new s.XE("Pumpkin", 40, 10, 20, 0).setSize(20, s.rx.SIZE_SCALE, .75, .25).addDrop(o("Leaf"), .5).addDrop(o("Candy"), .6).addDrop(o("Lantern"), .1), new s.XE("Jack O' Lantern", 40, 10, 20, 0).setAggressive(1).setProjectile({
                        petalIndex: o("Candy"),
                        cooldown: 22.5 * .175,
                        health: 1,
                        damage: 1,
                        speed: 5,
                        range: 20,
                        size: .4
                    }).addDrop(o("Rock"), .8).addDrop(o("Candy"), .6).addDrop(o("Lantern"), .1), new s.XE("Crab", 30, 10, 30, 7).setAggressive(1).setStrafes(125, 25, .5).addDrop(o("Sand"), .4).addDrop(o("Claw"), .8), new s.XE("Tank", 50, 3, 20, 2).setAggressive(1).setProjectile({
                        petalIndex: o("Bullet.projectile"),
                        cooldown: 16.875,
                        health: 7.5,
                        damage: 2.5,
                        speed: 2.5,
                        range: 33.75,
                        size: .3,
                        aimbot: !0
                    }).addDrop(o("Square Egg"), .1).addDrop(o("Triangle Egg"), .05).addDrop(o("Pentagon Egg"), .01), new s.XE("Angel", 75, 12, 20, 3).setNeutral(1).addDrop(o("Holy Wing")).addDrop(o("Holy Light")).addDrop(o("Halo")).setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", -.85, -.28).addAction("bezierCurveTo", -1.15, -.95, -2.15, -1.2, -2.35, -.85).addAction("bezierCurveTo", -2.55, -.5, -2.25, -.3, -2.1, -.25).addAction("bezierCurveTo", -2.55, -.05, -2.4, .4, -2.05, .45).addAction("bezierCurveTo", -1.8, .5, -1.6, .3, -1.5, .2).addAction("bezierCurveTo", -1.65, .65, -1.3, .85, -1.1, .75).addAction("bezierCurveTo", -.85, .65, -.75, .4, -.7, .3).addAction("closePath").addAction("paint", "#FFCA35", .12, .12).addAction("beginPath").addAction("moveTo", .85, -.28).addAction("bezierCurveTo", 1.15, -.95, 2.15, -1.2, 2.35, -.85).addAction("bezierCurveTo", 2.55, -.5, 2.25, -.3, 2.1, -.25).addAction("bezierCurveTo", 2.55, -.05, 2.4, .4, 2.05, .45).addAction("bezierCurveTo", 1.8, .5, 1.6, .3, 1.5, .2).addAction("bezierCurveTo", 1.65, .65, 1.3, .85, 1.1, .75).addAction("bezierCurveTo", .85, .65, .75, .4, .7, .3).addAction("closePath").addAction("paint", "#FFCA35", .12, .12).addAction("beginPath").addAction("ellipse", 0, -1.35, .48, .17, 0).addAction("paint", "#FFCA35", .1, .1).addAction("beginPath").addAction("circle", 0, 0, 1).addAction("paint", "#FFFBEA", .12, .12)), new s.XE("Hellbound", 65, 20, 20, 4).setAggressive(1).addDrop(o("Flying Curse")).addDrop(o("Devil's Horn")).addDrop(o("Demon Shard")).setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", -.65, -.25).addAction("lineTo", -1.05, -.65).addAction("lineTo", -1.05, -1.35).addAction("lineTo", -1.48, -.95).addAction("lineTo", -1.85, -1.25).addAction("lineTo", -1.78, -.55).addAction("lineTo", -2.15, -.65).addAction("lineTo", -1.85, .05).addAction("lineTo", -1.45, .55).addAction("lineTo", -.75, .45).addAction("closePath").addAction("paint", "#70269F", .14, .14).addAction("beginPath").addAction("moveTo", .65, -.25).addAction("lineTo", 1.05, -.65).addAction("lineTo", 1.05, -1.35).addAction("lineTo", 1.48, -.95).addAction("lineTo", 1.85, -1.25).addAction("lineTo", 1.78, -.55).addAction("lineTo", 2.15, -.65).addAction("lineTo", 1.85, .05).addAction("lineTo", 1.45, .55).addAction("lineTo", .75, .45).addAction("closePath").addAction("paint", "#70269F", .14, .14).addAction("beginPath").addAction("moveTo", -.35, -.75).addAction("bezierCurveTo", -.65, -1.05, -.85, -1.55, -.55, -1.85).addAction("bezierCurveTo", -.6, -1.35, -.15, -1.2, -.1, -.85).addAction("closePath").addAction("paint", "#B66AE0", .13, .13).addAction("beginPath").addAction("moveTo", .35, -.75).addAction("bezierCurveTo", .65, -1.05, .85, -1.55, .55, -1.85).addAction("bezierCurveTo", .6, -1.35, .15, -1.2, .1, -.85).addAction("closePath").addAction("paint", "#B66AE0", .13, .13).addAction("beginPath").addAction("circle", 0, 0, 1).addAction("paint", "#963DCE", .14, .14)), new s.XE("Holy Soldier Ant", 20, 5, 15, 3.25).setAggressive(1).addDrop(o("Holy Wing")).addDrop(o("Jericho Flower")).setDrawing((new s.H1).addAction("beginPath").addAction("circle", -1.1, 0, .667).addAction("paint", "#FFF0CC", .4, .4).addAction("beginPath").addAction("ellipse", -.667, -.45, .85, .3, -.35).addAction("paint", "#FFD34E", .12, .12).addAction("beginPath").addAction("ellipse", -.667, .45, .85, .3, .35).addAction("paint", "#FFD34E", .12, .12).addAction("beginPath").addAction("moveTo", 0, -.7).addAction("quadraticCurveTo", 1.25, -.5, 1.5, -.4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("moveTo", 0, .7).addAction("quadraticCurveTo", 1.25, .5, 1.5, .4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("circle", 0, 0, 1).addAction("paint", "#FFF0CC", .4, .4)), new s.XE("Holy Worker Ant", 15, 5, 15, 3.25).setNeutral(1).addDrop(o("Jericho Flower")).addDrop(o("Holy Corn")).addDrop(o("Holy Light")).setDrawing((new s.H1).addAction("beginPath").addAction("circle", -1.1, 0, .667).addAction("paint", "#FFF0CC", .4, .4).addAction("beginPath").addAction("moveTo", 0, -.7).addAction("quadraticCurveTo", 1.25, -.5, 1.5, -.4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("moveTo", 0, .7).addAction("quadraticCurveTo", 1.25, .5, 1.5, .4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("circle", 0, 0, 1).addAction("paint", "#FFF0CC", .4, .4)), new s.XE("Holy Baby Ant", 10, 5, 10, 2).addDrop(o("Jericho Flower")).addDrop(o("Holy Rice")).addDrop(o("Holy Light")).setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", 0, -.7).addAction("quadraticCurveTo", 1.25, -.5, 1.5, -.4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("moveTo", 0, .7).addAction("quadraticCurveTo", 1.25, .5, 1.5, .4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("circle", 0, 0, 1).addAction("paint", "#FFF0CC", .4, .4)), new s.XE("Holy Queen Ant", 150, 5, 20, 3.5).setAggressive(1).addDrop(o("Holy Wing")).addDrop(o("Jericho Flower")).addDrop(o("Holy Corn")).addDrop(o("Holy Light")).addDrop(o("Magnet")).setDrawing((new s.H1).addAction("beginPath").addAction("circle", -2, 0, 1.3).addAction("paint", "#FFF0CC", .4, .4).addAction("beginPath").addAction("circle", -1.1, 0, 1.15).addAction("paint", "#FFF0CC", .4, .4).addAction("beginPath").addAction("ellipse", -.667, -.45, .85, .3, -.35).addAction("paint", "#FFD34E", .12, .12).addAction("beginPath").addAction("ellipse", -.667, .45, .85, .3, .35).addAction("paint", "#FFD34E", .12, .12).addAction("beginPath").addAction("moveTo", 0, -.7).addAction("quadraticCurveTo", 1.25, -.5, 1.5, -.4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("moveTo", 0, .7).addAction("quadraticCurveTo", 1.25, .5, 1.5, .4).addAction("closePath").addAction("stroke", "#382923", .5, 0).addAction("beginPath").addAction("circle", 0, 0, 1).addAction("paint", "#FFF0CC", .4, .4)), new s.XE("Holy Ant Hole", 400, 5, 25, 0).setPushability(0).addDrop(o("Dirt")).addDrop(o("Magnet")).setDrawing((new s.H1).addAction("beginPath").addAction("circle", 0, 0, 1).addAction("paint", "#FFF0CC", .15, .15).addAction("beginPath").addAction("circle", 0, 0, .667).addAction("paint", "#FFD34E", .15, .15).addAction("beginPath").addAction("circle", 0, 0, .333).addAction("paint", "#D99A16", .15, .15)), new s.XE("Golden Bush", 400, 5, 25, 0).setPushability(0).addDrop(o("Golden Berry")).addDrop(o("Magnolia")).addDrop(o("Jericho Flower")).setDrawing((new s.H1).addAction("dipPolygon", 7, 1.15, -2, 0).addAction("paint", "#D9A928", .2, .2).addAction("dipPolygon", 7, .7, -2, 0).addAction("fill", "#EAC75C")), new s.XE("Divine Orb", 7, 100, 15, 5).addDrop(o("Crystal")).addDrop(o("Holy Light")).setDrawing((new s.H1).addAction("beginPath").addAction("arc", 0, 0, 1, 0, 6.2832).addAction("closePath").addAction("paint", "#FFF0A6", .2, .2)), new s.XE("Golden Beetle", 40, 20, 30, 3.25).addDrop(o("Yggdrasil")).addDrop(o("Yin Yang")).addDrop(o("Beetle Shell")).addDrop(o("Golden Leaf")).addDrop(o("Golden Mandible")).setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", .9, -.4).addAction("lineTo", .6195, -.5445).addAction("quadraticCurveTo", 1.206, -.774, 1.5885, -.485).addAction("quadraticCurveTo", 1.6905, -.4085, 1.597, -.3235).addAction("quadraticCurveTo", 1.2655, -.4, .6875, -.196).addAction("closePath").addAction("fill", "#A87922").addAction("beginPath").addAction("moveTo", .6195, .5445).addAction("quadraticCurveTo", 1.206, .774, 1.5885, .485).addAction("quadraticCurveTo", 1.6905, .4085, 1.597, .3235).addAction("quadraticCurveTo", 1.2655, .4, .6875, .196).addAction("closePath").addAction("fill", "#A87922").addAction("beginPath").addAction("moveTo", 1, 0).addAction("bezierCurveTo", 1, 1, -1, 1, -1, 0).addAction("bezierCurveTo", -1, -1, 1, -1, 1, 0).addAction("closePath").addAction("paint", "#F2C94C", .15, .15).addAction("beginPath").addAction("moveTo", -.667, -.025).addAction("quadraticCurveTo", .1, .1, .667, -.025).addAction("stroke", "#A87922", .15, 0).addAction("beginPath").addAction("arc", -.45, -.3, .15, 0, 6.2832).addAction("arc", 0, -.3, .15, 0, 6.2832).addAction("arc", .45, -.3, .15, 0, 6.2832).addAction("arc", -.45, .3, .15, 0, 6.2832).addAction("arc", 0, .3, .15, 0, 6.2832).addAction("arc", .45, .3, .15, 0, 6.2832).addAction("fill", "#A87922")), new s.XE("Divine Crystal", 50, 10, 35, 0).addDrop(o("Rock")).addDrop(o("Crystal")).setDrawing((new s.H1).addAction("beginPath").addAction("moveTo", 0, -1.5).addAction("lineTo", .85, -.8).addAction("lineTo", 1.05, .5).addAction("lineTo", .85, 1.4).addAction("lineTo", -.85, 1.4).addAction("lineTo", -1.05, .5).addAction("lineTo", -.85, -.8).addAction("closePath").addAction("fill", "#F5A900").addAction("beginPath").addAction("moveTo", 0, -1.5).addAction("lineTo", -.85, -.8).addAction("lineTo", -1.05, .5).addAction("lineTo", -.85, 1.4).addAction("lineTo", -.25, 1.4).addAction("lineTo", -.25, -.8).addAction("closePath").addAction("fill", "#E88B00").addAction("beginPath").addAction("moveTo", 0, -1.5).addAction("lineTo", .85, -.8).addAction("lineTo", .85, 1.4).addAction("lineTo", -.25, 1.4).addAction("lineTo", -.25, -.8).addAction("closePath").addAction("fill", "#FFD52E").addAction("beginPath").addAction("moveTo", .85, -.8).addAction("lineTo", 1.05, .5).addAction("lineTo", .85, 1.4).addAction("lineTo", .55, 1.4).addAction("lineTo", .55, -.8).addAction("closePath").addAction("fill", "#FFE66B").addAction("beginPath").addAction("moveTo", 0, -1.5).addAction("lineTo", .55, -.95).addAction("lineTo", .35, -.55).addAction("lineTo", -.45, -.55).addAction("lineTo", -.55, -.95).addAction("closePath").addAction("fill", "#FFF18A").addAction("beginPath").addAction("moveTo", -.45, -.65).addAction("lineTo", .45, -.65).addAction("lineTo", .45, .95).addAction("lineTo", -.45, .95).addAction("closePath").addAction("fill", "#F5C923"))]),
                    h = t => r.findIndex(e => e.name === t);

                function l(t) {
                    for (let e = 0; e < r.length; e++)
                        if (t(r[e])) return e;
                    return -1
                }
                n[o("Beetle Egg")].setSpawnable(h("Beetle"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 4), n[o("Stick")].setSpawnable(h("Sandstorm"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 4), n[o("Ant Egg")].setSpawnable(h("Soldier Ant"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 4), n[o("Branch")].setSpawnable(h("Wilt") + 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 5), n[o("Leech Egg")].setSpawnable(h("Leech"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 3), n[o("Hornet Egg")].setSpawnable(h("Hornet"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 5), n[o("Square Egg")].setSpawnable(h("Square"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 2), n[o("Triangle Egg")].setSpawnable(h("Triangle"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 2), n[o("Pentagon Egg")].setSpawnable(h("Pentagon"), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], 2), r[h("Angelic Ladybug")].setPoopable({
                    index: h("Evil Ladybug"),
                    interval: 337.5
                }), r[h("Ant Hole")].setAntHoleSpawns([{
                    index: h("Baby Ant"),
                    count: [4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7]
                }, {
                    index: h("Worker Ant"),
                    count: [5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8]
                }, {
                    index: h("Soldier Ant"),
                    count: [6, 6, 6, 7, 7, 7, 8, 8, 8, 9, 9, 9]
                }, {
                    index: h("Ant Egg"),
                    count: 5
                }, {
                    index: h("Queen Ant"),
                    count: 1,
                    minHealthRatio: .01
                }]), r[h("Fire Ant Hole")].setAntHoleSpawns([{
                    index: h("Baby Fire Ant"),
                    count: [4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7]
                }, {
                    index: h("Worker Fire Ant"),
                    count: [5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8]
                }, {
                    index: h("Soldier Fire Ant"),
                    count: [6, 6, 6, 7, 7, 7, 8, 8, 8, 9, 9, 9]
                }, {
                    index: h("Fire Ant Egg"),
                    count: 5
                }, {
                    index: h("Queen Fire Ant"),
                    count: 1,
                    minHealthRatio: .01
                }]), r[h("Termite Mound")].setAntHoleSpawns([{
                    index: h("Baby Termite"),
                    count: 6
                }, {
                    index: h("Worker Termite"),
                    count: 8
                }, {
                    index: h("Soldier Termite"),
                    count: 8
                }, {
                    index: h("Termite Egg"),
                    count: 5
                }, {
                    index: h("Termite Overmind"),
                    count: 1,
                    minHealthRatio: .01
                }]), r[h("Holy Ant Hole")].setAntHoleSpawns([{
                    index: h("Holy Baby Ant"),
                    count: [4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7]
                }, {
                    index: h("Holy Worker Ant"),
                    count: [5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8]
                }, {
                    index: h("Holy Soldier Ant"),
                    count: [6, 6, 6, 7, 7, 7, 8, 8, 8, 9, 9, 9]
                }, {
                    index: h("Holy Queen Ant"),
                    count: 1,
                    minHealthRatio: .01
                }]), r[h("Ant Egg")].setHatchables([{
                    index: h("Baby Ant"),
                    time: 337.5
                }, {
                    index: h("Worker Ant"),
                    time: 562.5
                }, {
                    index: h("Soldier Ant"),
                    time: 787.5
                }]), r[h("Queen Ant Egg")].setHatchables({
                    index: h("Soldier Ant"),
                    time: 33.75
                }), r[h("Queen Ant")].setPoopable({
                    index: h("Queen Ant Egg"),
                    interval: 45
                }), r[h("Fire Ant Egg")].setHatchables([{
                    index: h("Baby Fire Ant"),
                    time: 337.5
                }, {
                    index: h("Worker Fire Ant"),
                    time: 562.5
                }, {
                    index: h("Soldier Fire Ant"),
                    time: 787.5
                }]), r[h("Queen Fire Ant Egg")].setHatchables({
                    index: h("Soldier Fire Ant"),
                    time: 33.75
                }), r[h("Queen Fire Ant")].setPoopable({
                    index: h("Queen Fire Ant Egg"),
                    interval: 45
                }), r[h("Termite Egg")].setHatchables([{
                    index: h("Baby Termite"),
                    time: 337.5
                }, {
                    index: h("Worker Termite"),
                    time: 562.5
                }, {
                    index: h("Soldier Termite"),
                    time: 787.5
                }]), r[h("Termite Overmind Egg")].setHatchables({
                    index: h("Soldier Termite"),
                    time: 45
                }), r[h("Termite Overmind")].setPoopable({
                    index: h("Termite Overmind Egg"),
                    interval: 90
                }), r[h("Holy Queen Ant")].setPoopable({
                    index: h("Holy Soldier Ant"),
                    interval: 67.5
                }), r[h("Centipede")].segmentWith(l(t => t.isSystem && "Centipede" === t.name)), r[h("Desert Centipede")].segmentWith(l(t => t.isSystem && "Desert Centipede" === t.name)), r[h("Evil Centipede")].segmentWith(l(t => t.isSystem && "Evil Centipede" === t.name)), r[h("Hell Centipede")].segmentWith(l(t => t.isSystem && "Hell Centipede" === t.name)), r[h("Wilt")].branchWith(l(t => t.isSystem && "Wilt" === t.name), 5, 2);
                var d = n.length;
                r.length, console.log("config.js loaded", n.length, "petals", r.length, "mobs.");
                let c = t => {
                    let e = [];
                    return r.forEach(i => {
                        i.drops.forEach(i => {
                            -1 < i.index && t >= i.minRarity && e.push(i.index)
                        })
                    }), e[Math.random() * e.length | 0]
                };
                i.d(e, ["vx", 0, d, "zw", 0, o])
            },
            111(t, e, i) {
                var s = i(110),
                    a = i(874),
                    n = i(534);
                let o = {
                    router: null,
                    width: 1024,
                    height: 1024,
                    isRadial: !1,
                    isLineMap: !1,
                    biome: 0,
                    announceRarity: 7,
                    gamemode: s.LX.FFA,
                    useCraftingProtocol: !1,
                    isTDM: !1,
                    teamCount: 2,
                    isWaves: !1,
                    currentWave: 0,
                    mobsExpire: !1,
                    dynamicRoom: !0,
                    teamMinimaps: [],
                    random: () => {
                        var t, e;
                        return o.isRadial ? (t = Math.random() * Math.PI * 2, e = Math.random() * o.width / 2, {
                            x: Math.cos(t) * e,
                            y: Math.sin(t) * e
                        }) : {
                            x: -o.width / 2 + Math.random() * o.width,
                            y: -o.height / 2 + Math.random() * o.height
                        }
                    },
                    mapSpawns: null,
                    maxMapDistFromSpawn: 0,
                    mapData: [],
                    mapBasedSpawn(t, e) {
                        if (null == o.mapSpawns || null == o.mapSpawns[t]) return o.random();
                        let i = o.mapSpawns[t];
                        if (t == s.wv.PLAYER) {
                            let t = 0;
                            (i = i.filter(t => {
                                if (t.rarity <= e.highestRarity) return !0
                            })).forEach(e => {
                                t = Math.max(e.rarity, t)
                            }), i = i.filter(e => {
                                if (e.rarity >= t) return !0
                            })
                        }
                        t = i[Math.floor(Math.random() * i.length)];
                        return {
                            x: t.x * o.width,
                            y: t.y * o.height,
                            rarity: t.rarity
                        }
                    },
                    isValidMapSpawn: (t, e) => {
                        var i, s;
                        return 0 === o.mapData.cells.length || (i = Math.floor((t + o.width / 2) / o.width * o.terrainGridWidth), s = Math.floor((e + o.height / 2) / o.height * o.terrainGridHeight), !(i < 0 || i >= o.terrainGridWidth || s < 0 || s >= o.terrainGridHeight) && 0 !== o.mapDataAt(t, e).type)
                    },
                    mapDataAt: (t, e) => {
                        t = Math.floor((t + o.width / 2) / o.width * o.terrainGridWidth), e = Math.floor((e + o.height / 2) / o.height * o.terrainGridHeight);
                        return t < 0 || t >= o.terrainGridWidth || e < 0 || e >= o.terrainGridHeight ? null : o.mapCellLookup?.get(e * o.terrainGridWidth + t) ?? null
                    },
                    mapSpawnClosestTo: (t, e) => {
                        if (0 === o.mapData.length) return o.random();
                        t /= o.width, e /= o.height;
                        let i, s = 1 / 0;
                        for (var n in o.mapSpawns) {
                            var r = o.mapSpawns[n];
                            for (let n of r) {
                                let o = a.t1(n, {
                                    x: t,
                                    y: e
                                });
                                o < s && (i = n, s = o)
                            }
                        }
                        return i
                    },
                    getPlayerSpawn: t => o.isLineMap ? {
                        x: Math.max(-o.width / 2 + 25, Math.min(o.width / 2 - 25, -o.width / 2 + Math.min(t.level / 50, 1) * o.width / 1.5 + 64 * (Math.random() - .5))),
                        y: -o.height / 2 + Math.random() * o.height
                    } : o.mapBasedSpawn(s.wv.PLAYER, t),
                    spawnNearPlayer: t => {
                        let e = [];
                        if (o.clients.forEach(t => {
                                t.body && e.push({
                                    highestRarity: t.highestRarity,
                                    x: t.body.x,
                                    y: t.body.y,
                                    size: t.body.size
                                })
                            }), 0 === e.length) return {
                            position: o.mapBasedSpawn(s.wv.MOB),
                            rarity: 3 * Math.random() | 0
                        };
                        let i = e[Math.floor(Math.random() * e.length)],
                            a, n = 0,
                            r = i.size + 512,
                            h = !1,
                            l = 0;
                        do {
                            let e = Math.random() * Math.PI * 2,
                                s = r + 2048 * Math.random(),
                                n = (a = {
                                    x: i.x + Math.cos(e) * s,
                                    y: i.y + Math.sin(e) * s
                                }, i.x - a.x),
                                d = i.y - a.y;
                            if (n * n + d * d > r * r && o.isValidMapSpawn(a.x, a.y)) {
                                let e = o.mapSpawnClosestTo(a.x, a.y).rarity,
                                    i = Math.random() > .5 * Math.pow(1.1015, e);
                                if (l = Math.min(25, Math.max(0, i ? e + 1 : e - (2 * Math.random() | 0))), 0 === o.spatialHash.retrieve({
                                        _AABB: {
                                            x1: a.x - t.tiers[l].size,
                                            y1: a.y - t.tiers[l].size,
                                            x2: a.x + t.tiers[l].size,
                                            y2: a.y + t.tiers[l].size
                                        }
                                    }).size) {
                                    h = !0;
                                    break
                                }
                            }
                        } while (++n < 100);
                        return {
                            position: a = h ? a : o.mapBasedSpawn(s.wv.MOB),
                            rarity: l,
                            tile: o.mapDataAt(a.x, a.y)
                        }
                    },
                    lineMapMobSpawn: t => {
                        let e = [];
                        if (o.clients.forEach(t => {
                                t.body && e.push({
                                    highestRarity: t.highestRarity,
                                    x: t.body.x,
                                    y: t.body.y
                                })
                            }), 0 === e.length) {
                            let t = o.random();
                            return t.x = Math.max(-o.width / 2 + 25, Math.min(-25, t.x)), {
                                position: t,
                                rarity: Math.min(10, Math.max(0, Math.floor((t.x + o.width / 2) / o.width * 10 + 2 * (Math.random() - .5))))
                            }
                        }
                        var i = e[Math.floor(Math.random() * e.length)];
                        let s = Math.min(10, i.highestRarity + (.8 < Math.random()), Math.max(0, Math.floor((i.x + o.width / 2) / o.width * 10 + 2 * (Math.random() - .5)))),
                            n = 0,
                            r = 0,
                            h = 0;
                        do {
                            let e = Math.random() * Math.PI * 2,
                                a = 128 + 8 * t.tiers[s].size + Math.random() * t.tiers[s].size * 12;
                            n = i.x + Math.cos(e) * a, r = i.y + Math.sin(e) * a, n = Math.max(-o.width / 2 + 25, Math.min(o.width / 2 - 25, n)), r = Math.max(-o.height / 2 + 25, Math.min(o.height / 2 - 25, r)), 0 < h && h % 10 == 9 && (s = Math.max(0, s - 1))
                        } while (e.some(t => a.t1(t, {
                                x: n,
                                y: r
                            }) < 128) && h++ < 100);
                        return {
                            position: {
                                x: n,
                                y: r
                            },
                            rarity: s
                        }
                    },
                    spatialHash: new n.A,
                    viewsSpatialHash: new n.A,
                    terrainSpatialHash: new n.A,
                    mapCellLookup: null,
                    entities: new Map,
                    drops: new Map,
                    corpses: new Map,
                    clients: new Map,
                    pentagrams: new Map,
                    lightning: new Map,
                    terrain: new Map,
                    terrainGridWidth: 0,
                    terrainGridHeight: 0,
                    maxMobs: 6,
                    livingMobCount: 0,
                    aliveMobs: [],
                    alivePlayers: [],
                    playerCount: 0,
                    inventory: Object.fromEntries(s.cK.map(t => [t.name, {}])),
                    secretKey: crypto.getRandomValues(new Uint8Array(32)).join(""),
                    zones: [],
                    lag: {
                        fps: 20,
                        mspt: 0,
                        ticks: 0,
                        totalTime: 0
                    },
                    updateTerrain: () => {
                        o.terrainSpatialHash.clear(), n.A.configure(o.width, o.height), o.terrain.forEach(t => {
                            t._AABB = t.polygon._AABB, o.terrainSpatialHash.insert(t)
                        })
                    },
                    sendTerrain: t => {
                        let e = new s.AU(!0);
                        e.setUint8(s.jU.PIPE_PACKET), e.setUint16(0 < t ? t : 0), e.setUint8(s.de.TERRAIN), e.setUint32(o.terrainGridWidth), e.setUint32(o.terrainGridHeight), e.setUint32(o.terrain.size), o.terrain.forEach(t => {
                            e.setInt32(t.gridX), e.setInt32(t.gridY), e.setUint8(t.type[0]), e.setUint8(t.type[1])
                        }), o.router.postMessage(e.build())
                    },
                    mobTable: null
                };
                o.inventory && s.cK.forEach(t => {
                    o.inventory[t.name] = {}
                });
                var r = o;
                i.d(e, ["A", 0, r])
            }
        },
        n = {};

    function o(t) {
        var e = n[t];
        return void 0 !== e || (e = n[t] = {
            exports: {}
        }, a[t](e, e.exports, o)), e.exports
    }
    t = Symbol("webpack queues"), e = Symbol("webpack exports"), i = Symbol("webpack error"), s = t => {
        t?.d < 1 && (t.d = 1, t.forEach(t => t.r--), t.forEach(t => t.r-- ? t.r++ : t()))
    }, o.a = (a, n, o) => {
        var r;
        o && ((r = []).d = -1);
        var h, l, d, c = new Set,
            g = a.exports,
            p = new Promise((t, e) => {
                d = e, l = t
            });
        p[e] = g, p[t] = t => (r && t(r), c.forEach(t), n || p.catch(t => {})), a.exports = p, n(a => {
            h = (a => a.map(a => {
                if (a && "object" == typeof a) {
                    if (a[t]) return a;
                    var n, o;
                    if (a.then) return (n = []).d = 0, a.then(t => {
                        o[e] = t, s(n)
                    }, t => {
                        o[i] = t, s(n)
                    }), (o = {})[t] = t => t(n), o
                }
                return {
                    [t]: t => {},
                    [e]: a
                }
            }))(a);
            var n, o = () => h.map(t => {
                    if (t[i]) throw t[i];
                    return t[e]
                }),
                a = new Promise(e => {
                    (n = () => (r || ((r = []).d = 0), e(o))).r = 0;
                    var i = t => t !== r && !c.has(t) && (c.add(t), t) && !t.d && (n.r++, t.push(n));
                    h.forEach(e => e[t](i))
                });
            return n.r ? a : o()
        }, t => (t ? d(p[i] = t) : l(g), s(r))), n = 0, r?.d < 0 && (r.d = 0)
    }, o.d = (t, e) => {
        if (Array.isArray(e))
            for (var i = 0; i < e.length;) {
                var s = e[i++],
                    a = e[i++],
                    a = {
                        enumerable: !0,
                        [a ? "get" : "value"]: a || e[i++]
                    };
                o.o(t, s) || Object.defineProperty(t, s, a)
            } else
                for (var s in e) o.o(e, s) && !o.o(t, s) && Object.defineProperty(t, s, {
                    enumerable: !0,
                    get: e[s]
                })
    }, o.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e), o(58)
})();