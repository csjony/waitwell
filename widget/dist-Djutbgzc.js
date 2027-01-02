/* istanbul ignore file -- @preserve */
// ../../node_modules/@trpc/client/dist/objectSpread2-pyA4QVO4.mjs
function p(e) {
	"@babel/helpers - typeof";
	return p = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, p(e);
}
function w(e, t, n) {
	return (t = function(e) {
		var t = function(e, t) {
			if (p(e) != "object" || !e) return e;
			var n;
			if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
				var r = n.call(e, t);
				if (p(r) != "object") return r;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		}(e, "string");
		return p(t) == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function nt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function j(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? nt(Object(n), !0).forEach(function(t) {
			w(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nt(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
// ../../node_modules/@trpc/server/dist/observable-C-sE9vd3.mjs
function i(e) {
	return typeof e == "object" && !!e && "subscribe" in e;
}
function a(e) {
	let t = {
		subscribe(t) {
			let n = null, r = !1, i = !1, a = !1, o = !0, s = null;
			function c(e) {
				try {
					e();
				} catch (e) {
					if (!o) throw e;
					s ??= { cause: e };
				} finally {
					l();
				}
			}
			function l() {
				n === null ? a = !0 : i || (i = !0, typeof n == "function" ? n() : n && n.unsubscribe());
			}
			if (n = e({
				next(e) {
					var n;
					r || (n = t.next) == null || n.call(t, e);
				},
				error(e) {
					r || (r = !0, c(() => t.error?.call(t, e)));
				},
				complete() {
					r || (r = !0, c(() => t.complete?.call(t)));
				}
			}), o = !1, a && l(), s) throw s.cause;
			return { unsubscribe: l };
		},
		pipe(...e) {
			return e.reduce(o, t);
		}
	};
	return t;
}
function o(e, t) {
	return t(e);
}
function s(e) {
	let t = new AbortController();
	return new Promise((n, r) => {
		let i = !1;
		function a() {
			i || (i = !0, o.unsubscribe());
		}
		t.signal.addEventListener("abort", () => {
			r(t.signal.reason);
		});
		let o = e.subscribe({
			next(e) {
				i = !0, n(e), a();
			},
			error(e) {
				r(e);
			},
			complete() {
				t.abort(), a();
			}
		});
	});
}
function c(e, t) {
	let n = [], r = [], i = null, a = !1, o = null;
	function s() {
		if (a) return null;
		a = !0, t.removeEventListener("abort", u);
		try {
			return o?.unsubscribe(), null;
		} catch (e) {
			return { cause: e };
		}
	}
	function c() {
		let e = i ? r.shift() : void 0;
		if (i && e) {
			let { cause: t } = i;
			i = null, e.reject(t);
		}
		for (let e of r.splice(0)) e.resolve({
			value: void 0,
			done: !0
		});
	}
	function l() {
		let e = s();
		if (c(), e) throw e.cause;
	}
	function u() {
		let e = s();
		e && (i = e), c();
	}
	o = e.subscribe({
		next(e) {
			if (a) return;
			let t = r.shift();
			t ? t.resolve({
				value: e,
				done: !1
			}) : n.push(e);
		},
		error(e) {
			a || (i = { cause: e }, l());
		},
		complete: l
	}), a ? o.unsubscribe() : t.aborted ? u() : t.addEventListener("abort", u, { once: !0 });
	let d = {
		[Symbol.asyncIterator]() {
			return d;
		},
		async next() {
			if (n.length > 0) return {
				value: n.shift(),
				done: !1
			};
			if (i) {
				let { cause: e } = i;
				throw i = null, e;
			}
			return a ? {
				value: void 0,
				done: !0
			} : new Promise((e, t) => {
				r.push({
					resolve: e,
					reject: t
				});
			});
		},
		async return() {
			return n.length = 0, i = null, l(), {
				value: void 0,
				done: !0
			};
		}
	};
	return d;
}
function l(e) {
	try {
		e();
	} catch (e) {
		setTimeout(() => {
			throw e;
		});
	}
}
function u(e) {
	let t = e, n = /* @__PURE__ */ new Set(), r = (e) => {
		t !== void 0 && e.next(t), n.add(e);
	}, i = (e) => {
		n.delete(e);
	}, o = a((e) => (r(e), () => {
		i(e);
	}));
	return o.next = (e) => {
		if (t !== e) {
			t = e;
			for (let t of [...n]) n.has(t) && l(() => t.next(e));
		}
	}, o.get = () => t, o;
}
// ../../node_modules/@trpc/client/dist/splitLink-C8U8vvLl.mjs
function d(e) {
	return a((t) => {
		function n(t = 0, r = e.op) {
			let i = e.links[t];
			if (!i) throw Error("No more links to execute - did you forget to add an ending link?");
			return i({
				op: r,
				next(e) {
					return n(t + 1, e);
				}
			});
		}
		return n().subscribe(t);
	});
}
function f(e) {
	return Array.isArray(e) ? e : [e];
}
function e(e) {
	return (t) => {
		let n = f(e.true).map((e) => e(t)), r = f(e.false).map((e) => e(t));
		return (t) => a((i) => {
			let a = e.context ? j(j({}, t.op), {}, { context: function(e, t) {
				let n = j(j({}, e), t);
				for (let t of Reflect.ownKeys(e)) n[t] === void 0 && (n[t] = e[t]);
				return n;
			}(e.context, t.op.context) }) : t.op;
			return d({
				op: a,
				links: e.condition(a) ? n : r
			}).subscribe(i);
		});
	};
}
// ../../node_modules/@trpc/server/dist/codes-BCsCCyMj.mjs
function m(e, ...t) {
	let n = Object.assign(_(), e);
	for (let e of t) for (let t in e) {
		if (t in n && n[t] !== e[t]) throw Error(`Duplicate key ${t}`);
		n[t] = e[t];
	}
	return n;
}
function h(e) {
	return !!e && !Array.isArray(e) && typeof e == "object";
}
function g(e) {
	return typeof e == "function";
}
function _() {
	return Object.create(null);
}
var ee = typeof Symbol == "function" && !!Symbol.asyncIterator;
function v(e) {
	return ee && h(e) && Symbol.asyncIterator in e;
}
var y = (e) => e();
function te() {}
var b = {
	PARSE_ERROR: -32700,
	BAD_REQUEST: -32600,
	INTERNAL_SERVER_ERROR: -32603,
	NOT_IMPLEMENTED: -32603,
	BAD_GATEWAY: -32603,
	SERVICE_UNAVAILABLE: -32603,
	GATEWAY_TIMEOUT: -32603,
	UNAUTHORIZED: -32001,
	PAYMENT_REQUIRED: -32002,
	FORBIDDEN: -32003,
	NOT_FOUND: -32004,
	METHOD_NOT_SUPPORTED: -32005,
	TIMEOUT: -32008,
	CONFLICT: -32009,
	PRECONDITION_FAILED: -32012,
	PAYLOAD_TOO_LARGE: -32013,
	UNSUPPORTED_MEDIA_TYPE: -32015,
	UNPROCESSABLE_CONTENT: -32022,
	PRECONDITION_REQUIRED: -32028,
	TOO_MANY_REQUESTS: -32029,
	CLIENT_CLOSED_REQUEST: -32099
}, ne = [
	b.BAD_GATEWAY,
	b.SERVICE_UNAVAILABLE,
	b.GATEWAY_TIMEOUT,
	b.INTERNAL_SERVER_ERROR
], 
// ../../node_modules/@trpc/server/dist/getErrorShape-CVrl8_-w.mjs
re = () => {}, ie = (e) => {
	Object.freeze && Object.freeze(e);
};
function ae(e, t, n) {
	let r = t.join(".");
	return n[r] ?? (n[r] = new Proxy(re, {
		get(r, i) {
			if (typeof i == "string" && i !== "then") return ae(e, [...t, i], n);
		},
		apply(n, r, i) {
			let a = t[t.length - 1];
			if (a === "valueOf" || a === "toString" || a === "toJSON") return `tRPC.proxy(${t.slice(0, -1).join(".")})`;
			let o = {
				args: i,
				path: t
			};
			return a === "call" ? o = {
				args: i.length >= 2 ? [i[1]] : [],
				path: t.slice(0, -1)
			} : a === "apply" && (o = {
				args: i.length >= 2 ? i[1] : [],
				path: t.slice(0, -1)
			}), ie(o.args), ie(o.path), e(o);
		}
	})), n[r];
}
var oe = (e) => ae(e, [], _()), se = (e) => new Proxy(re, { get(t, n) {
	if (n !== "then") return e(n);
} }), ce = {
	PARSE_ERROR: 400,
	BAD_REQUEST: 400,
	UNAUTHORIZED: 401,
	PAYMENT_REQUIRED: 402,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	METHOD_NOT_SUPPORTED: 405,
	TIMEOUT: 408,
	CONFLICT: 409,
	PRECONDITION_FAILED: 412,
	PAYLOAD_TOO_LARGE: 413,
	UNSUPPORTED_MEDIA_TYPE: 415,
	UNPROCESSABLE_CONTENT: 422,
	PRECONDITION_REQUIRED: 428,
	TOO_MANY_REQUESTS: 429,
	CLIENT_CLOSED_REQUEST: 499,
	INTERNAL_SERVER_ERROR: 500,
	NOT_IMPLEMENTED: 501,
	BAD_GATEWAY: 502,
	SERVICE_UNAVAILABLE: 503,
	GATEWAY_TIMEOUT: 504
}, x = ({ shape: e }) => e;
function S(e) {
	let t = {
		message: e.error.message,
		code: b[e.error.code],
		data: {
			code: e.error.code,
			httpStatus: function(e) {
				return function(e) {
					return ce[e] ?? 500;
				}(e.code);
			}(e.error)
		}
	};
	return e.isDev && typeof e.error.stack == "string" && (t.data.stack = e.error.stack), typeof e.path == "string" && (t.data.path = e.path), t;
}
var C = Symbol("trpc_formattedErrorShape");
function t(e, t) {
	Object.defineProperty(e, C, {
		value: t,
		enumerable: !1,
		configurable: !0,
		writable: !0
	});
}
function le(e) {
	return C in e;
}
function T(e) {
	"@babel/helpers - typeof";
	return T = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, T(e);
}
function E(e, t, n) {
	return (t = function(e) {
		var t = function(e, t) {
			if (T(e) != "object" || !e) return e;
			var n;
			if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
				var r = n.call(e, t);
				if (T(r) != "object") return r;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		}(e, "string");
		return T(t) == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ue(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function D(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ue(Object(n), !0).forEach(function(t) {
			E(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ue(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function de(e) {
	let { path: t, error: n, config: r } = e, i = function(e) {
		if (le(e)) return e[C];
	}(n);
	if (i !== void 0) return i;
	let a = S({
		error: n,
		path: t,
		isDev: r.isDev
	});
	return r.errorFormatter(D(D({}, e), {}, { shape: a }));
}
// ../../node_modules/@trpc/server/dist/asyncGeneratorDelegate-BPhg2_Lq.mjs
var et = class extends Error {
	constructor(e) {
		super(function(e) {
			if ("message" in e) return String(e.message);
		}(e)), Object.assign(this, e), tt(e) && (typeof e.name == "string" && (this.name = e.name), typeof e.stack == "string" && (this.stack = e.stack));
	}
};
function tt(e) {
	return e instanceof Error || Object.prototype.toString.call(e) === "[object Error]";
}
function O(e) {
	if (e instanceof k || e instanceof Error && e.name === "TRPCError") return e;
	let t = new k({
		code: "INTERNAL_SERVER_ERROR",
		cause: e
	});
	return tt(e) && e.stack && (t.stack = e.stack), t;
}
var k = class extends Error {
	constructor(e) {
		let t = function(e) {
			if (e instanceof Error) return e;
			let t = typeof e;
			if (t !== "undefined" && t !== "function" && e !== null) {
				if (t !== "object") return Error(String(e));
				if (h(e)) return new et(e);
			}
		}(e.cause), n = e.message ?? t?.message ?? e.code;
		super(n, { cause: t }), E(this, "cause", void 0), E(this, "code", void 0), this.code = e.code, this.name = "TRPCError", this.cause ??= t;
	}
};
function n(e) {
	return "input" in e ? e : {
		input: e,
		output: e
	};
}
var A = {
	input: {
		serialize: (e) => e,
		deserialize: (e) => e
	},
	output: {
		serialize: (e) => e,
		deserialize: (e) => e
	}
};
function rt(e, t) {
	if ("error" in e) {
		let n = t.deserialize(e.error);
		return {
			ok: !1,
			error: D(D({}, e), {}, { error: n })
		};
	}
	return {
		ok: !0,
		result: D(D({}, e.result), (!e.result.type || e.result.type === "data") && {
			type: "data",
			data: t.deserialize(e.result.data)
		})
	};
}
var it = class extends Error {
	constructor() {
		super("Unable to transform response from server");
	}
};
function r(e, t) {
	let n;
	try {
		n = rt(e, t);
	} catch {
		throw new it();
	}
	if (!n.ok && (!h(n.error.error) || typeof n.error.error.code != "number") || n.ok && !h(n.result)) throw new it();
	return n;
}
var at = "lazyMarker";
function ot(e) {
	return typeof e == "function" && at in e;
}
function st(e) {
	return h(e) && h(e._def) && "router" in e._def;
}
var ct = {
	_ctx: null,
	_errorShape: null,
	_meta: null,
	queries: {},
	mutations: {},
	subscriptions: {},
	errorFormatter: x,
	transformer: A
}, lt = [
	"then",
	"call",
	"apply"
];
function M(e) {
	let t = Object.assign(_(), e._def.record);
	for (let n of Object.values(e._def.lazy)) {
		let e = t;
		for (let t of n.path) e = e[t] = Object.assign(_(), e[t]);
		e[n.key] = n.ref;
	}
	return t;
}
function N(e) {
	return function(t) {
		let n = new Set(Object.keys(t).filter((e) => lt.includes(e)));
		if (n.size > 0) throw Error("Reserved words used in `router({})` call: " + Array.from(n).join(", "));
		let r = _(), i = _();
		function a(e) {
			return {
				ref: e.ref,
				path: e.path,
				key: e.key,
				load: function(e) {
					let t = Symbol(), n = t;
					return () => (n === t && (n = e().catch((e) => {
						throw n = t, e;
					})), n);
				}(async () => {
					let t = await e.ref(), n = [...e.path, e.key], r = n.join(".");
					e.aggregate[e.key] = s(M(t), n), delete i[r];
				})
			};
		}
		let o = e.pathSeparator;
		function s(e, t = []) {
			let n = _();
			for (let [c, l] of Object.entries(e ?? {})) {
				if (o !== "." && c.includes(o)) throw Error(`Key "${[...t, c].join(".")}" contains the pathSeparator ${JSON.stringify(o)}, so its URL would be ambiguous. Rename it or pick another pathSeparator.`);
				if (ot(l)) {
					i[[...t, c].join(".")] = a({
						path: t,
						ref: l,
						key: c,
						aggregate: n
					});
					continue;
				}
				if (st(l)) {
					n[c] = s(M(l), [...t, c]);
					continue;
				}
				if (!P(l)) {
					n[c] = s(l, [...t, c]);
					continue;
				}
				let e = [...t, c].join(".");
				if (r[e]) throw Error(`Duplicate key: ${e}`);
				r[e] = l, n[c] = l;
			}
			return n;
		}
		let c = s(t), l = D(D({
			_config: e,
			router: !0,
			procedures: r,
			lazy: i
		}, ct), {}, { record: c });
		return D(D({}, c), {}, {
			_def: l,
			createCaller: I()({ _def: l })
		});
	};
}
function P(e) {
	return typeof e == "function";
}
async function F(e, t) {
	let { _def: n } = e, r = n.procedures[t];
	for (; !r;) {
		let e = Object.keys(n.lazy).find((e) => t === e || t.startsWith(e + "."));
		if (!e) return null;
		await n.lazy[e].load(), r = n.procedures[t];
	}
	return r;
}
async function ut(e) {
	let { type: t, path: n } = e, r = await F(e.router, n);
	if (!r || !P(r) || r._def.type !== t && !e.allowMethodOverride) throw new k({
		code: "NOT_FOUND",
		message: `No "${t}"-procedure on path "${n}"`
	});
	/* istanbul ignore if -- @preserve */
	if (r._def.type !== t && e.allowMethodOverride && r._def.type === "subscription") throw new k({
		code: "METHOD_NOT_SUPPORTED",
		message: "Method override is not supported for subscriptions"
	});
	return r(e);
}
function I() {
	return function(e) {
		let { _def: t } = e;
		return function(n, r) {
			return oe(async (i) => {
				let { path: a, args: o } = i, s = a.join(".");
				if (a.length === 1 && a[0] === "_def") return t;
				let c = null, l;
				try {
					if (!(c = await F(e, s))) throw new k({
						code: "NOT_FOUND",
						message: `No procedure found on path "${s}"`
					});
					return l = g(n) ? await Promise.resolve(n()) : n, await c({
						path: s,
						getRawInput: async () => o[0],
						ctx: l,
						type: c._def.type,
						signal: r?.signal,
						batchIndex: 0
					});
				} catch (e) {
					var u;
					throw r == null || (u = r.onError) == null || u.call(r, {
						ctx: l,
						error: O(e),
						input: o[0],
						path: s,
						type: c?._def.type ?? "unknown"
					}), e;
				}
			});
		};
	};
}
function dt(...e) {
	let t = m({}, ...[...new Set(e)].map((e) => M(e))), n = e.reduce((e, t) => {
		if (t._def._config.errorFormatter && t._def._config.errorFormatter !== x) {
			if (e !== x && e !== t._def._config.errorFormatter) throw Error("You seem to have several error formatters");
			return t._def._config.errorFormatter;
		}
		return e;
	}, x), r = e.reduce((e, t) => {
		if (t._def._config.transformer && t._def._config.transformer !== A) {
			if (e !== A && e !== t._def._config.transformer) throw Error("You seem to have several transformers");
			return t._def._config.transformer;
		}
		return e;
	}, A), i = e.reduce((e, t) => {
		let n = t._def._config.pathSeparator;
		if (n === ".") return e;
		if (e !== "." && e !== n) throw Error("You seem to have several pathSeparators");
		return n;
	}, ".");
	return N(D(D({}, e[0]?._def._config), {}, {
		errorFormatter: n,
		transformer: r,
		pathSeparator: i,
		isDev: e.every((e) => e._def._config.isDev),
		allowOutsideOfServer: e.every((e) => e._def._config.allowOutsideOfServer),
		isServer: e.every((e) => e._def._config.isServer)
	}))(t);
}
function L(e) {
	return e ?? ".";
}
function R(e, t) {
	this.v = e, this.k = t;
}
function z(e) {
	return function() {
		return new B(e.apply(this, arguments));
	};
}
function B(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof R;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
B.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, B.prototype.next = function(e) {
	return this._invoke("next", e);
}, B.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, B.prototype.return = function(e) {
	return this._invoke("return", e);
};
function en(e) {
	var t, n, r, i = 2;
	for (typeof Symbol < "u" && (n = Symbol.asyncIterator, r = Symbol.iterator); i--;) {
		if (n && (t = e[n]) != null) return t.call(e);
		if (r && (t = e[r]) != null) return new V(t.call(e));
		n = "@@asyncIterator", r = "@@iterator";
	}
	throw TypeError("Object is not async iterable");
}
function V(e) {
	function t(e) {
		if (Object(e) !== e) return Promise.reject(/* @__PURE__ */ TypeError(e + " is not an object."));
		var t = e.done;
		return Promise.resolve(e.value).then(function(e) {
			return {
				value: e,
				done: t
			};
		});
	}
	return V = function(e) {
		this.s = e, this.n = e.next;
	}, V.prototype = {
		s: null,
		n: null,
		next: function() {
			return t(this.n.apply(this.s, arguments));
		},
		return: function(e) {
			var n = this.s.return;
			return n === void 0 ? Promise.resolve({
				value: e,
				done: !0
			}) : t(n.apply(this.s, arguments));
		},
		throw: function(e) {
			var n = this.s.throw;
			return n === void 0 ? Promise.reject(e) : t(n.apply(this.s, arguments));
		}
	}, new V(e);
}
var tn = Symbol();
function nn(e) {
	return Array.isArray(e) && e[2] === tn;
}
function rn(e) {
	var t = {}, n = !1;
	function r(t, r) {
		return n = !0, r = new Promise(function(n) {
			n(e[t](r));
		}), {
			done: !1,
			value: new R(r, 1)
		};
	}
	return t[typeof Symbol < "u" && Symbol.iterator || "@@iterator"] = function() {
		return this;
	}, t.next = function(e) {
		return n ? (n = !1, e) : r("next", e);
	}, typeof e.throw == "function" && (t.throw = function(e) {
		if (n) throw n = !1, e;
		return r("throw", e);
	}), typeof e.return == "function" && (t.return = function(e) {
		return n ? (n = !1, e) : r("return", e);
	}), t;
}
// ../../node_modules/@trpc/server/dist/resolveResponse-CrZL1mtN.mjs
function an(e) {
	return Object.prototype.toString.call(e) === "[object Object]";
}
function H(e) {
	return h(e) && e.name === "AbortError";
}
var on, U = /* @__PURE__ */ new WeakMap(), sn = () => {};
on = Symbol.toStringTag;
var cn = class e {
	constructor(e) {
		E(this, "promise", void 0), E(this, "subscribers", []), E(this, "settlement", null), E(this, on, "Unpromise"), this.promise = typeof e == "function" ? new Promise(e) : e;
		let t = this.promise.then((e) => {
			let { subscribers: t } = this;
			this.subscribers = null, this.settlement = {
				status: "fulfilled",
				value: e
			}, t?.forEach(({ resolve: t }) => {
				t(e);
			});
		});
		"catch" in t && t.catch((e) => {
			let { subscribers: t } = this;
			this.subscribers = null, this.settlement = {
				status: "rejected",
				reason: e
			}, t?.forEach(({ reject: t }) => {
				t(e);
			});
		});
	}
	subscribe() {
		let e, t, { settlement: n } = this;
		if (n === null) {
			if (this.subscribers === null) throw Error("Unpromise settled but still has subscribers");
			let n = function() {
				let e, t;
				return {
					promise: new Promise((n, r) => {
						e = n, t = r;
					}),
					resolve: e,
					reject: t
				};
			}();
			this.subscribers = function(e, t) {
				return [...e, t];
			}(this.subscribers, n), e = n.promise, t = () => {
				this.subscribers !== null && (this.subscribers = function(e, t) {
					let n = e.indexOf(t);
					return n === -1 ? e : [...e.slice(0, n), ...e.slice(n + 1)];
				}(this.subscribers, n));
			};
		} else {
			let { status: r } = n;
			e = r === "fulfilled" ? Promise.resolve(n.value) : Promise.reject(n.reason), t = sn;
		}
		return Object.assign(e, { unsubscribe: t });
	}
	then(e, t) {
		let n = this.subscribe(), { unsubscribe: r } = n;
		return Object.assign(n.then(e, t), { unsubscribe: r });
	}
	catch(e) {
		let t = this.subscribe(), { unsubscribe: n } = t;
		return Object.assign(t.catch(e), { unsubscribe: n });
	}
	finally(e) {
		let t = this.subscribe(), { unsubscribe: n } = t;
		return Object.assign(t.finally(e), { unsubscribe: n });
	}
	static proxy(t) {
		let n = e.getSubscribablePromise(t);
		return n === void 0 ? e.createSubscribablePromise(t) : n;
	}
	static createSubscribablePromise(t) {
		let n = new e(t);
		return U.set(t, n), U.set(n, n), n;
	}
	static getSubscribablePromise(e) {
		return U.get(e);
	}
	static resolve(t) {
		let n = typeof t == "object" && t && "then" in t && typeof t.then == "function" ? t : Promise.resolve(t);
		return e.proxy(n).subscribe();
	}
	static async any(t) {
		let n = (Array.isArray(t) ? t : [...t]).map(e.resolve);
		try {
			return await Promise.any(n);
		} finally {
			n.forEach(({ unsubscribe: e }) => {
				e();
			});
		}
	}
	static async race(t) {
		let n = (Array.isArray(t) ? t : [...t]).map(e.resolve);
		try {
			return await Promise.race(n);
		} finally {
			n.forEach(({ unsubscribe: e }) => {
				e();
			});
		}
	}
	static async raceReferences(e) {
		let t = e.map(ln);
		try {
			return await Promise.race(t);
		} finally {
			for (let e of t) e.unsubscribe();
		}
	}
};
function ln(e) {
	return cn.proxy(e).then(() => [e]);
}
var un, W;
(un = Symbol).dispose ?? (un.dispose = Symbol()), (W = Symbol).asyncDispose ?? (W.asyncDispose = Symbol());
function G(e, t) {
	let n = e, r = n[Symbol.dispose];
	return n[Symbol.dispose] = () => {
		t(), r?.call(n);
	}, n;
}
function dn(e, t) {
	let n = e, r = n[Symbol.asyncDispose];
	return n[Symbol.asyncDispose] = async () => {
		await t(), await r?.call(n);
	}, n;
}
var er = Symbol();
function tr(e) {
	let t = null;
	return G({ start() {
		if (t) throw Error("Timer already started");
		return new Promise((n) => {
			t = setTimeout(() => n(er), e);
		});
	} }, () => {
		t && clearTimeout(t);
	});
}
function nr() {
	var e = typeof SuppressedError == "function" ? SuppressedError : function(e, t) {
		var n = Error();
		return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
	}, t = {}, n = [];
	function r(e, t) {
		if (t != null) {
			if (Object(t) !== t) throw TypeError("using declarations can only be used with objects, functions, null, or undefined.");
			if (e) var r = t[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
			if (r === void 0 && (r = t[Symbol.dispose || Symbol.for("Symbol.dispose")], e)) var i = r;
			if (typeof r != "function") throw TypeError("Object is not disposable.");
			i && (r = function() {
				try {
					i.call(t);
				} catch (e) {
					return Promise.reject(e);
				}
			}), n.push({
				v: t,
				d: r,
				a: e
			});
		} else e && n.push({
			d: t,
			a: e
		});
		return t;
	}
	return {
		e: t,
		u: r.bind(null, !1),
		a: r.bind(null, !0),
		d: function() {
			var r, i = this.e, a = 0;
			function o() {
				for (; r = n.pop();) try {
					if (!r.a && a === 1) return a = 0, n.push(r), Promise.resolve().then(o);
					if (r.d) {
						var e = r.d.call(r.v);
						if (r.a) return a |= 2, Promise.resolve(e).then(o, s);
					} else a |= 1;
				} catch (e) {
					return s(e);
				}
				if (a === 1) return i === t ? Promise.resolve() : Promise.reject(i);
				if (i !== t) throw i;
			}
			function s(n) {
				return i = i === t ? n : new e(n, i), o();
			}
			return o();
		}
	};
}
function rr(e) {
	return new R(e, 0);
}
function ir(e) {
	let t = e[Symbol.asyncIterator]();
	return t[Symbol.asyncDispose] ? t : dn(t, async () => {
		await t.return?.call(t);
	});
}
function ar() {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function or(e) {
	return (h(e) || g(e)) && typeof e?.then == "function" && typeof e?.catch == "function";
}
var sr = "ping", cr = "serialized-error", lr = "connected", ur = "return";
async function dr(e) {
	try {
		var t = nr();
		let n = t.u(tr(e.timeoutMs)), r = await cn.race([e.promise, n.start()]);
		return r === er ? await e.onTimeout() : r;
	} catch (e) {
		t.e = e;
	} finally {
		t.d();
	}
}
b.INTERNAL_SERVER_ERROR;
// ../../node_modules/@trpc/client/dist/TRPCClientError-DE6-fd1n.mjs
function ei(e) {
	return e instanceof K;
}
var K = class e extends Error {
	constructor(t, n) {
		var r, i;
		let a = n?.cause;
		super(t, { cause: a }), w(this, "cause", void 0), w(this, "shape", void 0), w(this, "data", void 0), w(this, "meta", void 0), this.meta = n?.meta, this.cause = a, this.shape = n == null || (r = n.result) == null ? void 0 : r.error, this.data = n == null || (i = n.result) == null ? void 0 : i.error.data, this.name = "TRPCClientError", Object.setPrototypeOf(this, e.prototype);
	}
	static from(t, n = {}) {
		return ei(t) ? (n.meta && (t.meta = j(j({}, t.meta), n.meta)), t) : h(t) && h(t.error) && typeof t.error.code == "number" && typeof t.error.message == "string" ? new e(t.error.message, j(j({}, n), {}, {
			result: t,
			cause: n.cause
		})) : new e(typeof t == "string" ? t : h(t) && typeof t.message == "string" ? t.message : "Unknown error", j(j({}, n), {}, { cause: t }));
	}
};
// ../../node_modules/@trpc/client/dist/unstable-internals.mjs
function q(e) {
	return e ? "input" in e ? e : {
		input: e,
		output: e
	} : {
		input: {
			serialize: (e) => e,
			deserialize: (e) => e
		},
		output: {
			serialize: (e) => e,
			deserialize: (e) => e
		}
	};
}
// ../../node_modules/@trpc/client/dist/httpUtils-Dqou9x1G.mjs
var ti = (e) => typeof e == "function";
function ni(...e) {
	let t = new AbortController(), n = e.length, r = 0, i = () => {
		++r === n && t.abort();
	};
	for (let t of e) t?.aborted ? i() : t?.addEventListener("abort", i, { once: !0 });
	return t.signal;
}
function ri(...e) {
	return ii(...e).signal;
}
function ii(...e) {
	let t = new AbortController(), n = () => {
		for (let t of e) t?.removeEventListener("abort", r);
	}, r = () => {
		n(), t.abort();
	};
	for (let t of e) {
		if (t?.aborted) {
			r();
			break;
		}
		t?.addEventListener("abort", r, { once: !0 });
	}
	return {
		signal: t.signal,
		cleanup: n
	};
}
var ai = class extends Error {
	constructor() {
		let e = "AbortError";
		super(e), this.name = e, this.message = e;
	}
}, J = (e) => {
	var t;
	if (e?.aborted) throw (t = e.throwIfAborted) == null || t.call(e), typeof DOMException < "u" ? new DOMException("AbortError", "AbortError") : new ai();
};
function Y() {
	var e = typeof SuppressedError == "function" ? SuppressedError : function(e, t) {
		var n = Error();
		return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
	}, t = {}, n = [];
	function r(e, t) {
		if (t != null) {
			if (Object(t) !== t) throw TypeError("using declarations can only be used with objects, functions, null, or undefined.");
			if (e) var r = t[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
			if (r === void 0 && (r = t[Symbol.dispose || Symbol.for("Symbol.dispose")], e)) var i = r;
			if (typeof r != "function") throw TypeError("Object is not disposable.");
			i && (r = function() {
				try {
					i.call(t);
				} catch (e) {
					return Promise.reject(e);
				}
			}), n.push({
				v: t,
				d: r,
				a: e
			});
		} else e && n.push({
			d: t,
			a: e
		});
		return t;
	}
	return {
		e: t,
		u: r.bind(null, !1),
		a: r.bind(null, !0),
		d: function() {
			var r, i = this.e, a = 0;
			function o() {
				for (; r = n.pop();) try {
					if (!r.a && a === 1) return a = 0, n.push(r), Promise.resolve().then(o);
					if (r.d) {
						var e = r.d.call(r.v);
						if (r.a) return a |= 2, Promise.resolve(e).then(o, s);
					} else a |= 1;
				} catch (e) {
					return s(e);
				}
				if (a === 1) return i === t ? Promise.resolve() : Promise.reject(i);
				if (i !== t) throw i;
			}
			function s(n) {
				return i = i === t ? n : new e(n, i), o();
			}
			return o();
		}
	};
}
function oi(e) {
	return {
		url: e.url.toString(),
		fetch: e.fetch,
		transformer: q(e.transformer),
		methodOverride: e.methodOverride,
		pathSeparator: L(e.pathSeparator)
	};
}
var si = {
	query: "GET",
	mutation: "POST",
	subscription: "PATCH"
};
function ci(e) {
	return "input" in e ? e.transformer.input.serialize(e.input) : function(e) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			t[n] = r;
		}
		return t;
	}(e.inputs.map((t) => e.transformer.input.serialize(t)));
}
var X = (e) => {
	let t = e.url.split("?"), n = t[0].replace(/\/$/, "") + "/" + function(e, t) {
		return t === "." ? e : e.split(".").join(t);
	}(e.path, e.pathSeparator), r = [];
	if (t[1] && r.push(t[1]), "inputs" in e && r.push("batch=1"), (e.type === "query" || e.type === "subscription") && e.methodOverride !== "POST") {
		let t = ci(e);
		t !== void 0 && r.push(`input=${encodeURIComponent(JSON.stringify(t))}`);
	}
	return r.length && (n += "?" + r.join("&")), n;
}, li = (e) => {
	if (e.type === "query" && e.methodOverride !== "POST") return;
	let t = ci(e);
	return t === void 0 ? void 0 : JSON.stringify(t);
}, ui = (e) => ta(j(j({}, e), {}, {
	contentTypeHeader: "application/json",
	getUrl: X,
	getBody: li
}));
async function di(e) {
	try {
		var t = Y();
		let { signal: n } = e, r = e.headers();
		if (!n || !or(r)) return r;
		let i = ar(), a = () => i.reject(n.reason);
		return n.aborted ? a() : n.addEventListener("abort", a, { once: !0 }), t.u(G({}, () => n.removeEventListener("abort", a))), await Promise.race([i.promise, r]);
	} catch (e) {
		t.e = e;
	} finally {
		t.d();
	}
}
async function ea(e) {
	J(e.signal);
	let t = e.getUrl(e), n = e.getBody(e), r = e.methodOverride ?? si[e.type], i = await (async () => {
		let t = await di(e);
		return Symbol.iterator in t ? Object.fromEntries(t) : Object.fromEntries(Object.entries(t).filter(([, e]) => e !== void 0));
	})(), a = Object.keys(i).some((e) => e.toLowerCase() === "content-type"), o = j(j(j({}, e.contentTypeHeader && r !== "GET" && !a ? { "content-type": e.contentTypeHeader } : {}), e.trpcAcceptHeader ? { [e.trpcAcceptHeaderKey ?? "trpc-accept"]: e.trpcAcceptHeader } : void 0), i);
	return J(e.signal), function(e) {
		if (e) return e;
		if (typeof window < "u" && ti(window.fetch)) return window.fetch.bind(window);
		if (typeof globalThis < "u" && ti(globalThis.fetch)) return globalThis.fetch;
		throw Error("No fetch implementation found");
	}(e.fetch)(t, {
		method: r,
		signal: e.signal,
		body: n,
		headers: o
	});
}
async function ta(e) {
	let t = {}, n = await ea(e);
	t.response = n;
	let r = await n.json();
	return t.responseJSON = r, {
		json: r,
		meta: t
	};
}
// ../../node_modules/@trpc/client/dist/wsLink-C_Zg2yXV.mjs
var Z = (e, ...t) => typeof e == "function" ? e(...t) : e, na = class e extends Error {
	constructor(t) {
		super(t.message, { cause: t.cause }), this.name = "TRPCWebSocketClosedError", Object.setPrototypeOf(this, e.prototype);
	}
};
function ra() {
	let e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
async function ia(e) {
	let t = await Z(e.url);
	return e.connectionParams ? t + `${t.includes("?") ? "&" : "?"}connectionParams=1` : t;
}
async function aa(e, t) {
	let n = {
		method: "connectionParams",
		data: await Z(e)
	};
	return t.encode(n);
}
var oa = /* @__PURE__ */ new WeakMap();
function sa(e, { intervalMs: t, pongTimeoutMs: n }, r) {
	let i, a;
	function o() {
		i = setTimeout(() => {
			(function(e, t) {
				let n = oa.get(e);
				if (!n) {
					let t = [];
					n = t, oa.set(e, t), e.addEventListener("message", ({ data: e }) => {
						var n;
						e === "PONG" && ((n = t.shift()) == null || n());
					});
				}
				n.push(t), e.send("PING");
			})(e, null), a = setTimeout(() => {
				e.readyState === e.OPEN && (e.close(), r());
			}, n);
		}, t);
	}
	e.addEventListener("open", o), e.addEventListener("message", ({ data: e }) => {
		clearTimeout(i), o(), e === "PONG" && (clearTimeout(a), clearTimeout(i), o());
	}), e.addEventListener("close", () => {
		clearTimeout(i), clearTimeout(a);
	});
}
w(class e {
	constructor(t) {
		if (w(this, "id", ++e.connectCount), w(this, "WebSocketPonyfill", void 0), w(this, "urlOptions", void 0), w(this, "keepAliveOpts", void 0), w(this, "encoder", void 0), w(this, "onPongTimeout", void 0), w(this, "wsObservable", u(null)), w(this, "openPromise", null), this.WebSocketPonyfill = t.WebSocketPonyfill ?? WebSocket, !this.WebSocketPonyfill) throw Error("No WebSocket implementation found - you probably don't want to use this on the server, but if you do you need to pass a `WebSocket`-ponyfill");
		this.urlOptions = t.urlOptions, this.keepAliveOpts = t.keepAlive, this.encoder = t.encoder, this.onPongTimeout = t.onPongTimeout;
	}
	get ws() {
		return this.wsObservable.get();
	}
	set ws(e) {
		this.wsObservable.next(e);
	}
	isOpen() {
		return !!this.ws && this.ws.readyState === this.WebSocketPonyfill.OPEN && !this.openPromise;
	}
	isClosed() {
		return !!this.ws && (this.ws.readyState === this.WebSocketPonyfill.CLOSING || this.ws.readyState === this.WebSocketPonyfill.CLOSED);
	}
	async open() {
		if (this.openPromise) return this.openPromise;
		this.id = ++e.connectCount;
		let t = ia(this.urlOptions).then((e) => new this.WebSocketPonyfill(e)).then(async (e) => {
			this.ws = e, e.binaryType = "arraybuffer", e.addEventListener("message", function({ data: e }) {
				e === "PING" && this.send("PONG");
			});
			let n = ra();
			this.keepAliveOpts.enabled && sa(e, this.keepAliveOpts, () => {
				this.openPromise === t && n.reject(new na({ message: "Pong timeout before connectionParams were sent" })), this.onPongTimeout(e);
			}), e.addEventListener("close", () => {
				this.ws === e && (this.ws = null);
			}), await function(e) {
				let { promise: t, resolve: n, reject: r } = ra();
				return e.addEventListener("open", () => {
					e.removeEventListener("error", r), n();
				}), e.addEventListener("error", r), t;
			}(e), this.urlOptions.connectionParams && e.send(await Promise.race([aa(this.urlOptions.connectionParams, this.encoder), n.promise]));
		});
		this.openPromise = t;
		try {
			await t;
		} finally {
			this.openPromise === t && (this.openPromise = null);
		}
	}
	async close() {
		try {
			await this.openPromise;
		} finally {
			var e;
			(e = this.ws) == null || e.close();
		}
	}
}, "connectCount", 0);
// ../../node_modules/@trpc/client/dist/index.mjs
var ca = [
	"onStarted",
	"onData",
	"onError",
	"onStopped",
	"onComplete",
	"onConnectionStateChange"
], la = class {
	constructor(e) {
		w(this, "links", void 0), w(this, "runtime", void 0), w(this, "requestId", void 0), this.requestId = 0, this.runtime = {}, this.links = e.links.map((e) => e(this.runtime));
	}
	$request(e) {
		return d({
			links: this.links,
			op: j(j({}, e), {}, {
				context: e.context ?? {},
				id: ++this.requestId
			})
		}).pipe((e) => {
			let t = 0, n = null, r = !1, i = /* @__PURE__ */ new Set();
			function o(e, t) {
				for (let n of [...e]) e.has(n) && t(n);
			}
			function s(e) {
				let t = n, a = i;
				n = null, i = /* @__PURE__ */ new Set(), r = !1;
				try {
					o(a, e);
				} finally {
					t?.unsubscribe();
				}
			}
			return a((a) => {
				t++;
				let c = i;
				return c.add(a), function() {
					if (n || r) return;
					r = !0;
					let t = !1, a;
					try {
						a = e.subscribe({
							next(e) {
								o(i, (t) => t.next?.call(t, e));
							},
							error(e) {
								t = !0, s((t) => t.error?.call(t, e));
							},
							complete() {
								t = !0, s((e) => e.complete?.call(e));
							}
						});
					} finally {
						r = !1;
					}
					t ? a.unsubscribe() : n = a;
				}(), { unsubscribe() {
					--t === 0 && n && function() {
						let e = n;
						n = null, e?.unsubscribe();
					}(), c.delete(a);
				} };
			});
		});
	}
	async requestAsPromise(e) {
		try {
			return (await s(this.$request(e))).result.data;
		} catch (e) {
			throw K.from(e);
		}
	}
	query(e, t, n) {
		return this.requestAsPromise({
			type: "query",
			path: e,
			input: t,
			context: n?.context,
			signal: n?.signal
		});
	}
	mutation(e, t, n) {
		return this.requestAsPromise({
			type: "mutation",
			path: e,
			input: t,
			context: n?.context,
			signal: n?.signal
		});
	}
	subscription(e, t, n = {}) {
		let r = ca.some((e) => typeof n[e] == "function"), i = this.$request({
			type: "subscription",
			path: e,
			input: t,
			context: n.context,
			signal: n.signal
		});
		if (!r) {
			let e = c(a((e) => i.subscribe({
				next(t) {
					(t.result.type === "data" || t.result.type === void 0) && e.next(t.result.data);
				},
				error: (t) => e.error(t),
				complete: () => e.complete()
			})), n.signal ?? new AbortController().signal), t = !1;
			return e[Symbol.asyncIterator] = () => {
				if (t) throw Error("A subscription can only be iterated once. Call subscribe() again for another loop.");
				return t = !0, e;
			}, e;
		}
		return i.subscribe({
			next(e) {
				switch (e.result.type) {
					case "state":
						var t;
						(t = n.onConnectionStateChange) == null || t.call(n, e.result);
						break;
					case "started":
						var r;
						(r = n.onStarted) == null || r.call(n, { context: e.context });
						break;
					case "stopped":
						var i;
						(i = n.onStopped) == null || i.call(n);
						break;
					case "data":
					case void 0:
						var a;
						(a = n.onData) == null || a.call(n, e.result.data);
				}
			},
			error(e) {
				var t;
				(t = n.onError) == null || t.call(n, e);
			},
			complete() {
				var e;
				(e = n.onComplete) == null || e.call(n);
			}
		});
	}
}, ua = Symbol.for("trpc_untypedClient"), da = {
	query: "query",
	mutate: "mutation",
	subscribe: "subscription"
}, eo = (e) => da[e];
function to(e) {
	return function(e) {
		let t = oe(({ path: t, args: n }) => {
			let r = [...t], i = eo(r.pop()), a = r.join(".");
			return e[i](a, ...n);
		});
		return se((n) => n === ua ? e : t[n]);
	}(new la({ links: [...e.links] }));
}
function no(e, t) {
	return !t || e != null && !function(e) {
		var t, n;
		return an(e) === !1 ? !1 : (t = e.constructor) === void 0 || !(t === null || (n = t.prototype, an(n) === !1) || n.hasOwnProperty("isPrototypeOf") === !1);
	}(e) ? e : j(j({}, e ?? {}), {}, { lastEventId: t });
}
function ro(e) {
	var t, n, r, i = 2;
	for (typeof Symbol < "u" && (n = Symbol.asyncIterator, r = Symbol.iterator); i--;) {
		if (n && (t = e[n]) != null) return t.call(e);
		if (r && (t = e[r]) != null) return new Q(t.call(e));
		n = "@@asyncIterator", r = "@@iterator";
	}
	throw TypeError("Object is not async iterable");
}
function Q(e) {
	function t(e) {
		if (Object(e) !== e) return Promise.reject(/* @__PURE__ */ TypeError(e + " is not an object."));
		var t = e.done;
		return Promise.resolve(e.value).then(function(e) {
			return {
				value: e,
				done: t
			};
		});
	}
	return Q = function(e) {
		this.s = e, this.n = e.next;
	}, Q.prototype = {
		s: null,
		n: null,
		next: function() {
			return t(this.n.apply(this.s, arguments));
		},
		return: function(e) {
			var n = this.s.return;
			return n === void 0 ? Promise.resolve({
				value: e,
				done: !0
			}) : t(n.apply(this.s, arguments));
		},
		throw: function(e) {
			var n = this.s.throw;
			return n === void 0 ? Promise.reject(e) : t(n.apply(this.s, arguments));
		}
	}, new Q(e);
}
async function io(e) {
	let t = await Z(e.url);
	if (e.connectionParams) {
		let n = await Z(e.connectionParams), r = t.includes("?") ? "&" : "?";
		t += r + "connectionParams=" + encodeURIComponent(JSON.stringify(n));
	}
	return t;
}
function ao(e) {
	let t = q(e.transformer), n = L(e.pathSeparator);
	return () => ({ op: r }) => a((i) => {
		let { type: a, path: o, input: s } = r;
		/* istanbul ignore if -- @preserve */
		if (a !== "subscription") throw Error("httpSubscriptionLink only supports subscriptions");
		let c, l = new AbortController(), d = function(e) {
			let { deserialize: t = (e) => e } = e, n = _(), r = e.signal, i = null, a = () => {
				let a = !1, o = te;
				return {
					stream: new ReadableStream({
						async start(s) {
							let c = () => {
								try {
									i?.close(), s.close();
								} catch {}
							};
							if (r.aborted) {
								c();
								return;
							}
							r.addEventListener("abort", c), o = () => r.removeEventListener("abort", c);
							let [l, u] = await Promise.all([e.url(), e.init()]);
							if (a || r.aborted) return;
							let d = i = new e.EventSource(l, u);
							if (r.aborted) {
								d.close();
								return;
							}
							s.enqueue({
								type: "connecting",
								eventSource: i,
								event: null
							});
							let f = (e, t) => {
								d.addEventListener(e, (e) => {
									try {
										t(e);
									} catch (e) {
										d.close(), s.error(e);
									}
								});
							};
							f(lr, (e) => {
								let t = JSON.parse(e.data);
								n = t, s.enqueue({
									type: "connected",
									options: t,
									eventSource: d
								});
							}), f(cr, (e) => {
								s.enqueue({
									type: "serialized-error",
									error: t(JSON.parse(e.data)),
									eventSource: d
								});
							}), d.addEventListener(sr, () => {
								s.enqueue({
									type: "ping",
									eventSource: d
								});
							}), d.addEventListener(ur, () => {
								d.close(), s.close(), i = null;
							}), d.addEventListener("error", (e) => {
								d.readyState === d.CLOSED ? s.error(e) : s.enqueue({
									type: "connecting",
									eventSource: d,
									event: e
								});
							}), f("message", (e) => {
								let n = { data: e.data === "" ? void 0 : t(JSON.parse(e.data)) };
								e.lastEventId && (n.id = e.lastEventId), s.enqueue({
									type: "data",
									data: n,
									eventSource: d
								});
							});
						},
						cancel() {
							a = !0, i?.close(), o();
						}
					}),
					removeAbortListener: () => o()
				};
			}, o = () => {
				let { stream: e, removeAbortListener: t } = a(), n = e.getReader();
				async function r() {
					t(), await n.cancel().catch(() => {}), i = null;
				}
				return dn({
					read() {
						return n.read();
					},
					async recreate() {
						await r(), {stream: e, removeAbortListener: t} = a(), n = e.getReader();
					}
				}, r);
			};
			return y(z(function* () {
				try {
					var e = nr();
					let t = e.a(o());
					for (;;) {
						let e = t.read(), r = n.reconnectAfterInactivityMs;
						r && (e = dr({
							promise: e,
							timeoutMs: r,
							onTimeout: async () => {
								let e = {
									value: {
										type: "timeout",
										ms: r,
										eventSource: i
									},
									done: !1
								};
								return await t.recreate(), e;
							}
						}));
						let a = yield rr(e);
						if (a.done) return a.value;
						yield a.value;
					}
				} catch (t) {
					e.e = t;
				} finally {
					yield rr(e.d());
				}
			}));
		}({
			url: async () => X({
				transformer: t,
				url: await io(e),
				input: no(s, c),
				path: o,
				pathSeparator: n,
				type: a,
				signal: null
			}),
			init: () => Z(e.eventSourceOptions, { op: r }),
			signal: ri(r.signal, l.signal),
			deserialize: (e) => t.output.deserialize(e),
			EventSource: e.EventSource ?? globalThis.EventSource
		}), f = u({
			type: "state",
			state: "connecting",
			error: null
		}), p = f.subscribe({ next(e) {
			i.next({ result: e });
		} });
		return y(async () => {
			var e = !1, t = !1, n;
			try {
				for (var r = ro(d), a; e = !(a = await r.next()).done; e = !1) {
					let e = a.value;
					switch (e.type) {
						case "ping": break;
						case "data":
							let t = e.data, n;
							t.id ? (c = t.id, n = {
								id: t.id,
								data: t
							}) : n = { data: t.data }, i.next({
								result: n,
								context: { eventSource: e.eventSource }
							});
							break;
						case "connected":
							i.next({
								result: { type: "started" },
								context: { eventSource: e.eventSource }
							}), f.next({
								type: "state",
								state: "pending",
								error: null
							});
							break;
						case "serialized-error": {
							let t = K.from({ error: e.error });
							if (ne.includes(e.error.code)) {
								f.next({
									type: "state",
									state: "connecting",
									error: t
								});
								break;
							}
							throw t;
						}
						case "connecting": {
							let t = f.get(), n = e.event && K.from(e.event);
							if (!n && t.state === "connecting") break;
							f.next({
								type: "state",
								state: "connecting",
								error: n
							});
							break;
						}
						case "timeout": f.next({
							type: "state",
							state: "connecting",
							error: new K(`Timeout of ${e.ms}ms reached while waiting for a response`)
						});
					}
				}
			} catch (e) {
				t = !0, n = e;
			} finally {
				try {
					e && r.return != null && await r.return();
				} finally {
					if (t) throw n;
				}
			}
			i.next({ result: { type: "stopped" } }), f.next({
				type: "state",
				state: "idle",
				error: null
			}), i.complete();
		}).catch((e) => {
			i.error(K.from(e));
		}), () => {
			i.complete(), l.abort(), p.unsubscribe();
		};
	});
}
function oo(e, t) {
	this.v = e, this.k = t;
}
function so(e) {
	return new oo(e, 0);
}
function co(e) {
	return function() {
		return new $(e.apply(this, arguments));
	};
}
function $(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof oo;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
$.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, $.prototype.next = function(e) {
	return this._invoke("next", e);
}, $.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, $.prototype.return = function(e) {
	return this._invoke("return", e);
};
var lo = function(e) {
	let t = q(e.transformer), n = (n) => {
		if (e.transformer || n === void 0) return n;
		let r = JSON.stringify(t.input.serialize(n));
		return JSON.parse(t.output.deserialize(r));
	};
	return () => ({ op: t }) => a((r) => {
		let a, o = new AbortController(), s = ri(t.signal, o.signal), l = function(e) {
			return new Promise((t, n) => {
				e.aborted ? n(e.reason) : e.addEventListener("abort", () => {
					n(e.reason);
				}, { once: !0 });
			});
		}(s);
		l.catch(() => {});
		let d = t.input;
		async function f(n) {
			return d = n, J(s), a = await e.createContext({ info: { signal: s } }), J(s), ut({
				router: e.router,
				path: t.path,
				getRawInput: async () => n,
				ctx: a,
				type: t.type,
				signal: s,
				batchIndex: 0
			});
		}
		function p(n) {
			var r;
			H(n) || (r = e.onError) == null || r.call(e, {
				error: O(n),
				type: t.type,
				path: t.path,
				input: d,
				ctx: a
			});
		}
		function m(r) {
			if (ei(r)) return r;
			if (s.aborted && H(r)) return K.from(r);
			let i = O(r), o = de({
				config: e.router._def._config,
				ctx: a,
				error: i,
				input: d,
				path: t.path,
				type: t.type
			});
			return K.from({ error: n(o) }, { cause: r instanceof Error ? r : void 0 });
		}
		return y(async () => {
			switch (t.type) {
				case "query":
				case "mutation": {
					let e = await Promise.race([f(t.input), l]);
					if (!v(e)) {
						r.next({ result: { data: n(e) } }), r.complete();
						break;
					}
					r.next({ result: { data: co(function* () {
						try {
							var t = Y();
							let i = t.a(ir(e));
							t.u(G({}, () => {
								r.complete();
							}));
							try {
								for (;;) {
									let e = yield so(Promise.race([i.next(), l]));
									if (e.done) return n(e.value);
									yield n(e.value);
								}
							} catch (e) {
								throw p(e), m(e);
							}
						} catch (e) {
							t.e = e;
						} finally {
							yield so(t.d());
						}
					})() } });
					break;
				}
				case "subscription": try {
					var e = Y();
					let a = u({
						type: "state",
						state: "connecting",
						error: null
					}), o = a.subscribe({ next(e) {
						r.next({ result: e });
					} }), d;
					e.u(G({}, async () => {
						a.next({
							type: "state",
							state: "idle",
							error: null
						}), o.unsubscribe();
					})), await y(async () => {
						for (;;) try {
							var e = Y();
							let o = await f(no(t.input, d)), u = i(o) ? c(o, s) : o;
							if (!v(u)) throw Error("Expected an async iterable");
							let h = e.a(ir(u));
							for (r.next({ result: { type: "started" } }), a.next({
								type: "state",
								state: "pending",
								error: null
							});;) {
								let e, t;
								try {
									e = await Promise.race([h.next(), l]);
								} catch (e) {
									if (H(e)) return;
									let t = O(e);
									if (!ne.includes(b[t.code])) throw t;
									p(t), a.next({
										type: "state",
										state: "connecting",
										error: m(t)
									});
									break;
								}
								if (e.done) return;
								nn(e.value) ? (d = e.value[0], t = {
									id: e.value[0],
									data: {
										id: e.value[0],
										data: e.value[1]
									}
								}) : t = { data: e.value }, r.next({ result: j(j({}, t), {}, { data: n(t.data) }) });
							}
						} catch (t) {
							e.e = t;
						} finally {
							await e.d();
						}
					}), r.complete();
					break;
				} catch (t) {
					e.e = t;
				} finally {
					e.d();
				}
			}
		}).catch((e) => {
			p(e), r.error(m(e));
		}), () => {
			o.abort();
		};
	});
};
export { m as A, D as C, t as D, le as E, i as M, a as N, v as O, j as P, E as S, S as T, n as _, X as a, L as b, oi as c, rn as d, en as f, A as g, N as h, ni as i, e as j, h as k, K as l, I as m, ao as n, ui as o, z as p, lo as r, ii as s, to as t, k as u, O as v, x as w, r as x, dt as y };
