import { A as le, C, D as ue, E as et, M as i, N as a, O as o, S as s, T as c, _ as l, b as u, d, f, g, h, k, m as ee, p as te, r as ne, u as p, v as re, w as ie, y as ae } from "./dist-Djutbgzc.js";
// ../../node_modules/@trpc/server/dist/initTRPC-NfVLuHB5.mjs
var oe = "middlewareMarker", se = class extends Error {
	constructor(e) {
		super(e[0]?.message), s(this, "issues", void 0), this.name = "SchemaError", this.issues = e;
	}
};
function ce(e) {
	let t = e, n = "~standard" in t;
	if (typeof t == "function" && typeof t.assert == "function") return t.assert.bind(t);
	if (typeof t == "function" && !n) return t;
	if (typeof t.parseAsync == "function") {
		if (typeof t.parse != "function") return t.parseAsync.bind(t);
		let e = t.parse.bind(t), n = t.parseAsync.bind(t), r = !1;
		return (t) => {
			if (!r) try {
				return e(t);
			} catch (e) {
				if (Array.isArray(e?.issues)) throw e;
				r = !0;
			}
			return n(t);
		};
	}
	if (typeof t.parse == "function") return t.parse.bind(t);
	if (typeof t.validateSync == "function") return t.validateSync.bind(t);
	if (typeof t.create == "function") return t.create.bind(t);
	if (typeof t.assert == "function") return (e) => (t.assert(e), e);
	if (n) return async (e) => {
		let n = await t["~standard"].validate(e);
		if (n.issues) throw new se(n.issues);
		return n.value;
	};
	throw Error("Could not find a validator fn");
}
var e, t, n, de = typeof window > "u" || "Deno" in window || ((e = globalThis.process) == null || (e = e.env) == null ? void 0 : e.NODE_ENV) === "test" || !!((t = globalThis.process) != null && (t = t.env) != null && t.JEST_WORKER_ID) || !!((n = globalThis.process) != null && (n = n.env) != null && n.VITEST_WORKER_ID);
function fe() {
	return globalThis.process?.env.NODE_ENV !== "production";
}
var pe = [
	"middlewares",
	"inputs",
	"meta",
	"config"
];
function v(e, t) {
	let { middlewares: n = [], inputs: r, meta: i, config: a } = t, o = function(e, t) {
		if (e == null) return {};
		var n, r, i = function(e, t) {
			if (e == null) return {};
			var n = {};
			for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
				if (t.indexOf(r) !== -1) continue;
				n[r] = e[r];
			}
			return n;
		}(e, t);
		if (Object.getOwnPropertySymbols) {
			var a = Object.getOwnPropertySymbols(e);
			for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
		}
		return i;
	}(t, pe);
	return me(C(C({}, le(e, o)), {}, {
		config: e.config ?? a,
		inputs: [...e.inputs, ...r ?? []],
		middlewares: [...e.middlewares, ...n],
		meta: e.meta && i ? C(C({}, e.meta), i) : i ?? e.meta
	}));
}
function me(e = {}) {
	let t = C({
		procedure: !0,
		inputs: [],
		middlewares: []
	}, e);
	return {
		_def: t,
		input(e) {
			let n = ce(e);
			return v(t, {
				inputs: [e],
				middlewares: [function(e) {
					let t = async function(t) {
						let n, r = await t.getRawInput();
						try {
							n = await e(r);
						} catch (e) {
							throw new p({
								code: "BAD_REQUEST",
								cause: e
							});
						}
						let i = k(t.input) && k(n) ? C(C({}, t.input), n) : n;
						return t.next({ input: i });
					};
					return t._type = "input", t;
				}(n)]
			});
		},
		output(e) {
			let n = ce(e);
			return v(t, {
				output: e,
				middlewares: [function(e) {
					let t = async function({ next: t }) {
						let n = await t();
						if (!n.ok) return n;
						try {
							let t = await e(n.data);
							return C(C({}, n), {}, { data: t });
						} catch (e) {
							throw new p({
								message: "Output validation failed",
								code: "INTERNAL_SERVER_ERROR",
								cause: e
							});
						}
					};
					return t._type = "output", t;
				}(n)]
			});
		},
		meta(e) {
			return v(t, { meta: e });
		},
		errors(e) {
			return v(t, { middlewares: [function(e, t) {
				let n = async function(n) {
					let r = (r) => {
						if (et(r)) return r;
						let i = e({
							error: r,
							type: n.type,
							path: n.path,
							input: n.input,
							ctx: n.ctx,
							shape: c({
								error: r,
								path: n.path,
								isDev: t
							})
						});
						return i !== void 0 && ue(r, i), r;
					}, s = (e) => {
						let t = r(re(e));
						return et(t) ? t : e;
					};
					function l() {
						return (l = te(function* (e) {
							try {
								return yield* d(f(e));
							} catch (e) {
								throw s(e);
							}
						})).apply(this, arguments);
					}
					let u = await n.next();
					return u.ok ? o(u.data) ? C(C({}, u), {}, { data: function(e) {
						return l.apply(this, arguments);
					}(u.data) }) : n.type === "subscription" && i(u.data) ? C(C({}, u), {}, { data: function(e) {
						return a((t) => e.subscribe({
							next: (e) => t.next(e),
							error: (e) => t.error(s(e)),
							complete: () => t.complete()
						}));
					}(u.data) }) : u : (r(u.error), u);
				};
				return n._type = "errors", n;
			}(e, t.config?.isDev ?? fe())] });
		},
		use(e) {
			let n = "_middlewares" in e ? e._middlewares : [e];
			return v(t, { middlewares: n });
		},
		unstable_concat(e) {
			return v(t, e._def);
		},
		concat(e) {
			return v(t, e._def);
		},
		query(e) {
			return he(C(C({}, t), {}, { type: "query" }), e);
		},
		mutation(e) {
			return he(C(C({}, t), {}, { type: "mutation" }), e);
		},
		subscription(e) {
			return he(C(C({}, t), {}, { type: "subscription" }), e);
		},
		experimental_caller(e) {
			return v(t, { caller: e });
		}
	};
}
function he(e, t) {
	let n = v(e, {
		resolver: t,
		middlewares: [async function(e) {
			return {
				marker: oe,
				ok: !0,
				data: await t(e),
				ctx: e.ctx
			};
		}]
	}), r = C(C({}, n._def), {}, {
		type: e.type,
		experimental_caller: !!n._def.caller,
		meta: n._def.meta,
		$types: null
	}), i = function(e) {
		async function t(t) {
			if (!t || !("getRawInput" in t)) throw Error(ge);
			let n = await _e(0, e, t);
			if (!n) throw new p({
				code: "INTERNAL_SERVER_ERROR",
				message: "No result from middlewares - did you forget to `return next()`?"
			});
			if (!n.ok) throw n.error;
			return n.data;
		}
		return t._def = e, t.procedure = !0, t.meta = e.meta, t;
	}(n._def), a = n._def.caller;
	if (!a) return i;
	let o = async (...e) => await a({
		args: e,
		invoke: i,
		_def: r
	});
	return o._def = r, o;
}
var ge = "This is a client-only function.\nIf you want to call this function on the server, see https://trpc.io/docs/server/server-side-calls";
async function _e(e, t, n) {
	try {
		return await (0, t.middlewares[e])(C(C({}, n), {}, {
			meta: t.meta,
			input: n.input,
			next(r) {
				return _e(e + 1, t, C(C({}, n), {}, {
					ctx: r?.ctx ? C(C({}, n.ctx), r.ctx) : n.ctx,
					input: r && "input" in r ? r.input : n.input,
					getRawInput: r?.getRawInput ?? n.getRawInput
				}));
			}
		}));
	} catch (e) {
		return {
			ok: !1,
			error: re(e),
			marker: oe
		};
	}
}
var r = new class e {
	context() {
		return new e();
	}
	meta() {
		return new e();
	}
	create(e) {
		let t = C(C({}, e), {}, {
			transformer: l(e?.transformer ?? g),
			isDev: e?.isDev ?? fe(),
			allowOutsideOfServer: e?.allowOutsideOfServer ?? !1,
			errorFormatter: e?.errorFormatter ?? ie,
			isServer: e?.isServer ?? de,
			pathSeparator: u(e?.pathSeparator),
			$types: null
		});
		if (!(e?.isServer ?? de) && e?.allowOutsideOfServer !== !0) throw Error("You're trying to use @trpc/server in a non-server environment. This is not supported by default.");
		return {
			_config: t,
			procedure: me({
				meta: e?.defaultMeta,
				config: t
			}),
			middleware: function() {
				function e(t) {
					return {
						_middlewares: t,
						unstable_pipe(n) {
							let r = "_middlewares" in n ? n._middlewares : [n];
							return e([...t, ...r]);
						}
					};
				}
				return function(t) {
					return e([t]);
				};
			}(),
			router: h(t),
			mergeRouters: ae,
			createCallerFactory: ee()
		};
	}
}();
// ../../node_modules/zod/v4/core/util.js
function tt(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function nt(e, t = "|") {
	return e.map((e) => en(e)).join(t);
}
function rt(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var it = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function at(e) {
	return new it(e);
}
function ot(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function y(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function st(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function b(e) {
	return st(e._zod.def) ?? e._zod.def.shape;
}
function ct(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return y(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function lt(e, t, n) {
	t in e ? y(e, t, n) : e[t] = n;
}
function x(e, t, n, r) {
	let i = b(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? ct(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : lt(e, a, r ? r(n.value, a) : n.value));
	}
}
function S(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function ut(e) {
	return JSON.stringify(e);
}
var dt = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function ft(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var pt = /* @__PURE__*/ at(() => {
	if (A.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function mt(e) {
	if (ft(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return ft(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function ht(e) {
	return mt(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var gt = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function _t(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function _(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function w(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function en(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
var tn = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, nn = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function rn(e, t) {
	let n = b(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function an(e, t) {
	let n = {};
	return x(n, e, Reflect.ownKeys(b(e))), function(e, t) {
		for (let n of Reflect.ownKeys(t)) {
			let r = Object.getOwnPropertyDescriptor(t, n);
			r.enumerable && (r.get ? ct(e, n, () => t[n]) : lt(e, n, r.value));
		}
	}(n, t), n;
}
function on(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(rn(t, n)) : void 0, o = {};
	return x(o, t, Reflect.ownKeys(b(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), _(t, S(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function T(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function sn(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function cn(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function ln(e) {
	return typeof e == "string" ? e : e?.message;
}
function un(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function dn(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function fn(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : ln(e.inst?._zod.def?.error?.(e)) ?? ln(a?.(e)) ?? ln(t?.error?.(e)) ?? ln(n.customError?.(e)) ?? ln(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var pn = /[\uD800-\uDBFF]/;
function mn(e) {
	let t = e.length;
	if (!pn.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function hn(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function gn(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object":
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			if (e && Object.getPrototypeOf(e) !== Object.prototype && "constructor" in e && e.constructor) return e.constructor.name;
	}
	return t;
}
function _n(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function E(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function er(e, t, n) {
	return E(e, t, n, !1);
}
/*@__NO_SIDE_EFFECTS__*/
function tr(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return E(this, n, r(this));
			},
			set(e) {
				E(this, n, e);
			}
		});
	}
	return t;
}
function nr(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : E(this, t, n.bind(this));
		},
		set(e) {
			E(this, t, e);
		}
	});
}
var rr, ir = !1, ar = {
	configurable: !0,
	get() {
		ir = !0;
	}
};
function D(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && rr !== e._zod ? rr = void 0 : (rr = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, ar);
			let e = ir;
			ir = !1;
			try {
				let r = n(this);
				return ir ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), ir ||= e, r;
			} catch (n) {
				throw delete this[t], ir ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
var or = "~constantCatch", 
// ../../node_modules/zod/v4/core/core.js
sr, cr = {
	value: void 0,
	enumerable: !1
}, lr = "captureStackTrace" in Error ? Error : null;
/*@__NO_SIDE_EFFECTS__*/
function O(e, t, n, r) {
	function i(e) {
		this.def = e, this.constr = u, this.traits = /* @__PURE__ */ new Set();
	}
	i.prototype = {};
	let a = n, o = a && /* @__PURE__ */ new WeakSet();
	function s(n, r) {
		if (!n._zod) {
			cr.value = new i(r);
			try {
				Object.defineProperty(n, "_zod", cr);
			} finally {
				cr.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), o) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			o.has(i) || (o.add(i), function(e, t) {
				for (let n in t) {
					let r = Object.getOwnPropertyDescriptor(t, n);
					r.get ? Object.defineProperty(e, n, {
						...r,
						enumerable: !1
					}) : nr(e, n, r.value);
				}
			}(i, a));
		}
		let s = u.prototype;
		for (let e in s) Object.prototype.hasOwnProperty.call(s, e) && (e in n || (n[e] = s[e].bind(n)));
	}
	let c = r?.Parent ?? Object;
	class l extends c {}
	function u(e) {
		let t = r?.Parent ? function(e) {
			let t = lr;
			if (t) {
				let n = t.stackTraceLimit;
				if (typeof n == "number") {
					try {
						t.stackTraceLimit = 0;
					} catch {
						return lr = null, new e();
					}
					try {
						return new e();
					} finally {
						t.stackTraceLimit = n;
					}
				}
			}
			return new e();
		}(l) : this;
		s(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(l, "name", { value: e }), Object.defineProperty(u, "init", { value: s }), Object.defineProperty(u, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(u, "name", { value: e }), u;
}
var m = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, ur = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(sr = globalThis).__zod_globalConfig ?? (sr.__zod_globalConfig = {});
var A = globalThis.__zod_globalConfig;
function j(e) {
	return e && Object.assign(A, e), A;
}
var dr = {
	get: 
	// ../../node_modules/zod/v4/core/errors.js
	function() {
		let e = this._zod;
		return e.message ??= JSON.stringify(e.def, rt, 2), e.message;
	},
	set: function(e) {
		this._zod.message = e;
	},
	enumerable: !0,
	configurable: !0
}, fr = {
	value: void 0,
	enumerable: !1
}, pr = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), mr = /* @__PURE__ */ O("$ZodError", (e, t) => {
	e.name = "$ZodError", fr.value = t, Object.defineProperty(e, "issues", fr), fr.value = void 0, Object.defineProperty(e, "message", dr);
	let n = Object.getPrototypeOf(e);
	pr.has(n) || (pr.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
});
function hr(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function gr(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? hr(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function _r(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
// ../../node_modules/zod/v4/core/parse.js
function ei(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var ti = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new m();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => fn(e, o, j())));
			throw dt(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, ni = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => fn(e, o, j())));
			throw dt(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, ri = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new m();
	return a.issues.length ? ii(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function ii(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => fn(e, n, j()))), n = t = void 0), r;
		},
		set error(e) {
			r = e, n = t = void 0;
		}
	};
}
var ai = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? ii(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, oi = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), si = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), ci = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== oi) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return function(e, t, n) {
		let r = n ? {
			...n,
			async: !1,
			abortEarly: !0
		} : {
			async: !1,
			abortEarly: !0
		}, i = e._zod.bag.fallbackRun, a;
		if (i ? (r[si] = !0, a = i({
			value: t,
			issues: []
		}, r)) : a = e._zod.run({
			value: t,
			issues: []
		}, r), a instanceof Promise) throw new m();
		return a.issues.length === 0;
	}(e, t, n);
}), li = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, ui = (e) => {
	let t = ti(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, ei(n, a));
	};
	return n;
}, di = (e) => {
	let t = ti(e), n = (e, r, i, a) => t(e, r, i, ei(n, a));
	return n;
}, fi = (e) => {
	let t = ni(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, ei(n, a));
	};
	return n;
}, pi = (e) => {
	let t = ni(e), n = async (e, r, i, a) => await t(e, r, i, ei(n, a));
	return n;
}, 
// ../../node_modules/zod/v4/core/regexes.js
mi = /^[cC][0-9a-z]{6,}$/, hi = /^[0-9a-z]+$/, gi = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, _i = /^[0-9a-vA-V]{20}$/, ea = /^[A-Za-z0-9]{27}$/, ta = /^[a-zA-Z0-9_-]{21}$/, na = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, ra = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, ia = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, aa = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, oa = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$", sa = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, ca = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, la = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, ua = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, da = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, fa = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, pa = /^https?$/, ma = /^\+[1-9]\d{6,14}$/, ha = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", ga = /*@__PURE__*/ function(e) {
	return RegExp(`^${e}$`);
}(ha);
function _a(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
var eo = /^[\s\S]{0,}$/, to = /^-?\d+(?:\.\d+)?$/, no = /^(?:true|false)$/i, ro = /^[^A-Z]*$/, io = /^[^a-z]*$/, 
// ../../node_modules/zod/v4/core/checks.js
M = /*@__PURE__*/ O("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), ao = (e) => {
	let t = e.value;
	return t != null && t.length !== void 0;
}, oo = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, so = /*@__PURE__*/ O("$ZodCheckLessThan", (e, t) => {
	M.init(e, t);
	let n = oo[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: oo[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), co = /*@__PURE__*/ O("$ZodCheckGreaterThan", (e, t) => {
	M.init(e, t);
	let n = oo[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: oo[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), lo = /*@__PURE__*/ O("$ZodCheckMultipleOf", (e, t) => {
	M.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : function(e, t) {
			let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
			return Math.abs(n - r) < i ? 0 : n - r;
		}(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), uo = /*@__PURE__*/ O("$ZodCheckNumberFormat", (e, t) => {
	M.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = tn[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), fo = /*@__PURE__*/ O("$ZodCheckMaxLength", (e, t) => {
	var n;
	M.init(e, t), (n = e._zod.def).when ?? (n.when = ao), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? mn(r) : i) <= t.maximum) return;
		let a = hn(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), po = /*@__PURE__*/ O("$ZodCheckMinLength", (e, t) => {
	var n;
	M.init(e, t), (n = e._zod.def).when ?? (n.when = ao), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? mn(r) : i) >= t.minimum) return;
		let a = hn(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), mo = /*@__PURE__*/ O("$ZodCheckLengthEquals", (e, t) => {
	var n;
	M.init(e, t), (n = e._zod.def).when ?? (n.when = ao), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? mn(r) : i;
		if (a === t.length) return;
		let o = hn(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), ho = /*@__PURE__*/ O("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	M.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), go = /*@__PURE__*/ O("$ZodCheckRegex", (e, t) => {
	ho.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), _o = /*@__PURE__*/ O("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= ro, ho.init(e, t);
}), es = /*@__PURE__*/ O("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= io, ho.init(e, t);
}), ts = /*@__PURE__*/ O("$ZodCheckIncludes", (e, t) => {
	M.init(e, t);
	let n = _t(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), ns = /*@__PURE__*/ O("$ZodCheckStartsWith", (e, t) => {
	M.init(e, t);
	let n = RegExp(`^${_t(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), rs = /*@__PURE__*/ O("$ZodCheckEndsWith", (e, t) => {
	M.init(e, t);
	let n = RegExp(`.*${_t(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), is = /*@__PURE__*/ O("$ZodCheckOverwrite", (e, t) => {
	M.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), 
// ../../node_modules/zod/v4/core/doc.js
as = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${t.join("\n")}
};`)(...Object.values(this.closed));
	}
}, 
// ../../node_modules/zod/v4/core/versions.js
os = {
	major: 4,
	minor: 6,
	patch: 7
}, 
// ../../node_modules/zod/v4/core/schemas.js
N = /*@__PURE__*/ O("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = os;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = T(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (sn(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new m();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (dn(t.issues, n, e), i ||= T(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					dn(t.issues, n, e), i ||= T(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (T(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new m();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new m();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return er(this, "~standard", ls(this));
	},
	set "~standard"(e) {
		E(this, "~standard", e);
	}
}), ss = (e, t) => e.issues.length ? { issues: e.issues.map((e) => fn(e, t, j())) } : { value: e.value };
async function cs(e, t) {
	let n = { async: !0 };
	return ss(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function ls(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return ss(r, n);
			} catch {}
			return cs(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var us = /*@__PURE__*/ O("$ZodString", (e, t) => {
	N.init(e, t), e._zod.pattern = t.pattern ?? eo, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), P = /*@__PURE__*/ O("$ZodStringFormat", (e, t) => {
	ho.init(e, t), us.init(e, t);
}), ds = /*@__PURE__*/ O("$ZodGUID", (e, t) => {
	t.pattern ??= ra, P.init(e, t);
}), fs = /*@__PURE__*/ O("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= ia(e);
	} else t.pattern ??= ia();
	P.init(e, t);
}), ps = /*@__PURE__*/ O("$ZodEmail", (e, t) => {
	t.pattern ??= aa, P.init(e, t);
});
function ms(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function hs(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? ms(e) || 2 : function(e, t) {
		if (!t.normalize && t.protocol?.source === pa.source && !/^https?:\/\//i.test(e)) return 1;
		try {
			if (typeof URL < "u") {
				let t = URL;
				if (typeof t.parse == "function") return t.parse(e) ?? 2;
			}
			return new URL(e);
		} catch {
			return 2;
		}
	}(e, t);
}
var gs = /[\t\n\r]/g;
function _s(e) {
	return e.replace(gs, "");
}
function ec(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function tc(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var nc = /*@__PURE__*/ O("$ZodURL", (e, t) => {
	P.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = hs(r, t);
			if (i === 1) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = _s(r);
				return;
			}
			t.hostname && !ec(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !tc(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : _s(r);
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), rc = /*@__PURE__*/ O("$ZodEmoji", (e, t) => {
	t.pattern ??= new RegExp(oa, "u"), P.init(e, t);
}), ic = /*@__PURE__*/ O("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? ta : function(e) {
		return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
	}(t.length), P.init(e, t);
}), ac = /*@__PURE__*/ O("$ZodCUID", (e, t) => {
	t.pattern ??= mi, P.init(e, t);
}), oc = /*@__PURE__*/ O("$ZodCUID2", (e, t) => {
	t.pattern ??= hi, P.init(e, t);
}), sc = /*@__PURE__*/ O("$ZodULID", (e, t) => {
	t.pattern ??= gi, P.init(e, t);
}), cc = /*@__PURE__*/ O("$ZodXID", (e, t) => {
	t.pattern ??= _i, P.init(e, t);
}), lc = /*@__PURE__*/ O("$ZodKSUID", (e, t) => {
	t.pattern ??= ea, P.init(e, t);
}), uc = /*@__PURE__*/ O("$ZodISODateTime", (e, t) => {
	t.pattern ??= function(e) {
		let t = ["Z"];
		e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
		let n = `${_a({
			precision: e.precision,
			seconds: !0
		})}(?:${t.join("|")})`, r = e.local ? `${n}|${_a({ precision: e.precision })}` : n;
		return RegExp(`^${ha}T(?:${r})$`);
	}(t), P.init(e, t);
}), dc = /*@__PURE__*/ O("$ZodISODate", (e, t) => {
	t.pattern ??= ga, P.init(e, t);
}), fc = /*@__PURE__*/ O("$ZodISOTime", (e, t) => {
	t.pattern ??= function(e) {
		return RegExp(`^${_a(e)}$`);
	}(t), P.init(e, t);
}), pc = /*@__PURE__*/ O("$ZodISODuration", (e, t) => {
	t.pattern ??= na, P.init(e, t);
}), mc = /*@__PURE__*/ O("$ZodIPv4", (e, t) => {
	t.pattern ??= sa, P.init(e, t);
}), hc = /^[0-9a-fA-F:.]+$/;
function gc(e) {
	return hc.test(e) ? ms(`http://[${e}]`) : !1;
}
var _c = /*@__PURE__*/ O("$ZodIPv6", (e, t) => {
	t.pattern ??= ca, P.init(e, t), e._zod.check = (n) => {
		gc(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), el = /*@__PURE__*/ O("$ZodCIDRv4", (e, t) => {
	t.pattern ??= la, P.init(e, t);
}), tl = /*@__PURE__*/ O("$ZodCIDRv6", (e, t) => {
	t.pattern ??= ua, P.init(e, t), e._zod.check = (n) => {
		(function(e) {
			let t = e.split("/");
			if (t.length !== 2) return !1;
			let [n, r] = t;
			if (!r) return !1;
			let i = Number(r);
			return `${i}` !== r || i < 0 || i > 128 ? !1 : gc(n);
		})(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function nl(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var rl = /^[0-9a-zA-Z+/]*={0,2}$/, il = /*@__PURE__*/ O("$ZodBase64", (e, t) => {
	t.pattern ??= rl, P.init(e, t), e._zod.check = (n) => {
		nl(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), al = /^[A-Za-z0-9_-]*$/, ol = /*@__PURE__*/ O("$ZodBase64URL", (e, t) => {
	t.pattern ??= al, P.init(e, t), e._zod.check = (n) => {
		(function(e) {
			if (!al.test(e)) return !1;
			let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
			return nl(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
		})(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), sl = /*@__PURE__*/ O("$ZodE164", (e, t) => {
	t.pattern ??= ma, P.init(e, t);
});
function cl(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var ll = /*@__PURE__*/ O("$ZodJWT", (e, t) => {
	P.init(e, t), e._zod.check = (n) => {
		cl(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), ul = /*@__PURE__*/ O("$ZodNumber", (e, t) => {
	N.init(e, t), e._zod.pattern = to, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), dl = /*@__PURE__*/ O("$ZodNumberFormat", (e, t) => {
	uo.init(e, t), ul.init(e, t);
}), fl = /*@__PURE__*/ O("$ZodBoolean", (e, t) => {
	N.init(e, t), e._zod.pattern = no, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), pl = /*@__PURE__*/ O("$ZodUnknown", (e, t) => {
	N.init(e, t), e._zod.parse = (e) => e;
}), ml = /*@__PURE__*/ O("$ZodNever", (e, t) => {
	N.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
}), hl = (e) => Array.isArray(e) ? e.length : -1;
function gl(e, t, n) {
	e.issues.length && t.issues.push(...cn(n, e.issues)), t.value[n] = e.value;
}
var _l = /*@__PURE__*/ O("$ZodArray", (e, t) => {
	N.init(e, t);
	let n = A.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => gl(t, r, e)));
			else if (gl(c, r, e), s && c.issues.length !== 0 && T(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, function(e, t) {
		let n = un(e._zod.def.checks);
		if (!n.length) return;
		let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
		e._zod.parse = (n, a) => {
			let o = t(n.value);
			if (o > r && !a?.skipChecks && a?.direction !== "backward") {
				for (let [t, r] of un(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
					let t = n.issues.length;
					return r._zod.check(n), n.issues[t].continue = !1, dn(n.issues, t, e), n;
				}
			}
			return i(n, a);
		};
	}(e, hl);
});
function eu(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...cn(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var tu = [];
function nu(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : tu, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = function(e) {
		return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
	}(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function ru(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, g = 0;
	for (let i in t) {
		if (o && n.issues.length !== g) {
			if (T(n, g)) break;
			g = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => eu(e, n, i, t, d, f))) : eu(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var iu = /*@__PURE__*/ O("$ZodObject", (e, t) => {
	N.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = at(() => nu(t));
	D(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || y(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = ft, o = t.catchall, s, c = A.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (T(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => eu(n, t, e, r, a, o))) : eu(s, t, e, r, a, o);
		}
		return o ? ru(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), au = /*@__PURE__*/ O("$ZodObjectJIT", (e, t) => {
	iu.init(e, t);
	let n = e._zod.parse, r = at(() => nu(t)), i = A.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new as(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : ut(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, g = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && g) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = ft, c = !A.jitless, l = c && pt.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let g = i.value;
		return s(g) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? ru([], g, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: g,
			inst: e
		}), i);
	};
});
function ou(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !T(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => fn(e, r, j())))
	}), t);
}
var su = /*@__PURE__*/ O("$ZodUnion", (e, t) => {
	N.init(e, t), D(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), D(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), D(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), D(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => ot(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => ou(t, r, e, i)) : ou(o, r, e, i);
	};
}), cu = /*@__PURE__*/ O("$ZodIntersection", (e, t) => {
	N.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => uu(e, t, n)) : uu(e, i, a);
	};
});
function lu(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (mt(e) && mt(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = lu(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = lu(e[r], t[r]);
			if (!i.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...i.mergeErrorPath]
			};
			n.push(i.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function uu(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = lu(t.value, n.value);
	if (!c.valid) {
		if (T(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var du = /*@__PURE__*/ O("$ZodEnum", (e, t) => {
	N.init(e, t);
	let n = tt(t.entries), r = new Set(n);
	e._zod.values = r, D(e, "pattern", (e) => {
		let t = tt(e.def.entries).filter((e) => gt.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => _t(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), fu = /*@__PURE__*/ O("$ZodTransform", (e, t) => {
	N.init(e, t), e._zod.optin = "optional", A.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new ur(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new m();
		return n.value = i, n;
	};
});
function pu(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var mu = /*@__PURE__*/ O("$ZodOptional", (e, t) => {
	N.init(e, t), D(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", D(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), D(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${ot(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => pu(e, t)) : pu(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), hu = /*@__PURE__*/ O("$ZodExactOptional", (e, t) => {
	mu.init(e, t), D(e, "values", (e) => e.def.innerType._zod.values), D(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), gu = /*@__PURE__*/ O("$ZodNullable", (e, t) => {
	N.init(e, t), D(e, "optin", (e) => e.def.innerType._zod.optin), D(e, "optout", (e) => e.def.innerType._zod.optout), D(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${ot(t.source)}|null)$`) : void 0;
	}), D(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), _u = /*@__PURE__*/ O("$ZodDefault", (e, t) => {
	N.init(e, t), e._zod.optin = "defaulted", D(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => ed(e, t)) : ed(r, t);
	};
});
function ed(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var td = /*@__PURE__*/ O("$ZodPrefault", (e, t) => {
	N.init(e, t), e._zod.optin = "defaulted", D(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), nd = /*@__PURE__*/ O("$ZodNonOptional", (e, t) => {
	N.init(e, t), D(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => rd(t, e)) : rd(i, e);
	};
});
function rd(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function id(e, t, n, r) {
	return t.issues.length ? e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => fn(e, r, j())) },
		input: e.value
	}) : (e.value = t.value, t.memo && (e.memo = !0)), e;
}
var ad = /*@__PURE__*/ O("$ZodCatch", (e, t) => {
	N.init(e, t), D(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), D(e, "optout", (e) => e.def.innerType._zod.optout), D(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => id(e, r, t, n)) : id(e, r, t, n);
	};
}), od = /*@__PURE__*/ O("$ZodPipe", (e, t) => {
	N.init(e, t), D(e, "values", (e) => e.def.in._zod.values), D(e, "optin", (e) => e.def.in._zod.optin), D(e, "optout", (e) => e.def.out._zod.optout), D(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => sd(e, t.in, n)) : sd(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => sd(e, t.out, n)) : sd(r, t.out, n);
	};
});
function sd(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var cd = /*@__PURE__*/ O("$ZodReadonly", (e, t) => {
	N.init(e, t), D(e, "propValues", (e) => e.def.innerType._zod.propValues), D(e, "values", (e) => e.def.innerType._zod.values), D(e, "optin", (e) => e.def.innerType?._zod?.optin), D(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(ld) : ld(r);
	};
});
function ld(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var ud = /*@__PURE__*/ O("$ZodCustom", (e, t) => {
	M.init(e, t), N.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => dd(t, n, r, e));
		dd(i, n, r, e);
	};
});
function dd(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(_n(e));
	}
}
// ../../node_modules/zod/v4/core/memoizer.js
var fd = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, pd = "~memo", md = [];
function hd(e) {
	return typeof e == "object" && !!e;
}
function gd(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var _d = /*@__PURE__*/ new WeakMap(), ef = 0, tf = 1, nf = 2;
function rf(e, t, n) {
	let r = _d.get(e);
	if (r !== void 0) return r ? nf : ef;
	if (t.has(e)) return nf;
	t.add(e);
	let i = ef, a = (e) => {
		if (i !== nf && e?._zod) {
			let r = rf(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = ef;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? tf : o.value?._zod ? rf(o.value, t, n) : ef;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = st(c);
			s(e ? o(e, !0) : tf), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? rf(r, t, !1) : tf);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), function(e, t) {
		return t !== tf && _d.set(e, t === nf), t;
	}(e, i);
}
var af, of = [], sf = {
	alloc(e, t, n) {
		let r = af;
		if (!r) return n;
		af = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), of.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && function(e, t) {
					let n = e[pd]?.backEdges;
					return n !== void 0 && hd(t) && n.has(t);
				}(n, e.value)) throw new fd();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = rf(e, /* @__PURE__ */ new Set(), !1);
					if (i === ef) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === nf || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!hd(l)) return t(s, c);
				let u = c[pd], d;
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[pd] = u), i === c ? d = a : (d = function(e, t) {
					let n = e.buckets.get(t);
					return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
				}(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...gd(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				af = d;
				let g = of.length, h = t(s, c);
				af = void 0;
				let k = of.length > g ? of.pop() : void 0;
				return h instanceof Promise ? h.then((e) => (k && (k.issues = e.issues.length ? gd(e.issues) : md), e)) : (k && (k.issues = h.issues.length ? gd(h.issues) : md), h);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
}, 
// ../../node_modules/zod/v4/locales/en.js
cf = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(gn(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${en(e.values[0])}` : `Invalid option: expected one of ${nt(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": return e.format === "starts_with" ? `Invalid string: must start with "${e.prefix}"` : e.format === "ends_with" ? `Invalid string: must end with "${e.suffix}"` : e.format === "includes" ? `Invalid string: must include "${e.includes}"` : e.format === "regex" ? `Invalid string: must match pattern ${e.pattern}` : `Invalid ${n[e.format] ?? e.format}`;
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${nt(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
}, 
// ../../node_modules/zod/v4/core/registries.js
lf, uf = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
(lf = globalThis).__zod_globalRegistry ?? (lf.__zod_globalRegistry = new uf());
var df = globalThis.__zod_globalRegistry;
// ../../node_modules/zod/v4/core/api.js
function ff(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function pf(e, t) {
	return new so({
		check: "less_than",
		...w(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function mf(e, t) {
	return new so({
		check: "less_than",
		...w(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function hf(e, t) {
	return new co({
		check: "greater_than",
		...w(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function gf(e, t) {
	return new co({
		check: "greater_than",
		...w(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function _f(e, t) {
	return new lo({
		check: "multiple_of",
		...w(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function ep(e, t) {
	return new fo({
		check: "max_length",
		...w(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function tp(e, t) {
	return new po({
		check: "min_length",
		...w(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function np(e, t) {
	return new mo({
		check: "length_equals",
		...w(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function rp(e) {
	return new is({
		check: "overwrite",
		tx: e
	});
}
// ../../node_modules/zod/v4/core/to-json-schema.js
function ip(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && y(e, t, n[t]);
	return e;
}
function ap(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? df,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function op(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function F(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, F(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && ip(o.schema, c), t.io === "input" && I(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function sp(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function cp(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${sp(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + sp(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function lp(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		lp(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var up = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), dp = ["oneOf", "anyOf"];
function fp(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function pp(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!up.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? fp(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			y(n, r, e.length === 1 ? e[0] : pp(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = fp(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function mp(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of up) if (t in e) return;
	let n = t.filter((e) => dp.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = pp(t);
	else {
		let e = n[0], i = dp.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => pp([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, ip(e, r));
}
function hp(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : ip(i, s), ip(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) lp(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) mp(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	ip(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, y(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: _p(t, "input", e.processors),
					output: _p(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function I(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return I(r.element, n);
	if (r.type === "set") return I(r.valueType, n);
	if (r.type === "lazy") return I(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return I(r.innerType, n);
	if (r.type === "intersection") return I(r.left, n) || I(r.right, n);
	if (r.type === "record" || r.type === "map") return I(r.keyType, n) || I(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : I(r.in, n) || I(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (I(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (I(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (I(e, n)) return !0;
		return !!(r.rest && I(r.rest, n));
	}
	return !1;
}
var gp = (e, t = {}) => (n) => {
	let r = ap({
		...n,
		processors: t
	});
	return F(e, r), cp(r, e), hp(r, e);
}, _p = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = ap({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return F(e, o), cp(o, e), hp(o, e);
}, 
// ../../node_modules/zod/v4/core/json-schema-processors.js
em = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, tm = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, nm = (e, t) => {
	em(e, "minimum", t), tm(e, "maximum", t);
}, rm = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, im = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, am = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, om = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, sm = (e, t) => em(e, "minimum", t.minimum), cm = (e, t) => tm(e, "maximum", t.maximum), lm = (e) => (t, n) => {
	om(t, n.format);
	let [r, i] = e[n.format];
	em(t, "minimum", r), tm(t, "maximum", i);
}, um = {
	greater_than: (e, t) => em(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => tm(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => rm(e, t.value),
	number_format: lm(tn),
	bigint_format: lm(nn),
	min_length: sm,
	max_length: cm,
	length_equals: (e, t) => nm(e, t.length),
	min_size: sm,
	max_size: cm,
	size_equals: (e, t) => nm(e, t.size),
	string_format: (e, t) => {
		om(e, t.format), t.pattern && im(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => am(e, t.mime)
};
function L(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) um[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && em(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && em(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && tm(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && tm(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && rm(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && am(t, i.mime);
	for (let e of i.patterns ?? []) im(t, e);
	return t;
}
var dm = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, fm = /* @__PURE__ */ new Map([[rl, da], [al, fa]]), pm = (e) => fm.get(e) ?? e, mm = (e, t, n, r) => {
	n.type = "string";
	let { minimum: i, maximum: a, format: o, patterns: s, contentEncoding: c, laxFormat: l } = L(e);
	if (typeof i == "number" && (n.minLength = i), typeof a == "number" && (n.maxLength = a), o && (n.format = dm[o] ?? o, n.format === "" && delete n.format, o === "time" || l) && delete n.format, c && (n.contentEncoding = c), s && s.size > 0) {
		let e = [...s].map(pm);
		e.length === 1 ? n.pattern = e[0].source : e.length > 1 && (n.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, hm = (e, t, n, r) => {
	let { minimum: i, maximum: a, multipleOf: o, exclusiveMaximum: s, exclusiveMinimum: c, isInt: l } = L(e);
	n.type = l ? "integer" : "number";
	let u = typeof c == "number" && c >= (i ?? -1e400), d = typeof s == "number" && s <= (a ?? 1e400), f = t.target === "draft-04" || t.target === "openapi-3.0";
	if (u ? f ? (n.minimum = c, n.exclusiveMinimum = !0) : n.exclusiveMinimum = c : typeof i == "number" && (n.minimum = i), d ? f ? (n.maximum = s, n.exclusiveMaximum = !0) : n.exclusiveMaximum = s : typeof a == "number" && (n.maximum = a), o) {
		let i = /* @__PURE__ */ new Set();
		for (let a of o) Number.isFinite(a) && a !== 0 ? i.add(Math.abs(a)) : op(e, t, n, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...s] = i;
		a !== void 0 && (n.multipleOf = a), s.length && (n.allOf = [...n.allOf ?? [], ...s.map((e) => ({ multipleOf: e }))]);
	}
}, gm = (e, t, n, r) => {
	n.type = "boolean";
}, _m = (e, t, n, r) => {
	n.not = {};
}, eh = (e, t, n, r) => {
	let i = tt(e._zod.def.entries);
	i.length === 0 ? n.not = {} : (i.every((e) => typeof e == "number") && (n.type = "number"), i.every((e) => typeof e == "string") && (n.type = "string"), n.enum = i);
}, th = (e, t, n, r) => {
	op(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, nh = (e, t, n, r) => {
	op(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, rh = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = L(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = F(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function ih(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? ih(t.out) : t.type === "catch" ? ih(t.innerType) : e._zod.optin;
}
var ah = (e, t, n, r) => {
	let i = e._zod.def, a = i.shape;
	if (Object.getOwnPropertySymbols(a).length && op(e, t, n, r, "Symbol keys cannot be represented in JSON Schema")) return;
	n.type = "object", n.properties = {};
	for (let e in a) y(n.properties, e, F(a[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let o = [];
	for (let e of Object.keys(a)) {
		let n = i.shape[e];
		(t.io === "input" ? ih(n) === void 0 : n._zod.optout === void 0) && o.push(e);
	}
	o.length > 0 && (n.required = o), i.catchall?._zod.def.type === "never" ? n.additionalProperties = !1 : i.catchall ? i.catchall && (n.additionalProperties = F(i.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (n.additionalProperties = !1);
}, oh = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => F(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, sh = (e, t, n, r) => {
	let i = e._zod.def, a = F(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = F(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
}, ch = (e, t, n, r) => {
	let i = e._zod.def, a = F(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, lh = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, uh = Symbol();
function dh(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (op(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), uh) : JSON.parse(o);
}
var fh = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = dh(i.defaultValue, e, t, n, r);
	o !== uh && (n.default = o);
}, ph = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = dh(i.defaultValue, e, t, n, r);
	o !== uh && (n._prefault = o);
}, mh = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e), o;
	a.ref = i.innerType;
	try {
		o = i.catchValue(void 0);
	} catch {
		op(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, hh = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	F(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, gh = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, _h = (e, t, n, r) => {
	let i = e._zod.def;
	F(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, 
// ../../node_modules/zod/v4/classic/errors.js
eg = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function tg(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var R = /*@__PURE__*/ O("ZodError", (e, t) => {
	mr.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	eg.has(n) || (eg.add(n), tg(n, "format", (e) => (t) => _r(e, t)), tg(n, "flatten", (e) => (t) => gr(e, t)), tg(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, rt, 2);
	}), tg(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, rt, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), 
// ../../node_modules/zod/v4/classic/parse.js
ng = /* @__PURE__ */ ti(R), rg = /* @__PURE__ */ ni(R), ig = /* @__PURE__ */ ri(R), ag = /* @__PURE__ */ ai(R), og = /* @__PURE__ */ ui(R), sg = /* @__PURE__ */ di(R), cg = /* @__PURE__ */ fi(R), lg = /* @__PURE__ */ pi(R), ug = /* @__PURE__ */ ((e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return ri(e)(t, n, i);
})(R), dg = /* @__PURE__ */ ((e) => (t, n, r) => ri(e)(t, n, r))(R), fg = /* @__PURE__ */ ((e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return ai(e)(t, n, i);
})(R), pg = /* @__PURE__ */ ((e) => async (t, n, r) => ai(e)(t, n, r))(R);
function mg() {
	A.memoizer || j({ memoizer: sf });
}
var z = /*@__PURE__*/ O("ZodType", (e, t) => (A.localeError || j({ localeError: cf() }), N.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(S(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return _(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check(g0(e, t));
	},
	superRefine(e, t) {
		return this.check(/* @__PURE__ */ function(e, t) {
			let n = /* @__PURE__ */ function(e, t) {
				let n = new M({
					check: "custom",
					...w(t)
				});
				return n._zod.check = e, n;
			}((t) => (t.addIssue = (e) => {
				typeof e == "string" ? t.issues.push(_n(e, t.value, n._zod.def)) : (e.fatal && (e.continue = !1), e.code ??= "custom", "input" in e || (e.input = t.value), e.inst ??= n, e.continue ??= !n._zod.def.abort, t.issues.push(_n(e)));
			}, e(t.value, t)), t);
			return n;
		}(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ rp(e));
	},
	optional() {
		return i0(this);
	},
	exactOptional() {
		return function(e) {
			return new a0({
				type: "optional",
				innerType: e
			});
		}(this);
	},
	nullable() {
		return s0(this);
	},
	nullish() {
		return i0(s0(this));
	},
	nonoptional(e) {
		return function(e, t) {
			return new u0({
				type: "nonoptional",
				innerType: e,
				...w(t)
			});
		}(this, e);
	},
	array() {
		return function(e, t) {
			return /* @__PURE__ */ function(e, t, n) {
				return new e({
					type: "array",
					element: t,
					...w(n)
				});
			}(p1, e, t);
		}(this);
	},
	or(e) {
		return function(e, t) {
			return new g1({
				type: "union",
				options: e,
				...w(t)
			});
		}([this, e]);
	},
	and(e) {
		return function(e, t) {
			return new _1({
				type: "intersection",
				left: e,
				right: t
			});
		}(this, e);
	},
	transform(e) {
		return p0(this, function(e) {
			return new n0({
				type: "transform",
				transform: e
			});
		}(e));
	},
	default(e) {
		return function(e, t) {
			return new c0({
				type: "default",
				innerType: e,
				get defaultValue() {
					return typeof t == "function" ? t() : ht(t);
				}
			});
		}(this, e);
	},
	prefault(e) {
		return function(e, t) {
			return new l0({
				type: "prefault",
				innerType: e,
				get defaultValue() {
					return typeof t == "function" ? t() : ht(t);
				}
			});
		}(this, e);
	},
	catch(e) {
		return function(e, t) {
			return new d0({
				type: "catch",
				innerType: e,
				catchValue: typeof t == "function" ? t : function(e) {
					let t = () => e;
					return t[or] = !0, t;
				}(t)
			});
		}(this, e);
	},
	pipe(e) {
		return p0(this, e);
	},
	readonly() {
		return function(e) {
			return new m0({
				type: "readonly",
				innerType: e
			});
		}(this);
	},
	describe(e) {
		let t = this.clone();
		return df.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return df.get(this);
		let t = this.clone();
		return df.add(t, e[0]), t;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	},
	get "~standard"() {
		return er(this, "~standard", {
			...ls(this),
			jsonSchema: {
				input: _p(this, "input"),
				output: _p(this, "output")
			}
		});
	},
	set "~standard"(e) {
		E(this, "~standard", e);
	},
	parse: function e(t, n) {
		return ng(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await rg(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return ig(this, e, t);
	},
	async safeParseAsync(e, t) {
		return ag(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		E(this, "spa", e);
	},
	validate(e, t) {
		return ci(this, e, t);
	},
	validateAsync(e, t) {
		return li(this, e, t);
	},
	encode: function e(t, n) {
		return og(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return sg(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await cg(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await lg(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return ug(this, e, t);
	},
	safeDecode(e, t) {
		return dg(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return fg(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return pg(this, e, t);
	},
	toJSONSchema(e) {
		return gp(this, {})(e);
	},
	get description() {
		return df.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), hg = /*@__PURE__*/ O("_ZodString", (e, t) => {
	us.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => mm(e, t, n, r);
}, /*@__PURE__*/ tr({
	format: (e) => L(e).format ?? null,
	minLength: (e) => L(e).minimum ?? null,
	maxLength: (e) => L(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new go({
				check: "string_format",
				format: "regex",
				...w(t),
				pattern: e
			});
		}(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new ts({
				check: "string_format",
				format: "includes",
				...w(t),
				includes: e
			});
		}(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new ns({
				check: "string_format",
				format: "starts_with",
				...w(t),
				prefix: e
			});
		}(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new rs({
				check: "string_format",
				format: "ends_with",
				...w(t),
				suffix: e
			});
		}(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ tp(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ ep(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ np(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ tp(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ function(e) {
			return new _o({
				check: "string_format",
				format: "lowercase",
				...w(e)
			});
		}(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ function(e) {
			return new es({
				check: "string_format",
				format: "uppercase",
				...w(e)
			});
		}(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ rp((e) => e.trim()));
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ function(e) {
			return /* @__PURE__ */ rp((t) => t.normalize(e));
		}(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ rp((e) => e.toLowerCase()));
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ rp((e) => e.toUpperCase()));
	},
	slugify() {
		return this.check(/* @__PURE__ */ rp((e) => e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "")));
	}
})), gg = /*@__PURE__*/ O("ZodString", (e, t) => {
	us.init(e, t), hg.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "email",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(r_, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "url",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(o_, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "jwt",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(r1, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "emoji",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(s_, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "guid",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(i_, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(a_, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: !1,
				version: "v4",
				...w(t)
			});
		}(a_, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: !1,
				version: "v6",
				...w(t)
			});
		}(a_, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "uuid",
				check: "string_format",
				abort: !1,
				version: "v7",
				...w(t)
			});
		}(a_, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "nanoid",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(c_, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "cuid",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(l_, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "cuid2",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(u_, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "ulid",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(d_, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "base64",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(e1, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "base64url",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(t1, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "xid",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(f_, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "ksuid",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(p_, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "ipv4",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(m_, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "ipv6",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(h_, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "cidrv4",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(g_, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "cidrv6",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(__, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "e164",
				check: "string_format",
				abort: !1,
				...w(t)
			});
		}(n1, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "datetime",
				check: "string_format",
				offset: !1,
				local: !1,
				precision: null,
				...w(t)
			});
		}(_g, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "date",
				check: "string_format",
				...w(t)
			});
		}(e_, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "time",
				check: "string_format",
				precision: null,
				...w(t)
			});
		}(t_, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ function(e, t) {
			return new e({
				type: "string",
				format: "duration",
				check: "string_format",
				...w(t)
			});
		}(n_, e));
	}
});
function B(e) {
	return /* @__PURE__ */ function(e, t) {
		return new e(ff({
			type: "string",
			...w(t)
		}));
	}(gg, e);
}
var V = /*@__PURE__*/ O("ZodStringFormat", (e, t) => {
	P.init(e, t), hg.init(e, t);
}), _g = /*@__PURE__*/ O("ZodISODateTime", (e, t) => {
	uc.init(e, t), V.init(e, t);
}), e_ = /*@__PURE__*/ O("ZodISODate", (e, t) => {
	dc.init(e, t), V.init(e, t);
}), t_ = /*@__PURE__*/ O("ZodISOTime", (e, t) => {
	fc.init(e, t), V.init(e, t);
}), n_ = /*@__PURE__*/ O("ZodISODuration", (e, t) => {
	pc.init(e, t), V.init(e, t);
}), r_ = /*@__PURE__*/ O("ZodEmail", (e, t) => {
	ps.init(e, t), V.init(e, t);
}), i_ = /*@__PURE__*/ O("ZodGUID", (e, t) => {
	ds.init(e, t), V.init(e, t);
}), a_ = /*@__PURE__*/ O("ZodUUID", (e, t) => {
	fs.init(e, t), V.init(e, t);
}), o_ = /*@__PURE__*/ O("ZodURL", (e, t) => {
	nc.init(e, t), V.init(e, t);
}), s_ = /*@__PURE__*/ O("ZodEmoji", (e, t) => {
	rc.init(e, t), V.init(e, t);
}), c_ = /*@__PURE__*/ O("ZodNanoID", (e, t) => {
	ic.init(e, t), V.init(e, t);
}), l_ = /*@__PURE__*/ O("ZodCUID", (e, t) => {
	ac.init(e, t), V.init(e, t);
}), u_ = /*@__PURE__*/ O("ZodCUID2", (e, t) => {
	oc.init(e, t), V.init(e, t);
}), d_ = /*@__PURE__*/ O("ZodULID", (e, t) => {
	sc.init(e, t), V.init(e, t);
}), f_ = /*@__PURE__*/ O("ZodXID", (e, t) => {
	cc.init(e, t), V.init(e, t);
}), p_ = /*@__PURE__*/ O("ZodKSUID", (e, t) => {
	lc.init(e, t), V.init(e, t);
}), m_ = /*@__PURE__*/ O("ZodIPv4", (e, t) => {
	mc.init(e, t), V.init(e, t);
}), h_ = /*@__PURE__*/ O("ZodIPv6", (e, t) => {
	_c.init(e, t), V.init(e, t);
}), g_ = /*@__PURE__*/ O("ZodCIDRv4", (e, t) => {
	el.init(e, t), V.init(e, t);
}), __ = /*@__PURE__*/ O("ZodCIDRv6", (e, t) => {
	tl.init(e, t), V.init(e, t);
}), e1 = /*@__PURE__*/ O("ZodBase64", (e, t) => {
	il.init(e, t), V.init(e, t);
}), t1 = /*@__PURE__*/ O("ZodBase64URL", (e, t) => {
	ol.init(e, t), V.init(e, t);
}), n1 = /*@__PURE__*/ O("ZodE164", (e, t) => {
	sl.init(e, t), V.init(e, t);
}), r1 = /*@__PURE__*/ O("ZodJWT", (e, t) => {
	ll.init(e, t), V.init(e, t);
}), i1 = /*@__PURE__*/ O("ZodNumber", (e, t) => {
	ul.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => hm(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ tr({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = L(e);
		return Math.max(t ?? -1e400, n ?? -1e400);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = L(e);
		return Math.min(t ?? 1e400, n ?? 1e400);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = L(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => L(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ hf(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ gf(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ gf(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ pf(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ mf(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ mf(e, t));
	},
	int(e) {
		return this.check(s1(e));
	},
	safe(e) {
		return this.check(s1(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ hf(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ gf(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ pf(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ mf(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ _f(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ _f(e, t));
	},
	finite() {
		return this;
	}
}));
function a1(e) {
	return /* @__PURE__ */ function(e, t) {
		return new e(ff({
			type: "number",
			checks: [],
			...w(t)
		}));
	}(i1, e);
}
var o1 = /*@__PURE__*/ O("ZodNumberFormat", (e, t) => {
	dl.init(e, t), i1.init(e, t);
});
function s1(e) {
	return /* @__PURE__ */ function(e, t) {
		return new e({
			type: "number",
			check: "number_format",
			abort: !1,
			format: "safeint",
			...w(t)
		});
	}(o1, e);
}
var c1 = /*@__PURE__*/ O("ZodBoolean", (e, t) => {
	fl.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => gm(e, t, n, r);
});
function l1(e) {
	return /* @__PURE__ */ function(e, t) {
		return new e({
			type: "boolean",
			...w(t)
		});
	}(c1, e);
}
var u1 = /*@__PURE__*/ O("ZodUnknown", (e, t) => {
	pl.init(e, t), z.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function d1() {
	return /* @__PURE__ */ function(e) {
		return new e({ type: "unknown" });
	}(u1);
}
var f1 = /*@__PURE__*/ O("ZodNever", (e, t) => {
	ml.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => _m(e, t, n, r);
}), p1 = /*@__PURE__*/ O("ZodArray", (e, t) => {
	mg(), _l.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => rh(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ tp(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ tp(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ ep(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ np(e, t));
	},
	unwrap() {
		return this.element;
	}
}), m1 = /*@__PURE__*/ O("ZodObject", (e, t) => {
	mg(), au.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => ah(e, t, n, r), function(e, t, n, r) {
		let i = function(e, t) {
			let n = Object.getPrototypeOf(e);
			return t in n ? void 0 : n;
		}(e, t);
		i && Object.defineProperty(i, t, {
			configurable: !0,
			get() {
				let e = {
					configurable: !0,
					writable: !0,
					enumerable: r,
					value: void 0
				};
				return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
			},
			set(e) {
				Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					enumerable: r,
					value: e
				});
			}
		});
	}(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return t0(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(S(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(S(this._zod.def, { catchall: d1() }));
	},
	loose() {
		return this.clone(S(this._zod.def, { catchall: d1() }));
	},
	strict() {
		return this.clone(S(this._zod.def, { catchall: function(e) {
			return /* @__PURE__ */ function(e, t) {
				return new e({
					type: "never",
					...w(t)
				});
			}(f1, e);
		}() }));
	},
	strip() {
		return this.clone(S(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return function(e, t) {
			if (!mt(t)) throw Error("Invalid input to extend: expected a plain object");
			let n = e._zod.def.checks;
			if (n && n.length > 0) {
				let n = b(e);
				for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
			}
			return _(e, S(e._zod.def, { shape: an(e, t) }));
		}(this, e);
	},
	safeExtend(e) {
		return function(e, t) {
			if (!mt(t)) throw Error("Invalid input to safeExtend: expected a plain object");
			return _(e, S(e._zod.def, { shape: an(e, t) }));
		}(this, e);
	},
	merge(e) {
		return function(e, t) {
			if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
			if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
			let n = {};
			return x(n, e, Reflect.ownKeys(b(e))), x(n, t, Reflect.ownKeys(b(t))), _(e, S(e._zod.def, {
				shape: n,
				get catchall() {
					return t._zod.def.catchall;
				},
				checks: t._zod.def.checks ?? []
			}));
		}(this, e);
	},
	pick(e) {
		return function(e, t) {
			let n = e._zod.def, r = n.checks;
			if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
			let i = {};
			return x(i, e, rn(e, t)), _(e, S(n, {
				shape: i,
				checks: []
			}));
		}(this, e);
	},
	omit(e) {
		return function(e, t) {
			let n = e._zod.def, r = n.checks;
			if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
			let i = new Set(rn(e, t)), a = {};
			return x(a, e, Reflect.ownKeys(b(e)).filter((e) => !i.has(e))), _(e, S(n, {
				shape: a,
				checks: []
			}));
		}(this, e);
	},
	partial(...e) {
		return on(r0, this, e[0]);
	},
	exactPartial(...e) {
		return on(a0, this, e[0], "exactPartial");
	},
	required(...e) {
		return function(e, t, n) {
			let r = n ? new Set(rn(t, n)) : void 0, i = {};
			return x(i, t, Reflect.ownKeys(b(t)), (t, n) => r && !r.has(n) ? t : new e({
				type: "nonoptional",
				innerType: t
			})), _(t, S(t._zod.def, { shape: i }));
		}(u0, this, e[0]);
	}
});
function h1(e, t) {
	return new m1({
		type: "object",
		shape: e ?? {},
		...w(t)
	});
}
var g1 = /*@__PURE__*/ O("ZodUnion", (e, t) => {
	su.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => oh(e, t, n, r), e.options = t.options;
}), _1 = /*@__PURE__*/ O("ZodIntersection", (e, t) => {
	cu.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => sh(e, t, n, r);
}), e0 = /*@__PURE__*/ O("ZodEnum", (e, t) => {
	du.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => eh(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new e0({
			...t,
			checks: [],
			...w(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new e0({
			...t,
			checks: [],
			...w(r),
			entries: i
		});
	};
});
function t0(e, t) {
	return new e0({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...w(t)
	});
}
var n0 = /*@__PURE__*/ O("ZodTransform", (e, t) => {
	mg(), fu.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => nh(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new ur(e.constructor.name);
		n.addIssue = (r) => {
			typeof r == "string" ? n.issues.push(_n(r, n.value, t)) : (r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = n.value), r.inst ??= e, n.issues.push(_n(r)));
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
}), r0 = /*@__PURE__*/ O("ZodOptional", (e, t) => {
	mu.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => _h(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function i0(e) {
	return new r0({
		type: "optional",
		innerType: e
	});
}
var a0 = /*@__PURE__*/ O("ZodExactOptional", (e, t) => {
	hu.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => _h(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
}), o0 = /*@__PURE__*/ O("ZodNullable", (e, t) => {
	gu.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => ch(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function s0(e) {
	return new o0({
		type: "nullable",
		innerType: e
	});
}
var c0 = /*@__PURE__*/ O("ZodDefault", (e, t) => {
	_u.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => fh(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
}), l0 = /*@__PURE__*/ O("ZodPrefault", (e, t) => {
	td.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => ph(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
}), u0 = /*@__PURE__*/ O("ZodNonOptional", (e, t) => {
	nd.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => lh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
}), d0 = /*@__PURE__*/ O("ZodCatch", (e, t) => {
	ad.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => mh(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
}), f0 = /*@__PURE__*/ O("ZodPipe", (e, t) => {
	od.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => hh(e, t, n, r), e.in = t.in, e.out = t.out;
});
function p0(e, t) {
	return new f0({
		type: "pipe",
		in: e,
		out: t
	});
}
var m0 = /*@__PURE__*/ O("ZodReadonly", (e, t) => {
	cd.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => gh(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
}), h0 = /*@__PURE__*/ O("ZodCustom", (e, t) => {
	ud.init(e, t), z.init(e, t), e._zod.processJSONSchema = (t, n, r) => th(e, t, n, r);
});
function g0(e, t = {}) {
	return /* @__PURE__ */ function(e, t, n) {
		return new e({
			type: "custom",
			check: "custom",
			fn: t,
			...w(n)
		});
	}(h0, e, t);
}
t0([
	"waiting",
	"notified",
	"serving",
	"done",
	"no_show",
	"left"
]);
var _0 = ["waiting", "notified"], ev = [
	"waiting",
	"notified",
	"serving"
], tv = h1({
	slug: B().min(1).max(60),
	name: B().trim().min(1, "Enter a name").max(40),
	partySize: a1().int().min(1).max(12).default(1),
	serviceId: B().min(1),
	phone: B().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a phone number with country code").optional(),
	smsConsent: l1().default(!1),
	idempotencyKey: B().min(16).max(64)
}), nv = h1({
	ticketId: B().min(1),
	secret: B().min(16)
}), rv = h1({
	ticketId: B().min(1),
	version: a1().int()
});
// ../../packages/core/dist/day.js
function iv(e, t) {
	let n = new Intl.DateTimeFormat("en-CA", {
		timeZone: t,
		hourCycle: "h23",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	});
	return Object.fromEntries(n.formatToParts(e).map((e) => [e.type, e.value]));
}
function av(e, t) {
	let n = iv(e, t);
	return `${n.year}-${n.month}-${n.day}`;
}
function ov(e, t) {
	let n = (e) => {
		let n = iv(e, t);
		return (Number(n.hour) * 3600 + Number(n.minute) * 60 + Number(n.second)) * 1e3 + (e % 1e3 + 1e3) % 1e3;
	}, r = e - n(e), i = n(r);
	return i && (r += i > 432e5 ? 864e5 - i : -i), r;
}
// ../../packages/core/dist/eta.js
var sv = 6e4;
function cv(e, t, n, r = .3) {
	let i = Math.min(Math.max(n, t * .25), t * 4);
	return !e || e.samples === 0 ? {
		avgMinutes: i,
		samples: 1
	} : {
		avgMinutes: e.avgMinutes + r * (i - e.avgMinutes),
		samples: e.samples + 1
	};
}
function lv(e, t, n, r) {
	let i = Math.max(e.staffOnDuty, 1), a = (t) => {
		let r = e.services.find((e) => e.id === t.serviceId);
		return (n.find((e) => e.serviceId === t.serviceId && e.samples > 0)?.avgMinutes ?? r?.minutes ?? 15) * (1 + .25 * (t.partySize - 1));
	}, o = [], s = t.filter((e) => e.status === "serving").sort((e, t) => (e.startedAt ?? 0) - (t.startedAt ?? 0));
	for (let e of s.slice(0, i)) {
		let t = (e.startedAt ?? r) + a(e) * sv;
		o.push(Math.max(t, r + 2 * sv));
	}
	for (; o.length < i;) o.push(r);
	return function(e) {
		let t = (e) => e.status === "notified" ? 0 : 1;
		return e.filter((e) => e.status === "waiting" || e.status === "notified").sort((e, n) => t(e) - t(n) || e.queueKey - n.queueKey || e.joinedAt - n.joinedAt);
	}(t).map((e, t) => {
		o.sort((e, t) => e - t);
		let n = o[0];
		return o[0] = n + a(e) * sv, {
			ticketId: e.id,
			position: t + 1,
			etaMs: n,
			waitMin: Math.max(0, Math.round((n - r) / sv))
		};
	});
}
// ../../packages/core/dist/store.js
var uv = class {
	locations = /* @__PURE__ */ new Map();
	tickets = /* @__PURE__ */ new Map();
	stats = /* @__PURE__ */ new Map();
	outbox = [];
	counters = /* @__PURE__ */ new Map();
	turns = /* @__PURE__ */ new Map();
	exclusive(e, t) {
		let n = (this.turns.get(e) ?? Promise.resolve()).then(() => t(this));
		return this.turns.set(e, n.catch(() => {})), n;
	}
	async getLocation(e) {
		return structuredClone([...this.locations.values()].find((t) => t.slug === e) ?? null);
	}
	async getLocationById(e) {
		let t = this.locations.get(e);
		return t ? structuredClone(t) : null;
	}
	async saveLocation(e) {
		this.locations.set(e.id, structuredClone(e));
	}
	async listTickets(e, t, n = 0) {
		return [...this.tickets.values()].filter((r) => r.locationId === e && t.includes(r.status) && r.joinedAt >= n).map((e) => structuredClone(e));
	}
	async listForgotten(e) {
		return [...this.tickets.values()].filter((t) => ev.includes(t.status) && t.joinedAt < e).map((e) => structuredClone(e));
	}
	async getTicket(e) {
		let t = this.tickets.get(e);
		return t ? structuredClone(t) : null;
	}
	async findByIdempotencyKey(e, t) {
		let n = [...this.tickets.values()].find((n) => n.locationId === e && n.idempotencyKey === t);
		return n ? structuredClone(n) : null;
	}
	async insertTicket(e) {
		this.tickets.set(e.id, structuredClone(e));
	}
	async updateTicket(e, t, n) {
		let r = this.tickets.get(e);
		if (!r || r.version !== t) return null;
		let i = {
			...r,
			...n,
			version: t + 1
		};
		return this.tickets.set(e, i), structuredClone(i);
	}
	async nextCode(e, t) {
		let n = `${e}:${t}`, r = (this.counters.get(n) ?? 0) + 1;
		return this.counters.set(n, r), r;
	}
	async getStats(e) {
		return [...this.stats.values()].filter((t) => t.locationId === e).map((e) => ({ ...e }));
	}
	async saveStat(e) {
		this.stats.set(`${e.locationId}:${e.serviceId}`, { ...e });
	}
	async addOutbox(e) {
		this.outbox.push({ ...e });
	}
	async listOutbox(e, t, n) {
		return this.outbox.filter((n) => n.createdAt >= t && this.tickets.get(n.ticketId)?.locationId === e).slice(-n).reverse().map((e) => ({ ...e }));
	}
}, 
// ../../packages/core/dist/crypto.js
H = new TextEncoder();
function dv(e) {
	let t = "";
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function U() {
	return crypto.randomUUID();
}
async function W(e) {
	return [...new Uint8Array(await crypto.subtle.digest("SHA-256", H.encode(e)))].map((e) => e.toString(16).padStart(2, "0")).join("");
}
async function fv(e) {
	return crypto.subtle.importKey("raw", H.encode(e), {
		name: "HMAC",
		hash: "SHA-256"
	}, !1, ["sign", "verify"]);
}
async function pv(e, t) {
	let n = await crypto.subtle.sign("HMAC", await fv(e), H.encode(`ticket:${t}`));
	return dv(new Uint8Array(n));
}
async function mv(e, t) {
	let n = dv(H.encode(JSON.stringify(e)));
	return `${n}.${dv(new Uint8Array(await crypto.subtle.sign("HMAC", await fv(t), H.encode(n))))}`;
}
async function hv(e, t, n) {
	let [r, i] = e.split(".");
	if (!r || !i || !/^[\w-]+\.[\w-]+$/.test(e) || i.length !== 43) return null;
	let a = Uint8Array.from(atob(i.replace(/-/g, "+").replace(/_/g, "/")), (e) => e.charCodeAt(0));
	if (!await crypto.subtle.verify("HMAC", await fv(t), a, H.encode(r))) return null;
	let o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(r.replace(/-/g, "+").replace(/_/g, "/")), (e) => e.charCodeAt(0))));
	return o.exp > n ? o : null;
}
function gv(e, t) {
	if (e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < e.length; r++) n |= e.charCodeAt(r) ^ t.charCodeAt(r);
	return n === 0;
}
// ../../packages/core/dist/queue.js
var G = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e;
	}
}, K = 6e4, _v = 10, ey = 2, ty = 720 * K, ny = class {
	listeners = /* @__PURE__ */ new Map();
	on(e, t) {
		let n = this.listeners.get(e) ?? /* @__PURE__ */ new Set();
		return n.add(t), this.listeners.set(e, n), () => n.delete(t);
	}
	emit(e) {
		for (let t of this.listeners.get(e) ?? []) t();
	}
}, ry = class {
	limit;
	windowMs;
	hits = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.limit = e, this.windowMs = t;
	}
	recent(e, t) {
		return (this.hits.get(e) ?? []).filter((e) => t - e < this.windowMs);
	}
	full(e, t) {
		return this.recent(e, t).length >= this.limit;
	}
	add(e, t) {
		if (this.hits.size > 1e4) for (let e of this.hits.keys()) this.recent(e, t).length || this.hits.delete(e);
		this.hits.set(e, [...this.recent(e, t), t]);
	}
}, iy = class {
	repo;
	bus;
	constructor(e, t = new ny()) {
		this.repo = e, this.bus = t;
	}
	joins = new ry(20, 10 * K);
	wrongPins = {
		address: new ry(5, 10 * K),
		location: new ry(30, 60 * K)
	};
	get events() {
		return this.bus;
	}
	async location(e) {
		let t = await this.repo.getLocation(e);
		if (!t) throw new G("NOT_FOUND", "No such location");
		return t;
	}
	async publicLocation(e, t) {
		let n = await this.location(e), r = await this.repo.listTickets(n.id, ev), i = await this.repo.getStats(n.id);
		return {
			slug: n.slug,
			name: n.name,
			open: n.open,
			staffOnDuty: n.staffOnDuty,
			waiting: r.filter((e) => _0.includes(e.status)).length,
			services: n.services.map((e) => ({
				...e,
				waitMin: function(e, t, n, r, i) {
					let a = {
						id: "__probe__",
						locationId: e.id,
						code: "",
						name: "",
						partySize: 1,
						serviceId: r,
						phone: null,
						smsConsent: !1,
						status: "waiting",
						joinedAt: i,
						notifiedAt: null,
						startedAt: null,
						finishedAt: null,
						queueKey: 2 ** 53 - 1,
						lateCount: 0,
						secretHash: "",
						idempotencyKey: "",
						version: 0
					};
					return lv(e, [...t, a], n, i).find((e) => e.ticketId === a.id).waitMin;
				}(n, r, i, e.id, t)
			}))
		};
	}
	pinPaused(e, t, n) {
		return this.wrongPins.address.full(t, n) || this.wrongPins.location.full(e, n);
	}
	wrongPin(e, t, n) {
		this.wrongPins.address.add(t, n), this.wrongPins.location.add(e, n);
	}
	async change(e, t) {
		let n = await this.repo.exclusive(e, async (n) => {
			let r = await n.getLocationById(e);
			if (!r) throw new G("NOT_FOUND", "No such location");
			return t(n, r);
		});
		return this.bus.emit(e), n;
	}
	async join(e, t, n) {
		let { id: r } = await this.location(e.slug), i = await W(e.idempotencyKey);
		return this.change(r, async (r, a) => {
			let o = await r.findByIdempotencyKey(a.id, i);
			if (o) return {
				ticket: await this.publicTicket(a, o, n, r),
				secret: await pv(e.idempotencyKey, o.id)
			};
			if (!a.open) throw new G("CLOSED", `${a.name} isn't taking walk-ins right now`);
			if (!a.services.some((t) => t.id === e.serviceId)) throw new G("BAD_REQUEST", "Unknown service");
			if (e.smsConsent && !e.phone) throw new G("BAD_REQUEST", "Add a phone number to get a text");
			let s = `${a.id}:${t}`;
			if (this.joins.full(s, n)) throw new G("TOO_MANY_REQUESTS", "Too many people joined from this connection; try again in a few minutes");
			this.joins.add(s, n);
			let c = await r.nextCode(a.id, av(n, a.timezone)), l = U(), u = await pv(e.idempotencyKey, l), d = {
				id: l,
				locationId: a.id,
				code: `A${c}`,
				name: e.name,
				partySize: e.partySize,
				serviceId: e.serviceId,
				phone: e.smsConsent ? e.phone ?? null : null,
				smsConsent: e.smsConsent,
				status: "waiting",
				joinedAt: n,
				notifiedAt: null,
				startedAt: null,
				finishedAt: null,
				queueKey: n,
				lateCount: 0,
				secretHash: await W(u),
				idempotencyKey: i,
				version: 1
			};
			return await r.insertTicket(d), {
				ticket: await this.publicTicket(a, d, n, r),
				secret: u
			};
		});
	}
	async customerTicket(e, t) {
		let n = await this.repo.getTicket(e);
		if (!n || !gv(n.secretHash, await W(t))) throw new G("NOT_FOUND", "Ticket not found");
		let r = await this.repo.getLocationById(n.locationId);
		if (!r) throw new G("NOT_FOUND", "Ticket not found");
		return {
			loc: r,
			t: n
		};
	}
	async locationIdOf(e) {
		let t = await this.repo.getTicket(e);
		if (!t) throw new G("NOT_FOUND", "Ticket not found");
		return t.locationId;
	}
	async status(e, t, n) {
		let { loc: r, t: i } = await this.customerTicket(e, t);
		return this.publicTicket(r, i, n);
	}
	async customerChange(e, t, n, r) {
		let { loc: i } = await this.customerTicket(e, t);
		return this.change(i.id, async (t, i) => {
			let a = await t.getTicket(e), o = await t.updateTicket(a.id, a.version, r(a));
			if (!o) throw new G("CONFLICT", "Your ticket just changed; refresh and try again");
			return this.publicTicket(i, o, n, t);
		});
	}
	async runLate(e, t, n) {
		return this.customerChange(e, t, n, (e) => {
			if (e.status !== "waiting") throw new G("BAD_REQUEST", "You can only push back while waiting");
			if (e.lateCount >= ey) throw new G("BAD_REQUEST", "You've already pushed back twice");
			return {
				queueKey: Math.max(e.queueKey, n) + _v * K,
				lateCount: e.lateCount + 1
			};
		});
	}
	async leave(e, t, n) {
		return this.customerChange(e, t, n, (e) => {
			if (!_0.includes(e.status)) throw new G("BAD_REQUEST", "This ticket is no longer in the line");
			return {
				status: "left",
				finishedAt: n,
				phone: null
			};
		});
	}
	async publicTicket(e, t, n, r = this.repo) {
		let i = lv(e, await r.listTickets(e.id, ev), await r.getStats(e.id), n).find((e) => e.ticketId === t.id);
		return {
			id: t.id,
			code: t.code,
			name: t.name,
			status: t.status,
			serviceName: e.services.find((e) => e.id === t.serviceId)?.name ?? "",
			position: i?.position ?? null,
			waitMin: i?.waitMin ?? null,
			etaMs: i?.etaMs ?? null,
			arriveByMs: t.status === "notified" && t.notifiedAt ? t.notifiedAt + e.arriveWithinMin * K : null,
			canRunLate: t.status === "waiting" && t.lateCount < ey
		};
	}
	async board(e, t) {
		let n = await this.location(e), r = ov(t, n.timezone), i = await this.repo.listTickets(n.id, ev), a = await this.repo.listTickets(n.id, [
			"done",
			"no_show",
			"left"
		], r), o = await this.repo.getStats(n.id), s = new Map(lv(n, i, o, t).map((e) => [e.ticketId, e])), c = a.filter((e) => e.status === "done" && e.startedAt), l = await this.repo.listOutbox(n.id, r, 8), u = new Map([...i, ...a].map((e) => [e.id, e.code]));
		return {
			location: {
				...await this.publicLocation(e, t),
				arriveWithinMin: n.arriveWithinMin
			},
			tickets: i.map((e) => ({
				id: e.id,
				code: e.code,
				name: e.name,
				partySize: e.partySize,
				serviceId: e.serviceId,
				serviceName: ((e) => n.services.find((t) => t.id === e)?.name ?? e)(e.serviceId),
				status: e.status,
				joinedAt: e.joinedAt,
				notifiedAt: e.notifiedAt,
				startedAt: e.startedAt,
				position: s.get(e.id)?.position ?? null,
				waitMin: s.get(e.id)?.waitMin ?? null,
				waitedMin: Math.round((t - e.joinedAt) / K),
				phoneHint: e.phone ? `••${e.phone.slice(-2)}` : null,
				smsConsent: e.smsConsent,
				lateCount: e.lateCount,
				version: e.version,
				overdue: e.status === "notified" && !!e.notifiedAt && t > e.notifiedAt + n.arriveWithinMin * K
			})).sort((e, t) => (e.position ?? 0) - (t.position ?? 0) || (e.startedAt ?? 0) - (t.startedAt ?? 0)),
			today: {
				served: c.length,
				noShows: a.filter((e) => e.status === "no_show").length,
				left: a.filter((e) => e.status === "left").length,
				avgWaitMin: c.length ? Math.round(c.reduce((e, t) => e + (t.startedAt - t.joinedAt), 0) / c.length / K) : null,
				avgServiceMin: Object.fromEntries(o.map((e) => [e.serviceId, Math.round(e.avgMinutes * 10) / 10]))
			},
			outbox: l.map((e) => ({
				ticketCode: u.get(e.ticketId) ?? "",
				to: `••${e.to.slice(-2)}`,
				body: e.body,
				createdAt: e.createdAt
			}))
		};
	}
	async transition(e, t, n, r, i, a) {
		let { id: o } = await this.location(e);
		return this.change(o, async (e, o) => {
			let s = await e.getTicket(t);
			if (!s || s.locationId !== o.id) throw new G("NOT_FOUND", "Ticket not found");
			if (s.version !== n) throw new G("CONFLICT", `${s.code} was just changed by someone else`);
			if (!r.includes(s.status)) throw new G("BAD_REQUEST", `${s.code} is ${s.status.replace("_", " ")}`);
			let c = await e.updateTicket(s.id, n, await i(s, o, e));
			if (!c) throw new G("CONFLICT", `${s.code} was just changed by someone else`);
			return await a?.(c, o, e), c.version;
		});
	}
	async notify(e, t, n, r) {
		return this.transition(e, t, n, ["waiting"], () => ({
			status: "notified",
			notifiedAt: r
		}), async (e, t, n) => {
			e.smsConsent && e.phone && await n.addOutbox({
				id: U(),
				ticketId: e.id,
				channel: "sms",
				to: e.phone,
				createdAt: r,
				body: `${t.name}: ${e.name}, you're next (${e.code}). Please come in within ${t.arriveWithinMin} minutes.`
			});
		});
	}
	async start(e, t, n, r) {
		return this.transition(e, t, n, ["waiting", "notified"], async (e, t, n) => {
			if ((await n.listTickets(t.id, ["serving"])).length >= t.staffOnDuty) throw new G("BAD_REQUEST", `All ${t.staffOnDuty} staff are busy; finish someone or add staff first`);
			return {
				status: "serving",
				startedAt: r
			};
		});
	}
	async finish(e, t, n, r) {
		return this.transition(e, t, n, ["serving"], () => ({
			status: "done",
			finishedAt: r,
			phone: null
		}), async (e, t, n) => {
			let i = t.services.find((t) => t.id === e.serviceId);
			if (!i || !e.startedAt) return;
			let a = (await n.getStats(t.id)).find((e) => e.serviceId === i.id), o = (r - e.startedAt) / K / (1 + .25 * (e.partySize - 1));
			await n.saveStat({
				locationId: t.id,
				serviceId: i.id,
				...cv(a, i.minutes, o)
			});
		});
	}
	async noShow(e, t, n, r) {
		return this.transition(e, t, n, ["notified"], (e, t) => {
			let n = Math.ceil(((e.notifiedAt ?? 0) + t.arriveWithinMin * K - r) / K);
			if (n > 0) throw new G("BAD_REQUEST", `${e.code} was told ${t.arriveWithinMin} minutes and still has ${n}`);
			return {
				status: "no_show",
				finishedAt: r,
				phone: null
			};
		});
	}
	async setStaff(e, t) {
		let { id: n } = await this.location(e);
		await this.change(n, (e, n) => e.saveLocation({
			...n,
			staffOnDuty: Math.max(1, Math.min(t, 20))
		}));
	}
	async setOpen(e, t) {
		let { id: n } = await this.location(e);
		await this.change(n, (e, n) => e.saveLocation({
			...n,
			open: t
		}));
	}
	async closeForgotten(e) {
		let t = await this.repo.listForgotten(e - ty);
		for (let { id: n, locationId: r } of t) await this.change(r, async (t) => {
			let r = await t.getTicket(n);
			r && ev.includes(r.status) && await t.updateTicket(r.id, r.version, {
				status: r.status === "serving" ? "done" : "left",
				finishedAt: e,
				phone: null
			});
		});
		return t.length;
	}
}, 
// ../../packages/core/dist/router.js
q = r.context().create({ allowOutsideOfServer: !0 }), ay = {
	NOT_FOUND: "NOT_FOUND",
	CONFLICT: "CONFLICT",
	BAD_REQUEST: "BAD_REQUEST",
	CLOSED: "PRECONDITION_FAILED",
	TOO_MANY_REQUESTS: "TOO_MANY_REQUESTS",
	UNAUTHORIZED: "UNAUTHORIZED"
}, oy = q.middleware(async ({ next: e }) => {
	let t = await e();
	if (!t.ok && t.error.cause instanceof G) {
		let e = t.error.cause;
		throw new p({
			code: ay[e.code],
			message: e.message,
			cause: e
		});
	}
	return t;
}), J = q.procedure.use(oy), Y = J.use(async ({ ctx: e, next: t, getRawInput: n }) => {
	let r = await n();
	if (!e.staff) throw new p({
		code: "UNAUTHORIZED",
		message: "Sign in as staff"
	});
	if (r?.slug && r.slug !== e.staff.slug) throw new p({
		code: "FORBIDDEN",
		message: "Not your location"
	});
	return t({ ctx: {
		...e,
		staff: e.staff
	} });
}), X = h1({ slug: B().min(1) });
async function* sy(e, t, n, r) {
	let i = null, a = !0, o = e.events.on(t, () => {
		a = !0, i?.();
	}), s = setInterval(() => {
		a = !0, i?.();
	}, 3e4), c = () => i?.();
	r?.addEventListener("abort", c);
	let l = "";
	try {
		for (; !r?.aborted;) if (a) {
			a = !1;
			let e = await n(), t = JSON.stringify(e);
			t !== l && (l = t, yield e);
		} else await new Promise((e) => i = e), i = null;
	} finally {
		o(), clearInterval(s), r?.removeEventListener("abort", c);
	}
}
var cy = q.router({
	location: q.router({ get: J.input(X).query(({ ctx: e, input: t }) => e.queue.publicLocation(t.slug, e.now())) }),
	queue: q.router({ join: J.input(tv).mutation(({ ctx: e, input: t }) => e.queue.join(t, e.deviceKey, e.now())) }),
	ticket: q.router({
		status: J.input(nv).query(({ ctx: e, input: t }) => e.queue.status(t.ticketId, t.secret, e.now())),
		runLate: J.input(nv).mutation(({ ctx: e, input: t }) => e.queue.runLate(t.ticketId, t.secret, e.now())),
		leave: J.input(nv).mutation(({ ctx: e, input: t }) => e.queue.leave(t.ticketId, t.secret, e.now())),
		watch: J.input(nv).subscription(async function* ({ ctx: e, input: t, signal: n }) {
			await e.queue.status(t.ticketId, t.secret, e.now());
			let r = await e.queue.locationIdOf(t.ticketId);
			yield* sy(e.queue, r, () => e.queue.status(t.ticketId, t.secret, e.now()), n);
		})
	}),
	staff: q.router({
		login: J.input(h1({
			slug: B().min(1).max(60),
			name: B().trim().min(1).max(30),
			pin: B().min(4).max(12)
		})).mutation(async ({ ctx: e, input: t }) => {
			if (e.queue.pinPaused(t.slug, e.deviceKey, e.now())) throw new p({
				code: "TOO_MANY_REQUESTS",
				message: "Too many wrong PINs; wait a few minutes and try again"
			});
			if (!gv(Object.hasOwn(e.staffPinHashes, t.slug) ? e.staffPinHashes[t.slug] : "", await W(`${t.slug}:${t.pin}`))) throw e.queue.wrongPin(t.slug, e.deviceKey, e.now()), new p({
				code: "UNAUTHORIZED",
				message: "Wrong location or PIN"
			});
			let n = e.now() + 432e5;
			return {
				token: await mv({
					slug: t.slug,
					name: t.name,
					exp: n
				}, e.staffSecret),
				exp: n
			};
		}),
		board: Y.input(X).query(({ ctx: e, input: t }) => e.queue.board(t.slug, e.now())),
		watch: Y.input(X).subscription(async function* ({ ctx: e, input: t, signal: n }) {
			let r = await e.queue.location(t.slug);
			yield* sy(e.queue, r.id, () => (function(e) {
				if (e.staff.exp <= e.now()) throw new p({
					code: "UNAUTHORIZED",
					message: "Sign in as staff"
				});
			}(e), e.queue.board(t.slug, e.now())), n);
		}),
		notify: Y.input(rv.extend(X.shape)).mutation(({ ctx: e, input: t }) => e.queue.notify(t.slug, t.ticketId, t.version, e.now())),
		start: Y.input(rv.extend(X.shape)).mutation(({ ctx: e, input: t }) => e.queue.start(t.slug, t.ticketId, t.version, e.now())),
		finish: Y.input(rv.extend(X.shape)).mutation(({ ctx: e, input: t }) => e.queue.finish(t.slug, t.ticketId, t.version, e.now())),
		noShow: Y.input(rv.extend(X.shape)).mutation(({ ctx: e, input: t }) => e.queue.noShow(t.slug, t.ticketId, t.version, e.now())),
		setStaff: Y.input(X.extend({ staffOnDuty: a1().int().min(1).max(20) })).mutation(({ ctx: e, input: t }) => e.queue.setStaff(t.slug, t.staffOnDuty)),
		setOpen: Y.input(X.extend({ open: l1() })).mutation(({ ctx: e, input: t }) => e.queue.setOpen(t.slug, t.open))
	})
});
q.createCallerFactory(cy);
// ../../packages/core/dist/seed.js
var Z = {
	id: "loc_harbour",
	slug: "harbour-street",
	name: "Harbour Street Barbers",
	timezone: "Europe/Lisbon",
	staffOnDuty: 2,
	open: !0,
	arriveWithinMin: 10,
	services: [
		{
			id: "cut",
			name: "Haircut",
			minutes: 30
		},
		{
			id: "beard",
			name: "Beard trim",
			minutes: 15
		},
		{
			id: "kids",
			name: "Kids' cut",
			minutes: 20
		}
	]
}, ly = "2468";
async function uy(e, t) {
	return W(`${e}:${t}`);
}
// ../../packages/demo/src/index.ts
var Q = "waitwell-demo-v3", dy = "demo-only-staff-secret", $ = 6e4, fy = 5 * $, py = 240 * $, my = Z.timezone, hy = [
	"joinedAt",
	"notifiedAt",
	"startedAt",
	"finishedAt",
	"queueKey"
], gy = class extends uv {
	channel = new BroadcastChannel(Q);
	onRemoteChange = () => {};
	constructor() {
		super(), this.resume(), this.load(), this.channel.onmessage = () => {
			this.load(), this.onRemoteChange();
		};
		let e = 0, t = () => {
			document.hidden || Date.now() - e < 5e3 || (e = Date.now(), this.resume() && (this.load(), this.channel.postMessage("changed"), this.onRemoteChange()));
		};
		for (let e of [
			"pointermove",
			"pointerdown",
			"keydown",
			"scroll"
		]) addEventListener(e, t, { passive: !0 });
		document.addEventListener("visibilitychange", t);
	}
	resume() {
		let e = localStorage.getItem(Q);
		if (!e) return !1;
		let t = Date.now(), n = JSON.parse(e), r = t - (n.seenAt ?? n.savedAt);
		n.seenAt = t;
		let i = av(t, my) !== av(t - r, my);
		if (!(r < py) || i && r > fy) return localStorage.removeItem(Q), !1;
		if (r > fy) {
			for (let [, e] of n.tickets) for (let t of hy) e[t] && (e[t] += r);
			for (let e of n.outbox) e.createdAt += r;
		}
		return localStorage.setItem(Q, JSON.stringify(n)), r > fy;
	}
	load() {
		let e = localStorage.getItem(Q);
		if (!e) return;
		let t = JSON.parse(e);
		this.locations = new Map(t.locations), this.tickets = new Map(t.tickets), this.stats = new Map(t.stats), this.outbox = t.outbox, this.counters = new Map(t.counters);
	}
	save() {
		localStorage.setItem(Q, JSON.stringify({
			seenAt: Date.now(),
			locations: [...this.locations],
			tickets: [...this.tickets],
			stats: [...this.stats],
			outbox: this.outbox,
			counters: [...this.counters]
		})), this.channel.postMessage("changed");
	}
	exclusive(e, t) {
		let n = () => super.exclusive(e, t);
		return navigator.locks ? navigator.locks.request(Q, n) : n();
	}
	async getTicket(e) {
		return this.load(), super.getTicket(e);
	}
	async getLocation(e) {
		return this.load(), super.getLocation(e);
	}
	async insertTicket(e) {
		this.load(), await super.insertTicket(e), this.save();
	}
	async updateTicket(e, t, n) {
		this.load();
		let r = await super.updateTicket(e, t, n);
		return this.save(), r;
	}
	async nextCode(e, t) {
		this.load();
		let n = await super.nextCode(e, t);
		return this.save(), n;
	}
	async saveStat(e) {
		this.load(), await super.saveStat(e), this.save();
	}
	async addOutbox(e) {
		this.load(), await super.addOutbox(e), this.save();
	}
	async saveLocation(e) {
		this.load(), await super.saveLocation(e), this.save();
	}
}, _y = [
	"Marta",
	"Tomás",
	"Inês",
	"Duarte",
	"Leonor",
	"Rafael",
	"Beatriz",
	"Gonçalo",
	"Carolina",
	"Afonso",
	"Sofia",
	"Miguel"
];
async function e2(e, t) {
	let n = Date.now();
	await e.saveLocation(structuredClone(Z));
	let r = [
		[
			"Marta",
			"cut",
			22,
			"serving",
			!1
		],
		[
			"Tomás",
			"beard",
			9,
			"serving",
			!1
		],
		[
			"Inês",
			"cut",
			14,
			"waiting",
			!0
		],
		[
			"Duarte",
			"kids",
			11,
			"waiting",
			!1
		],
		[
			"Leonor",
			"cut",
			6,
			"waiting",
			!0
		],
		[
			"Rafael",
			"beard",
			2,
			"waiting",
			!1
		]
	], i = [
		[
			"Beatriz",
			"cut",
			205,
			12,
			31,
			"done"
		],
		[
			"Gonçalo",
			"beard",
			190,
			18,
			14,
			"done"
		],
		[
			"Carolina",
			"kids",
			168,
			15,
			22,
			"done"
		],
		[
			"Afonso",
			"cut",
			150,
			21,
			29,
			"done"
		],
		[
			"Sofia",
			"cut",
			128,
			0,
			0,
			"no_show"
		],
		[
			"Miguel",
			"beard",
			112,
			19,
			16,
			"done"
		],
		[
			"João",
			"cut",
			96,
			24,
			30,
			"done"
		],
		[
			"Pedro",
			"kids",
			74,
			20,
			20,
			"done"
		]
	], a = ov(n, my), o = 0;
	for (let [t, r, s, c, l, u] of i) {
		let i = n - s * $;
		if (i < a) continue;
		o++;
		let d = `demo-secret-e${o}-xxxxxxxxxxx`;
		await e.insertTicket({
			id: U(),
			locationId: Z.id,
			code: `A${o}`,
			name: t,
			partySize: 1,
			serviceId: r,
			phone: null,
			smsConsent: !1,
			status: u,
			joinedAt: i,
			notifiedAt: u === "no_show" ? i + 20 * $ : null,
			startedAt: u === "done" ? i + c * $ : null,
			finishedAt: u === "done" ? i + (c + l) * $ : i + 30 * $,
			queueKey: i,
			lateCount: 0,
			secretHash: await W(d),
			idempotencyKey: `seed-e${o}`,
			version: 1
		});
	}
	for (let [t, [i, a, s, c, l]] of r.entries()) {
		let r = `demo-secret-${t}-xxxxxxxxxxxx`;
		await e.insertTicket({
			id: U(),
			locationId: Z.id,
			code: `A${o + t + 1}`,
			name: i,
			partySize: 1,
			serviceId: a,
			phone: l ? `+44 7700 9004${t}${t}` : null,
			smsConsent: l,
			status: c,
			joinedAt: n - s * $ - 15 * $,
			notifiedAt: null,
			startedAt: c === "serving" ? n - s * $ : null,
			finishedAt: null,
			queueKey: n - s * $ - 15 * $,
			lateCount: 0,
			secretHash: await W(r),
			idempotencyKey: `seed-${t}`,
			version: 1
		});
	}
	e.counters.set(`${Z.id}:${av(n, my)}`, o + r.length), e.save();
}
var t2 = null;
function n2() {
	return t2 ??= (async () => {
		let e = new gy(), t = new iy(e);
		e.onRemoteChange = () => t.events.emit(Z.id), await e.getLocation(Z.slug) || await e2(e, t);
		let n = { [Z.slug]: await uy(Z.slug, ly) };
		return {
			link: ne({
				router: cy,
				createContext: async () => {
					let e = sessionStorage.getItem("waitwell-staff-token"), r = e ? await hv(e, dy, Date.now()) : null;
					return {
						queue: t,
						now: Date.now,
						deviceKey: `demo-${Math.random()}`,
						staff: r,
						staffSecret: dy,
						staffPinHashes: n
					};
				}
			}),
			pin: ly,
			async walkIn() {
				let e = _y[Math.floor(Math.random() * _y.length)], n = [
					"cut",
					"cut",
					"beard",
					"kids"
				][Math.floor(Math.random() * 4)];
				await t.join({
					slug: Z.slug,
					name: e,
					serviceId: n,
					partySize: 1,
					smsConsent: !1,
					idempotencyKey: U()
				}, `walkin-${U()}`, Date.now());
			},
			async reset() {
				localStorage.removeItem(Q), e.locations.clear(), e.tickets.clear(), e.stats.clear(), e.outbox = [], e.counters.clear(), await e2(e, t), t.events.emit(Z.id);
			}
		};
	})();
}
export { n2 as demo };
