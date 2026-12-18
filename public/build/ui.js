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
	var x = Array.isArray;
	function te() {}
	var S = {
		H: null,
		A: null,
		T: null,
		S: null
	}, ne = Object.prototype.hasOwnProperty;
	function C(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function w(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var T = /\/+/g;
	function re(e, t) {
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
	function ie(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(te, te) : (e.status = "pending", e.then(function(t) {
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
	function ae(e, r, i, a, o) {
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
				case d: return c = e._init, ae(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + re(e, 0) : a, x(o) ? (i = "", c != null && (i = c.replace(T, "$&/") + "/"), ae(o, r, i, "", function(e) {
			return e;
		})) : o != null && (w(o) && (o = function(e, t) {
			return C(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(T, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (x(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + re(a, u), c += ae(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + re(a, u++), c += ae(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ae(ie(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function E(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ae(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function oe(e) {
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
	var se = typeof reportError == "function" ? reportError : function(e) {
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
	function ce(e) {
		var t = S.T, n = {};
		n.types = t === null ? null : t.types, S.T = n;
		try {
			var r = e(), i = S.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(te, se);
		} catch (e) {
			se(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), S.T = t;
		}
	}
	function D(e) {
		var t = S.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ce(D.bind(null, e));
	}
	var le = {
		map: E,
		forEach: function(e, t, n) {
			E(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return E(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return E(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!w(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = le, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return S.H.useMemoCache(e);
		}
	}, e.addTransitionType = D, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !ne.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return C(e.type, i, r);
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
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) ne.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return C(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = w, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: oe
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ce, e.unstable_useCacheRefresh = function() {
		return S.H.useCacheRefresh();
	}, e.use = function(e) {
		return S.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return S.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return S.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return S.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return S.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return S.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return S.H.useEffectEvent(e);
	}, e.useId = function() {
		return S.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return S.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return S.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return S.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return S.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return S.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return S.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return S.H.useRef(e);
	}, e.useState = function(e) {
		return S.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return S.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return S.H.useTransition();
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
			if (n(c) !== null) m = !0, x || (x = !0, T());
			else {
				var t = n(l);
				t !== null && ae(ee, t.startTime - e);
			}
		}
	}
	var x = !1, te = -1, S = 5, ne = -1;
	function C() {
		return g ? !0 : !(e.unstable_now() - ne < S);
	}
	function w() {
		if (g = !1, x) {
			var t = e.unstable_now();
			ne = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(te), te = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && C());) {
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
								u !== null && ae(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? T() : x = !1;
			}
		}
	}
	var T;
	if (typeof y == "function") T = function() {
		y(w);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), ie = re.port2;
		re.port1.onmessage = w, T = function() {
			ie.postMessage(null);
		};
	} else T = function() {
		_(w, 0);
	};
	function ae(t, n) {
		te = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : S = 0 < e ? Math.floor(1e3 / e) : 5;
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(te), te = -1) : h = !0, ae(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, x || (x = !0, T()))), r;
	}, e.unstable_shouldYield = C, e.unstable_wrapCallback = function(e) {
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
	function x(e, t, n) {
		return e === n || e === t && (b = e, !0);
	}
	function te(e, t, n) {
		return e === n ? (ee = e, !1) : e === t && (ee !== null && (b = e), !0);
	}
	function S(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ne(e, t, n) {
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
	var C = Object.assign, w = Symbol.for("react.element"), T = Symbol.for("react.transitional.element"), re = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), E = Symbol.for("react.profiler"), oe = Symbol.for("react.consumer"), se = Symbol.for("react.context"), ce = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), le = Symbol.for("react.suspense_list"), ue = Symbol.for("react.memo"), de = Symbol.for("react.lazy"), fe = Symbol.for("react.activity"), pe = Symbol.for("react.legacy_hidden"), me = Symbol.for("react.memo_cache_sentinel"), he = Symbol.for("react.view_transition"), ge = Symbol.for("react.recoverable"), _e = Symbol.iterator;
	function ve(e) {
		return typeof e != "object" || !e ? null : typeof (e = _e && e[_e] || e["@@iterator"]) == "function" ? e : null;
	}
	var ye = Symbol.for("react.client.reference");
	function be(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ye ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ie: return "Fragment";
			case E: return "Profiler";
			case ae: return "StrictMode";
			case D: return "Suspense";
			case le: return "SuspenseList";
			case fe: return "Activity";
			case he: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case re: return "Portal";
			case se: return e.displayName || "Context";
			case oe: return (e._context.displayName || "Context") + ".Consumer";
			case ce:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case ue: return (t = e.displayName || null) === null ? be(e.type) || "Memo" : t;
			case de:
				t = e._payload, e = e._init;
				try {
					return be(e(t));
				} catch {}
		}
		return null;
	}
	var xe = Array.isArray, O = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Se = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Ce = [], we = -1;
	function Te(e) {
		return { current: e };
	}
	function Ee(e) {
		0 > we || (e.current = Ce[we], Ce[we] = null, we--);
	}
	function A(e, t) {
		we++, Ce[we] = e.current, e.current = t;
	}
	var et = Te(null), tt = Te(null), nt = Te(null), rt = Te(null);
	function it(e, t) {
		switch (A(nt, t), A(tt, e), A(et, null), t.nodeType) {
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
		Ee(et), A(et, e);
	}
	function at() {
		Ee(et), Ee(tt), Ee(nt);
	}
	function ot(e) {
		var t = e.memoizedState;
		t !== null && (_5._currentValue = t.memoizedState, A(rt, e)), t = et.current;
		var n = ab(t, e.type);
		t !== n && (A(tt, e), A(et, n));
	}
	function st(e) {
		tt.current === e && (Ee(et), Ee(tt)), rt.current === e && (Ee(rt), _5._currentValue = Se);
	}
	var ct, lt;
	function ut(e) {
		if (ct === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ct = t && t[1] || "", lt = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ct + e + lt;
	}
	var dt = !1;
	function ft(e, t) {
		if (!e || dt) return "";
		dt = !0;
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
			dt = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? ut(n) : "";
	}
	function pt(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return ut(e.type);
			case 16: return ut("Lazy");
			case 13: return e.child !== t && t !== null ? ut("Suspense Fallback") : ut("Suspense");
			case 19: return ut("SuspenseList");
			case 0:
			case 15: return ft(e.type, !1);
			case 11: return ft(e.type.render, !1);
			case 1: return ft(e.type, !0);
			case 31: return ut("Activity");
			case 30: return ut("ViewTransition");
			default: return "";
		}
	}
	function mt(e) {
		try {
			var t = "", n = null;
			do
				t += pt(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ht = Object.prototype.hasOwnProperty, gt = t.unstable_scheduleCallback, _t = t.unstable_cancelCallback, vt = t.unstable_shouldYield, yt = t.unstable_requestPaint, bt = t.unstable_now, xt = t.unstable_getCurrentPriorityLevel, St = t.unstable_ImmediatePriority, Ct = t.unstable_UserBlockingPriority, wt = t.unstable_NormalPriority, Tt = t.unstable_LowPriority, Et = t.unstable_IdlePriority, en = t.log, tn = t.unstable_setDisableYieldValue, nn = null, rn = null;
	function an(e) {
		if (typeof en == "function" && tn(e), rn && typeof rn.setStrictMode == "function") try {
			rn.setStrictMode(nn, e);
		} catch {}
	}
	var on = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (sn(e) / cn | 0) | 0;
	}, sn = Math.log, cn = Math.LN2, ln = 256, un = 262144, dn = 4194304;
	function fn(e) {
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
	function pn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = fn(n)) : i = fn(o) : i = fn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = fn(n)) : i = fn(o) : i = fn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function mn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function hn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - on(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function gn(e, t) {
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
	function _n() {
		var e = dn;
		return !((dn <<= 1) & 62914560) && (dn = 4194304), e;
	}
	function vn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function yn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function bn(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - on(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && xn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function xn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - on(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function Sn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - on(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Cn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : wn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function wn(e) {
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
	function Tn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function En() {
		var e = k.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : a7(e.type) : e;
	}
	function er(e, t) {
		var n = k.p;
		try {
			return k.p = e, t();
		} finally {
			k.p = n;
		}
	}
	var tr = Math.random().toString(36).slice(2), nr = "__reactFiber$" + tr, rr = "__reactProps$" + tr, ir = "__reactContainer$" + tr, ar = "__reactEvents$" + tr, or = "__reactListeners$" + tr, sr = "__reactHandles$" + tr, cr = "__reactResources$" + tr, lr = "__reactMarker$" + tr, ur = "__reactLoad$" + tr;
	function dr(e) {
		delete e[nr], delete e[rr], delete e[or], delete e[sr];
	}
	function fr(e) {
		var t;
		if (t = e[nr]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ir] || n[nr]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ax(e); e !== null;) {
					if (n = e[nr]) return n;
					e = ax(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function pr(e) {
		if (e = e[nr] || e[ir]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function mr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function hr(e) {
		var t = e[cr];
		return t ||= e[cr] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function gr(e) {
		e[lr] = !0;
	}
	function _r(e) {
		e[ur] = void 0;
	}
	var vr = /* @__PURE__ */ new Set(), yr = {};
	function br(e, t) {
		xr(e, t), xr(e + "Capture", t);
	}
	function xr(e, t) {
		for (yr[e] = t, e = 0; e < t.length; e++) vr.add(t[e]);
	}
	var Sr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Cr = {}, wr = {};
	function Tr(e) {
		return ht.call(wr, e) ? !0 : ht.call(Cr, e) ? !1 : Sr.test(e) ? wr[e] = !0 : (Cr[e] = !0, !1);
	}
	var j = !1;
	function Er() {
		var e = j;
		return j = !1, e;
	}
	function ei(e, t, n) {
		if (Tr(t)) {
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
	function ti(e, t, n) {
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
	function ni(e, t, n, r) {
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
	function ri(e) {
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
	function ii(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function ai(e, t, n) {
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
	function oi(e) {
		if (!e._valueTracker) {
			var t = ii(e) ? "checked" : "value";
			e._valueTracker = ai(e, t, "" + e[t]);
		}
	}
	function si(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ii(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var ci = /[\n"\\]/g;
	function li(e) {
		return e.replace(ci, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function ui(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + ri(t)) : e.value !== "" + ri(t) && (e.value = "" + ri(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : fi(e, ri(n)) : o === "number" && e.value == t ? fi(e, ri(e.value)) : fi(e, ri(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + ri(s) : e.removeAttribute("name");
	}
	function di(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				oi(e);
				return;
			}
			n = n == null ? "" : "" + ri(n), t = t == null ? n : "" + ri(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), oi(e);
	}
	function fi(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function pi(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + ri(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function mi(e, t, n) {
		t != null && ((t = "" + ri(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + ri(n);
	}
	function hi(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (xe(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = ri(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), oi(e);
	}
	function gi(e, t) {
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
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", j = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (vi(e, a, r), j = !0);
		} else for (var o in t) t.hasOwnProperty(o) && vi(e, o, t[o]);
	}
	function M(e) {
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
	var bi = /* @__PURE__ */ new Map([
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
	]), xi = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Si(e) {
		return xi.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Ci() {}
	var wi = null;
	function Ti(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Ei = null, ea = null;
	function ta(e) {
		var t = pr(e);
		if (t && (e = t.stateNode)) {
			var n = e[rr] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (ui(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + li("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[rr] || null;
								if (!a) throw Error(i(90));
								ui(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && si(r);
					}
					break;
				case "textarea":
					mi(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && pi(e, !!n.multiple, t, !1);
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
			if (na = !1, (Ei !== null || ea !== null) && (l4(), Ei && (t = Ei, e = ea, ea = Ei = null, ta(t), e))) for (t = 0; t < e.length; t++) ta(e[t]);
		}
	}
	function ia(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[rr] || null;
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
	var N = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, aa = !1;
	if (N) try {
		var oa = {};
		Object.defineProperty(oa, "passive", { get: function() {
			aa = !0;
		} }), window.addEventListener("test", oa, oa), window.removeEventListener("test", oa, oa);
	} catch {
		aa = !1;
	}
	var sa = null, ca = null, la = null;
	function ua() {
		if (la) return la;
		var e, t = ca, n = t.length, r, i = "value" in sa ? sa.value : sa.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return la = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function da(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function fa() {
		return !0;
	}
	function P() {
		return !1;
	}
	function pa(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? fa : P, this.isPropagationStopped = P, this;
		}
		return C(t.prototype, {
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
	var ma = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ha = pa(ma), ga = C({}, ma, {
		view: 0,
		detail: 0
	}), _a = pa(ga), va, ya, ba, xa = C({}, ga, {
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
		getModifierState: ao,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ba && (ba && e.type === "mousemove" ? (va = e.screenX - ba.screenX, ya = e.screenY - ba.screenY) : ya = va = 0, ba = e), va);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : ya;
		}
	}), Sa = pa(xa), Ca = pa(C({}, xa, { dataTransfer: 0 })), wa = pa(C({}, ga, { relatedTarget: 0 })), Ta = pa(C({}, ma, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Ea = pa(C({}, ma, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), eo = pa(C({}, ma, { data: 0 })), to = {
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
	}, no = {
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
	function io(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ro[e]) ? !!t[e] : !1;
	}
	function ao() {
		return io;
	}
	var oo = pa(C({}, ga, {
		key: function(e) {
			if (e.key) {
				var t = to[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = da(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? no[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ao,
		charCode: function(e) {
			return e.type === "keypress" ? da(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? da(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), so = pa(C({}, xa, {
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
	})), F = pa(C({}, ma, { submitter: 0 })), co = pa(C({}, ga, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ao
	})), I = pa(C({}, ma, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), lo = pa(C({}, xa, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), uo = pa(C({}, ma, {
		newState: 0,
		oldState: 0,
		source: 0
	})), fo = [
		9,
		13,
		27,
		32
	], po = N && "CompositionEvent" in window, mo = null;
	N && "documentMode" in document && (mo = document.documentMode);
	var ho = N && "TextEvent" in window && !mo, go = N && (!po || mo && 8 < mo && 11 >= mo), _o = " ", vo = !1;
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
		if (xo) return e === "compositionend" || !po && yo(e, t) ? (e = ua(), la = ca = sa = null, xo = !1, e) : null;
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
		Ei ? ea ? ea.push(r) : ea = [r] : Ei = r, t = h6(t, "onChange"), 0 < t.length && (n = new ha("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var es = null, ts = null;
	function ns(e) {
		c6(e, 0);
	}
	function rs(e) {
		if (si(mr(e))) return e;
	}
	function is(e, t) {
		if (e === "change") return t;
	}
	var as = !1;
	if (N) {
		var os;
		if (N) {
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
			Eo(t, ts, e, Ti(e)), ra(ns, t);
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
			if (!ht.call(t, i) || !hs(e[i], t[i])) return !1;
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
	var Cs = N && "documentMode" in document && 11 >= document.documentMode, ws = null, Ts = null, Es = null, ec = !1;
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
		}), Es && gs(Es, r) || (Es = r, r = h6(Ts, "onSelect"), 0 < r.length && (t = new ha("onSelect", "select", null, t, n), e.push({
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
	N && (ac = document.createElement("div").style, "AnimationEvent" in window || (delete rc.animationend.animation, delete rc.animationiteration.animation, delete rc.animationstart.animation), "TransitionEvent" in window || delete rc.transitionend.transition);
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
		mc.set(e, t), br(t, [e]);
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
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - on(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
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
		else if (typeof r == "string") s = r5(e, n, et.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case fe: return e = ol(31, n, t, a), e.elementType = fe, e.lanes = o, e;
			case ie: return dl(n.children, a, o, t);
			case ae:
				s = 8, a |= 24;
				break;
			case E: return e = ol(12, n, t, a | 2), e.elementType = E, e.lanes = o, e;
			case D: return e = ol(13, n, t, a), e.elementType = D, e.lanes = o, e;
			case le: return e = ol(19, n, t, a), e.elementType = le, e.lanes = o, e;
			case pe:
			case he: return e = a | 32, e = ol(30, n, t, e), e.elementType = he, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case se:
						s = 10;
						break e;
					case oe:
						s = 9;
						break e;
					case ce:
						s = 11;
						break e;
					case ue:
						s = 14;
						break e;
					case de:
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
	function L(e, t) {
		if (typeof e == "object" && e) {
			var n = hl.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: mt(t)
			}, hl.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: mt(t)
		};
	}
	var gl = [], _l = 0, vl = null, yl = 0, bl = [], xl = 0, R = null, Sl = 1, z = "";
	function B(e, t) {
		gl[_l++] = yl, gl[_l++] = vl, vl = e, yl = t;
	}
	function Cl(e, t, n) {
		bl[xl++] = Sl, bl[xl++] = z, bl[xl++] = R, R = e;
		var r = Sl;
		e = z;
		var i = 32 - on(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - on(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Sl = 1 << 32 - on(t) + i | n << i | r, z = a + e;
		} else Sl = 1 << a | n << i | r, z = e;
	}
	function wl(e) {
		e.return !== null && (B(e, 1), Cl(e, 1, 0));
	}
	function Tl(e) {
		for (; e === vl;) vl = gl[--_l], gl[_l] = null, yl = gl[--_l], gl[_l] = null;
		for (; e === R;) R = bl[--xl], bl[xl] = null, z = bl[--xl], bl[xl] = null, Sl = bl[--xl], bl[xl] = null;
	}
	function El(e, t) {
		bl[xl++] = Sl, bl[xl++] = z, bl[xl++] = R, Sl = t.id, z = t.overflow, R = e;
	}
	var eu = null, V = null, H = !1, tu = null, nu = !1, ru = Error(i(519));
	function iu(e) {
		throw uu(L(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), ru;
	}
	function au(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[nr] = e, t[rr] = r, n) {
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
				Q("invalid", t), di(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), hi(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || x6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = Ci), t = !0) : t = !1, t || iu(e, !0);
	}
	function ou(e) {
		for (eu = e.return; eu;) switch (eu.tag) {
			case 5:
			case 31:
			case 13:
				nu = !1;
				return;
			case 27:
			case 3:
				nu = !0;
				return;
			default: eu = eu.return;
		}
	}
	function su(e) {
		if (e !== eu) return !1;
		if (!H) return ou(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || sb(e.type, e.memoizedProps)), n = !n), n && V && iu(e), ou(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = ix(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			V = ix(e);
		} else t === 27 ? (t = V, hb(e.type) ? (e = rx, rx = null, V = e) : V = t) : V = eu ? nx(e.stateNode.nextSibling) : null;
		return !0;
	}
	function cu() {
		V = eu = null, H = !1;
	}
	function lu() {
		var e = tu;
		return e !== null && (l2 === null ? l2 = e : l2.push.apply(l2, e), tu = null), e;
	}
	function uu(e) {
		tu === null ? tu = [e] : tu.push(e);
	}
	var du = Te(null), fu = null, pu = null;
	function mu(e, t, n) {
		A(du, t._currentValue), t._currentValue = n;
	}
	function hu(e) {
		e._currentValue = du.current, Ee(du);
	}
	function gu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function _u(e, t, n, r) {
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
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), gu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), gu(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), gu(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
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
	function vu(e, t, n, r) {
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
			} else if (a === rt.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [_5] : e.push(_5));
			}
			a = a.return;
		}
		return e !== null && _u(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function yu(e) {
		for (e = e.firstContext; e !== null;) {
			if (!hs(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function bu(e) {
		fu = e, pu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function xu(e) {
		return Cu(fu, e);
	}
	function Su(e, t) {
		return fu === null && bu(e), Cu(e, t);
	}
	function Cu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, pu === null) {
			if (e === null) throw Error(i(308));
			pu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else pu = pu.next = t;
		return n;
	}
	var wu = typeof AbortController < "u" ? AbortController : function() {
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
	}, Tu = t.unstable_scheduleCallback, Eu = t.unstable_NormalPriority, ed = {
		$$typeof: se,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function td() {
		return {
			controller: new wu(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function nd(e) {
		e.refCount--, e.refCount === 0 && Tu(Eu, function() {
			e.controller.abort();
		});
	}
	function rd(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var id = null, ad = null, od = 0, sd = 0, cd = null;
	function ld(e, t) {
		if (ad === null) {
			var n = ad = [];
			od = 0, sd = t6(), cd = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return od++, t.then(ud, ud), t;
	}
	function ud() {
		if (--od === 0 && (id = null, ad !== null)) {
			cd !== null && (cd.status = "fulfilled");
			var e = ad;
			ad = null, sd = 0, cd = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function dd(e, t) {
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
	var fd = O.S;
	O.S = function(e, t) {
		if (f2 = bt(), typeof t == "object" && t && typeof t.then == "function" && ld(e, t), id !== null) for (var n = h3; n !== null;) rd(n, id), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = h3; r !== null;) rd(r, n), r = r.next;
			if (sd !== 0) {
				(r = id) === null && (r = id = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		fd !== null && fd(e, t);
	};
	var pd = Te(null);
	function md() {
		var e = pd.current;
		return e === null ? q.pooledCache : e;
	}
	function hd(e, t) {
		t === null ? A(pd, pd.current) : A(pd, t.pool);
	}
	function gd() {
		var e = md();
		return e === null ? null : {
			parent: ed._currentValue,
			pool: e
		};
	}
	var _d = Error(i(460)), vd = Error(i(474)), yd = Error(i(542)), bd = { then: function() {} };
	function xd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function Sd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(Ci, Ci), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ed(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(Ci, Ci);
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
					case "rejected": throw e = t.reason, Ed(e), e;
				}
				throw wd = t, _d;
		}
	}
	function Cd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (wd = e, _d) : e;
		}
	}
	var wd = null;
	function Td() {
		if (wd === null) throw Error(i(459));
		var e = wd;
		return wd = null, e;
	}
	function Ed(e) {
		if (e === _d || e === yd) throw Error(i(483));
	}
	var ef = null, tf = 0;
	function nf(e) {
		var t = tf;
		return tf += 1, ef === null && (ef = []), Sd(ef, e, t);
	}
	function rf(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function af(e, t) {
		throw t.$$typeof === w ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function of(e) {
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
			return i === ie ? (e = d(e, t, n.props.children, r, n.key), rf(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === de && Cd(i) === t.type) ? (t = a(t, n.props), rf(t, n), t.return = e, t) : (t = ul(n.type, n.key, n.props, null, e.mode, r), rf(t, n), t.return = e, t);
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
					case T: return n = ul(t.type, t.key, t.props, null, e.mode, n), rf(n, t), n.return = e, n;
					case re: return t = ml(t, e.mode, n), t.return = e, t;
					case de: return t = Cd(t), f(e, t, n);
				}
				if (xe(t) || ve(t)) return t = dl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, nf(t), n);
				if (t.$$typeof === se) return f(e, Su(e, t), n);
				af(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case T: return n.key === i ? l(e, t, n, r) : null;
					case re: return n.key === i ? u(e, t, n, r) : null;
					case de: return n = Cd(n), p(e, t, n, r);
				}
				if (xe(n) || ve(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, nf(n), r);
				if (n.$$typeof === se) return p(e, t, Su(e, n), r);
				af(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case T: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case re: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case de: return r = Cd(r), m(e, t, n, r, i);
				}
				if (xe(r) || ve(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, nf(r), i);
				if (r.$$typeof === se) return m(e, t, n, Su(t, r), i);
				af(t, r);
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
			if (h === s.length) return n(i, d), H && B(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return H && B(i, h), l;
			}
			for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), H && B(i, h), l;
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
			if (v.done) return n(a, h), H && B(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return H && B(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), H && B(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === ie && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case T:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if ((l = o.type) === ie) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), rf(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === de && Cd(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), rf(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === ie ? (c = dl(o.props.children, e.mode, c, o.key), rf(c, o), c.return = e, e = c) : (c = ul(o.type, o.key, o.props, null, e.mode, c), rf(c, o), c.return = e, e = c);
						}
						return s(e);
					case re:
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
					case de: return o = Cd(o), _(e, r, o, c);
				}
				if (xe(o)) return h(e, r, o, c);
				if (ve(o)) {
					if (typeof (l = ve(o)) != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, nf(o), c);
				if (o.$$typeof === se) return _(e, r, Su(e, o), c);
				af(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = fl(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				tf = 0;
				var i = _(e, t, n, r);
				return ef = null, i;
			} catch (t) {
				if (t === _d || t === yd) throw t;
				var a = ol(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var sf = of(!0), cf = of(!1), lf = !1;
	function uf(e) {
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
	function df(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function ff(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function pf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = rl(e), nl(e, null, n), t;
		}
		return Ec(e, r, t, n), rl(e);
	}
	function mf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Sn(e, n);
		}
	}
	function hf(e, t) {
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
	var gf = !1;
	function _f() {
		if (gf) {
			var e = cd;
			if (e !== null) throw e;
		}
	}
	function vf(e, t, n, r) {
		gf = !1;
		var i = e.updateQueue;
		lf = !1;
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
					f !== 0 && f === sd && (gf = !0), u !== null && (u = u.next = {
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
								d = C({}, d, f);
								break e;
							case 2: lf = !0;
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
	function yf(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function bf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) yf(n[e], t);
	}
	var xf = Te(null), Sf = Te(0);
	function Cf(e, t) {
		e = t2, A(Sf, e), A(xf, t), t2 = e | t.baseLanes;
	}
	function wf() {
		A(Sf, t2), A(xf, xf.current);
	}
	function Tf() {
		t2 = Sf.current, Ee(xf), Ee(Sf);
	}
	var Ef = Te(null), ep = null;
	function tp(e) {
		var t = e.alternate;
		A(op, op.current & 1), A(Ef, e), ep === null && (t === null || xf.current !== null || t.memoizedState !== null) && (ep = e);
	}
	function np(e) {
		A(op, op.current), A(Ef, e), ep === null && (ep = e);
	}
	function rp(e) {
		e.tag === 22 ? (A(op, op.current), A(Ef, e), ep === null && (ep = e)) : ip();
	}
	function ip() {
		A(op, op.current), A(Ef, Ef.current);
	}
	function ap(e) {
		Ee(Ef), ep === e && (ep = null), Ee(op);
	}
	var op = Te(0);
	function sp(e, t) {
		A(Ef, Ef.current), A(op, t);
	}
	function cp(e) {
		Ee(op), Ee(Ef), ep === e && (ep = null);
	}
	function lp(e) {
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
	var up = 0, U = null, W = null, dp = null, fp = !1, pp = !1, mp = !1, hp = 0, gp = 0, _p = null, vp = 0;
	function yp() {
		throw Error(i(321));
	}
	function bp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!hs(e[n], t[n])) return !1;
		return !0;
	}
	function xp(e, t, n, r, i, a) {
		return up = a, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, O.H = e === null || e.memoizedState === null ? dg : fg, mp = !1, a = n(r, i), mp = !1, pp && (a = Cp(t, n, r, i)), Sp(e), a;
	}
	function Sp(e) {
		O.H = ug;
		var t = W !== null && W.next !== null;
		if (up = 0, dp = W = U = null, fp = !1, gp = 0, _p = null, t) throw Error(i(300));
		e === null || n_ || (e = e.dependencies) !== null && yu(e) && (n_ = !0);
	}
	function Cp(e, t, n, r) {
		U = e;
		var a = 0;
		do {
			if (pp && (_p = null), gp = 0, pp = !1, 25 <= a) throw Error(i(301));
			if (a += 1, dp = W = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			O.H = pg, o = t(n, r);
		} while (pp);
		return o;
	}
	function wp() {
		var e = O.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? im(t) : t, e = e.useState()[0], (W === null ? null : W.memoizedState) !== e && (U.flags |= 1024), t;
	}
	function Tp() {
		var e = hp !== 0;
		return hp = 0, e;
	}
	function Ep(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function em(e) {
		if (fp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			fp = !1;
		}
		up = 0, dp = W = U = null, pp = !1, gp = hp = 0, _p = null;
	}
	function tm() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return dp === null ? U.memoizedState = dp = e : dp = dp.next = e, dp;
	}
	function nm() {
		if (W === null) {
			var e = U.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = W.next;
		var t = dp === null ? U.memoizedState : dp.next;
		if (t !== null) dp = t, W = e;
		else {
			if (e === null) throw U.alternate === null ? Error(i(467)) : Error(i(310));
			W = e, e = {
				memoizedState: W.memoizedState,
				baseState: W.baseState,
				baseQueue: W.baseQueue,
				queue: W.queue,
				next: null
			}, dp === null ? U.memoizedState = dp = e : dp = dp.next = e;
		}
		return dp;
	}
	function rm() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function im(e) {
		var t = gp;
		return gp += 1, _p === null && (_p = []), e = Sd(_p, e, t), t = U, (dp === null ? t.memoizedState : dp.next) === null && (t = t.alternate, O.H = t === null || t.memoizedState === null ? dg : fg), e;
	}
	function am(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return im(e);
			if (e.$$typeof === ge) return;
			if (e.$$typeof === se) return xu(e);
		}
		throw Error(i(438, String(e)));
	}
	function om(e) {
		var t = null, n = U.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = U.alternate;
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
		}, n === null && (n = rm(), U.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = me;
		return t.index++, n;
	}
	function sm(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function cm(e) {
		return lm(nm(), W, e);
	}
	function lm(e, t, n) {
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
				if (f === u.lane ? (up & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === sd && (d = !0);
					else if ((up & p) === p) {
						u = u.next, p === sd && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, U.lanes |= p, r2 |= p;
					f = u.action, mp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, U.lanes |= f, r2 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !hs(o, e.memoizedState) && (n_ = !0, d && (n = cd) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function um(e) {
		var t = nm(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			hs(o, t.memoizedState) || (n_ = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function dm(e, t, n) {
		var r = U, a = nm(), o = H;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !hs((W || a).memoizedState, n);
		if (s && (a.memoizedState = n, n_ = !0), a = a.queue, lh(mm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || dp !== null && !!(dp.memoizedState.tag & 1), ih(e ? 9 : 8, { destroy: void 0 }, pm.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(i(349));
			o || up & 127 || fm(r, t, n);
		}
		return n;
	}
	function fm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = U.updateQueue) === null ? (t = rm(), U.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function pm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, hm(t) && gm(e);
	}
	function mm(e, t, n) {
		return n(function() {
			hm(t) && gm(e);
		});
	}
	function hm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !hs(e, n);
		} catch {
			return !0;
		}
	}
	function gm(e) {
		var t = tl(e, 2);
		t !== null && i4(t, e, 2);
	}
	function _m(e) {
		var t = tm();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), mp) {
				an(!0);
				try {
					n();
				} finally {
					an(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: sm,
			lastRenderedState: e
		}, t;
	}
	function vm(e, t, n, r) {
		return e.baseState = n, lm(e, W, typeof r == "function" ? r : sm);
	}
	function ym(e, t, n, r, a) {
		if (sg(e)) throw Error(i(485));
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
			O.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, bm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function bm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = O.T, o = {};
			o.types = a === null ? null : a.types, O.T = o;
			try {
				var s = n(i, r), c = O.S;
				c !== null && c(o, s), xm(e, t, s);
			} catch (n) {
				Cm(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), O.T = a;
			}
		} else try {
			a = n(i, r), xm(e, t, a);
		} catch (n) {
			Cm(e, t, n);
		}
	}
	function xm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Sm(e, t, n);
		}, function(n) {
			return Cm(e, t, n);
		}) : Sm(e, t, n);
	}
	function Sm(e, t, n) {
		t.status = "fulfilled", t.value = n, wm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, bm(e, n)));
	}
	function Cm(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, wm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function wm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Tm(e, t) {
		return t;
	}
	function Em(e, t) {
		if (H) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = U;
					if (H) {
						if (V) {
							t: {
								for (var i = V, a = nu; i.nodeType !== 8;) if (!a || (i = nx(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								V = nx(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						iu(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = tm(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Tm,
			lastRenderedState: t
		}, n.queue = r, n = ig.bind(null, U, r), r.dispatch = n, r = _m(!1), a = og.bind(null, U, !1, r.queue), r = tm(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ym.bind(null, U, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function eh(e) {
		return th(nm(), W, e);
	}
	function th(e, t, n) {
		if (t = lm(e, t, Tm)[0], e = cm(sm)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = im(t);
		} catch (e) {
			throw e === _d ? yd : e;
		}
		else r = t;
		t = nm();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (U.flags |= 2048, ih(9, { destroy: void 0 }, nh.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function nh(e, t) {
		e.action = t;
	}
	function rh(e) {
		var t = nm(), n = W;
		if (n !== null) return th(t, n, e);
		nm(), t = t.memoizedState, n = nm();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ih(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = U.updateQueue) === null && (t = rm(), U.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ah() {
		return nm().memoizedState;
	}
	function oh(e, t, n, r) {
		var i = tm();
		U.flags |= e, i.memoizedState = ih(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function sh(e, t, n, r) {
		var i = nm();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		W !== null && r !== null && bp(r, W.memoizedState.deps) ? i.memoizedState = ih(t, a, n, r) : (U.flags |= e, i.memoizedState = ih(1 | t, a, n, r));
	}
	function ch(e, t) {
		oh(8390656, 8, e, t);
	}
	function lh(e, t) {
		sh(2048, 8, e, t);
	}
	function uh(e) {
		U.flags |= 4;
		var t = U.updateQueue;
		if (t === null) t = rm(), U.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function dh(e) {
		var t = nm().memoizedState;
		return uh({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function fh(e, t) {
		return sh(4, 2, e, t);
	}
	function ph(e, t) {
		return sh(4, 4, e, t);
	}
	function mh(e, t) {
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
	function hh(e, t, n) {
		n = n == null ? null : n.concat([e]), sh(4, 4, mh.bind(null, t, e), n);
	}
	function gh() {}
	function _h(e, t) {
		var n = nm();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && bp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function vh(e, t) {
		var n = nm();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && bp(t, r[1])) return r[0];
		if (r = e(), mp) {
			an(!0);
			try {
				e();
			} finally {
				an(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function yh(e, t, n) {
		return n === void 0 || up & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = n4(), U.lanes |= e, r2 |= e, n);
	}
	function bh(e, t, n, r) {
		return hs(n, t) ? n : xf.current === null ? !(up & 106) || up & 0x40000000 && !(Y & 261930) ? (n_ = !0, e.memoizedState = n) : (e = n4(), U.lanes |= e, r2 |= e, t) : (e = yh(e, n, r), hs(e, t) || (n_ = !0), e);
	}
	function xh(e, t, n, r, i) {
		var a = k.p;
		k.p = a !== 0 && 8 > a ? a : 8;
		var o = O.T, s = {};
		s.types = o === null ? null : o.types, O.T = s, og(e, !1, t, n);
		try {
			var c = i(), l = O.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? ag(e, t, dd(c, r), t4(e)) : ag(e, t, r, t4(e));
		} catch (n) {
			ag(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, t4());
		} finally {
			k.p = a, o !== null && s.types !== null && (o.types = s.types), O.T = o;
		}
	}
	function Sh() {}
	function Ch(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		xh(e, wh(e).queue, t, Se, n === null ? Sh : function() {
			return Th(e), n(r);
		});
	}
	function wh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Se,
			baseState: Se,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: sm,
				lastRenderedState: Se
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
				lastRenderedReducer: sm,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function Th(e) {
		var t = wh(e);
		t.next === null && (t = e.alternate.memoizedState), ag(e, t.next.queue, {}, t4());
	}
	function Eh() {
		return xu(_5);
	}
	function eg() {
		return nm().memoizedState;
	}
	function tg() {
		return nm().memoizedState;
	}
	function ng(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = t4();
					e = ff(n);
					var r = pf(t, e, n);
					r !== null && (i4(r, t, n), mf(r, t, n)), t = { cache: td() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function rg(e, t, n) {
		var r = t4();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, sg(e) ? cg(t, n) : (n = el(e, t, n, r)) !== null && (i4(n, e, r), lg(n, t, r));
	}
	function ig(e, t, n) {
		ag(e, t, n, t4());
	}
	function ag(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (sg(e)) cg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, hs(s, o)) return Ec(e, t, i, 0), q === null && Tc(), !1;
			} catch {}
			if ((n = el(e, t, i, r)) !== null) return i4(n, e, r), lg(n, t, r), !0;
		}
		return !1;
	}
	function og(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: t6(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, sg(e)) {
			if (t) throw Error(i(479));
		} else (t = el(e, n, r, 2)) !== null && i4(t, e, 2);
	}
	function sg(e) {
		var t = e.alternate;
		return e === U || t !== null && t === U;
	}
	function cg(e, t) {
		pp = fp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function lg(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Sn(e, n);
		}
	}
	var ug = {
		readContext: xu,
		use: am,
		useCallback: yp,
		useContext: yp,
		useEffect: yp,
		useImperativeHandle: yp,
		useLayoutEffect: yp,
		useInsertionEffect: yp,
		useMemo: yp,
		useReducer: yp,
		useRef: yp,
		useState: yp,
		useDebugValue: yp,
		useDeferredValue: yp,
		useTransition: yp,
		useSyncExternalStore: yp,
		useId: yp,
		useHostTransitionStatus: yp,
		useFormState: yp,
		useActionState: yp,
		useOptimistic: yp,
		useMemoCache: yp,
		useCacheRefresh: yp,
		useEffectEvent: yp
	}, dg = {
		readContext: xu,
		use: am,
		useCallback: function(e, t) {
			return tm().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: xu,
		useEffect: ch,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), oh(4194308, 4, mh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return oh(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			oh(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = tm();
			t = t === void 0 ? null : t;
			var r = e();
			if (mp) {
				an(!0);
				try {
					e();
				} finally {
					an(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = tm();
			if (n !== void 0) {
				var i = n(t);
				if (mp) {
					an(!0);
					try {
						n(t);
					} finally {
						an(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = rg.bind(null, U, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = tm();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = _m(e);
			var t = e.queue, n = ig.bind(null, U, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: gh,
		useDeferredValue: function(e, t) {
			return yh(tm(), e, t);
		},
		useTransition: function() {
			var e = _m(!1);
			return e = xh.bind(null, U, e.queue, !0, !1), tm().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = U, a = tm();
			if (H) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(i(349));
				Y & 127 || fm(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ch(mm.bind(null, r, o, e), [e]), r.flags |= 2048, ih(9, { destroy: void 0 }, pm.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = tm(), t = q.identifierPrefix;
			if (H) {
				var n = z, r = Sl;
				n = (r & ~(1 << 32 - on(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = hp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = vp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Eh,
		useFormState: Em,
		useActionState: Em,
		useOptimistic: function(e) {
			var t = tm();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = og.bind(null, U, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: om,
		useCacheRefresh: function() {
			return tm().memoizedState = ng.bind(null, U);
		},
		useEffectEvent: function(e) {
			var t = tm(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, fg = {
		readContext: xu,
		use: am,
		useCallback: _h,
		useContext: xu,
		useEffect: lh,
		useImperativeHandle: hh,
		useInsertionEffect: fh,
		useLayoutEffect: ph,
		useMemo: vh,
		useReducer: cm,
		useRef: ah,
		useState: function() {
			return cm(sm);
		},
		useDebugValue: gh,
		useDeferredValue: function(e, t) {
			return bh(nm(), W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = cm(sm)[0], t = nm().memoizedState;
			return [typeof e == "boolean" ? e : im(e), t];
		},
		useSyncExternalStore: dm,
		useId: eg,
		useHostTransitionStatus: Eh,
		useFormState: eh,
		useActionState: eh,
		useOptimistic: function(e, t) {
			return vm(nm(), W, e, t);
		},
		useMemoCache: om,
		useCacheRefresh: tg,
		useEffectEvent: dh
	}, pg = {
		readContext: xu,
		use: am,
		useCallback: _h,
		useContext: xu,
		useEffect: lh,
		useImperativeHandle: hh,
		useInsertionEffect: fh,
		useLayoutEffect: ph,
		useMemo: vh,
		useReducer: um,
		useRef: ah,
		useState: function() {
			return um(sm);
		},
		useDebugValue: gh,
		useDeferredValue: function(e, t) {
			var n = nm();
			return W === null ? yh(n, e, t) : bh(n, W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = um(sm)[0], t = nm().memoizedState;
			return [typeof e == "boolean" ? e : im(e), t];
		},
		useSyncExternalStore: dm,
		useId: eg,
		useHostTransitionStatus: Eh,
		useFormState: rh,
		useActionState: rh,
		useOptimistic: function(e, t) {
			var n = nm();
			return W === null ? (n.baseState = e, [e, n.queue.dispatch]) : vm(n, W, e, t);
		},
		useMemoCache: om,
		useCacheRefresh: tg,
		useEffectEvent: dh
	};
	function mg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : C({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var hg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = t4(), i = ff(r);
			i.payload = t, n != null && (i.callback = n), (t = pf(e, i, r)) !== null && (i4(t, e, r), mf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = t4(), i = ff(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = pf(e, i, r)) !== null && (i4(t, e, r), mf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = t4(), r = ff(n);
			r.tag = 2, t != null && (r.callback = t), (t = pf(e, r, n)) !== null && (i4(t, e, n), mf(t, e, n));
		}
	};
	function gg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !gs(n, r) || !gs(i, a) : !0;
	}
	function _g(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && hg.enqueueReplaceState(t, t.state, null);
	}
	function vg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = C({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function yg(e) {
		xc(e);
	}
	function bg(e) {
		console.error(e);
	}
	function xg(e) {
		xc(e);
	}
	function Sg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Cg(e, t, n) {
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
	function wg(e, t, n) {
		return n = ff(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Sg(e, t);
		}, n;
	}
	function Tg(e) {
		return e = ff(e), e.tag = 3, e;
	}
	function Eg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Cg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Cg(t, n, r), typeof i != "function" && (h2 === null ? h2 = /* @__PURE__ */ new Set([this]) : h2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function e_(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && vu(t, n, a, !0), (n = Ef.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return ep === null ? g4() : n.alternate === null && n2 === 0 && (n2 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === bd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), u3(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === bd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), u3(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return u3(e, r, a), g4(), !1;
		}
		if (H) return (t = Ef.current) === null ? (r !== ru && (t = Error(i(423), { cause: r }), uu(L(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = L(r, n), a = wg(e.stateNode, r, a), hf(e, a), n2 !== 4 && (n2 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== ru && (e = Error(i(422), { cause: r }), uu(L(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = L(o, n), c2 === null ? c2 = [o] : c2.push(o), n2 !== 4 && (n2 = 2), t === null) return !0;
		r = L(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = wg(n.stateNode, r, e), hf(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (h2 === null || !h2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Tg(a), Eg(a, e, n, r), hf(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var t_ = Error(i(461)), n_ = !1;
	function r_(e, t, n, r) {
		t.child = e === null ? cf(t, null, n, r) : sf(t, e.child, n, r);
	}
	function i_(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return bu(t), r = xp(e, t, n, o, a, i), s = Tp(), e !== null && !n_ ? (Ep(e, t, i), a1(e, t, i)) : (H && s && wl(t), t.flags |= 1, r_(e, t, r, i), t.child);
	}
	function a_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !sl(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, o_(e, t, a, r, i)) : (e = ul(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !o1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? gs : n, n(o, r) && e.ref === t.ref) return a1(e, t, i);
		}
		return t.flags |= 1, e = cl(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function o_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (gs(a, r) && e.ref === t.ref) {
				if (n_ = !1, t.pendingProps = r = a, o1(e, i)) e.flags & 131072 && (n_ = !0);
				else return t.lanes = e.lanes, a1(e, t, i);
			}
		}
		return m_(e, t, n, r, i);
	}
	function s_(e, t, n, r) {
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
				return l_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && hd(t, a === null ? null : a.cachePool), a === null ? wf() : Cf(t, a), rp(t);
			else return r = t.lanes = 536870912, l_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && hd(t, null), wf(), ip()) : (hd(t, a.cachePool), Cf(t, a), ip(), t.memoizedState = null);
		return r_(e, t, i, n), t.child;
	}
	function c_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function l_(e, t, n, r, i) {
		var a = md();
		return a = a === null ? null : {
			parent: ed._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && hd(t, null), wf(), rp(t), e !== null && vu(e, t, r, !0), t.childLanes = i, null;
	}
	function u_(e, t) {
		return t = C_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function d_(e, t, n) {
		return sf(t, e.child, null, n), e = u_(t, t.pendingProps), e.flags |= 2, ap(t), t.memoizedState = null, e;
	}
	function f_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = u_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, c_(null, e);
				if (np(t), (e = V) ? (e = T8(e, nu), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: R === null ? null : {
						id: Sl,
						overflow: z
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = pl(e), n.return = t, t.child = n, eu = t, V = null)) : e = null, e === null) throw iu(t);
				return t.lanes = 536870912, null;
			}
			return u_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (np(t), a) {
				if (t.flags & 256) t.flags &= -257, t = d_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (n_ || vu(e, t, n, !1), a = (n & e.childLanes) !== 0, n_ || a) {
				if (xf.current === null) {
					if ((r = q) !== null && (s = Cn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, tl(e, s), i4(r, e, s), t_;
					g4();
				}
				t = d_(e, t, n);
			} else e = o.treeContext, V = nx(s.nextSibling), eu = t, H = !0, tu = null, nu = !1, e !== null && El(t, e), t = u_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = cl(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function p_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function m_(e, t, n, r, i) {
		return bu(t), n = xp(e, t, n, r, void 0, i), r = Tp(), e !== null && !n_ ? (Ep(e, t, i), a1(e, t, i)) : (H && r && wl(t), t.flags |= 1, r_(e, t, n, i), t.child);
	}
	function h_(e, t, n, r, i, a) {
		return bu(t), t.updateQueue = null, n = Cp(t, r, n, i), Sp(e), r = Tp(), e !== null && !n_ ? (Ep(e, t, a), a1(e, t, a)) : (H && r && wl(t), t.flags |= 1, r_(e, t, n, a), t.child);
	}
	function g_(e, t, n, r, i) {
		if (bu(t), t.stateNode === null) {
			var a = il, o = n.contextType;
			typeof o == "object" && o && (a = xu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = hg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, uf(t), o = n.contextType, a.context = typeof o == "object" && o ? xu(o) : il, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (mg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && hg.enqueueReplaceState(a, a.state, null), vf(t, r, a, i), _f(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = vg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = il, typeof u == "object" && u && (o = xu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && _g(t, a, r, o), lf = !1;
			var f = t.memoizedState;
			a.state = f, vf(t, r, a, i), _f(), l = t.memoizedState, s || f !== l || lf ? (typeof d == "function" && (mg(t, n, d, r), l = t.memoizedState), (c = lf || gg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, df(e, t), o = t.memoizedProps, u = vg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = il, typeof l == "object" && l && (c = xu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && _g(t, a, r, c), lf = !1, f = t.memoizedState, a.state = f, vf(t, r, a, i), _f();
			var p = t.memoizedState;
			o !== d || f !== p || lf || e !== null && e.dependencies !== null && yu(e.dependencies) ? (typeof s == "function" && (mg(t, n, s, r), p = t.memoizedState), (u = lf || gg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && yu(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, p_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = sf(t, e.child, null, i), t.child = sf(t, null, n, i)) : r_(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = a1(e, t, i), e;
	}
	function __(e, t, n, r) {
		return cu(), t.flags |= 256, r_(e, t, n, r), t.child;
	}
	var v_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function y_(e) {
		return {
			baseLanes: e,
			cachePool: gd()
		};
	}
	function b_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= o2), e;
	}
	function x_(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(op.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (H) {
				if (i ? tp(t) : ip(), (e = V) ? (e = T8(e, nu), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: R === null ? null : {
						id: Sl,
						overflow: z
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = pl(e), n.return = t, t.child = n, eu = t, V = null)) : e = null, e === null) throw iu(t);
				return t.lanes = ex(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (ip(), i = t.mode, a = C_({
				mode: "hidden",
				children: a
			}, i), r = dl(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = y_(n), r.childLanes = b_(e, o, n), t.memoizedState = v_, c_(null, r)) : (tp(t), S_(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return T_(e, t, a, o, r, c, s, n);
		}
		return i ? (ip(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = cl(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = dl(i, a, n, null), i.flags |= 2) : i = cl(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, c_(null, r), r = t.child, (i = e.child.memoizedState) === null ? i = y_(n) : ((a = i.cachePool) === null ? a = gd() : (s = ed._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = b_(e, o, n), t.memoizedState = v_, c_(e.child, r)) : (tp(t), n = e.child, e = n.sibling, n = cl(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((o = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function S_(e, t) {
		return t = C_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function C_(e, t) {
		return e = ol(22, e, null, t), e.lanes = 0, e;
	}
	function w_(e, t, n) {
		return sf(t, e.child, null, n), e = S_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function T_(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (tp(t), t.flags &= -257, w_(e, t, c)) : t.memoizedState === null ? (ip(), o = a.fallback, s = t.mode, a = C_({
			mode: "visible",
			children: a.children
		}, s), o = dl(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, sf(t, e.child, null, c), a = t.child, a.memoizedState = y_(c), a.childLanes = b_(e, r, c), t.memoizedState = v_, c_(null, a)) : (ip(), t.child = e.child, t.flags |= 128, null);
		if (tp(t), ex(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
			return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, uu({
				value: a,
				source: null,
				stack: null
			})), w_(e, t, c);
		}
		if (n_ || vu(e, t, c, !1), r = (c & e.childLanes) !== 0, n_ || r) {
			if (xf.current !== null) return w_(e, t, c);
			if ((r = q) !== null && (a = Cn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, tl(e, a), i4(r, e, a), t_;
			return E8(o) || g4(), w_(e, t, c);
		}
		return E8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, V = nx(o.nextSibling), eu = t, H = !0, tu = null, nu = !1, e !== null && El(t, e), t = S_(t, a.children), t.flags |= 0x8001000, t);
	}
	function E_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), gu(e.return, t, n);
	}
	function e1(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && lp(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function t1(e, t, n, r, i, a) {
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
	function n1(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function r1(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = op.current;
		if (t.flags & 128) return sp(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, sp(t, o), i === "backwards" && e !== null ? (n1(e), r_(e, t, r, n), n1(e)) : r_(e, t, r, n), r = H ? yl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && E_(e, n, t);
			else if (e.tag === 19) E_(e, n, t);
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
				(n = e1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, n1(t)), t1(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && lp(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				t1(t, !0, n, null, a, r);
				break;
			case "together":
				t1(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = e1(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), t1(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function i1(e, t, n) {
		var r = t.pendingProps;
		return mu(t, t.type, r.value), r_(e, t, r.children, n), t.child;
	}
	function a1(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), r2 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (vu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = cl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = cl(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function o1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && yu(e));
	}
	function s1(e, t, n) {
		switch (t.tag) {
			case 3:
				it(t, t.stateNode.containerInfo), mu(t, ed, e.memoizedState.cache), cu();
				break;
			case 27:
			case 5:
				ot(t);
				break;
			case 4:
				it(t, t.stateNode.containerInfo);
				break;
			case 10:
				mu(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, np(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return tp(t), t.flags |= 128, null;
					r = vu(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? x_(e, t, n) : (tp(t), (e = a1(e, t, n)) === null ? null : e.sibling);
				}
				tp(t);
				break;
			case 19:
				if (t.flags & 128) return r1(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (vu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return r1(e, t, n);
					t.flags |= 128;
				}
				if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), sp(t, op.current), r) break;
				return null;
			case 22: return t.lanes = 0, s_(e, t, n, t.pendingProps);
			case 24: mu(t, ed, e.memoizedState.cache);
		}
		return a1(e, t, n);
	}
	function c1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) n_ = !0;
			else {
				if (!o1(e, n) && !(t.flags & 128)) return n_ = !1, s1(e, t, n);
				n_ = !!(e.flags & 131072);
			}
		} else n_ = !1, H && t.flags & 1048576 && Cl(t, yl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = Cd(t.elementType), t.type = e, typeof e == "function") sl(e) ? (r = vg(e, r), t.tag = 1, t = g_(null, t, e, r, n)) : (t.tag = 0, t = m_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ce) {
								t.tag = 11, t = i_(null, t, e, r, n);
								break e;
							}
							if (a === ue) {
								t.tag = 14, t = a_(null, t, e, r, n);
								break e;
							}
							if (a === se) {
								t.tag = 10, t.type = e, t = i1(null, t, n);
								break e;
							}
						}
						throw t = be(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return m_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = vg(r, t.pendingProps), g_(e, t, r, a, n);
			case 3:
				e: {
					if (it(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, df(e, t), vf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, mu(t, ed, r), r !== o.cache && _u(t, [ed], n, !0), _f(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = __(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = L(Error(i(424)), t), uu(a), t = __(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, V = nx(e.firstChild), eu = t, H = !0, tu = null, nu = !0, n = cf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (cu(), r === a) {
							t = a1(e, t, n);
							break e;
						}
						r_(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return p_(e, t), e === null ? (n = gx(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (t.stateNode = ob(t.type, t.pendingProps, nt.current, t)) : t.memoizedState = gx(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ot(t), e === null && H && (r = t.stateNode = sx(t.type, t.pendingProps, nt.current), eu = t, nu = !0, a = V, hb(t.type) ? (rx = a, V = nx(r.firstChild)) : V = a), r_(e, t, t.pendingProps.children, n), p_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((a = r = V) && ((r = C8(r, t.type, t.pendingProps, nu)) === null ? a = !1 : (t.stateNode = r, eu = t, V = nx(r.firstChild), nu = !1, a = !0)), a || iu(t)), ot(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, sb(a, o) ? r = null : s !== null && sb(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = xp(e, t, wp, null, null, n), _5._currentValue = a), p_(e, t), r_(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = V) && ((n = w8(n, t.pendingProps, nu)) === null ? e = !1 : (t.stateNode = n, eu = t, V = null, e = !0)), e || iu(t)), null;
			case 13: return x_(e, t, n);
			case 4: return it(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = sf(t, null, r, n) : r_(e, t, r, n), t.child;
			case 11: return i_(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, p_(e, t), r_(e, t, r, n), t.child;
			case 8:
			case 12: return r_(e, t, t.pendingProps.children, n), t.child;
			case 10: return i1(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, bu(t), a = xu(a), r = r(a), t.flags |= 1, r_(e, t, r, n), t.child;
			case 14: return a_(e, t, t.type, t.pendingProps, n);
			case 15: return o_(e, t, t.type, t.pendingProps, n);
			case 19: return r1(e, t, n);
			case 31: return f_(e, t, n);
			case 22: return s_(e, t, n, t.pendingProps);
			case 24: return bu(t), r = xu(ed), e === null ? ((a = md()) === null && (a = q, o = td(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, uf(t), mu(t, ed, a)) : ((e.lanes & n) !== 0 && (df(e, t), vf(t, null, null, n), _f()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, mu(t, ed, r), r !== a.cache && _u(t, [ed], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), mu(t, ed, r))), r_(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : H && wl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : p_(e, t), r_(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function l1(e) {
		e.flags |= 4;
	}
	function u1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? i5(t, r) : i5(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (p4()) e.flags |= 8192;
				else throw wd = bd, vd;
			}
		} else e.flags &= -16777217;
	}
	function d1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !a5(t)) {
			if (p4()) e.flags |= 8192;
			else throw wd = bd, vd;
		}
	}
	function f1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : _n(), e.lanes |= t, s2 |= t);
	}
	function p1(e, t) {
		if (!H) switch (e.tailMode) {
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
	function m1(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function h1(e, t, n) {
		var r = t.pendingProps;
		switch (Tl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return m1(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), hu(ed), at(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (su(t) ? l1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, lu())), m1(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (l1(t), o === null ? (m1(t), u1(t, a, null, r, n)) : (m1(t), d1(t, o))) : o ? o === e.memoizedState ? (m1(t), t.flags &= -16777217) : (l1(t), m1(t), d1(t, o)) : ((e = e.memoizedProps) !== r && l1(t), m1(t), u1(t, a, e, r, n)), null;
			case 27:
				if (st(t), n = nt.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && l1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return m1(t), t.subtreeFlags &= -33554433, null;
					}
					e = et.current, su(t) ? au(t, e) : (e = sx(a, r, n), t.stateNode = e, l1(t));
				}
				return m1(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (st(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && l1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return m1(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = et.current, su(t)) au(t, o);
					else {
						var s = rb(nt.current);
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
						o[nr] = t, o[rr] = r;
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
						r && l1(t);
					}
				}
				return m1(t), t.subtreeFlags &= -33554433, u1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && l1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = nt.current, su(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = eu) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[nr] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || x6(e.nodeValue, n))) || iu(t, !0);
					} else e = rb(e).createTextNode(r), e[nr] = t, t.stateNode = e;
				}
				return m1(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = su(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[nr] = t;
						} else cu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						m1(t), e = !1;
					} else n = lu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (ap(t), t) : (ap(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return m1(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = su(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[nr] = t;
						} else cu(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						m1(t), a = !1;
					} else a = lu(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (ap(t), t) : (ap(t), null);
				}
				return ap(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), f1(t, t.updateQueue), m1(t), null);
			case 4: return at(), e === null && d6(t.stateNode.containerInfo), t.flags |= 67108864, m1(t), null;
			case 10: return hu(t.type), m1(t), null;
			case 19:
				if (cp(t), (r = t.memoizedState) === null) return m1(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) p1(r, !1);
					else {
						if (n2 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = lp(e)) !== null) {
								for (t.flags |= 128, p1(r, !1), e = o.updateQueue, t.updateQueue = e, f1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ll(n, e), n = n.sibling;
								return sp(t, op.current & 1 | 2), H && B(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && bt() > p2 && (t.flags |= 128, a = !0, p1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = lp(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, f1(t, e), p1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !H) return m1(t), null;
						} else 2 * bt() - r.renderingStartTime > p2 && n !== 536870912 && (t.flags |= 128, a = !0, p1(r, !1), t.lanes = 4194304);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = bt(), e.sibling = null, o = op.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || H ? sp(t, o) : (n = o, A(Ef, t), A(op, n), ep === null && (ep = t)), H && B(t, r.treeForkCount), e;
				}
				return m1(t), null;
			case 22:
			case 23: return ap(t), Tf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (m1(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : m1(t), (n = t.updateQueue) !== null && f1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Ee(pd), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), hu(ed), m1(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, m1(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function g1(e, t) {
		switch (Tl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return hu(ed), at(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return st(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (ap(t), t.alternate === null) throw Error(i(340));
					cu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (ap(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					cu();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return cp(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return at(), null;
			case 10: return hu(t.type), null;
			case 22:
			case 23: return ap(t), Tf(), e !== null && Ee(pd), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return hu(ed), null;
			default: return null;
		}
	}
	function _1(e, t) {
		switch (Tl(t), t.tag) {
			case 3:
				hu(ed), at();
				break;
			case 26:
			case 27:
			case 5:
				st(t);
				break;
			case 4:
				at();
				break;
			case 31:
				t.memoizedState !== null && ap(t);
				break;
			case 13:
				ap(t);
				break;
			case 19:
				cp(t);
				break;
			case 10:
				hu(t.type);
				break;
			case 22:
			case 23:
				ap(t), Tf(), e !== null && Ee(pd);
				break;
			case 24: hu(ed);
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
				bf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function x1(e, t, n) {
		n.props = vg(e.type, e.memoizedProps), n.state = e.memoizedState;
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
			T6(r, e.type, n, t), r[rr] = t;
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
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = Ci)), w1(e, r), j = !0;
		else if (i !== 4 && (i === 27 && (w1(e, r), r = null, hb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (o0(e, t, n, r), e = e.sibling; e !== null;) o0(e, t, n, r), e = e.sibling;
	}
	function s0(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), w1(e, r), j = !0;
		else if (i !== 4 && (i === 27 && (w1(e, r), r = null, hb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (s0(e, t, n, r), e = e.sibling; e !== null;) s0(e, t, n, r), e = e.sibling;
	}
	function c0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			C6(t, r, n), t[nr] = e, t[rr] = n;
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
							var s = vg(t.type, a);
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
						var i = vg(n.type, t.memoizedProps);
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
						bf(e, t);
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
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, j = !0;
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
		t !== null && (e.alternate = null, gv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && dr(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var _v = null, vv = !1;
	function yv(e, t, n) {
		for (n = n.child; n !== null;) bv(e, t, n), n = n.sibling;
	}
	function bv(e, t, n) {
		if (rn && typeof rn.onCommitFiberUnmount == "function") try {
			rn.onCommitFiberUnmount(nn, n);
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
						(_v.nodeType === 9 ? _v.body : _v.nodeName === "HTML" ? _v.ownerDocument.body : _v).removeChild(n.stateNode), j = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						_v.removeChild(n.stateNode), j = !0;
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
												(!(r = a.getElementsByTagName("title")[0]) || r[lr] || r[nr] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), C6(r, t, n), r[nr] = e, gr(r), t = r;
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
										r[nr] = e, gr(r), t = r;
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
						gi(t, ""), j = !0;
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
						n.nodeValue = t, j = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (j = !1, e5 = null, o = Ev, Ev = fx(t.containerInfo), Tv(t, e, n), Ev = o, ty(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					w7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				rv && (rv = !1, ny(e)), j = !1;
				break;
			case 4:
				a = nv, nv = tv, r = Er(), o = Ev, Ev = fx(e.stateNode.containerInfo), Tv(t, e, n), ty(e), Ev = o, j && sv && (cv = !0), j = r, nv = a;
				break;
			case 12:
				Tv(t, e, n), ty(e);
				break;
			case 31:
				Tv(t, e, n), ty(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
				break;
			case 13:
				Tv(t, e, n), ty(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (d2 = bt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, wv(e, t));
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
				a & 512 && (G || r === null || C1(r, r.return)), a = Er(), o = sv, s = (n & 335544064) === n, c = e.memoizedProps, sv = s && bc(c.default, c.update) !== "none", Tv(t, e, n), ty(e), s && r !== null && j && (e.flags |= 4), sv = o, j = a;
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
						n.flags & 32 && (gi(l, ""), n.flags &= -33), s0(e, a0(e), l, s);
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
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) yf(l[i], c);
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
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && nd(n));
	}
	function ly(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && nd(e));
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
				uy(e, t, n, r), i && lv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && nd(a)));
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
				case 24: nd(n.memoizedState.cache);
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
			var t = xu(ed), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return xu(ed).controller.signal;
		}
	}, Cy = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, wy = null, Ty = !1, Ey = !1, e2 = !1, t2 = 0, n2 = 0, r2 = 0, i2 = 0, a2 = 0, o2 = 0, s2 = 0, c2 = null, l2 = null, u2 = !1, d2 = 0, f2 = 0, p2 = 1e400, m2 = null, h2 = null, g2 = 0, _2 = null, v2 = null, y2 = 0, b2 = 0, x2 = null, S2 = null, C2 = null, w2 = null, T2 = null, E2 = 0, e4 = null;
	function t4() {
		return K & 2 && Y !== 0 ? Y & -Y : O.T === null ? En() : t6();
	}
	function n4() {
		if (o2 === 0) {
			if (!(Y & 536870912) || H) {
				var e = un;
				!((un <<= 1) & 3932160) && (un = 262144), o2 = e;
			} else o2 = 536870912;
		}
		return (e = Ef.current) !== null && (e.flags |= 32), o2;
	}
	function r4(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = e8(vc(e.memoizedProps, n))), w2 === null && (w2 = []), w2.push(t.bind(null, r));
		}
	}
	function i4(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (d4(e, 0), c4(e, Y, o2, !1)), yn(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (i2 |= n), n2 === 4 && c4(e, Y, o2, !1)), x3(e));
	}
	function a4(e, t, n) {
		if (K & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || mn(e, t), a = r ? y4(e, t) : _4(e, t, !0), o = r;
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
					if ((t & 62914560) === t && (a = d2 + 300 - bt(), 10 < a)) {
						if (c4(r, t, o2, !Ty), pn(r, 0, !0) !== 0) break e;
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
			unsuspend: Ci
		}, u0 = null, gy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = f5.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? d2 - bt() : (a & 4194048) === a ? f2 - bt() : 0, (m = u5(d, m)) !== null) ? (y2 = a, e.cancelPendingCommit = m(E4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), c4(e, a, o, !l)) : E4(e, t, a, n, r, i, o, s, c, l, u, d);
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
		t = hn(e, t), t &= ~a2, t &= ~i2, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - on(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && xn(e, n, t);
	}
	function l4() {
		return K & 6 ? !0 : (S3(0, !1), !1);
	}
	function u4() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, pu = fu = null, em(e), ef = null, tf = 0, e = J;
			for (; e !== null;) _1(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function d4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, ub(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), y2 = 0, u4(), q = e, J = n = cl(e.current, null), Y = t, X = 0, wy = null, Ty = !1, Ey = mn(e, t), e2 = !1, s2 = o2 = a2 = i2 = r2 = n2 = 0, l2 = c2 = null, u2 = !1, t2 = hn(e, t), Tc(), n;
	}
	function f4(e, t) {
		U = null, O.H = ug, t === _d || t === yd ? (t = Td(), X = 3) : t === vd ? (t = Td(), X = 4) : X = t === t_ ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, wy = t, J === null && (n2 = 1, Sg(e, L(t, e.current)));
	}
	function p4() {
		var e = Ef.current;
		return e === null ? !0 : (Y & 4194048) === Y ? ep === null : (Y & 62914560) === Y || Y & 536870912 ? e === ep : !1;
	}
	function m4() {
		var e = O.H;
		return O.H = ug, e === null ? ug : e;
	}
	function h4() {
		var e = O.A;
		return O.A = Sy, e;
	}
	function g4() {
		n2 = 4, Ty || (Y & 4194048) !== Y && Ef.current !== null || (Ey = !0), !(r2 & 0x7ffffff) && !(i2 & 0x7ffffff) || q === null || c4(q, Y, o2, !1);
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
							Ef.current === null && (t = !0);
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
		return t && e.shellSuspendCounter++, pu = fu = null, K = r, O.H = i, O.A = a, J === null && (q = null, Y = 0, Tc()), o;
	}
	function v4() {
		for (; J !== null;) x4(J);
	}
	function y4(e, t) {
		var n = K;
		K |= 2;
		var r = m4(), a = h4();
		q !== e || Y !== t ? (m2 = null, p2 = bt() + 500, d4(e, t)) : Ey = mn(e, t);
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
							if (xd(o)) {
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
							xd(o) ? (X = 0, wy = null, S4(t)) : (X = 0, wy = null, C4(e, t, o, 7));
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
		return pu = fu = null, O.H = r, O.A = a, K = n, J === null ? (q = null, Y = 0, Tc(), n2) : 0;
	}
	function b4() {
		for (; J !== null && !vt();) x4(J);
	}
	function x4(e) {
		var t = c1(e.alternate, e, t2);
		e.memoizedProps = e.pendingProps, t === null ? w4(e) : J = t;
	}
	function S4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = h_(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = h_(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				em(t);
				var r = t;
				r === eu && (H ? (ou(r), r.tag === 5 && r.stateNode != null && (V = r.stateNode)) : (ou(r), H = !0));
			default: _1(n, t), t = J = ll(t, t2), t = c1(n, t, t2);
		}
		e.memoizedProps = e.pendingProps, t === null ? w4(e) : J = t;
	}
	function C4(e, t, n, r) {
		pu = fu = null, em(t), ef = null, tf = 0;
		var i = t.return;
		try {
			if (e_(e, i, t, n, Y)) {
				n2 = 1, Sg(e, L(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			n2 = 1, Sg(e, L(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : Ey || Y & 536870912 ? e = !1 : (Ty = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ef.current) !== null && r.tag === 13 && (r.flags |= 16384)), T4(t, e)) : w4(t);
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
		if (b2 = s, s |= wc, bn(e, n, s, r, i, a), w2 = null, (n & 335544064) === n ? (T2 = function(e) {
			var t = e.transitionTypes;
			return e.transitionTypes = null, t;
		}(e), r = 10262) : (T2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
			return gt(e, t);
		}(wt, function() {
			return c3(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), l0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = O.T, O.T = null, i = k.p, k.p = 2, a = K, K |= 4;
			try {
				uv(e, t, n);
			} finally {
				K = a, k.p = i, O.T = r;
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
				r = O.T, O.T = null;
				var i = k.p;
				k.p = 2;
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
					K = a, k.p = i, O.T = r;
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
				n = O.T, O.T = null;
				var r = k.p;
				k.p = 2;
				var i = K;
				K |= 4;
				try {
					fv(e, t.alternate, t);
				} finally {
					K = i, k.p = r, O.T = n;
				}
			}
			g2 = 3;
		}
	}
	function a3() {
		if (g2 === 4 || g2 === 3) {
			g2 = 0;
			var e = C2;
			C2 = null, yt();
			var t = _2, n = v2, r = y2, i = S2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? g2 = 5 : (g2 = 0, v2 = _2 = null, o3(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (h2 = null), Tn(r), n = n.stateNode, rn && typeof rn.onCommitFiberRoot == "function") try {
				rn.onCommitFiberRoot(nn, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = O.T, a = k.p, k.p = 2, O.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					O.T = n, k.p = a;
				}
			}
			if (i = w2, o = T2, T2 = null, i !== null && (w2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			y2 & 3 && s3(), x3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === e4 ? E2++ : (E2 = 0, e4 = t) : (E2 = 0, e4 = null), S3(0, !1);
		}
	}
	function o3(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, nd(t));
	}
	function s3() {
		return C2 !== null && (C2.skipTransition(), C2 = null), r3(), i3(), a3(), c3();
	}
	function c3() {
		if (g2 !== 5) return !1;
		var e = _2, t = b2;
		b2 = 0;
		var n = Tn(y2), r = O.T, a = k.p;
		try {
			k.p = 32 > n ? 32 : n, O.T = null, n = x2, x2 = null;
			var o = _2, s = y2;
			if (g2 = 0, v2 = _2 = null, y2 = 0, K & 6) throw Error(i(331));
			var c = K;
			if (K |= 4, yy(o.current), dy(o, o.current, s, n), K = c, S3(0, !1), rn && typeof rn.onPostCommitFiberRoot == "function") try {
				rn.onPostCommitFiberRoot(nn, o);
			} catch {}
			return !0;
		} finally {
			k.p = a, O.T = r, o3(e, t);
		}
	}
	function l3(e, t, n) {
		t = L(n, t), t = wg(e.stateNode, t, 2), (e = pf(e, t, 2)) !== null && (yn(e, 2), x3(e));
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
					e = L(n, e), n = Tg(2), (r = pf(t, n, 2)) !== null && (Eg(n, r, t, e), yn(r, 2), x3(r));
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
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (n2 === 4 || n2 === 3 && (Y & 62914560) === Y && 300 > bt() - d2 ? K & 2 ? a2 |= n : d4(e, 0) : a2 |= n, s2 === Y && (s2 = 0)), x3(e);
	}
	function f3(e, t) {
		t === 0 && (t = _n()), (e = tl(e, t)) !== null && (yn(e, t), x3(e));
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
			K & 6 ? gt(St, C3) : w3();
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
								a = (1 << 31 - on(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, e6(r, a));
						} else a = Y, !((a = pn(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || mn(r, a) || (n = !0, e6(r, a));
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
		for (var t = bt(), n = null, r = h3; r !== null;) {
			var i = r.next, a = T3(r, t);
			a === 0 ? (r.next = null, n === null ? h3 = i : n.next = i, i === null && (g3 = n)) : (n = r, (e !== 0 || a & 3) && (v3 = !0)), r = i;
		}
		g2 !== 0 && g2 !== 5 || S3(e, !1), b3 !== 0 && (b3 = 0);
	}
	function T3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - on(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = gn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = pn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && _t(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || mn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && _t(r), Tn(n)) {
				case 2:
				case 8:
					n = Ct;
					break;
				case 32:
					n = wt;
					break;
				case 268435456:
					n = Et;
					break;
				default: n = wt;
			}
			return r = E3.bind(null, e), n = gt(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && _t(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function E3(e, t) {
		if (g2 !== 0 && g2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (s3() && e.callbackNode !== n) return null;
		var r = Y;
		return (r = pn(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (a4(e, r, t), T3(e, bt()), e.callbackNode != null && e.callbackNode === n ? E3.bind(null, e) : null);
	}
	function e6(e, t) {
		if (s3()) return null;
		a4(e, t, !0);
	}
	function t6() {
		if (b3 === 0) {
			var e = sd;
			e === 0 && (e = ln, !((ln <<= 1) & 261888) && (ln = 256)), b3 = e;
		}
		return b3;
	}
	function n6(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Si(e);
	}
	function r6(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = n6((i[rr] || null).action), o = r.submitter;
			o && (t = (t = o[rr] || null) ? n6(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
			var s = new ha("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (b3 !== 0) {
								var e = new FormData(i, o);
								Ch(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), Ch(n, {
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
	gc(sc, "onAnimationEnd"), gc(cc, "onAnimationIteration"), gc(lc, "onAnimationStart"), gc("dblclick", "onDoubleClick"), gc("focusin", "onFocus"), gc("focusout", "onBlur"), gc(uc, "onTransitionRun"), gc(dc, "onTransitionStart"), gc(fc, "onTransitionCancel"), gc(pc, "onTransitionEnd"), xr("onMouseEnter", ["mouseout", "mouseover"]), xr("onMouseLeave", ["mouseout", "mouseover"]), xr("onPointerEnter", ["pointerout", "pointerover"]), xr("onPointerLeave", ["pointerout", "pointerover"]), br("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), br("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), br("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), br("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), br("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), br("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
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
		var n = t[ar];
		n === void 0 && (n = t[ar] = /* @__PURE__ */ new Set());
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
			e[u6] = !0, vr.forEach(function(t) {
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
		n = i.bind(null, t, n, e), i = void 0, !aa || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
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
					if ((s = fr(c)) === null) return;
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
			var r = o, i = Ti(n), s = [];
			e: {
				var c = mc.get(e);
				if (c !== void 0) {
					var l = ha, u = e;
					switch (e) {
						case "keypress": if (da(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = oo;
							break;
						case "focusin":
							u = "focus", l = wa;
							break;
						case "focusout":
							u = "blur", l = wa;
							break;
						case "beforeblur":
						case "afterblur":
							l = wa;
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
							l = Sa;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Ca;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = co;
							break;
						case sc:
						case cc:
						case lc:
							l = Ta;
							break;
						case pc:
							l = I;
							break;
						case "scroll":
						case "scrollend":
							l = _a;
							break;
						case "wheel":
							l = lo;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Ea;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = so;
							break;
						case "submit":
							l = F;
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
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== wi && (u = n.relatedTarget || n.fromElement) && (fr(u) || u[ir])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? fr(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Sa, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = so, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : mr(c), h = l == null ? u : mr(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, fr(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? ne(c, l, g6) : null, c !== null && _6(s, u, c, d, !1), l !== null && f !== null && _6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? mr(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = is;
					else if (To(c)) {
						if (as) _ = ms;
						else {
							_ = fs;
							var v = ds;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && M(r.elementType) && (_ = is) : _ = ps;
					if (_ &&= _(e, r)) {
						Eo(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? mr(r) : window, e) {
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
				b && (go && n.locale !== "ko" && (xo || b !== "onCompositionStart" ? b === "onCompositionEnd" && xo && (y = ua()) : (sa = i, ca = "value" in sa ? sa.value : sa.textContent, xo = !0)), v = h6(r, b), 0 < v.length && (b = new eo(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = bo(n)) !== null) && (b.data = y))), (y = ho ? So(e, n) : Co(e, n)) && (b = h6(r, "onBeforeInput"), 0 < b.length && (v = new eo("onBeforeInput", "beforeinput", null, n, i), s.push({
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
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || gi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && gi(e, "" + r);
				else return;
				break;
			case "className":
				ti(e, "class", r);
				break;
			case "tabIndex":
				ti(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				ti(e, n, r);
				break;
			case "style":
				yi(e, r, o);
				return;
			case "data": if (t !== "object") {
				ti(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Si(r), e.setAttribute(n, r);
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
				r = Si(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Ci);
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
				n = Si(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Q("beforetoggle", e), Q("toggle", e), ei(e, "popover", r);
				break;
			case "xlinkActuate":
				ni(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				ni(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				ni(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				ni(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				ni(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				ni(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				ni(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				ni(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				ni(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				ei(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = bi.get(n) || n, ei(e, n, r);
			else return;
		}
		j = !0;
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
				if (typeof r == "string") gi(e, r);
				else if (typeof r == "number" || typeof r == "bigint") gi(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = Ci);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!yr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[rr] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					j = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : ei(e, n, r);
				}
				return;
		}
		j = !0;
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
				di(e, o, c, l, u, s, a, !1);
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
				t = o, n = s, e.multiple = !!r, t == null ? n != null && pi(e, !!r, n, !0) : pi(e, !!r, t, !1);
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
				hi(e, r, a, o);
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
			default: if (M(t)) {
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
							m !== f && (j = !0), o = m;
							break;
						case "name":
							m !== f && (j = !0), a = m;
							break;
						case "checked":
							m !== f && (j = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (j = !0), d = m;
							break;
						case "value":
							m !== f && (j = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (j = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				ui(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (j = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (j = !0), c = o;
						break;
					case "multiple": o !== l && (j = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? pi(e, !!n, n ? [] : "", !1) : pi(e, !!n, t, !0)) : pi(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (j = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (j = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				mi(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (j = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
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
			default: if (M(t)) {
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
		return n = rb(n).createElement(e), n[nr] = r, n[rr] = t, C6(n, e, t), gr(n), n;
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
						a[lr] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
		return t = typeof t == "number" ? { duration: t } : C({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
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
		var a = fr(i);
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
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = ne(n, a, S)) === null ? t = !1 : (p(t, !0, x, a, n), a = b, b = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = ne(r, a, S)) === null ? t = !1 : (p(t, !0, te, a, r), a = b, ee = b = null, t = a !== null)), t) : !1;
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
					S8(n), dr(n);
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
			} else if (!e[lr]) switch (t) {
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
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Ci && (e.onclick = null), dr(e);
	}
	function lx(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		dr(e);
	}
	var ux = /* @__PURE__ */ new Map(), dx = /* @__PURE__ */ new Set();
	function fx(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var px = k.d;
	k.d = {
		f: function() {
			var e = px.f(), t = l4();
			return e || t;
		},
		r: function(e) {
			var t = pr(e);
			t !== null && t.tag === 5 && t.type === "form" ? Th(t) : px.r(e);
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
				var i = "link[rel=\"preload\"][as=\"" + li(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + li(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + li(n.imageSizes) + "\"]")) : i += "[href=\"" + li(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = _x(e);
						break;
					case "script": a = xx(e);
				}
				if (!(ux.has(a) || (e = C({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), ux.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(vx(a)) || t === "script" && r.querySelector(Sx(a))))) {
					var o = r.createElement("link");
					C6(o, "link", e), t === "style" && (o[ur] = !0, o.onload = o.onerror = function() {
						_r(o);
					}), gr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			px.m(e, t);
			var n = mx;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + li(r) + "\"][href=\"" + li(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = xx(e);
				}
				if (!ux.has(a) && (e = C({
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
					r = n.createElement("link"), C6(r, "link", e), gr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			px.X(e, t);
			var n = mx;
			if (n && e) {
				var r = hr(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = C({
					src: e,
					async: !0
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), gr(a), C6(a, "link", e), n.head.appendChild(a)), a = {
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
				var i = hr(r).hoistableStyles, a = _x(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(vx(a))) s.loading = 5;
					else {
						e = C({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = ux.get(a)) && Tx(e, n);
						var c = o = r.createElement("link");
						gr(c), C6(c, "link", e), c._p = new Promise(function(e, t) {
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
				var r = hr(n).hoistableScripts, i = xx(e), a = r.get(i);
				a || ((a = n.querySelector(Sx(i))) || (e = C({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = ux.get(i)) && Ex(e, t), a = n.createElement("script"), gr(a), C6(a, "link", e), n.head.appendChild(a)), a = {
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
			var i = li(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), dx.has(i) || (dx.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), C6(t, "link", e), gr(t), r.head.appendChild(t)));
		}
	}
	function gx(e, t, n, r) {
		var a = (a = nt.current) ? fx(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = _x(n.href), t = hr(a).hoistableStyles, (r = t.get(n)) || (r = {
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
					var o = hr(a).hoistableStyles, s = o.get(e);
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
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = xx(n), t = hr(a).hoistableScripts, (r = t.get(n)) || (r = {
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
		return "href=\"" + li(e) + "\"";
	}
	function vx(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function yx(e) {
		return C({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function bx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[ur]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[ur] = !0, t.onload = t.onerror = _r.bind(null, t), C6(t, "link", n), gr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function xx(e) {
		return "[src=\"" + li(e) + "\"]";
	}
	function Sx(e) {
		return "script[async]" + e;
	}
	function Cx(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + li(n.href) + "\"]");
				if (r) return t.instance = r, gr(r), r;
				var a = C({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), gr(r), C6(r, "style", a), wx(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = _x(n.href);
				var o = e.querySelector(vx(a));
				if (o) return t.state.loading |= 4, t.instance = o, gr(o), o;
				r = yx(n), (a = ux.get(a)) && Tx(r, a), o = (e.ownerDocument || e).createElement("link"), gr(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), C6(o, "link", r), t.state.loading |= 4, wx(o, n.precedence, e), t.instance = o;
			case "script": return o = xx(n.src), (a = e.querySelector(Sx(o))) ? (t.instance = a, gr(a), a) : (r = n, (a = ux.get(o)) && (r = C({}, n), Ex(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), gr(a), C6(a, "link", r), e.head.appendChild(a), t.instance = a);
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
			if (!(a[lr] || a[nr] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = f5.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, gr(a);
					return;
				}
				a = t.ownerDocument || t, r = yx(r), (i = ux.get(i)) && Tx(r, i), a = a.createElement("link"), gr(a);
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
		$$typeof: se,
		Provider: null,
		Consumer: null,
		_currentValue: Se,
		_currentValue2: Se,
		_threadCount: 0
	};
	function v5(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = vn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vn(0), this.hiddenUpdates = vn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function y5(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new v5(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ol(3, null, null, t), e.current = a, a.stateNode = e, t = td(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, uf(a), e;
	}
	function b5(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = il : il;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = ff(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = pf(e, r, t)) !== null && (i4(n, e, t), mf(n, e, t));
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
			t = wn(t);
			var n = tl(e, t);
			n !== null && i4(n, e, t), S5(e, t);
		}
	}
	var T5 = !0;
	function E5(e, t, n, r) {
		var i = O.T;
		O.T = null;
		var a = k.p;
		try {
			k.p = 2, t7(e, t, n, r);
		} finally {
			k.p = a, O.T = i;
		}
	}
	function e7(e, t, n, r) {
		var i = O.T;
		O.T = null;
		var a = k.p;
		try {
			k.p = 8, t7(e, t, n, r);
		} finally {
			k.p = a, O.T = i;
		}
	}
	function t7(e, t, n, r) {
		if (T5) {
			var i = n7(r);
			if (i === null) p6(e, t, r, r7, n), m7(e, r);
			else if (g7(i, e, t, n, r)) r.stopPropagation();
			else if (m7(e, r), t & 4 && -1 < p7.indexOf(e)) {
				for (; i !== null;) {
					var a = pr(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = fn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - on(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									x3(a), !(K & 6) && (p2 = bt() + 500, S3(0, !1));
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
		return e = Ti(e), i7(e);
	}
	var r7 = null;
	function i7(e) {
		if (r7 = null, (e = fr(e)) !== null) {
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
			case "message": switch (xt()) {
				case St: return 2;
				case Ct: return 8;
				case wt:
				case Tt: return 32;
				case Et: return 268435456;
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
		}, t !== null && (t = pr(t)) !== null && C5(t), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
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
		var t = fr(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, er(e.priority, function() {
							w5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, er(e.priority, function() {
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
				wi = r, n.target.dispatchEvent(r), wi = null;
			} else return (t = pr(n)) !== null && C5(t), e.blockedOn = n, !1;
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
				var a = pr(n);
				a !== null && (e.splice(t, 3), t -= 3, Ch(a, {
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
			var i = n[r], a = n[r + 1], o = i[rr] || null;
			if (typeof a == "function") o || C7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[rr] || null) s = o.formAction;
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
			b5(e.current, 2, null, e, null, null), l4(), t[ir] = null;
		}
	};
	function e9(e) {
		this._internalRoot = e;
	}
	e9.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = En();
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
	k.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = l(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode;
	};
	var n9 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: O,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var r9 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!r9.isDisabled && r9.supportsFiber) try {
			nn = r9.inject(n9), rn = r9;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = yg, o = bg, s = xg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = y5(e, 1, !1, null, null, n, r, null, a, o, s, T7), e[ir] = t.current, d6(e), new E7(t);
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
}, x = {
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
function te(e) {
	return e != null;
}
function S(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? x.width, a = e.size ?? e.height ?? x.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? ee(...c) : ee("lucide", ...s, ...c), u = t.strokeWidth ?? x["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? x.width) / Number(t.size ?? t.width ?? x.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(x).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && te(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && te(t.width) && { [r("width")]: t.width },
			..."height" in t && te(t.height) && { [r("height")]: t.height },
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
function ne(e, t = {}) {
	return S(e, {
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
var C = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, w = /* @__PURE__ */ c(u(), 1), T = /* @__PURE__ */ c(u()), re = w.createContext({}), ie = () => w.useContext(re), ae = w.forwardRef(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = ie() ?? {}, y = C(d), [b, x, te = []] = ne(u, {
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
	return w.createElement(b, {
		ref: f,
		...x
	}, [...te.map(([e, t]) => w.createElement(e, t)), ...Array.isArray(c) ? c : [c]]);
});
// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function E(e, t = [], n = []) {
	let r = typeof e == "string" ? v(e, t, n) : e, i = w.forwardRef(({ className: e, ...t }, n) => w.createElement(ae, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = b(r.name)), i;
}
// node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var oe = {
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
oe.node;
var se = E(oe), ce = {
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
ce.node;
var D = E(ce), le = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
le.node;
var ue = E(le), de = {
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
de.node;
var fe = E(de), pe = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
pe.node;
var me = E(pe), he = {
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
he.node;
var ge = E(he), _e = {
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
_e.node;
var ve = E(_e), ye = {
	name: "ellipsis",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "1",
			key: "41hilf"
		}],
		["circle", {
			cx: "19",
			cy: "12",
			r: "1",
			key: "1wjl8i"
		}],
		["circle", {
			cx: "5",
			cy: "12",
			r: "1",
			key: "1pcz8c"
		}]
	],
	aliases: ["more-horizontal"]
};
ye.node;
var be = E(ye), xe = {
	name: "flag",
	size: 24,
	node: [["path", {
		d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
		key: "1jaruq"
	}]]
};
xe.node;
var O = E(xe), k = {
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
k.node;
var Se = E(k), Ce = {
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
Ce.node;
var we = E(Ce), Te = {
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
Te.node;
var Ee = E(Te), A = {
	name: "message-circle",
	size: 24,
	node: [["path", {
		d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
		key: "1sd12s"
	}]]
};
A.node;
var et = E(A), tt = {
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
tt.node;
var nt = E(tt), rt = {
	name: "play",
	size: 24,
	node: [["path", {
		d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
		key: "10ikf1"
	}]]
};
rt.node;
var it = E(rt), at = {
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
at.node;
var ot = E(at), st = {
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
st.node;
var ct = E(st), lt = {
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
lt.node;
var ut = E(lt), dt = {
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
dt.node;
var ft = E(dt), pt = {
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
pt.node;
var mt = E(pt), ht = {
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
ht.node;
var gt = E(ht), _t = {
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
_t.node;
var vt = E(_t), yt = {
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
yt.node;
var bt = E(yt), xt = {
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
xt.node;
var St = E(xt), Ct = g(), wt = Object.defineProperty, Tt = (e, t) => wt(e, "name", {
	value: t,
	configurable: !0
});
function Et(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Tt(Et, "setRef");
function en(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Et(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Et(e[t], null);
			}
		};
	};
}
Tt(en, "composeRefs");
function tn(...e) {
	return w.useCallback(en(...e), e);
}
Tt(tn, "useComposedRefs");
// node_modules/@radix-ui/utils/dist/type-checking.mjs
var nn = Object.defineProperty, rn = (e, t) => nn(e, "name", {
	value: t,
	configurable: !0
});
rn(function(e) {
	return !(!e || {}.toString.call(e) !== "[object Function]");
}, "isFunction");
function an(e) {
	return typeof e == "object" && !!e && "then" in e;
}
rn(an, "isPromiseLike");
// node_modules/@radix-ui/utils/dist/react.mjs
var on = Object.defineProperty, sn = (e, t) => on(e, "name", {
	value: t,
	configurable: !0
}), cn = w.use, ln = Symbol.for("react.lazy");
function un(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === ln && "_payload" in e && an(e._payload);
}
sn(un, "isLazyComponent");
function dn(e) {
	let t = e;
	for (; un(t) && typeof cn == "function";) t = cn(t._payload);
	return t;
}
sn(dn, "useUnwrappedLazy");
// node_modules/@radix-ui/react-slot/dist/index.mjs
var fn = Object.defineProperty, pn = (e, t) => fn(e, "name", {
	value: t,
	configurable: !0
}), mn = w.use;
// @__NO_SIDE_EFFECTS__
function hn(e) {
	let t = w.forwardRef((t, n) => {
		let { children: r, ...i } = t, a = null, o = !1, s = [];
		r = dn(r), w.Children.forEach(r, (e) => {
			if (xn(e)) {
				o = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				for (; un(n) && typeof mn == "function";) n = mn(n._payload);
				a = vn(t, n), s.push(a?.props?.children);
			} else s.push(e);
		}), a ? a = w.cloneElement(a, void 0, s) : !o && w.Children.count(r) === 1 && w.isValidElement(r) && (a = r);
		let c = a ? bn(a) : void 0, l = tn(n, c);
		if (!a) {
			if (r || r === 0) throw Error(o ? wn(e) : Cn(e));
			return r;
		}
		let u = yn(i, a.props ?? {});
		return a.type !== w.Fragment && (u.ref = n ? l : c), w.cloneElement(a, u);
	});
	return t.displayName = `${e}.Slot`, t;
}
pn(hn, "createSlot");
var gn = /* @__PURE__ */ hn("Slot"), _n = Symbol.for("radix.slottable");
pn(/* @__NO_SIDE_EFFECTS__ */ function(e) {
	let t = /* @__PURE__ */ pn((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = _n, t;
}, "createSlottable");
var vn = /* @__PURE__ */ pn((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function yn(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" ? n[r] = [i, a].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = Sn(a, i));
	}
	return {
		...e,
		...n
	};
}
pn(yn, "mergeProps");
function bn(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, (n = t && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref);
}
pn(bn, "getElementRef");
function xn(e) {
	return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === _n;
}
pn(xn, "isSlottable");
function Sn(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
pn(Sn, "concatAriaDescribedby");
var Cn = /* @__PURE__ */ pn((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), wn = /* @__PURE__ */ pn((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError");
// node_modules/clsx/dist/clsx.mjs
function Tn(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = Tn(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function En() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = Tn(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/class-variance-authority/dist/index.mjs
var er = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, tr = En, nr = (e, t) => (n) => {
	if (t?.variants == null) return tr(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = er(t) || er(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return tr(e, a, t?.compoundVariants?.reduce((e, t) => {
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
}, rr = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, ir = (e, t) => ({
	classGroupId: e,
	validator: t
}), ar = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), or = "-", sr = [], cr = "arbitrary..", lr = (e) => {
	let t = fr(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return dr(e);
			let n = e.split(or);
			return ur(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? rr(i, t) : t : i || sr;
			}
			return n[e] || sr;
		}
	};
}, ur = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ur(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(or) : e.slice(t).join(or), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, dr = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? cr + r : void 0;
})(), fr = (e) => {
	let { theme: t, classGroups: n } = e;
	return pr(n, t);
}, pr = (e, t) => {
	let n = ar();
	for (let r in e) mr(e[r], n, r, t);
	return n;
}, mr = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) hr(e[a], t, n, r);
}, hr = (e, t, n, r) => {
	typeof e == "string" ? gr(e, t, n) : typeof e == "function" ? _r(e, t, n, r) : vr(e, t, n, r);
}, gr = (e, t, n) => {
	let r = e === "" ? t : yr(t, e);
	r.classGroupId = n;
}, _r = (e, t, n, r) => {
	br(e) ? mr(e(r), t, n, r) : (t.validators === null && (t.validators = []), t.validators.push(ir(n, e)));
}, vr = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		mr(o, yr(t, a), n, r);
	}
}, yr = (e, t) => {
	let n = e, r = t.split(or), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = ar(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, br = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, xr = (e) => {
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
}, Sr = "!", Cr = ":", wr = [], Tr = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), j = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let c = e[s];
			if (n === 0 && r === 0) {
				if (c === Cr) {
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
		s.endsWith(Sr) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Sr) && (c = s.slice(1), l = !0);
		let u = l && s.startsWith(Sr) ? 1 : 0, d = a && a > i ? a - i - u : void 0;
		return Tr(t, l, c, d);
	};
	if (t) {
		let e = t + Cr, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Tr(wr, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Er = (e) => {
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
}, ei = (e) => ({
	cache: xr(e.cacheSize),
	parseClassName: j(e),
	sortModifiers: Er(e),
	postfixLookupClassGroupIds: ti(e),
	...lr(e)
}), ti = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, ni = /\s+/, ri = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(ni), l = "";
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
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + Sr : _, y = v + g;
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
}, ii = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = ai(n)) && (i && (i += " "), i += r);
	return i;
}, ai = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = ai(e[r])) && (n && (n += " "), n += t);
	return n;
}, oi = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = ei(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = ri(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(ii(...e));
}, si = [], ci = (e) => {
	let t = (t) => t[e] || si;
	return t.isThemeGetter = !0, t.themeKey = e, t;
}, li = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ui = /^\((?:(\w[\w-]*):)?(.+)\)$/i, di = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, fi = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, pi = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, mi = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, hi = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, gi = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, _i = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, vi = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, yi = (e) => di.test(e), M = (e) => !!e && !Number.isNaN(Number(e)), bi = (e) => !!e && Number.isInteger(Number(e)), xi = (e) => e.endsWith("%") && M(e.slice(0, -1)), Si = (e) => fi.test(e), Ci = () => !0, wi = (e) => (pi.test(e) || mi.test(e)) && !hi.test(e), Ti = (e) => gi.test(e) && !hi.test(e), Ei = () => !1, ea = (e) => _i.test(e), ta = (e) => vi.test(e), na = (e) => !N(e) && !P(e), ra = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), ia = (e) => xa(e, Ta, Ei), N = (e) => li.test(e), aa = (e) => xa(e, Ea, wi), oa = (e) => xa(e, eo, Ti), sa = (e) => xa(e, to, M), ca = (e) => xa(e, ro, Ci), la = (e) => xa(e, no, Ei), ua = (e) => xa(e, Ca, Ei), da = (e) => xa(e, wa, ta), fa = (e) => xa(e, io, ea), P = (e) => ui.test(e), pa = (e) => Sa(e, Ea), ma = (e) => Sa(e, eo, !0), ha = (e) => Sa(e, no), ga = (e) => Sa(e, Ca), _a = (e) => Sa(e, Ta), va = (e) => Sa(e, wa), ya = (e) => Sa(e, io, !0), ba = (e) => Sa(e, ro, !0), xa = (e, t, n) => {
	let r = li.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Sa = (e, t, n = !1) => {
	let r = ui.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Ca = (e) => e === "position" || e === "percentage", wa = (e) => e === "image" || e === "url", Ta = (e) => e === "length" || e === "size" || e === "bg-size", Ea = (e) => e === "length", eo = (e) => e !== "color", to = (e) => e === "number", no = (e) => e === "family-name", ro = (e) => e === "number" || e === "weight", io = (e) => e === "shadow", ao = /*#__PURE__*/ oi(() => {
	let e = ci("color"), t = ci("font"), n = ci("text"), r = ci("font-weight"), i = ci("tracking"), a = ci("leading"), o = ci("breakpoint"), s = ci("container"), c = ci("spacing"), l = ci("radius"), u = ci("shadow"), d = ci("inset-shadow"), f = ci("text-shadow"), p = ci("drop-shadow"), m = ci("blur"), h = ci("perspective"), g = ci("aspect"), _ = ci("ease"), v = ci("animate"), y = () => [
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
		P,
		N
	], x = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], te = () => [
		"auto",
		"contain",
		"none"
	], S = () => [
		P,
		N,
		c
	], ne = () => [
		yi,
		"full",
		"auto",
		...S()
	], C = () => [
		bi,
		"none",
		"subgrid",
		P,
		N
	], w = () => [
		"auto",
		{ span: [
			"full",
			bi,
			P,
			N
		] },
		bi,
		P,
		N
	], T = () => [
		bi,
		"auto",
		P,
		N
	], re = () => [
		"auto",
		"min",
		"max",
		"fr",
		M,
		P,
		N
	], ie = () => [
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
	], ae = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], E = () => ["auto", ...S()], oe = () => [
		yi,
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
		...S()
	], se = () => [
		s,
		yi,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...S()
	], ce = () => [
		yi,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...S()
	], D = () => [
		e,
		P,
		N
	], le = () => [
		...b(),
		ga,
		ua,
		{ position: [P, N] }
	], ue = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], de = () => [
		"auto",
		"cover",
		"contain",
		_a,
		ia,
		{ size: [P, N] }
	], fe = () => [
		xi,
		pa,
		aa
	], pe = () => [
		"",
		"none",
		"full",
		l,
		P,
		N
	], me = () => [
		"",
		M,
		pa,
		aa
	], he = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ge = () => [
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
	], _e = () => [
		M,
		xi,
		ma,
		oa
	], ve = () => [
		"",
		"none",
		m,
		P,
		N
	], ye = () => [
		"none",
		M,
		P,
		N
	], be = () => [
		"none",
		M,
		P,
		N
	], xe = () => [
		M,
		P,
		N
	], O = () => [
		yi,
		"full",
		...S()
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
			blur: [Si],
			breakpoint: [Si],
			color: [Ci],
			container: [Si],
			"drop-shadow": [Si],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [na],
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
			"inset-shadow": [Si],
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
			radius: [Si],
			shadow: [Si],
			spacing: ["px", M],
			text: [Si],
			"text-shadow": [Si],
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
				yi,
				N,
				P,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				P,
				N
			] }],
			"container-named": [ra],
			columns: [{ columns: [
				M,
				"auto",
				N,
				P,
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
				P,
				N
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
			overflow: [{ overflow: x() }],
			"overflow-x": [{ "overflow-x": x() }],
			"overflow-y": [{ "overflow-y": x() }],
			overscroll: [{ overscroll: te() }],
			"overscroll-x": [{ "overscroll-x": te() }],
			"overscroll-y": [{ "overscroll-y": te() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: ne() }],
			"inset-x": [{ "inset-x": ne() }],
			"inset-y": [{ "inset-y": ne() }],
			start: [{
				"inset-s": ne(),
				start: ne()
			}],
			end: [{
				"inset-e": ne(),
				end: ne()
			}],
			"inset-bs": [{ "inset-bs": ne() }],
			"inset-be": [{ "inset-be": ne() }],
			top: [{ top: ne() }],
			right: [{ right: ne() }],
			bottom: [{ bottom: ne() }],
			left: [{ left: ne() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				bi,
				"auto",
				P,
				N
			] }],
			basis: [{ basis: [
				yi,
				"full",
				"auto",
				s,
				...S()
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
				M,
				yi,
				"auto",
				"initial",
				"none",
				P,
				N
			] }],
			grow: [{ grow: [
				"",
				M,
				P,
				N
			] }],
			shrink: [{ shrink: [
				"",
				M,
				P,
				N
			] }],
			order: [{ order: [
				bi,
				"first",
				"last",
				"none",
				P,
				N
			] }],
			"grid-cols": [{ "grid-cols": C() }],
			"col-start-end": [{ col: w() }],
			"col-start": [{ "col-start": T() }],
			"col-end": [{ "col-end": T() }],
			"grid-rows": [{ "grid-rows": C() }],
			"row-start-end": [{ row: w() }],
			"row-start": [{ "row-start": T() }],
			"row-end": [{ "row-end": T() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": re() }],
			"auto-rows": [{ "auto-rows": re() }],
			gap: [{ gap: S() }],
			"gap-x": [{ "gap-x": S() }],
			"gap-y": [{ "gap-y": S() }],
			"justify-content": [{ justify: [...ie(), "normal"] }],
			"justify-items": [{ "justify-items": [...ae(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...ae()] }],
			"align-content": [{ content: ["normal", ...ie()] }],
			"align-items": [{ items: [...ae(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...ae(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ie() }],
			"place-items": [{ "place-items": [...ae(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...ae()] }],
			p: [{ p: S() }],
			px: [{ px: S() }],
			py: [{ py: S() }],
			ps: [{ ps: S() }],
			pe: [{ pe: S() }],
			pbs: [{ pbs: S() }],
			pbe: [{ pbe: S() }],
			pt: [{ pt: S() }],
			pr: [{ pr: S() }],
			pb: [{ pb: S() }],
			pl: [{ pl: S() }],
			m: [{ m: E() }],
			mx: [{ mx: E() }],
			my: [{ my: E() }],
			ms: [{ ms: E() }],
			me: [{ me: E() }],
			mbs: [{ mbs: E() }],
			mbe: [{ mbe: E() }],
			mt: [{ mt: E() }],
			mr: [{ mr: E() }],
			mb: [{ mb: E() }],
			ml: [{ ml: E() }],
			"space-x": [{ "space-x": S() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": S() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: oe() }],
			"inline-size": [{ inline: ["auto", ...se()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...se()] }],
			"max-inline-size": [{ "max-inline": ["none", ...se()] }],
			"block-size": [{ block: ["auto", ...ce()] }],
			"min-block-size": [{ "min-block": ["auto", ...ce()] }],
			"max-block-size": [{ "max-block": ["none", ...ce()] }],
			w: [{ w: [
				s,
				"screen",
				...oe()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...oe()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...oe()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...oe()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...oe()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				"none",
				...oe()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				pa,
				aa
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				ba,
				ca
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
				xi,
				P,
				N
			] }],
			"font-family": [{ font: [
				ha,
				la,
				t
			] }],
			"font-features": [{ "font-features": [P, N] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				P,
				N
			] }],
			"line-clamp": [{ "line-clamp": [
				M,
				"none",
				P,
				N
			] }],
			leading: [{ leading: [
				"none",
				a,
				...S()
			] }],
			"list-image": [{ "list-image": [
				"none",
				P,
				N
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				P,
				N
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: D() }],
			"text-color": [{ text: D() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...he(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				M,
				"from-font",
				"auto",
				pa,
				ga,
				aa
			] }],
			"text-decoration-color": [{ decoration: D() }],
			"underline-offset": [{ "underline-offset": [
				M,
				"auto",
				P,
				N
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
			indent: [{ indent: S() }],
			"tab-size": [{ tab: [
				bi,
				P,
				N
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
				P,
				N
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
				P,
				N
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
			"bg-position": [{ bg: le() }],
			"bg-repeat": [{ bg: ue() }],
			"bg-size": [{ bg: de() }],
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
						bi,
						P,
						N
					],
					radial: [
						"",
						P,
						N
					],
					conic: [
						"",
						bi,
						P,
						N
					]
				},
				va,
				da
			] }],
			"bg-color": [{ bg: D() }],
			"gradient-from-pos": [{ from: fe() }],
			"gradient-via-pos": [{ via: fe() }],
			"gradient-to-pos": [{ to: fe() }],
			"gradient-from": [{ from: D() }],
			"gradient-via": [{ via: D() }],
			"gradient-to": [{ to: D() }],
			rounded: [{ rounded: pe() }],
			"rounded-s": [{ "rounded-s": pe() }],
			"rounded-e": [{ "rounded-e": pe() }],
			"rounded-t": [{ "rounded-t": pe() }],
			"rounded-r": [{ "rounded-r": pe() }],
			"rounded-b": [{ "rounded-b": pe() }],
			"rounded-l": [{ "rounded-l": pe() }],
			"rounded-ss": [{ "rounded-ss": pe() }],
			"rounded-se": [{ "rounded-se": pe() }],
			"rounded-ee": [{ "rounded-ee": pe() }],
			"rounded-es": [{ "rounded-es": pe() }],
			"rounded-tl": [{ "rounded-tl": pe() }],
			"rounded-tr": [{ "rounded-tr": pe() }],
			"rounded-br": [{ "rounded-br": pe() }],
			"rounded-bl": [{ "rounded-bl": pe() }],
			"border-w": [{ border: me() }],
			"border-w-x": [{ "border-x": me() }],
			"border-w-y": [{ "border-y": me() }],
			"border-w-s": [{ "border-s": me() }],
			"border-w-e": [{ "border-e": me() }],
			"border-w-bs": [{ "border-bs": me() }],
			"border-w-be": [{ "border-be": me() }],
			"border-w-t": [{ "border-t": me() }],
			"border-w-r": [{ "border-r": me() }],
			"border-w-b": [{ "border-b": me() }],
			"border-w-l": [{ "border-l": me() }],
			"divide-x": [{ "divide-x": me() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": me() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...he(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...he(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: D() }],
			"border-color-x": [{ "border-x": D() }],
			"border-color-y": [{ "border-y": D() }],
			"border-color-s": [{ "border-s": D() }],
			"border-color-e": [{ "border-e": D() }],
			"border-color-bs": [{ "border-bs": D() }],
			"border-color-be": [{ "border-be": D() }],
			"border-color-t": [{ "border-t": D() }],
			"border-color-r": [{ "border-r": D() }],
			"border-color-b": [{ "border-b": D() }],
			"border-color-l": [{ "border-l": D() }],
			"divide-color": [{ divide: D() }],
			"outline-style": [{ outline: [
				...he(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				M,
				P,
				N
			] }],
			"outline-w": [{ outline: [
				"",
				M,
				pa,
				aa
			] }],
			"outline-color": [{ outline: D() }],
			shadow: [{ shadow: [
				"",
				"inner",
				"none",
				u,
				ya,
				fa
			] }],
			"shadow-color": [{ shadow: D() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				ya,
				fa
			] }],
			"inset-shadow-color": [{ "inset-shadow": D() }],
			"ring-w": [{ ring: me() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: D() }],
			"ring-offset-w": [{ "ring-offset": [M, aa] }],
			"ring-offset-color": [{ "ring-offset": D() }],
			"inset-ring-w": [{ "inset-ring": me() }],
			"inset-ring-color": [{ "inset-ring": D() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				ya,
				fa
			] }],
			"text-shadow-color": [{ "text-shadow": D() }],
			opacity: [{ opacity: [
				M,
				P,
				N
			] }],
			"mix-blend": [{ "mix-blend": [
				...ge(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ge() }],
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
				M,
				P,
				N
			] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": _e() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": _e() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": D() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": D() }],
			"mask-image-t-from-pos": [{ "mask-t-from": _e() }],
			"mask-image-t-to-pos": [{ "mask-t-to": _e() }],
			"mask-image-t-from-color": [{ "mask-t-from": D() }],
			"mask-image-t-to-color": [{ "mask-t-to": D() }],
			"mask-image-r-from-pos": [{ "mask-r-from": _e() }],
			"mask-image-r-to-pos": [{ "mask-r-to": _e() }],
			"mask-image-r-from-color": [{ "mask-r-from": D() }],
			"mask-image-r-to-color": [{ "mask-r-to": D() }],
			"mask-image-b-from-pos": [{ "mask-b-from": _e() }],
			"mask-image-b-to-pos": [{ "mask-b-to": _e() }],
			"mask-image-b-from-color": [{ "mask-b-from": D() }],
			"mask-image-b-to-color": [{ "mask-b-to": D() }],
			"mask-image-l-from-pos": [{ "mask-l-from": _e() }],
			"mask-image-l-to-pos": [{ "mask-l-to": _e() }],
			"mask-image-l-from-color": [{ "mask-l-from": D() }],
			"mask-image-l-to-color": [{ "mask-l-to": D() }],
			"mask-image-x-from-pos": [{ "mask-x-from": _e() }],
			"mask-image-x-to-pos": [{ "mask-x-to": _e() }],
			"mask-image-x-from-color": [{ "mask-x-from": D() }],
			"mask-image-x-to-color": [{ "mask-x-to": D() }],
			"mask-image-y-from-pos": [{ "mask-y-from": _e() }],
			"mask-image-y-to-pos": [{ "mask-y-to": _e() }],
			"mask-image-y-from-color": [{ "mask-y-from": D() }],
			"mask-image-y-to-color": [{ "mask-y-to": D() }],
			"mask-image-radial": [{ "mask-radial": [P, N] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": _e() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": _e() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": D() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": D() }],
			"mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": ee() }],
			"mask-image-conic-pos": [{ "mask-conic": [
				M,
				P,
				N
			] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": _e() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": _e() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": D() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": D() }],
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
			"mask-position": [{ mask: le() }],
			"mask-repeat": [{ mask: ue() }],
			"mask-size": [{ mask: de() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				P,
				N
			] }],
			filter: [{ filter: [
				"",
				"none",
				P,
				N
			] }],
			blur: [{ blur: ve() }],
			brightness: [{ brightness: [
				M,
				P,
				N
			] }],
			contrast: [{ contrast: [
				M,
				P,
				N
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				ya,
				fa
			] }],
			"drop-shadow-color": [{ "drop-shadow": D() }],
			grayscale: [{ grayscale: [
				"",
				M,
				P,
				N
			] }],
			"hue-rotate": [{ "hue-rotate": [
				M,
				P,
				N
			] }],
			invert: [{ invert: [
				"",
				M,
				P,
				N
			] }],
			saturate: [{ saturate: [
				M,
				P,
				N
			] }],
			sepia: [{ sepia: [
				"",
				M,
				P,
				N
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				P,
				N
			] }],
			"backdrop-blur": [{ "backdrop-blur": ve() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				M,
				P,
				N
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				M,
				P,
				N
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				M,
				P,
				N
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				M,
				P,
				N
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				M,
				P,
				N
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				M,
				P,
				N
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				M,
				P,
				N
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				M,
				P,
				N
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": S() }],
			"border-spacing-x": [{ "border-spacing-x": S() }],
			"border-spacing-y": [{ "border-spacing-y": S() }],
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
				P,
				N
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				M,
				"initial",
				P,
				N
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				P,
				N
			] }],
			delay: [{ delay: [
				M,
				P,
				N
			] }],
			animate: [{ animate: [
				"none",
				v,
				P,
				N
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				P,
				N
			] }],
			"perspective-origin": [{ "perspective-origin": ee() }],
			rotate: [{ rotate: ye() }],
			"rotate-x": [{ "rotate-x": ye() }],
			"rotate-y": [{ "rotate-y": ye() }],
			"rotate-z": [{ "rotate-z": ye() }],
			scale: [{ scale: be() }],
			"scale-x": [{ "scale-x": be() }],
			"scale-y": [{ "scale-y": be() }],
			"scale-z": [{ "scale-z": be() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: xe() }],
			"skew-x": [{ "skew-x": xe() }],
			"skew-y": [{ "skew-y": xe() }],
			transform: [{ transform: [
				P,
				N,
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
			translate: [{ translate: O() }],
			"translate-x": [{ "translate-x": O() }],
			"translate-y": [{ "translate-y": O() }],
			"translate-z": [{ "translate-z": O() }],
			"translate-none": ["translate-none"],
			"translate-3d": ["translate-3d"],
			zoom: [{ zoom: [
				bi,
				P,
				N
			] }],
			accent: [{ accent: D() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: D() }],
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
				P,
				N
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
			"scrollbar-thumb-color": [{ "scrollbar-thumb": D() }],
			"scrollbar-track-color": [{ "scrollbar-track": D() }],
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
			"scroll-m": [{ "scroll-m": S() }],
			"scroll-mx": [{ "scroll-mx": S() }],
			"scroll-my": [{ "scroll-my": S() }],
			"scroll-ms": [{ "scroll-ms": S() }],
			"scroll-me": [{ "scroll-me": S() }],
			"scroll-mbs": [{ "scroll-mbs": S() }],
			"scroll-mbe": [{ "scroll-mbe": S() }],
			"scroll-mt": [{ "scroll-mt": S() }],
			"scroll-mr": [{ "scroll-mr": S() }],
			"scroll-mb": [{ "scroll-mb": S() }],
			"scroll-ml": [{ "scroll-ml": S() }],
			"scroll-p": [{ "scroll-p": S() }],
			"scroll-px": [{ "scroll-px": S() }],
			"scroll-py": [{ "scroll-py": S() }],
			"scroll-ps": [{ "scroll-ps": S() }],
			"scroll-pe": [{ "scroll-pe": S() }],
			"scroll-pbs": [{ "scroll-pbs": S() }],
			"scroll-pbe": [{ "scroll-pbe": S() }],
			"scroll-pt": [{ "scroll-pt": S() }],
			"scroll-pr": [{ "scroll-pr": S() }],
			"scroll-pb": [{ "scroll-pb": S() }],
			"scroll-pl": [{ "scroll-pl": S() }],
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
				P,
				N
			] }],
			fill: [{ fill: ["none", ...D()] }],
			"stroke-w": [{ stroke: [
				M,
				pa,
				aa,
				sa
			] }],
			stroke: [{ stroke: ["none", ...D()] }],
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
function oo(...e) {
	return ao(En(e));
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var so = /* @__PURE__ */ o(((e) => {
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
	t.exports = so();
})))(), co = nr("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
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
}), I = T.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...i }, a) => /* @__PURE__ */ F.jsx(r ? gn : "button", {
	ref: a,
	className: oo(co({
		variant: t,
		size: n,
		className: e
	})),
	...i
}));
I.displayName = "Button";
// src/components/ui/badge.jsx
var lo = nr("inline-flex w-fit shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground",
		secondary: "border-transparent bg-secondary text-secondary-foreground",
		outline: "border-border text-foreground",
		muted: "border-transparent bg-muted text-muted-foreground",
		citrus: "border-transparent bg-citrus text-citrus-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function uo({ className: e, variant: t, ...n }) {
	return /* @__PURE__ */ F.jsx("span", {
		className: oo(lo({ variant: t }), e),
		...n
	});
}
// src/components/ui/card.jsx
var fo = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("section", {
	ref: n,
	className: oo("rounded-2xl border border-border bg-card text-card-foreground shadow-sm", e),
	...t
}));
fo.displayName = "Card";
var po = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("div", {
	ref: n,
	className: oo("flex flex-col gap-1.5 p-5 sm:p-6", e),
	...t
}));
po.displayName = "CardHeader";
var mo = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("h2", {
	ref: n,
	className: oo("text-lg font-bold leading-tight tracking-tight", e),
	...t
}));
mo.displayName = "CardTitle";
var ho = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("p", {
	ref: n,
	className: oo("text-sm leading-6 text-muted-foreground", e),
	...t
}));
ho.displayName = "CardDescription";
var go = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("div", {
	ref: n,
	className: oo("p-5 pt-0 sm:p-6 sm:pt-0", e),
	...t
}));
go.displayName = "CardContent";
var _o = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("div", {
	ref: n,
	className: oo("flex items-center p-5 pt-0 sm:p-6 sm:pt-0", e),
	...t
}));
_o.displayName = "CardFooter";
// node_modules/@radix-ui/react-context/dist/index.mjs
var vo = Object.defineProperty, yo = (e, t) => vo(e, "name", {
	value: t,
	configurable: !0
});
yo(/* @__NO_SIDE_EFFECTS__ */ function(e, t) {
	let n = w.createContext(t);
	n.displayName = e + "Context";
	let r = /* @__PURE__ */ yo((e) => {
		let { children: t, ...r } = e, i = w.useMemo(() => r, Object.values(r));
		return /* @__PURE__ */ F.jsx(n.Provider, {
			value: i,
			children: t
		});
	}, "Provider");
	r.displayName = e + "Provider";
	function i(r, i = {}) {
		let { optional: a = !1 } = i, o = w.useContext(n);
		if (o) return o;
		if (t !== void 0) return t;
		if (!a) throw Error(`\`${r}\` must be used within \`${e}\``);
	}
	return yo(i, "useContext"), [r, i];
}, "createContext");
// @__NO_SIDE_EFFECTS__
function bo(e, t = []) {
	let n = [];
	function r(t, r) {
		let i = w.createContext(r);
		i.displayName = t + "Context";
		let a = n.length;
		n = [...n, r];
		let o = /* @__PURE__ */ yo((t) => {
			let { scope: n, children: r, ...o } = t, s = n?.[e]?.[a] || i, c = w.useMemo(() => o, Object.values(o));
			return /* @__PURE__ */ F.jsx(s.Provider, {
				value: c,
				children: r
			});
		}, "Provider");
		o.displayName = t + "Provider";
		function s(n, o, s = {}) {
			let { optional: c = !1 } = s, l = o?.[e]?.[a] || i, u = w.useContext(l);
			if (u) return u;
			if (r !== void 0) return r;
			if (!c) throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return yo(s, "useContext"), [o, s];
	}
	yo(r, "createContext");
	let i = /* @__PURE__ */ yo(() => {
		let t = n.map((e) => w.createContext(e));
		return /* @__PURE__ */ yo(function(n) {
			let r = n?.[e] || t;
			return w.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		}, "useScope");
	}, "createScope");
	return i.scopeName = e, [r, xo(i, ...t)];
}
yo(bo, "createContextScope");
function xo(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = /* @__PURE__ */ yo(() => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return /* @__PURE__ */ yo(function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return w.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		}, "useComposedScopes");
	}, "createScope");
	return n.scopeName = t.scopeName, n;
}
yo(xo, "composeContextScopes");
// node_modules/@radix-ui/utils/dist/can-use-dom.mjs
var So = !!(typeof window < "u" && window.document && window.document.createElement), Co = Object.defineProperty, wo = (e, t) => Co(e, "name", {
	value: t,
	configurable: !0
});
function To(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return /* @__PURE__ */ wo(function(r) {
		if (e?.(r), n === !1 || !r || !r.defaultPrevented) return t?.(r);
	}, "handleEvent");
}
wo(To, "composeEventHandlers"), wo(function(e) {
	if (!So) throw Error("Cannot access window outside of the DOM");
	return e?.ownerDocument?.defaultView ?? window;
}, "getOwnerWindow");
function Eo(e) {
	if (!So) throw Error("Cannot access document outside of the DOM");
	return e?.ownerDocument ?? document;
}
wo(Eo, "getOwnerDocument");
function es(e, t = !1) {
	let { activeElement: n } = Eo(e);
	if (!n?.nodeName) return null;
	if (ts(n) && n.contentDocument) return es(n.contentDocument.body, t);
	if (t) {
		let e = n.getAttribute("aria-activedescendant");
		if (e) {
			let t = Eo(n).getElementById(e);
			if (t) return t;
		}
	}
	return n;
}
wo(es, "getActiveElement");
function ts(e) {
	return e.tagName === "IFRAME";
}
wo(ts, "isFrame");
// node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var ns = globalThis?.document ? w.useLayoutEffect : () => {}, rs = Object.defineProperty, is = (e, t) => rs(e, "name", {
	value: t,
	configurable: !0
}), as = w.useEffectEvent, os = w.useInsertionEffect;
function ss(e) {
	if (typeof as == "function") return as(e);
	let t = w.useRef(() => {
		throw Error("Cannot call an event handler while rendering.");
	});
	return typeof os == "function" ? os(() => {
		t.current = e;
	}) : ns(() => {
		t.current = e;
	}), w.useMemo(() => ((...e) => t.current?.(...e)), []);
}
is(ss, "useEffectEvent");
// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var cs = Object.defineProperty, ls = (e, t) => cs(e, "name", {
	value: t,
	configurable: !0
}), us = w.useInsertionEffect || ns;
function ds({ prop: e, defaultProp: t, onChange: n = /* @__PURE__ */ ls(() => {}, "onChange"), caller: r }) {
	let [i, a, o] = fs({
		defaultProp: t,
		onChange: n
	}), s = e !== void 0;
	return [s ? e : i, w.useCallback((t) => {
		if (s) {
			let n = ps(t) ? t(e) : t;
			n !== e && o.current?.(n);
		} else a(t);
	}, [
		s,
		e,
		a,
		o
	])];
}
ls(ds, "useControllableState");
function fs({ defaultProp: e, onChange: t }) {
	let [n, r] = w.useState(e), i = w.useRef(n), a = w.useRef(t);
	return us(() => {
		a.current = t;
	}, [t]), w.useEffect(() => {
		i.current !== n && (a.current?.(n), i.current = n);
	}, [n, i]), [
		n,
		r,
		a
	];
}
ls(fs, "useUncontrolledState");
function ps(e) {
	return typeof e == "function";
}
ls(ps, "isFunction");
var ms = Symbol("RADIX:SYNC_STATE");
ls(function(e, t, n, r) {
	let { prop: i, defaultProp: a, onChange: o, caller: s } = t, c = i !== void 0, l = ss(o), u = [{
		...n,
		state: a
	}];
	r && u.push(r);
	let [d, f] = w.useReducer((t, n) => {
		if (n.type === ms) return {
			...t,
			state: n.state
		};
		let r = e(t, n);
		return c && !Object.is(r.state, t.state) && l(r.state), r;
	}, ...u), p = d.state, m = w.useRef(p);
	w.useEffect(() => {
		m.current !== p && (m.current = p, c || l(p));
	}, [
		p,
		m,
		c
	]);
	let h = w.useMemo(() => i === void 0 ? d : {
		...d,
		state: i
	}, [d, i]);
	return w.useEffect(() => {
		c && !Object.is(i, d.state) && f({
			type: ms,
			state: i
		});
	}, [
		i,
		d.state,
		c
	]), [h, f];
}, "useControllableStateReducer");
// node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
var hs = Object.defineProperty, gs = (e, t) => hs(e, "name", {
	value: t,
	configurable: !0
}), _s = !1;
function vs() {
	let [e, t] = w.useState(_s);
	return w.useEffect(() => {
		_s || (_s = !0, t(!0));
	}, []), e;
}
gs(vs, "useIsHydrated");
var ys = w.useSyncExternalStore;
function bs() {
	return () => {};
}
gs(bs, "subscribe");
function xs() {
	return ys(bs, () => !0, () => !1);
}
gs(xs, "useIsHydratedModern");
var Ss = typeof ys == "function" ? xs : vs, Cs = Object.defineProperty;
function ws(e) {
	let [t, n] = w.useState(void 0);
	return ns(() => {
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
((e, t) => Cs(e, "name", {
	value: t,
	configurable: !0
}))(ws, "useSize");
// node_modules/@radix-ui/react-presence/dist/index.mjs
var Ts = Object.defineProperty, Es = (e, t) => Ts(e, "name", {
	value: t,
	configurable: !0
});
function ec(e, t) {
	let [n, r] = w.useState(e), i = w.useRef(n);
	return [n, w.useCallback((e) => {
		let n = t[i.current][e];
		n !== void 0 && (i.current = n, r(n));
	}, [t])];
}
Es(ec, "useStateMachine");
var tc = /* @__PURE__ */ Es((e) => {
	let { present: t, children: n } = e, r = rc(t), i = typeof n == "function" ? n({ present: r.isPresent }) : w.Children.only(n), a = ac(r.ref, sc(i));
	return typeof n == "function" || r.isPresent ? w.cloneElement(i, { ref: a }) : null;
}, "Presence"), nc = {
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
function rc(e) {
	let [t, n] = w.useState(), r = w.useRef(null), i = w.useRef(e), a = w.useRef("none"), o = w.useRef(void 0), [s, c] = ec(e ? "mounted" : "unmounted", nc);
	return w.useEffect(() => {
		s === "mounted" ? (a.current = o.current ?? oc(r.current), o.current = void 0) : a.current = "none";
	}, [s]), ns(() => {
		let t = r.current, n = i.current;
		if (n !== e) {
			let r = a.current, s = oc(t);
			e ? (o.current = s, c("MOUNT")) : s === "none" || t?.display === "none" ? c("UNMOUNT") : c(n && r !== s ? "ANIMATION_OUT" : "UNMOUNT"), i.current = e;
		}
	}, [e, c]), ns(() => {
		if (t) {
			let e, n = t.ownerDocument.defaultView ?? window, o = /* @__PURE__ */ Es((a) => {
				let o = oc(r.current).includes(CSS.escape(a.animationName));
				if (a.target === t && o && (c("ANIMATION_END"), !i.current)) {
					let r = t.style.animationFillMode;
					t.style.animationFillMode = "forwards", e = n.setTimeout(() => {
						t.style.animationFillMode === "forwards" && (t.style.animationFillMode = r);
					});
				}
			}, "handleAnimationEnd"), s = /* @__PURE__ */ Es((e) => {
				e.target === t && (a.current = oc(r.current));
			}, "handleAnimationStart");
			return t.addEventListener("animationstart", s), t.addEventListener("animationcancel", o), t.addEventListener("animationend", o), () => {
				n.clearTimeout(e), t.removeEventListener("animationstart", s), t.removeEventListener("animationcancel", o), t.removeEventListener("animationend", o);
			};
		}
		c("ANIMATION_END");
	}, [t, c]), {
		isPresent: ["mounted", "unmountSuspended"].includes(s),
		ref: w.useCallback((e) => {
			if (e) {
				let t = getComputedStyle(e);
				r.current = t, o.current = oc(t);
			} else r.current = null;
			n(e);
		}, [])
	};
}
Es(rc, "usePresence");
function ic(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Es(ic, "setRef");
function ac(...e) {
	let t = w.useRef(e);
	t.current = e;
	let n = w.useRef([]);
	return w.useCallback((e) => {
		if (e === null) {
			let e = n.current;
			n.current = [];
			for (let t of e) ic(t, null);
			return;
		}
		let r = t.current;
		n.current = r;
		let i = !1, a = r.map((t) => {
			let n = ic(t, e);
			return !i && typeof n == "function" && (i = !0), n;
		});
		if (i) return () => {
			n.current = [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				typeof t == "function" ? t() : ic(r[e], null);
			}
		};
	}, []);
}
Es(ac, "useStableComposedRefs");
function oc(e) {
	return e?.animationName || "none";
}
Es(oc, "getAnimationName");
function sc(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, (n = t && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref);
}
Es(sc, "getElementRef");
// node_modules/@radix-ui/react-primitive/dist/index.mjs
var cc = /* @__PURE__ */ c(m(), 1), lc = Object.defineProperty, uc = (e, t) => lc(e, "name", {
	value: t,
	configurable: !0
}), dc = [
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
	let n = /* @__PURE__ */ hn(`Primitive.${t}`), r = w.forwardRef((e, r) => {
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
uc(function(e, t) {
	e && cc.flushSync(() => e.dispatchEvent(t));
}, "dispatchDiscreteCustomEvent");
// node_modules/@radix-ui/react-checkbox/dist/index.mjs
var fc = Object.defineProperty, pc = (e, t) => fc(e, "name", {
	value: t,
	configurable: !0
}), mc = "Checkbox", [hc, gc] = /* @__PURE__ */ bo(mc), [_c, vc] = hc(mc);
function yc(e) {
	let { __scopeCheckbox: t, checked: n, children: r, defaultChecked: i, disabled: a, form: o, name: s, onCheckedChange: c, required: l, value: u = "on", internal_do_not_use_render: d } = e, [f, p] = ds({
		prop: n,
		defaultProp: i ?? !1,
		onChange: c,
		caller: mc
	}), [m, h] = w.useState(null), [g, _] = w.useState(null), [v, y] = w.useState(null), b = Ss(), ee = m ? !!o || !!m.closest("form") : !b, x = {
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
		defaultChecked: !tl(i) && i,
		isFormControl: ee,
		bubbleInput: g,
		setBubbleInput: _
	};
	return /* @__PURE__ */ F.jsx(_c, {
		scope: t,
		...x,
		children: el(d) ? d(x) : r
	});
}
pc(yc, "CheckboxProvider");
var bc = "CheckboxTrigger", xc = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ pc(function({ __scopeCheckbox: e, onKeyDown: t, onClick: n, ...r }, i) {
	let { control: a, value: o, disabled: s, checked: c, required: l, setControl: u, setChecked: d, onUserClick: f, isFormControl: p, bubbleInput: m } = vc(bc, e), h = tn(i, u), g = w.useRef(c);
	return w.useEffect(() => {
		let e = a?.form;
		if (e) {
			let t = /* @__PURE__ */ pc(() => d(g.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [a, d]), /* @__PURE__ */ F.jsx(dc.button, {
		type: "button",
		role: "checkbox",
		"aria-checked": tl(c) ? "mixed" : c,
		"aria-required": l,
		"data-state": nl(c),
		"data-disabled": s ? "" : void 0,
		disabled: s,
		value: o,
		...r,
		ref: h,
		onKeyDown: To(t, (e) => {
			e.key === "Enter" && e.preventDefault();
		}),
		onClick: To(n, (e) => {
			let t = e.isPropagationStopped();
			f({
				requestedChecked: tl(c) ? !0 : !c,
				hasConsumerStoppedPropagation: t
			}), d((e) => tl(e) ? !0 : !e), m && p && (t || e.stopPropagation());
		})
	});
}, "CheckboxTrigger")), Sc = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ pc(function(e, t) {
	let { __scopeCheckbox: n, name: r, checked: i, defaultChecked: a, required: o, disabled: s, value: c, onCheckedChange: l, form: u, ...d } = e;
	return /* @__PURE__ */ F.jsx(yc, {
		__scopeCheckbox: n,
		checked: i,
		defaultChecked: a,
		disabled: s,
		required: o,
		onCheckedChange: l,
		name: r,
		form: u,
		value: c,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx(xc, {
			...d,
			ref: t,
			__scopeCheckbox: n
		}), e && /* @__PURE__ */ F.jsx(Ec, { __scopeCheckbox: n })] })
	});
}, "Checkbox")), Cc = "CheckboxIndicator", wc = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ pc(function(e, t) {
	let { __scopeCheckbox: n, forceMount: r, ...i } = e, a = vc(Cc, n);
	return /* @__PURE__ */ F.jsx(tc, {
		present: r || tl(a.checked) || a.checked === !0,
		children: /* @__PURE__ */ F.jsx(dc.span, {
			"data-state": nl(a.checked),
			"data-disabled": a.disabled ? "" : void 0,
			...i,
			ref: t,
			style: {
				pointerEvents: "none",
				...e.style
			}
		})
	});
}, "CheckboxIndicator")), Tc = "CheckboxBubbleInput", Ec = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ pc(function({ __scopeCheckbox: e, onClick: t, ...n }, r) {
	let { control: i, userClick: a, checked: o, defaultChecked: s, required: c, disabled: l, name: u, value: d, form: f, bubbleInput: p, setBubbleInput: m } = vc(Tc, e), h = tn(r, m), g = ws(i), _ = w.useRef(!1), v = w.useRef(o), y = w.useRef(a), b = w.useRef(null);
	w.useEffect(() => {
		let e = p;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "checked").set;
		if (!n) return;
		let r = v.current !== o;
		v.current = o;
		let i = a !== null && a !== y.current;
		if (y.current = a, i) b.current = r ? null : a, r && (e.indeterminate = tl(o), n.call(e, !tl(o) && o)), e.dispatchEvent(new Event("click", { bubbles: !a.hasConsumerStoppedPropagation }));
		else if (r) {
			let t = b.current;
			b.current = null;
			let r = t?.requestedChecked === o;
			_.current = !0, e.indeterminate = tl(o), n.call(e, !tl(o) && o), e.dispatchEvent(new Event("click", { bubbles: !(r && t.hasConsumerStoppedPropagation) })), _.current = !1;
		}
	}, [
		p,
		o,
		a
	]);
	let ee = w.useRef(!tl(o) && o);
	return /* @__PURE__ */ F.jsx(dc.input, {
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
		onClick: To(t, (e) => {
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
function el(e) {
	return typeof e == "function";
}
pc(el, "isFunction");
function tl(e) {
	return e === "indeterminate";
}
pc(tl, "isIndeterminate");
function nl(e) {
	return tl(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
pc(nl, "getState");
// src/components/ui/checkbox.jsx
var rl = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx(Sc, {
	ref: n,
	className: oo("peer size-6 shrink-0 rounded-md border border-primary/50 bg-background shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", e),
	...t,
	children: /* @__PURE__ */ F.jsx(wc, {
		className: "flex items-center justify-center text-current",
		children: /* @__PURE__ */ F.jsx(me, { className: "size-4" })
	})
}));
rl.displayName = "Checkbox";
// src/components/ui/input.jsx
var il = T.forwardRef(({ className: e, type: t = "text", ...n }, r) => /* @__PURE__ */ F.jsx("input", {
	ref: r,
	type: t,
	className: oo("flex h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3 py-2 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive sm:text-sm", e),
	...n
}));
il.displayName = "Input";
// node_modules/@radix-ui/react-label/dist/index.mjs
var al = Object.defineProperty, ol = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ((e, t) => al(e, "name", {
	value: t,
	configurable: !0
}))(function(e, t) {
	return /* @__PURE__ */ F.jsx(dc.label, {
		...e,
		ref: t,
		onMouseDown: (t) => {
			t.target.closest("button, input, select, textarea") || (e.onMouseDown?.(t), !t.defaultPrevented && t.detail > 1 && t.preventDefault());
		}
	});
}, "Label")), sl = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx(ol, {
	ref: n,
	className: oo("text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", e),
	...t
}));
sl.displayName = "Label";
// src/components/ui/progress.jsx
var cl = T.forwardRef(({ className: e, value: t = 0, ...n }, r) => /* @__PURE__ */ F.jsx("progress", {
	ref: r,
	className: oo("vote-progress", e),
	max: 100,
	value: t,
	...n
}));
cl.displayName = "Progress";
// src/components/ui/textarea.jsx
var ll = T.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ F.jsx("textarea", {
	ref: n,
	className: oo("flex min-h-24 w-full resize-y rounded-xl border border-input bg-background px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive sm:text-sm", e),
	...t
}));
ll.displayName = "Textarea";
// src/main.jsx
var ul = new URLSearchParams(location.search), [, dl = "", fl = ""] = location.pathname.split("/"), pl = new URLSearchParams(location.hash.slice(1)), ml = dl === "manage", hl = fl, L = "/api/polls/" + encodeURIComponent(hl), gl = ul.get("share"), _l = pl.get("key"), vl = Number(document.querySelector("meta[name=upload-limit-mb]")?.content || 5), yl = [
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
], bl = [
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
function xl() {
	try {
		let e = JSON.parse(sessionStorage.getItem("how-choose-pending-publish-v1")), t = e?.body;
		return !/^[\w-]{16,100}$/.test(e?.uid || "") || typeof t?.question != "string" || typeof t.authorName != "string" || typeof t.publicListing != "boolean" || !Array.isArray(t.options) || t.options.length < 2 || t.options.length > 4 || !t.options.every((e) => typeof e?.label == "string" && (e.uploadId === void 0 || /^[\w-]{32}$/.test(e.uploadId))) ? null : e;
	} catch {
		return null;
	}
}
async function R(e, { method: t = "GET", body: n, headers: r = {} } = {}) {
	let i = n instanceof File, a = await fetch(e, {
		method: t,
		signal: AbortSignal.timeout(25e3),
		headers: {
			...ml && _l ? { Authorization: "Bearer " + _l } : {},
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
function Sl({ title: e, subtitle: t, className: n }) {
	return /* @__PURE__ */ F.jsxs("header", {
		className: oo("stack gap-2", n),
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
function z({ title: e, description: t, children: n, className: r, action: i }) {
	return /* @__PURE__ */ F.jsxs(fo, {
		className: oo("panel", r),
		children: [/* @__PURE__ */ F.jsxs(po, {
			className: oo("pb-3", i && "panel-header-with-action"),
			children: [/* @__PURE__ */ F.jsxs("div", {
				className: "panel-heading-copy",
				children: [/* @__PURE__ */ F.jsx(mo, { children: e }), t && /* @__PURE__ */ F.jsx(ho, { children: t })]
			}), i]
		}), /* @__PURE__ */ F.jsx(go, {
			className: "stack",
			children: n
		})]
	});
}
function B({ children: e, tone: t = "error", role: n = "status" }) {
	return e ? /* @__PURE__ */ F.jsx("p", {
		role: n,
		"aria-live": "polite",
		className: oo("text-sm leading-6", t === "error" ? "text-destructive" : "text-muted-foreground"),
		children: e
	}) : null;
}
function Cl({ icon: e, children: t, variant: n = "secondary", ...r }) {
	return /* @__PURE__ */ F.jsxs(I, {
		type: "button",
		variant: n,
		...r,
		children: [e && /* @__PURE__ */ F.jsx(e, { "aria-hidden": "true" }), t]
	});
}
function wl() {
	T.useEffect(() => {
		let e = document.querySelector("#account-entry"), t = () => R("/api/account?view=status").then((t) => {
			e && (e.textContent = t.signedIn ? t.email || "我的信息" : "登录");
		}).catch(() => {
			e && (e.textContent = "登录");
		});
		return t(), window.addEventListener("account-updated", t), () => window.removeEventListener("account-updated", t);
	}, []);
}
function Tl({ children: e, narrow: t = !1 }) {
	return /* @__PURE__ */ F.jsx("main", {
		className: oo("page-shell main-content", t && "narrow"),
		"aria-busy": "false",
		children: e
	});
}
function El({ index: e }) {
	let t = ["rank-number", e === 0 ? "top-1" : e === 1 ? "top-2" : e === 2 ? "top-3" : ""];
	return e === 0 ? /* @__PURE__ */ F.jsx("span", {
		className: oo(t),
		"aria-label": "第 1 名",
		children: /* @__PURE__ */ F.jsx(ve, {
			size: 24,
			fill: "currentColor",
			"aria-hidden": "true"
		})
	}) : e === 1 ? /* @__PURE__ */ F.jsx("span", {
		className: oo(t),
		"aria-label": "第 2 名",
		children: /* @__PURE__ */ F.jsx(ve, {
			size: 19,
			fill: "currentColor",
			"aria-hidden": "true"
		})
	}) : e === 2 ? /* @__PURE__ */ F.jsx("span", {
		className: oo(t),
		"aria-label": "第 3 名",
		children: /* @__PURE__ */ F.jsx(ve, {
			size: 17,
			fill: "currentColor",
			"aria-hidden": "true"
		})
	}) : /* @__PURE__ */ F.jsx("span", {
		className: oo(t),
		"aria-hidden": "true",
		children: String(e + 1).padStart(2, "0")
	});
}
var eu = [
	[
		"popular",
		"访问最多次",
		vt
	],
	[
		"discussed",
		"理由最多",
		et
	],
	[
		"latest",
		"最新",
		ge
	]
];
function V({ selected: e, onChange: t }) {
	return /* @__PURE__ */ F.jsx("div", {
		className: "row-actions",
		role: "group",
		"aria-label": "切换榜单",
		children: eu.map(([n, r, i]) => /* @__PURE__ */ F.jsxs(I, {
			type: "button",
			size: "sm",
			variant: e === n ? "default" : "secondary",
			"aria-pressed": e === n,
			onClick: () => t(n),
			children: [/* @__PURE__ */ F.jsx(i, { "aria-hidden": "true" }), r]
		}, n))
	});
}
function H({ entries: e, empty: t = "这里还没有公开的问题。" }) {
	return e?.length ? /* @__PURE__ */ F.jsx("ol", {
		className: "m-0 list-none p-0",
		"aria-live": "polite",
		children: e.map((e, t) => /* @__PURE__ */ F.jsx("li", { children: /* @__PURE__ */ F.jsxs("a", {
			href: e.path,
			className: "ranking-row",
			children: [
				/* @__PURE__ */ F.jsx(El, { index: t }),
				/* @__PURE__ */ F.jsx("span", {
					className: "ranking-title",
					children: e.question
				}),
				e.closed && /* @__PURE__ */ F.jsx(uo, {
					variant: "muted",
					children: "投票已结束"
				}),
				/* @__PURE__ */ F.jsxs("span", {
					className: "ranking-action",
					children: [e.closed ? /* @__PURE__ */ F.jsx(fe, { size: 15 }) : /* @__PURE__ */ F.jsx(me, { size: 15 }), e.closed ? "看结果" : "去投票"]
				})
			]
		}) }, e.path))
	}) : /* @__PURE__ */ F.jsxs("div", {
		className: "empty stack",
		children: [/* @__PURE__ */ F.jsx("p", { children: t }), /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/new",
				children: [/* @__PURE__ */ F.jsx(ot, {}), "发个问题"]
			})
		})]
	});
}
function tu() {
	let [e, t] = T.useState(0), [n, r] = T.useState(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
	T.useEffect(() => {
		if (n) return;
		let e = setInterval(() => t((e) => (e + 1) % bl.length), 5e3);
		return () => clearInterval(e);
	}, [n]), T.useEffect(() => {
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), t = (e) => e.matches && r(!0);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let i = bl[e];
	return /* @__PURE__ */ F.jsxs(z, {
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
					children: ["用这个例子 ", /* @__PURE__ */ F.jsx(D, { size: 16 })]
				})
			}),
			/* @__PURE__ */ F.jsxs("div", {
				className: "row-actions",
				children: [
					/* @__PURE__ */ F.jsx(Cl, {
						icon: se,
						variant: "secondary",
						onClick: () => {
							r(!0), t((e) => (e + bl.length - 1) % bl.length);
						},
						children: "上一个"
					}),
					/* @__PURE__ */ F.jsx(Cl, {
						icon: D,
						variant: "secondary",
						onClick: () => {
							r(!0), t((e) => (e + 1) % bl.length);
						},
						children: "下一个"
					}),
					/* @__PURE__ */ F.jsx(Cl, {
						icon: n ? it : nt,
						variant: "secondary",
						onClick: () => r((e) => !e),
						children: n ? "继续切换" : "暂停切换"
					})
				]
			})
		]
	});
}
function nu() {
	let [e, t] = T.useState(null), [n, r] = T.useState("popular"), [i, a] = T.useState(""), o = T.useCallback(() => R("/api/home/rankings").then((e) => {
		t(e), a("");
	}).catch(() => a("榜单暂时没打开，请稍后再试。")), []);
	return T.useEffect(() => {
		o();
	}, [o]), /* @__PURE__ */ F.jsxs(Tl, { children: [/* @__PURE__ */ F.jsx("section", {
		className: "hero",
		children: /* @__PURE__ */ F.jsxs("div", {
			className: "hero-grid",
			children: [/* @__PURE__ */ F.jsxs("div", {
				className: "stack",
				children: [/* @__PURE__ */ F.jsx(Sl, {
					title: "拿不准？让陌生人替你选，从此不再纠结。",
					subtitle: "发个问题，听听陌生人的选择和理由。"
				}), /* @__PURE__ */ F.jsx(I, {
					asChild: !0,
					variant: "citrus",
					size: "lg",
					className: "self-start",
					children: /* @__PURE__ */ F.jsxs("a", {
						href: "/new",
						children: [/* @__PURE__ */ F.jsx(ot, {}), "发个问题"]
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
		children: [/* @__PURE__ */ F.jsxs(z, {
			title: "大家在选什么",
			className: "home-ranking",
			children: [/* @__PURE__ */ F.jsx(V, {
				selected: n,
				onChange: r
			}), i ? /* @__PURE__ */ F.jsxs("div", {
				className: "stack",
				children: [/* @__PURE__ */ F.jsx(B, { children: i }), /* @__PURE__ */ F.jsx(Cl, {
					variant: "secondary",
					onClick: o,
					children: "再试一次"
				})]
			}) : e ? /* @__PURE__ */ F.jsx(H, { entries: e[n] || [] }) : /* @__PURE__ */ F.jsx("p", {
				className: "hint",
				role: "status",
				children: "正在找大家公开的问题…"
			})]
		}), /* @__PURE__ */ F.jsx(tu, {})]
	})] });
}
function ru() {
	let e = bl.find((e) => e.id === ul.get("example")), [t] = T.useState(() => yl[Math.floor(Math.random() * yl.length)]), [n, r] = T.useState(""), [i, a] = T.useState(() => {
		try {
			return localStorage.getItem("how-choose-author-name") || "";
		} catch {
			return "";
		}
	}), [o, s] = T.useState("text"), [c, l] = T.useState(() => (e?.options || ["", ""]).map((e) => ({
		label: e,
		file: null,
		uploadId: void 0,
		preview: void 0
	}))), [u, d] = T.useState(!0), [f, p] = T.useState(""), [m, h] = T.useState({}), [g, _] = T.useState(!1), [v, y] = T.useState(xl), [b, ee] = T.useState(null), x = T.useRef(null);
	T.useEffect(() => {
		e && r(e.question), v && (r(v.body.question || ""), a(v.body.authorName || ""), d(!!v.body.publicListing), l((v.body.options || []).map((e) => ({
			label: e.label,
			file: null,
			uploadId: e.uploadId
		}))), v.body.options?.some((e) => e.uploadId) && s("image"));
	}, []);
	function te(e, t) {
		l((n) => n.map((n, r) => r === e ? {
			...n,
			...t
		} : n)), h((t) => ({
			...t,
			["option-" + e]: ""
		}));
	}
	function S() {
		let e = {};
		return n.trim() ? [...n.trim()].length > 80 && (e.question = "问题最多 80 字，试着写短一点。") : e.question = "先写一句你想问的问题。", [...i.trim()].length > 30 && (e.authorName = "昵称最多 30 字，可以写短一点或留空。"), c.forEach((t, n) => {
			let r = "选项 " + "ABCD"[n];
			o === "image" && !t.file && !t.uploadId ? e["option-" + n] = "给" + r + "选一张图片。" : o === "image" && t.file?.size > vl * 1024 * 1024 ? e["option-" + n] = r + " 的图片超过 " + vl + " MB，换张小一点的试试。" : o === "text" && !t.label.trim() ? e["option-" + n] = "给" + r + "填点内容。" : [...t.label.trim()].length > 30 && (e["option-" + n] = r + "最多 30 字。");
		}), h(e), e;
	}
	return b ? /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsx(Sl, {
				title: "发好了",
				subtitle: "分享投票链接，让更多人参与。" + (b.publicListing ? "这道题也会展示在首页，让更多人看见并投票。" : "") + (b.accountOwned ? "已保存到你的账号。" : "") + "管理链接留给自己，用来查看结果、公布选择或删除题目。"
			}),
			/* @__PURE__ */ F.jsx(z, {
				title: b.question,
				children: /* @__PURE__ */ F.jsx("ol", {
					className: "list-decimal pl-5",
					children: b.options.map((e, t) => /* @__PURE__ */ F.jsx("li", { children: e.label || "ABCD"[t] }, t))
				})
			}),
			/* @__PURE__ */ F.jsx(iu, {
				label: "投票链接",
				path: "/p/" + b.id
			}),
			/* @__PURE__ */ F.jsx(iu, {
				label: "管理链接",
				path: b.management
			}),
			/* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				children: /* @__PURE__ */ F.jsxs("a", {
					href: b.management,
					children: [/* @__PURE__ */ F.jsx(ct, {}), "去管理这道题"]
				})
			})
		]
	}) : /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsx(Sl, {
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
						let e = S(), t = Object.keys(e)[0];
						if (t) {
							let e = Number(t.slice(7));
							(t === "question" ? x.current : t === "authorName" ? document.querySelector("#author-name") : document.querySelectorAll(o === "image" ? "input[type=file]" : ".option-card input[type=text]")[e])?.focus();
							return;
						}
					}
					_(!0);
					let t = v;
					try {
						if (!t) {
							let e = o === "image", r = [];
							for (let t of c) {
								let n = e ? t.uploadId || (await R("/api/uploads", {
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
									source: ul.get("from"),
									options: r
								}
							}, y(t);
							try {
								sessionStorage.setItem("how-choose-pending-publish-v1", JSON.stringify(t));
							} catch {}
						}
						let e = await R("/api/polls", {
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
							/* @__PURE__ */ F.jsx(z, {
								title: "问题",
								children: /* @__PURE__ */ F.jsxs("div", {
									className: "stack",
									children: [
										/* @__PURE__ */ F.jsx(sl, {
											htmlFor: "question",
											children: "你想让大家帮你选什么？"
										}),
										/* @__PURE__ */ F.jsx(ll, {
											id: "question",
											ref: x,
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
										m.question && /* @__PURE__ */ F.jsx(B, { children: m.question }),
										/* @__PURE__ */ F.jsxs(I, {
											type: "button",
											variant: "secondary",
											className: "self-start",
											disabled: !!n.trim(),
											onClick: () => {
												r(t), h((e) => ({
													...e,
													question: ""
												})), x.current?.focus();
											},
											children: [/* @__PURE__ */ F.jsx(ot, {}), "填入示例"]
										})
									]
								})
							}),
							/* @__PURE__ */ F.jsx(z, {
								title: "选项",
								children: /* @__PURE__ */ F.jsxs("div", {
									className: "stack",
									children: [
										/* @__PURE__ */ F.jsxs("div", {
											className: "stack gap-2",
											children: [/* @__PURE__ */ F.jsx(sl, {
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
											children: o === "image" ? `选 2–4 张图片，每张不超过 ${vl} MB，支持 JPEG、PNG 和 WebP。请只用你有权分享的照片，别放私人信息。投票链接可以转发。` : "写 2–4 个选项，每个最多 30 字。投票链接可以转发。"
										}),
										/* @__PURE__ */ F.jsx("div", {
											className: oo(o === "image" ? "option-grid" : "stack"),
											children: c.map((e, t) => /* @__PURE__ */ F.jsx(fo, {
												className: "option-card",
												children: /* @__PURE__ */ F.jsxs(go, {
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
															/* @__PURE__ */ F.jsx(il, {
																type: "file",
																accept: "image/jpeg,image/png,image/webp",
																"aria-invalid": !!m["option-" + t] && !e.file && !e.uploadId,
																"aria-label": "选项 " + "ABCD"[t] + " 图片",
																onChange: (n) => {
																	let r = n.target.files?.[0];
																	e.preview && URL.revokeObjectURL(e.preview), te(t, {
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
														/* @__PURE__ */ F.jsx(il, {
															maxLength: 30,
															placeholder: "选项 " + "ABCD"[t],
															"aria-invalid": !!m["option-" + t] && (o === "image" ? [...e.label.trim()].length > 30 : !e.label.trim() || [...e.label.trim()].length > 30),
															"aria-label": o === "image" ? "给选项 " + "ABCD"[t] + " 起个名字" : "选项 " + "ABCD"[t],
															value: e.label,
															required: o === "text",
															onChange: (e) => te(t, { label: e.target.value })
														}),
														m["option-" + t] && /* @__PURE__ */ F.jsx(B, { children: m["option-" + t] }),
														c.length > 2 && /* @__PURE__ */ F.jsxs(I, {
															type: "button",
															variant: "ghost",
															className: "self-start",
															onClick: () => {
																e.preview && URL.revokeObjectURL(e.preview), l((e) => e.filter((e, n) => n !== t));
															},
															children: [/* @__PURE__ */ F.jsx(gt, {}), "删掉这个选项"]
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
											children: [/* @__PURE__ */ F.jsx(ot, {}), "加一个选项"]
										})
									]
								})
							}),
							/* @__PURE__ */ F.jsx(z, {
								title: "发起人",
								children: /* @__PURE__ */ F.jsxs("div", {
									className: "stack",
									children: [
										/* @__PURE__ */ F.jsx(sl, {
											htmlFor: "author-name",
											children: "你的昵称（选填）"
										}),
										/* @__PURE__ */ F.jsx(il, {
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
										m.authorName && /* @__PURE__ */ F.jsx(B, { children: m.authorName }),
										/* @__PURE__ */ F.jsx("p", {
											className: "hint",
											children: "最多 30 字，打开投票链接的人能看到。"
										}),
										/* @__PURE__ */ F.jsxs("div", {
											className: "flex min-h-11 items-center gap-3",
											children: [/* @__PURE__ */ F.jsx(rl, {
												id: "public-listing",
												checked: u,
												onCheckedChange: (e) => d(e === !0)
											}), /* @__PURE__ */ F.jsx(sl, {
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
								/* @__PURE__ */ F.jsx(me, {})
							]
						}), /* @__PURE__ */ F.jsx(B, { children: f })]
					})
				]
			})
		]
	});
}
function iu({ label: e, path: t, track: n }) {
	let [r, i] = T.useState(""), a = new URL(t, location.origin).href;
	return /* @__PURE__ */ F.jsxs("div", {
		className: "stack gap-2",
		children: [
			/* @__PURE__ */ F.jsx(sl, { children: e }),
			/* @__PURE__ */ F.jsxs("div", {
				className: "flex min-w-0 gap-2",
				children: [/* @__PURE__ */ F.jsx(il, {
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
					children: [/* @__PURE__ */ F.jsx(Se, {}), "复制链接"]
				})]
			}),
			/* @__PURE__ */ F.jsx(B, {
				tone: "muted",
				children: r
			})
		]
	});
}
function au() {
	let [e, t] = T.useState(null), [n, r] = T.useState(""), i = T.useMemo(() => {
		let e = new URLSearchParams();
		return gl && e.set("share", gl), ml && e.set("manage", "1"), e.size ? "?" + e : "";
	}, []), a = T.useCallback(async () => {
		let e = await R(L + i);
		return t(e), r(""), e;
	}, [i]);
	return T.useEffect(() => {
		a().catch(r);
	}, [a]), {
		data: e,
		setData: t,
		error: n,
		setError: r,
		refresh: a
	};
}
function ou(e) {
	let t = Math.max(0, ...e.options.map((e) => e.count || 0)), n = e.options.filter((e) => e.count === t && t > 0), r = e.options.find((t) => t.id === e.final), i = r ? [r] : n;
	return {
		title: r ? "你最后选了" : n.length > 1 ? "票数并列第一" : "票数最高",
		answer: i.map((e) => e.label).join("、") || "还没有投票",
		tally: r ? r.count + " 票" : n.length ? `${n.length > 1 ? "各 " : ""}${t} 票 · ${n[0].percent}%` : ""
	};
}
function su({ formRef: e }) {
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
function cu() {
	let { data: e, error: t, setError: n, refresh: r } = au(), [i, a] = T.useState(""), [o, s] = T.useState(""), [c, l] = T.useState(!1), [u, d] = T.useState(""), [f, p] = T.useState("popular"), m = T.useRef(null), h = T.useRef(null), g = T.useCallback(async () => {
		let e = await R("/api/home/rankings"), t = "/p/" + encodeURIComponent(hl);
		return e[f]?.filter((e) => e.path !== t).slice(0, 3) || [];
	}, [f]);
	if (t) {
		let e = t.status === 404 ? "这道题暂时打不开。" : t.status && t.status < 500 || t.name === "Error" ? t.message : "刚才没能打开页面，请再试一次。";
		return /* @__PURE__ */ F.jsxs(Tl, {
			narrow: !0,
			children: [/* @__PURE__ */ F.jsx(Sl, { title: e }), /* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				className: "self-start",
				children: /* @__PURE__ */ F.jsx("a", {
					href: "/new",
					children: "发个问题"
				})
			})]
		});
	}
	if (!e) return /* @__PURE__ */ F.jsx(Tl, {
		narrow: !0,
		children: /* @__PURE__ */ F.jsx("p", {
			role: "status",
			children: "正在打开这道题…"
		})
	});
	let _ = e.total === void 0, v = ml && !e.closed, y = e.options.some((e) => e.hasImage), b = ou(e), ee = e.total !== void 0 && e.total > 0, x = ee ? Math.max(...e.options.map((e) => e.count || 0)) : 0, te = ee ? e.options.filter((e) => e.count === x) : [];
	return /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsxs("div", {
				className: "poll-heading stack gap-2",
				children: [
					/* @__PURE__ */ F.jsx(uo, {
						variant: "secondary",
						className: "poll-state",
						children: e.closed ? "投票已结束" : "可以投票"
					}),
					/* @__PURE__ */ F.jsxs("div", {
						className: "poll-title-row",
						children: [/* @__PURE__ */ F.jsx(Sl, {
							title: e.question,
							subtitle: e.closed ? "结束于 " + new Date(e.closed).toLocaleString("zh-CN") : _ ? "你会选哪个？" : void 0
						}), /* @__PURE__ */ F.jsx(fu, {
							data: e,
							refresh: r,
							setNotice: d
						})]
					}),
					ee && /* @__PURE__ */ F.jsxs("div", {
						className: "current-leader",
						children: [
							/* @__PURE__ */ F.jsxs(uo, {
								variant: "citrus",
								children: [/* @__PURE__ */ F.jsx(ve, {
									size: 15,
									"aria-hidden": "true"
								}), "目前答案"]
							}),
							/* @__PURE__ */ F.jsx("strong", { children: te.map((e) => e.label).join("、") }),
							te.length > 1 && /* @__PURE__ */ F.jsx("span", {
								className: "hint",
								children: "票数并列"
							})
						]
					}),
					e.authorName && /* @__PURE__ */ F.jsxs("p", {
						className: "author-line",
						children: [/* @__PURE__ */ F.jsx("span", {
							className: "hint",
							children: "发起人"
						}), /* @__PURE__ */ F.jsx(uo, {
							variant: "secondary",
							children: e.authorName
						})]
					})
				]
			}),
			ml && /* @__PURE__ */ F.jsx(fo, {
				className: "panel lead-option",
				children: /* @__PURE__ */ F.jsxs(go, {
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
							_ && await su({ formRef: m }), await R(L + (v ? "/close" : "/votes"), {
								method: "POST",
								body: {
									choice: i,
									..._ ? {
										share: gl,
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
				children: /* @__PURE__ */ F.jsx(fo, { children: /* @__PURE__ */ F.jsxs(go, {
					className: "stack p-4 sm:p-6",
					children: [
						e.total !== void 0 && /* @__PURE__ */ F.jsx("h2", { children: e.total ? "共 " + e.total + " 票" : "还没有投票" }),
						/* @__PURE__ */ F.jsx("div", {
							className: oo(y ? "option-grid" : "stack gap-2"),
							children: e.options.map((t) => {
								let n = e.total === void 0 || ml && !e.closed, r = t.id === e.final, o = ee && t.count === x;
								return /* @__PURE__ */ F.jsxs("label", {
									className: oo("option-card block overflow-hidden rounded-2xl border border-border bg-card", n && "cursor-pointer", o && "is-leading"),
									children: [
										t.hasImage && /* @__PURE__ */ F.jsx("img", {
											className: "option-image",
											src: L + "/images/" + t.id,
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
													o && /* @__PURE__ */ F.jsx(uo, {
														variant: "citrus",
														children: "目前领先"
													}),
													r && /* @__PURE__ */ F.jsx(uo, {
														variant: "secondary",
														children: ml ? "你最后选了" : "发题人选了这个"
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
											}), /* @__PURE__ */ F.jsx(cl, {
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
								/* @__PURE__ */ F.jsx(sl, {
									htmlFor: "vote-reason",
									children: "为什么选这个？（选填）"
								}),
								/* @__PURE__ */ F.jsx(ll, {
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
								/* @__PURE__ */ F.jsx(me, {})
							]
						}),
						/* @__PURE__ */ F.jsx(B, { children: u || t })
					]
				}) })
			}),
			e.reasons?.length > 0 && /* @__PURE__ */ F.jsx(lu, {
				data: e,
				refresh: r,
				setNotice: d
			}),
			e.total !== void 0 && /* @__PURE__ */ F.jsx(uu, {
				data: e,
				refresh: r,
				setNotice: d
			}),
			ml && /* @__PURE__ */ F.jsx(mu, {
				data: e,
				refresh: r,
				setNotice: d,
				dialogRef: h
			}),
			!ml && e.total !== void 0 && /* @__PURE__ */ F.jsx(z, {
				title: "再看看其他人正在纠结什么",
				description: "大家也在帮其他人做选择。",
				action: /* @__PURE__ */ F.jsx(I, {
					asChild: !0,
					variant: "secondary",
					size: "icon",
					children: /* @__PURE__ */ F.jsx("a", {
						href: "/",
						"aria-label": "去首页看完整榜单",
						title: "去首页看完整榜单",
						children: /* @__PURE__ */ F.jsx(ue, {})
					})
				}),
				children: /* @__PURE__ */ F.jsx(du, {
					selected: f,
					onChange: p,
					loader: g
				})
			}),
			!ml && /* @__PURE__ */ F.jsxs("div", {
				className: "row-actions panel",
				children: [/* @__PURE__ */ F.jsx(I, {
					asChild: !0,
					variant: "secondary",
					children: /* @__PURE__ */ F.jsxs("a", {
						href: "/new?from=" + encodeURIComponent(hl),
						children: [/* @__PURE__ */ F.jsx(ot, {}), "我也想发个问题"]
					})
				}), /* @__PURE__ */ F.jsx(pu, {})]
			})
		]
	});
}
function lu({ data: e, refresh: t, setNotice: n }) {
	let [r, i] = T.useState("");
	async function a(e, r) {
		i(e.id), n("");
		try {
			await R(L + "/votes/" + e.id + "/reaction", {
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
				await R(L + "/votes/" + e.id + "/reason", { method: "DELETE" }), n("这条理由已删除。"), await t();
			} catch (e) {
				n(e.message);
			} finally {
				i("");
			}
		}
	}
	return /* @__PURE__ */ F.jsx(z, {
		title: "大家的理由",
		children: /* @__PURE__ */ F.jsx("ul", {
			className: "m-0 list-none p-0",
			children: e.reasons.map((t) => {
				let n = e.options.find((e) => e.id === t.choice)?.label;
				return /* @__PURE__ */ F.jsxs("li", {
					className: "reason-item",
					children: [/* @__PURE__ */ F.jsxs("div", {
						className: "reason-content stack gap-1",
						children: [
							/* @__PURE__ */ F.jsx("div", {
								className: "flex flex-wrap items-center gap-2",
								children: /* @__PURE__ */ F.jsx("strong", { children: n })
							}),
							/* @__PURE__ */ F.jsx("p", { children: t.reason }),
							/* @__PURE__ */ F.jsxs("div", {
								className: "reason-meta",
								children: [/* @__PURE__ */ F.jsxs("span", { children: [/* @__PURE__ */ F.jsx(bt, {
									size: 14,
									"aria-hidden": "true"
								}), t.authorName || "匿名用户"] }), /* @__PURE__ */ F.jsxs("time", {
									dateTime: new Date(t.created).toISOString(),
									children: [/* @__PURE__ */ F.jsx(ge, {
										size: 14,
										"aria-hidden": "true"
									}), new Date(t.created).toLocaleString("zh-CN", {
										month: "numeric",
										day: "numeric",
										hour: "2-digit",
										minute: "2-digit"
									})]
								})]
							})
						]
					}), /* @__PURE__ */ F.jsxs("div", {
						className: "reason-actions",
						role: "group",
						"aria-label": "理由操作",
						children: [/* @__PURE__ */ F.jsxs("div", {
							className: "reaction-group",
							children: [/* @__PURE__ */ F.jsx("span", {
								className: "reaction-tooltip",
								"data-tooltip": "赞同这条理由",
								children: /* @__PURE__ */ F.jsxs(I, {
									type: "button",
									size: "sm",
									variant: t.myReaction === 1 ? "default" : "secondary",
									className: "reaction-icon-button",
									disabled: r === t.id,
									"aria-pressed": t.myReaction === 1,
									"aria-label": "赞同这条理由，" + t.likes + " 人",
									onClick: () => a(t, 1),
									children: [/* @__PURE__ */ F.jsx(mt, {}), /* @__PURE__ */ F.jsx("span", { children: t.likes })]
								})
							}), /* @__PURE__ */ F.jsx("span", {
								className: "reaction-tooltip",
								"data-tooltip": "不赞同这条理由",
								children: /* @__PURE__ */ F.jsxs(I, {
									type: "button",
									size: "sm",
									variant: t.myReaction === -1 ? "default" : "secondary",
									className: "reaction-icon-button",
									disabled: r === t.id,
									"aria-pressed": t.myReaction === -1,
									"aria-label": "不赞同这条理由，" + t.dislikes + " 人",
									onClick: () => a(t, -1),
									children: [/* @__PURE__ */ F.jsx(ft, {}), /* @__PURE__ */ F.jsx("span", { children: t.dislikes })]
								})
							})]
						}), t.removable && /* @__PURE__ */ F.jsx("span", {
							className: "reaction-tooltip",
							"data-tooltip": "删除这条理由",
							children: /* @__PURE__ */ F.jsx(I, {
								type: "button",
								size: "icon",
								variant: "destructive",
								disabled: r === t.id,
								"aria-label": "删除这条理由",
								onClick: () => o(t),
								children: /* @__PURE__ */ F.jsx(gt, {})
							})
						})]
					})]
				}, t.id);
			})
		})
	});
}
function uu({ data: e, refresh: t, setNotice: n }) {
	let r = e.questionFeedback?.find((e) => e.removable), [i, a] = T.useState(() => r?.message || ""), [o, s] = T.useState(!1);
	async function c(e, r) {
		try {
			await R(L + "/feedback/" + e.id + "/reaction", {
				method: "POST",
				body: { value: e.myReaction === r ? 0 : r }
			}), await t();
		} catch (e) {
			n(e.message || "操作暂时未能完成。");
		}
	}
	return /* @__PURE__ */ F.jsxs(z, {
		title: "对这道问题的反馈",
		description: "说说题目是否清楚、选项是否合适。",
		children: [/* @__PURE__ */ F.jsxs("form", {
			className: "stack",
			onSubmit: async function(e) {
				if (e.preventDefault(), i.trim() && !o) {
					s(!0), n("");
					try {
						await R(L + "/feedback", {
							method: "POST",
							body: { message: i }
						}), await t(), n("问题反馈已保存。");
					} catch (e) {
						n(e.message || "反馈暂时未能保存。");
					} finally {
						s(!1);
					}
				}
			},
			children: [/* @__PURE__ */ F.jsx(ll, {
				rows: 3,
				maxLength: 200,
				value: i,
				onChange: (e) => a(e.target.value),
				placeholder: "写下你对这道问题的看法，最多 200 字",
				"aria-label": "对这道问题的反馈"
			}), /* @__PURE__ */ F.jsx(I, {
				type: "submit",
				disabled: !i.trim() || o,
				className: "self-start",
				children: o ? "正在保存…" : r ? "更新我的反馈" : "提交反馈"
			})]
		}), e.questionFeedback?.length > 0 && /* @__PURE__ */ F.jsx("ul", {
			className: "question-feedback-list m-0 list-none p-0",
			children: e.questionFeedback.map((e) => /* @__PURE__ */ F.jsxs("li", {
				className: "question-feedback-item",
				children: [
					/* @__PURE__ */ F.jsx("p", {
						className: "whitespace-pre-wrap break-words",
						children: e.message
					}),
					/* @__PURE__ */ F.jsxs("div", {
						className: "reason-meta",
						children: [/* @__PURE__ */ F.jsxs("span", { children: [/* @__PURE__ */ F.jsx(bt, {
							size: 14,
							"aria-hidden": "true"
						}), e.authorName || "匿名用户"] }), /* @__PURE__ */ F.jsxs("time", {
							dateTime: new Date(e.created).toISOString(),
							children: [/* @__PURE__ */ F.jsx(ge, {
								size: 14,
								"aria-hidden": "true"
							}), new Date(e.created).toLocaleString("zh-CN", {
								month: "numeric",
								day: "numeric",
								hour: "2-digit",
								minute: "2-digit"
							})]
						})]
					}),
					/* @__PURE__ */ F.jsxs("div", {
						className: "reaction-group",
						children: [/* @__PURE__ */ F.jsx("span", {
							className: "reaction-tooltip",
							"data-tooltip": "赞同这条反馈",
							children: /* @__PURE__ */ F.jsxs(I, {
								type: "button",
								size: "sm",
								variant: e.myReaction === 1 ? "default" : "secondary",
								className: "reaction-icon-button",
								"aria-pressed": e.myReaction === 1,
								"aria-label": "赞同这条反馈，" + e.likes + " 人",
								onClick: () => c(e, 1),
								children: [/* @__PURE__ */ F.jsx(mt, {}), /* @__PURE__ */ F.jsx("span", { children: e.likes })]
							})
						}), /* @__PURE__ */ F.jsx("span", {
							className: "reaction-tooltip",
							"data-tooltip": "不赞同这条反馈",
							children: /* @__PURE__ */ F.jsxs(I, {
								type: "button",
								size: "sm",
								variant: e.myReaction === -1 ? "default" : "secondary",
								className: "reaction-icon-button",
								"aria-pressed": e.myReaction === -1,
								"aria-label": "不赞同这条反馈，" + e.dislikes + " 人",
								onClick: () => c(e, -1),
								children: [/* @__PURE__ */ F.jsx(ft, {}), /* @__PURE__ */ F.jsx("span", { children: e.dislikes })]
							})
						})]
					})
				]
			}, e.id))
		})]
	});
}
function du({ selected: e, onChange: t, loader: n }) {
	let [r, i] = T.useState(null), [a, o] = T.useState("");
	return T.useEffect(() => {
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
		children: [/* @__PURE__ */ F.jsx(V, {
			selected: e,
			onChange: t
		}), a ? /* @__PURE__ */ F.jsx(B, { children: a }) : r ? /* @__PURE__ */ F.jsx(H, {
			entries: r,
			empty: "这个榜单暂时没有其他题目，换个榜单看看。"
		}) : /* @__PURE__ */ F.jsx("p", {
			className: "hint",
			children: "正在加载榜单…"
		})]
	});
}
function fu({ data: e, refresh: t, setNotice: n }) {
	let [r, i] = T.useState(!1), [a, o] = T.useState(!1);
	async function s(r) {
		o(!0), n("");
		try {
			await R(L + "/reaction", {
				method: "POST",
				body: { value: e.questionReaction === r ? 0 : r }
			}), await t();
		} catch (e) {
			n(e.message || "操作暂时未能完成。");
		} finally {
			o(!1);
		}
	}
	return /* @__PURE__ */ F.jsxs("div", {
		className: "question-menu",
		children: [/* @__PURE__ */ F.jsx(I, {
			type: "button",
			variant: "secondary",
			size: "icon",
			"aria-label": "更多问题操作",
			"aria-expanded": r,
			onClick: () => i((e) => !e),
			children: /* @__PURE__ */ F.jsx(be, {})
		}), r && /* @__PURE__ */ F.jsxs("div", {
			className: "question-menu-popover",
			"aria-label": "问题操作",
			children: [
				/* @__PURE__ */ F.jsxs(I, {
					type: "button",
					size: "sm",
					variant: e.questionReaction === 1 ? "default" : "secondary",
					"aria-pressed": e.questionReaction === 1,
					disabled: a,
					onClick: () => s(1),
					children: [
						/* @__PURE__ */ F.jsx(mt, {}),
						"点赞 ",
						/* @__PURE__ */ F.jsx("span", { children: e.questionLikes })
					]
				}),
				/* @__PURE__ */ F.jsxs(I, {
					type: "button",
					size: "sm",
					variant: e.questionReaction === -1 ? "default" : "secondary",
					"aria-pressed": e.questionReaction === -1,
					disabled: a,
					onClick: () => s(-1),
					children: [
						/* @__PURE__ */ F.jsx(ft, {}),
						"踩 ",
						/* @__PURE__ */ F.jsx("span", { children: e.questionDislikes })
					]
				}),
				/* @__PURE__ */ F.jsx(pu, {})
			]
		})]
	});
}
function pu() {
	let e = T.useRef(null), [t, n] = T.useState(""), [r, i] = T.useState(""), [a, o] = T.useState(!1);
	return /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsxs(I, {
		type: "button",
		size: "sm",
		variant: "secondary",
		onClick: () => e.current?.showModal(),
		children: [/* @__PURE__ */ F.jsx(O, {}), "投诉"]
	}), /* @__PURE__ */ F.jsx("dialog", {
		ref: e,
		className: "dialog-shell",
		"aria-labelledby": "report-dialog-title",
		children: /* @__PURE__ */ F.jsxs("form", {
			onSubmit: async function(e) {
				e.preventDefault(), i("");
				try {
					let e = await R(L + "/reports", {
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
					children: /* @__PURE__ */ F.jsx(St, {})
				})]
			}), a ? /* @__PURE__ */ F.jsx(B, {
				tone: "muted",
				children: r
			}) : /* @__PURE__ */ F.jsxs(F.Fragment, { children: [
				/* @__PURE__ */ F.jsxs("div", {
					className: "stack gap-2",
					children: [/* @__PURE__ */ F.jsx(sl, {
						htmlFor: "report-reason",
						children: "发生了什么？"
					}), /* @__PURE__ */ F.jsx(ll, {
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
					children: [/* @__PURE__ */ F.jsx(O, {}), "发送举报"]
				}),
				/* @__PURE__ */ F.jsx(B, { children: r })
			] })]
		})
	})] });
}
function mu({ data: e, refresh: t, setNotice: n, dialogRef: r }) {
	let [i, a] = T.useState(""), [o, s] = T.useState(!1), [c, l] = T.useState(null), [u, d] = T.useState(!1);
	ou(e);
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
	return u ? /* @__PURE__ */ F.jsx(z, {
		title: "这道题已删除",
		children: /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/new",
				children: [/* @__PURE__ */ F.jsx(ot, {}), "发个问题"]
			})
		})
	}) : /* @__PURE__ */ F.jsxs("div", {
		className: "stack",
		children: [
			e.claimable && /* @__PURE__ */ F.jsxs(z, {
				title: "跨设备管理",
				description: "把这道题加进账号，换个设备也能管理。原管理链接仍然有效。",
				children: [e.canClaim ? /* @__PURE__ */ F.jsx(Cl, {
					icon: ct,
					disabled: o,
					onClick: () => f(async () => {
						await R(L + "/claim", { method: "POST" }), await t();
					}),
					children: "加进我的题目"
				}) : /* @__PURE__ */ F.jsx(F.Fragment, { children: /* @__PURE__ */ F.jsx(Cl, {
					icon: bt,
					onClick: () => {
						l(/* @__PURE__ */ F.jsx(_u, { onSignedIn: async () => {
							r.current?.close(), await t();
						} })), r.current?.showModal();
					},
					children: "登录后绑定"
				}) }), /* @__PURE__ */ F.jsx(B, { children: i })]
			}),
			e.accountOwned && !e.claimable && /* @__PURE__ */ F.jsxs(z, {
				title: "账号管理",
				children: [/* @__PURE__ */ F.jsx("p", { children: "这道题已保存到你的账号。" }), /* @__PURE__ */ F.jsx(I, {
					asChild: !0,
					variant: "secondary",
					children: /* @__PURE__ */ F.jsxs("a", {
						href: "/account",
						children: [/* @__PURE__ */ F.jsx(bt, {}), "我的信息"]
					})
				})]
			}),
			e.publicListing && /* @__PURE__ */ F.jsxs(z, {
				title: "首页展示",
				children: [
					/* @__PURE__ */ F.jsx("p", {
						className: "hint",
						children: "撤下后，首页就看不到这道题了。已经发出去的投票链接还能打开。"
					}),
					/* @__PURE__ */ F.jsx(Cl, {
						variant: "secondary",
						disabled: o,
						onClick: () => f(async () => {
							await R(L + "/public-listing", { method: "DELETE" }), await t();
						}),
						children: "从首页撤下"
					}),
					/* @__PURE__ */ F.jsx(B, { children: i })
				]
			}),
			e.aiEnabled && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx(gu, {
				data: e,
				kind: "judgment"
			}), /* @__PURE__ */ F.jsx(gu, {
				data: e,
				kind: "feedback"
			})] }),
			/* @__PURE__ */ F.jsx(hu, {
				data: e,
				setNotice: n,
				refresh: t
			}),
			/* @__PURE__ */ F.jsxs(z, {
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
								await R(L, { method: "DELETE" }), d(!0);
							});
						},
						children: [/* @__PURE__ */ F.jsx(gt, {}), "删除这道题"]
					}),
					/* @__PURE__ */ F.jsx(B, { children: i })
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
function hu({ data: e, refresh: t }) {
	let [n, r] = T.useState(""), i = {
		wechat: "微信",
		generic: "普通分享",
		unknown: "来源不明"
	};
	return /* @__PURE__ */ F.jsx(z, {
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
							await R(L + "/share-links", {
								method: "POST",
								body: { channel: "wechat" }
							}), await t();
						} catch (e) {
							r(e.message);
						} finally {
							n.disabled = !1;
						}
					},
					children: [/* @__PURE__ */ F.jsx(ut, {}), "生成微信分享链接"]
				}),
				/* @__PURE__ */ F.jsx(iu, {
					label: "投票链接",
					path: "/p/" + hl
				}),
				e.shares.filter((e) => !e.revoked).map((e) => /* @__PURE__ */ F.jsxs("div", {
					className: "stack border-t border-border pt-4",
					children: [/* @__PURE__ */ F.jsx(iu, {
						label: i[e.channel] + "分享链接",
						path: "/s/" + e.id,
						track: () => R(L + "/share-links/" + e.id + "/copy", { method: "POST" })
					}), /* @__PURE__ */ F.jsxs(I, {
						type: "button",
						variant: "secondary",
						className: "self-start",
						onClick: async (n) => {
							let i = n.currentTarget;
							if (confirm("停用后，收到这个链接的人就打不开了。")) {
								i.disabled = !0;
								try {
									await R(L + "/share-links/" + e.id, { method: "DELETE" }), await t();
								} catch (e) {
									r(e.message);
								} finally {
									i.disabled = !1;
								}
							}
						},
						children: [/* @__PURE__ */ F.jsx(St, {}), "停用这个链接"]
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
				/* @__PURE__ */ F.jsx(B, { children: n })
			]
		})
	});
}
function gu({ data: e, kind: t }) {
	let n = t === "judgment", r = n && e.options.some((e) => e.hasImage), [i, a] = T.useState(""), [o, s] = T.useState(!1), [c, l] = T.useState(!1), [u, d] = T.useState(e.ai?.find((e) => e.kind === t)), [f, p] = T.useState(""), [m, h] = T.useState(!1), g = (t) => e.options[t - 1]?.label;
	return /* @__PURE__ */ F.jsxs(z, {
		title: n ? "AI 建议" : "AI 反馈摘要",
		children: [/* @__PURE__ */ F.jsxs("form", {
			className: "stack",
			onSubmit: async function(e) {
				e.preventDefault(), h(!0), p("");
				try {
					let e = await R(L + "/ai/" + t, {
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
					children: [/* @__PURE__ */ F.jsx(sl, {
						htmlFor: "context-" + t,
						children: "补充条件（选填）"
					}), /* @__PURE__ */ F.jsx(ll, {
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
					children: [/* @__PURE__ */ F.jsx(rl, {
						id: "include-images-" + t,
						checked: o,
						onCheckedChange: (e) => s(e === !0)
					}), /* @__PURE__ */ F.jsx(sl, {
						className: "checkbox-label",
						htmlFor: "include-images-" + t,
						children: "同时提交候选图片"
					})]
				}),
				/* @__PURE__ */ F.jsxs("div", {
					className: "flex min-h-11 items-start gap-3",
					children: [/* @__PURE__ */ F.jsx(rl, {
						id: "ai-consent-" + t,
						checked: c,
						onCheckedChange: (e) => l(e === !0)
					}), /* @__PURE__ */ F.jsx(sl, {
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
				/* @__PURE__ */ F.jsx(B, { children: f })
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
function _u({ onSignedIn: e }) {
	let [t, n] = T.useState(""), [r, i] = T.useState(""), [a, o] = T.useState(!1), [s, c] = T.useState(!1), [l, u] = T.useState(""), d = T.useRef(null);
	async function f() {
		if (d.current?.reportValidity()) {
			c(!0), u("");
			try {
				await R("/api/auth/otp", {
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
				await R("/api/auth/verify", {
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
				children: [/* @__PURE__ */ F.jsx(sl, {
					htmlFor: "login-email",
					children: "邮箱"
				}), /* @__PURE__ */ F.jsx(il, {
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
					/* @__PURE__ */ F.jsx(sl, {
						htmlFor: "login-code",
						children: "邮件验证码"
					}),
					/* @__PURE__ */ F.jsx(il, {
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
					children: [/* @__PURE__ */ F.jsx(Ee, {}), a ? "重新发送登录邮件" : "发送登录邮件"]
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
			/* @__PURE__ */ F.jsx(B, { children: l })
		]
	});
}
function vu() {
	let [e, t] = T.useState(null), [n, r] = T.useState(null), [i, a] = T.useState(""), o = Math.max(1, Number(ul.get("questionsPage")) || 1), s = Math.max(1, Number(ul.get("participatedPage")) || 1), c = T.useCallback(async () => {
		let e = await R("/api/account");
		t(e), e.email && r(await R("/api/account/polls?questionsPage=" + o + "&participatedPage=" + s));
	}, []);
	T.useEffect(() => {
		c().catch((e) => a(e.message));
	}, [c]);
	async function l() {
		await R("/api/auth/logout", { method: "POST" }), t({
			enabled: !0,
			email: ""
		}), r(null);
	}
	return e ? /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(Sl, {
			title: "我的信息",
			subtitle: "登录后，换个设备也能管理保存到账号里的题目。"
		}), e.enabled ? e.email ? /* @__PURE__ */ F.jsxs("div", {
			className: "stack",
			children: [/* @__PURE__ */ F.jsxs(z, {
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
						children: [/* @__PURE__ */ F.jsx(we, {}), "退出登录"]
					}),
					/* @__PURE__ */ F.jsx(B, { children: i })
				]
			}), n && /* @__PURE__ */ F.jsxs(F.Fragment, { children: [/* @__PURE__ */ F.jsx(yu, {
				title: "我参与过的投票",
				items: n.participated,
				currentPage: n.participatedPage,
				hasNext: n.participatedHasNext,
				makeHref: (e) => "/account?questionsPage=" + n.questionsPage + "&participatedPage=" + e,
				empty: "你参与过的投票会显示在这里。",
				participated: !0
			}), /* @__PURE__ */ F.jsx(yu, {
				title: "我的问题足迹",
				items: n.polls,
				currentPage: n.questionsPage,
				hasNext: n.questionsHasNext,
				makeHref: (e) => "/account?questionsPage=" + e + "&participatedPage=" + n.participatedPage,
				empty: "你发起的问题会显示在这里。登录后发布的问题，以及当前浏览器里发起的问题都会收录。"
			})] })]
		}) : /* @__PURE__ */ F.jsx(z, {
			title: "邮箱登录",
			children: /* @__PURE__ */ F.jsx(_u, { onSignedIn: () => {
				location.reload();
			} })
		}) : /* @__PURE__ */ F.jsxs(z, {
			title: "邮箱登录",
			children: [/* @__PURE__ */ F.jsx("p", { children: "邮箱登录暂未开放。" }), /* @__PURE__ */ F.jsx(I, {
				asChild: !0,
				children: /* @__PURE__ */ F.jsxs("a", {
					href: "/new",
					children: [/* @__PURE__ */ F.jsx(ot, {}), "发个问题"]
				})
			})]
		})]
	}) : /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(Sl, {
			title: "我的信息",
			subtitle: "正在查看登录状态。"
		}), /* @__PURE__ */ F.jsx(B, { children: i })]
	});
}
function yu({ title: e, items: t = [], currentPage: n, hasNext: r, makeHref: i, empty: a, participated: o = !1 }) {
	let s = (e) => new Date(e).toLocaleString("zh-CN", {
		month: "numeric",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
	return /* @__PURE__ */ F.jsxs(z, {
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
						}), /* @__PURE__ */ F.jsx(uo, {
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
							children: [/* @__PURE__ */ F.jsx(se, {}), "上一页"]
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
							children: ["下一页", /* @__PURE__ */ F.jsx(D, {})]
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
					children: [/* @__PURE__ */ F.jsx(D, {}), "去看看大家在选什么"]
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
					children: [/* @__PURE__ */ F.jsx(ot, {}), "发个问题"]
				})
			})
		]
	});
}
function bu() {
	let [e, t] = T.useState(""), [n, r] = T.useState(null), [i, a] = T.useState(""), [o, s] = T.useState(!1);
	async function c() {
		s(!0), a("");
		try {
			r(await R("/api/ops/reports", { headers: { Authorization: "Bearer " + e } }));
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
				await R("/api/ops/polls/" + t.poll + "/takedown", {
					method: "POST",
					headers: { Authorization: "Bearer " + e }
				}), await c();
			} catch (e) {
				a(e.message), s(!1);
			}
		}
	}
	return /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [
			/* @__PURE__ */ F.jsx(Sl, { title: "处理举报" }),
			/* @__PURE__ */ F.jsx(z, {
				title: "运营凭证",
				children: /* @__PURE__ */ F.jsxs("div", {
					className: "stack",
					children: [
						/* @__PURE__ */ F.jsx(sl, {
							htmlFor: "operator-token",
							children: "运营凭证"
						}),
						/* @__PURE__ */ F.jsx(il, {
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
						/* @__PURE__ */ F.jsx(B, { children: i })
					]
				})
			}),
			n && /* @__PURE__ */ F.jsx(z, {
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
								}), e.handled ? /* @__PURE__ */ F.jsx(uo, {
									variant: "muted",
									children: "已处理"
								}) : /* @__PURE__ */ F.jsxs(I, {
									variant: "destructive",
									disabled: o,
									onClick: () => l(e),
									children: [/* @__PURE__ */ F.jsx(gt, {}), "下架这道题"]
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
function xu() {
	return /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(Sl, { title: "隐私说明" }), /* @__PURE__ */ F.jsxs(z, {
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
function Su() {
	let [e, t] = T.useState("正在确认你的登录链接。");
	return T.useEffect(() => {
		let e = new URLSearchParams(location.hash.slice(1)), n = e.get("access_token"), r = e.get("type"), i = e.has("error") || e.has("error_code") || ul.has("error") || ul.has("error_code");
		history.replaceState(null, "", "/auth/callback"), i || !n || r && ![
			"magiclink",
			"signup",
			"email"
		].includes(r) ? t("这个登录链接无效或已过期。") : R("/api/auth/callback", {
			method: "POST",
			body: { accessToken: n }
		}).then((e) => location.replace(e.returnTo === "/new" ? "/new" : "/account")).catch((e) => t(e.status && e.status < 500 ? e.message : "暂时无法确认登录，请重新发送登录邮件。"));
	}, []), /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(Sl, { title: e }), e !== "正在确认你的登录链接。" && /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			className: "self-start",
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/account",
				children: [/* @__PURE__ */ F.jsx(Ee, {}), "重新发送登录邮件"]
			})
		})]
	});
}
function Cu() {
	return /* @__PURE__ */ F.jsxs(Tl, {
		narrow: !0,
		children: [/* @__PURE__ */ F.jsx(Sl, { title: "这个分享链接已经失效了。" }), /* @__PURE__ */ F.jsx(I, {
			asChild: !0,
			className: "self-start",
			children: /* @__PURE__ */ F.jsxs("a", {
				href: "/",
				children: [/* @__PURE__ */ F.jsx(se, {}), "回首页"]
			})
		})]
	});
}
Ct.createRoot(document.querySelector("#app")).render(/* @__PURE__ */ F.jsx(function() {
	wl(), T.useEffect(() => {
		document.querySelector("#app")?.setAttribute("aria-busy", "false");
	}, []);
	let e = dl === "auth" && fl === "callback" || !dl && pl.has("access_token");
	return dl === "new" ? /* @__PURE__ */ F.jsx(ru, {}) : dl === "p" || ml ? /* @__PURE__ */ F.jsx(cu, {}) : dl === "account" ? /* @__PURE__ */ F.jsx(vu, {}) : dl === "privacy" ? /* @__PURE__ */ F.jsx(xu, {}) : dl === "ops" ? /* @__PURE__ */ F.jsx(bu, {}) : dl === "s" ? /* @__PURE__ */ F.jsx(Cu, {}) : e ? /* @__PURE__ */ F.jsx(Su, {}) : /* @__PURE__ */ F.jsx(nu, {});
}, {}));
