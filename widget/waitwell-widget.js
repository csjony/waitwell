import { N as le, P as tr, a as l1, c as r, i, j as a, l as o, n as s, o as c, s as l, t as u, x as d } from "./dist-Djutbgzc.js";
var f = 2048, p = 4096, m = 8192, h = 16384, g = 32768, _ = 1 << 25, v = 65536, y = 1 << 17, b = 1 << 19, x = 1 << 28, S = 1 << 21, ee = 1 << 22, C = 1 << 23, w = 1 << 26, te = Symbol("$state"), ne = Symbol("component"), re = Symbol("legacy props"), ie = Symbol("attributes"), ae = Symbol("class"), oe = Symbol("style"), se = Symbol("text"), ce = Symbol("form reset"), e = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), 
// ../../node_modules/svelte/src/constants.js
ue = {}, T = Symbol("uninitialized");
function de(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
// ../../node_modules/svelte/src/internal/client/dom/hydration.js
var E = !1;
function D(e) {
	E = e;
}
var et = !1;
function tt(e) {
	et = e;
}
var O;
function k(e) {
	if (e === null) throw de(), ue;
	return O = e;
}
function nt() {
	return k(/* @__PURE__ */ eg(O));
}
function A(e) {
	if (E) {
		if (/* @__PURE__ */ eg(O) !== null) throw de(), ue;
		O = e;
	}
}
function rt(e = 1) {
	if (E) {
		for (var t = e, n = O; t--;) n = /* @__PURE__ */ eg(n);
		O = n;
	}
}
function it(e = !0) {
	for (var t = 0, n = O;;) {
		if (lg(n) === 8) {
			var r = i_(n) ?? "";
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r.startsWith("[?") || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ eg(n);
		e && r_(n), n = i;
	}
}
function at(e) {
	if (!e || lg(e) !== 8) throw de(), ue;
	return i_(e) ?? "";
}
// ../../node_modules/svelte/src/internal/shared/utils.js
var ot = Array.isArray, st = Array.prototype.indexOf, ct = Array.prototype.includes, lt = Array.from, ut = Object.keys, dt = Object.defineProperty, j = Object.getOwnPropertyDescriptor, en = Object.getOwnPropertyDescriptors, tn = Object.prototype, nn = Array.prototype, rn = Object.getPrototypeOf, an = Object.isExtensible, on = Object.prototype.hasOwnProperty, sn = () => {};
// ../../node_modules/svelte/src/internal/client/error-handling.js
function cn(e) {
	var t = U;
	if (t === null) return e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	ln(e, t);
}
function ln(e, t) {
	if (e === ue) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
// ../../node_modules/svelte/src/internal/shared/errors.js
function un(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
function dn(e) {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function er(e) {
	throw Error("https://svelte.dev/e/hydration_failed");
}
function t(e) {
	throw Error("https://svelte.dev/e/invalid_bundler_config");
}
// ../../node_modules/svelte/src/internal/client/context.js
var M = null;
function nr(e) {
	M = e;
}
function rr(e, t = !1, n) {
	M = {
		p: M,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: U,
		l: null
	};
}
function ir(e) {
	var t = M, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) uc(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, M = t.p, ar(e);
}
function ar(e = {}) {
	return dt(e, ne, { value: !0 }), e;
}
function or() {
	return !0;
}
// ../../node_modules/svelte/src/internal/client/dom/task.js
var sr = [];
function cr() {
	var e = sr;
	sr = [], function(e) {
		for (var t = 0; t < e.length; t++) e[t]();
	}(e);
}
function lr(e) {
	if (sr.length === 0 && !ao) {
		var t = sr;
		queueMicrotask(() => {
			t === sr && cr();
		});
	}
	sr.push(e);
}
function ur() {
	for (; sr.length > 0;) cr();
}
// ../../node_modules/svelte/src/internal/client/reactivity/equality.js
function dr(e) {
	return e === this.v;
}
function ei(e) {
	return !function(e, t) {
		return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
	}(e, this.v);
}
// ../../node_modules/svelte/src/internal/client/custom-renderer/state.js
var ti = null;
function ni(e) {
	for (; e.merged !== null;) e = e.merged;
	return e;
}
// ../../node_modules/svelte/src/internal/client/reactivity/status.js
var ri = ~(f | p);
function N(e, t) {
	e.f = e.f & ri | t;
}
function ii(e) {
	e.f & 512 || e.edges === null ? N(e, 0) : N(e, p);
}
/*#__NO_SIDE_EFFECTS__*/
function ai(e) {
	var t = 2 | f;
	return U !== null && (U.f |= b), {
		ctx: M,
		deps: null,
		dv: null,
		edges: null,
		effects: null,
		equals: dr,
		f: t,
		fn: e,
		reactions: null,
		mv: 0,
		rv: 0,
		v: T,
		wv: 0,
		parent: U,
		ac: null
	};
}
/*#__NO_SIDE_EFFECTS__*/
function oi(e) {
	let t = /* @__PURE__ */ ai(e);
	return cd(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function si(e) {
	let t = /* @__PURE__ */ ai(e);
	return t.equals = ei, t;
}
function ci(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) V(t[n]);
	}
}
function li(e) {
	var t = U, n = e.parent;
	if (!du && n !== null && e.v !== T && n.f & 24576) return console.warn("https://svelte.dev/e/derived_inert"), ii(e), e.v;
	od(n);
	try {
		return ci(e), dp(e);
	} finally {
		od(t);
	}
}
function ui(e) {
	if (cp(e)) {
		var t = z?.records, n = t?.get(e), r = n === void 0 ? null : op(e);
		if (n !== void 0 && rp(n.deps, n.dv, r)) {
			if (sp(r)) return;
			t.delete(e), im(e, n);
		} else li(e);
	}
}
function di(e) {
	return e;
}
function ea(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && um(t);
}
function ta(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: dr,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function P(e, t) {
	let n = ta(e, t);
	return cd(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function na(e, t = !1, n = !0) {
	let r = ta(e);
	return t || (r.equals = ei), r;
}
function ra(e) {
	if (H !== null) {
		var t = ic && H === ic ? y : H.f;
		(t & 131072 || !id && t & 4194322) && or() && (sd === null || !sd.has(e)) && function(e) {
			throw Error("https://svelte.dev/e/state_unsafe_mutation");
		}();
	}
}
function F(e, t) {
	return ra(e), ia(e, t);
}
function ia(e, t) {
	return aa(e, t, so);
}
function aa(e, t, n = null) {
	var r = e.equals(t) && !(e.f & 8388608), i = R?.get(e);
	if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
		var a = as.ensure();
		(e.f & 67110914) == 2050 && li(e), a.capture(e, t, r, !1, n), or() && U !== null && !(U.f & 6240) && function(e) {
			rd !== null && (ud ??= []).push(e);
		}(e);
	} else du && to(e);
	return t;
}
function oa(e) {
	ra(e), sa(e);
}
function sa(e) {
	ia(e, e.v + 1);
}
// ../../node_modules/svelte/src/internal/client/reactivity/batch.js
var ca = null, la = null, I = null, ua = null, L = null;
function da(e) {
	L = e;
}
function eo(e) {
	var t = L = {
		reverted_values: new Map(L?.reverted_values),
		derived_cache: null,
		parent: L
	};
	for (let [n, r] of e ?? []) t.reverted_values.set(n, r);
	return t;
}
function to(e, t) {
	for (var n = L; n !== null; n = n.parent) {
		var r = n.reverted_values;
		if (t !== void 0) {
			var i = r.get(e);
			if (i === void 0 || i.v === no(e)) continue;
			r.set(t, {
				v: t.v,
				wv: tp(),
				e: !1,
				assigned: !1
			});
		}
		r.delete(e), n.derived_cache?.clear();
	}
}
var R = null;
function no(e) {
	return (R?.get(e) ?? e).v;
}
var ro = null, z = null, io = null, ao = !1, oo = null, so = null, co = 0, lo = 0;
function uo() {
	return ++lo;
}
var es = 1, ts = null, ns = 0, rs = [], is = [], as = class e {
	id = es++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = null;
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	records = null;
	folded = [];
	#e = null;
	#t = null;
	#n = null;
	#r = [];
	#i = null;
	#a = null;
	#o = [];
	#s = null;
	#c = null;
	is_fork = !1;
	merged = null;
	merge_requests = null;
	constructor() {
		la === null ? ca = la = this : (la.next = this, this.prev = la), la = this;
	}
	#l() {
		return !1;
	}
	#u(e) {
		if (this.#s?.has(e)) return !0;
		if (this.#c?.has(e)) return !1;
		if (e.f & 268435456) return !0;
		for (var t = this.folded.length - 1; t >= 0; t--) {
			var n = this.folded[t];
			if (n.#s?.has(e)) return !0;
			if (n.#c?.has(e)) return !1;
		}
		return !1;
	}
	is_skipped(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#u(t)) return !0;
		return !1;
	}
	is_blocked_by(e, t = null) {
		return !1;
	}
	is_boundary_ready(e) {
		return !0;
	}
	skip_effect(e) {
		(this.#s ??= /* @__PURE__ */ new Set()).add(e), this.#c?.delete(e);
	}
	unskip_effect(e) {
		(this.#s?.delete(e) || !this.#c?.has(e) && e.f & 268435456) && this.revalidate_branch(e), (this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	get has_skipped_branches() {
		return this.#s !== null && this.#s.size > 0;
	}
	unskip_new_effect(e) {
		(this.#c ??= /* @__PURE__ */ new Set()).add(e);
	}
	revalidate_branch(e) {
		for (var t = e.first; t !== null; t = t.next) {
			var n = t.f;
			!(n & 24576) && !this.#u(t) && (!(n & 131168) && t.fn !== null && this.schedule(t, p), this.revalidate_branch(t));
		}
	}
	#d(e) {
		var t = [];
		for (let i of this.#o) if (!(i.f & 24576 || !(i.f & 6144))) {
			for (var n = i, r = !1; n.parent !== null;) if ((n = n.parent).f & 96) {
				if (n.wv === e) {
					r = !0;
					break;
				}
				n.wv = e;
			}
			r || t.push(n);
		}
		return this.#o = [], t;
	}
	#f() {
		for (var e = this; e !== null;) e = e.#p();
	}
	#p() {
		if (I = ua = this, this.#n !== null && this.#r.length > 0) {
			for (let e of this.#r) {
				var t = this.#n.get(e) ?? 0;
				t <= 1 ? this.#n.delete(e) : this.#n.set(e, t - 1);
			}
			this.#r.length = 0;
		}
		if (L?.derived_cache?.clear(), this.started = !0, ts = this.id, this.#a !== null) {
			for (let [e, t] of this.#a) this.#x(e, t);
			this.#a.clear();
		}
		this.activate();
		var n = oo = [], r = [], i = so = [];
		for (ns + 1; this.#o.length > 0;) {
			co++ > 1e3 && (this.#C(), cs());
			var a = ++ns, o = this.#d(a);
			rs.push(o), is.push(a);
			try {
				for (let e = 0; e < o.length; e++) {
					var s = o[e];
					s.f & 16384 || this.#m(s, n, r, a);
				}
			} catch (e) {
				let t = this.#l();
				if (t) this.#y(r), this.#y(n), this.#y(this.#o), this.#y(i);
				else {
					for (let e of this.#o) N(e, 0);
					for (let e of i) N(e, 0);
				}
				this.#o = [];
				for (let e of o) sc(e, 0);
				throw t || this.discard(), e;
			} finally {
				rs.pop(), is.pop();
			}
			if (this.#o.length > 0) {
				for (let e of r) this.#o.push(e);
				for (let e of n) this.#o.push(e);
				r.length = 0, n.length = 0;
			}
		}
		if (I = null, i.length > 0) {
			var c = e.ensure();
			for (let e of i) e.f & 6144 && c.schedule(e, p);
		}
		if (so = oo = null, this.merge_requests !== null && this.merge_requests.size > 0) {
			let e = Array.from(this.merge_requests, ni).filter((e) => e !== this && e.linked && !e.is_fork).sort((e, t) => e.id - t.id);
			if (this.merge_requests.clear(), e.length > 0) {
				this.#y(r), this.#y(n);
				for (var l = this, u = e.length; u--;) {
					var d = e[u];
					d !== l && (d.#_(l), l = d);
				}
				return l;
			}
		}
		let f = this.#h();
		if (f) return this.#y(r), this.#y(n), f.#_(this), f;
		this.#S(!0), this.#b(this.#e);
		var m = ls, h = us;
		try {
			ls = !0, nc(n, nc(r));
		} finally {
			ls = m, us = h;
		}
		this.#i?.resolve();
		var g = I;
		if (this.#n?.size || this.#o.length !== 0 && g === null || this.#C(), g !== null && L !== null) for (let [e, t] of L.reverted_values) g.previous.get(e)?.wv !== t.wv && L.reverted_values.delete(e);
		return g;
	}
	#m(e, t, n, r) {
		e.wv = r - 1;
		for (var i = e.first; i !== null;) {
			var a = i.f, o = !!(a & 96);
			if (!(o && i.wv < r || a & 139264 || this.#u(i)) && i.fn !== null) {
				o ? a & 64 && (i.wv = r - 1) : a & 4 ? t.push(i) : a & 1048576 ? n.push(i) : cp(i) && um(i);
				var s = i.first;
				if (s !== null) {
					i = s;
					continue;
				}
			}
			for (; i !== null;) {
				var c = i.next;
				if (c !== null) {
					i = c;
					break;
				}
				i = i.parent;
			}
		}
	}
	#h() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#g(e)) return e;
		return null;
	}
	#g(e) {
		for (let t of this.current.keys()) if (e.current.has(t)) return !0;
		return !1;
	}
	#_(e) {
		if (e.merge_requests !== null) {
			for (let t of e.merge_requests) (this.merge_requests ??= /* @__PURE__ */ new Set()).add(t);
			e.merge_requests.clear();
		}
		for (let [t, n] of e.current) {
			if (!this.previous.has(t)) {
				let n = e.previous.get(t);
				n && this.previous.set(t, n);
			}
			this.current.set(t, n);
		}
		for (let [t, n] of e.records ?? []) t.f & 16 || (this.records?.get(t), (this.records ??= /* @__PURE__ */ new Map()).set(t, n), e.records?.delete(t));
		if (e.#r.length > 0) {
			for (let t of e.#r) this.#r.push(t);
			e.#r.length = 0;
		}
		if (e.#a !== null) {
			for (let [t, n] of e.#a) this.#v(t, n);
			e.#a.clear();
		}
		let t = () => e.discard();
		this.oncommit(t), this.ondiscard(t), e.merged = this, e.#C();
	}
	#v(e, t) {
		(t === 2048 || this.#a?.get(e) !== 2048) && (this.#a ??= /* @__PURE__ */ new Map()).set(e, t);
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) {
			var n = e[t], r = n.f & (f | p);
			r !== 0 && (this.#v(n, n.dv === null ? p : r), N(n, 0));
		}
	}
	capture(e, t, n, r = !1, i = null) {
		var a = this.previous.get(e), o = function(e, t) {
			for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t));) n = n.next;
			return n;
		}(this, e);
		a === void 0 && ((a = o?.previous.get(e)) !== void 0 || e.v === T && e.f & 4194306 || (a = {
			v: e.v,
			wv: e.wv,
			e: (e.f & C) !== 0,
			assigned: (e.f & w) !== 0
		}), a !== void 0 && this.previous.set(e, a)), du ? to(e) : a !== void 0 && (L?.reverted_values.set(e, a), L?.derived_cache?.clear());
		var s = {
			v: t,
			wv: n ? e.wv : tp(),
			e: r,
			assigned: !!(e.f & 2),
			async: (e.f & ee) !== 0
		};
		this.current.set(e, s), ls && (us ??= /* @__PURE__ */ new Set()).add(e), R?.set(e, s), n && df(), ro?.delete(e), !this.is_fork && o !== null && o.previous.set(e, s), !this.is_fork && !n && o === null && function(e, t) {
			df(), e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | C : e.f & ~C, e.f & 2 && (e.f |= w, ii(e));
		}(e, s), n || (lo++, this.mark(e, f, i));
	}
	deactivate() {
		I = ua = z = null;
	}
	flush() {
		var e = eo(this.previous);
		try {
			this.#f();
		} finally {
			co = 0, so = oo = io = null, L = e.parent, this.deactivate();
		}
	}
	discard() {
		this.#b(this.#t), this.#C(), this.#i?.resolve();
	}
	commit_writes() {}
	increment(e) {}
	decrement(e) {}
	oncommit(e) {
		(this.#e ??= /* @__PURE__ */ new Map()).set(e, ec?.size ? ec : null);
	}
	ondiscard(e) {
		(this.#t ??= /* @__PURE__ */ new Map()).set(e, ec?.size ? ec : null);
	}
	#b(e) {
		e !== null && e.size !== 0 && (rh(() => {
			for (let [n, r] of e) if (r === null) n(this);
			else {
				var t = eo();
				for (let [e, n] of r) t.reverted_values.has(e) && t.reverted_values.set(e, n);
				try {
					n(this);
				} finally {
					L = t.parent;
				}
			}
		}), e.clear());
	}
	settled() {
		return (this.#i ??= function() {
			var e, t;
			return {
				promise: new Promise((n, r) => {
					e = n, t = r;
				}),
				resolve: e,
				reject: t
			};
		}()).promise;
	}
	static ensure() {
		if (I === null) {
			let t = I = new e();
			ua === null && !ao && lr(() => {
				t.started || t.flush();
			});
		}
		return I;
	}
	activate() {
		I = this, z = this, ts !== this.id && (ts = null);
	}
	with_view(e) {
		return z === this ? e() : function(e) {
			var t = z;
			z = null;
			try {
				return e();
			} finally {
				z = t;
			}
		}(() => (this.activate(), e()));
	}
	get_record(e) {
		return this.records?.get(e);
	}
	mark(e, t, n = null) {
		var r = e.reactions;
		if (r !== null) for (var i = or(), a = r.length, o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== U) {
				var l = (c & f) === 0;
				if (dc && c & 131072) {
					if (!this.is_fork) {
						l && N(s, t);
						var u = s;
						rc.size === 0 && lr(ac), rc.set(u, this);
					}
				} else if (c & 2) {
					l && N(s, t);
					var d = s;
					ro?.delete(d), d.mv !== lo && (d.mv = lo, this.mark(d, p, n));
				} else if (l) {
					var m = s;
					c & 16 && ds !== null && (N(m, t), ds.add(m)), n === null ? this.schedule(m, t) : (N(m, t), n.push(m));
				}
			}
		}
	}
	schedule(e, t) {
		io = e, ua === this || !this.started && !this.is_fork && e === H || !this.started && !this.is_fork && this.prev === null && this.next === null && z === null ? this.#x(e, t) : (e.f & 2097152 || (t = p), this.#v(e, t));
	}
	#x(e, t) {
		e.f & 2048 || N(e, t), this.#o.push(e);
	}
	#S(e = !1) {
		var t = this.records;
		if (t !== null) {
			this.records = null;
			for (let [n, r] of t) n.f & 16386 || (e && im(n, r), om(n));
		}
	}
	#C() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null ? ca = t : e.next = t, t === null ? la = e : t.prev = e, this.linked = !1, this.#S();
		}
	}
};
function os(e) {
	return ss(e);
}
function ss(e) {
	var t = ao, n = z === I ? null : z;
	ao = !0;
	try {
		var r;
		for (e && (ss(), r = e());;) {
			if (ur(), I === null) return r;
			I.flush();
		}
	} finally {
		ao = t, z = n;
	}
}
function cs() {
	try {
		dn();
	} catch (e) {
		ln(e, io);
	}
}
var ls = !1, us = null, ds = null, ec = null;
function tc(e) {
	if ((e.f & 32772) != 4) return !1;
	for (var t = e.b; t !== null; t = t.parent) if (t.is_pending) return t.defer_effect(e), !0;
	return !1;
}
function nc(e, t = null) {
	var n = e.length;
	if (n === 0) return t;
	for (var r = 0; r < n;) {
		var i = e[r++];
		if (!(i.f & 24576) && !I?.is_skipped(i) && !tc(i) && cp(i)) {
			ds = /* @__PURE__ */ new Set();
			var a = dd;
			if (um(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && sl(i), ds?.size > 0) {
				var o = L;
				t !== null && eo(t);
				var s = ec;
				ec = new Map(t);
				try {
					for (let e of ds) {
						if (e.f & 24576 || I?.is_skipped(e)) continue;
						let t = [e], n = e.parent;
						for (; n !== null;) ds.has(n) && (ds.delete(n), t.push(n)), n = n.parent;
						for (let e = t.length - 1; e >= 0; e--) {
							let n = t[e];
							n.f & 24576 || I?.is_skipped(n) || um(n);
						}
					}
				} finally {
					ec = s, ds?.clear(), L = o;
				}
			}
			if (dd !== a && I !== null && us !== null) for (let e of us) {
				var c = I.current.get(e);
				c !== void 0 && c.wv > a && (t ??= /* @__PURE__ */ new Map()).set(e, c);
			}
		}
		us?.clear();
	}
	return ds = null, t;
}
var rc = /* @__PURE__ */ new Map(), ic = null;
function ac() {
	os(() => {
		let e = rc;
		rc = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = oc.get(t);
			t.f & 16384 || !(t.f & 10240) && (t.f & 4096 || N(t, p), cp(t) === !1) || oa(e);
		}
	});
}
var oc = /* @__PURE__ */ new WeakMap();
function sc(e, t) {
	if (!(t !== 0 && e.f & 32 && e.wv < t)) {
		N(e, 0);
		for (var n = e.first; n !== null;) sc(n, t), n = n.next;
	}
}
function cc(e, t) {
	var n = U;
	n !== null && n.f & 8192 && (e |= m);
	var r = {
		ctx: M,
		deps: null,
		dv: null,
		edges: null,
		nodes: null,
		f: e | f | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null,
		r: ti
	}, i = r;
	if (e & 4) oo === null ? as.ensure().schedule(r, f) : oo.push(r);
	else if (t !== null) {
		try {
			um(r);
		} catch (e) {
			throw V(r), e;
		}
		i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= v));
	}
	if (i !== null && (i.parent = n, n !== null && function(e, t) {
		var n = t.last;
		n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
	}(i, n), H !== null && H.f & 2 && !(e & 64))) {
		var a = H;
		(a.effects ??= []).push(i);
	}
	return r;
}
function lc(e) {
	let t = cc(0, null);
	return N(t, 0), t.teardown = e, t;
}
function uc(e) {
	return cc(4, e);
}
var dc = !1;
function el(e, t = 0) {
	return cc(t, e);
}
function B(e, t = [], n = [], r = []) {
	(
	// ../../node_modules/svelte/src/internal/client/reactivity/async.js
	function(e, t, n, r) {
		r(t.map(or() ? ai : si));
	})(r, t, n, (t) => {
		cc(0, () => {
			e(...t.map(K));
		});
	});
}
function tl(e, t = 0) {
	return cc(16 | t, e);
}
function nl(e) {
	return cc(32 | b, e);
}
function rl(e) {
	var t = e.teardown;
	if (t !== null) {
		e.teardown = null;
		let n = du, r = ed, i = L, a = H;
		td(!0), ad(null);
		try {
			t.call(null);
		} catch (t) {
			ln(t, e.parent);
		} finally {
			td(n, r), da(i), ad(a);
		}
	}
}
function il(e, t = !1, n = null) {
	var r = n === null ? e.first : n.next;
	for (n === null && (e.first = e.last = null); r !== null;) {
		var i = r.next;
		r.f & 64 ? (n !== null && sl(r), ol(r)) : V(r, t), r = i;
	}
}
function al(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 64 ? (sl(t), ol(t)) : t.f & 32 || V(t), t = n;
	}
}
function ol(e) {
	e.parent = e.prev = e.next = null, function(e) {
		for (let t = is.length - 1; t >= 0; t--) e.wv >= is[t] && rs[t].push(e);
	}(e);
}
function V(e, t = !0) {
	var n = !1;
	t && e.nodes !== null && e.nodes.end !== null && (function(e, t) {
		for (; e !== null;) {
			var n = e === t ? null : /* @__PURE__ */ eg(e);
			r_(e), e = n;
		}
	}(e.nodes.start, e.nodes.end), n = !0), e.f |= _, il(e, t && !n), lm(e);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	rl(e), e.f ^= _, e.f |= h;
	var i = e.parent;
	i !== null && i.first !== null && sl(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function sl(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n)), e.prev = e.next = null;
}
function cl(e, t, n = !0) {
	var r = [];
	e.f |= 256, ll(e, r, !0);
	var i = () => {
		n && V(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = L, s = () => {
			if (!--a) {
				var e = L;
				try {
					o && (o.derived_cache?.clear(), da(o)), i();
				} finally {
					o && da(e);
				}
			}
		};
		for (var c of r) c.out(s);
	} else i();
}
function ll(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= m;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 268435520)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				ll(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function ul(e) {
	if (e.f & 8448) {
		var t = (e.f & x) === 0;
		t && (e.f &= -257), dl(e, !0, t);
	}
}
function dl(e, t, n) {
	e.f &= ~m, e.f & 6144 && as.ensure().schedule(e, p);
	for (var r = e.first; r !== null;) {
		var i = r.next, a = !!(r.f & 65536) || !!(r.f & 32);
		r.f & 268435776 || dl(r, a ? t : !1, n), r = i;
	}
	var o = e.nodes && e.nodes.t;
	if (n && o !== null) for (let e of o) (e.is_global || t) && e.in();
}
function eu(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ eg(n);
		t_(t, n), n = i;
	}
}
// ../../node_modules/svelte/src/internal/client/legacy.js
var tu = null, 
// ../../node_modules/svelte/src/internal/client/dom/elements/event-roots.js
nu = /* @__PURE__ */ new Set(), ru = /* @__PURE__ */ new Set(), iu = null;
function au(e) {
	for (var t = 0; t < e.length; t++) nu.add(e[t]);
	for (var n of ru) n(e);
}
// ../../node_modules/svelte/src/internal/client/dom/elements/misc.js
var ou = /* @__PURE__ */ new WeakSet();
function su() {
	{
		let e = cu;
		iu === null && (iu = e, Node.prototype.addEventListener.call(document, "reset", e, !0), au(["reset"]));
	}
}
function cu(e) {
	if (!(e.target instanceof HTMLFormElement) || ou.has(e)) return;
	let t = e.target;
	ou.add(e), Promise.resolve().then(function n() {
		if (e.eventPhase !== Event.NONE) setTimeout(n);
		else if (ou.delete(e), !e.defaultPrevented) {
			var r = Reflect.get(HTMLFormElement.prototype, "elements", t);
			for (let e of r) e[ce]?.();
		}
	});
}
// ../../node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function lu(e) {
	var t = H, n = U;
	ad(null), od(null);
	try {
		return e();
	} finally {
		ad(t), od(n);
	}
}
function uu(e, t, n, r = n) {
	e.addEventListener(t, () => {
		(function(e) {
			var t = Node.prototype.getRootNode.call(e);
			t !== document && Node.prototype.addEventListener.call(t, "reset", cu, !0);
		})(e), lu(n);
	});
	let i = e[ce];
	e[ce] = i ? () => {
		i(), r(!0);
	} : () => r(!0), su();
}
// ../../node_modules/svelte/src/internal/client/runtime.js
var du = !1, ed = 0;
function td(e, t = dd) {
	du = e, ed = t;
}
var nd = {
	v: void 0,
	wv: 0,
	e: !1,
	assigned: !1
}, H = null, rd = null, id = !1;
function ad(e) {
	H = e;
}
var U = null;
function od(e) {
	U = e;
}
var sd = null;
function cd(e) {
	H !== null && (H.f & 2097152 || H.f & 2) && (sd ??= /* @__PURE__ */ new Set()).add(e);
}
var W = null, ld = null, ud = null, dd = 1, ef = [], G = 1, tf = 1;
function nf() {
	return tf - G - (W === null ? 0 : W.length);
}
var rf = 0, af = 0;
function of(e) {
	af = e;
}
var sf = 0, cf = null, lf = 0, uf = 0;
function df() {
	(sf !== 0 || R !== null) && (cf?.clear(), uf++, lf = uo());
}
function ep() {
	sf = 0, cf = null;
}
function tp(e = !1) {
	return e || df(), ++dd;
}
function np(e) {
	return R === null ? (e.f & 2 && ui(e), e.wv) : e.f & 2 ? di(e).wv : (R.get(e) ?? e).wv;
}
function rp(e, t, n = null) {
	if (e !== null) {
		sf !== 0 && R !== null && (sf += t.length) > 1e5 && (cf ??= /* @__PURE__ */ new Map());
		for (var r = 0; r < t.length; r++) {
			var i = np(e[r]);
			if (sp(n)) return !0;
			if (i !== t[r]) return !1;
		}
	}
	return !0;
}
function ip(e, t, n = null, r = null) {
	if (e !== null) for (var i = 0; i < e.length; i++) {
		if (sp(n)) return !1;
		var a = e[i];
		if (a.f & 2) {
			var o = a;
			if (R === null ? ui(a) : o = di(a), sp(n)) return !1;
			if (o.wv > t) {
				if (o === a ? a.f & 67108864 : !("dv" in o)) return !0;
				if (r === null) r = /* @__PURE__ */ new Set();
				else if (r.has(o)) continue;
				if (ip(o.deps, t, n, r)) return !0;
				r.add(o);
			}
		} else if (np(a) > t) return !0;
	}
	return !1;
}
function ap(e) {
	return !!(e.f & 4194320) && z?.get_record(e) || e;
}
function op(e) {
	var t = e.f & 2 ? e.parent : e;
	return sp(t) ? null : t;
}
function sp(e) {
	return e !== null && !!(e.f & 16384);
}
function cp(e) {
	var t = e.f;
	if (!(t & 6144)) return !1;
	if ((t & 67110912) == 2048) return !0;
	var n = op(e);
	if (t & 67108864) {
		if (ip(e.deps, e.wv, n)) return !0;
	} else {
		var r = ap(e), i = r.deps, a = r.dv;
		if (a === null) return !0;
		if (sf !== 0 && (t & 514) == 2 && R === null) {
			var o = e, s = lf;
			if (o.mv === s) return !1;
			if (!rp(i, a, n)) return !0;
			s === lf && !sp(n) && (o.mv = s);
		} else if (!rp(i, a, n)) return !0;
	}
	return sp(n) || t & 512 && N(e, 0), !1;
}
function lp(e, t, n, r = f) {
	var i = e.reactions;
	if (i !== null && !(sd !== null && sd.has(e))) for (var a = 0; a < i.length; a++) {
		var o = i[a];
		if (o.f & 2) {
			var s = o;
			if (s.mv === n) continue;
			s.mv = n, lp(s, t, n, p);
		} else t === o && as.ensure().schedule(t, r);
	}
}
var up = null;
function dp(e) {
	var t = W, n = G, r = ld, i = ud, a = H, o = rd, s = sd, c = M, l = id, u = af, d = e.f, f = e.deps;
	G = tf, ud = ld = W = null, H = d & 96 ? null : e, sd = null, rd = e, nr(e.ctx), id = !1, af = ++rf;
	var p = up;
	up = null;
	try {
		e.f |= S;
		var m = (0, e.fn)();
		if (e.f |= g, tm(e, d, m, !1), ud !== null && or() && !id && tf > G && !(e.f & 6146)) for (var h = uo(), _ = 0; _ < ud.length; _++) lp(ud[_], e, h);
		return ud !== null && a !== null && a === o && a !== e && (i === null ? i = ud : i.push(...ud)), m;
	} catch (t) {
		var v = t;
		try {
			v = cn(t);
		} finally {
			tm(e, d, v, v === t);
		}
		return v;
	} finally {
		up?.signal, W !== null && em(W, W.length), f !== null && em(f, nf()), e.f ^= S, tf = G, G = n, W = t, ld = r, ud = i, H = a, rd = o, sd = s, nr(c), id = l, af = u, up = p;
	}
}
function em(e, t) {
	if (G === 1) for (let n = 0; n < t; n++) e[n].rv = 0;
	else for (let n = t - 1; n >= 0; n--) e[n].rv = ef.pop();
}
function tm(e, t, n, r) {
	var i = e.deps, a = tf - G, o = e.dv;
	if (!(e.f & 16384)) {
		if (t & 2 && du) (function(e, t, n, r, i) {
			for (var a = 0, o = nf(), s = 0; s < t; s++) {
				var c = s < o ? e[s] : W[s - o];
				a = Math.max(a, nh(c));
			}
			nd = {
				v: r,
				wv: a,
				e: i,
				assigned: (n & w) !== 0
			};
		})(i, a, t, n, r);
		else if (t & 2 && R === null && ca !== null && ca.next !== null && rm(e, t), W === null && R === null && o !== null && a === i?.length && e.edges === i && !(t & 4194320)) {
			for (var s = 0; s < a; s++) o[s] = i[s].wv;
			o.length !== a && (o.length = a), t & 2 && nm(e, n, r);
		} else (function(e, t, n, r, i) {
			var a = !(t & 4194304) && (t & 32784) != 32784 ? !1 : z !== null && z === I, o = e.deps, s = o, c = nf();
			(W !== null || c !== o?.length) && (s = c === 0 ? W : o.slice(0, c).concat(W ?? []));
			var l = (!a && R === null ? e.dv : ld) ?? [];
			if (R === null) for (var u = 0; u < n; u++) l[u] = s[u].wv;
			else for (u = 0; u < n; u++) {
				var d = s[u];
				d.f & 2 ? l[u] ??= -1 : l[u] = (R.get(d) ?? d).wv;
			}
			if (R !== null && t & 2) {
				var f = e, p = R.get(f);
				for (a = p !== void 0 && p.wv !== f.wv, u = 0; !a && u < n; u++) d = s[u], a = l[u] !== d.wv || !!(d.f & 6144);
				a || rm(f, t);
			}
			l.length !== n && (l.length = n);
			var m = a || am(e), h = H !== null && !id && !!(e.f & 512), g = e.edges;
			if (a && g !== null) {
				if (W !== null) {
					e.edges = g = g.slice();
					for (d of W) ct.call(g, d) || (g.push(d), h && (d.reactions ??= []).push(e));
				}
			} else if (!m && g === o) {
				if (g !== null) for (u = c; u < g.length; u++) cm(e, g[u]);
				if (h && W !== null) for (d of W) (d.reactions ??= []).push(e);
				e.edges = s;
			} else {
				var _ = new Set(s);
				if (m) for (var v = ca; v !== null; v = v.next) for (d of v.records?.get(e)?.deps ?? []) _.add(d);
				var y = m ? Array.from(_) : s;
				for (d of g ?? []) _.delete(d) || cm(e, d);
				if (h) for (d of _) (d.reactions ??= []).push(e);
				e.edges = y;
			}
			if (a) {
				var b = z;
				(b.records ??= /* @__PURE__ */ new Map()).set(e, t & 2 ? {
					deps: s,
					dv: l,
					v: r,
					e: i,
					wv: function(e, t, n, r) {
						return e.wv;
					}(e, b, r, i),
					ac: up
				} : {
					deps: s,
					dv: l,
					ac: up
				});
			} else e.deps = s, e.dv = l, t & 2 && (nm(e, r, i), z?.records?.delete(e));
		})(e, t, a, n, r);
	}
}
function nm(e, t, n) {
	var r = e.f & ~w;
	(n || r & 8388608 || !e.equals(t)) && (e.v = t, e.wv = tp(!0), r = n ? r | C : r & ~C), e.f = r, ii(e);
}
function rm(e, t) {
	var n = e.dv;
	if (!(n === null || n.length === 0 || t & 67108864)) for (var r, i = ca; i !== null; i = i.next) i !== z && !i.records?.has(e) && (r ??= {
		deps: e.deps,
		dv: n.slice(),
		v: e.v,
		wv: e.wv,
		e: (t & C) !== 0
	}, (i.records ??= /* @__PURE__ */ new Map()).set(e, r));
}
function im(e, t) {
	if (e.deps = t.deps, e.dv = e.f & 2 ? t.dv.slice() : t.dv, e.f & 2) {
		var n = e;
		n.v = t.v, n.wv = t.wv, n.f = (t.e ? n.f | C : n.f & ~C) & ~w, ii(n);
	}
	e.ac = t.ac ?? null, t.ac = null;
}
function am(e) {
	for (var t = ca; t !== null; t = t.next) if (t.records?.has(e)) return !0;
	return !1;
}
function om(e) {
	var t = e.edges, n = e.deps;
	if (!(t === n || am(e))) {
		for (var r of t) n !== null && ct.call(n, r) || cm(e, r);
		e.edges = n;
	}
}
function sm(e, t) {
	var n = e.reactions ??= [];
	ct.call(n, t) || n.push(t);
}
function cm(e, t) {
	let n = t.reactions;
	if (n !== null) {
		var r = st.call(n, e);
		if (r !== -1) {
			var i = n.length - 1;
			i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
		}
	}
	if (n === null && t.f & 2 && (W === null || !ct.call(W, t))) {
		var a = t;
		a.f & 512 && (a.f ^= 512, ro?.delete(a)), a.v !== T && ii(a), function(e) {
			if (e.effects !== null) for (let t of e.effects) (t.teardown || t.f & 0x8000000) && (t.teardown?.(), t.fn !== null && (t.teardown = sn), lm(t), il(t));
		}(a), lm(a);
	}
}
function lm(e) {
	var t = e.edges;
	if (t !== null) for (var n = 0; n < t.length; n++) cm(e, t[n]);
}
function um(e) {
	var t = e.f;
	if (!(t & 16384)) {
		N(e, 0);
		var n = U;
		U = e;
		try {
			if (t & 16777232 ? al(e) : il(e), rl(e), e.f & 16384) return;
			var r = dp(e);
			e.teardown = typeof r == "function" ? r : null, t & 96 || (e.wv = dd);
		} finally {
			U = n;
		}
	}
}
async function dm() {
	await Promise.resolve(), os();
}
function K(e) {
	var t = e.f, n = !!(t & 2), r = !1;
	tu?.add(e);
	var i = null, a = !1;
	if (H !== null && !id && !(U !== null && U.f & 16384) && (sd === null || !sd.has(e))) {
		r = n && !(e.f & 512) && !!(H.f & 512);
		var o = H.deps;
		if (H.f & 2097152) e.rv < G && (G !== 1 && ef.push(e.rv), e.rv = tf++, W === null ? (o === null || o[e.rv - G] !== e) && (W = [e]) : W.push(e)), a = !0;
		else {
			i = H;
			var s = H.edges;
			s !== null && ct.call(s, e) || (H.edges = s === null ? [e] : [...s, e]), sm(e, H);
		}
	}
	if (du) {
		var c = th(e);
		if (c !== void 0) {
			if (c.e) throw c.v;
			return c.v;
		}
	}
	var l;
	if (n) {
		var u = e, d = !(t & 32768) && u.edges === null;
		if (r && (u.f |= 512), !(t & 512) && !d) {
			var f = sf === 0;
			f && (sf = 1, lf = uo());
			try {
				R === null ? ui(u) : l = di(u);
			} finally {
				f && ep(), r && (ea(u), eh(u));
			}
		} else R === null ? ui(u) : l = di(u);
		if (l !== void 0 && a) {
			var p = e.rv - G, m = ld ??= Array(p + 1), h = m[p];
			h === void 0 ? m[p] = l.wv : h !== l.wv && (m[p] = -1);
		}
	} else R !== null && (l = R.get(e));
	if (i !== null && function(e, t, n) {
		var r = ap(e), i = r.deps;
		r.dv === null || i !== null && ct.call(i, t) || (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
	}(i, e, l === void 0 ? e.wv : l.wv), l !== void 0 && l !== e) {
		if (l.e) throw l.v;
		return l.v;
	}
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function eh(e) {
	if (e.f |= 512, e.edges !== null) for (let t of e.edges) sm(t, e), t.f & 2 && !(t.f & 512) && (ea(t), eh(t));
}
function th(e) {
	var t = e.wv > ed ? void 0 : L?.reverted_values.get(e);
	if (!(e.f & 2)) return t;
	var n = (L ?? eo()).derived_cache ??= /* @__PURE__ */ new Map(), r = n.get(e);
	if (r !== void 0) return r;
	var i = t ?? R?.get(e), a = i === void 0 ? (e.f & w) !== 0 : i.assigned, o = i === void 0 && !a ? e.dv : null, s = e.deps ?? [], c = a || o !== null, l = o?.length ?? s.length;
	i ??= {
		v: e.v,
		wv: e.wv,
		e: (e.f & C) !== 0,
		assigned: (e.f & w) !== 0
	};
	for (var u = 0; c && u < l; u++) {
		var d = nh(s[u]);
		c = o === null ? d <= i.wv : d === o[u];
	}
	return c ? r = i : (li(e), r = nd, i.wv < r.wv && !i.e && !r.e && e.equals.call(i, r.v) && (r.wv = i.wv)), n.set(e, r), r;
}
function nh(e) {
	return (th(e) ?? R?.get(e) ?? e).wv;
}
function rh(e) {
	var t = id;
	try {
		return id = !0, e();
	} finally {
		id = t;
	}
}
function ih(e) {
	return ((du && e.wv <= ed ? L?.reverted_values.get(e) : void 0) ?? R?.get(e) ?? e).v;
}
function q(e) {
	if (typeof e != "object" || !e || te in e || ne in e) return e;
	let t = rn(e);
	if (t !== tn && t !== nn) return e;
	var n = /* @__PURE__ */ new Map(), r = ot(e), i = /* @__PURE__ */ P(0), a = null, o = af, s = (e) => {
		if (af === o) return e();
		var t = H, n = af;
		ad(null), of(o);
		var r = e();
		return ad(t), of(n), r;
	};
	r && n.set("length", /* @__PURE__ */ P(e.length, a));
	var c = (e, t) => s(() => {
		var e = t?.writable ? t.value : T, n = /* @__PURE__ */ P(e, a);
		try {
			n.v = q(e);
		} catch {}
		return n;
	});
	return new Proxy(e, {
		defineProperty(e, t, r) {
			"value" in r && r.configurable !== !1 && r.enumerable !== !1 && r.writable !== !1 || function(e) {
				throw Error("https://svelte.dev/e/state_descriptors_fixed");
			}(), ra(i);
			var o = n.get(t);
			return o === void 0 ? s(() => {
				var e = /* @__PURE__ */ P(r.value, a);
				return n.set(t, e), e;
			}) : ia(o, q(r.value)), !0;
		},
		deleteProperty(e, t) {
			ra(i);
			var r = n.get(t);
			if (r === void 0) {
				var a = j(e, t);
				if (a === void 0) return !0;
				r = c(t, a), n.set(t, r);
			} else if (no(r) === T) return du && to(r, i), !0;
			return ia(r, T), sa(i), !0;
		},
		get(r, i, o) {
			if (i === te) return e;
			var c = n.get(i);
			if (c === void 0) {
				var l = i in r, u = l ? j(r, i) : void 0;
				(!l || u?.writable || !u && H !== null) && (c = s(() => /* @__PURE__ */ P(u ? q(r[i]) : T, a)), n.set(i, c));
			}
			if (c !== void 0) {
				var d = K(c);
				return d === T ? Reflect.get(t, i, o) : d;
			}
			return Reflect.get(r, i, o);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t);
			if (i === void 0 && r === void 0 && H !== null && (i = c(t, r), n.set(t, i)), i !== void 0) {
				var a = K(i);
				if (a === T) return;
				if (r && "value" in r) r.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return r;
		},
		has(e, r) {
			if (r === te) return !0;
			var i = n.get(r), o = i === void 0 && Reflect.has(e, r);
			return i !== void 0 || (U !== null || H !== null) && (!o || j(e, r)?.writable) ? (i === void 0 && (i = s(() => /* @__PURE__ */ P(o ? q(e[r]) : T, a)), n.set(r, i)), K(i) !== T || r in t) : o;
		},
		set(e, a, o, l) {
			ra(i);
			var u = n.get(a), d = j(e, a), f = u === void 0 ? d !== void 0 : no(u) !== T;
			if (!f && d === void 0 && a in e && (!(j(t, a) ?? j(tn, a))?.writable || !an(e))) return !0;
			if (r && a === "length") for (var p = o; p < no(u); p += 1) {
				var m = n.get(p + "");
				m === void 0 && p in e && (m = c(p + "", j(e, p)), n.set(p + "", m)), m !== void 0 && ia(m, T);
			}
			if (u === void 0) (!f || d?.writable) && (u = c(a, d), ia(u, q(o)), n.set(a, u));
			else {
				var h = s(() => q(o));
				ia(u, h);
			}
			if (d?.set && d.set.call(l, o), !f) {
				if (r && typeof a == "string" && function(e) {
					var t = e >>> 0;
					return t !== 0xffffffff && String(t) === e;
				}(a)) {
					var g = n.get("length"), _ = Number(a);
					_ >= no(g) && ia(g, _ + 1);
				}
				sa(i);
			}
			return !0;
		},
		ownKeys(e) {
			K(i);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = n.get(e);
				return t === void 0 || ih(t) !== T;
			});
			for (var [r, a] of n) ih(a) !== T && !on.call(e, r) && t.push(r);
			return t;
		},
		setPrototypeOf() {
			(function(e) {
				throw Error("https://svelte.dev/e/state_prototype_fixed");
			})();
		}
	});
}
function ah(e) {
	try {
		if (typeof e == "object" && e && te in e) return e[te];
	} catch {}
	return e;
}
// ../../node_modules/svelte/src/internal/client/dom/operations.js
var oh, sh = t, ch = t;
function lh() {
	return document.createTextNode("");
}
function uh() {
	return document.createTextNode("");
}
/*@__NO_SIDE_EFFECTS__*/
function dh(e) {
	return sh.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function eg(e) {
	return ch.call(e);
}
function J(e, t) {
	if (!E) return /* @__PURE__ */ dh(e);
	var n = /* @__PURE__ */ dh(O);
	if (n === null) n = t_(O, lh());
	else if (t && lg(n) !== 3) {
		var r = lh();
		return n_(n, r), k(r), r;
	}
	return t && cg(n), k(n), n;
}
function tg(e, t = !1) {
	if (!E) {
		var n = /* @__PURE__ */ dh(e);
		return n instanceof Comment && i_(n) === "" ? /* @__PURE__ */ eg(n) : n;
	}
	if (t) {
		if (lg(O) !== 3) {
			var r = lh();
			return O && n_(O, r), k(r), r;
		}
		cg(O);
	}
	return O;
}
function Y(e, t = !1) {
	if (!E) return /* @__PURE__ */ dh(e);
	var n = J(e, t);
	return A(e), n;
}
function X(e, t = 1, n = !1) {
	let r = E ? O : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ eg(r);
	if (!E) return r;
	if (n) {
		if (lg(r) !== 3) {
			var a = lh();
			return r === null ? i && function(e, t) {
				e.after(t);
			}(i, a) : n_(r, a), k(a), a;
		}
		cg(r);
	}
	return k(r), r;
}
function ng(e) {
	e.textContent = "";
}
function rg() {
	return ec !== null && (U.f & g) !== 0;
}
function ig(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function ag() {
	return document.createDocumentFragment();
}
function og(e = "") {
	return document.createComment(e);
}
function sg(e, t, n = "") {
	if (t.startsWith("xlink:")) e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
	else return e.setAttribute(t, n);
}
function cg(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && lg(t) === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function lg(e) {
	if (e != null) return e.nodeType;
}
function ug(e) {
	return e.nodeName;
}
function dg(e) {
	return e.lastChild;
}
function e_(e) {
	return e.parentNode;
}
function t_(e, t) {
	return e.appendChild(t);
}
function n_(e, t) {
	e.before(t);
}
function r_(e) {
	e.remove();
}
function i_(e) {
	return e.nodeValue;
}
function a_(e, t) {
	return e.getAttribute(t);
}
function o_(e, t) {
	e.removeAttribute(t);
}
function s_(e, t) {
	return e.hasAttribute(t);
}
function c_(e, t, n) {
	e.classList.toggle(t, n);
}
// ../../node_modules/svelte/src/internal/disclose-version.js
(function() {
	if (oh === void 0) {
		oh = window;
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		sh = j(t, "firstChild").get, ch = j(t, "nextSibling").get, an(e) && (e[ae] = void 0, e[ie] = null, e[oe] = void 0, e.__e = void 0), an(n) && (n[se] = void 0);
	}
})(), typeof window < "u" && ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5"), [.../* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split(".")];
var l_ = ["touchstart", "touchmove"];
function u_(e) {
	return l_.includes(e);
}
// ../../node_modules/svelte/src/internal/client/dom/elements/events.js
var d_ = Symbol("events"), e1 = Symbol("propagation stopped at");
function t1(e, t, n, r = {}) {
	var i = ti != null;
	function a(...e) {
		if (i) return lu(() => n?.apply(this, e));
		var a = e[0];
		if (r.capture || o1.call(t, a), r.capture || a[e1] !== t) return lu(() => n?.call(this, a));
	}
	return function(e, t, n, r) {
		e.addEventListener(t, n, r);
	}(t, e, a, r), a;
}
function n1(e, t, n) {
	(t[d_] ??= {})[e] = n;
}
var r1 = /* @__PURE__ */ new Map(), i1 = null, a1 = !1;
function o1(e) {
	var t = this, n = e.cancelBubble;
	if (!(n && e[e1] === t)) {
		n || delete e[e1];
		var r = t.ownerDocument, i = e.type, a = e.composedPath?.() || [], o = a[0] || e.target;
		i1 = e, a1 || (a1 = !0, setTimeout(() => {
			a1 = !1, i1 = null;
		}));
		var s = 0, c = i1 === e && e[d_];
		if (c) {
			var l = a.indexOf(c);
			if (l !== -1 && (t === document || t === window)) {
				e[d_] = t;
				return;
			}
			var u = a.indexOf(t);
			if (u === -1) return;
			l <= u && (s = l);
		}
		if ((o = a[s] || e.target) !== t) {
			dt(e, "currentTarget", {
				configurable: !0,
				get() {
					return o || r;
				}
			});
			var d = H, f = U;
			ad(null), od(null);
			try {
				for (var p, m = []; o !== null && o !== t;) {
					try {
						var h = o[d_]?.[i];
						h == null || o.disabled && e.target !== o || h.call(o, e);
					} catch (e) {
						p ? m.push(e) : p = e;
					}
					if (e.cancelBubble) {
						n || (e[e1] = t);
						break;
					}
					s++, o = s < a.length ? a[s] : null;
				}
				if (p) {
					for (let e of m) queueMicrotask(() => {
						throw e;
					});
					throw p;
				}
			} finally {
				o = null, e[d_] = t, delete e.currentTarget, ad(d), od(f);
			}
		}
	}
}
// ../../node_modules/svelte/src/internal/client/dom/reconciler.js
var s1 = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
// ../../node_modules/svelte/src/internal/client/dom/template.js
function c1(e, t) {
	var n = U;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function n(e, t) {
	var n = !!(t & 1), r, i = !e.startsWith("<!>");
	return () => {
		if (E) return c1(O, null), O;
		r === void 0 && (r = function(e) {
			var t, n = ig("template");
			return n.innerHTML = (t = e.replaceAll("<!>", "<!---->"), s1?.createHTML(t) ?? t), n.content;
		}(i ? e : "<!>" + e), n || (r = /* @__PURE__ */ dh(r)));
		var t = function(e, t) {
			return document.importNode(e, t);
		}(r, !0);
		return n ? c1(/* @__PURE__ */ dh(t), dg(t)) : c1(t, t), t;
	};
}
function Z(e, t) {
	if (E) {
		var n = U;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = O), nt();
	} else e !== null && n_(e, t);
}
// ../../node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var u1 = v | b, d1 = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = E ? O : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	local_pending_count = 0;
	#l = [];
	effect_pending = null;
	effect_pending_subscriber = null;
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = U;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = U.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = tl(() => {
			if (E) {
				let e = at(this.#t);
				if (nt(), e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#d(t);
				} else this.#u();
			} else this.#m();
		}, u1), E && (this.#e = O);
	}
	#u() {
		var e = E;
		try {
			this.#a = nl(() => this.#r(this.#e));
		} catch (t) {
			e && D(!0), this.error(t);
		}
	}
	#d(e) {
		let t = rh(() => this.#n.failed), { reset: n, invoke_onerror: r } = this.#f(e);
		lr(r), t && (this.#s = nl(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#f(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#p() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0, n && function(e) {
				throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
			}(), this.#s !== null && cl(this.#s, () => {
				this.#s = null;
			}), this.#h(() => {
				this.#m();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#p()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					ln(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#p() {
		return (this.#i.f & (h | _)) !== 0;
	}
	#m() {
		try {
			this.local_pending_count = 0, this.#a = nl(() => {
				this.#r(this.#e);
			}), as.ensure();
		} catch (e) {
			this.error(e);
		}
	}
	defer_effect(e) {
		this.#l.push(e);
	}
	#h(e) {
		var t = U, n = H, r = M;
		od(this.#i), ad(this.#i), nr(this.#i.ctx);
		try {
			return as.ensure().with_view(e);
		} finally {
			od(t), ad(n), nr(r);
		}
	}
	is_ready(e) {
		return e.is_boundary_ready(this.#a);
	}
	reveal() {
		this.is_pending = !1, this.#o && cl(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (n_(this.#e, this.#c), null);
	}
	queue_effects(e) {
		for (let t of this.#l) N(t, f), e.push(t);
		this.#l.length = 0;
	}
	update_effect_pending(e) {}
	error(e) {
		throw e;
	}
};
function Q(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[se] ??= i_(e)) && (e[se] = n, e.nodeValue = `${n}`);
}
function e0(e, t) {
	return t0(e, t);
}
function t0(e, t) {
	var n = et;
	tt(!1);
	try {
		return n0(e, t);
	} finally {
		tt(n);
	}
}
function n0(e, { target: t, anchor: n, props: r = {}, events: i, context: a, intro: o = !0, transformError: s, renderer: c }) {
	var l = void 0, u = function(e) {
		as.ensure();
		let t = cc(64 | b, e);
		return (e = {}) => new Promise((n) => {
			e.outro ? cl(t, () => {
				V(t), n(void 0);
			}) : (V(t), n(void 0));
		});
	}(() => {
		var o = n ?? t_(t, uh());
		new d1(o, { pending: () => {} }, (t) => {
			rr({});
			var n = M;
			if (a && (n.c = a), i && (r.$$events = i), E && c1(t, null), l = e(t, r) || ar(), E && (U.nodes.end = O, O === null || lg(O) !== 8 || i_(O) !== "]")) throw de(), ue;
			ir();
		}, s);
		var u = c ? null : function(e) {
			var t = /* @__PURE__ */ new Set(), n = (n) => {
				for (var r = 0; r < n.length; r++) {
					var i = n[r];
					if (iu !== null && i === "reset") for (let t of [e, Node.prototype.getRootNode.call(e)]) Node.prototype.addEventListener.call(t, i, iu, !0);
					else if (!t.has(i)) {
						t.add(i);
						var a = u_(i);
						for (let t of [e, document]) {
							var o = r1.get(t);
							o === void 0 && (o = /* @__PURE__ */ new Map(), r1.set(t, o));
							var s = o.get(i);
							s === void 0 ? (Node.prototype.addEventListener.call(t, i, o1, { passive: a }), o.set(i, 1)) : o.set(i, s + 1);
						}
					}
				}
			};
			return n(lt(nu)), ru.add(n), () => {
				for (var r of t) for (let t of [e, document]) {
					var i = r1.get(t), a = i.get(r);
					--a == 0 ? (Node.prototype.removeEventListener.call(t, r, o1), i.delete(r), i.size === 0 && r1.delete(t)) : i.set(r, a);
				}
				ru.delete(n);
			};
		}(t);
		return () => {
			if (u?.(), o !== n) {
				var e = e_(o);
				e && function(e, t) {
					return e.removeChild(t);
				}(e, o);
			}
		};
	});
	return r0.set(l, u), l;
}
var r0 = /* @__PURE__ */ new WeakMap(), 
// ../../node_modules/svelte/src/internal/client/dom/blocks/branches.js
i0 = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	#a = null;
	#o = null;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t, this.#a = ti;
	}
	#s(e, t) {
		if (this.#e.has(t)) {
			if (e && t.is_skipped(e)) N(e, f), this.#c(t);
			else {
				var n = this.#e.get(t), r = this.#t.get(n);
				if (r) ul(r), this.#r.delete(n);
				else {
					var i = this.#n.get(n);
					i && (this.#t.set(n, i.effect), this.#n.delete(n), r_(dg(i.fragment)), n_(this.anchor, i.fragment), r = i.effect, r.f &= ~x, ul(r));
				}
				this.#c(t);
				for (let [e, t] of this.#t) {
					if (e === n || this.#r.has(e)) continue;
					let i = () => {
						if (Array.from(this.#e.values()).includes(e)) {
							var n = ag();
							eu(t, n), t.f |= x, ul(t), t_(n, uh()), this.#n.set(e, {
								effect: t,
								fragment: n
							});
						} else V(t);
						this.#r.delete(e), this.#t.delete(e);
					};
					this.#i || !r ? (this.#r.add(e), cl(t, i, !1)) : i();
				}
			}
		}
	}
	#c = (e) => {
		for (let t of this.#e.keys()) t !== e && t.linked || this.#e.delete(t);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (V(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = I, r = rg();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = ag(), a = uh();
				t_(i, a);
				var o = nl(() => t(a));
				o.f |= x, n.unskip_new_effect(o), this.#n.set(e, {
					effect: o,
					fragment: i
				});
			} else this.#t.set(e, nl(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), E && (this.anchor = O), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			this.#o ??= this.#s.bind(this, U), n.oncommit(this.#o), n.ondiscard(this.#c);
		} else if (this.#s(null, n), n !== null && n.has_skipped_branches) {
			var s = this.#t.get(e);
			s !== void 0 && n.unskip_effect(s);
		}
	}
};
// ../../node_modules/svelte/src/index-client.js
function a0(e) {
	M === null && un({ name: "onMount" }), function(e) {
		{
			let e = "$effect";
			U === null && (H === null && function(e) {
				throw Error("https://svelte.dev/e/effect_orphan");
			}({ rune: e }), function(e) {
				throw Error("https://svelte.dev/e/effect_in_unowned_derived");
			}()), du && function(e) {
				throw Error("https://svelte.dev/e/effect_in_teardown");
			}({ rune: e });
		}
		var t = U.f;
		if (!H && t & 32 && M !== null && !M.i) {
			var n = M;
			(n.e ??= []).push(e);
		} else return uc(e);
	}(() => {
		let t = rh(e);
		if (typeof t == "function") return t;
	});
}
// ../../node_modules/svelte/src/internal/client/dom/blocks/if.js
function o0(e, t, n = !1) {
	var r;
	E && (r = O, nt());
	var i = new i0(e);
	function a(e, t) {
		if (E) {
			var n = at(r);
			if (e !== parseInt(n.substring(1))) {
				var a = it();
				k(a), i.anchor = a, D(!1), i.ensure(e, t), D(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	tl(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, a(n, t);
		}), e || a(-1, null);
	}, n ? v : 0);
}
// ../../node_modules/svelte/src/internal/shared/attributes.js
var s0 = /[ \t\n\r\f\v\u00a0\ufeff]+/;
function c0(e, t) {
	for (var n = 0; (n = e.indexOf(t, n)) >= 0;) {
		var r = n + t.length;
		if ((n === 0 || s0.test(e[n - 1])) && (r === e.length || s0.test(e[r]))) {
			if (r === e.length) return e.substring(0, n - 1);
			e = e.substring(0, n) + e.substring(r + 1);
		} else n = r;
	}
	return e;
}
function l0(e) {
	var t = /* @__PURE__ */ new Set();
	for (let n of e.pending.values()) for (let r of n) t.add(e.items.get(r).e);
	return t;
}
function u0(e, t, n = !0) {
	for (var r = e.pending.size > 0 ? l0(e) : void 0, i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= x, eu(a, ag()), ul(a), a !== e.effect.last && ($(e, a.prev, a.next), $(e, e.effect.last, a), $(e, a, null))) : V(t[i], n);
	}
}
function d0(e, t) {
	if (e.outrogroups !== null) {
		for (let n of e.outrogroups) if (n.pending.has(t) || n.done.has(t)) return !0;
	}
	return !1;
}
var ev = /* @__PURE__ */ new WeakMap(), tv = {};
function nv() {
	var e = ev.get(ti ?? tv);
	if (e) return e;
	var t = uh();
	return ev.set(ti ?? tv, t), t;
}
function rv(e, t, n, r, i, a = null) {
	var o = e, s = /* @__PURE__ */ new Map();
	if (t & 4) {
		var c = e;
		o = E ? k(/* @__PURE__ */ dh(c)) : t_(c, uh());
	}
	E && nt();
	var l = null, u = /* @__PURE__ */ si(() => {
		var e = n();
		return ot(e) ? e : e == null ? [] : lt(e);
	}), d = /* @__PURE__ */ new Map(), f = 0;
	function p(e) {
		if (!(g.effect.f & 16384)) {
			if (g.pending.delete(e), f === 1) return;
			var n = K(u);
			g.fallback = l, function(e, t, n, r, i) {
				var a = !!(r & 8), o = t.length, s = e.items, c = iv(e.effect.first), l, u = null, d, f = [], p = [], m, h, g, _;
				if (a) for (_ = 0; _ < o; _ += 1) m = t[_], h = i(m, _), (g = s.get(h).e).f & 268435456 || (g.nodes?.a?.measure(), (d ??= /* @__PURE__ */ new Set()).add(g));
				for (_ = 0; _ < o; _ += 1) {
					if (m = t[_], h = i(m, _), g = s.get(h).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(g), t.done.delete(g);
					if (g.f & 8192 && (ul(g), a && (g.nodes?.a?.unfix(), (d ??= /* @__PURE__ */ new Set()).delete(g))), g.f & 268435456) {
						if (g.f ^= x, a && g.nodes?.a?.unfix(), g === c) ov(g, null, n), ul(g);
						else {
							var v = u ? u.next : c;
							g === e.effect.last && (e.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), $(e, u, g), $(e, g, v), ov(g, v, n), ul(g), u = g, f = [], p = [], c = iv(u.next);
							continue;
						}
					}
					if (g !== c) {
						if (l !== void 0 && l.has(g)) {
							if (f.length < p.length) {
								var y = p[0], b;
								u = y.prev;
								var S = f[0], ee = f[f.length - 1];
								for (b = 0; b < f.length; b += 1) ov(f[b], y, n);
								for (b = 0; b < p.length; b += 1) l.delete(p[b]);
								$(e, S.prev, ee.next), $(e, u, S), $(e, ee, y), c = y, u = ee, --_, f = [], p = [];
							} else l.delete(g), ov(g, c, n), $(e, g.prev, g.next), $(e, g, u === null ? e.effect.first : u.next), $(e, u, g), u = g;
							continue;
						}
						for (f = [], p = []; c !== null && c !== g;) (l ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = iv(c.next);
						if (c === null) continue;
					}
					g.f & 268435456 || f.push(g), u = g, c = iv(g.next);
				}
				if (e.outrogroups !== null) {
					for (let t of e.outrogroups) t.pending.size === 0 && (u0(e, lt(t.done)), e.outrogroups?.delete(t));
					e.outrogroups.size === 0 && (e.outrogroups = null);
				}
				if (c !== null || l !== void 0) {
					var C = [];
					if (l !== void 0) for (g of l) g.f & 8192 || C.push(g);
					for (; c !== null;) !(c.f & 268443648) && c !== e.fallback && C.push(c), c = iv(c.next);
					var w = C.length;
					if (w > 0) {
						var te = r & 4 && o === 0 ? n : null;
						if (a) {
							for (_ = 0; _ < w; _ += 1) {
								var ne = C[_].nodes?.a;
								ne?.measure(), ne?.capture_size();
							}
							for (_ = 0; _ < w; _ += 1) C[_].nodes?.a?.set_position();
							for (_ = 0; _ < w; _ += 1) C[_].nodes?.a?.set_transform();
						}
						(
						// ../../node_modules/svelte/src/internal/client/dom/blocks/each.js
						function(e, t, n) {
							for (var r = [], i = t.length, a, o = 0; o < i; o++) {
								let n = t[o];
								cl(n, () => {
									if (a) {
										if (a.pending.delete(n), a.done.add(n), a.pending.size === 0) {
											var t = e.outrogroups;
											u0(e, lt(a.done)), t.delete(a), t.size === 0 && (e.outrogroups = null);
										}
									} else r.push(n);
								}, !1);
							}
							if (r.length === i) {
								var s = n !== null && e.pending.size === 0;
								if (s) {
									var c = n, l = e_(c);
									ng(l), t_(l, c), e.items.clear();
								}
								u0(e, t, !s);
							} else {
								a = {
									pending: new Set(t),
									done: new Set(r)
								};
								for (let e of r) a.pending.delete(e);
								(e.outrogroups ??= /* @__PURE__ */ new Set()).add(a);
							}
						})(e, C, te);
					}
				}
				a && lr(() => {
					if (d !== void 0) for (g of d) g.nodes?.a?.apply();
				});
			}(g, n, o, t, r), l !== null && (n.length === 0 ? l.f & 268435456 ? (l.f ^= x, ov(l, null, o)) : ul(l) : cl(l, () => {
				l = null;
			})), h();
		}
	}
	function m(e) {
		g.pending.delete(e), g.effect.f & 16384 || h();
	}
	function h() {
		for (var e, t = g.effect.last; t !== null;) {
			var n = t.prev;
			if (t.f & 32 && t !== l) {
				if (!(t.f & 268435456)) break;
				!(e ??= l0(g)).has(t) && !d0(g, t) && V(t);
			}
			t = n;
		}
	}
	var g = {
		effect: tl(() => {
			var e = ++f === 1, c = K(u), h = c.length;
			let g = !1;
			E && at(o) === "[!" != (h === 0) && (o = it(), k(o), D(!1), g = !0);
			for (var _ = /* @__PURE__ */ new Set(), v = I, y = rg() || !1, b = 0; b < h; b += 1) {
				E && lg(O) === 8 && i_(O) === "]" && (o = O, g = !0, D(!1));
				var S = c[b], ee = r(S, b), C = e ? null : s.get(ee);
				C ? (C.v && aa(C.v, S), C.i && aa(C.i, b), y && v.unskip_effect(C.e)) : (C = av(s, e ? o : nv(), S, ee, b, i, t, n), e || (C.e.f |= x), y && v.unskip_new_effect(C.e), s.set(ee, C)), _.add(ee);
			}
			if (h === 0 && a && !l && (e ? l = nl(() => a(o)) : (l = nl(() => a(nv())), l.f |= x, y && v.unskip_new_effect(l))), y && l !== null && (h === 0 ? v.unskip_effect(l) : v.skip_effect(l)), h > _.size && function(e) {
				throw Error("https://svelte.dev/e/each_key_duplicate");
			}({
				a: "",
				b: "",
				value: ""
			}), E && h > 0 && k(it()), !e || y) {
				if (d.set(v, _), y) {
					if (s.size !== _.size) for (let [e, t] of s) _.has(e) || v.skip_effect(t.e);
					v.oncommit(p), v.ondiscard(m);
				} else if (p(v), v !== null && v.has_skipped_branches) {
					for (let e of _) {
						var w = s.get(e);
						w !== void 0 && v.unskip_effect(w.e);
					}
					h === 0 && l !== null && v.unskip_effect(l);
				}
			}
			g && D(!0), K(u);
		}),
		flags: t,
		items: s,
		pending: d,
		outrogroups: null,
		fallback: l
	};
	E && (o = O);
}
function iv(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function av(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? ta(n) : /* @__PURE__ */ na(n, !1, !1) : null, l = o & 2 ? ta(i) : null;
	return {
		v: c,
		i: l,
		e: nl(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function ov(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 268435456) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ eg(r);
		if (n_(a, r), r === i) return;
		r = o;
	}
}
function $(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
// ../../node_modules/svelte/src/internal/client/dom/elements/class.js
function sv(e, t, n, r, i, a) {
	var o = e[ae];
	if (E || o !== n || o === void 0) {
		var s = function(e, t, n) {
			var r = e == null ? "" : "" + e;
			if (t && (r = r ? r + " " + t : t), n) for (var i of Object.keys(n)) n[i] ? r = r ? r + " " + i : i : r.length && (r = c0(r, i));
			return r === "" ? null : r;
		}(n, r, a);
		E && s === a_(e, "class") || (s == null ? o_(e, "class") : t ? e.className = s : sg(e, "class", s)), e[ae] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && c_(e, c, l);
	}
	return a;
}
// ../../node_modules/svelte/src/internal/client/dom/elements/attributes.js
var cv = Symbol("is custom element"), lv = Symbol("is html"), uv = e ? "link" : "LINK";
function dv(e) {
	if (E) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, s_(e, "value")) {
					var n = e.value, r = /^(email|number|password|search|tel|text|url)$/.test(e.type);
					r && (e.value = n), ty(e, "value", null), r || (e.value = n);
				}
				if (s_(e, "checked")) {
					var i = e.checked;
					ty(e, "checked", null), e.checked = i;
				}
			}
		};
		e[ce] = n, lr(n), su();
	}
}
function ey(e, t, n) {
	var r = ny(e);
	t in r && r[t] === n || (r[t] = n, e[t] = n);
}
function ty(e, t, n, r) {
	var i = ny(e);
	if (!(E && (i[t] = a_(e, t), t === "src" || t === "srcset" || t === "href" && ug(e) === uv))) {
		var a = i[t];
		a !== (i[t] = n) && (n == null ? o_(e, t) : typeof n != "string" && function(e) {
			var t = a_(e, "is"), n = t || ug(e), r = ry.get(n);
			if (r) return r;
			r = /* @__PURE__ */ new Set(), customElements && (t || n.includes("-")) && !customElements.get(t || n.toLowerCase()) || ry.set(n, r);
			for (var i, a = e, o = Element.prototype; o !== a;) {
				for (var s in i = en(a)) i[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && r.add(s);
				a = rn(a);
			}
			return r;
		}(e).has(t) ? e[t] = n : (!E || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && sg(e, t, n));
	}
}
function ny(e) {
	return e[ie] ??= {
		[cv]: ug(e).includes("-"),
		[lv]: ti == null && e.namespaceURI === "http://www.w3.org/1999/xhtml"
	};
}
var ry = /* @__PURE__ */ new Map();
// ../../node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function iy(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	uu(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = ly(e) ? uy(a) : a, n(a), I !== null && r.add(I), await dm(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (E && e.defaultValue !== e.value || rh(t) == null && e.value) && (n(ly(e) ? uy(e.value) : e.value), I !== null && r.add(I)), el(() => {
		var n = t();
		e === document.activeElement && r.has(z) || ly(e) && n === uy(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
var ay = /* @__PURE__ */ new Set();
function oy(e, t, n, r, i = r) {
	var a = n.type === "checkbox", o = e;
	let s = !1;
	if (t !== null) for (var c of t) o = o[c] ??= [];
	o.push(n), uu(n, "change", () => {
		var e = n.__value;
		a && (e = cy(o, e, n.checked)), i(e);
	}, () => i(a ? [] : null)), el(() => {
		var e = r();
		E && n.defaultChecked !== n.checked ? s = !0 : a ? (e ||= [], n.checked = function(e, t) {
			return typeof t == "object" && t ? e.some((e) => e === t || ah(e) === t) : e.includes(t);
		}(e, n.__value)) : n.checked = function(e, t) {
			return Object.is(ah(e), ah(t));
		}(n.__value, e);
	}), lc(() => {
		var e = o.indexOf(n);
		e !== -1 && o.splice(e, 1);
	}), ay.has(o) || (ay.add(o), lr(() => {
		o.sort((e, t) => e.compareDocumentPosition(t) === 4 ? -1 : 1), ay.delete(o);
	})), lr(() => {
		if (s) {
			var e = a ? cy(o, e, n.checked) : o.find((e) => e.checked)?.__value;
			i(e);
		}
	});
}
function sy(e, t, n = t) {
	uu(e, "change", (t) => {
		n(t ? e.defaultChecked : e.checked);
	}), (E && e.defaultChecked !== e.checked || rh(t) == null) && n(e.checked), el(() => {
		e.checked = !!t();
	});
}
function cy(e, t, n) {
	for (var r = /* @__PURE__ */ new Set(), i = 0; i < e.length; i += 1) e[i].checked && r.add(e[i].__value);
	return n || r.delete(t), Array.from(r);
}
function ly(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function uy(e) {
	return e === "" ? null : +e;
}
// ../../node_modules/svelte/src/internal/client/reactivity/store.js
var dy = !1;
// ../../node_modules/svelte/src/internal/client/reactivity/props.js
function e2(e, t, n, r) {
	var i = !!(n & 8), a = !!(n & 16), o = r, s = !0, c = void 0, l = () => a ? (c ??= /* @__PURE__ */ ai(r), K(c)) : (s && (s = !1, o = a ? rh(r) : r), o);
	let u;
	if (i) {
		var d = te in e || re in e;
		u = j(e, t)?.set ?? (d && t in e ? (n) => e[t] = n : void 0);
	}
	var f, p = !1;
	i ? [f, p] = function(e) {
		var t = dy;
		try {
			return dy = !1, [e(), dy];
		} finally {
			dy = t;
		}
	}(() => e[t]) : f = e[t], f === void 0 && r !== void 0 && (f = l(), u && (function(e) {
		throw Error("https://svelte.dev/e/props_invalid_value");
	}({ key: t }), u(f)));
	var m = () => {
		var n = e[t];
		return n === void 0 ? l() : (s = !0, n);
	};
	if (!(n & 4)) return m;
	if (u) {
		var h = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!t || h || p) && u(t ? m() : e), e) : m();
		});
	}
	var g = (n & 1 ? ai : si)(m);
	i && K(g);
	var _ = U;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? K(g) : i ? q(e) : e;
			return F(g, n), o !== void 0 && (o = n), e;
		}
		return _.f & 16384 ? g.v : K(g);
	});
}
var t2 = class {
	#e;
	#t;
	#n;
	constructor(e) {
		var t = /* @__PURE__ */ new Map(), n = (e, n) => {
			var r = /* @__PURE__ */ na(n, !1, !1);
			return t.set(e, r), r;
		};
		let r = new Proxy({
			...e.props || {},
			$$events: {}
		}, {
			get(e, r) {
				return K(t.get(r) ?? n(r, Reflect.get(e, r)));
			},
			has(e, r) {
				return r === re || (K(t.get(r) ?? n(r, Reflect.get(e, r))), Reflect.has(e, r));
			},
			set(e, r, i) {
				return F(t.get(r) ?? n(r, i), i), Reflect.set(e, r, i);
			}
		}), i = {
			target: e.target,
			anchor: e.anchor,
			props: r,
			context: e.context,
			intro: e.intro ?? !1,
			recover: e.recover,
			transformError: e.transformError
		};
		this.#t = e.hydrate ? function(e, t) {
			t.intro = t.intro ?? !1;
			let n = t.target, r = E, i = O;
			try {
				for (var a = /* @__PURE__ */ dh(n); a && (lg(a) !== 8 || i_(a) !== "[");) a = /* @__PURE__ */ eg(a);
				if (!a) throw ue;
				D(!0), k(a);
				let r = t0(e, {
					...t,
					anchor: a
				});
				return D(!1), r;
			} catch (r) {
				if (r instanceof Error && r.message.split("\n").some((e) => e.startsWith("https://svelte.dev/e/"))) throw r;
				return r !== ue && console.warn("Failed to hydrate: ", r), t.recover === !1 && er(), ng(n), D(!1), e0(e, t);
			} finally {
				D(r), k(i);
			}
		}(e.component, i) : e0(e.component, i), e?.props?.$$host && e.sync !== !1 || os(), this.#e = r.$$events, this.#n = r;
		for (let e of Object.keys(this.#t)) e !== "$set" && e !== "$destroy" && e !== "$on" && dt(this, e, {
			get() {
				return this.#t[e];
			},
			set(t) {
				this.#t[e] = t;
			},
			enumerable: !0
		});
	}
	$set(e) {
		Object.assign(this.#n, e);
	}
	$on(e, t) {
		this.#e[e] = this.#e[e] || [];
		let n = (...e) => t.call(this, ...e);
		return this.#e[e].push(n), () => {
			this.#e[e] = this.#e[e].filter((e) => e !== n);
		};
	}
	$destroy() {
		(function(e, t) {
			let n = r0.get(e);
			return n ? (r0.delete(e), n(t)) : Promise.resolve();
		})(this.#t);
	}
}, 
// ../../node_modules/svelte/src/internal/client/dom/elements/custom-element.js
n2;
typeof HTMLElement == "function" && (n2 = class extends HTMLElement {
	$$ctor;
	$$s;
	$$c;
	$$cn = !1;
	$$d = {};
	$$r = !1;
	$$p_d = {};
	$$l = Object.create(null);
	$$l_u = /* @__PURE__ */ new Map();
	$$me;
	$$shadowRoot = null;
	constructor(e, t, n) {
		super(), this.$$ctor = e, this.$$s = t, n && (this.$$shadowRoot = this.attachShadow(n));
	}
	addEventListener(e, t, n) {
		if ((this.$$l[e] ??= []).push({
			listener: t,
			capture: r2(n)
		}), this.$$c) {
			let n = this.$$c.$on(e, t);
			this.$$l_u.set(t, n);
		}
		super.addEventListener(e, t, n);
	}
	removeEventListener(e, t, n) {
		if (super.removeEventListener(e, t, n), this.$$c) {
			let e = this.$$l_u.get(t);
			e && (e(), this.$$l_u.delete(t));
		}
		if (this.$$l[e]) {
			let r = r2(n);
			this.$$l[e] = this.$$l[e].filter((e) => e.listener !== t || e.capture !== r);
		}
	}
	async connectedCallback() {
		if (this.$$cn = !0, !this.$$c) {
			if (await Promise.resolve(), !this.$$cn || this.$$c) return;
			function e(e) {
				return (t) => {
					let n = ig("slot");
					e !== "default" && (n.name = e), Z(t, n);
				};
			}
			let t = {}, n = function(e) {
				let t = {};
				return e.childNodes.forEach((e) => {
					t[e.slot || "default"] = !0;
				}), t;
			}(this);
			for (let r of this.$$s) r in n && (r === "default" && !this.$$d.children ? (this.$$d.children = e(r), t.default = !0) : t[r] = e(r));
			for (let e of this.attributes) {
				let t = this.$$g_p(e.name);
				t in this.$$d || (this.$$d[t] = i2(t, e.value, this.$$p_d, "toProp"));
			}
			for (let e in this.$$p_d) !(e in this.$$d) && this[e] !== void 0 && (this.$$d[e] = this[e], delete this[e]);
			this.$$c = (
			// ../../node_modules/svelte/src/legacy/legacy-client.js
			function(e) {
				return new t2(e);
			})({
				component: this.$$ctor,
				target: this.$$shadowRoot || this,
				props: {
					...this.$$d,
					$$slots: t,
					$$host: this
				}
			}), this.$$me = function(e) {
				as.ensure();
				let t = cc(64 | b, e);
				return () => {
					V(t);
				};
			}(() => {
				el(() => {
					this.$$r = !0;
					for (let e of ut(this.$$c)) {
						if (!this.$$p_d[e]?.reflect) continue;
						this.$$d[e] = this.$$c[e];
						let t = i2(e, this.$$d[e], this.$$p_d, "toAttribute");
						t == null ? this.removeAttribute(this.$$p_d[e].attribute || e) : this.setAttribute(this.$$p_d[e].attribute || e, t);
					}
					this.$$r = !1;
				});
			});
			for (let e in this.$$l) for (let { listener: t } of this.$$l[e]) {
				let n = this.$$c.$on(e, t);
				this.$$l_u.set(t, n);
			}
			this.$$l = Object.create(null);
		}
	}
	attributeChangedCallback(e, t, n) {
		this.$$r || (e = this.$$g_p(e), this.$$d[e] = i2(e, n, this.$$p_d, "toProp"), this.$$c?.$set({ [e]: this.$$d[e] }));
	}
	disconnectedCallback() {
		this.$$cn = !1, Promise.resolve().then(() => {
			!this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
		});
	}
	$$g_p(e) {
		return ut(this.$$p_d).find((t) => this.$$p_d[t].attribute === e || !this.$$p_d[t].attribute && t.toLowerCase() === e) || e;
	}
});
function r2(e) {
	return typeof e == "boolean" ? e : !!e?.capture;
}
function i2(e, t, n, r) {
	let i = n[e]?.type;
	if (t = i === "Boolean" && typeof t != "boolean" ? t != null : t, !r || !n[e]) return t;
	if (r === "toAttribute") switch (i) {
		case "Object":
		case "Array": return t == null ? null : JSON.stringify(t);
		case "Boolean": return t ? "" : null;
		case "Number": return t ?? null;
		default: return t;
	}
	else switch (i) {
		case "Object":
		case "Array": return t && JSON.parse(t);
		case "Boolean": return t;
		case "Number": return t == null ? t : +t;
		default: return t;
	}
}
// ../../node_modules/@trpc/client/dist/httpBatchLink-B8OVS1vN.mjs
var a2 = () => {
	throw Error("Something went wrong. Please submit an issue at https://github.com/trpc/trpc/issues/new");
};
function o2(e) {
	let t = null, n = null, r = () => {
		clearTimeout(n), n = null, t = null;
	};
	function i() {
		let n = function(t) {
			let n = [[]], r = 0;
			for (;;) {
				let s = t[r];
				if (!s) break;
				let c = n[n.length - 1], l;
				if (s.aborted) {
					var i;
					(i = s.reject) == null || i.call(s, /* @__PURE__ */ Error("Aborted")), r++;
				} else {
					try {
						l = e.validate(c.concat(s).map((e) => e.key));
					} catch (e) {
						var a;
						(a = s.reject) == null || a.call(s, e), r++;
						continue;
					}
					if (l) c.push(s), r++;
					else if (c.length === 0) {
						var o;
						(o = s.reject) == null || o.call(s, /* @__PURE__ */ Error("Input is too big for a single dispatch")), r++;
					} else n.push([]);
				}
			}
			return n;
		}(t);
		r();
		for (let t of n) {
			if (!t.length) continue;
			let n = { items: t };
			for (let e of t) e.batch = n;
			e.fetch(n.items.map((e) => e.key)).then(async (e) => {
				await Promise.all(e.map(async (e, t) => {
					let r = n.items[t];
					try {
						var i;
						let t = await Promise.resolve(e);
						(i = r.resolve) == null || i.call(r, t);
					} catch (e) {
						var a;
						(a = r.reject) == null || a.call(r, e);
					}
					r.batch = null, r.reject = null, r.resolve = null;
				}));
				for (let e of n.items) {
					var t;
					(t = e.reject) == null || t.call(e, /* @__PURE__ */ Error("Missing result")), e.batch = null;
				}
			}).catch((e) => {
				for (let r of n.items) {
					var t;
					(t = r.reject) == null || t.call(r, e), r.batch = null;
				}
			});
		}
	}
	return { load: function(e) {
		let r = {
			aborted: !1,
			key: e,
			batch: null,
			resolve: a2,
			reject: a2
		}, a = new Promise((e, n) => {
			r.reject = n, r.resolve = e, (t ??= []).push(r);
		});
		return n ??= setTimeout(i), a;
	} };
}
// src/client.ts
async function s2(e, t) {
	if (t) {
		let { demo: e } = await import("./src-DFXrcxu3.js");
		return u({ links: [(await e()).link] });
	}
	let n = `${(e ?? "").replace(/\/$/, "")}/trpc`;
	return u({ links: [a({
		condition: (e) => e.type === "subscription",
		true: s({ url: n }),
		false: function(e) {
			let t = r(e), n = e.maxURLLength ?? 1e400, a = e.maxItems ?? 1e400;
			return () => {
				let r = (r) => ({
					validate(e) {
						if (n === 1e400 && a === 1e400) return !0;
						if (e.length > a) return !1;
						let i = e.map((e) => e.path).join(","), o = e.map((e) => e.input);
						return l1(tr(tr({}, t), {}, {
							type: r,
							path: i,
							inputs: o,
							signal: null
						})).length <= n;
					},
					async fetch(n) {
						let a = n.map((e) => e.path).join(","), o = n.map((e) => e.input), s = i(...n.map((e) => e.signal)), l = await c(tr(tr({}, t), {}, {
							path: a,
							inputs: o,
							type: r,
							headers() {
								return e.headers ? typeof e.headers == "function" ? e.headers({ opList: n }) : e.headers : {};
							},
							signal: s
						}));
						return (Array.isArray(l.json) ? l.json : n.map(() => l.json)).map((e) => ({
							meta: l.meta,
							json: e
						}));
					}
				}), s = {
					query: o2(r("query")),
					mutation: o2(r("mutation"))
				};
				return ({ op: e }) => le((n) => {
					/* istanbul ignore if -- @preserve */
					if (e.type === "subscription") throw Error("Subscriptions are unsupported by `httpLink` - use `httpSubscriptionLink` or `wsLink`");
					let r = new AbortController(), { signal: i, cleanup: a } = l(e.signal, r.signal), c = s[e.type].load(tr(tr({}, e), {}, { signal: i })), u = !1, f;
					return c.then((e) => {
						u = !0, f = e;
						let r = d(e.json, t.transformer.output);
						r.ok ? (n.next({
							context: e.meta,
							result: r.result
						}), n.complete()) : n.error(o.from(r.error, { meta: e.meta }));
					}).catch((e) => {
						u = !0, n.error(o.from(e, { meta: f?.meta }));
					}), () => {
						u || r.abort(), a();
					};
				});
			};
		}({ url: n })
	})] });
}
// src/format.ts
function c2(e) {
	if (e == null) return "";
	if (e <= 1) return "any minute now";
	if (e < 60) return `about ${e} min`;
	let t = Math.floor(e / 60), n = e % 60;
	return n ? `about ${t} h ${n} min` : `about ${t} h`;
}
function l2(e, t) {
	return e == null ? "" : new Date(e).toLocaleTimeString(t, {
		hour: "numeric",
		minute: "2-digit"
	});
}
// src/Widget.svelte
var u2 = /* @__PURE__ */ n("<p class=\"muted svelte-gxf5w3\">Give up your place? You'd have to join again at the end.</p> <button class=\"danger svelte-gxf5w3\">Yes, leave the line</button> <button class=\"ghost svelte-gxf5w3\">Keep my place</button>", 1), d2 = /* @__PURE__ */ n("<button class=\"ghost svelte-gxf5w3\"> </button>"), e4 = /* @__PURE__ */ n("<header class=\"svelte-gxf5w3\"><h1 class=\"name svelte-gxf5w3\"> </h1> <div> </div></header>"), t4 = /* @__PURE__ */ n("<p class=\"error svelte-gxf5w3\" role=\"alert\"> </p>"), n4 = /* @__PURE__ */ n("<p class=\"note svelte-gxf5w3\">No connection just now. Your place is safe; this page catches up by itself.</p>"), r4 = /* @__PURE__ */ n("<p class=\"big svelte-gxf5w3\"> </p> <p class=\"svelte-gxf5w3\">Expected around <b> </b> </p> <p class=\"muted svelte-gxf5w3\"> </p> <div class=\"actions svelte-gxf5w3\"><button class=\"svelte-gxf5w3\">I'm running late (+10 min)</button> <!></div>", 1), i4 = /* @__PURE__ */ n("<p class=\"big svelte-gxf5w3\">It's your turn</p> <p class=\"svelte-gxf5w3\"> </p> <div class=\"actions svelte-gxf5w3\"><!></div>", 1), a4 = /* @__PURE__ */ n("<p class=\"big svelte-gxf5w3\">You're in the chair</p> <p class=\"muted svelte-gxf5w3\"> </p>", 1), o4 = /* @__PURE__ */ n("<p class=\"big svelte-gxf5w3\"> </p> <div class=\"actions svelte-gxf5w3\"><button class=\"svelte-gxf5w3\">Join again</button></div>", 1), s4 = /* @__PURE__ */ n("<div><div class=\"code svelte-gxf5w3\" aria-label=\"Your number\"> </div> <!></div>"), c4 = /* @__PURE__ */ n("<label class=\"svc svelte-gxf5w3\"><input type=\"radio\" name=\"svc\" class=\"svelte-gxf5w3\"/> <span> </span><span class=\"wait svelte-gxf5w3\"> </span></label>"), l4 = /* @__PURE__ */ n("<label class=\"svelte-gxf5w3\">Mobile number <input type=\"tel\" placeholder=\"+44 7700 900123\" autocomplete=\"tel\" required=\"\" class=\"svelte-gxf5w3\"/></label> <p class=\"muted small svelte-gxf5w3\">Used only for that one text, and deleted when your visit ends.</p>", 1), u4 = /* @__PURE__ */ n("<form class=\"svelte-gxf5w3\"><label class=\"svelte-gxf5w3\">Your name <input required=\"\" maxlength=\"40\" autocomplete=\"given-name\" class=\"svelte-gxf5w3\"/></label> <fieldset class=\"svelte-gxf5w3\"><legend class=\"svelte-gxf5w3\">What would you like?</legend> <!></fieldset> <label class=\"svelte-gxf5w3\">People <input type=\"number\" min=\"1\" max=\"12\" class=\"svelte-gxf5w3\"/></label> <label class=\"check svelte-gxf5w3\"><input type=\"checkbox\" class=\"svelte-gxf5w3\"/> Text me when I'm next</label> <!> <button type=\"submit\" class=\"svelte-gxf5w3\"> </button> <p class=\"muted small svelte-gxf5w3\"> </p></form>"), d4 = /* @__PURE__ */ n("<p class=\"muted svelte-gxf5w3\">Loading the line…</p>"), e3 = /* @__PURE__ */ n("<section class=\"ww svelte-gxf5w3\" aria-live=\"polite\"><!> <!> <!> <!></section>"), t3 = {
	hash: "svelte-gxf5w3",
	code: ".ww.svelte-gxf5w3 {font:15px/1.45 system-ui, -apple-system, \"Segoe UI\", sans-serif;color:#18202a;max-width:380px;margin:0 auto;padding:18px;}header.svelte-gxf5w3 {margin-bottom:14px;}.name.svelte-gxf5w3 {margin:0;font-weight:700;font-size:19px;}.state.svelte-gxf5w3 {font-size:13px;margin-top:2px;}.state.open.svelte-gxf5w3 {color:#16794a;}.state.closed.svelte-gxf5w3 {color:#a4361b;}form.svelte-gxf5w3, .ticket.svelte-gxf5w3 {display:flex;flex-direction:column;gap:12px;}label.svelte-gxf5w3 {display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600;}input.svelte-gxf5w3:not([type]), input[type=\"tel\"].svelte-gxf5w3, input[type=\"number\"].svelte-gxf5w3 {font:inherit;font-weight:400;padding:10px 12px;border:1px solid #cfd8e3;border-radius:10px;}fieldset.svelte-gxf5w3 {border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:6px;}legend.svelte-gxf5w3 {font-size:14px;font-weight:600;margin-bottom:6px;}.svc.svelte-gxf5w3 {flex-direction:row;align-items:center;gap:10px;font-weight:500;border:1px solid #dfe6ee;border-radius:10px;padding:10px 12px;cursor:pointer;}.svc.svelte-gxf5w3:has(input:where(.svelte-gxf5w3):checked) {border-color:#1f6feb;background:#eef4ff;}.svc.svelte-gxf5w3 .wait:where(.svelte-gxf5w3) {margin-left:auto;color:#5b6b7c;font-weight:400;font-size:13px;}.check.svelte-gxf5w3 {flex-direction:row;align-items:center;gap:8px;font-weight:500;}button.svelte-gxf5w3 {font:inherit;font-weight:600;border:0;border-radius:10px;padding:12px;background:#1f6feb;color:#fff;cursor:pointer;}button.svelte-gxf5w3:disabled {opacity:.55;cursor:default;}button.ghost.svelte-gxf5w3 {background:#fff;color:#1f2937;border:1px solid #cfd8e3;}.actions.svelte-gxf5w3 {display:flex;flex-direction:column;gap:8px;}.code.svelte-gxf5w3 {font-size:54px;font-weight:800;letter-spacing:1px;text-align:center;padding:10px 0;border-radius:16px;background:#f2f5f9;}.status-notified.svelte-gxf5w3 .code:where(.svelte-gxf5w3) {background:#fff4d6;color:#8a5a00;}.status-serving.svelte-gxf5w3 .code:where(.svelte-gxf5w3) {background:#e7f6ee;color:#16794a;}.big.svelte-gxf5w3 {font-size:22px;font-weight:700;margin:0;text-align:center;}p.svelte-gxf5w3 {margin:0;}.muted.svelte-gxf5w3 {color:#5b6b7c;}.small.svelte-gxf5w3 {font-size:12.5px;}button.danger.svelte-gxf5w3 {background:#a4361b;}.note.svelte-gxf5w3 {color:#6b4a00;background:#fff8e6;padding:10px 12px;border-radius:10px;margin-bottom:10px;}.error.svelte-gxf5w3 {color:#a4361b;background:#fdeee9;padding:10px 12px;border-radius:10px;margin-bottom:10px;}"
};
au(["click"]), customElements.define("waitwell-widget", function(e, t, n, r, i, a) {
	let o = class extends n2 {
		constructor() {
			super(e, n, i), this.$$p_d = t;
		}
		static get observedAttributes() {
			return ut(t).map((e) => (t[e].attribute || e).toLowerCase());
		}
	};
	return ut(t).forEach((e) => {
		dt(o.prototype, e, {
			get() {
				return this.$$c && e in this.$$c ? this.$$c[e] : this.$$d[e];
			},
			set(n) {
				n = i2(e, n, t), this.$$d[e] = n;
				var r = this.$$c;
				r && (j(r, e)?.get ? r[e] = n : r.$set({ [e]: n }));
			}
		});
	}), r.forEach((e) => {
		dt(o.prototype, e, { get() {
			return this.$$c?.[e];
		} });
	}), e.element = o, o;
}(function(e, t) {
	rr(t, !0), (
	// ../../node_modules/svelte/src/internal/client/dom/css.js
	function(e, t) {
		(function(e) {
			return cc(4, e);
		})(() => {
			e = U?.parent?.nodes?.start ?? e;
			var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
			if (!r.querySelector("#" + t.hash)) {
				let e = ig("style");
				e.id = t.hash, e.textContent = t.code, t_(r, e);
			}
		});
	})(e, t3);
	let n = [], r = e2(t, "api", 7, ""), i = e2(t, "location", 7, "harbour-street"), a = e2(t, "demo", 7, !1), o = null, s = /* @__PURE__ */ P(null), c = /* @__PURE__ */ P(null), l = /* @__PURE__ */ P(""), u = /* @__PURE__ */ P(!1), d = /* @__PURE__ */ P(!1), f = /* @__PURE__ */ P(!1), p = /* @__PURE__ */ P(q(Date.now())), m = /* @__PURE__ */ P(""), h = /* @__PURE__ */ P(""), g = /* @__PURE__ */ P(1), _ = /* @__PURE__ */ P(""), v = /* @__PURE__ */ P(!1), y = () => `waitwell:${i()}`, b = null, x, S;
	function ee() {
		try {
			return JSON.parse(localStorage.getItem(y()) ?? "null");
		} catch {
			return null;
		}
	}
	function C(e) {
		b?.unsubscribe(), clearTimeout(S), b = o.ticket.watch.subscribe(e, {
			onData: (e) => {
				F(c, q(e)), F(d, !1);
			},
			onError: (t) => {
				t.data?.code === "NOT_FOUND" ? (localStorage.removeItem(y()), F(c, null)) : (F(d, !0), S = setTimeout(() => C(e), 5e3));
			}
		});
	}
	function w() {
		let e = `${y()}:joining`, t = localStorage.getItem(e) ?? crypto.randomUUID();
		return localStorage.setItem(e, t), t;
	}
	async function te() {
		F(s, q(await o.location.get.query({ slug: i() }))), !K(h) && K(s).services[0] && F(h, q(K(s).services[0].id));
	}
	a0(async () => {
		x = setInterval(() => F(p, q(Date.now())), 15e3);
		try {
			o = await s2(r(), a()), await te();
			let e = ee();
			e && C(e);
		} catch {
			F(l, "Couldn't reach the waitlist. Please ask at the desk.");
		}
	}), function(e) {
		M === null && un({ name: "onDestroy" }), a0(() => () => rh(e));
	}(() => {
		b?.unsubscribe(), clearInterval(x), clearTimeout(S);
	});
	async function ne(e) {
		e.preventDefault(), F(l, ""), F(u, !0);
		try {
			let e = await o.queue.join.mutate({
				slug: i(),
				name: K(m),
				serviceId: K(h),
				partySize: K(g),
				smsConsent: K(v),
				phone: K(v) && K(_) ? K(_) : void 0,
				idempotencyKey: w()
			}), t = {
				ticketId: e.ticket.id,
				secret: e.secret
			};
			localStorage.setItem(y(), JSON.stringify(t)), localStorage.removeItem(`${y()}:joining`), F(c, q(e.ticket)), C(t);
		} catch (e) {
			F(l, q(ae(e)));
		} finally {
			F(u, !1);
		}
	}
	async function re(e) {
		let t = ee();
		if (t) {
			F(u, !0), F(l, "");
			try {
				F(c, q(await o.ticket[e].mutate(t)));
			} catch (e) {
				F(l, q(ae(e)));
			} finally {
				F(u, !1), F(f, !1);
			}
		}
	}
	function ie() {
		clearTimeout(S), localStorage.removeItem(y()), b?.unsubscribe(), F(c, null), F(m, ""), te();
	}
	function ae(e) {
		let t = e instanceof Error ? e.message : String(e);
		try {
			let e = JSON.parse(t);
			if (Array.isArray(e)) return e.map((e) => e.message).join(". ");
		} catch {}
		return t;
	}
	let oe = /* @__PURE__ */ oi(() => K(c)?.etaMs ? Math.max(0, Math.round((K(c).etaMs - K(p)) / 6e4)) : null), se = /* @__PURE__ */ oi(() => K(c)?.arriveByMs ? Math.max(0, Math.round((K(c).arriveByMs - K(p)) / 6e4)) : null);
	var ce = {
		get api() {
			return r();
		},
		set api(e = "") {
			r(e), os();
		},
		get location() {
			return i();
		},
		set location(e = "harbour-street") {
			i(e), os();
		},
		get demo() {
			return a();
		},
		set demo(e = !1) {
			a(e), os();
		}
	}, le = e3();
	{
		let e = (e, t = sn) => {
			var n = function() {
				if (E) return c1(O, null), O;
				var e = ag(), t = og(""), n = uh();
				return t_(e, t), t_(e, n), c1(t, n), e;
			}(), r = tg(n), i = (e) => {
				var t = u2(), n = X(tg(t), 2), r = X(n, 2);
				B(() => {
					ey(n, "disabled", K(u)), ey(r, "disabled", K(u));
				}), n1("click", n, () => re("leave")), n1("click", r, () => F(f, !1)), Z(e, t);
			}, a = (e) => {
				var n = d2(), r = Y(n, !0);
				B(() => {
					ey(n, "disabled", K(u)), Q(r, t());
				}), n1("click", n, () => F(f, !0)), Z(e, n);
			};
			o0(r, (e) => {
				K(f) ? e(i) : e(a, -1);
			}), Z(e, n);
		};
		var ue = J(le), T = (e) => {
			var t = e4(), n = J(t), r = Y(n, !0), i = X(n, 2), a = Y(i, !0);
			A(t), B(() => {
				Q(r, K(s).name), sv(i, 1, `state ${K(s).open ? "open" : "closed"}`, "svelte-gxf5w3"), Q(a, K(s).open ? "Taking walk-ins" : "Not taking walk-ins");
			}), Z(e, t);
		};
		o0(ue, (e) => {
			K(s) && e(T);
		});
		var de = X(ue, 2), D = (e) => {
			var t = t4(), n = Y(t, !0);
			B(() => Q(n, K(l))), Z(e, t);
		};
		o0(de, (e) => {
			K(l) && e(D);
		});
		var et = X(de, 2), tt = (e) => {
			Z(e, n4());
		};
		o0(et, (e) => {
			K(d) && K(c) && e(tt);
		});
		var k = X(et, 2), nt = (t) => {
			var n = s4(), r = J(n), i = Y(r, !0), a = X(r, 2), o = (t) => {
				var n = r4(), r = tg(n), i = Y(r), a = X(r, 2), o = X(J(a)), s = Y(o, !0), l = X(o);
				A(a);
				var d = X(a, 2), f = Y(d), p = X(d, 2), m = J(p), h = X(m, 2);
				e(h, () => "Leave the line"), A(p), B((e, t, n) => {
					Q(i, `You're ${e ?? ""} in line`), Q(s, t), Q(l, `, ${n ?? ""}.`), Q(f, `${K(c).serviceName ?? ""} for ${K(c).name ?? ""}. You can wait wherever you like; we'll update this page as the line moves.`), ey(m, "disabled", K(u) || !K(c).canRunLate);
				}, [
					() => function(e) {
						let t = [
							"th",
							"st",
							"nd",
							"rd"
						], n = e % 100;
						return e + (t[(n - 20) % 10] || t[n] || t[0]);
					}(K(c).position ?? 1),
					() => l2(K(c).etaMs),
					() => ((e) => c2(e))(K(oe))
				]), n1("click", m, () => re("runLate")), Z(t, n);
			}, s = (t) => {
				var n = i4(), r = X(tg(n), 2), i = Y(r), a = X(r, 2), o = J(a);
				e(o, () => "I can't make it"), A(a), B((e) => Q(i, `Please come in ${e ?? ""} and show your number.`), [() => K(se) != null && K(se) > 0 ? `within ${K(se)} min (by ${l2(K(c).arriveByMs)})` : "now"]), Z(t, n);
			}, l = (e) => {
				var t = a4(), n = Y(X(tg(t), 2));
				B((e) => Q(n, `Enjoy your ${e ?? ""}.`), [() => K(c).serviceName.toLowerCase()]), Z(e, t);
			}, d = (e) => {
				var t = o4(), n = tg(t), r = Y(n, !0), i = Y(X(n, 2));
				B(() => Q(r, K(c).status === "done" ? "Thanks for coming in" : K(c).status === "left" ? "You've left the line" : "We missed you")), n1("click", i, ie), Z(e, t);
			};
			o0(a, (e) => {
				K(c).status === "waiting" ? e(o) : K(c).status === "notified" ? e(s, 1) : K(c).status === "serving" ? e(l, 2) : e(d, -1);
			}), A(n), B(() => {
				sv(n, 1, `ticket status-${K(c).status ?? ""}`, "svelte-gxf5w3"), Q(i, K(c).code);
			}), Z(t, n);
		}, it = (e) => {
			var t = u4(), r = J(t), i = X(J(r));
			dv(i), A(r);
			var a = X(r, 2);
			rv(X(J(a), 2), 17, () => K(s).services, (e) => e.id, (e, t) => {
				var r = c4(), i = J(r);
				dv(i);
				var a, o = X(i, 2), s = Y(o, !0), c = Y(X(o), !0);
				A(r), B(() => {
					a !== (a = K(t).id) && (i.value = (i.__value = a) ?? ""), Q(s, K(t).name), Q(c, K(t).waitMin === 0 ? "No wait" : `~${K(t).waitMin} min wait`);
				}), oy(n, [], i, () => (K(t).id, K(h)), (e) => F(h, i.type === "checkbox" ? function(e, t) {
					if (ot(e) && t.some((e) => typeof e == "object" && !!e)) {
						var n = /* @__PURE__ */ new Map();
						for (var r of e) {
							var i = ah(r);
							i !== r && n.set(i, r);
						}
						for (var a = 0; a < t.length; a++) t[a] = n.get(t[a]) ?? t[a];
					}
					return q(t);
				}(K(h), e) : e)), Z(e, r);
			}), A(a);
			var o = X(a, 2), c = X(J(o));
			dv(c), A(o);
			var l = X(o, 2), d = J(l);
			dv(d), rt(), A(l);
			var f = X(l, 2), p = (e) => {
				var t = l4(), n = tg(t), r = X(J(n));
				dv(r), A(n), rt(2), iy(r, () => K(_), (e) => F(_, e)), Z(e, t);
			};
			o0(f, (e) => {
				K(v) && e(p);
			});
			var y = X(f, 2), b = Y(y, !0), x = Y(X(y, 2));
			A(t), B(() => {
				ey(y, "disabled", K(u) || !K(s).open), Q(b, K(u) ? "Joining…" : "Join the line"), Q(x, `${K(s).waiting ?? ""} ${K(s).waiting === 1 ? "person" : "people"} waiting · ${K(s).staffOnDuty ?? ""} on duty`);
			}), function(e, t, n, r, i) {
				var a = {
					capture: r,
					passive: i
				}, o = t1(e, t, n, a);
				ti == null && (t === document.body || t === window || t === document || typeof HTMLMediaElement < "u" && t instanceof HTMLMediaElement) && lc(() => {
					{
						let e = t, n = o, r = a;
						e.removeEventListener("submit", n, r);
					}
				});
			}("submit", t, ne), iy(i, () => K(m), (e) => F(m, e)), iy(c, () => K(g), (e) => F(g, e)), sy(d, () => K(v), (e) => F(v, e)), Z(e, t);
		}, at = (e) => {
			Z(e, d4());
		};
		o0(k, (e) => {
			K(c) ? e(nt) : K(s) ? e(it, 1) : K(l) || e(at, 2);
		}), A(le);
	}
	return Z(e, le), ir(ce);
}, {
	api: { type: "String" },
	location: { type: "String" },
	demo: { type: "Boolean" }
}, [], [], { mode: "open" }));
export { l2 as formatClock, c2 as formatWait };
