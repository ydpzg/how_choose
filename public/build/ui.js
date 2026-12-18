// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator, h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var ee = b.prototype = new y();
	ee.constructor = b, g(ee, v.prototype), ee.isPureReactComponent = !0;
	var te = Array.isArray;
	function ne() {}
	var x = {
		H: null,
		A: null,
		T: null,
		S: null
	}, re = Object.prototype.hasOwnProperty;
	function S(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function C(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var w = /\/+/g;
	function ie(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function ae(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(ne, ne) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function oe(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, oe(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ie(e, 0) : a, te(o) ? (i = "", c != null && (i = c.replace(w, "$&/") + "/"), oe(o, r, i, "", function(e) {
			return e;
		})) : o != null && (C(o) && (o = function(e, t) {
			return S(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(w, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (te(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ie(a, u), c += oe(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ie(a, u++), c += oe(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return oe(ae(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function T(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return oe(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function se(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ce = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function le(e) {
		var t = x.T, n = {};
		n.types = t === null ? null : t.types, x.T = n;
		try {
			var r = e(), i = x.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ne, ce);
		} catch (e) {
			ce(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), x.T = t;
		}
	}
	function E(e) {
		var t = x.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else le(E.bind(null, e));
	}
	var ue = {
		map: T,
		forEach: function(e, t, n) {
			T(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return T(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return T(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!C(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ue, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = x, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return x.H.useMemoCache(e);
		}
	}, e.addTransitionType = E, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !re.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return S(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) re.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return S(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = C, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: se
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = le, e.unstable_useCacheRefresh = function() {
		return x.H.useCacheRefresh();
	}, e.use = function(e) {
		return x.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return x.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return x.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return x.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return x.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return x.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return x.H.useEffectEvent(e);
	}, e.useId = function() {
		return x.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return x.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return x.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return x.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return x.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return x.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return x.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return x.H.useRef(e);
	}, e.useState = function(e) {
		return x.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return x.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return x.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, te || (te = !0, w());
			else {
				var t = n(l);
				t !== null && oe(ee, t.startTime - e);
			}
		}
	}
	var te = !1, ne = -1, x = 5, re = -1;
	function S() {
		return g ? !0 : !(e.unstable_now() - re < x);
	}
	function C() {
		if (g = !1, te) {
			var t = e.unstable_now();
			re = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && S());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && oe(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? w() : te = !1;
			}
		}
	}
	var w;
	if (typeof y == "function") w = function() {
		y(C);
	};
	else if (typeof MessageChannel < "u") {
		var ie = new MessageChannel(), ae = ie.port2;
		ie.port1.onmessage = C, w = function() {
			ae.postMessage(null);
		};
	} else w = function() {
		_(C, 0);
	};
	function oe(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : x = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, oe(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, w()))), r;
	}, e.unstable_shouldYield = S, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : r === s ? s : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = l(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function l(e) {
		var t = e.alternate;
		if (!t) {
			if ((t = a(e)) === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var o = n.return;
			if (o === null) break;
			var s = o.alternate;
			if (s === null) {
				if ((r = o.return) !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (o.child === s.child) {
				for (s = o.child; s;) {
					if (s === n) return c(o), e;
					if (s === r) return c(o), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = o, r = s;
			else {
				for (var l = !1, u = o.child; u;) {
					if (u === n) {
						l = !0, n = o, r = s;
						break;
					}
					if (u === r) {
						l = !0, r = o, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!l) {
					for (u = s.child; u;) {
						if (u === n) {
							l = !0, n = s, r = o;
							break;
						}
						if (u === r) {
							l = !0, r = s, n = o;
							break;
						}
						u = u.sibling;
					}
					if (!l) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = d(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function p(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function g(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function _(e) {
		var t = [null, null], n = h(e);
		return n === null || v(t, e, n.child, { foundSelf: !1 }), t;
	}
	function v(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && v(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function y(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var b = null, ee = null;
	function te(e, t, n) {
		return e === n || e === t && (b = e, !0);
	}
	function ne(e, t, n) {
		return e === n ? (ee = e, !1) : e === t && (ee !== null && (b = e), !0);
	}
	function x(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function re(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var S = Object.assign, C = Symbol.for("react.element"), w = Symbol.for("react.transitional.element"), ie = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), T = Symbol.for("react.profiler"), se = Symbol.for("react.consumer"), ce = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), E = Symbol.for("react.suspense"), ue = Symbol.for("react.suspense_list"), de = Symbol.for("react.memo"), fe = Symbol.for("react.lazy"), pe = Symbol.for("react.activity"), me = Symbol.for("react.legacy_hidden"), he = Symbol.for("react.memo_cache_sentinel"), ge = Symbol.for("react.view_transition"), _e = Symbol.for("react.recoverable"), ve = Symbol.iterator;
	function ye(e) {
		return typeof e != "object" || !e ? null : typeof (e = ve && e[ve] || e["@@iterator"]) == "function" ? e : null;
	}
	var be = Symbol.for("react.client.reference");
	function xe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === be ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ae: return "Fragment";
			case T: return "Profiler";
			case oe: return "StrictMode";
			case E: return "Suspense";
			case ue: return "SuspenseList";
			case pe: return "Activity";
			case ge: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ie: return "Portal";
			case ce: return e.displayName || "Context";
			case se: return (e._context.displayName || "Context") + ".Consumer";
			case le:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case de: return (t = e.displayName || null) === null ? xe(e.type) || "Memo" : t;
			case fe:
				t = e._payload, e = e._init;
				try {
					return xe(e(t));
				} catch {}
		}
		return null;
	}
	var Se = Array.isArray, D = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ce = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, we = [], Te = -1;
	function Ee(e) {
		return { current: e };
	}
	function et(e) {
		0 > Te || (e.current = we[Te], we[Te] = null, Te--);
	}
	function k(e, t) {
		Te++, we[Te] = e.current, e.current = t;
	}
	var tt = Ee(null), nt = Ee(null), rt = Ee(null), it = Ee(null);
	function at(e, t) {
		switch (k(rt, t), k(nt, e), k(tt, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? ib(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = ib(t), e = ab(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		et(tt), k(tt, e);
	}
	function ot() {
		et(tt), et(nt), et(rt);
	}
	function st(e) {
		var t = e.memoizedState;
		t !== null && (_5._currentValue = t.memoizedState, k(it, e)), t = tt.current;
		var n = ab(t, e.type);
		t !== n && (k(nt, e), k(tt, n));
	}
	function ct(e) {
		nt.current === e && (et(tt), et(nt)), it.current === e && (et(it), _5._currentValue = Ce);
	}
	var lt, ut;
	function dt(e) {
		if (lt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			lt = t && t[1] || "", ut = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + lt + e + ut;
	}
	var ft = !1;
	function pt(e, t) {
		if (!e || ft) return "";
		ft = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			ft = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? dt(n) : "";
	}
	function mt(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return dt(e.type);
			case 16: return dt("Lazy");
			case 13: return e.child !== t && t !== null ? dt("Suspense Fallback") : dt("Suspense");
			case 19: return dt("SuspenseList");
			case 0:
			case 15: return pt(e.type, !1);
			case 11: return pt(e.type.render, !1);
			case 1: return pt(e.type, !0);
			case 31: return dt("Activity");
			case 30: return dt("ViewTransition");
			default: return "";
		}
	}
	function ht(e) {
		try {
			var t = "", n = null;
			do
				t += mt(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var gt = Object.prototype.hasOwnProperty, _t = t.unstable_scheduleCallback, vt = t.unstable_cancelCallback, yt = t.unstable_shouldYield, bt = t.unstable_requestPaint, xt = t.unstable_now, St = t.unstable_getCurrentPriorityLevel, Ct = t.unstable_ImmediatePriority, wt = t.unstable_UserBlockingPriority, Tt = t.unstable_NormalPriority, Et = t.unstable_LowPriority, en = t.unstable_IdlePriority, tn = t.log, nn = t.unstable_setDisableYieldValue, rn = null, an = null;
	function on(e) {
		if (typeof tn == "function" && nn(e), an && typeof an.setStrictMode == "function") try {
			an.setStrictMode(rn, e);
		} catch {}
	}
	var sn = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (cn(e) / ln | 0) | 0;
	}, cn = Math.log, ln = Math.LN2, un = 256, dn = 262144, fn = 4194304;
	function pn(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function mn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = pn(n)) : i = pn(o) : i = pn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = pn(n)) : i = pn(o) : i = pn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function hn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function gn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - sn(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function _n(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function vn() {
		var e = fn;
		return !((fn <<= 1) & 62914560) && (fn = 4194304), e;
	}
	function yn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function bn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function xn(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - sn(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Sn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Sn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - sn(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function Cn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - sn(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function wn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : Tn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Tn(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function En(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function er() {
		var e = O.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : a7(e.type) : e;
	}
	function tr(e, t) {
		var n = O.p;
		try {
			return O.p = e, t();
		} finally {
			O.p = n;
		}
	}
	var nr = Math.random().toString(36).slice(2), rr = "__reactFiber$" + nr, ir = "__reactProps$" + nr, ar = "__reactContainer$" + nr, or = "__reactEvents$" + nr, sr = "__reactListeners$" + nr, cr = "__reactHandles$" + nr, lr = "__reactResources$" + nr, ur = "__reactMarker$" + nr, dr = "__reactLoad$" + nr;
	function fr(e) {
		delete e[rr], delete e[ir], delete e[sr], delete e[cr];
	}
	function pr(e) {
		var t;
		if (t = e[rr]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ar] || n[rr]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ax(e); e !== null;) {
					if (n = e[rr]) return n;
					e = ax(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function mr(e) {
		if (e = e[rr] || e[ar]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function hr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function gr(e) {
		var t = e[lr];
		return t ||= e[lr] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function _r(e) {
		e[ur] = !0;
	}
	function vr(e) {
		e[dr] = void 0;
	}
	var yr = /* @__PURE__ */ new Set(), br = {};
	function xr(e, t) {
		Sr(e, t), Sr(e + "Capture", t);
	}
	function Sr(e, t) {
		for (br[e] = t, e = 0; e < t.length; e++) yr.add(t[e]);
	}
	var Cr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), wr = {}, Tr = {};
	function Er(e) {
		return gt.call(Tr, e) ? !0 : gt.call(wr, e) ? !1 : Cr.test(e) ? Tr[e] = !0 : (wr[e] = !0, !1);
	}
	var A = !1;
	function ei() {
		var e = A;
		return A = !1, e;
	}
	function ti(e, t, n) {
		if (Er(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function ni(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function ri(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function ii(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ai(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function oi(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function si(e) {
		if (!e._valueTracker) {
			var t = ai(e) ? "checked" : "value";
			e._valueTracker = oi(e, t, "" + e[t]);
		}
	}
	function ci(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ai(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var li = /[\n"\\]/g;
	function ui(e) {
		return e.replace(li, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function di(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + ii(t)) : e.value !== "" + ii(t) && (e.value = "" + ii(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : pi(e, ii(n)) : o === "number" && e.value == t ? pi(e, ii(e.value)) : pi(e, ii(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + ii(s) : e.removeAttribute("name");
	}
	function fi(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				si(e);
				return;
			}
			n = n == null ? "" : "" + ii(n), t = t == null ? n : "" + ii(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), si(e);
	}
	function pi(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function mi(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + ii(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function hi(e, t, n) {
		t != null && ((t = "" + ii(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + ii(n);
	}
	function gi(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (Se(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = ii(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), si(e);
	}
	function j(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var _i = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function vi(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || _i.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function yi(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", A = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (vi(e, a, r), A = !0);
		} else for (var o in t) t.hasOwnProperty(o) && vi(e, o, t[o]);
	}
	function bi(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var xi = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Si = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Ci(e) {
		return Si.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function wi() {}
	var Ti = null;
	function Ei(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var ea = null, ta = null;
	function M(e) {
		var t = mr(e);
		if (t && (e = t.stateNode)) {
			var n = e[ir] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (di(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + ui("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[ir] || null;
								if (!a) throw Error(i(90));
								di(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && ci(r);
					}
					break;
				case "textarea":
					hi(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && mi(e, !!n.multiple, t, !1);
			}
		}
	}
	var na = !1;
	function ra(e, t, n) {
		if (na) return e(t, n);
		na = !0;
		try {
			return e(t);
		} finally {
			if (na = !1, (ea !== null || ta !== null) && (l4(), ea && (t = ea, e = ta, ta = ea = null, M(t), e))) for (t = 0; t < e.length; t++) M(e[t]);
		}
	}
	function ia(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[ir] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var aa = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, oa = !1;
	if (aa) try {
		var sa = {};
		Object.defineProperty(sa, "passive", { get: function() {
			oa = !0;
		} }), window.addEventListener("test", sa, sa), window.removeEventListener("test", sa, sa);
	} catch {
		oa = !1;
	}
	var ca = null, la = null, N = null;
	function ua() {
		if (N) return N;
		var e, t = la, n = t.length, r, i = "value" in ca ? ca.value : ca.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return N = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function da(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function fa() {
		return !0;
	}
	function pa() {
		return !1;
	}
	function ma(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? fa : pa, this.isPropagationStopped = pa, this;
		}
		return S(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = fa);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = fa);
			},
			persist: function() {},
			isPersistent: fa
		}), t;
	}
	var ha = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ga = ma(ha), _a = S({}, ha, {
		view: 0,
		detail: 0
	}), va = ma(_a), ya, ba, xa, Sa = S({}, _a, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: io,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== xa && (xa && e.type === "mousemove" ? (ya = e.screenX - xa.screenX, ba = e.screenY - xa.screenY) : ba = ya = 0, xa = e), ya);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : ba;
		}
	}), Ca = ma(Sa), wa = ma(S({}, Sa, { dataTransfer: 0 })), Ta = ma(S({}, _a, { relatedTarget: 0 })), Ea = ma(S({}, ha, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), eo = ma(S({}, ha, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), to = ma(S({}, ha, { data: 0 })), no = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, P = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, ro = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function F(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ro[e]) ? !!t[e] : !1;
	}
	function io() {
		return F;
	}
	var I = ma(S({}, _a, {
		key: function(e) {
			if (e.key) {
				var t = no[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = da(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? P[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: io,
		charCode: function(e) {
			return e.type === "keypress" ? da(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? da(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), ao = ma(S({}, Sa, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), oo = ma(S({}, ha, { submitter: 0 })), so = ma(S({}, _a, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: io
	})), co = ma(S({}, ha, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), lo = ma(S({}, Sa, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), uo = ma(S({}, ha, {
		newState: 0,
		oldState: 0,
		source: 0
	})), fo = [
		9,
		13,
		27,
		32
	], po = aa && "CompositionEvent" in window, mo = null;
	aa && "documentMode" in document && (mo = document.documentMode);
	var ho = aa && "TextEvent" in window && !mo, go = aa && (!po || mo && 8 < mo && 11 >= mo), _o = " ", vo = !1;
	function yo(e, t) {
		switch (e) {
			case "keyup": return fo.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function bo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var xo = !1;
	function So(e, t) {
		switch (e) {
			case "compositionend": return bo(t);
			case "keypress": return t.which === 32 ? (vo = !0, _o) : null;
			case "textInput": return (e = t.data) === _o && vo ? null : e;
			default: return null;
		}
	}
	function Co(e, t) {
		if (xo) return e === "compositionend" || !po && yo(e, t) ? (e = ua(), N = la = ca = null, xo = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return go && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var wo = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function To(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!wo[e.type] : t === "textarea";
	}
	function Eo(e, t, n, r) {
		ea ? ta ? ta.push(r) : ta = [r] : ea = r, t = h6(t, "onChange"), 0 < t.length && (n = new ga("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var es = null, ts = null;
	function ns(e) {
		c6(e, 0);
	}
	function rs(e) {
		if (ci(hr(e))) return e;
	}
	function is(e, t) {
		if (e === "change") return t;
	}
	var as = !1;
	if (aa) {
		var os;
		if (aa) {
			var ss = "oninput" in document;
			if (!ss) {
				var cs = document.createElement("div");
				cs.setAttribute("oninput", "return;"), ss = typeof cs.oninput == "function";
			}
			os = ss;
		} else os = !1;
		as = os && (!document.documentMode || 9 < document.documentMode);
	}
	function ls() {
		es && (es.detachEvent("onpropertychange", us), ts = es = null);
	}
	function us(e) {
		if (e.propertyName === "value" && rs(ts)) {
			var t = [];
			Eo(t, ts, e, Ei(e)), ra(ns, t);
		}
	}
	function ds(e, t, n) {
		e === "focusin" ? (ls(), es = t, ts = n, es.attachEvent("onpropertychange", us)) : e === "focusout" && ls();
	}
	function fs(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return rs(ts);
	}
	function ps(e, t) {
		if (e === "click") return rs(t);
	}
	function ms(e, t) {
		if (e === "input" || e === "change") return rs(t);
	}
	var hs = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function gs(e, t) {
		if (hs(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!gt.call(t, i) || !hs(e[i], t[i])) return !1;
		}
		return !0;
	}
	function _s(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function vs(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ys(e, t) {
		var n = vs(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = vs(n);
		}
	}
	function bs(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? bs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function xs(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = _s(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = _s(e.document);
		}
		return t;
	}
	function Ss(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Cs = aa && "documentMode" in document && 11 >= document.documentMode, ws = null, Ts = null, Es = null, ec = !1;
	function tc(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ec || ws == null || ws !== _s(r) || (r = ws, "selectionStart" in r && Ss(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Es && gs(Es, r) || (Es = r, r = h6(Ts, "onSelect"), 0 < r.length && (t = new ga("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ws)));
	}
	function nc(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var rc = {
		animationend: nc("Animation", "AnimationEnd"),
		animationiteration: nc("Animation", "AnimationIteration"),
		animationstart: nc("Animation", "AnimationStart"),
		transitionrun: nc("Transition", "TransitionRun"),
		transitionstart: nc("Transition", "TransitionStart"),
		transitioncancel: nc("Transition", "TransitionCancel"),
		transitionend: nc("Transition", "TransitionEnd")
	}, ic = {}, ac = {};
	aa && (ac = document.createElement("div").style, "AnimationEvent" in window || (delete rc.animationend.animation, delete rc.animationiteration.animation, delete rc.animationstart.animation), "TransitionEvent" in window || delete rc.transitionend.transition);
	function oc(e) {
		if (ic[e]) return ic[e];
		if (!rc[e]) return e;
		var t = rc[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ac) return ic[e] = t[n];
		return e;
	}
	var sc = oc("animationend"), cc = oc("animationiteration"), lc = oc("animationstart"), uc = oc("transitionrun"), dc = oc("transitionstart"), fc = oc("transitioncancel"), pc = oc("transitionend"), mc = /* @__PURE__ */ new Map(), hc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	hc.push("scrollEnd");
	function gc(e, t) {
		mc.set(e, t), xr(t, [e]);
	}
	var _c = 0;
	function vc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = _2.identifierPrefix;
		var n = _c++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function yc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = T2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function bc(e, t) {
		return e = yc(e), (t = yc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var xc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Sc = [], Cc = 0, wc = 0;
	function Tc() {
		for (var e = Cc, t = wc = Cc = 0; t < e;) {
			var n = Sc[t];
			Sc[t++] = null;
			var r = Sc[t];
			Sc[t++] = null;
			var i = Sc[t];
			Sc[t++] = null;
			var a = Sc[t];
			if (Sc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && nl(n, i, a);
		}
	}
	function Ec(e, t, n, r) {
		Sc[Cc++] = e, Sc[Cc++] = t, Sc[Cc++] = n, Sc[Cc++] = r, wc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function el(e, t, n, r) {
		return Ec(e, t, n, r), rl(e);
	}
	function tl(e, t) {
		return Ec(e, null, null, t), rl(e);
	}
	function nl(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - sn(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function rl(e) {
		if (50 < E2) throw E2 = 0, e4 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var il = {};
	function al(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ol(e, t, n, r) {
		return new al(e, t, n, r);
	}
	function sl(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function cl(e, t) {
		var n = e.alternate;
		return n === null ? (n = ol(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ll(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ul(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") sl(r) && (s = 1);
		else if (typeof r == "string") s = r5(e, n, tt.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case pe: return e = ol(31, n, t, a), e.elementType = pe, e.lanes = o, e;
			case ae: return dl(n.children, a, o, t);
			case oe:
				s = 8, a |= 24;
				break;
			case T: return e = ol(12, n, t, a | 2), e.elementType = T, e.lanes = o, e;
			case E: return e = ol(13, n, t, a), e.elementType = E, e.lanes = o, e;
			case ue: return e = ol(19, n, t, a), e.elementType = ue, e.lanes = o, e;
			case me:
			case ge: return e = a | 32, e = ol(30, n, t, e), e.elementType = ge, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ce:
						s = 10;
						break e;
					case se:
						s = 9;
						break e;
					case le:
						s = 11;
						break e;
					case de:
						s = 14;
						break e;
					case fe:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ol(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function dl(e, t, n, r) {
		return e = ol(7, e, r, t), e.lanes = n, e;
	}
	function fl(e, t, n) {
		return e = ol(6, e, null, t), e.lanes = n, e;
	}
	function pl(e) {
		var t = ol(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ml(e, t, n) {
		return t = ol(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var hl = /* @__PURE__ */ new WeakMap();
	function gl(e, t) {
		if (typeof e == "object" && e) {
			var n = hl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ht(t)
			}, hl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ht(t)
		};
	}
	var _l = [], vl = 0, L = null, yl = 0, R = [], z = 0, bl = null, xl = 1, Sl = "";
	function Cl(e, t) {
		_l[vl++] = yl, _l[vl++] = L, L = e, yl = t;
	}
	function wl(e, t, n) {
		R[z++] = xl, R[z++] = Sl, R[z++] = bl, bl = e;
		var r = xl;
		e = Sl;
		var i = 32 - sn(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - sn(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, xl = 1 << 32 - sn(t) + i | n << i | r, Sl = a + e;
		} else xl = 1 << a | n << i | r, Sl = e;
	}
	function Tl(e) {
		e.return !== null && (Cl(e, 1), wl(e, 1, 0));
	}
	function El(e) {
		for (; e === L;) L = _l[--vl], _l[vl] = null, yl = _l[--vl], _l[vl] = null;
		for (; e === bl;) bl = R[--z], R[z] = null, Sl = R[--z], R[z] = null, xl = R[--z], R[z] = null;
	}
	function eu(e, t) {
		R[z++] = xl, R[z++] = Sl, R[z++] = bl, xl = t.id, Sl = t.overflow, bl = e;
	}
	var tu = null, B = null, V = !1, nu = null, ru = !1, iu = Error(i(519));
	function au(e) {
		throw du(gl(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), iu;
	}
	function ou(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[rr] = e, t[ir] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < o6.length; n++) Q(o6[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), fi(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), gi(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || x6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = wi), t = !0) : t = !1, t || au(e, !0);
	}
	function su(e) {
		for (tu = e.return; tu;) switch (tu.tag) {
			case 5:
			case 31:
			case 13:
				ru = !1;
				return;
			case 27:
			case 3:
				ru = !0;
				return;
			default: tu = tu.return;
		}
	}
	function cu(e) {
		if (e !== tu) return !1;
		if (!V) return su(e), V = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || sb(e.type, e.memoizedProps)), n = !n), n && B && au(e), su(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			B = ix(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			B = ix(e);
		} else t === 27 ? (t = B, hb(e.type) ? (e = rx, rx = null, B = e) : B = t) : B = tu ? nx(e.stateNode.nextSibling) : null;
		return !0;
	}
	function lu() {
		B = tu = null, V = !1;
	}
	function uu() {
		var e = nu;
		return e !== null && (l2 === null ? l2 = e : l2.push.apply(l2, e), nu = null), e;
	}
	function du(e) {
		nu === null ? nu = [e] : nu.push(e);
	}
	var fu = Ee(null), pu = null, mu = null;
	function hu(e, t, n) {
		k(fu, t._currentValue), t._currentValue = n;
	}
	function gu(e) {
		e._currentValue = fu.current, et(fu);
	}
	function _u(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function vu(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), _u(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), _u(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), _u(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function yu(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					hs(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === it.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [_5] : e.push(_5));
			}
			a = a.return;
		}
		return e !== null && vu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function bu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!hs(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function xu(e) {
		pu = e, mu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function Su(e) {
		return wu(pu, e);
	}
	function Cu(e, t) {
		return pu === null && xu(e), wu(e, t);
	}
	function wu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, mu === null) {
			if (e === null) throw Error(i(308));
			mu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else mu = mu.next = t;
		return n;
	}
	var Tu = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Eu = t.unstable_scheduleCallback, ed = t.unstable_NormalPriority, td = {
		$$typeof: ce,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function nd() {
		return {
			controller: new Tu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function rd(e) {
		e.refCount--, e.refCount === 0 && Eu(ed, function() {
			e.controller.abort();
		});
	}
	function id(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var ad = null, od = null, sd = 0, cd = 0, ld = null;
	function ud(e, t) {
		if (od === null) {
			var n = od = [];
			sd = 0, cd = t6(), ld = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return sd++, t.then(dd, dd), t;
	}
	function dd() {
		if (--sd === 0 && (ad = null, od !== null)) {
			ld !== null && (ld.status = "fulfilled");
			var e = od;
			od = null, cd = 0, ld = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function fd(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var pd = D.S;
	D.S = function(e, t) {
		if (f2 = xt(), typeof t == "object" && t && typeof t.then == "function" && ud(e, t), ad !== null) for (var n = h3; n !== null;) id(n, ad), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = h3; r !== null;) id(r, n), r = r.next;
			if (cd !== 0) {
				(r = ad) === null && (r = ad = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		pd !== null && pd(e, t);
	};
	var md = Ee(null);
	function hd() {
		var e = md.current;
		return e === null ? q.pooledCache : e;
	}
	function gd(e, t) {
		t === null ? k(md, md.current) : k(md, t.pool);
	}
	function _d() {
		var e = hd();
		return e === null ? null : {
			parent: td._currentValue,
			pool: e
		};
	}
	var vd = Error(i(460)), yd = Error(i(474)), bd = Error(i(542)), xd = { then: function() {} };
	function Sd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function Cd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(wi, wi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ef(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(wi, wi);
				else {
					if ((e = q) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ef(e), e;
				}
				throw Td = t, vd;
		}
	}
	function wd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Td = e, vd) : e;
		}
	}
	var Td = null;
	function Ed() {
		if (Td === null) throw Error(i(459));
		var e = Td;
		return Td = null, e;
	}
	function ef(e) {
		if (e === vd || e === bd) throw Error(i(483));
	}
	var tf = null, nf = 0;
	function rf(e) {
		var t = nf;
		return nf += 1, tf === null && (tf = []), Cd(tf, e, t);
	}
	function af(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function of(e, t) {
		throw t.$$typeof === C ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function sf(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = cl(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = fl(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === ae ? (e = d(e, t, n.props.children, r, n.key), af(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === fe && wd(i) === t.type) ? (t = a(t, n.props), af(t, n), t.return = e, t) : (t = ul(n.type, n.key, n.props, null, e.mode, r), af(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = ml(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = dl(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = fl("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case w: return n = ul(t.type, t.key, t.props, null, e.mode, n), af(n, t), n.return = e, n;
					case ie: return t = ml(t, e.mode, n), t.return = e, t;
					case fe: return t = wd(t), f(e, t, n);
				}
				if (Se(t) || ye(t)) return t = dl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, rf(t), n);
				if (t.$$typeof === ce) return f(e, Cu(e, t), n);
				of(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case w: return n.key === i ? l(e, t, n, r) : null;
					case ie: return n.key === i ? u(e, t, n, r) : null;
					case fe: return n = wd(n), p(e, t, n, r);
				}
				if (Se(n) || ye(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, rf(n), r);
				if (n.$$typeof === ce) return p(e, t, Cu(e, n), r);
				of(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case w: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ie: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case fe: return r = wd(r), m(e, t, n, r, i);
				}
				if (Se(r) || ye(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, rf(r), i);
				if (r.$$typeof === ce) return m(e, t, n, Cu(t, r), i);
				of(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), V && Cl(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return V && Cl(i, h), l;
			}
			for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), V && Cl(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), V && Cl(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return V && Cl(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), V && Cl(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === ae && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case w:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if ((l = o.type) === ae) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), af(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === fe && wd(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), af(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === ae ? (c = dl(o.props.children, e.mode, c, o.key), af(c, o), c.return = e, e = c) : (c = ul(o.type, o.key, o.props, null, e.mode, c), af(c, o), c.return = e, e = c);
						}
						return s(e);
					case ie:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = ml(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case fe: return o = wd(o), _(e, r, o, c);
				}
				if (Se(o)) return h(e, r, o, c);
				if (ye(o)) {
					if (typeof (l = ye(o)) != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, rf(o), c);
				if (o.$$typeof === ce) return _(e, r, Cu(e, o), c);
				of(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = fl(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				nf = 0;
				var i = _(e, t, n, r);
				return tf = null, i;
			} catch (t) {
				if (t === vd || t === bd) throw t;
				var a = ol(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var cf = sf(!0), lf = sf(!1), uf = !1;
	function df(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ff(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function pf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function mf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = rl(e), nl(e, null, n), t;
		}
		return Ec(e, r, t, n), rl(e);
	}
	function hf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Cn(e, n);
		}
	}
	function gf(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var _f = !1;
	function vf() {
		if (_f) {
			var e = ld;
			if (e !== null) throw e;
		}
	}
	function yf(e, t, n, r) {
		_f = !1;
		var i = e.updateQueue;
		uf = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === cd && (_f = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = S({}, d, f);
								break e;
							case 2: uf = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), r2 |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function bf(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function xf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) bf(n[e], t);
	}
	var Sf = Ee(null), Cf = Ee(0);
	function wf(e, t) {
		e = t2, k(Cf, e), k(Sf, t), t2 = e | t.baseLanes;
	}
	function Tf() {
		k(Cf, t2), k(Sf, Sf.current);
	}
	function Ef() {
		t2 = Cf.current, et(Sf), et(Cf);
	}
	var ep = Ee(null), tp = null;
	function np(e) {
		var t = e.alternate;
		k(sp, sp.current & 1), k(ep, e), tp === null && (t === null || Sf.current !== null || t.memoizedState !== null) && (tp = e);
	}
	function rp(e) {
		k(sp, sp.current), k(ep, e), tp === null && (tp = e);
	}
	function ip(e) {
		e.tag === 22 ? (k(sp, sp.current), k(ep, e), tp === null && (tp = e)) : ap();
	}
	function ap() {
		k(sp, sp.current), k(ep, ep.current);
	}
	function op(e) {
		et(ep), tp === e && (tp = null), et(sp);
	}
	var sp = Ee(0);
	function cp(e, t) {
		k(ep, ep.current), k(sp, t);
	}
	function lp(e) {
		et(sp), et(ep), tp === e && (tp = null);
	}
	function up(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || E8(n) || ex(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var dp = 0, H = null, U = null, fp = null, pp = !1, mp = !1, hp = !1, gp = 0, _p = 0, vp = null, yp = 0;
	function bp() {
		throw Error(i(321));
	}
	function xp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!hs(e[n], t[n])) return !1;
		return !0;
	}
	function Sp(e, t, n, r, i, a) {
		return dp = a, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? fg : pg, hp = !1, a = n(r, i), hp = !1, mp && (a = wp(t, n, r, i)), Cp(e), a;
	}
	function Cp(e) {
		D.H = dg;
		var t = U !== null && U.next !== null;
		if (dp = 0, fp = U = H = null, pp = !1, _p = 0, vp = null, t) throw Error(i(300));
		e === null || r_ || (e = e.dependencies) !== null && bu(e) && (r_ = !0);
	}
	function wp(e, t, n, r) {
		H = e;
		var a = 0;
		do {
			if (mp && (vp = null), _p = 0, mp = !1, 25 <= a) throw Error(i(301));
			if (a += 1, fp = U = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			D.H = mg, o = t(n, r);
		} while (mp);
		return o;
	}
	function Tp() {
		var e = D.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? am(t) : t, e = e.useState()[0], (U === null ? null : U.memoizedState) !== e && (H.flags |= 1024), t;
	}
	function Ep() {
		var e = gp !== 0;
		return gp = 0, e;
	}
	function em(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function tm(e) {
		if (pp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			pp = !1;
		}
		dp = 0, fp = U = H = null, mp = !1, _p = gp = 0, vp = null;
	}
	function nm() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return fp === null ? H.memoizedState = fp = e : fp = fp.next = e, fp;
	}
	function rm() {
		if (U === null) {
			var e = H.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = U.next;
		var t = fp === null ? H.memoizedState : fp.next;
		if (t !== null) fp = t, U = e;
		else {
			if (e === null) throw H.alternate === null ? Error(i(467)) : Error(i(310));
			U = e, e = {
				memoizedState: U.memoizedState,
				baseState: U.baseState,
				baseQueue: U.baseQueue,
				queue: U.queue,
				next: null
			}, fp === null ? H.memoizedState = fp = e : fp = fp.next = e;
		}
		return fp;
	}
	function im() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function am(e) {
		var t = _p;
		return _p += 1, vp === null && (vp = []), e = Cd(vp, e, t), t = H, (fp === null ? t.memoizedState : fp.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? fg : pg), e;
	}
	function om(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return am(e);
			if (e.$$typeof === _e) return;
			if (e.$$typeof === ce) return Su(e);
		}
		throw Error(i(438, String(e)));
	}
	function sm(e) {
		var t = null, n = H.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = H.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = im(), H.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = he;
		return t.index++, n;
	}
	function cm(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function lm(e) {
		return um(rm(), U, e);
	}
	function um(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (dp & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === cd && (d = !0);
					else if ((dp & p) === p) {
						u = u.next, p === cd && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, H.lanes |= p, r2 |= p;
					f = u.action, hp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, H.lanes |= f, r2 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !hs(o, e.memoizedState) && (r_ = !0, d && (n = ld) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function dm(e) {
		var t = rm(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			hs(o, t.memoizedState) || (r_ = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function fm(e, t, n) {
		var r = H, a = rm(), o = V;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !hs((U || a).memoizedState, n);
		if (s && (a.memoizedState = n, r_ = !0), a = a.queue, uh(hm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || fp !== null && !!(fp.memoizedState.tag & 1), ah(e ? 9 : 8, { destroy: void 0 }, mm.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(i(349));
			o || dp & 127 || pm(r, t, n);
		}
		return n;
	}
	function pm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = H.updateQueue) === null ? (t = im(), H.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function mm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, gm(t) && _m(e);
	}
	function hm(e, t, n) {
		return n(function() {
			gm(t) && _m(e);
		});
	}
	function gm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !hs(e, n);
		} catch {
			return !0;
		}
	}
	function _m(e) {
		var t = tl(e, 2);
		t !== null && i4(t, e, 2);
	}
	function vm(e) {
		var t = nm();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), hp) {
				on(!0);
				try {
					n();
				} finally {
					on(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: cm,
			lastRenderedState: e
		}, t;
	}
	function ym(e, t, n, r) {
		return e.baseState = n, um(e, U, typeof r == "function" ? r : cm);
	}
	function bm(e, t, n, r, a) {
		if (cg(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			D.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, xm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function xm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = D.T, o = {};
			o.types = a === null ? null : a.types, D.T = o;
			try {
				var s = n(i, r), c = D.S;
				c !== null && c(o, s), Sm(e, t, s);
			} catch (n) {
				wm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), D.T = a;
			}
		} else try {
			a = n(i, r), Sm(e, t, a);
		} catch (n) {
			wm(e, t, n);
		}
	}
	function Sm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Cm(e, t, n);
		}, function(n) {
			return wm(e, t, n);
		}) : Cm(e, t, n);
	}
	function Cm(e, t, n) {
		t.status = "fulfilled", t.value = n, Tm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, xm(e, n)));
	}
	function wm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Tm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Tm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Em(e, t) {
		return t;
	}
	function eh(e, t) {
		if (V) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = H;
					if (V) {
						if (B) {
							t: {
								for (var i = B, a = ru; i.nodeType !== 8;) if (!a || (i = nx(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								B = nx(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						au(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = nm(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Em,
			lastRenderedState: t
		}, n.queue = r, n = ag.bind(null, H, r), r.dispatch = n, r = vm(!1), a = sg.bind(null, H, !1, r.queue), r = nm(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = bm.bind(null, H, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function th(e) {
		return nh(rm(), U, e);
	}
	function nh(e, t, n) {
		if (t = um(e, t, Em)[0], e = lm(cm)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = am(t);
		} catch (e) {
			throw e === vd ? bd : e;
		}
		else r = t;
		t = rm();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (H.flags |= 2048, ah(9, { destroy: void 0 }, rh.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function rh(e, t) {
		e.action = t;
	}
	function ih(e) {
		var t = rm(), n = U;
		if (n !== null) return nh(t, n, e);
		rm(), t = t.memoizedState, n = rm();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ah(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = H.updateQueue) === null && (t = im(), H.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function oh() {
		return rm().memoizedState;
	}
	function sh(e, t, n, r) {
		var i = nm();
		H.flags |= e, i.memoizedState = ah(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ch(e, t, n, r) {
		var i = rm();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		U !== null && r !== null && xp(r, U.memoizedState.deps) ? i.memoizedState = ah(t, a, n, r) : (H.flags |= e, i.memoizedState = ah(1 | t, a, n, r));
	}
	function lh(e, t) {
		sh(8390656, 8, e, t);
	}
	function uh(e, t) {
		ch(2048, 8, e, t);
	}
	function dh(e) {
		H.flags |= 4;
		var t = H.updateQueue;
		if (t === null) t = im(), H.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function fh(e) {
		var t = rm().memoizedState;
		return dh({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ph(e, t) {
		return ch(4, 2, e, t);
	}
	function mh(e, t) {
		return ch(4, 4, e, t);
	}
	function hh(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function gh(e, t, n) {
		n = n == null ? null : n.concat([e]), ch(4, 4, hh.bind(null, t, e), n);
	}
	function _h() {}
	function vh(e, t) {
		var n = rm();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && xp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function yh(e, t) {
		var n = rm();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && xp(t, r[1])) return r[0];
		if (r = e(), hp) {
			on(!0);
			try {
				e();
			} finally {
				on(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function bh(e, t, n) {
		return n === void 0 || dp & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = n4(), H.lanes |= e, r2 |= e, n);
	}
	function xh(e, t, n, r) {
		return hs(n, t) ? n : Sf.current === null ? !(dp & 106) || dp & 0x40000000 && !(Y & 261930) ? (r_ = !0, e.memoizedState = n) : (e = n4(), H.lanes |= e, r2 |= e, t) : (e = bh(e, n, r), hs(e, t) || (r_ = !0), e);
	}
	function Sh(e, t, n, r, i) {
		var a = O.p;
		O.p = a !== 0 && 8 > a ? a : 8;
		var o = D.T, s = {};
		s.types = o === null ? null : o.types, D.T = s, sg(e, !1, t, n);
		try {
			var c = i(), l = D.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? og(e, t, fd(c, r), t4(e)) : og(e, t, r, t4(e));
		} catch (n) {
			og(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, t4());
		} finally {
			O.p = a, o !== null && s.types !== null && (o.types = s.types), D.T = o;
		}
	}
	function Ch() {}
	function wh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		Sh(e, Th(e).queue, t, Ce, n === null ? Ch : function() {
			return Eh(e), n(r);
		});
	}
	function Th(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Ce,
			baseState: Ce,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: cm,
				lastRenderedState: Ce
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: cm,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function Eh(e) {
		var t = Th(e);
		t.next === null && (t = e.alternate.memoizedState), og(e, t.next.queue, {}, t4());
	}
	function eg() {
		return Su(_5);
	}
	function tg() {
		return rm().memoizedState;
	}
	function ng() {
		return rm().memoizedState;
	}
	function rg(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = t4();
					e = pf(n);
					var r = mf(t, e, n);
					r !== null && (i4(r, t, n), hf(r, t, n)), t = { cache: nd() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ig(e, t, n) {
		var r = t4();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, cg(e) ? lg(t, n) : (n = el(e, t, n, r)) !== null && (i4(n, e, r), ug(n, t, r));
	}
	function ag(e, t, n) {
		og(e, t, n, t4());
	}
	function og(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (cg(e)) lg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, hs(s, o)) return Ec(e, t, i, 0), q === null && Tc(), !1;
			} catch {}
			if ((n = el(e, t, i, r)) !== null) return i4(n, e, r), ug(n, t, r), !0;
		}
		return !1;
	}
	function sg(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: t6(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, cg(e)) {
			if (t) throw Error(i(479));
		} else (t = el(e, n, r, 2)) !== null && i4(t, e, 2);
	}
	function cg(e) {
		var t = e.alternate;
		return e === H || t !== null && t === H;
	}
	function lg(e, t) {
		mp = pp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ug(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Cn(e, n);
		}
	}
	var dg = {
		readContext: Su,
		use: om,
		useCallback: bp,
		useContext: bp,
		useEffect: bp,
		useImperativeHandle: bp,
		useLayoutEffect: bp,
		useInsertionEffect: bp,
		useMemo: bp,
		useReducer: bp,
		useRef: bp,
		useState: bp,
		useDebugValue: bp,
		useDeferredValue: bp,
		useTransition: bp,
		useSyncExternalStore: bp,
		useId: bp,
		useHostTransitionStatus: bp,
		useFormState: bp,
		useActionState: bp,
		useOptimistic: bp,
		useMemoCache: bp,
		useCacheRefresh: bp,
		useEffectEvent: bp
	}, fg = {
		readContext: Su,
		use: om,
		useCallback: function(e, t) {
			return nm().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Su,
		useEffect: lh,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), sh(4194308, 4, hh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return sh(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			sh(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = nm();
			t = t === void 0 ? null : t;
			var r = e();
			if (hp) {
				on(!0);
				try {
					e();
				} finally {
					on(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = nm();
			if (n !== void 0) {
				var i = n(t);
				if (hp) {
					on(!0);
					try {
						n(t);
					} finally {
						on(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ig.bind(null, H, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = nm();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = vm(e);
			var t = e.queue, n = ag.bind(null, H, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: _h,
		useDeferredValue: function(e, t) {
			return bh(nm(), e, t);
		},
		useTransition: function() {
			var e = vm(!1);
			return e = Sh.bind(null, H, e.queue, !0, !1), nm().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = H, a = nm();
			if (V) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(i(349));
				Y & 127 || pm(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, lh(hm.bind(null, r, o, e), [e]), r.flags |= 2048, ah(9, { destroy: void 0 }, mm.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = nm(), t = q.identifierPrefix;
			if (V) {
				var n = Sl, r = xl;
				n = (r & ~(1 << 32 - sn(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = gp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = yp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: eg,
		useFormState: eh,
		useActionState: eh,
		useOptimistic: function(e) {
			var t = nm();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = sg.bind(null, H, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: sm,
		useCacheRefresh: function() {
			return nm().memoizedState = rg.bind(null, H);
		},
		useEffectEvent: function(e) {
			var t = nm(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, pg = {
		readContext: Su,
		use: om,
		useCallback: vh,
		useContext: Su,
		useEffect: uh,
		useImperativeHandle: gh,
		useInsertionEffect: ph,
		useLayoutEffect: mh,
		useMemo: yh,
		useReducer: lm,
		useRef: oh,
		useState: function() {
			return lm(cm);
		},
		useDebugValue: _h,
		useDeferredValue: function(e, t) {
			return xh(rm(), U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = lm(cm)[0], t = rm().memoizedState;
			return [typeof e == "boolean" ? e : am(e), t];
		},
		useSyncExternalStore: fm,
		useId: tg,
		useHostTransitionStatus: eg,
		useFormState: th,
		useActionState: th,
		useOptimistic: function(e, t) {
			return ym(rm(), U, e, t);
		},
		useMemoCache: sm,
		useCacheRefresh: ng,
		useEffectEvent: fh
	}, mg = {
		readContext: Su,
		use: om,
		useCallback: vh,
		useContext: Su,
		useEffect: uh,
		useImperativeHandle: gh,
		useInsertionEffect: ph,
		useLayoutEffect: mh,
		useMemo: yh,
		useReducer: dm,
		useRef: oh,
		useState: function() {
			return dm(cm);
		},
		useDebugValue: _h,
		useDeferredValue: function(e, t) {
			var n = rm();
			return U === null ? bh(n, e, t) : xh(n, U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = dm(cm)[0], t = rm().memoizedState;
			return [typeof e == "boolean" ? e : am(e), t];
		},
		useSyncExternalStore: fm,
		useId: tg,
		useHostTransitionStatus: eg,
		useFormState: ih,
		useActionState: ih,
		useOptimistic: function(e, t) {
			var n = rm();
			return U === null ? (n.baseState = e, [e, n.queue.dispatch]) : ym(n, U, e, t);
		},
		useMemoCache: sm,
		useCacheRefresh: ng,
		useEffectEvent: fh
	};
	function hg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : S({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var gg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = t4(), i = pf(r);
			i.payload = t, n != null && (i.callback = n), (t = mf(e, i, r)) !== null && (i4(t, e, r), hf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = t4(), i = pf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = mf(e, i, r)) !== null && (i4(t, e, r), hf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = t4(), r = pf(n);
			r.tag = 2, t != null && (r.callback = t), (t = mf(e, r, n)) !== null && (i4(t, e, n), hf(t, e, n));
		}
	};
	function _g(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !gs(n, r) || !gs(i, a) : !0;
	}
	function vg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && gg.enqueueReplaceState(t, t.state, null);
	}
	function yg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = S({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function bg(e) {
		xc(e);
	}
	function xg(e) {
		console.error(e);
	}
	function Sg(e) {
		xc(e);
	}
	function Cg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function wg(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Tg(e, t, n) {
		return n = pf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Cg(e, t);
		}, n;
	}
	function Eg(e) {
		return e = pf(e), e.tag = 3, e;
	}
	function e_(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				wg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			wg(t, n, r), typeof i != "function" && (h2 === null ? h2 = /* @__PURE__ */ new Set([this]) : h2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function t_(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && yu(t, n, a, !0), (n = ep.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return tp === null ? g4() : n.alternate === null && n2 === 0 && (n2 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === xd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), u3(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === xd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), u3(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return u3(e, r, a), g4(), !1;
		}
		if (V) return (t = ep.current) === null ? (r !== iu && (t = Error(i(423), { cause: r }), du(gl(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = gl(r, n), a = Tg(e.stateNode, r, a), gf(e, a), n2 !== 4 && (n2 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== iu && (e = Error(i(422), { cause: r }), du(gl(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = gl(o, n), c2 === null ? c2 = [o] : c2.push(o), n2 !== 4 && (n2 = 2), t === null) return !0;
		r = gl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Tg(n.stateNode, r, e), gf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (h2 === null || !h2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Eg(a), e_(a, e, n, r), gf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var n_ = Error(i(461)), r_ = !1;
	function i_(e, t, n, r) {
		t.child = e === null ? lf(t, null, n, r) : cf(t, e.child, n, r);
	}
	function a_(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return xu(t), r = Sp(e, t, n, o, a, i), s = Ep(), e !== null && !r_ ? (em(e, t, i), o1(e, t, i)) : (V && s && Tl(t), t.flags |= 1, i_(e, t, r, i), t.child);
	}
	function o_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !sl(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, s_(e, t, a, r, i)) : (e = ul(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !s1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? gs : n, n(o, r) && e.ref === t.ref) return o1(e, t, i);
		}
		return t.flags |= 1, e = cl(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function s_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (gs(a, r) && e.ref === t.ref) {
				if (r_ = !1, t.pendingProps = r = a, s1(e, i)) e.flags & 131072 && (r_ = !0);
				else return t.lanes = e.lanes, o1(e, t, i);
			}
		}
		return h_(e, t, n, r, i);
	}
	function c_(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return u_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && gd(t, a === null ? null : a.cachePool), a === null ? Tf() : wf(t, a), ip(t);
			else return r = t.lanes = 536870912, u_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && gd(t, null), Tf(), ap()) : (gd(t, a.cachePool), wf(t, a), ap(), t.memoizedState = null);
		return i_(e, t, i, n), t.child;
	}
	function l_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function u_(e, t, n, r, i) {
		var a = hd();
		return a = a === null ? null : {
			parent: td._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && gd(t, null), Tf(), ip(t), e !== null && yu(e, t, r, !0), t.childLanes = i, null;
	}
	function d_(e, t) {
		return t = w_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function f_(e, t, n) {
		return cf(t, e.child, null, n), e = d_(t, t.pendingProps), e.flags |= 2, op(t), t.memoizedState = null, e;
	}
	function p_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (V) {
				if (r.mode === "hidden") return e = d_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, l_(null, e);
				if (rp(t), (e = B) ? (e = T8(e, ru), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bl === null ? null : {
						id: xl,
						overflow: Sl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = pl(e), n.return = t, t.child = n, tu = t, B = null)) : e = null, e === null) throw au(t);
				return t.lanes = 536870912, null;
			}
			return d_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (rp(t), a) {
				if (t.flags & 256) t.flags &= -257, t = f_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (r_ || yu(e, t, n, !1), a = (n & e.childLanes) !== 0, r_ || a) {
				if (Sf.current === null) {
					if ((r = q) !== null && (s = wn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, tl(e, s), i4(r, e, s), n_;
					g4();
				}
				t = f_(e, t, n);
			} else e = o.treeContext, B = nx(s.nextSibling), tu = t, V = !0, nu = null, ru = !1, e !== null && eu(t, e), t = d_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = cl(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function m_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function h_(e, t, n, r, i) {
		return xu(t), n = Sp(e, t, n, r, void 0, i), r = Ep(), e !== null && !r_ ? (em(e, t, i), o1(e, t, i)) : (V && r && Tl(t), t.flags |= 1, i_(e, t, n, i), t.child);
	}
	function g_(e, t, n, r, i, a) {
		return xu(t), t.updateQueue = null, n = wp(t, r, n, i), Cp(e), r = Ep(), e !== null && !r_ ? (em(e, t, a), o1(e, t, a)) : (V && r && Tl(t), t.flags |= 1, i_(e, t, n, a), t.child);
	}
	function __(e, t, n, r, i) {
		if (xu(t), t.stateNode === null) {
			var a = il, o = n.contextType;
			typeof o == "object" && o && (a = Su(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = gg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, df(t), o = n.contextType, a.context = typeof o == "object" && o ? Su(o) : il, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (hg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && gg.enqueueReplaceState(a, a.state, null), yf(t, r, a, i), vf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = yg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = il, typeof u == "object" && u && (o = Su(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && vg(t, a, r, o), uf = !1;
			var f = t.memoizedState;
			a.state = f, yf(t, r, a, i), vf(), l = t.memoizedState, s || f !== l || uf ? (typeof d == "function" && (hg(t, n, d, r), l = t.memoizedState), (c = uf || _g(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ff(e, t), o = t.memoizedProps, u = yg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = il, typeof l == "object" && l && (c = Su(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && vg(t, a, r, c), uf = !1, f = t.memoizedState, a.state = f, yf(t, r, a, i), vf();
			var p = t.memoizedState;
			o !== d || f !== p || uf || e !== null && e.dependencies !== null && bu(e.dependencies) ? (typeof s == "function" && (hg(t, n, s, r), p = t.memoizedState), (u = uf || _g(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && bu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, m_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = cf(t, e.child, null, i), t.child = cf(t, null, n, i)) : i_(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = o1(e, t, i), e;
	}
	function v_(e, t, n, r) {
		return lu(), t.flags |= 256, i_(e, t, n, r), t.child;
	}
	var y_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function b_(e) {
		return {
			baseLanes: e,
			cachePool: _d()
		};
	}
	function x_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= o2), e;
	}
	function S_(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(sp.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (V) {
				if (i ? np(t) : ap(), (e = B) ? (e = T8(e, ru), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bl === null ? null : {
						id: xl,
						overflow: Sl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = pl(e), n.return = t, t.child = n, tu = t, B = null)) : e = null, e === null) throw au(t);
				return t.lanes = ex(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (ap(), i = t.mode, a = w_({
				mode: "hidden",
				children: a
			}, i), r = dl(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = b_(n), r.childLanes = x_(e, o, n), t.memoizedState = y_, l_(null, r)) : (np(t), C_(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return E_(e, t, a, o, r, c, s, n);
		}
		return i ? (ap(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = cl(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = dl(i, a, n, null), i.flags |= 2) : i = cl(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, l_(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = b_(n) : ((a = i.cachePool) === null ? a = _d() : (s = td._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = x_(e, o, n), t.memoizedState = y_, l_(e.child, r)) : (np(t), n = e.child, e = n.sibling, n = cl(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function C_(e, t) {
		return t = w_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function w_(e, t) {
		return e = ol(22, e, null, t), e.lanes = 0, e;
	}
	function T_(e, t, n) {
		return cf(t, e.child, null, n), e = C_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function E_(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (np(t), t.flags &= -257, T_(e, t, c)) : t.memoizedState === null ? (ap(), o = a.fallback, s = t.mode, a = w_({
			mode: "visible",
			children: a.children
		}, s), o = dl(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, cf(t, e.child, null, c), a = t.child, a.memoizedState = b_(c), a.childLanes = x_(e, r, c), t.memoizedState = y_, l_(null, a)) : (ap(), t.child = e.child, t.flags |= 128, null);
		if (np(t), ex(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
			return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, du({
				value: a,
				source: null,
				stack: null
			})), T_(e, t, c);
		}
		if (r_ || yu(e, t, c, !1), r = (c & e.childLanes) !== 0, r_ || r) {
			if (Sf.current !== null) return T_(e, t, c);
			if ((r = q) !== null && (a = wn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, tl(e, a), i4(r, e, a), n_;
			return E8(o) || g4(), T_(e, t, c);
		}
		return E8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, B = nx(o.nextSibling), tu = t, V = !0, nu = null, ru = !1, e !== null && eu(t, e), t = C_(t, a.children), t.flags |= 0x8001000, t);
	}
	function e1(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), _u(e.return, t, n);
	}
	function t1(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && up(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function n1(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function r1(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function i1(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = sp.current;
		if (t.flags & 128) return cp(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, cp(t, o), i === "backwards" && e !== null ? (r1(e), i_(e, t, r, n), r1(e)) : i_(e, t, r, n), r = V ? yl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && e1(e, n, t);
			else if (e.tag === 19) e1(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = t1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, r1(t)), n1(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && up(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				n1(t, !0, n, null, a, r);
				break;
			case "together":
				n1(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = t1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), n1(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function a1(e, t, n) {
		var r = t.pendingProps;
		return hu(t, t.type, r.value), i_(e, t, r.children, n), t.child;
	}
	function o1(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), r2 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (yu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = cl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = cl(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function s1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && bu(e));
	}
	function c1(e, t, n) {
		switch (t.tag) {
			case 3:
				at(t, t.stateNode.containerInfo), hu(t, td, e.memoizedState.cache), lu();
				break;
			case 27:
			case 5:
				st(t);
				break;
			case 4:
				at(t, t.stateNode.containerInfo);
				break;
			case 10:
				hu(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, rp(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return np(t), t.flags |= 128, null;
					r = yu(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? S_(e, t, n) : (np(t), (e = o1(e, t, n)) === null ? null : e.sibling);
				}
				np(t);
				break;
			case 19:
				if (t.flags & 128) return i1(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (yu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return i1(e, t, n);
					t.flags |= 128;
				}
				if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), cp(t, sp.current), r) break;
				return null;
			case 22: return t.lanes = 0, c_(e, t, n, t.pendingProps);
			case 24: hu(t, td, e.memoizedState.cache);
		}
		return o1(e, t, n);
	}
	function l1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) r_ = !0;
			else {
				if (!s1(e, n) && !(t.flags & 128)) return r_ = !1, c1(e, t, n);
				r_ = !!(e.flags & 131072);
			}
		} else r_ = !1, V && t.flags & 1048576 && wl(t, yl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = wd(t.elementType), t.type = e, typeof e == "function") sl(e) ? (r = yg(e, r), t.tag = 1, t = __(null, t, e, r, n)) : (t.tag = 0, t = h_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === le) {
								t.tag = 11, t = a_(null, t, e, r, n);
								break e;
							}
							if (a === de) {
								t.tag = 14, t = o_(null, t, e, r, n);
								break e;
							}
							if (a === ce) {
								t.tag = 10, t.type = e, t = a1(null, t, n);
								break e;
							}
						}
						throw t = xe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return h_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = yg(r, t.pendingProps), __(e, t, r, a, n);
			case 3:
				e: {
					if (at(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, ff(e, t), yf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, hu(t, td, r), r !== o.cache && vu(t, [td], n, !0), vf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = v_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = gl(Error(i(424)), t), du(a), t = v_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, B = nx(e.firstChild), tu = t, V = !0, nu = null, ru = !0, n = lf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (lu(), r === a) {
							t = o1(e, t, n);
							break e;
						}
						i_(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return m_(e, t), e === null ? (n = gx(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : V || (t.stateNode = ob(t.type, t.pendingProps, rt.current, t)) : t.memoizedState = gx(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return st(t), e === null && V && (r = t.stateNode = sx(t.type, t.pendingProps, rt.current), tu = t, ru = !0, a = B, hb(t.type) ? (rx = a, B = nx(r.firstChild)) : B = a), i_(e, t, t.pendingProps.children, n), m_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && V && ((a = r = B) && ((r = C8(r, t.type, t.pendingProps, ru)) === null ? a = !1 : (t.stateNode = r, tu = t, B = nx(r.firstChild), ru = !1, a = !0)), a || au(t)), st(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, sb(a, o) ? r = null : s !== null && sb(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Sp(e, t, Tp, null, null, n), _5._currentValue = a), m_(e, t), i_(e, t, r, n), t.child;
			case 6: return e === null && V && ((e = n = B) && ((n = w8(n, t.pendingProps, ru)) === null ? e = !1 : (t.stateNode = n, tu = t, B = null, e = !0)), e || au(t)), null;
			case 13: return S_(e, t, n);
			case 4: return at(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = cf(t, null, r, n) : i_(e, t, r, n), t.child;
			case 11: return a_(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, m_(e, t), i_(e, t, r, n), t.child;
			case 8:
			case 12: return i_(e, t, t.pendingProps.children, n), t.child;
			case 10: return a1(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, xu(t), a = Su(a), r = r(a), t.flags |= 1, i_(e, t, r, n), t.child;
			case 14: return o_(e, t, t.type, t.pendingProps, n);
			case 15: return s_(e, t, t.type, t.pendingProps, n);
			case 19: return i1(e, t, n);
			case 31: return p_(e, t, n);
			case 22: return c_(e, t, n, t.pendingProps);
			case 24: return xu(t), r = Su(td), e === null ? ((a = hd()) === null && (a = q, o = nd(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, df(t), hu(t, td, a)) : ((e.lanes & n) !== 0 && (ff(e, t), yf(t, null, null, n), vf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, hu(t, td, r), r !== a.cache && vu(t, [td], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), hu(t, td, r))), i_(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : V && Tl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : m_(e, t), i_(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function u1(e) {
		e.flags |= 4;
	}
	function d1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? i5(t, r) : i5(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (p4()) e.flags |= 8192;
				else throw Td = xd, yd;
			}
		} else e.flags &= -16777217;
	}
	function f1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !a5(t)) {
			if (p4()) e.flags |= 8192;
			else throw Td = xd, yd;
		}
	}
	function p1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : vn(), e.lanes |= t, s2 |= t);
	}
	function m1(e, t) {
		if (!V) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function W(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function h1(e, t, n) {
		var r = t.pendingProps;
		switch (El(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return W(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), gu(td), ot(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (cu(t) ? u1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, uu())), W(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (u1(t), o === null ? (W(t), d1(t, a, null, r, n)) : (W(t), f1(t, o))) : o ? o === e.memoizedState ? (W(t), t.flags &= -16777217) : (u1(t), W(t), f1(t, o)) : ((e = e.memoizedProps) !== r && u1(t), W(t), d1(t, a, e, r, n)), null;
			case 27:
				if (ct(t), n = rt.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && u1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					e = tt.current, cu(t) ? ou(t, e) : (e = sx(a, r, n), t.stateNode = e, u1(t));
				}
				return W(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (ct(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && u1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = tt.current, cu(t)) ou(t, o);
					else {
						var s = rb(rt.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[rr] = t, o[ir] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, C6(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && u1(t);
					}
				}
				return W(t), t.subtreeFlags &= -33554433, d1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && u1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = rt.current, cu(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = tu) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[rr] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || x6(e.nodeValue, n))) || au(t, !0);
					} else e = rb(e).createTextNode(r), e[rr] = t, t.stateNode = e;
				}
				return W(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = cu(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[rr] = t;
						} else lu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), e = !1;
					} else n = uu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (op(t), t) : (op(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return W(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = cu(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[rr] = t;
						} else lu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), a = !1;
					} else a = uu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (op(t), t) : (op(t), null);
				}
				return op(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), p1(t, t.updateQueue), W(t), null);
			case 4: return ot(), e === null && d6(t.stateNode.containerInfo), t.flags |= 67108864, W(t), null;
			case 10: return gu(t.type), W(t), null;
			case 19:
				if (lp(t), (r = t.memoizedState) === null) return W(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) m1(r, !1);
					else {
						if (n2 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = up(e)) !== null) {
								for (t.flags |= 128, m1(r, !1), e = o.updateQueue, t.updateQueue = e, p1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ll(n, e), n = n.sibling;
								return cp(t, sp.current & 1 | 2), V && Cl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && xt() > p2 && (t.flags |= 128, a = !0, m1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = up(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, p1(t, e), m1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !V) return W(t), null;
						} else 2 * xt() - r.renderingStartTime > p2 && n !== 536870912 && (t.flags |= 128, a = !0, m1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = xt(), e.sibling = null, o = sp.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || V ? cp(t, o) : (n = o, k(ep, t), k(sp, n), tp === null && (tp = t)), V && Cl(t, r.treeForkCount), e;
				}
				return W(t), null;
			case 22:
			case 23: return op(t), Ef(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (W(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : W(t), (n = t.updateQueue) !== null && p1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && et(md), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), gu(td), W(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, W(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function g1(e, t) {
		switch (El(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return gu(td), ot(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ct(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (op(t), t.alternate === null) throw Error(i(340));
					lu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (op(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					lu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return lp(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return ot(), null;
			case 10: return gu(t.type), null;
			case 22:
			case 23: return op(t), Ef(), e !== null && et(md), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return gu(td), null;
			default: return null;
		}
	}
	function _1(e, t) {
		switch (El(t), t.tag) {
			case 3:
				gu(td), ot();
				break;
			case 26:
			case 27:
			case 5:
				ct(t);
				break;
			case 4:
				ot();
				break;
			case 31:
				t.memoizedState !== null && op(t);
				break;
			case 13:
				op(t);
				break;
			case 19:
				lp(t);
				break;
			case 10:
				gu(t.type);
				break;
			case 22:
			case 23:
				op(t), Ef(), e !== null && et(md);
				break;
			case 24: gu(td);
		}
	}
	function v1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function y1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function b1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				xf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function x1(e, t, n) {
		n.props = yg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function S1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = vc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = e8(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new t8(e);
							p(e.child, !1, v8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function C1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function w1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) b8(e.stateNode, t[n]);
	}
	function T1(e) {
		for (var t = e.return; t !== null && (t0(t) && b8(e.stateNode, t.stateNode), !e0(t));) t = t.return;
	}
	function E1(e) {
		for (var t = e.return; t !== null && (t0(t) && x8(e.stateNode, t.stateNode), !e0(t));) t = t.return;
	}
	function e0(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function t0(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function n0(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function r0(e, t, n) {
		try {
			var r = e.stateNode;
			T6(r, e.type, n, t), r[ir] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function i0(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && hb(e.type) || e.tag === 4;
	}
	function a0(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || i0(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && hb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function o0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = wi)), w1(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (w1(e, r), r = null, hb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (o0(e, t, n, r), e = e.sibling; e !== null;) o0(e, t, n, r), e = e.sibling;
	}
	function s0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), w1(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (w1(e, r), r = null, hb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (s0(e, t, n, r), e = e.sibling; e !== null;) s0(e, t, n, r), e = e.sibling;
	}
	function c0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			C6(t, r, n), t[rr] = e, t[ir] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var l0 = !1, u0 = null;
	function d0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (l0 = !0);
	}
	var f0 = null;
	function p0() {
		var e = f0;
		return f0 = null, e;
	}
	var m0 = 0;
	function h0(e, t, n, r, i) {
		return m0 = 0, g0(e.child, t, n, r, i);
	}
	function g0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = xb(o);
					r.push(s), s.view && (a = !0);
				} else a || xb(o).view && (a = !0);
				l0 = !0, vb(o, m0 === 0 ? t : t + "_" + m0, n), m0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || g0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function _0(e, t) {
		for (; e !== null;) e.tag === 5 ? yb(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || _0(e.child, t), e = e.sibling;
	}
	function v0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (v0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = bc(t.default, t.share)) !== "none" && (h0(e, n, t, null, !1) || _0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function y0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = vc(r, n), a = bc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? v0(e) : h0(e, i, a, null, !1) ? (v0(e), n.paired || t || r4(e, r.onEnter)) : _0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) y0(e, t), e = e.sibling;
		else v0(e);
	}
	function b0(e) {
		if (u0 !== null && u0.size !== 0) {
			var t = u0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = bc(n.default, n.share);
								if (a !== "none" && (h0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, r4(e, n.onShare)) : _0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					b0(e);
				}
				e = e.sibling;
			}
		}
	}
	function x0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = vc(t, e.stateNode), r = u0 === null ? void 0 : u0.get(n), i = bc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (h0(e, n, i, null, !1) ? r === void 0 ? r4(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, u0.delete(n), r4(e, t.onShare)) : _0(e.child, !1)), u0 !== null && b0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) x0(e), e = e.sibling;
		else u0 !== null && b0(e);
	}
	function S0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = vc(t, e.stateNode);
				t = bc(t.default, t.update), e.flags &= -5, t !== "none" && h0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && S0(e);
			e = e.sibling;
		}
	}
	function C0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, _0(e.child, !1));
				}
				C0(e);
			}
			e = e.sibling;
		}
	}
	function w0(e) {
		if (e.tag === 30) e.stateNode.paired = null, _0(e.child, !1), C0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) w0(e), e = e.sibling;
		else C0(e);
	}
	function T0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? _0(e.child, !1) : e.subtreeFlags & 33554432 && T0(e), e = e.sibling;
	}
	function E0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && m0 < a.length) {
					var l = a[m0], u = xb(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && vb(c, m0 === 0 ? n : n + "_" + m0, i), s && e.flags & 4 || (f0 === null && (f0 = []), f0.push(c, m0 === 0 ? r : r + "_" + m0, t.memoizedProps)), m0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : E0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function ev(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = vc(n, r), a = bc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				m0 = 0, i = E0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || r4(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && ev(e, t);
			e = e.sibling;
		}
	}
	var tv = !1, G = !1, nv = !1, rv = !1, iv = typeof WeakSet == "function" ? WeakSet : Set, av = null, ov = !1, sv = !1, cv = !1, lv = !1;
	function uv(e, t, n) {
		if (e = e.containerInfo, tb = T5, e = xs(e), Ss(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (nb = {
			focusedElem: e,
			selectionRange: r
		}, T5 = !1, n = (n & 335544064) === n, av = t, t = n ? 9270 : 1024; av !== null;) {
			if (e = av, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && x0(r[a]);
			if (e.alternate === null && e.flags & 2) n && d0(e), dv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && x0(r), dv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && d0(e), dv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, av = r) : (n && S0(e), dv(n));
			}
		}
		u0 = null;
	}
	function dv(e) {
		for (; av !== null;) {
			var t = av, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = yg(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) S8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								S8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = vc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = bc(a.default, a.update)) !== "none" && h0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, av = r;
				break;
			}
			av = t.return;
		}
	}
	function fv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				ay(e, n), r & 4 && v1(5, n);
				break;
			case 1:
				if (ay(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = yg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && b1(n), r & 512 && S1(n, n.return);
				break;
			case 3:
				if (ay(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						xf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && c0(n);
			case 26:
			case 5:
				ay(e, n), t === null && r & 4 && n0(n), r & 512 && S1(n, n.return);
				break;
			case 12:
				ay(e, n);
				break;
			case 31:
				ay(e, n), r & 4 && xv(e, n);
				break;
			case 13:
				ay(e, n), r & 4 && Sv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = p3.bind(null, n), tx(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || tv)) {
					var a = t !== null && t.memoizedState !== null || G;
					t = tv, i = G, tv = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), sy(e, n, r)) : ay(e, n), tv = t, G = i;
				}
				break;
			case 30:
				ay(e, n), r & 512 && S1(n, n.return);
				break;
			case 7: r & 512 && S1(n, n.return);
			default: ay(e, n);
		}
	}
	function pv(e, t) {
		for (e = e.child; e !== null;) mv(e, t), e = e.sibling;
	}
	function mv(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				hv(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, A = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? _b(s, !0) : _b(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && pv(e, t);
				break;
			default: pv(e, t);
		}
	}
	function hv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						mv(n, r);
						break e;
					case 22:
						n.memoizedState === null && hv(n, r);
						break e;
					default: hv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function gv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, gv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && fr(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var _v = null, vv = !1;
	function yv(e, t, n) {
		for (n = n.child; n !== null;) bv(e, t, n), n = n.sibling;
	}
	function bv(e, t, n) {
		if (an && typeof an.onCommitFiberUnmount == "function") try {
			an.onCommitFiberUnmount(rn, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || C1(n, t), yv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				G || C1(n, t), E1(n);
				var r = _v, i = vv;
				hb(n.type) && (_v = n.stateNode, vv = !1), yv(e, t, n), cx(n.stateNode, n.type, n.memoizedProps), _v = r, vv = i;
				break;
			case 5: G || C1(n, t), E1(n);
			case 6:
				if (n.tag === 6 && E1(n), r = _v, i = vv, _v = null, yv(e, t, n), _v = r, vv = i, _v !== null) {
					if (vv) try {
						(_v.nodeType === 9 ? _v.body : _v.nodeName === "HTML" ? _v.ownerDocument.body : _v).removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						_v.removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				_v !== null && (vv ? (e = _v, gb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), w7(e)) : gb(_v, n.stateNode));
				break;
			case 4:
				r = _v, i = vv, _v = n.stateNode.containerInfo, vv = !0, yv(e, t, n), _v = r, vv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				y1(2, n, t), G || y1(4, n, t), yv(e, t, n);
				break;
			case 1:
				G || (C1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && x1(n, t, r)), yv(e, t, n);
				break;
			case 21:
				yv(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, yv(e, t, n), G = r;
				break;
			case 30:
				C1(n, t), yv(e, t, n);
				break;
			case 7:
				G || C1(n, t), yv(e, t, n);
				break;
			default: yv(e, t, n);
		}
	}
	function xv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				w7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Sv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			w7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cv(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new iv()), t;
			case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new iv()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function wv(e, t) {
		var n = Cv(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = m3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Tv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (hb(l.type)) {
							_v = l.stateNode, vv = !1;
							break e;
						}
						break;
					case 5:
						_v = l.stateNode, vv = !1;
						break e;
					case 3:
					case 4:
						_v = l.stateNode.containerInfo, vv = !0;
						break e;
				}
				l = l.return;
			}
			if (_v === null) throw Error(i(160));
			bv(s, c, o), _v = null, vv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) ey(t, e, n), t = t.sibling;
	}
	var Ev = null;
	function ey(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Tv(t, e, n), ty(e), a & 4 && (y1(3, e, e.return), v1(3, e), y1(5, e, e.return));
				break;
			case 1:
				Tv(t, e, n), ty(e), a & 512 && (G || r === null || C1(r, r.return)), a & 64 && tv && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = Ev, Tv(t, e, n), ty(e), a & 512 && (G || r === null || C1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (tv) e.stateNode = ob(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[ur] || r[rr] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), C6(r, t, n), r[rr] = e, _r(r), t = r;
												break e;
											case "link":
												if (o = t5("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), C6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = t5("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), C6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[rr] = e, _r(r), t = r;
									}
									e.stateNode = t;
								}
							} else tv || n5(o, e.type, e.stateNode);
						} else e.stateNode = Cx(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && r0(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || G || t.parentNode.removeChild(t) : a.count--, n === null ? tv || n5(o, e.type, e.stateNode) : Cx(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Tv(t, e, n), ty(e), a & 512 && (G || r === null || C1(r, r.return)), r !== null && a & 4 && r0(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = nv, nv = !1, Tv(t, e, n), nv = o, ty(e), a & 512 && (G || r === null || C1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						j(t, ""), A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, r0(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (rv = !0);
				break;
			case 6:
				if (Tv(t, e, n), ty(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (A = !1, e5 = null, o = Ev, Ev = fx(t.containerInfo), Tv(t, e, n), Ev = o, ty(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					w7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				rv && (rv = !1, ny(e)), A = !1;
				break;
			case 4:
				a = nv, nv = tv, r = ei(), o = Ev, Ev = fx(e.stateNode.containerInfo), Tv(t, e, n), ty(e), Ev = o, A && sv && (cv = !0), A = r, nv = a;
				break;
			case 12:
				Tv(t, e, n), ty(e);
				break;
			case 31:
				Tv(t, e, n), ty(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
				break;
			case 13:
				Tv(t, e, n), ty(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (d2 = xt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = tv, l = G, u = nv;
				tv = c || o, nv = u || o, G = l || s, Tv(t, e, n), G = l, nv = u, tv = c, ty(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || tv || G || (t = s || G, n = tv, r = G, tv = o || tv, G = t, oy(e, 2), tv = n, G = r), !o && nv || pv(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, wv(e, n));
				break;
			case 19:
				Tv(t, e, n), ty(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
				break;
			case 30:
				a & 512 && (G || r === null || C1(r, r.return)), a = ei(), o = sv, s = (n & 335544064) === n, c = e.memoizedProps, sv = s && bc(c.default, c.update) !== "none", Tv(t, e, n), ty(e), s && r !== null && A && (e.flags |= 4), sv = o, A = a;
				break;
			case 21: break;
			case 7: a & 512 && (G || r === null || C1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Tv(t, e, n), ty(e);
		}
	}
	function ty(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (i0(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (t0(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (e0(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						s0(e, a0(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (j(l, ""), n.flags &= -33), s0(e, a0(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						o0(e, a0(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function ny(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			ny(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, T5 = !0, t.reset(), T5 = !1), e = e.sibling;
		}
	}
	function ry(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) iy(t, e), t = t.sibling;
		else ev(t, !1);
	}
	function iy(e, t) {
		var n = e.alternate;
		if (n === null) y0(e, !1);
		else switch (e.tag) {
			case 3:
				if (lv = ov = !1, p0(), ry(t, e), !ov && !cv) {
					if ((e = f0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						yb(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), lv = !0;
				}
				f0 = null;
				break;
			case 5:
				ry(t, e);
				break;
			case 4:
				r = ov, ov = !1, ry(t, e), ov && (cv = !0), ov = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? ry(t, e) : y0(e, !1));
				break;
			case 30:
				r = ov, i = p0(), ov = !1, ry(t, e), ov && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = vc(a, o), o = vc(n.memoizedProps, o);
				var s = bc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, m0 = 0, t = E0(e, n, t, o, s, a, !0), m0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (r4(e, e.memoizedProps.onUpdate), f0 = i) : i !== null && (i.push.apply(i, f0), f0 = i), ov = e.flags & 32 ? !0 : r;
				break;
			default: ry(t, e);
		}
	}
	function ay(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) fv(e, t.alternate, t), t = t.sibling;
	}
	function oy(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					y1(4, n, n.return), oy(n, r);
					break;
				case 1:
					C1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && x1(n, n.return, i), oy(n, r);
					break;
				case 27: r & 2 && cx(n.stateNode, n.type, n.memoizedProps);
				case 5:
					C1(n, n.return), n.tag !== 5 && n.tag !== 27 || E1(n), oy(n, r);
					break;
				case 6:
					E1(n);
					break;
				case 26:
					C1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), oy(n, r);
					break;
				case 22:
					n.memoizedState === null && oy(n, r);
					break;
				case 30:
					C1(n, n.return), oy(n, r);
					break;
				case 7: C1(n, n.return);
				default: oy(n, r);
			}
			e = e.sibling;
		}
	}
	function sy(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					sy(i, a, n), v1(4, a);
					break;
				case 1:
					if (sy(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) bf(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && b1(a), S1(a, a.return);
					break;
				case 27: n & 2 && c0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || T1(a), sy(i, a, n), s && r === null && o & 4 && n0(a), S1(a, a.return);
					break;
				case 6:
					T1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || tv || n5(fx(c.ownerDocument), a.type, c), sy(i, a, n), s && r === null && o & 4 && n0(a), S1(a, a.return);
					break;
				case 12:
					sy(i, a, n);
					break;
				case 31:
					sy(i, a, n), s && o & 4 && xv(i, a);
					break;
				case 13:
					sy(i, a, n), s && o & 4 && Sv(i, a);
					break;
				case 22:
					a.memoizedState === null && sy(i, a, n), S1(a, a.return);
					break;
				case 30:
					sy(i, a, n), S1(a, a.return);
					break;
				case 7: S1(a, a.return);
				default: sy(i, a, n);
			}
			t = t.sibling;
		}
	}
	function cy(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && rd(n));
	}
	function ly(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && rd(e));
	}
	function uy(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) dy(e, t, n, r), t = t.sibling;
		else i && T0(t);
	}
	function dy(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && w0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				uy(e, t, n, r), a & 2048 && v1(9, t);
				break;
			case 1:
				uy(e, t, n, r);
				break;
			case 3:
				uy(e, t, n, r), i && lv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && rd(a)));
				break;
			case 12:
				if (a & 2048) {
					uy(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else uy(e, t, n, r);
				break;
			case 31:
			case 13:
				uy(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && w0(t), o._visibility & 2 ? uy(e, t, n, r) : (o._visibility |= 2, fy(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && w0(s), o._visibility & 2 ? uy(e, t, n, r) : py(e, t)), a & 2048 && cy(s, t);
				break;
			case 24:
				uy(e, t, n, r), a & 2048 && ly(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (_0(a.child, !0), _0(t.child, !0)), uy(e, t, n, r);
				break;
			default: uy(e, t, n, r);
		}
	}
	function fy(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					fy(a, o, s, c, i), v1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, fy(a, o, s, c, i)) : u._visibility & 2 ? fy(a, o, s, c, i) : py(a, o), i && l & 2048 && cy(o.alternate, o);
					break;
				case 24:
					fy(a, o, s, c, i), i && l & 2048 && ly(o.alternate, o);
					break;
				default: fy(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function py(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					py(n, r), i & 2048 && cy(r.alternate, r);
					break;
				case 24:
					py(n, r), i & 2048 && ly(r.alternate, r);
					break;
				default: py(n, r);
			}
			t = t.sibling;
		}
	}
	var my = 8192;
	function hy(e, t, n) {
		if (e.subtreeFlags & my) for (e = e.child; e !== null;) gy(e, t, n), e = e.sibling;
	}
	function gy(e, t, n) {
		switch (e.tag) {
			case 26:
				hy(e, t, n), e.flags & my && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && s5(n, e)) : c5(n, Ev, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				hy(e, t, n), e.flags & my && (e = e.stateNode, (t & 335544128) === t && s5(n, e));
				break;
			case 3:
			case 4:
				var r = Ev;
				Ev = fx(e.stateNode.containerInfo), hy(e, t, n), Ev = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = my, my = 16777216, hy(e, t, n), my = r) : hy(e, t, n));
				break;
			case 30:
				if ((e.flags & my) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, u0 === null && (u0 = /* @__PURE__ */ new Map()), u0.set(r, i);
				}
				hy(e, t, n);
				break;
			default: hy(e, t, n);
		}
	}
	function _y(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function vy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				av = r, xy(r, e);
			}
			_y(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) yy(e), e = e.sibling;
	}
	function yy(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				vy(e), e.flags & 2048 && y1(9, e, e.return);
				break;
			case 3:
			case 12:
				vy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, by(e)) : vy(e);
				break;
			default: vy(e);
		}
	}
	function by(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				av = r, xy(r, e);
			}
			_y(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					y1(8, t, t.return), by(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, by(t));
					break;
				default: by(t);
			}
			e = e.sibling;
		}
	}
	function xy(e, t) {
		for (; av !== null;) {
			var n = av;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					y1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: rd(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, av = r;
			else for (n = e; av !== null;) {
				r = av;
				var i = r.sibling, a = r.return;
				if (gv(r), r === n) {
					av = null;
					break;
				}
				if (i !== null) {
					i.return = a, av = i;
					break;
				}
				av = a;
			}
		}
	}
	var Sy = {
		getCacheForType: function(e) {
			var t = Su(td), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Su(td).controller.signal;
		}
	}, Cy = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, wy = null, Ty = !1, Ey = !1, e2 = !1, t2 = 0, n2 = 0, r2 = 0, i2 = 0, a2 = 0, o2 = 0, s2 = 0, c2 = null, l2 = null, u2 = !1, d2 = 0, f2 = 0, p2 = 1e400, m2 = null, h2 = null, g2 = 0, _2 = null, v2 = null, y2 = 0, b2 = 0, x2 = null, S2 = null, C2 = null, w2 = null, T2 = null, E2 = 0, e4 = null;
	function t4() {
		return K & 2 && Y !== 0 ? Y & -Y : D.T === null ? er() : t6();
	}
	function n4() {
		if (o2 === 0) {
			if (!(Y & 536870912) || V) {
				var e = dn;
				!((dn <<= 1) & 3932160) && (dn = 262144), o2 = e;
			} else o2 = 536870912;
		}
		return (e = ep.current) !== null && (e.flags |= 32), o2;
	}
	function r4(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = e8(vc(e.memoizedProps, n))), w2 === null && (w2 = []), w2.push(t.bind(null, r));
		}
	}
	function i4(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (d4(e, 0), c4(e, Y, o2, !1)), bn(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (i2 |= n), n2 === 4 && c4(e, Y, o2, !1)), x3(e));
	}
	function a4(e, t, n) {
		if (K & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || hn(e, t), a = r ? y4(e, t) : _4(e, t, !0), o = r;
		do {
			if (a === 0) {
				Ey && !r && c4(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !s4(n)) a = _4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = c2;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (d4(c, s).flags |= 256), (s = _4(c, s, !1)) !== 2 && s !== 6) {
								if (e2 && !l) {
									c.errorRecoveryDisabledLanes |= o, i2 |= o, a = 4;
									break e;
								}
								o = l2, l2 = a, o !== null && (l2 === null ? l2 = o : l2.push.apply(l2, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					d4(e, 0), c4(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							c4(r, t, o2, !Ty);
							break e;
						case 2:
							l2 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = d2 + 300 - xt(), 10 < a)) {
						if (c4(r, t, o2, !Ty), mn(r, 0, !0) !== 0) break e;
						y2 = t, r.timeoutHandle = lb(o4.bind(null, r, n, l2, m2, u2, t, o2, i2, s2, Ty, o, "Throttled", -0, 0), a);
						break e;
					}
					o4(r, n, l2, m2, u2, t, o2, i2, s2, Ty, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		x3(e);
	}
	function o4(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: wi
		}, u0 = null, gy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = f5.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? d2 - xt() : (a & 4194048) === a ? f2 - xt() : 0, (m = u5(d, m)) !== null) ? (y2 = a, e.cancelPendingCommit = m(E4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), c4(e, a, o, !l)) : E4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function s4(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!hs(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function c4(e, t, n, r) {
		t = gn(e, t), t &= ~a2, t &= ~i2, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - sn(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Sn(e, n, t);
	}
	function l4() {
		return K & 6 ? !0 : (S3(0, !1), !1);
	}
	function u4() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, mu = pu = null, tm(e), tf = null, nf = 0, e = J;
			for (; e !== null;) _1(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function d4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, ub(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), y2 = 0, u4(), q = e, J = n = cl(e.current, null), Y = t, X = 0, wy = null, Ty = !1, Ey = hn(e, t), e2 = !1, s2 = o2 = a2 = i2 = r2 = n2 = 0, l2 = c2 = null, u2 = !1, t2 = gn(e, t), Tc(), n;
	}
	function f4(e, t) {
		H = null, D.H = dg, t === vd || t === bd ? (t = Ed(), X = 3) : t === yd ? (t = Ed(), X = 4) : X = t === n_ ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, wy = t, J === null && (n2 = 1, Cg(e, gl(t, e.current)));
	}
	function p4() {
		var e = ep.current;
		return e === null ? !0 : (Y & 4194048) === Y ? tp === null : (Y & 62914560) === Y || Y & 536870912 ? e === tp : !1;
	}
	function m4() {
		var e = D.H;
		return D.H = dg, e === null ? dg : e;
	}
	function h4() {
		var e = D.A;
		return D.A = Sy, e;
	}
	function g4() {
		n2 = 4, Ty || (Y & 4194048) !== Y && ep.current !== null || (Ey = !0), !(r2 & 0x7ffffff) && !(i2 & 0x7ffffff) || q === null || c4(q, Y, o2, !1);
	}
	function _4(e, t, n) {
		var r = K;
		K |= 2;
		var i = m4(), a = h4();
		(q !== e || Y !== t) && (m2 = null, d4(e, t)), t = !1;
		var o = n2;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = wy;
					switch (X) {
						case 8:
							u4(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							ep.current === null && (t = !0);
							var l = X;
							if (X = 0, wy = null, C4(e, s, c, l), n && Ey) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, wy = null, C4(e, s, c, l);
					}
				}
				v4(), o = n2;
				break;
			} catch (t) {
				f4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, mu = pu = null, K = r, D.H = i, D.A = a, J === null && (q = null, Y = 0, Tc()), o;
	}
	function v4() {
		for (; J !== null;) x4(J);
	}
	function y4(e, t) {
		var n = K;
		K |= 2;
		var r = m4(), a = h4();
		q !== e || Y !== t ? (m2 = null, p2 = xt() + 500, d4(e, t)) : Ey = hn(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var o = wy;
					t: switch (X) {
						case 1:
							X = 0, wy = null, C4(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Sd(o)) {
								X = 0, wy = null, S4(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), x3(e);
							}, o.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							Sd(o) ? (X = 0, wy = null, S4(t)) : (X = 0, wy = null, C4(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (J.tag) {
								case 26: s = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (s ? a5(s) : c.stateNode.complete) {
										X = 0, wy = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, w4(u));
										}
										break t;
									}
							}
							X = 0, wy = null, C4(e, t, o, 5);
							break;
						case 6:
							X = 0, wy = null, C4(e, t, o, 6);
							break;
						case 8:
							u4(), n2 = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				b4();
				break;
			} catch (t) {
				f4(e, t);
			}
		while (1);
		return mu = pu = null, D.H = r, D.A = a, K = n, J === null ? (q = null, Y = 0, Tc(), n2) : 0;
	}
	function b4() {
		for (; J !== null && !yt();) x4(J);
	}
	function x4(e) {
		var t = l1(e.alternate, e, t2);
		e.memoizedProps = e.pendingProps, t === null ? w4(e) : J = t;
	}
	function S4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = g_(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = g_(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				tm(t);
				var r = t;
				r === tu && (V ? (su(r), r.tag === 5 && r.stateNode != null && (B = r.stateNode)) : (su(r), V = !0));
			default: _1(n, t), t = J = ll(t, t2), t = l1(n, t, t2);
		}
		e.memoizedProps = e.pendingProps, t === null ? w4(e) : J = t;
	}
	function C4(e, t, n, r) {
		mu = pu = null, tm(t), tf = null, nf = 0;
		var i = t.return;
		try {
			if (t_(e, i, t, n, Y)) {
				n2 = 1, Cg(e, gl(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			n2 = 1, Cg(e, gl(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (V || r === 1 ? e = !0 : Ey || Y & 536870912 ? e = !1 : (Ty = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ep.current) !== null && r.tag === 13 && (r.flags |= 16384)), T4(t, e)) : w4(t);
	}
	function w4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				T4(t, Ty);
				return;
			}
			e = t.return;
			var n = h1(t.alternate, t, t2);
			if (n !== null) {
				J = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		n2 === 0 && (n2 = 5);
	}
	function T4(e, t) {
		do {
			var n = g1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		n2 = 6, J = null;
	}
	function E4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			s3();
		while (g2 !== 0);
		if (K & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === q && (J = q = null, Y = 0), v2 = t, _2 = e, y2 = n, x2 = a, S2 = r, e3(e, t, n, s, c, l, f);
		}
	}
	function e3(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (b2 = s, s |= wc, xn(e, n, s, r, i, a), w2 = null, (n & 335544064) === n ? (T2 = function(e) {
			var t = e.transitionTypes;
			return e.transitionTypes = null, t;
		}(e), r = 10262) : (T2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
			return _t(e, t);
		}(Tt, function() {
			return c3(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), l0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = D.T, D.T = null, i = O.p, O.p = 2, a = K, K |= 4;
			try {
				uv(e, t, n);
			} finally {
				K = a, O.p = i, D.T = r;
			}
		}
		g2 = 1, l0 ? C2 = Tb(o, e.containerInfo, T2, r3, i3, n3, a3, c3, t3, null, null) : (r3(), i3(), a3());
	}
	function t3(e) {
		g2 !== 0 && (0, _2.onRecoverableError)(e, { componentStack: null });
	}
	function n3() {
		g2 === 3 && (g2 = 0, iy(v2, _2), g2 = 4);
	}
	function r3() {
		if (g2 === 1) {
			g2 = 0;
			var e = _2, t = v2, n = y2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = D.T, D.T = null;
				var i = O.p;
				O.p = 2;
				var a = K;
				K |= 4;
				try {
					sv = cv = !1, ey(t, e, n), n = nb;
					var o = xs(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && bs(s.ownerDocument.documentElement, s)) {
						if (c !== null && Ss(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ys(s, h), v = ys(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					T5 = !!tb, nb = tb = null;
				} finally {
					K = a, O.p = i, D.T = r;
				}
			}
			e.current = t, g2 = 2;
		}
	}
	function i3() {
		if (g2 === 2) {
			g2 = 0;
			var e = _2, t = v2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = K;
				K |= 4;
				try {
					fv(e, t.alternate, t);
				} finally {
					K = i, O.p = r, D.T = n;
				}
			}
			g2 = 3;
		}
	}
	function a3() {
		if (g2 === 4 || g2 === 3) {
			g2 = 0;
			var e = C2;
			C2 = null, bt();
			var t = _2, n = v2, r = y2, i = S2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? g2 = 5 : (g2 = 0, v2 = _2 = null, o3(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (h2 = null), En(r), n = n.stateNode, an && typeof an.onCommitFiberRoot == "function") try {
				an.onCommitFiberRoot(rn, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = D.T, a = O.p, O.p = 2, D.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					D.T = n, O.p = a;
				}
			}
			if (i = w2, o = T2, T2 = null, i !== null && (w2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			y2 & 3 && s3(), x3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === e4 ? E2++ : (E2 = 0, e4 = t) : (E2 = 0, e4 = null), S3(0, !1);
		}
	}
	function o3(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, rd(t));
	}
	function s3() {
		return C2 !== null && (C2.skipTransition(), C2 = null), r3(), i3(), a3(), c3();
	}
	function c3() {
		if (g2 !== 5) return !1;
		var e = _2, t = b2;
		b2 = 0;
		var n = En(y2), r = D.T, a = O.p;
		try {
			O.p = 32 > n ? 32 : n, D.T = null, n = x2, x2 = null;
			var o = _2, s = y2;
			if (g2 = 0, v2 = _2 = null, y2 = 0, K & 6) throw Error(i(331));
			var c = K;
			if (K |= 4, yy(o.current), dy(o, o.current, s, n), K = c, S3(0, !1), an && typeof an.onPostCommitFiberRoot == "function") try {
				an.onPostCommitFiberRoot(rn, o);
			} catch {}
			return !0;
		} finally {
			O.p = a, D.T = r, o3(e, t);
		}
	}
	function l3(e, t, n) {
		t = gl(n, t), t = Tg(e.stateNode, t, 2), (e = mf(e, t, 2)) !== null && (bn(e, 2), x3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) l3(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				l3(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (h2 === null || !h2.has(r))) {
					e = gl(n, e), n = Eg(2), (r = mf(t, n, 2)) !== null && (e_(n, r, t, e), bn(r, 2), x3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function u3(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Cy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (e2 = !0, i.add(n), e = d3.bind(null, e, t, n), t.then(e, e));
	}
	function d3(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (n2 === 4 || n2 === 3 && (Y & 62914560) === Y && 300 > xt() - d2 ? K & 2 ? a2 |= n : d4(e, 0) : a2 |= n, s2 === Y && (s2 = 0)), x3(e);
	}
	function f3(e, t) {
		t === 0 && (t = vn()), (e = tl(e, t)) !== null && (bn(e, t), x3(e));
	}
	function p3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), f3(e, n);
	}
	function m3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), f3(e, n);
	}
	var h3 = null, g3 = null, _3 = !1, v3 = !1, y3 = !1, b3 = 0;
	function x3(e) {
		e !== g3 && e.next === null && (g3 === null ? h3 = g3 = e : g3 = g3.next = e), v3 = !0, _3 || (_3 = !0, pb(function() {
			K & 6 ? _t(Ct, C3) : w3();
		}));
	}
	function S3(e, t) {
		if (!y3 && v3) {
			y3 = !0;
			do
				for (var n = !1, r = h3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - sn(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, e6(r, a));
						} else a = Y, !((a = mn(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || hn(r, a) || (n = !0, e6(r, a));
					}
					r = r.next;
				}
			while (n);
			y3 = !1;
		}
	}
	function C3() {
		w3();
	}
	function w3() {
		v3 = _3 = !1;
		var e = 0;
		b3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== cb && (cb = e, !0) : (cb = null, !1);
		}() && (e = b3);
		for (var t = xt(), n = null, r = h3; r !== null;) {
			var i = r.next, a = T3(r, t);
			a === 0 ? (r.next = null, n === null ? h3 = i : n.next = i, i === null && (g3 = n)) : (n = r, (e !== 0 || a & 3) && (v3 = !0)), r = i;
		}
		g2 !== 0 && g2 !== 5 || S3(e, !1), b3 !== 0 && (b3 = 0);
	}
	function T3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - sn(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = _n(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = mn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && vt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || hn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && vt(r), En(n)) {
				case 2:
				case 8:
					n = wt;
					break;
				case 32:
					n = Tt;
					break;
				case 268435456:
					n = en;
					break;
				default: n = Tt;
			}
			return r = E3.bind(null, e), n = _t(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && vt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function E3(e, t) {
		if (g2 !== 0 && g2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (s3() && e.callbackNode !== n) return null;
		var r = Y;
		return (r = mn(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (a4(e, r, t), T3(e, xt()), e.callbackNode != null && e.callbackNode === n ? E3.bind(null, e) : null);
	}
	function e6(e, t) {
		if (s3()) return null;
		a4(e, t, !0);
	}
	function t6() {
		if (b3 === 0) {
			var e = cd;
			e === 0 && (e = un, !((un <<= 1) & 261888) && (un = 256)), b3 = e;
		}
		return b3;
	}
	function n6(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ci(e);
	}
	function r6(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = n6((i[ir] || null).action), o = r.submitter;
			o && (t = (t = o[ir] || null) ? n6(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
			var s = new ga("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (b3 !== 0) {
								var e = new FormData(i, o);
								wh(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), wh(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var i6 = 0; i6 < hc.length; i6++) {
		var a6 = hc[i6];
		gc(a6.toLowerCase(), "on" + (a6[0].toUpperCase() + a6.slice(1)));
	}
	gc(sc, "onAnimationEnd"), gc(cc, "onAnimationIteration"), gc(lc, "onAnimationStart"), gc("dblclick", "onDoubleClick"), gc("focusin", "onFocus"), gc("focusout", "onBlur"), gc(uc, "onTransitionRun"), gc(dc, "onTransitionStart"), gc(fc, "onTransitionCancel"), gc(pc, "onTransitionEnd"), Sr("onMouseEnter", ["mouseout", "mouseover"]), Sr("onMouseLeave", ["mouseout", "mouseover"]), Sr("onPointerEnter", ["pointerout", "pointerover"]), Sr("onPointerLeave", ["pointerout", "pointerover"]), xr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), xr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), xr("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), xr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), xr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), xr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var o6 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), s6 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(o6));
	function c6(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						xc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						xc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[or];
		n === void 0 && (n = t[or] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (f6(t, e, 2, !1), n.add(r));
	}
	function l6(e, t, n) {
		var r = 0;
		t && (r |= 4), f6(n, e, r, t);
	}
	var u6 = "_reactListening" + Math.random().toString(36).slice(2);
	function d6(e) {
		if (!e[u6]) {
			e[u6] = !0, yr.forEach(function(t) {
				t !== "selectionchange" && (s6.has(t) || l6(t, !1, e), l6(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[u6] || (t[u6] = !0, l6("selectionchange", !1, t));
		}
	}
	function f6(e, t, n, r) {
		switch (a7(t)) {
			case 2:
				var i = E5;
				break;
			case 8:
				i = e7;
				break;
			default: i = t7;
		}
		n = i.bind(null, t, n, e), i = void 0, !oa || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function p6(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = pr(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		ra(function() {
			var r = o, i = Ei(n), s = [];
			e: {
				var c = mc.get(e);
				if (c !== void 0) {
					var l = ga, u = e;
					switch (e) {
						case "keypress": if (da(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = I;
							break;
						case "focusin":
							u = "focus", l = Ta;
							break;
						case "focusout":
							u = "blur", l = Ta;
							break;
						case "beforeblur":
						case "afterblur":
							l = Ta;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Ca;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = wa;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = so;
							break;
						case sc:
						case cc:
						case lc:
							l = Ea;
							break;
						case pc:
							l = co;
							break;
						case "scroll":
						case "scrollend":
							l = va;
							break;
						case "wheel":
							l = lo;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = eo;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = ao;
							break;
						case "submit":
							l = oo;
							break;
						case "toggle":
						case "beforetoggle": l = uo;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = ia(m, p)) != null && d.push(m6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== Ti && (u = n.relatedTarget || n.fromElement) && (pr(u) || u[ar])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? pr(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Ca, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = ao, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : hr(c), h = l == null ? u : hr(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, pr(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? re(c, l, g6) : null, c !== null && _6(s, u, c, d, !1), l !== null && f !== null && _6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? hr(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = is;
					else if (To(c)) {
						if (as) _ = ms;
						else {
							_ = fs;
							var v = ds;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && bi(r.elementType) && (_ = is) : _ = ps;
					if (_ &&= _(e, r)) {
						Eo(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? hr(r) : window, e) {
					case "focusin":
						(To(v) || v.contentEditable === "true") && (ws = v, Ts = r, Es = null);
						break;
					case "focusout":
						Es = Ts = ws = null;
						break;
					case "mousedown":
						ec = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ec = !1, tc(s, n, i);
						break;
					case "selectionchange": if (Cs) break;
					case "keydown":
					case "keyup": tc(s, n, i);
				}
				var y;
				if (po) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else xo ? yo(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (go && n.locale !== "ko" && (xo || b !== "onCompositionStart" ? b === "onCompositionEnd" && xo && (y = ua()) : (ca = i, la = "value" in ca ? ca.value : ca.textContent, xo = !0)), v = h6(r, b), 0 < v.length && (b = new to(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = bo(n)) !== null) && (b.data = y))), (y = ho ? So(e, n) : Co(e, n)) && (b = h6(r, "onBeforeInput"), 0 < b.length && (v = new to("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), r6(s, e, r, n, i);
			}
			c6(s, t);
		});
	}
	function m6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function h6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = ia(e, n)) != null && r.unshift(m6(e, i, a)), (i = ia(e, t)) != null && r.push(m6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function g6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function _6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = ia(n, a)) != null && o.unshift(m6(n, l, c)) : i || (l = ia(n, a)) != null && o.push(m6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var v6 = /\r\n?/g, y6 = /\u0000|\uFFFD/g;
	function b6(e) {
		return (typeof e == "string" ? e : "" + e).replace(v6, "\n").replace(y6, "");
	}
	function x6(e, t) {
		return t = b6(t), b6(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || j(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && j(e, "" + r);
				else return;
				break;
			case "className":
				ni(e, "class", r);
				break;
			case "tabIndex":
				ni(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				ni(e, n, r);
				break;
			case "style":
				yi(e, r, o);
				return;
			case "data": if (t !== "object") {
				ni(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Ci(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Ci(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = wi);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Ci(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), ti(e, "popover", r);
				break;
			case "xlinkActuate":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				ri(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				ri(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				ri(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				ri(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				ti(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = xi.get(n) || n, ti(e, n, r);
			else return;
		}
		A = !0;
	}
	function S6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				yi(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") j(e, r);
				else if (typeof r == "number" || typeof r == "bigint") j(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = wi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!br.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[ir] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					A = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : ti(e, n, r);
				}
				return;
		}
		A = !0;
	}
	function C6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				fi(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && mi(e, !!r, n, !0) : mi(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				gi(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < o6.length; r++) Q(o6[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (bi(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && S6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	var w6 = {};
	function T6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (A = !0), o = m;
							break;
						case "name":
							m !== f && (A = !0), a = m;
							break;
						case "checked":
							m !== f && (A = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (A = !0), d = m;
							break;
						case "value":
							m !== f && (A = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (A = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				di(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (A = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (A = !0), c = o;
						break;
					case "multiple": o !== l && (A = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? mi(e, !!n, n ? [] : "", !1) : mi(e, !!n, t, !0)) : mi(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (A = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (A = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				hi(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (A = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (bi(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && S6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || S6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function E6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function eb() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && E6(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && E6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
	}
	var tb = null, nb = null;
	function rb(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function ib(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function ab(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function ob(e, t, n, r) {
		return n = rb(n).createElement(e), n[rr] = r, n[ir] = t, C6(n, e, t), _r(n), n;
	}
	function sb(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var cb = null, lb = typeof setTimeout == "function" ? setTimeout : void 0, ub = typeof clearTimeout == "function" ? clearTimeout : void 0, db = typeof Promise == "function" ? Promise : void 0, fb = typeof requestAnimationFrame == "function" ? requestAnimationFrame : lb, pb = typeof queueMicrotask == "function" ? queueMicrotask : db === void 0 ? lb : function(e) {
		return db.resolve(null).then(e).catch(mb);
	};
	function mb(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function hb(e) {
		return e === "head";
	}
	function gb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), w7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") lx(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, lx(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[ur] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && lx(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		w7(t);
	}
	function _b(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function vb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function yb(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function bb(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function xb(e) {
		return bb(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return bb(t, n, e);
	}
	function Cb(e) {
		return e.documentElement.clientHeight;
	}
	function wb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Tb(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if ((u += o5(f)) > l5) {
									s.length = o;
									break;
								}
								f = new Promise(wb.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Eb(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Eb.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : S({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Eb.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Eb.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function e8(e) {
		return {
			name: e,
			group: new Eb("group", e),
			imagePair: new Eb("image-pair", e),
			old: new Eb("old", e),
			new: new Eb("new", e)
		};
	}
	function t8(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	t8.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (o8(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = i8(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), p(this._fragmentFiber.child, !1, n8, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function n8(e, t, n, r) {
		return y(e).addEventListener(t, n, r), !1;
	}
	t8.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = o8(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = i8(i.optionsOrUseCapture), p(this._fragmentFiber.child, !1, r8, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function r8(e, t, n, r) {
		return y(e).removeEventListener(t, n, r), !1;
	}
	function i8(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function a8(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function o8(e, t, n, r) {
		if (e.length === 0) return -1;
		r = a8(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && a8(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	t8.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = y(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, i8(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, i8(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, t8.prototype.focus = function(e) {
		p(this._fragmentFiber.child, !0, s8, e, void 0, void 0);
	};
	function s8(e, t) {
		return e.tag !== 6 && (e = y(e), ox(e, t));
	}
	t8.prototype.focusLast = function(e) {
		var t = [];
		p(this._fragmentFiber.child, !0, c8, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !s8(t[n], e); n--);
	};
	function c8(e, t) {
		return t.push(e), !1;
	}
	t8.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = y(e), (e = rb(e).activeElement) !== null && p(this._fragmentFiber.child, !1, l8, e, void 0, void 0));
	};
	function l8(e, t) {
		return e.tag === 6 ? !1 : (e = y(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	t8.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(this._fragmentFiber.child, !1, u8, e, void 0, void 0);
	};
	function u8(e, t) {
		return e.tag === 6 || (e = y(e), t.observe(e)), !1;
	}
	t8.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), p(this._fragmentFiber.child, !1, d8, e, void 0, void 0);
			for (var n = t = 0; n < f8.length; n++) {
				var r = f8[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : f8[t++] = r;
			}
			f8.length = t;
		}
	};
	function d8(e, t) {
		return e.tag === 6 || (e = y(e), t.unobserve(e)), !1;
	}
	var f8 = [], p8 = !1;
	function m8(e, t, n) {
		f8.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), p8 || (p8 = !0, function(e) {
			fb(function() {
				fb(function(t) {
					return e(t);
				});
			});
		}(function() {
			p8 = !1;
			var e = f8;
			f8 = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	t8.prototype.getClientRects = function() {
		var e = [];
		return p(this._fragmentFiber.child, !1, h8, e, void 0, void 0), e;
	};
	function h8(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = y(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	t8.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : y(t).getRootNode(e);
	}, t8.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		p(this._fragmentFiber.child, !1, c8, n, void 0, void 0);
		var r = y(t);
		if (n.length === 0) {
			if (n = r, g(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = _(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = y(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = y(n[0]), i = y(n[n.length - 1]);
		var a = g(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || g8(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function g8(e, t, n, r, i) {
		var a = pr(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = h(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = re(n, a, x)) === null ? t = !1 : (p(t, !0, te, a, n), a = b, b = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = re(r, a, x)) === null ? t = !1 : (p(t, !0, ne, a, r), a = b, ee = b = null, t = a !== null)), t) : !1;
	}
	function _8(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	t8.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		p(this._fragmentFiber.child, !1, c8, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = _(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = y(r), _8(e, n);
				return;
			}
			if ((r = y(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = y(a), _8(a, n)) : y(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function v8(e, t) {
		return e = y(e), y8(e, t), !1;
	}
	function y8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function b8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, i8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < f8.length; i++) {
				var a = f8[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (f8[r++] = a);
			}
			f8.length = r, n.observe(e);
		}), y8(e, t));
	}
	function x8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, i8(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? m8(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function S8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					S8(n), fr(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function C8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[ur]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = nx(e.nextSibling)) === null) break;
		}
		return null;
	}
	function w8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = nx(e.nextSibling)) === null) return null;
		return e;
	}
	function T8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = nx(e.nextSibling)) === null) return null;
		return e;
	}
	function E8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function ex(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function tx(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function nx(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var rx = null;
	function ix(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return nx(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function ax(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ox(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function sx(e, t, n) {
		switch (t = rb(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function cx(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, w6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === wi && (e.onclick = null), fr(e);
	}
	function lx(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		fr(e);
	}
	var ux = /* @__PURE__ */ new Map(), dx = /* @__PURE__ */ new Set();
	function fx(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var px = O.d;
	O.d = {
		f: function() {
			var e = px.f(), t = l4();
			return e || t;
		},
		r: function(e) {
			var t = mr(e);
			t !== null && t.tag === 5 && t.type === "form" ? Eh(t) : px.r(e);
		},
		D: function(e) {
			px.D(e), hx("dns-prefetch", e, null);
		},
		C: function(e, t) {
			px.C(e, t), hx("preconnect", e, t);
		},
		L: function(e, t, n) {
			px.L(e, t, n);
			var r = mx;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + ui(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + ui(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + ui(n.imageSizes) + "\"]")) : i += "[href=\"" + ui(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = _x(e);
						break;
					case "script": a = xx(e);
				}
				if (!(ux.has(a) || (e = S({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), ux.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(vx(a)) || t === "script" && r.querySelector(Sx(a))))) {
					var o = r.createElement("link");
					C6(o, "link", e), t === "style" && (o[dr] = !0, o.onload = o.onerror = function() {
						vr(o);
					}), _r(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			px.m(e, t);
			var n = mx;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + ui(r) + "\"][href=\"" + ui(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = xx(e);
				}
				if (!ux.has(a) && (e = S({
					rel: "modulepreload",
					href: e
				}, t), ux.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(Sx(a))) return;
					}
					r = n.createElement("link"), C6(r, "link", e), _r(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			px.X(e, t);
			var n = mx;
			if (n && e) {
				var r = gr(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = S({
					src: e,
					async: !0
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), _r(a), C6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			px.S(e, t, n);
			var r = mx;
			if (r && e) {
				var i = gr(r).hoistableStyles, a = _x(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(vx(a))) s.loading = 5;
					else {
						e = S({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = ux.get(a)) && Tx(e, n);
						var c = o = r.createElement("link");
						_r(c), C6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, wx(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			px.M(e, t);
			var n = mx;
			if (n && e) {
				var r = gr(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = S({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), _r(a), C6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var mx = typeof document > "u" ? null : document;
	function hx(e, t, n) {
		var r = mx;
		if (r && typeof t == "string" && t) {
			var i = ui(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), dx.has(i) || (dx.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), C6(t, "link", e), _r(t), r.head.appendChild(t)));
		}
	}
	function gx(e, t, n, r) {
		var a = (a = rt.current) ? fx(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = _x(n.href), t = gr(a).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = _x(n.href);
					var o = gr(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(vx(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = ux.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, ux.set(e, o)), bx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = xx(n), t = gr(a).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function _x(e) {
		return "href=\"" + ui(e) + "\"";
	}
	function vx(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function yx(e) {
		return S({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function bx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[dr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[dr] = !0, t.onload = t.onerror = vr.bind(null, t), C6(t, "link", n), _r(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function xx(e) {
		return "[src=\"" + ui(e) + "\"]";
	}
	function Sx(e) {
		return "script[async]" + e;
	}
	function Cx(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + ui(n.href) + "\"]");
				if (r) return t.instance = r, _r(r), r;
				var a = S({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), _r(r), C6(r, "style", a), wx(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = _x(n.href);
				var o = e.querySelector(vx(a));
				if (o) return t.state.loading |= 4, t.instance = o, _r(o), o;
				r = yx(n), (a = ux.get(a)) && Tx(r, a), o = (e.ownerDocument || e).createElement("link"), _r(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), C6(o, "link", r), t.state.loading |= 4, wx(o, n.precedence, e), t.instance = o;
			case "script": return o = xx(n.src), (a = e.querySelector(Sx(o))) ? (t.instance = a, _r(a), a) : (r = n, (a = ux.get(o)) && (r = S({}, n), Ex(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), _r(a), C6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, wx(r, n.precedence, e));
		return t.instance;
	}
	function wx(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function Tx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Ex(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var e5 = null;
	function t5(e, t, n) {
		if (e5 === null) {
			var r = /* @__PURE__ */ new Map(), i = e5 = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = e5, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[ur] || a[rr] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function n5(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function r5(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function i5(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function a5(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function o5(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function s5(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += o5(t), e.suspenseyImages.push(t)), e = p5.bind(e), t.decode().then(e, e));
	}
	function c5(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = _x(r.href), a = t.querySelector(vx(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = f5.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, _r(a);
					return;
				}
				a = t.ownerDocument || t, r = yx(r), (i = ux.get(i)) && Tx(r, i), a = a.createElement("link"), _r(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), C6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = f5.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var l5 = 0;
	function u5(e, t) {
		return e.stylesheets && e.count === 0 && h5(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && h5(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && l5 === 0 && (l5 = 62500 * eb());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && h5(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > l5 ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function d5(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) h5(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function f5() {
		this.count--, d5(this);
	}
	function p5() {
		this.imgCount--, d5(this);
	}
	var m5 = null;
	function h5(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, m5 = /* @__PURE__ */ new Map(), t.forEach(g5, e), m5 = null, f5.call(e));
	}
	function g5(e, t) {
		if (!(t.state.loading & 4)) {
			var n = m5.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), m5.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = f5.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var _5 = {
		$$typeof: ce,
		Provider: null,
		Consumer: null,
		_currentValue: Ce,
		_currentValue2: Ce,
		_threadCount: 0
	};
	function v5(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = yn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = yn(0), this.hiddenUpdates = yn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function y5(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new v5(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ol(3, null, null, t), e.current = a, a.stateNode = e, t = nd(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, df(a), e;
	}
	function b5(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = il : il;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = pf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = mf(e, r, t)) !== null && (i4(n, e, t), hf(n, e, t));
	}
	function x5(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function S5(e, t) {
		x5(e, t), (e = e.alternate) && x5(e, t);
	}
	function C5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = tl(e, 67108864);
			t !== null && i4(t, e, 67108864), S5(e, 67108864);
		}
	}
	function w5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = t4();
			t = Tn(t);
			var n = tl(e, t);
			n !== null && i4(n, e, t), S5(e, t);
		}
	}
	var T5 = !0;
	function E5(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 2, t7(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function e7(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 8, t7(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function t7(e, t, n, r) {
		if (T5) {
			var i = n7(r);
			if (i === null) p6(e, t, r, r7, n), m7(e, r);
			else if (g7(i, e, t, n, r)) r.stopPropagation();
			else if (m7(e, r), t & 4 && -1 < p7.indexOf(e)) {
				for (; i !== null;) {
					var a = mr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = pn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - sn(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									x3(a), !(K & 6) && (p2 = xt() + 500, S3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = tl(a, 2)) !== null && i4(s, a, 2), l4(), S5(a, 2);
					}
					if ((a = n7(r)) === null && p6(e, t, r, r7, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else p6(e, t, r, null, n);
		}
	}
	function n7(e) {
		return e = Ei(e), i7(e);
	}
	var r7 = null;
	function i7(e) {
		if (r7 = null, (e = pr(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return r7 = e, null;
	}
	function a7(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (St()) {
				case Ct: return 2;
				case wt: return 8;
				case Tt:
				case Et: return 32;
				case en: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var o7 = !1, s7 = null, c7 = null, l7 = null, u7 = /* @__PURE__ */ new Map(), d7 = /* @__PURE__ */ new Map(), f7 = [], p7 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function m7(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				s7 = null;
				break;
			case "dragenter":
			case "dragleave":
				c7 = null;
				break;
			case "mouseover":
			case "mouseout":
				l7 = null;
				break;
			case "pointerover":
			case "pointerout":
				u7.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": d7.delete(t.pointerId);
		}
	}
	function h7(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = mr(t)) !== null && C5(t), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function g7(e, t, n, r, i) {
		switch (t) {
			case "focusin": return s7 = h7(s7, e, t, n, r, i), !0;
			case "dragenter": return c7 = h7(c7, e, t, n, r, i), !0;
			case "mouseover": return l7 = h7(l7, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return u7.set(a, h7(u7.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, d7.set(a, h7(d7.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function _7(e) {
		var t = pr(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, tr(e.priority, function() {
							w5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, tr(e.priority, function() {
							w5(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function v7(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = n7(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Ti = r, n.target.dispatchEvent(r), Ti = null;
			} else return (t = mr(n)) !== null && C5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function y7(e, t, n) {
		v7(e) && n.delete(t);
	}
	function b7() {
		o7 = !1, s7 !== null && v7(s7) && (s7 = null), c7 !== null && v7(c7) && (c7 = null), l7 !== null && v7(l7) && (l7 = null), u7.forEach(y7), d7.forEach(y7);
	}
	function x7(e, n) {
		e.blockedOn === n && (e.blockedOn = null, o7 || (o7 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, b7)));
	}
	var S7 = null;
	function C7(e) {
		S7 !== e && (S7 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			S7 === e && (S7 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (i7(r || n) === null) continue;
					break;
				}
				var a = mr(n);
				a !== null && (e.splice(t, 3), t -= 3, wh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function w7(e) {
		function t(t) {
			return x7(t, e);
		}
		s7 !== null && x7(s7, e), c7 !== null && x7(c7, e), l7 !== null && x7(l7, e), u7.forEach(t), d7.forEach(t);
		for (var n = 0; n < f7.length; n++) {
			var r = f7[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < f7.length && (n = f7[0]).blockedOn === null;) _7(n), n.blockedOn === null && f7.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[ir] || null;
			if (typeof a == "function") o || C7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[ir] || null) s = o.formAction;
					else if (i7(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), C7(n);
			}
		}
	}
	function T7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function E7(e) {
		this._internalRoot = e;
	}
	e9.prototype.render = E7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		b5(t.current, t4(), e, t, null, null);
	}, e9.prototype.unmount = E7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			b5(e.current, 2, null, e, null, null), l4(), t[ar] = null;
		}
	};
	function e9(e) {
		this._internalRoot = e;
	}
	e9.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = er();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < f7.length && t !== 0 && t < f7[n].priority; n++);
			f7.splice(n, 0, e), n === 0 && _7(e);
		}
	};
	var t9 = n.version;
	if (t9 !== "19.3.1") throw Error(i(527, t9, "19.3.1"));
	O.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = l(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode;
	};
	var n9 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: D,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var r9 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!r9.isDisabled && r9.supportsFiber) try {
			rn = r9.inject(n9), an = r9;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = bg, o = xg, s = Sg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = y5(e, 1, !1, null, null, n, r, null, a, o, s, T7), e[ar] = t.current, d6(e), new E7(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function v(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: _(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var y = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, b = (e) => {
	let t = y(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, ee = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
}, te = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function ne(e) {
	return e != null;
}
function x(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? te.width, a = e.size ?? e.height ?? te.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? ee(...c) : ee("lucide", ...s, ...c), u = t.strokeWidth ?? te["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? te.width) / Number(t.size ?? t.width ?? te.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(te).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && ne(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && ne(t.width) && { [r("width")]: t.width },
			..."height" in t && ne(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function re(e, t = {}) {
	return x(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var S = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, C = /* @__PURE__ */ c(u(), 1), w = /* @__PURE__ */ c(u()), ie = C.createContext({}), ae = () => C.useContext(ie), oe = C.forwardRef(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = ae() ?? {}, y = S(d), [b, te, ne = []] = re(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: ee(v, s),
		hasA11yProp: y,
		attributes: d
	});
	return C.createElement(b, {
		ref: f,
		...te
	}, [...ne.map(([e, t]) => C.createElement(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function T(e, t = [], n = []) {
	let r = typeof e == "string" ? v(e, t, n) : e, i = C.forwardRef(({ className: e, ...t }, n) => C.createElement(oe, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = b(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var se = {
	name: "arrow-left",
	size: 24,
	node: [["path", {
		d: "m12 19-7-7 7-7",
		key: "1l729n"
	}], ["path", {
		d: "M19 12H5",
		key: "x3x0zl"
	}]]
};
se.node;
var ce = T(se), le = {
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
};
le.node;
var E = T(le), ue = {
	name: "chart-no-axes-column-increasing",
	size: 24,
	node: [
		["path", {
			d: "M5 21v-6",
			key: "1hz6c0"
		}],
		["path", {
			d: "M12 21V9",
			key: "uvy0l4"
		}],
		["path", {
			d: "M19 21V3",
			key: "11j9sm"
		}]
	],
	aliases: ["bar-chart"]
};
ue.node;
var de = T(ue), fe = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
fe.node;
var pe = T(fe), me = {
	name: "clock-3",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "M12 6v6h4",
		key: "135r8i"
	}]]
};
me.node;
var he = T(me), ge = {
	name: "crown",
	size: 24,
	node: [["path", {
		d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
		key: "1vdc57"
	}], ["path", {
		d: "M5 21h14",
		key: "11awu3"
	}]]
};
ge.node;
var _e = T(ge), ve = {
	name: "flag",
	size: 24,
	node: [["path", {
		d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
		key: "1jaruq"
	}]]
};
ve.node;
var ye = T(ve), be = {
	name: "link-horizontal",
	size: 24,
	node: [
		["path", {
			d: "M9 17H7A5 5 0 0 1 7 7h2",
			key: "8i5ue5"
		}],
		["path", {
			d: "M15 7h2a5 5 0 1 1 0 10h-2",
			key: "1b9ql8"
		}],
		["line", {
			x1: "8",
			x2: "16",
			y1: "12",
			y2: "12",
			key: "1jonct"
		}]
	],
	aliases: ["link-2"]
};
be.node;
var xe = T(be), Se = {
	name: "log-out",
	size: 24,
	node: [
		["path", {
			d: "m16 17 5-5-5-5",
			key: "1bji2h"
		}],
		["path", {
			d: "M21 12H9",
			key: "dn1m92"
		}],
		["path", {
			d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
			key: "1uf3rs"
		}]
	]
};
Se.node;
var D = T(Se), O = {
	name: "mail",
	size: 24,
	node: [["path", {
		d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
		key: "132q7q"
	}], ["rect", {
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2",
		key: "izxlao"
	}]]
};
O.node;
var Ce = T(O), we = {
	name: "message-circle",
	size: 24,
	node: [["path", {
		d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
		key: "1sd12s"
	}]]
};
we.node;
var Te = T(we), Ee = {
	name: "pause",
	size: 24,
	node: [["rect", {
		x: "14",
		y: "3",
		width: "5",
		height: "18",
		rx: "1",
		key: "kaeet6"
	}], ["rect", {
		x: "5",
		y: "3",
		width: "5",
		height: "18",
		rx: "1",
		key: "1wsw3u"
	}]]
};
Ee.node;
var et = T(Ee), k = {
	name: "play",
	size: 24,
	node: [["path", {
		d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
		key: "10ikf1"
	}]]
};
k.node;
var tt = T(k), nt = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
nt.node;
var rt = T(nt), it = {
	name: "save",
	size: 24,
	node: [
		["path", {
			d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
			key: "1c8476"
		}],
		["path", {
			d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
			key: "1ydtos"
		}],
		["path", {
			d: "M7 3v4a1 1 0 0 0 1 1h7",
			key: "t51u73"
		}]
	]
};
it.node;
var at = T(it), ot = {
	name: "share-2",
	size: 24,
	node: [
		["circle", {
			cx: "18",
			cy: "5",
			r: "3",
			key: "gq8acd"
		}],
		["circle", {
			cx: "6",
			cy: "12",
			r: "3",
			key: "w7nqdw"
		}],
		["circle", {
			cx: "18",
			cy: "19",
			r: "3",
			key: "1xt0gg"
		}],
		["line", {
			x1: "8.59",
			x2: "15.42",
			y1: "13.51",
			y2: "17.49",
			key: "47mynk"
		}],
		["line", {
			x1: "15.41",
			x2: "8.59",
			y1: "6.51",
			y2: "10.49",
			key: "1n3mei"
		}]
	]
};
ot.node;
var st = T(ot), ct = {
	name: "thumbs-down",
	size: 24,
	node: [["path", {
		d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88",
		key: "nqahsp"
	}], ["path", {
		d: "M17 14V2",
		key: "8ymqnk"
	}]]
};
ct.node;
var lt = T(ct), ut = {
	name: "thumbs-up",
	size: 24,
	node: [["path", {
		d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88",
		key: "txridt"
	}], ["path", {
		d: "M7 10v12",
		key: "1qc93n"
	}]]
};
ut.node;
var dt = T(ut), ft = {
	name: "trash",
	size: 24,
	node: [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	],
	aliases: ["trash-2"]
};
ft.node;
var pt = T(ft), mt = {
	name: "trending-up",
	size: 24,
	node: [["path", {
		d: "M16 7h6v6",
		key: "box55l"
	}], ["path", {
		d: "m22 7-8.5 8.5-5-5L2 17",
		key: "1t1m79"
	}]]
};
mt.node;
var ht = T(mt), gt = {
	name: "user-round",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "8",
		r: "5",
		key: "1hypcn"
	}], ["path", {
		d: "M20 21a8 8 0 0 0-16 0",
		key: "rfgkzh"
	}]],
	aliases: ["user-2"]
};
gt.node;
var _t = T(gt), vt = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
vt.node;
var yt = T(vt), bt = g(), xt = Object.defineProperty, St = (e, t) => xt(e, "name", {
	value: t,
	configurable: !0
});
function Ct(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
St(Ct, "setRef");
function wt(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Ct(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Ct(e[t], null);
			}
		};
	};
}
St(wt, "composeRefs");
function Tt(...e) {
	return C.useCallback(wt(...e), e);
}
St(Tt, "useComposedRefs");
// node_modules/@radix-ui/utils/dist/type-checking.mjs
var Et = Object.defineProperty, en = (e, t) => Et(e, "name", {
	value: t,
	configurable: !0
});
en(function(e) {
	return !(!e || {}.toString.call(e) !== "[object Function]");
}, "isFunction");
function tn(e) {
	return typeof e == "object" && !!e && "then" in e;
}
en(tn, "isPromiseLike");
// node_modules/@radix-ui/utils/dist/react.mjs
var nn = Object.defineProperty, rn = (e, t) => nn(e, "name", {
	value: t,
	configurable: !0
}), an = C.use, on = Symbol.for("react.lazy");
function sn(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === on && "_payload" in e && tn(e._payload);
}
rn(sn, "isLazyComponent");
function cn(e) {
	let t = e;
	for (; sn(t) && typeof an == "function";) t = an(t._payload);
	return t;
}
rn(cn, "useUnwrappedLazy");
// node_modules/@radix-ui/react-slot/dist/index.mjs
var ln = Object.defineProperty, un = (e, t) => ln(e, "name", {
	value: t,
	configurable: !0
}), dn = C.use;
// @__NO_SIDE_EFFECTS__
function fn(e) {
	let t = C.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		r = cn(r), C.Children.forEach(r, (e) => {
			if (vn(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				for (; sn(n) && typeof dn == "function";) n = dn(n._payload);
				a = hn(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = C.cloneElement(a, void 0, s) : !o && C.Children.count(r) === 1 && C.isValidElement(r) && (a = r);
		let c = a ? _n(a) : void 0, l = Tt(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? xn(e) : bn(e));
			return r;
		}
		let u = gn(i, a.props ?? {});
		return a.type !== C.Fragment && (u.ref = n ? l : c), C.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
un(fn, "createSlot");
var pn = /* @__PURE__ */ fn("Slot"), mn = Symbol.for("radix.slottable");
un(/* @__NO_SIDE_EFFECTS__ */ function(e) {
	let t = /* @__PURE__ */ un((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = mn, t;
}, "createSlottable");
var hn = /* @__PURE__ */ un((e, t) => "child" in e.props ? C.isValidElement(t) ? C.cloneElement(t, void 0, e.props.children(t.props.children)) : null : C.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function gn(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" ? n[r] = [i, a].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = yn(a, i));
	}
	return {
		...e,
		...n
	};
}
un(gn, "mergeProps");
function _n(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, (n = t && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref);
}
un(_n, "getElementRef");
function vn(e) {
	return C.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === mn;
}
un(vn, "isSlottable");
function yn(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
un(yn, "concatAriaDescribedby");
var bn = /* @__PURE__ */ un((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), xn = /* @__PURE__ */ un((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError");
// node_modules/clsx/dist/clsx.mjs
function Sn(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Sn(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function Cn() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Sn(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/class-variance-authority/dist/index.mjs
var wn = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Tn = Cn, En = (e, t) => (n) => {
	if (t?.variants == null) return Tn(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = wn(t) || wn(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return Tn(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, er = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, tr = (e, t) => ({
	classGroupId: e,
	validator: t
}), nr = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), rr = "-", ir = [], ar = "arbitrary..", or = (e) => {
	let t = lr(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return cr(e);
			let n = e.split(rr);
			return sr(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? er(i, t) : t : i || ir;
			}
			return n[e] || ir;
		}
	};
}, sr = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = sr(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(rr) : e.slice(t).join(rr), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, cr = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? ar + r : void 0;
})(), lr = (e) => {
	let { theme: t, classGroups: n } = e;
	return ur(n, t);
}, ur = (e, t) => {
	let n = nr();
	for (let r in e) dr(e[r], n, r, t);
	return n;
}, dr = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) fr(e[a], t, n, r);
}, fr = (e, t, n, r) => {
	typeof e == "string" ? pr(e, t, n) : typeof e == "function" ? mr(e, t, n, r) : hr(e, t, n, r);
}, pr = (e, t, n) => {
	let r = e === "" ? t : gr(t, e);
	r.classGroupId = n;
}, mr = (e, t, n, r) => {
	_r(e) ? dr(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(tr(n, e)));
}, hr = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		dr(o, gr(t, a), n, r);
	}
}, gr = (e, t) => {
	let n = e, r = t.split(rr), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = nr(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, _r = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, vr = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, ++t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, yr = "!", br = ":", xr = [], Sr = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Cr = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === br) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (c === "/") {
					a = s;
					continue;
				}
			}
			if (c === "[") n++;
			else if (c === "]") n--;
			else if (c === "(") r++;
			else if (c === ")") r--;
			else if (c === "\\") s++;
			else if (c === "\"" || c === "'") for (; ++s < o;) {
				let t = e[s];
				if (t === "\\") s++;
				else if (t === c) break;
			}
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(yr) ? (c = s.slice(0, -1), l = !0) : s.startsWith(yr) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(yr) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return Sr(t, l, c, d);
	};
	if (t) {
		let e = t + br, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Sr(xr, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, wr = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, Tr = (e) => ({
	cache: vr(e.cacheSize),
	parseClassName: Cr(e),
	sortModifiers: wr(e),
	postfixLookupClassGroupIds: Er(e),
	...or(e)
}), Er = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, A = /\s+/, ei = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(A), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h || !(g = r(p))) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + yr : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, ti = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = ni(n)) && (i && (i += " "), i += r);
	return i;
}, ni = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = ni(e[r])) && (n && (n += " "), n += t);
	return n;
}, ri = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Tr(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = ei(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(ti(...e));
}, ii = [], ai = (e) => {
	let t = (t) => t[e] || ii;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, oi = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, si = /^\((?:(\w[\w-]*):)?(.+)\)$/i, ci = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, li = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ui = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, di = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, fi = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, pi = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, mi = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, hi = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, gi = (e) => ci.test(e), j = (e) => !!e && !Number.isNaN(Number(e)), _i = (e) => !!e && Number.isInteger(Number(e)), vi = (e) => e.endsWith("%") && j(e.slice(0, -1)), yi = (e) => li.test(e), bi = () => !0, xi = (e) => (ui.test(e) || di.test(e)) && !fi.test(e), Si = (e) => pi.test(e) && !fi.test(e), Ci = () => !1, wi = (e) => mi.test(e), Ti = (e) => hi.test(e), Ei = (e) => !M(e) && !N(e), ea = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), ta = (e) => va(e, Sa, Ci), M = (e) => oi.test(e), na = (e) => va(e, Ca, xi), ra = (e) => va(e, wa, Si), ia = (e) => va(e, Ta, j), aa = (e) => va(e, eo, bi), oa = (e) => va(e, Ea, Ci), sa = (e) => va(e, ba, Ci), ca = (e) => va(e, xa, Ti), la = (e) => va(e, to, wi), N = (e) => si.test(e), ua = (e) => ya(e, Ca), da = (e) => ya(e, wa, !0), fa = (e) => ya(e, Ea), pa = (e) => ya(e, ba), ma = (e) => ya(e, Sa), ha = (e) => ya(e, xa), ga = (e) => ya(e, to, !0), _a = (e) => ya(e, eo, !0), va = (e, t, n) => {
	let r = oi.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, ya = (e, t, n = !1) => {
	let r = si.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, ba = (e) => e === "position" || e === "percentage", xa = (e) => e === "image" || e === "url", Sa = (e) => e === "length" || e === "size" || e === "bg-size", Ca = (e) => e === "length", wa = (e) => e !== "color", Ta = (e) => e === "number", Ea = (e) => e === "family-name", eo = (e) => e === "number" || e === "weight", to = (e) => e === "shadow", no = /*#__PURE__*/ ri(() => {
	let e = ai("color"), t = ai("font"), n = ai("text"), r = ai("font-weight"), i = ai("tracking"), a = ai("leading"), o = ai("breakpoint"), s = ai("container"), c = ai("spacing"), l = ai("radius"), u = ai("shadow"), d = ai("inset-shadow"), f = ai("text-shadow"), p = ai("drop-shadow"), m = ai("blur"), h = ai("perspective"), g = ai("aspect"), _ = ai("ease"), v = ai("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], ee = () => [
		...b(),
		N,
		M
	], te = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], ne = () => [
		"auto",
		"contain",
		"none"
	], x = () => [
		N,
		M,
		c
	], re = () => [
		gi,
		"full",
		"auto",
		...x()
	], S = () => [
		_i,
		"none",
		"subgrid",
		N,
		M
	], C = () => [
		"auto",
		{ span: [
			"full",
			_i,
			N,
			M
		] },
		_i,
		N,
		M
	], w = () => [
		_i,
		"auto",
		N,
		M
	], ie = () => [
		"auto",
		"min",
		"max",
		"fr",
		j,
		N,
		M
	], ae = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], oe = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], T = () => ["auto", ...x()], se = () => [
		gi,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...x()
	], ce = () => [
		s,
		gi,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...x()
	], le = () => [
		gi,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...x()
	], E = () => [
		e,
		N,
		M
	], ue = () => [
		...b(),
		pa,
		sa,
		{ position: [N, M] }
	], de = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], fe = () => [
		"auto",
		"cover",
		"contain",
		ma,
		ta,
		{ size: [N, M] }
	], pe = () => [
		vi,
		ua,
		na
	], me = () => [
		"",
		"none",
		"full",
		l,
		N,
		M
	], he = () => [
		"",
		j,
		ua,
		na
	], ge = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], _e = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], ve = () => [
		j,
		vi,
		da,
		ra
	], ye = () => [
		"",
		"none",
		m,
		N,
		M
	], be = () => [
		"none",
		j,
		N,
		M
	], xe = () => [
		"none",
		j,
		N,
		M
	], Se = () => [
		j,
		N,
		M
	], D = () => [
		gi,
		"full",
		...x()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [yi],
			breakpoint: [yi],
			color: [bi],
			container: [yi],
			"drop-shadow": [yi],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Ei],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [yi],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [yi],
			shadow: [yi],
			spacing: ["px", j],
			text: [yi],
			"text-shadow": [yi],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				gi,
				M,
				N,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				N,
				M
			] }],
			"container-named": [ea],
			columns: [{ columns: [
				j,
				"auto",
				M,
				N,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only"],
			"not-sr": ["not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			contain: [{ contain: [
				"none",
				"content",
				"strict",
				N,
				M
			] }],
			"contain-size": [{ contain: ["size", "inline-size"] }],
			"contain-layout": ["contain-layout"],
			"contain-paint": ["contain-paint"],
			"contain-style": ["contain-style"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: ee() }],
			overflow: [{ overflow: te() }],
			"overflow-x": [{ "overflow-x": te() }],
			"overflow-y": [{ "overflow-y": te() }],
			overscroll: [{ overscroll: ne() }],
			"overscroll-x": [{ "overscroll-x": ne() }],
			"overscroll-y": [{ "overscroll-y": ne() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: re() }],
			"inset-x": [{ "inset-x": re() }],
			"inset-y": [{ "inset-y": re() }],
			start: [{
				"inset-s": re(),
				start: re()
			}],
			end: [{
				"inset-e": re(),
				end: re()
			}],
			"inset-bs": [{ "inset-bs": re() }],
			"inset-be": [{ "inset-be": re() }],
			top: [{ top: re() }],
			right: [{ right: re() }],
			bottom: [{ bottom: re() }],
			left: [{ left: re() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				_i,
				"auto",
				N,
				M
			] }],
			basis: [{ basis: [
				gi,
				"full",
				"auto",
				s,
				...x()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				j,
				gi,
				"auto",
				"initial",
				"none",
				N,
				M
			] }],
			grow: [{ grow: [
				"",
				j,
				N,
				M
			] }],
			shrink: [{ shrink: [
				"",
				j,
				N,
				M
			] }],
			order: [{ order: [
				_i,
				"first",
				"last",
				"none",
				N,
				M
			] }],
			"grid-cols": [{ "grid-cols": S() }],
			"col-start-end": [{ col: C() }],
			"col-start": [{ "col-start": w() }],
			"col-end": [{ "col-end": w() }],
			"grid-rows": [{ "grid-rows": S() }],
			"row-start-end": [{ row: C() }],
			"row-start": [{ "row-start": w() }],
			"row-end": [{ "row-end": w() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": ie() }],
			"auto-rows": [{ "auto-rows": ie() }],
			gap: [{ gap: x() }],
			"gap-x": [{ "gap-x": x() }],
			"gap-y": [{ "gap-y": x() }],
			"justify-content": [{ justify: [...ae(), "normal"] }],
			"justify-items": [{ "justify-items": [...oe(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...oe()] }],
			"align-content": [{ content: ["normal", ...ae()] }],
			"align-items": [{ items: [...oe(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...oe(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ae() }],
			"place-items": [{ "place-items": [...oe(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...oe()] }],
			p: [{ p: x() }],
			px: [{ px: x() }],
			py: [{ py: x() }],
			ps: [{ ps: x() }],
			pe: [{ pe: x() }],
			pbs: [{ pbs: x() }],
			pbe: [{ pbe: x() }],
			pt: [{ pt: x() }],
			pr: [{ pr: x() }],
			pb: [{ pb: x() }],
			pl: [{ pl: x() }],
			m: [{ m: T() }],
			mx: [{ mx: T() }],
			my: [{ my: T() }],
			ms: [{ ms: T() }],
			me: [{ me: T() }],
			mbs: [{ mbs: T() }],
			mbe: [{ mbe: T() }],
			mt: [{ mt: T() }],
			mr: [{ mr: T() }],
			mb: [{ mb: T() }],
			ml: [{ ml: T() }],
			"space-x": [{ "space-x": x() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": x() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: se() }],
			"inline-size": [{ inline: ["auto", ...ce()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ce()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ce()] }],
			"block-size": [{ block: ["auto", ...le()] }],
			"min-block-size": [{ "min-block": ["auto", ...le()] }],
			"max-block-size": [{ "max-block": ["none", ...le()] }],
			w: [{ w: [
				s,
				"screen",
				...se()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...se()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...se()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...se()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...se()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...se()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				ua,
				na
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				_a,
				aa
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				vi,
				N,
				M
			] }],
			"font-family": [{ font: [
				fa,
				oa,
				t
			] }],
			"font-features": [{ "font-features": [N, M] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				N,
				M
			] }],
			"line-clamp": [{ "line-clamp": [
				j,
				"none",
				N,
				M
			] }],
			leading: [{ leading: [
				"none",
				a,
				...x()
			] }],
			"list-image": [{ "list-image": [
				"none",
				N,
				M
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				N,
				M
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: E() }],
			"text-color": [{ text: E() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ge(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				j,
				"from-font",
				"auto",
				ua,
				pa,
				na
			] }],
			"text-decoration-color": [{ decoration: E() }],
			"underline-offset": [{ "underline-offset": [
				j,
				"auto",
				N,
				M
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": ["text-ellipsis", "text-clip"],
			truncate: ["truncate"],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: x() }],
			"tab-size": [{ tab: [
				_i,
				N,
				M
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				N,
				M
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				N,
				M
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: ue() }],
			"bg-repeat": [{ bg: de() }],
			"bg-size": [{ bg: fe() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						_i,
						N,
						M
					],
					radial: [
						"",
						N,
						M
					],
					conic: [
						"",
						_i,
						N,
						M
					]
				},
				ha,
				ca
			] }],
			"bg-color": [{ bg: E() }],
			"gradient-from-pos": [{ from: pe() }],
			"gradient-via-pos": [{ via: pe() }],
			"gradient-to-pos": [{ to: pe() }],
			"gradient-from": [{ from: E() }],
			"gradient-via": [{ via: E() }],
			"gradient-to": [{ to: E() }],
			rounded: [{ rounded: me() }],
			"rounded-s": [{ "rounded-s": me() }],
			"rounded-e": [{ "rounded-e": me() }],
			"rounded-t": [{ "rounded-t": me() }],
			"rounded-r": [{ "rounded-r": me() }],
			"rounded-b": [{ "rounded-b": me() }],
			"rounded-l": [{ "rounded-l": me() }],
			"rounded-ss": [{ "rounded-ss": me() }],
			"rounded-se": [{ "rounded-se": me() }],
			"rounded-ee": [{ "rounded-ee": me() }],
			"rounded-es": [{ "rounded-es": me() }],
			"rounded-tl": [{ "rounded-tl": me() }],
			"rounded-tr": [{ "rounded-tr": me() }],
			"rounded-br": [{ "rounded-br": me() }],
			"rounded-bl": [{ "rounded-bl": me() }],
			"border-w": [{ border: he() }],
			"border-w-x": [{ "border-x": he() }],
			"border-w-y": [{ "border-y": he() }],
			"border-w-s": [{ "border-s": he() }],
			"border-w-e": [{ "border-e": he() }],
			"border-w-bs": [{ "border-bs": he() }],
			"border-w-be": [{ "border-be": he() }],
			"border-w-t": [{ "border-t": he() }],
			"border-w-r": [{ "border-r": he() }],
			"border-w-b": [{ "border-b": he() }],
			"border-w-l": [{ "border-l": he() }],
			"divide-x": [{ "divide-x": he() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": he() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ge(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ge(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: E() }],
			"border-color-x": [{ "border-x": E() }],
			"border-color-y": [{ "border-y": E() }],
			"border-color-s": [{ "border-s": E() }],
			"border-color-e": [{ "border-e": E() }],
			"border-color-bs": [{ "border-bs": E() }],
			"border-color-be": [{ "border-be": E() }],
			"border-color-t": [{ "border-t": E() }],
			"border-color-r": [{ "border-r": E() }],
			"border-color-b": [{ "border-b": E() }],
			"border-color-l": [{ "border-l": E() }],
			"divide-color": [{ divide: E() }],
			"outline-style": [{ outline: [
				...ge(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				j,
				N,
				M
			] }],
			"outline-w": [{ outline: [
				"",
				j,
				ua,
				na
			] }],
			"outline-color": [{ outline: E() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				ga,
				la
			] }],
			"shadow-color": [{ shadow: E() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				ga,
				la
			] }],
			"inset-shadow-color": [{ "inset-shadow": E() }],
			"ring-w": [{ ring: he() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: E() }],
			"ring-offset-w": [{ "ring-offset": [j, na] }],
			"ring-offset-color": [{ "ring-offset": E() }],
			"inset-ring-w": [{ "inset-ring": he() }],
			"inset-ring-color": [{ "inset-ring": E() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				ga,
				la
			] }],
			"text-shadow-color": [{ "text-shadow": E() }],
			opacity: [{ opacity: [
				j,
				N,
				M
			] }],
			"mix-blend": [{ "mix-blend": [
				..._e(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": _e() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [
				j,
				N,
				M
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": ve() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": ve() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": E() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": E() }],
			"mask-image-t-from-pos": [{ "mask-t-from": ve() }],
			"mask-image-t-to-pos": [{ "mask-t-to": ve() }],
			"mask-image-t-from-color": [{ "mask-t-from": E() }],
			"mask-image-t-to-color": [{ "mask-t-to": E() }],
			"mask-image-r-from-pos": [{ "mask-r-from": ve() }],
			"mask-image-r-to-pos": [{ "mask-r-to": ve() }],
			"mask-image-r-from-color": [{ "mask-r-from": E() }],
			"mask-image-r-to-color": [{ "mask-r-to": E() }],
			"mask-image-b-from-pos": [{ "mask-b-from": ve() }],
			"mask-image-b-to-pos": [{ "mask-b-to": ve() }],
			"mask-image-b-from-color": [{ "mask-b-from": E() }],
			"mask-image-b-to-color": [{ "mask-b-to": E() }],
			"mask-image-l-from-pos": [{ "mask-l-from": ve() }],
			"mask-image-l-to-pos": [{ "mask-l-to": ve() }],
			"mask-image-l-from-color": [{ "mask-l-from": E() }],
			"mask-image-l-to-color": [{ "mask-l-to": E() }],
			"mask-image-x-from-pos": [{ "mask-x-from": ve() }],
			"mask-image-x-to-pos": [{ "mask-x-to": ve() }],
			"mask-image-x-from-color": [{ "mask-x-from": E() }],
			"mask-image-x-to-color": [{ "mask-x-to": E() }],
			"mask-image-y-from-pos": [{ "mask-y-from": ve() }],
			"mask-image-y-to-pos": [{ "mask-y-to": ve() }],
			"mask-image-y-from-color": [{ "mask-y-from": E() }],
			"mask-image-y-to-color": [{ "mask-y-to": E() }],
			"mask-image-radial": [{ "mask-radial": [N, M] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": ve() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": ve() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": E() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": E() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": ee() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				j,
				N,
				M
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": ve() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": ve() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": E() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": E() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: ue() }],
			"mask-repeat": [{ mask: de() }],
			"mask-size": [{ mask: fe() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				N,
				M
			] }],
			filter: [{ filter: [
				"",
				"none",
				N,
				M
			] }],
			blur: [{ blur: ye() }],
			brightness: [{ brightness: [
				j,
				N,
				M
			] }],
			contrast: [{ contrast: [
				j,
				N,
				M
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				ga,
				la
			] }],
			"drop-shadow-color": [{ "drop-shadow": E() }],
			grayscale: [{ grayscale: [
				"",
				j,
				N,
				M
			] }],
			"hue-rotate": [{ "hue-rotate": [
				j,
				N,
				M
			] }],
			invert: [{ invert: [
				"",
				j,
				N,
				M
			] }],
			saturate: [{ saturate: [
				j,
				N,
				M
			] }],
			sepia: [{ sepia: [
				"",
				j,
				N,
				M
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				N,
				M
			] }],
			"backdrop-blur": [{ "backdrop-blur": ye() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				j,
				N,
				M
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				j,
				N,
				M
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				j,
				N,
				M
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				j,
				N,
				M
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				j,
				N,
				M
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				j,
				N,
				M
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				j,
				N,
				M
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				j,
				N,
				M
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": x() }],
			"border-spacing-x": [{ "border-spacing-x": x() }],
			"border-spacing-y": [{ "border-spacing-y": x() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				N,
				M
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				j,
				"initial",
				N,
				M
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				N,
				M
			] }],
			delay: [{ delay: [
				j,
				N,
				M
			] }],
			animate: [{ animate: [
				"none",
				v,
				N,
				M
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				N,
				M
			] }],
			"perspective-origin": [{ "perspective-origin": ee() }],
			rotate: [{ rotate: be() }],
			"rotate-x": [{ "rotate-x": be() }],
			"rotate-y": [{ "rotate-y": be() }],
			"rotate-z": [{ "rotate-z": be() }],
			scale: [{ scale: xe() }],
			"scale-x": [{ "scale-x": xe() }],
			"scale-y": [{ "scale-y": xe() }],
			"scale-z": [{ "scale-z": xe() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: Se() }],
			"skew-x": [{ "skew-x": Se() }],
			"skew-y": [{ "skew-y": Se() }],
			transform: [{ transform: [
				N,
				M,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: ee() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			"transform-box": [{ transform: [
				"content",
				"border",
				"fill",
				"stroke",
				"view"
			] }],
			translate: [{ translate: D() }],
			"translate-x": [{ "translate-x": D() }],
			"translate-y": [{ "translate-y": D() }],
			"translate-z": [{ "translate-z": D() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				_i,
				N,
				M
			] }],
			accent: [{ accent: E() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: E() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				N,
				M
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": E() }],
			"scrollbar-track-color": [{ "scrollbar-track": E() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": x() }],
			"scroll-mx": [{ "scroll-mx": x() }],
			"scroll-my": [{ "scroll-my": x() }],
			"scroll-ms": [{ "scroll-ms": x() }],
			"scroll-me": [{ "scroll-me": x() }],
			"scroll-mbs": [{ "scroll-mbs": x() }],
			"scroll-mbe": [{ "scroll-mbe": x() }],
			"scroll-mt": [{ "scroll-mt": x() }],
			"scroll-mr": [{ "scroll-mr": x() }],
			"scroll-mb": [{ "scroll-mb": x() }],
			"scroll-ml": [{ "scroll-ml": x() }],
			"scroll-p": [{ "scroll-p": x() }],
			"scroll-px": [{ "scroll-px": x() }],
			"scroll-py": [{ "scroll-py": x() }],
			"scroll-ps": [{ "scroll-ps": x() }],
			"scroll-pe": [{ "scroll-pe": x() }],
			"scroll-pbs": [{ "scroll-pbs": x() }],
			"scroll-pbe": [{ "scroll-pbe": x() }],
			"scroll-pt": [{ "scroll-pt": x() }],
			"scroll-pr": [{ "scroll-pr": x() }],
			"scroll-pb": [{ "scroll-pb": x() }],
			"scroll-pl": [{ "scroll-pl": x() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				N,
				M
			] }],
			fill: [{ fill: ["none", ...E()] }],
			"stroke-w": [{ stroke: [
				j,
				ua,
				na,
				ia
			] }],
			stroke: [{ stroke: ["none", ...E()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": [
				"start",
				"end",
				"right",
				"left"
			],
			"inset-y": [
				"inset-bs",
				"inset-be",
				"top",
				"bottom"
			],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			"place-content": ["align-content", "justify-content"],
			"place-items": ["align-items", "justify-items"],
			"place-self": ["align-self", "justify-self"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: [
				"ps",
				"pe",
				"pr",
				"pl"
			],
			py: [
				"pbs",
				"pbe",
				"pt",
				"pb"
			],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: [
				"ms",
				"me",
				"mr",
				"ml"
			],
			my: [
				"mbs",
				"mbe",
				"mt",
				"mb"
			],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			truncate: [
				"text-overflow",
				"overflow",
				"overflow-x",
				"overflow-y",
				"whitespace"
			],
			sr: /* @__PURE__ */ "not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace".split("."),
			"not-sr": ["sr"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": [
				"border-w-s",
				"border-w-e",
				"border-w-r",
				"border-w-l"
			],
			"border-w-y": [
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-b"
			],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": [
				"border-color-s",
				"border-color-e",
				"border-color-r",
				"border-color-l"
			],
			"border-color-y": [
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-b"
			],
			"mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
			"mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
			"mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
			"mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
			"mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
			"mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
			"mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
			"mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z",
				"translate-3d"
			],
			"translate-x": ["translate-none"],
			"translate-y": ["translate-none"],
			"translate-z": ["translate-none"],
			"translate-3d": ["translate-none"],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": [
				"scroll-ms",
				"scroll-me",
				"scroll-mr",
				"scroll-ml"
			],
			"scroll-my": [
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mb"
			],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": [
				"scroll-ps",
				"scroll-pe",
				"scroll-pr",
				"scroll-pl"
			],
			"scroll-py": [
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pb"
			],
			contain: [
				"contain-size",
				"contain-layout",
				"contain-paint",
				"contain-style"
			],
			"contain-size": ["contain"],
			"contain-layout": ["contain"],
			"contain-paint": ["contain"],
			"contain-style": ["contain"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
// src/lib/utils.js
function P(...e) {
	return no(Cn(e));
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var ro = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), F = (/* @__PURE__ */ o(((e, t) => {
	t.exports = ro();
})))(), io = En("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
			secondary: "border border-input bg-card text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground",
			outline: "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			destructive: "border border-destructive/30 bg-destructive/5 text-destructive hover:bg-destructive/10",
			citrus: "bg-citrus text-citrus-foreground shadow-sm hover:bg-citrus/90"
		},
		size: {
			default: "min-h-11 px-4 py-2",
			sm: "min-h-11 rounded-lg px-3 text-xs",
			lg: "min-h-12 rounded-xl px-6 text-base",
			icon: "size-11 rounded-lg"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
}), I = w.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...i }, a) => /* @__PURE__ */ F.jsx(r ? pn : "button", {
	ref: a,
	className: P(io({
		variant: t,
		size: n,
		className: e
	})),
	...i
}));
I.displayName = "Button";
// src/components/ui/badge.jsx
var ao = En("inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground",
		secondary: "border-transparent bg-secondary text-secondary-foreground",
		outline: "border-border text-foreground",
		muted: "border-transparent bg-muted text-muted-foreground",
		citrus: "border-transparent bg-citrus text-citrus-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function oo({ className: e, variant: t, ...n }) {
	return /* @__PURE__ */ F.jsx("span", {
		className: P(ao({ variant: t }), e),
		...n
	});
}
// src/components/ui/card.jsx
var so = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("section", {
	ref: n,
	className: P("rounded-2xl border border-border bg-card text-card-foreground shadow-sm", e),
	...t
}));
so.displayName = "Card";
var co = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("div", {
	ref: n,
	className: P("flex flex-col gap-1.5 p-5 sm:p-6", e),
	...t
}));
co.displayName = "CardHeader";
var lo = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("h2", {
	ref: n,
	className: P("text-lg font-bold leading-tight tracking-tight", e),
	...t
}));
lo.displayName = "CardTitle";
var uo = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("p", {
	ref: n,
	className: P("text-sm leading-6 text-muted-foreground", e),
	...t
}));
uo.displayName = "CardDescription";
var fo = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("div", {
	ref: n,
	className: P("p-5 pt-0 sm:p-6 sm:pt-0", e),
	...t
}));
fo.displayName = "CardContent";
var po = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("div", {
	ref: n,
	className: P("flex items-center p-5 pt-0 sm:p-6 sm:pt-0", e),
	...t
}));
po.displayName = "CardFooter";
// node_modules/@radix-ui/react-context/dist/index.mjs
var mo = Object.defineProperty, ho = (e, t) => mo(e, "name", {
	value: t,
	configurable: !0
});
ho(/* @__NO_SIDE_EFFECTS__ */ function(e, t) {
	let n = C.createContext(t);
	n.displayName = e + "Context";
	let r = /* @__PURE__ */ ho((e) => {
		let { children: t, ...r } = e, i = C.useMemo(() => r, Object.values(r));
		return /* @__PURE__ */ F.jsx(n.Provider, {
			value: i,
			children: t
		});
	}, "Provider");
	r.displayName = e + "Provider";
	function i(r, i = {}) {
		let { optional: a = !1 } = i, o = C.useContext(n);
		if (o) return o;
		if (t !== void 0) return t;
		if (!a) throw Error(`\`${r}\` must be used within \`${e}\``);
	}
	return ho(i, "useContext"), [r, i];
}, "createContext");
// @__NO_SIDE_EFFECTS__
function go(e, t = []) {
	let n = [];
	function r(t, r) {
		let i = C.createContext(r);
		i.displayName = t + "Context";
		let a = n.length;
		n = [...n, r];
		let o = /* @__PURE__ */ ho((t) => {
			let { scope: n, children: r, ...o } = t, s = n?.[e]?.[a] || i, c = C.useMemo(() => o, Object.values(o));
			return /* @__PURE__ */ F.jsx(s.Provider, {
				value: c,
				children: r
			});
		}, "Provider");
		o.displayName = t + "Provider";
		function s(n, o, s = {}) {
			let { optional: c = !1 } = s, l = o?.[e]?.[a] || i, u = C.useContext(l);
			if (u) return u;
			if (r !== void 0) return r;
			if (!c) throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return ho(s, "useContext"), [o, s];
	}
	ho(r, "createContext");
	let i = /* @__PURE__ */ ho(() => {
		let t = n.map((e) => C.createContext(e));
		return /* @__PURE__ */ ho(function(n) {
			let r = n?.[e] || t;
			return C.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		}, "useScope");
	}, "createScope");
	return i.scopeName = e, [r, _o(i, ...t)];
}
ho(go, "createContextScope");
function _o(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = /* @__PURE__ */ ho(() => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return /* @__PURE__ */ ho(function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return C.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		}, "useComposedScopes");
	}, "createScope");
	return n.scopeName = t.scopeName, n;
}
ho(_o, "composeContextScopes");
// node_modules/@radix-ui/utils/dist/can-use-dom.mjs
var vo = !!(typeof window < "u" && window.document && window.document.createElement), yo = Object.defineProperty, bo = (e, t) => yo(e, "name", {
	value: t,
	configurable: !0
});
function xo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return /* @__PURE__ */ bo(function(r) {
		if (e?.(r), n === !1 || !r || !r.defaultPrevented) return t?.(r);
	}, "handleEvent");
}
bo(xo, "composeEventHandlers"), bo(function(e) {
	if (!vo) throw Error("Cannot access window outside of the DOM");
	return e?.ownerDocument?.defaultView ?? window;
}, "getOwnerWindow");
function So(e) {
	if (!vo) throw Error("Cannot access document outside of the DOM");
	return e?.ownerDocument ?? document;
}
bo(So, "getOwnerDocument");
function Co(e, t = !1) {
	let { activeElement: n } = So(e);
	if (!n?.nodeName) return null;
	if (wo(n) && n.contentDocument) return Co(n.contentDocument.body, t);
	if (t) {
		let e = n.getAttribute("aria-activedescendant");
		if (e) {
			let t = So(n).getElementById(e);
			if (t) return t;
		}
	}
	return n;
}
bo(Co, "getActiveElement");
function wo(e) {
	return e.tagName === "IFRAME";
}
bo(wo, "isFrame");
// node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var To = globalThis?.document ? C.useLayoutEffect : () => {}, Eo = Object.defineProperty, es = (e, t) => Eo(e, "name", {
	value: t,
	configurable: !0
}), ts = C.useEffectEvent, ns = C.useInsertionEffect;
function rs(e) {
	if (typeof ts == "function") return ts(e);
	let t = C.useRef(() => {
		throw Error("Cannot call an event handler while rendering.");
	});
	return typeof ns == "function" ? ns(() => {
		t.current = e;
	}) : To(() => {
		t.current = e;
	}), C.useMemo(() => ((...e) => t.current?.(...e)), []);
}
es(rs, "useEffectEvent");
// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var is = Object.defineProperty, as = (e, t) => is(e, "name", {
	value: t,
	configurable: !0
}), os = C.useInsertionEffect || To;
function ss({ prop: e, defaultProp: t, onChange: n = /* @__PURE__ */ as(() => {}, "onChange"), caller: r }) {
	let [i, a, o] = cs({
		defaultProp: t,
		onChange: n
	}), s = e !== void 0;
	return [s ? e : i, C.useCallback((t) => {
		if (s) {
			let n = ls(t) ? t(e) : t;
			n !== e && o.current?.(n);
		} else a(t);
	}, [
		s,
		e,
		a,
		o
	])];
}
as(ss, "useControllableState");
function cs({ defaultProp: e, onChange: t }) {
	let [n, r] = C.useState(e), i = C.useRef(n), a = C.useRef(t);
	return os(() => {
		a.current = t;
	}, [t]), C.useEffect(() => {
		i.current !== n && (a.current?.(n), i.current = n);
	}, [n, i]), [
		n,
		r,
		a
	];
}
as(cs, "useUncontrolledState");
function ls(e) {
	return typeof e == "function";
}
as(ls, "isFunction");
var us = Symbol("RADIX:SYNC_STATE");
as(function(e, t, n, r) {
	let { prop: i, defaultProp: a, onChange: o, caller: s } = t, c = i !== void 0, l = rs(o), u = [{
		...n,
		state: a
	}];
	r && u.push(r);
	let [d, f] = C.useReducer((t, n) => {
		if (n.type === us) return {
			...t,
			state: n.state
		};
		let r = e(t, n);
		return c && !Object.is(r.state, t.state) && l(r.state), r;
	}, ...u), p = d.state, m = C.useRef(p);
	C.useEffect(() => {
		m.current !== p && (m.current = p, c || l(p));
	}, [
		p,
		m,
		c
	]);
	let h = C.useMemo(() => i === void 0 ? d : {
		...d,
		state: i
	}, [d, i]);
	return C.useEffect(() => {
		c && !Object.is(i, d.state) && f({
			type: us,
			state: i
		});
	}, [
		i,
		d.state,
		c
	]), [h, f];
}, "useControllableStateReducer");
// node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
var ds = Object.defineProperty, fs = (e, t) => ds(e, "name", {
	value: t,
	configurable: !0
}), ps = !1;
function ms() {
	let [e, t] = C.useState(ps);
	return C.useEffect(() => {
		ps || (ps = !0, t(!0));
	}, []), e;
}
fs(ms, "useIsHydrated");
var hs = C.useSyncExternalStore;
function gs() {
	return () => {};
}
fs(gs, "subscribe");
function _s() {
	return hs(gs, () => !0, () => !1);
}
fs(_s, "useIsHydratedModern");
var vs = typeof hs == "function" ? _s : ms, ys = Object.defineProperty;
function bs(e) {
	let [t, n] = C.useState(void 0);
	return To(() => {
		if (e) {
			let t = e.offsetWidth, r = e.offsetHeight;
			n((e) => e && e.width === t && e.height === r ? e : {
				width: t,
				height: r
			});
			let i = t, a = r, o = 0, s = new ResizeObserver((t) => {
				if (!Array.isArray(t) || !t.length) return;
				let r = t[0];
				window.cancelAnimationFrame(o), o = window.requestAnimationFrame(() => {
					let t, o;
					if ("borderBoxSize" in r) {
						let e = r.borderBoxSize, n = Array.isArray(e) ? e[0] : e;
						t = n.inlineSize, o = n.blockSize;
					} else t = e.offsetWidth, o = e.offsetHeight;
					(t !== i || o !== a) && (i = t, a = o, n({
						width: t,
						height: o
					}));
				});
			});
			return s.observe(e, { box: "border-box" }), () => {
				window.cancelAnimationFrame(o), s.unobserve(e);
			};
		}
		n(void 0);
	}, [e]), t;
}
((e, t) => ys(e, "name", {
	value: t,
	configurable: !0
}))(bs, "useSize");
// node_modules/@radix-ui/react-presence/dist/index.mjs
var xs = Object.defineProperty, Ss = (e, t) => xs(e, "name", {
	value: t,
	configurable: !0
});
function Cs(e, t) {
	let [n, r] = C.useState(e), i = C.useRef(n);
	return [n, C.useCallback((e) => {
		let n = t[i.current][e];
		n !== void 0 && (i.current = n, r(n));
	}, [t])];
}
Ss(Cs, "useStateMachine");
var ws = /* @__PURE__ */ Ss((e) => {
	let { present: t, children: n } = e, r = Es(t), i = typeof n == "function" ? n({ present: r.isPresent }) : C.Children.only(n), a = tc(r.ref, rc(i));
	return typeof n == "function" || r.isPresent ? C.cloneElement(i, { ref: a }) : null;
}, "Presence"), Ts = {
	mounted: {
		UNMOUNT: "unmounted",
		ANIMATION_OUT: "unmountSuspended"
	},
	unmountSuspended: {
		MOUNT: "mounted",
		ANIMATION_END: "unmounted"
	},
	unmounted: { MOUNT: "mounted" }
};
function Es(e) {
	let [t, n] = C.useState(), r = C.useRef(null), i = C.useRef(e), a = C.useRef("none"), o = C.useRef(void 0), [s, c] = Cs(e ? "mounted" : "unmounted", Ts);
	return C.useEffect(() => {
		s === "mounted" ? (a.current = o.current ?? nc(r.current), o.current = void 0) : a.current = "none";
	}, [s]), To(() => {
		let t = r.current, n = i.current;
		if (n !== e) {
			let r = a.current, s = nc(t);
			e ? (o.current = s, c("MOUNT")) : s === "none" || t?.display === "none" ? c("UNMOUNT") : c(n && r !== s ? "ANIMATION_OUT" : "UNMOUNT"), i.current = e;
		}
	}, [e, c]), To(() => {
		if (t) {
			let e, n = t.ownerDocument.defaultView ?? window, o = /* @__PURE__ */ Ss((a) => {
				let o = nc(r.current).includes(CSS.escape(a.animationName));
				if (a.target === t && o && (c("ANIMATION_END"), !i.current)) {
					let r = t.style.animationFillMode;
					t.style.animationFillMode = "forwards", e = n.setTimeout(() => {
						t.style.animationFillMode === "forwards" && (t.style.animationFillMode = r);
					});
				}
			}, "handleAnimationEnd"), s = /* @__PURE__ */ Ss((e) => {
				e.target === t && (a.current = nc(r.current));
			}, "handleAnimationStart");
			return t.addEventListener("animationstart", s), t.addEventListener("animationcancel", o), t.addEventListener("animationend", o), () => {
				n.clearTimeout(e), t.removeEventListener("animationstart", s), t.removeEventListener("animationcancel", o), t.removeEventListener("animationend", o);
			};
		}
		c("ANIMATION_END");
	}, [t, c]), {
		isPresent: ["mounted", "unmountSuspended"].includes(s),
		ref: C.useCallback((e) => {
			if (e) {
				let t = getComputedStyle(e);
				r.current = t, o.current = nc(t);
			} else r.current = null;
			n(e);
		}, [])
	};
}
Ss(Es, "usePresence");
function ec(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Ss(ec, "setRef");
function tc(...e) {
	let t = C.useRef(e);
	t.current = e;
	let n = C.useRef([]);
	return C.useCallback((e) => {
		if (e === null) {
			let e = n.current;
			n.current = [];
			for (let t of e) ec(t, null);
			return;
		}
		let r = t.current;
		n.current = r;
		let i = !1, a = r.map((t) => {
			let n = ec(t, e);
			return !i && typeof n == "function" && (i = !0), n;
		});
		if (i) return () => {
			n.current = [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				typeof t == "function" ? t() : ec(r[e], null);
			}
		};
	}, []);
}
Ss(tc, "useStableComposedRefs");
function nc(e) {
	return e?.animationName || "none";
}
Ss(nc, "getAnimationName");
function rc(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, (n = t && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref);
}
Ss(rc, "getElementRef");
// node_modules/@radix-ui/react-primitive/dist/index.mjs
var ic = /* @__PURE__ */ c(m(), 1), ac = Object.defineProperty, oc = (e, t) => ac(e, "name", {
	value: t,
	configurable: !0
}), sc = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ fn(`Primitive.${t}`), r = C.forwardRef((e, r) => {
		let { asChild: i, ...a } = e, o = i ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ F.jsx(o, {
			...a,
			ref: r
		});
	});
	return r.displayName = `Primitive.${t}`, {
		...e,
		[t]: r
	};
}, {});
oc(function(e, t) {
	e && ic.flushSync(() => e.dispatchEvent(t));
}, "dispatchDiscreteCustomEvent");
// node_modules/@radix-ui/react-checkbox/dist/index.mjs
var cc = Object.defineProperty, lc = (e, t) => cc(e, "name", {
	value: t,
	configurable: !0
}), uc = "Checkbox", [dc, fc] = /* @__PURE__ */ go(uc), [pc, mc] = dc(uc);
function hc(e) {
	let { __scopeCheckbox: t, checked: n, children: r, defaultChecked: i, disabled: a, form: o, name: s, onCheckedChange: c, required: l, value: u = "on", internal_do_not_use_render: d } = e, [f, p] = ss({
		prop: n,
		defaultProp: i ?? !1,
		onChange: c,
		caller: uc
	}), [m, h] = C.useState(null), [g, _] = C.useState(null), [v, y] = C.useState(null), b = vs(), ee = m ? !!o || !!m.closest("form") : !b, te = {
		checked: f,
		disabled: a,
		setChecked: p,
		control: m,
		setControl: h,
		name: s,
		form: o,
		value: u,
		userClick: v,
		onUserClick: y,
		required: l,
		defaultChecked: !wc(i) && i,
		isFormControl: ee,
		bubbleInput: g,
		setBubbleInput: _
	};
	return /* @__PURE__ */ F.jsx(pc, {
		scope: t,
		...te,
		children: Cc(d) ? d(te) : r
	});
}
lc(hc, "CheckboxProvider");
var gc = "CheckboxTrigger", _c = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ lc(function({ __scopeCheckbox: e, onKeyDown: t, onClick: n, ...r }, i) {
	let { control: a, value: o, disabled: s, checked: c, required: l, setControl: u, setChecked: d, onUserClick: f, isFormControl: p, bubbleInput: m } = mc(gc, e), h = Tt(i, u), g = C.useRef(c);
	return C.useEffect(() => {
		let e = a?.form;
		if (e) {
			let t = /* @__PURE__ */ lc(() => d(g.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [a, d]), /* @__PURE__ */ F.jsx(sc.button, {
		type: "button",
		role: "checkbox",
		"aria-checked": wc(c) ? "mixed" : c,
		"aria-required": l,
		"data-state": Tc(c),
		"data-disabled": s ? "" : void 0,
		disabled: s,
		value: o,
		...r,
		ref: h,
		onKeyDown: xo(t, (e) => {
			e.key === "Enter" && e.preventDefault();
		}),
		onClick: xo(n, (e) => {
			let t = e.isPropagationStopped();
			f({
				requestedChecked: wc(c) ? !0 : !c,
				hasConsumerStoppedPropagation: t
			}), d((e) => wc(e) ? !0 : !e), m && p && (t || e.stopPropagation());
		})
	});
}, "CheckboxTrigger")), vc = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ lc(function(e, t) {
	let { __scopeCheckbox: n, name: r, checked: i, defaultChecked: a, required: o, disabled: s, value: c, onCheckedChange: l, form: u, ...d } = e;
	return /* @__PURE__ */ F.jsx(hc, {
		__scopeCheckbox: n,
		checked: i,
		defaultChecked: a,
		disabled: s,
		required: o,
		onCheckedChange: l,
		name: r,
		form: u,
		value: c,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx(_c, {
			...d,
			ref: t,
			__scopeCheckbox: n
		}), e && /* @__PURE__ */ F.jsx(Sc, { __scopeCheckbox: n })] })
	});
}, "Checkbox")), yc = "CheckboxIndicator", bc = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ lc(function(e, t) {
	let { __scopeCheckbox: n, forceMount: r, ...i } = e, a = mc(yc, n);
	return /* @__PURE__ */ F.jsx(ws, {
		present: r || wc(a.checked) || a.checked === !0,
		children: /* @__PURE__ */ F.jsx(sc.span, {
			"data-state": Tc(a.checked),
			"data-disabled": a.disabled ? "" : void 0,
			...i,
			ref: t,
			style: {
				pointerEvents: "none",
				...e.style
			}
		})
	});
}, "CheckboxIndicator")), xc = "CheckboxBubbleInput", Sc = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ lc(function({ __scopeCheckbox: e, onClick: t, ...n }, r) {
	let { control: i, userClick: a, checked: o, defaultChecked: s, required: c, disabled: l, name: u, value: d, form: f, bubbleInput: p, setBubbleInput: m } = mc(xc, e), h = Tt(r, m), g = bs(i), _ = C.useRef(!1), v = C.useRef(o), y = C.useRef(a), b = C.useRef(null);
	C.useEffect(() => {
		let e = p;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "checked").set;
		if (!n) return;
		let r = v.current !== o;
		v.current = o;
		let i = a !== null && a !== y.current;
		if (y.current = a, i) b.current = r ? null : a, r && (e.indeterminate = wc(o), n.call(e, !wc(o) && o)), e.dispatchEvent(new Event("click", { bubbles: !a.hasConsumerStoppedPropagation }));
		else if (r) {
			let t = b.current;
			b.current = null;
			let r = t?.requestedChecked === o;
			_.current = !0, e.indeterminate = wc(o), n.call(e, !wc(o) && o), e.dispatchEvent(new Event("click", { bubbles: !(r && t.hasConsumerStoppedPropagation) })), _.current = !1;
		}
	}, [
		p,
		o,
		a
	]);
	let ee = C.useRef(!wc(o) && o);
	return /* @__PURE__ */ F.jsx(sc.input, {
		type: "checkbox",
		"aria-hidden": !0,
		defaultChecked: s ?? ee.current,
		required: c,
		disabled: l,
		name: u,
		value: d,
		form: f,
		...n,
		tabIndex: -1,
		ref: h,
		onClick: xo(t, (e) => {
			_.current && e.stopPropagation();
		}),
		style: {
			...n.style,
			...g,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
}, "CheckboxBubbleInput"));
function Cc(e) {
	return typeof e == "function";
}
lc(Cc, "isFunction");
function wc(e) {
	return e === "indeterminate";
}
lc(wc, "isIndeterminate");
function Tc(e) {
	return wc(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
lc(Tc, "getState");
// src/components/ui/checkbox.jsx
var Ec = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx(vc, {
	ref: n,
	className: P("peer size-6 shrink-0 rounded-md border border-primary/50 bg-background shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", e),
	...t,
	children: /* @__PURE__ */ F.jsx(bc, {
		className: "flex items-center justify-center text-current",
		children: /* @__PURE__ */ F.jsx(pe, { className: "size-4" })
	})
}));
Ec.displayName = "Checkbox";
// src/components/ui/input.jsx
var el = w.forwardRef(({ className: e, type: t = "text", ...n }, r) => /* @__PURE__ */ F.jsx("input", {
	ref: r,
	type: t,
	className: P("flex h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3 py-2 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive sm:text-sm", e),
	...n
}));
el.displayName = "Input";
// node_modules/@radix-ui/react-label/dist/index.mjs
var tl = Object.defineProperty, nl = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ ((e, t) => tl(e, "name", {
	value: t,
	configurable: !0
}))(function(e, t) {
	return /* @__PURE__ */ F.jsx(sc.label, {
		...e,
		ref: t,
		onMouseDown: (t) => {
			t.target.closest("button, input, select, textarea") || (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault());
		}
	});
}, "Label")), rl = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx(nl, {
	ref: n,
	className: P("text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", e),
	...t
}));
rl.displayName = "Label";
// src/components/ui/progress.jsx
var il = w.forwardRef(({ className: e, value: t = 0, ...n }, r) => /* @__PURE__ */ F.jsx("progress", {
	ref: r,
	className: P("vote-progress", e),
	max: 100,
	value: t,
	...n
}));
il.displayName = "Progress";
// src/components/ui/textarea.jsx
var al = w.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("textarea", {
	ref: n,
	className: P("flex min-h-24 w-full resize-y rounded-xl border border-input bg-background px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive sm:text-sm", e),
	...t
}));
al.displayName = "Textarea";
// src/main.jsx
var ol = new URLSearchParams(location.search), [, sl = "", cl = ""] = location.pathname.split("/"), ll = new URLSearchParams(location.hash.slice(1)), ul = sl === "manage", dl = cl, fl = "/api/polls/" + encodeURIComponent(dl), pl = ol.get("share"), ml = ll.get("key"), hl = Number(document.querySelector("meta[name=upload-limit-mb]")?.content || 5), gl = [
	"周末去哪儿吃饭？",
	"聚餐选火锅还是烤肉？",
	"哪张照片更适合当头像？",
	"第一次约会穿哪套衣服？",
	"给朋友送哪份生日礼物？",
	"周末去爬山还是逛展？",
	"今晚看哪部电影？",
	"旅行第一站去哪座城市？",
	"新养的小猫叫什么名字？",
	"这两款包买哪个颜色？"
], _l = [
	{
		id: "dinner",
		question: "周末聚餐吃什么？",
		options: [
			"火锅",
			"烧烤",
			"日料"
		]
	},
	{
		id: "outing",
		question: "周六下午去哪儿？",
		options: [
			"逛展",
			"去公园散步",
			"看电影"
		]
	},
	{
		id: "gift",
		question: "送朋友哪份生日礼物？",
		options: ["咖啡豆礼盒", "手作陶瓷杯"]
	}
];
function vl() {
	try {
		let e = JSON.parse(sessionStorage.getItem("how-choose-pending-publish-v1")), t = e?.body;
		return !/^[\w-]{16,100}$/.test(e?.uid || "") || typeof t?.question != "string" || typeof t.authorName != "string" || typeof t.publicListing != "boolean" || !Array.isArray(t.options) || t.options.length < 2 || t.options.length > 4 || !t.options.every((e) => typeof e?.label == "string" && (e.uploadId === void 0 || /^[\w-]{32}$/.test(e.uploadId))) ? null : e;
	} catch {
		return null;
	}
}
async function L(e, { method: t = "GET", body: n, headers: r = {} } = {}) {
	let i = n instanceof File, a = await fetch(e, {
		method: t,
		signal: AbortSignal.timeout(25e3),
		headers: {
			...ul && ml ? { Authorization: "Bearer " + ml } : {},
			...n === void 0 ? {} : { "Content-Type": i ? "application/octet-stream" : "application/json" },
			...r
		},
		body: n === void 0 || i ? n : JSON.stringify(n)
	});
	if (a.status === 204) return;
	let o = await a.json();
	if (!a.ok) throw Object.assign(Error(o.error || "请求暂时失败"), { status: a.status });
	return o;
}
function yl({ title: e, subtitle: t, className: n }) {
	return /* @__PURE__ */ F.jsxs("header", {
		className: P("stack gap-2", n),
		children: [/* @__PURE__ */ F.jsx("h1", {
			className: "page-title",
			tabIndex: -1,
			children: e
		}), t && /* @__PURE__ */ F.jsx("p", {
			className: "lede",
			children: t
		})]
	});
}
function R({ title: e, description: t, children: n, className: r }) {
	return /* @__PURE__ */ F.jsxs(so, {
		className: P("panel", r),
		children: [/* @__PURE__ */ F.jsxs(co, {
			className: "pb-3",
			children: [/* @__PURE__ */ F.jsx(lo, { children: e }), t && /* @__PURE__ */ F.jsx(uo, { children: t })]
		}), /* @__PURE__ */ F.jsx(fo, {
			className: "stack",
			children: n
		})]
	});
}
function z({ children: e, tone: t = "error", role: n = "status" }) {
	return e ? /* @__PURE__ */ F.jsx("p", {
		role: n,
		"aria-live": "polite",
		className: P("text-sm leading-6", t === "error" ? "text-destructive" : "text-muted-foreground"),
		children: e
	}) : null;
}
function bl({ icon: e, children: t, variant: n = "secondary", ...r }) {
	return /* @__PURE__ */ F.jsxs(I, {
		type: "button",
		variant: n,
		...r,
		children: [e && /* @__PURE__ */ F.jsx(e, { "aria-hidden": "true" }), t]
	});
}
function xl() {
	w.useEffect(() => {
		let e = sl === "p" ? "presence" : "status", t = document.querySelector("#account-entry"), n = () => L("/api/account?view=" + e).then((e) => {
			t && (t.textContent = e.signedIn ? e.email || "我的信息" : "登录");
		}).catch(() => {
			t && (t.textContent = "登录");
		});
		return n(), window.addEventListener("account-updated", n), () => window.removeEventListener("account-updated", n);
	}, []);
}
function Sl({ children: e, narrow: t = !1 }) {
	return /* @__PURE__ */ F.jsx("main", {
		className: P("page-shell main-content", t && "narrow"),
		"aria-busy": "false",
		children: e
	});
}
function Cl({ index: e }) {
	let t = ["rank-number", e === 0 ? "top-1" : e === 1 ? "top-2" : e === 2 ? "top-3" : ""];
	return e === 0 ? /* @__PURE__ */ F.jsx("span", {
		className: P(t),
		"aria-label": "第 1 名",
		children: /* @__PURE__ */ F.jsx(_e, {
			size: 24,
			fill: "currentColor",
			"aria-hidden": "true"
		})
	}) : e === 1 ? /* @__PURE__ */ F.jsx("span", {
		className: P(t),
		"aria-label": "第 2 名",
		children: /* @__PURE__ */ F.jsx(_e, {
			size: 19,
			fill: "currentColor",
			"aria-hidden": "true"
		})
	}) : e === 2 ? /* @__PURE__ */ F.jsx("span", {
		className: P(t),
		"aria-label": "第 3 名",
		children: /* @__PURE__ */ F.jsx(_e, {
			size: 17,
			fill: "currentColor",
			"aria-hidden": "true"
		})
	}) : /* @__PURE__ */ F.jsx("span", {
		className: P(t),
		"aria-hidden": "true",
		children: String(e + 1).padStart(2, "0")
	});
}
var wl = [
	[
		"popular",
		"热门",
		ht
	],
	[
		"discussed",
		"理由最多",
		Te
	],
	[
		"latest",
		"最新",
		he
	]
];
function Tl({ selected: e, onChange: t }) {
	return /* @__PURE__ */ F.jsx("div", {
		className: "row-actions",
		role: "group",
		"aria-label": "切换榜单",
		children: wl.map(([n, r, i]) => /* @__PURE__ */ F.jsxs(I, {
			type: "button",
			size: "sm",
			variant: e === n ? "default" : "secondary",
			"aria-pressed": e === n,
			onClick: () => t(n),
			children: [/* @__PURE__ */ F.jsx(i, { "aria-hidden": "true" }), r]
		}, n))
	});
}
function El({ entries: e, empty: t = "这里还没有公开的问题。" }) {
	return e?.length ? /* @__PURE__ */ F.jsx("ol", {
		className: "m-0 list-none p-0",
		"aria-live": "polite",
		children: e.map((e, t) => /* @__PURE__ */ F.jsx("li", { children: /* @__PURE__ */ F.jsxs("a", {
			href: e.path,
			className: "ranking-row",
			children: [
				/* @__PURE__ */ F.jsx(Cl, { index: t }),
				/* @__PURE__ */ F.jsx("span", {
					className: "ranking-title",
					children: e.question
				}),
				e.closed && /* @__PURE__ */ F.jsx(oo, {
					variant: "muted",
					children: "投票已结束"
				}),
				/* @__PURE__ */ F.jsxs("span", {
					className: "ranking-action",
					children: [e.closed ? /* @__PURE__ */ F.jsx(de, { size: 15 }) : /* @__PURE__ */ F.jsx(pe, { size: 15 }), e.closed ? "看结果" : "去投票"]
				})
			]
		}) }, e.path))
	}) : /* @__PURE__ */ F.jsxs("div", {
		className: "empty stack",
		children: [/* @__PURE__ */ F.jsx("p", { children: t }), /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/new",
				children: [/* @__PURE__ */ F.jsx(rt, {}), "发个问题"]
			})
		})]
	});
}
function eu() {
	let [e, t] = w.useState(0), [n, r] = w.useState(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	w.useEffect(() => {
		if (n) return;
		let e = setInterval(() => t((e) => (e + 1) % _l.length), 5e3);
		return () => clearInterval(e);
	}, [n]), w.useEffect(() => {
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), t = (e) => e.matches && r(!0);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let i = _l[e];
	return /* @__PURE__ */ F.jsxs(R, {
		title: "不知道怎么问？试试这些",
		className: "starter-panel",
		children: [
			/* @__PURE__ */ F.jsx("h3", { children: i.question }),
			/* @__PURE__ */ F.jsx("ul", {
				className: "starter-options list-none p-0",
				children: i.options.map((e) => /* @__PURE__ */ F.jsxs("li", {
					className: "starter-option",
					children: [/* @__PURE__ */ F.jsx("span", {
						className: "starter-radio",
						"aria-hidden": "true"
					}), e]
				}, e))
			}),
			/* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				className: "self-start",
				children: /* @__PURE__ */ F.jsxs("a", {
					href: "/new?example=" + encodeURIComponent(i.id),
					children: ["用这个例子 ", /* @__PURE__ */ F.jsx(E, { size: 16 })]
				})
			}),
			/* @__PURE__ */ F.jsxs("div", {
				className: "row-actions",
				children: [
					/* @__PURE__ */ F.jsx(bl, {
						icon: ce,
						variant: "secondary",
						onClick: () => {
							r(!0), t((e) => (e + _l.length - 1) % _l.length);
						},
						children: "上一个"
					}),
					/* @__PURE__ */ F.jsx(bl, {
						icon: E,
						variant: "secondary",
						onClick: () => {
							r(!0), t((e) => (e + 1) % _l.length);
						},
						children: "下一个"
					}),
					/* @__PURE__ */ F.jsx(bl, {
						icon: n ? tt : et,
						variant: "secondary",
						onClick: () => r((e) => !e),
						children: n ? "继续切换" : "暂停切换"
					})
				]
			})
		]
	});
}
function tu() {
	let [e, t] = w.useState(null), [n, r] = w.useState("popular"), [i, a] = w.useState(""), o = w.useCallback(() => L("/api/home/rankings").then((e) => {
		t(e), a("");
	}).catch(() => a("榜单暂时没打开，请稍后再试。")), []);
	return w.useEffect(() => {
		o();
	}, [o]), /* @__PURE__ */ F.jsxs(Sl, { children: [/* @__PURE__ */ F.jsx("section", {
		className: "hero",
		children: /* @__PURE__ */ F.jsxs("div", {
			className: "hero-grid",
			children: [/* @__PURE__ */ F.jsxs("div", {
				className: "stack",
				children: [/* @__PURE__ */ F.jsx(yl, {
					title: "拿不准？让陌生人替你选，从此不再纠结。",
					subtitle: "发个问题，听听陌生人的选择和理由。"
				}), /* @__PURE__ */ F.jsx(I, {
					asChild: !0,
					variant: "citrus",
					size: "lg",
					className: "self-start",
					children: /* @__PURE__ */ F.jsxs("a", {
						href: "/new",
						children: [/* @__PURE__ */ F.jsx(rt, {}), "发个问题"]
					})
				})]
			}), /* @__PURE__ */ F.jsxs("div", {
				className: "hero-options",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ F.jsxs("span", {
					className: "hero-option",
					children: [/* @__PURE__ */ F.jsx("span", { children: "A" }), /* @__PURE__ */ F.jsx("small", { children: "火锅" })]
				}), /* @__PURE__ */ F.jsxs("span", {
					className: "hero-option",
					children: [/* @__PURE__ */ F.jsx("span", { children: "B" }), /* @__PURE__ */ F.jsx("small", { children: "烧烤" })]
				})]
			})]
		})
	}), /* @__PURE__ */ F.jsxs("div", {
		className: "home-columns",
		children: [/* @__PURE__ */ F.jsxs(R, {
			title: "大家在选什么",
			className: "home-ranking",
			children: [/* @__PURE__ */ F.jsx(Tl, {
				selected: n,
				onChange: r
			}), i ? /* @__PURE__ */ F.jsxs("div", {
				className: "stack",
				children: [/* @__PURE__ */ F.jsx(z, { children: i }), /* @__PURE__ */ F.jsx(bl, {
					variant: "secondary",
					onClick: o,
					children: "再试一次"
				})]
			}) : e ? /* @__PURE__ */ F.jsx(El, { entries: e[n] || [] }) : /* @__PURE__ */ F.jsx("p", {
				className: "hint",
				role: "status",
				children: "正在找大家公开的问题…"
			})]
		}), /* @__PURE__ */ F.jsx(eu, {})]
	})] });
}
function B() {
	let e = _l.find((e) => e.id === ol.get("example")), [t] = w.useState(() => gl[Math.floor(Math.random() * gl.length)]), [n, r] = w.useState(""), [i, a] = w.useState(() => {
		try {
			return localStorage.getItem("how-choose-author-name") || "";
		} catch {
			return "";
		}
	}), [o, s] = w.useState("text"), [c, l] = w.useState(() => (e?.options || ["", ""]).map((e) => ({
		label: e,
		file: null,
		uploadId: void 0,
		preview: void 0
	}))), [u, d] = w.useState(!0), [f, p] = w.useState(""), [m, h] = w.useState({}), [g, _] = w.useState(!1), [v, y] = w.useState(vl), [b, ee] = w.useState(null), te = w.useRef(null);
	w.useEffect(() => {
		e && r(e.question), v && (r(v.body.question || ""), a(v.body.authorName || ""), d(!!v.body.publicListing), l((v.body.options || []).map((e) => ({
			label: e.label,
			file: null,
			uploadId: e.uploadId
		}))), v.body.options?.some((e) => e.uploadId) && s("image"));
	}, []);
	function ne(e, t) {
		l((n) => n.map((n, r) => r === e ? {
			...n,
			...t
		} : n)), h((t) => ({
			...t,
			["option-" + e]: ""
		}));
	}
	function x() {
		let e = {};
		return n.trim() ? [...n.trim()].length > 80 && (e.question = "问题最多 80 字，试着写短一点。") : e.question = "先写一句你想问的问题。", [...i.trim()].length > 30 && (e.authorName = "昵称最多 30 字，可以写短一点或留空。"), c.forEach((t, n) => {
			let r = "选项 " + "ABCD"[n];
			o === "image" && !t.file && !t.uploadId ? e["option-" + n] = "给" + r + "选一张图片。" : o === "image" && t.file?.size > hl * 1024 * 1024 ? e["option-" + n] = r + " 的图片超过 " + hl + " MB，换张小一点的试试。" : o === "text" && !t.label.trim() ? e["option-" + n] = "给" + r + "填点内容。" : [...t.label.trim()].length > 30 && (e["option-" + n] = r + "最多 30 字。");
		}), h(e), e;
	}
	return b ? /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsx(yl, {
				title: "发好了",
				subtitle: "分享投票链接，让更多人参与。" + (b.publicListing ? "这道题也会展示在首页，让更多人看见并投票。" : "") + (b.accountOwned ? "已保存到你的账号。" : "") + "管理链接留给自己，用来查看结果、公布选择或删除题目。"
			}),
			/* @__PURE__ */ F.jsx(R, {
				title: b.question,
				children: /* @__PURE__ */ F.jsx("ol", {
					className: "list-decimal pl-5",
					children: b.options.map((e, t) => /* @__PURE__ */ F.jsx("li", { children: e.label || "ABCD"[t] }, t))
				})
			}),
			/* @__PURE__ */ F.jsx(V, {
				label: "投票链接",
				path: "/p/" + b.id
			}),
			/* @__PURE__ */ F.jsx(V, {
				label: "管理链接",
				path: b.management
			}),
			/* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				children: /* @__PURE__ */ F.jsxs("a", {
					href: b.management,
					children: [/* @__PURE__ */ F.jsx(at, {}), "去管理这道题"]
				})
			})
		]
	}) : /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsx(yl, {
				title: "发个问题",
				subtitle: "写下你纠结的事，邀请大家帮你选。发布后可以分享链接，也可以展示在首页，听听更多人的想法。"
			}),
			/* @__PURE__ */ F.jsxs("p", {
				className: "hint",
				children: ["发题无需登录。想跨设备管理题目？ ", /* @__PURE__ */ F.jsx("a", {
					className: "underline underline-offset-4",
					href: "/account",
					children: "先登录"
				})]
			}),
			/* @__PURE__ */ F.jsxs("form", {
				className: "stack",
				onSubmit: async function(e) {
					if (e.preventDefault(), p(""), g) return;
					if (!v) {
						let e = x(), t = Object.keys(e)[0];
						if (t) {
							let e = Number(t.slice(7));
							(t === "question" ? te.current : t === "authorName" ? document.querySelector("#author-name") : document.querySelectorAll(o === "image" ? "input[type=file]" : ".option-card input[type=text]")[e])?.focus();
							return;
						}
					}
					_(!0);
					let t = v;
					try {
						if (!t) {
							let e = o === "image", r = [];
							for (let t of c) {
								let n = e ? t.uploadId || (await L("/api/uploads", {
									method: "POST",
									body: t.file
								})).id : void 0;
								r.push({
									label: t.label.trim(),
									...n ? { uploadId: n } : {}
								});
							}
							t = {
								uid: crypto.randomUUID(),
								body: {
									question: n.trim(),
									authorName: i.trim(),
									publicListing: u,
									source: ol.get("from"),
									options: r
								}
							}, y(t);
							try {
								sessionStorage.setItem("how-choose-pending-publish-v1", JSON.stringify(t));
							} catch {}
						}
						let e = await L("/api/polls", {
							method: "POST",
							body: t.body,
							headers: { "Idempotency-Key": t.uid }
						});
						try {
							t.body.authorName ? localStorage.setItem("how-choose-author-name", t.body.authorName) : localStorage.removeItem("how-choose-author-name");
						} catch {}
						try {
							sessionStorage.removeItem("how-choose-pending-publish-v1");
						} catch {}
						let r = "/manage/" + e.id + "#key=" + e.token;
						ee({
							question: t.body.question,
							options: t.body.options,
							id: e.id,
							management: r,
							publicListing: t.body.publicListing,
							accountOwned: e.accountOwned
						}), y(null);
					} catch (e) {
						if (p(e.message || "刚才没连上，试着再来一次。"), e.status === 400 || e.status === 404) {
							y(null);
							try {
								sessionStorage.removeItem("how-choose-pending-publish-v1");
							} catch {}
						}
					} finally {
						_(!1);
					}
				},
				children: [
					/* @__PURE__ */ F.jsxs("fieldset", {
						disabled: !!v,
						className: "stack min-w-0 border-0 p-0",
						children: [
							/* @__PURE__ */ F.jsx(R, {
								title: "问题",
								children: /* @__PURE__ */ F.jsxs("div", {
									className: "stack",
									children: [
										/* @__PURE__ */ F.jsx(rl, {
											htmlFor: "question",
											children: "你想让大家帮你选什么？"
										}),
										/* @__PURE__ */ F.jsx(al, {
											id: "question",
											ref: te,
											rows: 2,
											maxLength: 80,
											placeholder: t + "（按 Tab 填充）",
											value: n,
											"aria-invalid": !!m.question,
											onChange: (e) => {
												r(e.target.value), h((e) => ({
													...e,
													question: ""
												}));
											},
											onKeyDown: (e) => {
												e.key !== "Tab" || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.nativeEvent.isComposing || n.trim() || (e.preventDefault(), r(t), h((e) => ({
													...e,
													question: ""
												})));
											}
										}),
										m.question && /* @__PURE__ */ F.jsx(z, { children: m.question }),
										/* @__PURE__ */ F.jsxs(I, {
											type: "button",
											variant: "secondary",
											className: "self-start",
											disabled: !!n.trim(),
											onClick: () => {
												r(t), h((e) => ({
													...e,
													question: ""
												})), te.current?.focus();
											},
											children: [/* @__PURE__ */ F.jsx(rt, {}), "填入示例"]
										})
									]
								})
							}),
							/* @__PURE__ */ F.jsx(R, {
								title: "选项",
								children: /* @__PURE__ */ F.jsxs("div", {
									className: "stack",
									children: [
										/* @__PURE__ */ F.jsxs("div", {
											className: "stack gap-2",
											children: [/* @__PURE__ */ F.jsx(rl, {
												htmlFor: "option-mode",
												children: "用什么做选项？"
											}), /* @__PURE__ */ F.jsxs("select", {
												id: "option-mode",
												className: "h-11 rounded-xl border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
												value: o,
												onChange: (e) => s(e.target.value),
												children: [/* @__PURE__ */ F.jsx("option", {
													value: "text",
													children: "纯文字"
												}), /* @__PURE__ */ F.jsx("option", {
													value: "image",
													children: "图片"
												})]
											})]
										}),
										/* @__PURE__ */ F.jsx("p", {
											className: "hint",
											children: o === "image" ? `选 2–4 张图片，每张不超过 ${hl} MB，支持 JPEG、PNG 和 WebP。请只用你有权分享的照片，别放私人信息。投票链接可以转发。` : "写 2–4 个选项，每个最多 30 字。投票链接可以转发。"
										}),
										/* @__PURE__ */ F.jsx("div", {
											className: P(o === "image" ? "option-grid" : "stack"),
											children: c.map((e, t) => /* @__PURE__ */ F.jsx(so, {
												className: "option-card",
												children: /* @__PURE__ */ F.jsxs(fo, {
													className: "stack p-3",
													children: [
														o === "image" && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
															e.preview ? /* @__PURE__ */ F.jsx("img", {
																className: "option-image",
																src: e.preview,
																alt: "选中的图片"
															}) : /* @__PURE__ */ F.jsx("div", {
																className: "option-placeholder",
																"aria-hidden": "true",
																children: e.uploadId ? "图片已上传" : "ABCD"[t]
															}),
															/* @__PURE__ */ F.jsx(el, {
																type: "file",
																accept: "image/jpeg,image/png,image/webp",
																"aria-invalid": !!m["option-" + t] && !e.file && !e.uploadId,
																"aria-label": "选项 " + "ABCD"[t] + " 图片",
																onChange: (n) => {
																	let r = n.target.files?.[0];
																	e.preview && URL.revokeObjectURL(e.preview), ne(t, {
																		file: r,
																		uploadId: void 0,
																		preview: r ? URL.createObjectURL(r) : void 0
																	});
																}
															}),
															e.uploadId && !e.preview && /* @__PURE__ */ F.jsx("p", {
																className: "hint",
																children: "图片已上传，发布重试时会复用。"
															})
														] }),
														/* @__PURE__ */ F.jsx(el, {
															maxLength: 30,
															placeholder: "选项 " + "ABCD"[t],
															"aria-invalid": !!m["option-" + t] && (o === "image" ? [...e.label.trim()].length > 30 : !e.label.trim() || [...e.label.trim()].length > 30),
															"aria-label": o === "image" ? "给选项 " + "ABCD"[t] + " 起个名字" : "选项 " + "ABCD"[t],
															value: e.label,
															required: o === "text",
															onChange: (e) => ne(t, { label: e.target.value })
														}),
														m["option-" + t] && /* @__PURE__ */ F.jsx(z, { children: m["option-" + t] }),
														c.length > 2 && /* @__PURE__ */ F.jsxs(I, {
															type: "button",
															variant: "ghost",
															className: "self-start",
															onClick: () => {
																e.preview && URL.revokeObjectURL(e.preview), l((e) => e.filter((e, n) => n !== t));
															},
															children: [/* @__PURE__ */ F.jsx(pt, {}), "删掉这个选项"]
														})
													]
												})
											}, t))
										}),
										c.length < 4 && /* @__PURE__ */ F.jsxs(I, {
											type: "button",
											variant: "secondary",
											className: "self-start",
											onClick: () => l((e) => [...e, {
												label: "",
												file: null,
												uploadId: void 0
											}]),
											children: [/* @__PURE__ */ F.jsx(rt, {}), "加一个选项"]
										})
									]
								})
							}),
							/* @__PURE__ */ F.jsx(R, {
								title: "发起人",
								children: /* @__PURE__ */ F.jsxs("div", {
									className: "stack",
									children: [
										/* @__PURE__ */ F.jsx(rl, {
											htmlFor: "author-name",
											children: "你的昵称（选填）"
										}),
										/* @__PURE__ */ F.jsx(el, {
											id: "author-name",
											maxLength: 30,
											autoComplete: "nickname",
											placeholder: "比如小林",
											"aria-invalid": !!m.authorName,
											value: i,
											onChange: (e) => {
												a(e.target.value), h((e) => ({
													...e,
													authorName: ""
												}));
											}
										}),
										m.authorName && /* @__PURE__ */ F.jsx(z, { children: m.authorName }),
										/* @__PURE__ */ F.jsx("p", {
											className: "hint",
											children: "最多 30 字，打开投票链接的人能看到。"
										}),
										/* @__PURE__ */ F.jsxs("div", {
											className: "flex min-h-11 items-center gap-3",
											children: [/* @__PURE__ */ F.jsx(Ec, {
												id: "public-listing",
												checked: u,
												onCheckedChange: (e) => d(e === !0)
											}), /* @__PURE__ */ F.jsx(rl, {
												className: "checkbox-label",
												htmlFor: "public-listing",
												children: "在首页展示"
											})]
										}),
										/* @__PURE__ */ F.jsx("p", {
											className: "hint",
											children: "默认勾选后，这道题会进入首页公开榜单，也可能被搜索引擎收录。任何人都可能看到题目、选项和你填写的昵称。取消勾选后，不会出现在首页或搜索结果中；拿到投票链接的人仍可打开。"
										})
									]
								})
							})
						]
					}),
					v && /* @__PURE__ */ F.jsxs("p", {
						className: "hint",
						role: "status",
						children: [
							"刚才没能确认「",
							v.body.question,
							"」有没有发出去。请重试，确认后就能拿到链接。"
						]
					}),
					/* @__PURE__ */ F.jsxs("div", {
						className: "stack",
						children: [/* @__PURE__ */ F.jsxs(I, {
							type: "submit",
							size: "lg",
							disabled: g,
							children: [
								g ? "正在发布…" : v ? "重试这道题" : "发布问题",
								" ",
								/* @__PURE__ */ F.jsx(pe, {})
							]
						}), /* @__PURE__ */ F.jsx(z, { children: f })]
					})
				]
			})
		]
	});
}
function V({ label: e, path: t, track: n }) {
	let [r, i] = w.useState(""), a = new URL(t, location.origin).href;
	return /* @__PURE__ */ F.jsxs("div", {
		className: "stack gap-2",
		children: [
			/* @__PURE__ */ F.jsx(rl, { children: e }),
			/* @__PURE__ */ F.jsxs("div", {
				className: "flex min-w-0 gap-2",
				children: [/* @__PURE__ */ F.jsx(el, {
					readOnly: !0,
					"aria-label": e,
					value: a,
					onFocus: (e) => e.target.select()
				}), /* @__PURE__ */ F.jsxs(I, {
					type: "button",
					variant: "secondary",
					onClick: async () => {
						try {
							await navigator.clipboard.writeText(a), i("链接已复制"), n && n().catch(() => {});
						} catch {
							i("可以选中链接，手动复制。");
						}
					},
					children: [/* @__PURE__ */ F.jsx(xe, {}), "复制链接"]
				})]
			}),
			/* @__PURE__ */ F.jsx(z, {
				tone: "muted",
				children: r
			})
		]
	});
}
function nu() {
	let [e, t] = w.useState(null), [n, r] = w.useState(""), i = w.useMemo(() => {
		let e = new URLSearchParams();
		return pl && e.set("share", pl), ul && e.set("manage", "1"), e.size ? "?" + e : "";
	}, []), a = w.useCallback(async () => {
		let e = await L(fl + i);
		return t(e), r(""), e;
	}, [i]);
	return w.useEffect(() => {
		a().catch(r);
	}, [a]), {
		data: e,
		setData: t,
		error: n,
		setError: r,
		refresh: a
	};
}
function ru(e) {
	let t = Math.max(0, ...e.options.map((e) => e.count || 0)), n = e.options.filter((e) => e.count === t && t > 0), r = e.options.find((t) => t.id === e.final), i = r ? [r] : n;
	return {
		title: r ? "你最后选了" : n.length > 1 ? "票数并列第一" : "票数最高",
		answer: i.map((e) => e.label).join("、") || "还没有投票",
		tally: r ? r.count + " 票" : n.length ? `${n.length > 1 ? "各 " : ""}${t} 票 · ${n[0].percent}%` : ""
	};
}
function iu({ formRef: e }) {
	let t = e.current?.querySelector("input[name=choice]:checked")?.closest(".option-card"), n = document.querySelector(".poll-heading h1");
	if (!t || !n || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return Promise.resolve();
	let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = r.left + r.width / 2 - 9, o = r.top + r.height / 2 - 9, s = i.left + i.width / 2 - 9, c = i.top + i.height / 2 - 9, l = document.createElement("span");
	return l.className = "vote-ball", document.body.append(l), l.animate([
		{ transform: `translate3d(${a}px,${o}px,0) scale(.65)` },
		{
			transform: `translate3d(${a + (s - a) * .46}px,${o + (c - o) * .46 - 28}px,0) scale(1.12)`,
			offset: .48
		},
		{
			transform: `translate3d(${s}px,${c - 5}px,0) scale(.86)`,
			offset: .82
		},
		{
			transform: `translate3d(${s}px,${c}px,0) scale(.35)`,
			opacity: 0
		}
	], {
		duration: 620,
		easing: "cubic-bezier(.22,.75,.3,1)"
	}).finished.catch(() => {}).finally(() => l.remove());
}
function au() {
	let { data: e, error: t, setError: n, refresh: r } = nu(), [i, a] = w.useState(""), [o, s] = w.useState(""), [c, l] = w.useState(!1), [u, d] = w.useState(""), [f, p] = w.useState("popular"), m = w.useRef(null), h = w.useRef(null), g = w.useCallback(async () => {
		let e = await L("/api/home/rankings"), t = "/p/" + encodeURIComponent(dl);
		return e[f]?.filter((e) => e.path !== t).slice(0, 3) || [];
	}, [f]);
	if (t) {
		let e = t.status === 404 ? "这道题暂时打不开。" : t.status && t.status < 500 || t.name === "Error" ? t.message : "刚才没能打开页面，请再试一次。";
		return /* @__PURE__ */ F.jsxs(Sl, {
			narrow: !0,
			children: [/* @__PURE__ */ F.jsx(yl, { title: e }), /* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				className: "self-start",
				children: /* @__PURE__ */ F.jsx("a", {
					href: "/new",
					children: "发个问题"
				})
			})]
		});
	}
	if (!e) return /* @__PURE__ */ F.jsx(Sl, {
		narrow: !0,
		children: /* @__PURE__ */ F.jsx("p", {
			role: "status",
			children: "正在打开这道题…"
		})
	});
	let _ = e.total === void 0, v = ul && !e.closed, y = e.options.some((e) => e.hasImage), b = ru(e);
	return /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsxs("div", {
				className: "poll-heading stack gap-2",
				children: [
					/* @__PURE__ */ F.jsx(oo, {
						variant: "secondary",
						className: "poll-state",
						children: e.closed ? "投票已结束" : "可以投票"
					}),
					/* @__PURE__ */ F.jsx(yl, {
						title: e.question,
						subtitle: e.closed ? "结束于 " + new Date(e.closed).toLocaleString("zh-CN") : _ ? "你会选哪个？" : void 0
					}),
					e.authorName && /* @__PURE__ */ F.jsxs("p", {
						className: "author-line",
						children: [/* @__PURE__ */ F.jsx("span", {
							className: "hint",
							children: "发起人"
						}), /* @__PURE__ */ F.jsx(oo, {
							variant: "secondary",
							children: e.authorName
						})]
					})
				]
			}),
			ul && /* @__PURE__ */ F.jsx(so, {
				className: "panel lead-option",
				children: /* @__PURE__ */ F.jsxs(fo, {
					className: "stack items-start py-8",
					children: [
						/* @__PURE__ */ F.jsx("h2", { children: b.title }),
						/* @__PURE__ */ F.jsx("p", {
							className: "big-option",
							children: b.answer
						}),
						b.tally && /* @__PURE__ */ F.jsx("p", {
							className: "hint",
							children: b.tally
						})
					]
				})
			}),
			/* @__PURE__ */ F.jsx("form", {
				ref: m,
				onSubmit: async function(e) {
					if (e.preventDefault(), d(""), n(""), i && !c && (!v || confirm("公布后，这道题就不能再投票了。打开投票链接的人都能看到你的选择。"))) {
						l(!0);
						try {
							_ && await iu({ formRef: m }), await L(fl + (v ? "/close" : "/votes"), {
								method: "POST",
								body: {
									choice: i,
									..._ ? {
										share: pl,
										reason: o
									} : {}
								}
							}), await r(), a(""), s("");
						} catch (e) {
							d(e.message || "刚才没连上，试着再来一次。");
						} finally {
							l(!1);
						}
					}
				},
				className: "panel",
				children: /* @__PURE__ */ F.jsx(so, { children: /* @__PURE__ */ F.jsxs(fo, {
					className: "stack p-4 sm:p-6",
					children: [
						e.total !== void 0 && /* @__PURE__ */ F.jsx("h2", { children: e.total ? "共 " + e.total + " 票" : "还没有投票" }),
						/* @__PURE__ */ F.jsx("div", {
							className: P(y ? "option-grid" : "stack gap-2"),
							children: e.options.map((t) => {
								let n = e.total === void 0 || ul && !e.closed, r = t.id === e.final;
								return /* @__PURE__ */ F.jsxs("label", {
									className: P("option-card block overflow-hidden rounded-2xl border border-border bg-card", n && "cursor-pointer"),
									children: [
										t.hasImage && /* @__PURE__ */ F.jsx("img", {
											className: "option-image",
											src: fl + "/images/" + t.id,
											alt: "选项 " + t.label
										}),
										/* @__PURE__ */ F.jsx("span", {
											className: "stack flex-row items-center gap-3 p-4",
											children: /* @__PURE__ */ F.jsxs("span", {
												className: "flex min-w-0 flex-1 flex-wrap items-center gap-2 font-semibold",
												children: [
													n && /* @__PURE__ */ F.jsx("input", {
														type: "radio",
														name: "choice",
														value: t.id,
														checked: i === t.id,
														onChange: () => a(t.id),
														required: !0,
														className: "size-5 shrink-0 accent-primary"
													}),
													t.label,
													r && /* @__PURE__ */ F.jsx(oo, {
														variant: "secondary",
														children: ul ? "你最后选了" : "发题人选了这个"
													})
												]
											})
										}),
										e.total !== void 0 && /* @__PURE__ */ F.jsxs("span", {
											className: "stack gap-1 px-4 pb-4",
											children: [/* @__PURE__ */ F.jsxs("span", {
												className: "text-sm text-muted-foreground",
												children: [
													t.count,
													" 票 · ",
													t.percent,
													"%"
												]
											}), /* @__PURE__ */ F.jsx(il, {
												value: t.percent,
												"aria-label": t.label + " 得票比例"
											})]
										})
									]
								}, t.id);
							})
						}),
						_ && /* @__PURE__ */ F.jsxs("div", {
							className: "stack gap-2",
							children: [
								/* @__PURE__ */ F.jsx(rl, {
									htmlFor: "vote-reason",
									children: "为什么选这个？（选填）"
								}),
								/* @__PURE__ */ F.jsx(al, {
									id: "vote-reason",
									rows: 2,
									maxLength: 120,
									value: o,
									onChange: (e) => s(e.target.value)
								}),
								/* @__PURE__ */ F.jsx("p", {
									className: "hint",
									children: e.aiEnabled ? "理由将在结果页公开，可能用于该题的 AI 反馈摘要。请避免填写私人资料。" : "最多 120 字。理由会显示在结果里，请别留下联系方式等个人信息。"
								})
							]
						}),
						(_ || v) && /* @__PURE__ */ F.jsxs(I, {
							type: "submit",
							size: "lg",
							disabled: !i || c,
							className: "w-full sm:w-auto sm:self-start",
							children: [
								c ? "请稍等…" : v ? "公布我的选择" : "投这一票",
								" ",
								/* @__PURE__ */ F.jsx(pe, {})
							]
						}),
						/* @__PURE__ */ F.jsx(z, { children: u || t })
					]
				}) })
			}),
			e.reasons?.length > 0 && /* @__PURE__ */ F.jsx(ou, {
				data: e,
				refresh: r,
				setNotice: d
			}),
			ul && /* @__PURE__ */ F.jsx(lu, {
				data: e,
				refresh: r,
				setNotice: d,
				dialogRef: h
			}),
			!ul && e.total !== void 0 && /* @__PURE__ */ F.jsx(R, {
				title: "再看看其他人正在纠结什么",
				description: "大家也在帮其他人做选择。",
				children: /* @__PURE__ */ F.jsx(su, {
					selected: f,
					onChange: p,
					loader: g
				})
			}),
			!ul && /* @__PURE__ */ F.jsxs("div", {
				className: "row-actions panel",
				children: [/* @__PURE__ */ F.jsx(I, {
					asChild: !0,
					variant: "secondary",
					children: /* @__PURE__ */ F.jsxs("a", {
						href: "/new?from=" + encodeURIComponent(dl),
						children: [/* @__PURE__ */ F.jsx(rt, {}), "我也想发个问题"]
					})
				}), /* @__PURE__ */ F.jsx(cu, {})]
			})
		]
	});
}
function ou({ data: e, refresh: t, setNotice: n }) {
	let [r, i] = w.useState("");
	async function a(e, r) {
		i(e.id), n("");
		try {
			await L(fl + "/votes/" + e.id + "/reaction", {
				method: "POST",
				body: { value: e.myReaction === r ? 0 : r }
			}), await t();
		} catch (e) {
			n(e.message);
		} finally {
			i("");
		}
	}
	async function o(e) {
		if (confirm("删除这条理由吗？")) {
			i(e.id), n("");
			try {
				await L(fl + "/votes/" + e.id + "/reason", { method: "DELETE" }), n("这条理由已删除。"), await t();
			} catch (e) {
				n(e.message);
			} finally {
				i("");
			}
		}
	}
	return /* @__PURE__ */ F.jsx(R, {
		title: "大家的理由",
		children: /* @__PURE__ */ F.jsx("ul", {
			className: "m-0 list-none p-0",
			children: e.reasons.map((t) => {
				let n = e.options.find((e) => e.id === t.choice)?.label;
				return /* @__PURE__ */ F.jsxs("li", {
					className: "reason-item",
					children: [/* @__PURE__ */ F.jsxs("div", {
						className: "reason-content stack gap-1",
						children: [/* @__PURE__ */ F.jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ F.jsx("strong", { children: n }), t.authorName && /* @__PURE__ */ F.jsx(oo, {
								variant: "muted",
								className: "reason-author",
								children: t.authorName
							})]
						}), /* @__PURE__ */ F.jsx("p", { children: t.reason })]
					}), /* @__PURE__ */ F.jsxs("div", {
						className: "reason-actions",
						role: "group",
						"aria-label": "理由操作",
						children: [/* @__PURE__ */ F.jsxs("div", {
							className: "reaction-group",
							children: [/* @__PURE__ */ F.jsxs(I, {
								type: "button",
								size: "sm",
								variant: t.myReaction === 1 ? "default" : "secondary",
								className: "gap-1 px-1 text-xs",
								disabled: r === t.id,
								"aria-pressed": t.myReaction === 1,
								"aria-label": "赞同这条理由，" + t.likes + " 人",
								onClick: () => a(t, 1),
								children: [
									/* @__PURE__ */ F.jsx(dt, {}),
									"赞同 ",
									t.likes
								]
							}), /* @__PURE__ */ F.jsxs(I, {
								type: "button",
								size: "sm",
								variant: t.myReaction === -1 ? "default" : "secondary",
								className: "gap-1 px-1 text-xs",
								disabled: r === t.id,
								"aria-pressed": t.myReaction === -1,
								"aria-label": "不赞同这条理由，" + t.dislikes + " 人",
								onClick: () => a(t, -1),
								children: [
									/* @__PURE__ */ F.jsx(lt, {}),
									"不赞同 ",
									t.dislikes
								]
							})]
						}), t.removable && /* @__PURE__ */ F.jsxs(I, {
							type: "button",
							size: "sm",
							variant: "destructive",
							className: "gap-1 px-1 text-xs",
							disabled: r === t.id,
							"aria-label": "删除这条理由",
							onClick: () => o(t),
							children: [/* @__PURE__ */ F.jsx(pt, {}), "删除"]
						})]
					})]
				}, t.id);
			})
		})
	});
}
function su({ selected: e, onChange: t, loader: n }) {
	let [r, i] = w.useState(null), [a, o] = w.useState("");
	return w.useEffect(() => {
		let e = !0;
		return i(null), n().then((t) => {
			e && (i(t), o(""));
		}).catch(() => {
			e && o("暂时无法读取其他题目。");
		}), () => {
			e = !1;
		};
	}, [n, e]), /* @__PURE__ */ F.jsxs("div", {
		className: "stack",
		children: [
			/* @__PURE__ */ F.jsx(Tl, {
				selected: e,
				onChange: t
			}),
			a ? /* @__PURE__ */ F.jsx(z, { children: a }) : r ? /* @__PURE__ */ F.jsx(El, {
				entries: r,
				empty: "这个榜单暂时没有其他题目，换个榜单看看。"
			}) : /* @__PURE__ */ F.jsx("p", {
				className: "hint",
				children: "正在加载榜单…"
			}),
			/* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				variant: "secondary",
				className: "self-start",
				children: /* @__PURE__ */ F.jsxs("a", {
					href: "/",
					children: [/* @__PURE__ */ F.jsx(E, {}), "去首页看完整榜单"]
				})
			})
		]
	});
}
function cu() {
	let e = w.useRef(null), [t, n] = w.useState(""), [r, i] = w.useState(""), [a, o] = w.useState(!1);
	return /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsxs(I, {
		type: "button",
		variant: "secondary",
		onClick: () => e.current?.showModal(),
		children: [/* @__PURE__ */ F.jsx(ye, {}), "举报这道题"]
	}), /* @__PURE__ */ F.jsx("dialog", {
		ref: e,
		className: "dialog-shell",
		"aria-labelledby": "report-dialog-title",
		children: /* @__PURE__ */ F.jsxs("form", {
			onSubmit: async function(e) {
				e.preventDefault(), i("");
				try {
					let e = await L(fl + "/reports", {
						method: "POST",
						body: { reason: t }
					});
					o(!0), i("收到你的举报了。编号 " + e.id + "。");
				} catch (e) {
					i(e.message);
				}
			},
			className: "stack",
			children: [/* @__PURE__ */ F.jsxs("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ F.jsx("h2", {
					id: "report-dialog-title",
					children: "举报这道题"
				}), /* @__PURE__ */ F.jsx(I, {
					type: "button",
					variant: "ghost",
					size: "icon",
					"aria-label": "关闭",
					onClick: () => e.current?.close(),
					children: /* @__PURE__ */ F.jsx(yt, {})
				})]
			}), a ? /* @__PURE__ */ F.jsx(z, {
				tone: "muted",
				children: r
			}) : /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
				/* @__PURE__ */ F.jsxs("div", {
					className: "stack gap-2",
					children: [/* @__PURE__ */ F.jsx(rl, {
						htmlFor: "report-reason",
						children: "发生了什么？"
					}), /* @__PURE__ */ F.jsx(al, {
						id: "report-reason",
						maxLength: 200,
						rows: 3,
						required: !0,
						value: t,
						onChange: (e) => n(e.target.value)
					})]
				}),
				/* @__PURE__ */ F.jsxs(I, {
					type: "submit",
					children: [/* @__PURE__ */ F.jsx(ye, {}), "发送举报"]
				}),
				/* @__PURE__ */ F.jsx(z, { children: r })
			] })]
		})
	})] });
}
function lu({ data: e, refresh: t, setNotice: n, dialogRef: r }) {
	let [i, a] = w.useState(""), [o, s] = w.useState(!1), [c, l] = w.useState(null), [u, d] = w.useState(!1);
	ru(e);
	async function f(e) {
		s(!0), a("");
		try {
			await e();
		} catch (e) {
			a(e.message || "操作暂时失败。");
		} finally {
			s(!1);
		}
	}
	return u ? /* @__PURE__ */ F.jsx(R, {
		title: "这道题已删除",
		children: /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/new",
				children: [/* @__PURE__ */ F.jsx(rt, {}), "发个问题"]
			})
		})
	}) : /* @__PURE__ */ F.jsxs("div", {
		className: "stack",
		children: [
			e.claimable && /* @__PURE__ */ F.jsxs(R, {
				title: "跨设备管理",
				description: "把这道题加进账号，换个设备也能管理。原管理链接仍然有效。",
				children: [e.canClaim ? /* @__PURE__ */ F.jsx(bl, {
					icon: at,
					disabled: o,
					onClick: () => f(async () => {
						await L(fl + "/claim", { method: "POST" }), await t();
					}),
					children: "加进我的题目"
				}) : /* @__PURE__ */ F.jsx(F.Fragment, { children: /* @__PURE__ */ F.jsx(bl, {
					icon: _t,
					onClick: () => {
						l(/* @__PURE__ */ F.jsx(fu, { onSignedIn: async () => {
							r.current?.close(), await t();
						} })), r.current?.showModal();
					},
					children: "登录后绑定"
				}) }), /* @__PURE__ */ F.jsx(z, { children: i })]
			}),
			e.accountOwned && !e.claimable && /* @__PURE__ */ F.jsxs(R, {
				title: "账号管理",
				children: [/* @__PURE__ */ F.jsx("p", { children: "这道题已保存到你的账号。" }), /* @__PURE__ */ F.jsx(I, {
					asChild: !0,
					variant: "secondary",
					children: /* @__PURE__ */ F.jsxs("a", {
						href: "/account",
						children: [/* @__PURE__ */ F.jsx(_t, {}), "我的信息"]
					})
				})]
			}),
			e.publicListing && /* @__PURE__ */ F.jsxs(R, {
				title: "首页展示",
				children: [
					/* @__PURE__ */ F.jsx("p", {
						className: "hint",
						children: "撤下后，首页就看不到这道题了。已经发出去的投票链接还能打开。"
					}),
					/* @__PURE__ */ F.jsx(bl, {
						variant: "secondary",
						disabled: o,
						onClick: () => f(async () => {
							await L(fl + "/public-listing", { method: "DELETE" }), await t();
						}),
						children: "从首页撤下"
					}),
					/* @__PURE__ */ F.jsx(z, { children: i })
				]
			}),
			e.aiEnabled && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx(du, {
				data: e,
				kind: "judgment"
			}), /* @__PURE__ */ F.jsx(du, {
				data: e,
				kind: "feedback"
			})] }),
			/* @__PURE__ */ F.jsx(uu, {
				data: e,
				setNotice: n,
				refresh: t
			}),
			/* @__PURE__ */ F.jsxs(R, {
				title: "管理这道题",
				children: [
					/* @__PURE__ */ F.jsx("p", {
						className: "hint",
						children: "删除后，投票链接和图片会立即失效。"
					}),
					/* @__PURE__ */ F.jsxs(I, {
						type: "button",
						variant: "destructive",
						disabled: o,
						onClick: () => {
							confirm("要删除这道题吗？删除后，投票链接和图片会立即失效。") && f(async () => {
								await L(fl, { method: "DELETE" }), d(!0);
							});
						},
						children: [/* @__PURE__ */ F.jsx(pt, {}), "删除这道题"]
					}),
					/* @__PURE__ */ F.jsx(z, { children: i })
				]
			}),
			/* @__PURE__ */ F.jsxs("dialog", {
				ref: r,
				className: "dialog-shell",
				"aria-label": "邮箱登录",
				children: [c, /* @__PURE__ */ F.jsx(I, {
					type: "button",
					variant: "secondary",
					onClick: () => r.current?.close(),
					children: "关闭"
				})]
			})
		]
	});
}
function uu({ data: e, refresh: t }) {
	let [n, r] = w.useState(""), i = {
		wechat: "微信",
		generic: "普通分享",
		unknown: "来源不明"
	};
	return /* @__PURE__ */ F.jsx(R, {
		title: "分享投票链接",
		children: /* @__PURE__ */ F.jsxs("div", {
			className: "stack",
			children: [
				/* @__PURE__ */ F.jsxs(I, {
					type: "button",
					variant: "secondary",
					className: "self-start",
					onClick: async (e) => {
						let n = e.currentTarget;
						n.disabled = !0;
						try {
							await L(fl + "/share-links", {
								method: "POST",
								body: { channel: "wechat" }
							}), await t();
						} catch (e) {
							r(e.message);
						} finally {
							n.disabled = !1;
						}
					},
					children: [/* @__PURE__ */ F.jsx(st, {}), "生成微信分享链接"]
				}),
				/* @__PURE__ */ F.jsx(V, {
					label: "投票链接",
					path: "/p/" + dl
				}),
				e.shares.filter((e) => !e.revoked).map((e) => /* @__PURE__ */ F.jsxs("div", {
					className: "stack border-t border-border pt-4",
					children: [/* @__PURE__ */ F.jsx(V, {
						label: i[e.channel] + "分享链接",
						path: "/s/" + e.id,
						track: () => L(fl + "/share-links/" + e.id + "/copy", { method: "POST" })
					}), /* @__PURE__ */ F.jsxs(I, {
						type: "button",
						variant: "secondary",
						className: "self-start",
						onClick: async (n) => {
							let i = n.currentTarget;
							if (confirm("停用后，收到这个链接的人就打不开了。")) {
								i.disabled = !0;
								try {
									await L(fl + "/share-links/" + e.id, { method: "DELETE" }), await t();
								} catch (e) {
									r(e.message);
								} finally {
									i.disabled = !1;
								}
							}
						},
						children: [/* @__PURE__ */ F.jsx(yt, {}), "停用这个链接"]
					})]
				}, e.id)),
				Object.entries(i).map(([t, n]) => {
					let r = e.channels.filter((e) => e.channel === t);
					if (!r.length) return null;
					let i = (e) => r.filter((t) => t.kind === e).reduce((e, t) => e + t.n, 0), a = e.options.map((e) => e.label + " " + (r.find((t) => t.choice === e.id)?.n || 0) + " 票").join(" / ");
					return /* @__PURE__ */ F.jsxs("p", {
						className: "hint border-t border-border pt-3",
						children: [
							n,
							" · ",
							i("open"),
							" 个浏览器打开 · ",
							i("vote"),
							" 票 · 结束后 ",
							i("closed-result"),
							" 个浏览器回来查看",
							/* @__PURE__ */ F.jsx("br", {}),
							a
						]
					}, t);
				}),
				/* @__PURE__ */ F.jsx(z, { children: n })
			]
		})
	});
}
function du({ data: e, kind: t }) {
	let n = t === "judgment", r = n && e.options.some((e) => e.hasImage), [i, a] = w.useState(""), [o, s] = w.useState(!1), [c, l] = w.useState(!1), [u, d] = w.useState(e.ai?.find((e) => e.kind === t)), [f, p] = w.useState(""), [m, h] = w.useState(!1), g = (t) => e.options[t - 1]?.label;
	return /* @__PURE__ */ F.jsxs(R, {
		title: n ? "AI 建议" : "AI 反馈摘要",
		children: [/* @__PURE__ */ F.jsxs("form", {
			className: "stack",
			onSubmit: async function(e) {
				e.preventDefault(), h(!0), p("");
				try {
					let e = await L(fl + "/ai/" + t, {
						method: "POST",
						body: {
							consent: c,
							...n ? {
								context: i,
								includeImages: r && o
							} : {}
						}
					});
					d(e);
				} catch (e) {
					p(e.message);
				} finally {
					h(!1);
				}
			},
			children: [
				n && /* @__PURE__ */ F.jsxs("div", {
					className: "stack gap-2",
					children: [/* @__PURE__ */ F.jsx(rl, {
						htmlFor: "context-" + t,
						children: "补充条件（选填）"
					}), /* @__PURE__ */ F.jsx(al, {
						id: "context-" + t,
						rows: 2,
						maxLength: 500,
						placeholder: "例如：预算 200 元，适合通勤",
						value: i,
						onChange: (e) => a(e.target.value)
					})]
				}),
				r && /* @__PURE__ */ F.jsxs("div", {
					className: "flex min-h-11 items-center gap-3",
					children: [/* @__PURE__ */ F.jsx(Ec, {
						id: "include-images-" + t,
						checked: o,
						onCheckedChange: (e) => s(e === !0)
					}), /* @__PURE__ */ F.jsx(rl, {
						className: "checkbox-label",
						htmlFor: "include-images-" + t,
						children: "同时提交候选图片"
					})]
				}),
				/* @__PURE__ */ F.jsxs("div", {
					className: "flex min-h-11 items-start gap-3",
					children: [/* @__PURE__ */ F.jsx(Ec, {
						id: "ai-consent-" + t,
						checked: c,
						onCheckedChange: (e) => l(e === !0)
					}), /* @__PURE__ */ F.jsx(rl, {
						className: "checkbox-label leading-6",
						htmlFor: "ai-consent-" + t,
						children: n ? "同意把题目、选项、补充条件和勾选的图片提交给模型服务" : "同意把题目、选项、票数和理由文本提交给模型服务"
					})]
				}),
				/* @__PURE__ */ F.jsx(I, {
					type: "submit",
					disabled: m || !c,
					className: "self-start",
					children: n ? "生成建议" : "生成或刷新摘要"
				}),
				/* @__PURE__ */ F.jsx(z, { children: f })
			]
		}), u && /* @__PURE__ */ F.jsxs("div", {
			className: "stack border-t border-border pt-4",
			"aria-live": "polite",
			children: [/* @__PURE__ */ F.jsxs("p", {
				className: "hint",
				children: [
					"生成于 ",
					new Date(u.timestamp).toLocaleString("zh-CN"),
					u.stale ? " · 投票或理由已更新，可重新生成" : ""
				]
			}), n ? /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
				/* @__PURE__ */ F.jsx("h3", { children: u.recommendation === null ? "暂时无法推荐" : "建议选择 " + g(u.recommendation) }),
				/* @__PURE__ */ F.jsx("p", { children: u.rationale }),
				u.tradeoffs?.length > 0 && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx("h3", { children: "选项取舍" }), /* @__PURE__ */ F.jsx("ul", { children: u.tradeoffs.map((e, t) => /* @__PURE__ */ F.jsxs("li", { children: [
					g(e.option),
					" · ",
					e.text
				] }, t)) })] }),
				u.missing?.length > 0 && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx("h3", { children: "待确认" }), /* @__PURE__ */ F.jsx("ul", { children: u.missing.map((e, t) => /* @__PURE__ */ F.jsx("li", { children: e }, t)) })] })
			] }) : /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
				/* @__PURE__ */ F.jsxs("p", { children: [
					"共 ",
					u.total,
					" 票，",
					u.reasonCount,
					" 条理由",
					u.analyzedCount < u.reasonCount ? "，本次分析其中 " + u.analyzedCount + " 条" : ""
				] }),
				!u.reasonCount && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx("p", { children: "暂无文字理由。" }), /* @__PURE__ */ F.jsx("ul", { children: u.counts?.map((e, t) => /* @__PURE__ */ F.jsxs("li", { children: [
					g(t + 1),
					" · ",
					e,
					" 票"
				] }, t)) })] }),
				[["共同关注点", u.themes], ["主要分歧", u.disagreements]].map(([e, t]) => t?.length > 0 && /* @__PURE__ */ F.jsxs("section", { children: [/* @__PURE__ */ F.jsx("h3", { children: e }), /* @__PURE__ */ F.jsx("ul", { children: t.map((e, t) => /* @__PURE__ */ F.jsxs("li", { children: [/* @__PURE__ */ F.jsx("p", { children: e.text }), /* @__PURE__ */ F.jsxs("details", { children: [/* @__PURE__ */ F.jsx("summary", { children: "查看对应理由" }), /* @__PURE__ */ F.jsx("ul", { children: e.references.map((e) => /* @__PURE__ */ F.jsx("li", { children: u.references[e - 1] }, e)) })] })] }, t)) })] }, e))
			] })]
		})]
	});
}
function fu({ onSignedIn: e }) {
	let [t, n] = w.useState(""), [r, i] = w.useState(""), [a, o] = w.useState(!1), [s, c] = w.useState(!1), [l, u] = w.useState(""), d = w.useRef(null);
	async function f() {
		if (d.current?.reportValidity()) {
			c(!0), u("");
			try {
				await L("/api/auth/otp", {
					method: "POST",
					body: { email: t }
				}), o(!0), u("请查收登录邮件。如果收到验证码，在这里输入。如果收到登录链接，请用当前浏览器打开。");
			} catch (e) {
				u(e.message);
			} finally {
				c(!1);
			}
		}
	}
	return /* @__PURE__ */ F.jsxs("form", {
		className: "stack",
		onSubmit: async function(n) {
			if (n.preventDefault(), !a) return f();
			c(!0), u("");
			try {
				await L("/api/auth/verify", {
					method: "POST",
					body: {
						email: t,
						code: r
					}
				}), window.dispatchEvent(new Event("account-updated")), await e();
			} catch (e) {
				u(e.message);
			} finally {
				c(!1);
			}
		},
		children: [
			/* @__PURE__ */ F.jsxs("div", {
				className: "stack gap-2",
				children: [/* @__PURE__ */ F.jsx(rl, {
					htmlFor: "login-email",
					children: "邮箱"
				}), /* @__PURE__ */ F.jsx(el, {
					ref: d,
					id: "login-email",
					type: "email",
					autoComplete: "email",
					required: !0,
					readOnly: a,
					value: t,
					onChange: (e) => n(e.target.value)
				})]
			}),
			a && /* @__PURE__ */ F.jsxs("div", {
				className: "stack gap-2",
				children: [
					/* @__PURE__ */ F.jsx(rl, {
						htmlFor: "login-code",
						children: "邮件验证码"
					}),
					/* @__PURE__ */ F.jsx(el, {
						id: "login-code",
						inputMode: "numeric",
						autoComplete: "one-time-code",
						maxLength: 10,
						pattern: "[0-9]{6,10}",
						required: !0,
						value: r,
						onChange: (e) => i(e.target.value)
					}),
					/* @__PURE__ */ F.jsx("p", {
						className: "hint",
						children: "收到登录链接时，点击邮件里的链接即可完成登录。"
					})
				]
			}),
			/* @__PURE__ */ F.jsxs("div", {
				className: "row-actions",
				children: [/* @__PURE__ */ F.jsxs(I, {
					type: "button",
					variant: "secondary",
					disabled: s,
					onClick: f,
					children: [/* @__PURE__ */ F.jsx(Ce, {}), a ? "重新发送登录邮件" : "发送登录邮件"]
				}), a && /* @__PURE__ */ F.jsx(I, {
					type: "button",
					variant: "ghost",
					onClick: () => {
						o(!1), i(""), u("");
					},
					children: "换个邮箱"
				})]
			}),
			a && /* @__PURE__ */ F.jsx(I, {
				type: "submit",
				disabled: s,
				children: s ? "正在登录…" : "登录"
			}),
			/* @__PURE__ */ F.jsx(z, { children: l })
		]
	});
}
function pu() {
	let [e, t] = w.useState(null), [n, r] = w.useState(null), [i, a] = w.useState(""), o = Math.max(1, Number(ol.get("questionsPage")) || 1), s = Math.max(1, Number(ol.get("participatedPage")) || 1), c = w.useCallback(async () => {
		let e = await L("/api/account");
		t(e), e.email && r(await L("/api/account/polls?questionsPage=" + o + "&participatedPage=" + s));
	}, []);
	w.useEffect(() => {
		c().catch((e) => a(e.message));
	}, [c]);
	async function l() {
		await L("/api/auth/logout", { method: "POST" }), t({
			enabled: !0,
			email: ""
		}), r(null);
	}
	return e ? /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(yl, {
			title: "我的信息",
			subtitle: "登录后，换个设备也能管理保存到账号里的题目。"
		}), e.enabled ? e.email ? /* @__PURE__ */ F.jsxs("div", {
			className: "stack",
			children: [/* @__PURE__ */ F.jsxs(R, {
				title: "账号",
				children: [
					/* @__PURE__ */ F.jsxs("p", {
						className: "account-email",
						children: [
							/* @__PURE__ */ F.jsx("strong", { children: "登录邮箱" }),
							" · ",
							e.email
						]
					}),
					/* @__PURE__ */ F.jsxs(I, {
						type: "button",
						variant: "secondary",
						className: "self-start",
						onClick: () => l().catch((e) => a(e.message)),
						children: [/* @__PURE__ */ F.jsx(D, {}), "退出登录"]
					}),
					/* @__PURE__ */ F.jsx(z, { children: i })
				]
			}), n && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx(mu, {
				title: "我参与过的投票",
				items: n.participated,
				currentPage: n.participatedPage,
				hasNext: n.participatedHasNext,
				makeHref: (e) => "/account?questionsPage=" + n.questionsPage + "&participatedPage=" + e,
				empty: "你参与过的投票会显示在这里。",
				participated: !0
			}), /* @__PURE__ */ F.jsx(mu, {
				title: "我的问题足迹",
				items: n.polls,
				currentPage: n.questionsPage,
				hasNext: n.questionsHasNext,
				makeHref: (e) => "/account?questionsPage=" + e + "&participatedPage=" + n.participatedPage,
				empty: "你发起的问题会显示在这里。登录后发布的问题，以及当前浏览器里发起的问题都会收录。"
			})] })]
		}) : /* @__PURE__ */ F.jsx(R, {
			title: "邮箱登录",
			children: /* @__PURE__ */ F.jsx(fu, { onSignedIn: () => {
				location.reload();
			} })
		}) : /* @__PURE__ */ F.jsxs(R, {
			title: "邮箱登录",
			children: [/* @__PURE__ */ F.jsx("p", { children: "邮箱登录暂未开放。" }), /* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				children: /* @__PURE__ */ F.jsxs("a", {
					href: "/new",
					children: [/* @__PURE__ */ F.jsx(rt, {}), "发个问题"]
				})
			})]
		})]
	}) : /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(yl, {
			title: "我的信息",
			subtitle: "正在查看登录状态。"
		}), /* @__PURE__ */ F.jsx(z, { children: i })]
	});
}
function mu({ title: e, items: t = [], currentPage: n, hasNext: r, makeHref: i, empty: a, participated: o = !1 }) {
	let s = (e) => new Date(e).toLocaleString("zh-CN", {
		month: "numeric",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
	return /* @__PURE__ */ F.jsxs(R, {
		title: e,
		children: [
			t.length ? /* @__PURE__ */ F.jsx("ul", {
				className: "m-0 list-none divide-y divide-border p-0",
				children: t.map((e) => {
					let t = o ? "/p/" + encodeURIComponent(e.id) : (e.account_owned ? "/manage/" : "/p/") + encodeURIComponent(e.id);
					return /* @__PURE__ */ F.jsxs("li", {
						className: "flex min-w-0 items-center justify-between gap-2 py-3",
						children: [/* @__PURE__ */ F.jsxs("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ F.jsx("a", {
								className: "inline-block min-h-11 py-2 font-semibold underline-offset-4 hover:underline [overflow-wrap:anywhere]",
								href: t,
								children: e.question
							}), /* @__PURE__ */ F.jsxs("span", {
								className: "block text-sm text-muted-foreground",
								children: [s(e.created), o ? " · " + (e.chosen ? "你选了：" + e.chosen : "你的选择已记录") : ""]
							})]
						}), /* @__PURE__ */ F.jsx(oo, {
							variant: "muted",
							className: "shrink-0",
							children: e.closed ? "投票已结束" : o ? "进行中" : "可以投票"
						})]
					}, e.id);
				})
			}) : /* @__PURE__ */ F.jsx("p", {
				className: "hint",
				children: a
			}),
			(n > 1 || r) && /* @__PURE__ */ F.jsxs("nav", {
				className: "row-actions",
				"aria-label": e + "分页",
				children: [
					n > 1 && /* @__PURE__ */ F.jsx(I, {
						asChild: !0,
						variant: "secondary",
						children: /* @__PURE__ */ F.jsxs("a", {
							href: i(n - 1),
							children: [/* @__PURE__ */ F.jsx(ce, {}), "上一页"]
						})
					}),
					/* @__PURE__ */ F.jsxs("span", {
						className: "hint",
						children: [
							"第 ",
							n,
							" 页"
						]
					}),
					r && /* @__PURE__ */ F.jsx(I, {
						asChild: !0,
						variant: "secondary",
						children: /* @__PURE__ */ F.jsxs("a", {
							href: i(n + 1),
							children: ["下一页", /* @__PURE__ */ F.jsx(E, {})]
						})
					})
				]
			}),
			o && /* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				variant: "secondary",
				className: "self-start",
				children: /* @__PURE__ */ F.jsxs("a", {
					href: "/",
					children: [/* @__PURE__ */ F.jsx(E, {}), "去看看大家在选什么"]
				})
			}),
			!o && /* @__PURE__ */ F.jsx("p", {
				className: "hint",
				children: "账号里的题目可直接管理。当前浏览器发起但尚未加入账号的旧题，请用原管理链接管理或认领。"
			}),
			!o && /* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				className: "self-start",
				children: /* @__PURE__ */ F.jsxs("a", {
					href: "/new",
					children: [/* @__PURE__ */ F.jsx(rt, {}), "发个问题"]
				})
			})
		]
	});
}
function hu() {
	let [e, t] = w.useState(""), [n, r] = w.useState(null), [i, a] = w.useState(""), [o, s] = w.useState(!1);
	async function c() {
		s(!0), a("");
		try {
			r(await L("/api/ops/reports", { headers: { Authorization: "Bearer " + e } }));
		} catch (e) {
			a(e.message);
		} finally {
			s(!1);
		}
	}
	async function l(t) {
		if (confirm("要下架这道题吗？下架后，别人将无法再打开它。")) {
			s(!0);
			try {
				await L("/api/ops/polls/" + t.poll + "/takedown", {
					method: "POST",
					headers: { Authorization: "Bearer " + e }
				}), await c();
			} catch (e) {
				a(e.message), s(!1);
			}
		}
	}
	return /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsx(yl, { title: "处理举报" }),
			/* @__PURE__ */ F.jsx(R, {
				title: "运营凭证",
				children: /* @__PURE__ */ F.jsxs("div", {
					className: "stack",
					children: [
						/* @__PURE__ */ F.jsx(rl, {
							htmlFor: "operator-token",
							children: "运营凭证"
						}),
						/* @__PURE__ */ F.jsx(el, {
							id: "operator-token",
							type: "password",
							autoComplete: "off",
							value: e,
							onChange: (e) => t(e.target.value)
						}),
						/* @__PURE__ */ F.jsx(I, {
							type: "button",
							className: "self-start",
							disabled: o || !e,
							onClick: c,
							children: "查看举报"
						}),
						/* @__PURE__ */ F.jsx(z, { children: i })
					]
				})
			}),
			n && /* @__PURE__ */ F.jsx(R, {
				title: "收到的举报",
				children: n.length ? /* @__PURE__ */ F.jsx("ul", {
					className: "m-0 list-none divide-y divide-border p-0",
					children: n.map((e) => /* @__PURE__ */ F.jsxs("li", {
						className: "stack py-4",
						children: [
							/* @__PURE__ */ F.jsx("p", { children: e.reason }),
							/* @__PURE__ */ F.jsx("p", {
								className: "hint",
								children: e.poll
							}),
							/* @__PURE__ */ F.jsxs("div", {
								className: "row-actions",
								children: [/* @__PURE__ */ F.jsx(I, {
									asChild: !0,
									variant: "secondary",
									children: /* @__PURE__ */ F.jsx("a", {
										href: "/p/" + e.poll,
										children: "查看题目"
									})
								}), e.handled ? /* @__PURE__ */ F.jsx(oo, {
									variant: "muted",
									children: "已处理"
								}) : /* @__PURE__ */ F.jsxs(I, {
									variant: "destructive",
									disabled: o,
									onClick: () => l(e),
									children: [/* @__PURE__ */ F.jsx(pt, {}), "下架这道题"]
								})]
							})
						]
					}, e.id))
				}) : /* @__PURE__ */ F.jsx("p", {
					className: "hint",
					children: "还没有举报"
				})
			})
		]
	});
}
function gu() {
	return /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(yl, { title: "隐私说明" }), /* @__PURE__ */ F.jsxs(R, {
			title: "我们会记录什么",
			children: [
				/* @__PURE__ */ F.jsx("p", { children: "我们会记录题目、选项、上传的图片、你填写的昵称、投票和理由，以及分享链接的打开和回访。匿名浏览器标识用于限制每个浏览器投一票。这些信息也用于展示结果和统计分享情况。" }),
				/* @__PURE__ */ F.jsx("p", { children: "邮箱用于验证码登录和管理账号里的题目。邮箱不会显示在投票页，登录会话最长保留 7 天。" }),
				/* @__PURE__ */ F.jsx("p", { children: "题目保留 30 天。删除或到期后链接立即失效，题目数据和图片会在 7 天内清理。你可以在结果页删除自己写的理由。发题人可以用管理链接删除整道题。" }),
				/* @__PURE__ */ F.jsx("p", { children: "发题时可以选择把问题放到首页，让首页访客也能打开。需要撤下时，用管理链接操作。" }),
				/* @__PURE__ */ F.jsx("p", { children: "如果发现隐私或内容问题，可以在题目页选择「举报这道题」。" })
			]
		})]
	});
}
function _u() {
	let [e, t] = w.useState("正在确认你的登录链接。");
	return w.useEffect(() => {
		let e = new URLSearchParams(location.hash.slice(1)), n = e.get("access_token"), r = e.get("type"), i = e.has("error") || e.has("error_code") || ol.has("error") || ol.has("error_code");
		history.replaceState(null, "", "/auth/callback"), i || !n || r && ![
			"magiclink",
			"signup",
			"email"
		].includes(r) ? t("这个登录链接无效或已过期。") : L("/api/auth/callback", {
			method: "POST",
			body: { accessToken: n }
		}).then((e) => location.replace(e.returnTo === "/new" ? "/new" : "/account")).catch((e) => t(e.status && e.status < 500 ? e.message : "暂时无法确认登录，请重新发送登录邮件。"));
	}, []), /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(yl, { title: e }), e !== "正在确认你的登录链接。" && /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			className: "self-start",
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/account",
				children: [/* @__PURE__ */ F.jsx(Ce, {}), "重新发送登录邮件"]
			})
		})]
	});
}
function vu() {
	return /* @__PURE__ */ F.jsxs(Sl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(yl, { title: "这个分享链接已经失效了。" }), /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			className: "self-start",
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/",
				children: [/* @__PURE__ */ F.jsx(ce, {}), "回首页"]
			})
		})]
	});
}
bt.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ F.jsx(function() {
	xl(), w.useEffect(() => {
		document.querySelector("#app")?.setAttribute("aria-busy", "false");
	}, []);
	let e = sl === "auth" && cl === "callback" || !sl && ll.has("access_token");
	return sl === "new" ? /* @__PURE__ */ F.jsx(B, {}) : sl === "p" || ul ? /* @__PURE__ */ F.jsx(au, {}) : sl === "account" ? /* @__PURE__ */ F.jsx(pu, {}) : sl === "privacy" ? /* @__PURE__ */ F.jsx(gu, {}) : sl === "ops" ? /* @__PURE__ */ F.jsx(hu, {}) : sl === "s" ? /* @__PURE__ */ F.jsx(vu, {}) : e ? /* @__PURE__ */ F.jsx(_u, {}) : /* @__PURE__ */ F.jsx(tu, {});
}, {}));
