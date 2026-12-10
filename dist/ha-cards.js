// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, f = globalThis, p = f.trustedTypes, re = p ? p.emptyScript : "", ie = f.reactiveElementPolyfillSupport, m = (e, t) => e, h = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? re : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ae = (e, t) => !l(e, t), g = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: ae
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var _ = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = g) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? g;
	}
	static _$Ei() {
		if (this.hasOwnProperty(m("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(m("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(m("properties"))) {
			let e = this.properties, t = [...ee(e), ...te(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? h : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? h : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ae)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
_.elementStyles = [], _.shadowRootOptions = { mode: "open" }, _[m("elementProperties")] = /* @__PURE__ */ new Map(), _[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: _ }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var v = globalThis, y = (e) => e, b = v.trustedTypes, x = b ? b.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, S = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, oe = "?" + C, se = `<${oe}>`, w = document, T = () => w.createComment(""), E = (e) => e === null || typeof e != "object" && typeof e != "function", D = Array.isArray, ce = (e) => D(e) || typeof e?.[Symbol.iterator] == "function", O = "[ 	\n\f\r]", k = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, A = /-->/g, j = />/g, M = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), N = /'/g, P = /"/g, F = /^(?:script|style|textarea|title)$/i, I = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), L = Symbol.for("lit-noChange"), R = Symbol.for("lit-nothing"), z = /* @__PURE__ */ new WeakMap(), B = w.createTreeWalker(w, 129);
function V(e, t) {
	if (!D(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return x === void 0 ? t : x.createHTML(t);
}
var le = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = k;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === k ? c[1] === "!--" ? o = A : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = M) : (F.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = M) : o = j : o === M ? c[0] === ">" ? (o = i ?? k, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? M : c[3] === "\"" ? P : N) : o === P || o === N ? o = M : o === A || o === j ? o = k : (o = M, i = void 0);
		let d = o === M && e[t + 1].startsWith("/>") ? " " : "";
		a += o === k ? n + se : l >= 0 ? (r.push(s), n.slice(0, l) + S + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [V(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, H = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = le(t, n);
		if (this.el = e.createElement(l, r), B.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = B.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(S)) {
					let t = u[o++], n = i.getAttribute(e).split(C), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? de : r[1] === "?" ? fe : r[1] === "@" ? pe : G
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (F.test(i.tagName)) {
					let e = i.textContent.split(C), t = e.length - 1;
					if (t > 0) {
						i.textContent = b ? b.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], T()), B.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], T());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === oe) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(C, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += C.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = w.createElement("template");
		return n.innerHTML = e, n;
	}
};
function U(e, t, n = e, r) {
	if (t === L) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = E(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = U(e, i._$AS(e, t.values), i, r)), t;
}
var ue = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? w).importNode(t, !0);
		B.currentNode = r;
		let i = B.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new W(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new me(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = B.nextNode(), a++);
		}
		return B.currentNode = w, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, W = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = R, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = U(this, e, t), E(e) ? e === R || e == null || e === "" ? (this._$AH !== R && this._$AR(), this._$AH = R) : e !== this._$AH && e !== L && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ce(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== R && E(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = H.createElement(V(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ue(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = z.get(e.strings);
		return t === void 0 && z.set(e.strings, t = new H(e)), t;
	}
	k(t) {
		D(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(T()), this.O(T()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = y(e).nextSibling;
			y(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, G = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = R, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = R;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = U(this, e, t, 0), a = !E(e) || e !== this._$AH && e !== L, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = U(this, r[n + o], t, o), s === L && (s = this._$AH[o]), a ||= !E(s) || s !== this._$AH[o], s === R ? e = R : e !== R && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === R ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, de = class extends G {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === R ? void 0 : e;
	}
}, fe = class extends G {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== R);
	}
}, pe = class extends G {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = U(this, e, t, 0) ?? R) === L) return;
		let n = this._$AH, r = e === R && n !== R || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== R && (n === R || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, me = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		U(this, e);
	}
};
(0, v.litHtmlPolyfillSupport)?.(H, W), (v.litHtmlVersions ??= []).push("3.3.3");
var he = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new W(t.insertBefore(T(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, K = globalThis, q = class extends _ {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = he(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return L;
	}
};
q._$litElement$ = !0, q.finalized = !0, K.litElementHydrateSupport?.({ LitElement: q }), (0, K.litElementPolyfillSupport)?.({ LitElement: q }), (K.litElementVersions ??= []).push("4.2.2");
// src/entity-table/resolve.ts
var J = "–", ge = /* @__PURE__ */ new Set(["unavailable", "unknown"]);
function _e(e) {
	if (!Array.isArray(e.columns) || e.columns.length === 0) throw Error("entity-table-card: columns fehlt oder ist leer");
	if (!Array.isArray(e.rows)) throw Error("entity-table-card: rows fehlt");
	e.rows.forEach((t, n) => {
		let r = n + 1;
		if (t.repeat) {
			let { from: e, to: n } = t.repeat;
			if (!Number.isInteger(e) || !Number.isInteger(n) || e > n) throw Error(`entity-table-card: Zeile ${r}: repeat braucht ganze Zahlen from <= to`);
		}
		let i = (t.cells ?? []).reduce((e, t) => e + (t && typeof t == "object" ? t.colspan ?? 1 : 1), 0);
		if (i > e.columns.length) throw Error(`entity-table-card: Zeile ${r} hat ${i} Zellen, aber nur ${e.columns.length} Spalten`);
	});
}
function Y(e, t) {
	return typeof e == "string" ? e.replaceAll("{nn}", String(t).padStart(2, "0")).replaceAll("{n}", String(t)) : Array.isArray(e) ? e.map((e) => Y(e, t)) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, Y(n, t)])) : e;
}
function X(e) {
	let t = [];
	return e.forEach((e, n) => {
		if (!e.repeat) {
			t.push({ row: e });
			return;
		}
		let { repeat: r, ...i } = e;
		for (let e = r.from; e <= r.to; e++) t.push({
			row: Y(i, e),
			group: n
		});
	}), t;
}
function ve(e) {
	return e.locale?.language ?? e.language ?? "de";
}
function ye(e, t, n) {
	let r = t === void 0 ? {
		maximumFractionDigits: 2,
		useGrouping: !1
	} : {
		minimumFractionDigits: t,
		maximumFractionDigits: t,
		useGrouping: !1
	};
	return new Intl.NumberFormat(n, r).format(e);
}
function Z(e, t, n) {
	for (let r of e ?? []) if (r.state !== void 0) {
		if (r.state === t) return r.color;
	} else if (n !== void 0 && !(r.from !== void 0 && n < r.from) && !(r.to !== void 0 && n >= r.to)) return r.color;
}
function be(e, t) {
	let n = t.states[e.entity];
	if (!n) return {
		text: J,
		unit: "",
		title: `${e.entity} (nicht gefunden)`
	};
	let r = typeof n.attributes.friendly_name == "string" ? n.attributes.friendly_name : e.entity, i = e.attribute === void 0 ? n.state : n.attributes[e.attribute], a = i == null ? "" : String(i), o = e.factor ?? 1, s;
	s = e.unit === void 0 ? o === 1 && e.attribute === void 0 && typeof n.attributes.unit_of_measurement == "string" ? n.attributes.unit_of_measurement : "" : e.unit ?? "";
	let c = e.state_map?.[a];
	if (c !== void 0) {
		let t = typeof c == "string" ? { text: c } : c, n = t.color === null ? void 0 : t.color ?? Z(e.colors, a, void 0) ?? e.color;
		return {
			text: t.text ?? a,
			unit: "",
			color: n,
			title: r
		};
	}
	if (ge.has(a)) return {
		text: J,
		unit: "",
		title: r
	};
	let l = a.trim() === "" ? NaN : Number(a);
	if (Number.isNaN(l)) return {
		text: a === "" ? J : a,
		unit: s,
		color: Z(e.colors, a, void 0) ?? e.color,
		title: r
	};
	let u = l * o, d = e.precision === void 0 ? u : Number(u.toFixed(e.precision));
	return {
		text: ye(u, e.precision, ve(t)),
		unit: s,
		color: Z(e.colors, a, d) ?? e.color,
		title: r,
		numeric: d
	};
}
var xe = [
	"attribute",
	"precision",
	"factor",
	"unit",
	"color",
	"colors",
	"state_map"
];
function Se(e) {
	let t = {};
	for (let n of xe) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
function Ce(e, t, n, r) {
	let i = {
		parts: [],
		separator: "/",
		suffix: "",
		align: t,
		colspan: 1,
		small: !1,
		bold: !1
	};
	if (e == null) return i;
	if (typeof e == "string") return {
		...i,
		parts: [{ text: e }]
	};
	let a = e, o = {
		...i,
		separator: a.separator ?? "/",
		align: a.align ?? t,
		colspan: a.colspan ?? 1,
		small: a.small ?? !1,
		bold: a.bold ?? !1
	}, s = {
		...n,
		...Se(a)
	}, c = [];
	a.entity && c.push({
		...s,
		entity: a.entity
	});
	for (let e of a.entities ?? []) c.push(typeof e == "string" ? {
		...s,
		entity: e
	} : {
		...s,
		...e
	});
	if (c.length === 0) return o.parts = [{
		text: a.text ?? "",
		color: a.color
	}], o;
	let l = c.map((e) => ({
		spec: e,
		value: be(e, r)
	}));
	return o.parts = l.map(({ spec: e, value: t }) => {
		let n = {
			text: t.text,
			entity: e.entity
		};
		return t.color !== void 0 && (n.color = t.color), t.title !== void 0 && (n.title = t.title), t.numeric !== void 0 && (n.numeric = t.numeric), n;
	}), o.suffix = l.find(({ value: e }) => e.unit !== "")?.value.unit ?? "", a.text && o.parts.unshift({ text: a.text }), o;
}
function we(e) {
	return e && typeof e == "object" ? e.highlight : void 0;
}
function Te(e, t) {
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		e.group !== void 0 && n.set(e.group, [...n.get(e.group) ?? [], t]);
	});
	for (let r of n.values()) (e[r[0]].row.cells ?? []).forEach((e, n) => {
		let i = we(e);
		if (!i) return;
		let a = r.map((e) => {
			let r = t[e], i = r.kind === "cells" ? r.cells[n]?.parts.find((e) => e.entity) : void 0;
			return i && i.numeric !== void 0 ? {
				part: i,
				value: i.numeric
			} : void 0;
		}).filter((e) => e !== void 0);
		if (a.length < 2) return;
		let o = a.map((e) => e.value), s = Math.max(...o), c = Math.min(...o);
		if (s === c) return;
		let l = a.find((e) => e.value === s), u = a.find((e) => e.value === c);
		i.max && l && (l.part.color = i.max), i.min && u && (u.part.color = i.min);
	});
}
function Ee(e, t) {
	let n = X(e.rows), r = e.defaults ?? {}, i = e.columns.length, a = n.map(({ row: n }) => {
		if (n.separator) return {
			kind: "separator",
			colspan: i
		};
		let a = 0;
		return {
			kind: "cells",
			cells: (n.cells ?? []).map((n) => {
				let i = Ce(n, e.columns[a]?.align ?? (a === 0 ? "left" : "right"), r, t);
				return a += i.colspan, i;
			})
		};
	});
	return Te(n, a), a;
}
function De(e) {
	let t = /* @__PURE__ */ new Set();
	for (let { row: n } of X(e.rows)) for (let e of n.cells ?? []) if (e && typeof e == "object") {
		e.entity && t.add(e.entity);
		for (let n of e.entities ?? []) t.add(typeof n == "string" ? n : n.entity);
	}
	return [...t];
}
// src/entity-table/entity-table-card.ts
var Oe = "0.2.1", ke = class extends q {
	constructor(...e) {
		super(...e), this._entities = [];
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 }
		};
	}
	setConfig(e) {
		_e(e), this._config = e, this._entities = De(e);
	}
	static getStubConfig() {
		return {
			columns: [{ name: "Name" }, {
				name: "Wert",
				align: "right"
			}],
			rows: [{ cells: ["Sonne", { entity: "sun.sun" }] }]
		};
	}
	getCardSize() {
		return Math.max(1, Math.ceil((this._config?.rows.length ?? 1) / 2));
	}
	getGridOptions() {
		return {
			columns: 12,
			min_columns: 6
		};
	}
	shouldUpdate(e) {
		if (e.has("_config")) return !0;
		if (!e.has("hass")) return !1;
		let t = e.get("hass");
		return !t || !this.hass || t.locale?.language !== this.hass.locale?.language || this._entities.some((e) => t.states[e] !== this.hass.states[e]);
	}
	_openMoreInfo(e, t) {
		e.stopPropagation(), this.dispatchEvent(new CustomEvent("hass-more-info", {
			detail: { entityId: t },
			bubbles: !0,
			composed: !0
		}));
	}
	_onKey(e, t) {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), this._openMoreInfo(e, t));
	}
	_renderPart(e) {
		let t = e.color ? `color: ${e.color}` : "";
		if (!e.entity) return I`<span style=${t}>${e.text}</span>`;
		let n = e.entity;
		return I`<span
      class="value"
      role="button"
      tabindex="0"
      title=${e.title ?? n}
      style=${t}
      @click=${(e) => this._openMoreInfo(e, n)}
      @keydown=${(e) => this._onKey(e, n)}
      >${e.text}</span
    >`;
	}
	_renderCell(e) {
		let t = e.parts.filter((e) => !e.entity), n = e.parts.filter((e) => e.entity), r = I`${t.map((e) => this._renderPart(e))}${t.length && n.length ? " " : R}${n.map((t, n) => I`${n > 0 ? e.separator : R}${this._renderPart(t)}`)}${e.suffix ? I`&nbsp;${e.suffix}` : R}`;
		return I`<td class=${e.bold ? "bold" : ""} style="text-align: ${e.align}" colspan=${e.colspan}>${e.small ? I`<small>${r}</small>` : r}</td>`;
	}
	render() {
		if (!this._config || !this.hass) return R;
		let e = this._config, t = Ee(e, this.hass), n = e.columns.some((e) => e.name);
		return I`<ha-card .header=${e.title}>
      <div class="content ${e.title ? "titled" : ""}">
        <table>
          ${n ? I`<thead>
                <tr>
                  ${e.columns.map((e, t) => I`<th
                        style="text-align: ${e.align ?? (t === 0 ? "left" : "right")}; ${e.width ? `width: ${e.width}` : ""}"
                      >
                        ${e.name ?? ""}
                      </th>`)}
                </tr>
              </thead>` : R}
          <tbody>
            ${t.map((e) => e.kind === "separator" ? I`<tr class="separator"><td colspan=${e.colspan}><hr /></td></tr>` : I`<tr>${e.cells.map((e) => this._renderCell(e))}</tr>`)}
          </tbody>
        </table>
      </div>
    </ha-card>`;
	}
	static {
		this.styles = o`
    .content {
      padding: 8px 16px 16px;
    }
    .content.titled {
      padding-top: 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th {
      font-weight: 500;
      padding: 2px 4px;
    }
    td {
      padding: 1px 4px;
      white-space: nowrap;
    }
    td.bold {
      font-weight: 500;
    }
    tr.separator td {
      padding: 0;
    }
    hr {
      border: none;
      border-top: 1px solid var(--divider-color);
      margin: 4px 0;
    }
    .value {
      cursor: pointer;
      border-radius: 3px;
    }
    .value:hover,
    .value:focus-visible {
      outline: none;
      text-decoration: underline dotted;
      background: var(--secondary-background-color);
    }
  `;
	}
};
customElements.get("entity-table-card") || customElements.define("entity-table-card", ke), window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "entity-table-card") || window.customCards.push({
	type: "entity-table-card",
	name: "Entity Table Card",
	description: "Tabelle aus Entitäten; jeder Wert öffnet das Verlaufs-Popup",
	preview: !1,
	documentationURL: "https://github.com/jgatringer/ha-cards"
}), console.info(`%c entity-table-card %c ${Oe} `, "background:#03a9f4;color:#fff", "background:#555;color:#fff");
// src/multitab/normalize.ts
var Ae = {
	"--mdc-theme-primary": "active_color",
	"--mdc-tab-color-default": "inactive_color",
	"--mdc-tab-text-label-color-default": "inactive_color",
	"--mdc-typography-button-font-size": "font_size",
	"--mdc-icon-size": "icon_size",
	"--mdc-tab-height": "tab_height",
	"--mdc-tab-horizontal-padding": "tab_padding"
}, je = [
	"title",
	"icon",
	"grid_options",
	"layout_options",
	"visibility"
];
function Me(e) {
	if ("styles" in e || "options" in e || "attributes" in e) return !0;
	let t = e.tabs;
	return Array.isArray(t) && t.some((e) => e && typeof e == "object" && "attributes" in e);
}
function Ne(e) {
	let t = {};
	for (let [n, r] of Object.entries(e ?? {})) {
		let e = Ae[n];
		e && e !== "compact" && t[e] === void 0 && (t[e] = r);
	}
	return t;
}
function Pe(e) {
	let t = {};
	return e.attributes?.label !== void 0 && (t.label = e.attributes.label), e.attributes?.icon !== void 0 && (t.icon = e.attributes.icon), e.card !== void 0 && (t.card = e.card), t;
}
function Fe(e) {
	if (!e || !Array.isArray(e.tabs)) throw Error("multitab-card: tabs fehlt");
	if (!Me(e)) return {
		...e,
		tabs: e.tabs.map((e) => ({ ...e }))
	};
	let t = e, n = {
		type: t.type,
		tabs: t.tabs.map(Pe)
	};
	for (let e of je) t[e] !== void 0 && (n[e] = t[e]);
	let r = Ne(t.styles);
	(t.attributes?.minWidth === !0 || t.tabs.length > 0 && t.tabs.every((e) => e.attributes?.minWidth === !0)) && (r.compact = !0), Object.keys(r).length > 0 && (n.style = r);
	let i = t.options?.defaultTabIndex;
	return typeof i == "number" && (n.default_tab = i), n;
}
function Ie(e) {
	if (!Array.isArray(e.tabs) || e.tabs.length === 0) throw Error("multitab-card: mindestens ein Tab nötig");
	e.tabs.forEach((e, t) => {
		if (e.card !== void 0 && (typeof e.card != "object" || typeof e.card.type != "string")) throw Error(`multitab-card: Tab ${t + 1} hat eine Karte ohne type`);
	});
}
function Le(e, t) {
	let n = e.tabs.length;
	if (e.remember && t !== void 0 && t >= 0 && t < n) return t;
	let r = e.default_tab ?? 0;
	return r >= 0 && r < n ? r : 0;
}
function Re(e) {
	let t = e.tabs.map((e, t) => e.label ?? e.icon ?? String(t));
	return `multitab-card:${e.title ?? ""}:${t.join("|")}`;
}
// src/multitab/multitab-card-editor.ts
var ze = {
	title: "Titel",
	icon: "Symbol",
	default_tab: "Start-Tab (0 = erster)",
	remember: "Zuletzt gewählten Tab merken",
	style: "Aussehen",
	active_color: "Farbe aktiver Tab",
	inactive_color: "Farbe übrige Tabs",
	font_size: "Schriftgröße",
	icon_size: "Symbolgröße",
	tab_height: "Tab-Höhe",
	tab_padding: "Innenabstand links/rechts",
	compact: "Tabs nur so breit wie ihr Inhalt",
	label: "Name"
}, Be = {
	active_color: "CSS-Farbe, z. B. orange oder #ff9800",
	inactive_color: "CSS-Farbe, z. B. rgba(0, 102, 255, 0.8)",
	font_size: "z. B. 12px",
	icon_size: "z. B. 18px",
	tab_height: "z. B. 28px",
	tab_padding: "z. B. 2px"
}, Q = { text: {} }, Ve = [
	{
		type: "grid",
		name: "",
		schema: [{
			name: "title",
			selector: Q
		}, {
			name: "icon",
			selector: { icon: {} }
		}]
	},
	{
		type: "grid",
		name: "",
		schema: [{
			name: "default_tab",
			selector: { number: {
				min: 0,
				mode: "box"
			} }
		}, {
			name: "remember",
			selector: { boolean: {} }
		}]
	},
	{
		type: "expandable",
		name: "style",
		title: "Aussehen",
		schema: [{
			type: "grid",
			name: "",
			schema: [
				{
					name: "active_color",
					selector: Q
				},
				{
					name: "inactive_color",
					selector: Q
				},
				{
					name: "font_size",
					selector: Q
				},
				{
					name: "icon_size",
					selector: Q
				},
				{
					name: "tab_height",
					selector: Q
				},
				{
					name: "tab_padding",
					selector: Q
				}
			]
		}, {
			name: "compact",
			selector: { boolean: {} }
		}]
	}
], He = [{
	type: "grid",
	name: "",
	schema: [{
		name: "label",
		selector: Q
	}, {
		name: "icon",
		selector: { icon: {} }
	}]
}], Ue;
function We() {
	return Ue ||= (async () => {
		if (customElements.get("hui-card-element-editor") && customElements.get("hui-card-picker")) return;
		let e = (await window.loadCardHelpers()).createCardElement({
			type: "vertical-stack",
			cards: []
		});
		await (customElements.get("hui-vertical-stack-card") ?? e.constructor).getConfigElement();
	})();
}
function Ge(e) {
	let t = { ...e };
	for (let e of ["title", "icon"]) (t[e] === "" || t[e] === void 0) && delete t[e];
	if ((t.default_tab === void 0 || t.default_tab === 0) && delete t.default_tab, t.remember || delete t.remember, t.style) {
		let e = {};
		for (let [n, r] of Object.entries(t.style)) r !== "" && r !== void 0 && r !== !1 && (e[n] = r);
		Object.keys(e).length > 0 ? t.style = e : delete t.style;
	}
	return t.tabs = t.tabs.map((e) => {
		let t = {};
		return e.label && (t.label = e.label), e.icon && (t.icon = e.icon), e.card && (t.card = e.card), t;
	}), t;
}
function Ke(e, t, n) {
	if (n < 0 || n >= e.length || t === n) return e;
	let r = [...e], [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
var qe = class extends q {
	constructor(...e) {
		super(...e), this._selected = 0, this._picking = !1, this._ready = !1, this._computeLabel = (e) => ze[e.name] ?? e.name, this._computeHelper = (e) => Be[e.name];
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			lovelace: { attribute: !1 },
			_config: { state: !0 },
			_selected: { state: !0 },
			_picking: { state: !0 },
			_ready: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = Fe(e), this._selected >= this._config.tabs.length && (this._selected = Math.max(0, this._config.tabs.length - 1));
	}
	connectedCallback() {
		super.connectedCallback(), We().then(() => {
			this._ready = !0;
		}).catch((e) => {
			console.error("multitab-card: Karteneditor von Home Assistant nicht ladbar", e), this._ready = !0;
		});
	}
	_emit(e) {
		this._config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: Ge(e) },
			bubbles: !0,
			composed: !0
		}));
	}
	_generalChanged(e) {
		if (e.stopPropagation(), !this._config) return;
		let t = e.detail.value;
		this._emit({
			...this._config,
			...t,
			tabs: this._config.tabs
		});
	}
	_tabChanged(e) {
		if (e.stopPropagation(), !this._config) return;
		let t = [...this._config.tabs];
		t[this._selected] = {
			...t[this._selected],
			...e.detail.value
		}, this._emit({
			...this._config,
			tabs: t
		});
	}
	_cardChanged(e) {
		if (e.stopPropagation(), !this._config) return;
		let t = [...this._config.tabs];
		t[this._selected] = {
			...t[this._selected],
			card: e.detail.config
		}, this._picking = !1, this._emit({
			...this._config,
			tabs: t
		});
	}
	_addTab() {
		if (!this._config) return;
		let e = [...this._config.tabs, { label: `Tab ${this._config.tabs.length + 1}` }];
		this._selected = e.length - 1, this._picking = !0, this._emit({
			...this._config,
			tabs: e
		});
	}
	_removeTab() {
		if (!this._config || this._config.tabs.length <= 1) return;
		let e = this._config.tabs.filter((e, t) => t !== this._selected);
		this._selected = Math.min(this._selected, e.length - 1), this._picking = !1, this._emit({
			...this._config,
			tabs: e
		});
	}
	_move(e) {
		if (!this._config) return;
		let t = this._selected + e, n = Ke(this._config.tabs, this._selected, t);
		n !== this._config.tabs && (this._selected = t, this._emit({
			...this._config,
			tabs: n
		}));
	}
	_selectTab(e) {
		this._selected = e, this._picking = !1;
	}
	_renderCardArea(e) {
		return this._ready ? this._picking || !e.card ? I`${e.card ? I`<button class="link" @click=${() => this._picking = !1}>Abbrechen, Karte behalten</button>` : R}
        <hui-card-picker .hass=${this.hass} .lovelace=${this.lovelace} @config-changed=${this._cardChanged}></hui-card-picker>` : I`<hui-card-element-editor
      .hass=${this.hass}
      .lovelace=${this.lovelace}
      .value=${e.card}
      @config-changed=${this._cardChanged}
    ></hui-card-element-editor>` : I`<div class="hint">Lade Karteneditor …</div>`;
	}
	render() {
		let e = this._config;
		if (!e || !this.hass) return R;
		let t = e.tabs[this._selected] ?? {}, n = {
			title: e.title ?? "",
			icon: e.icon ?? "",
			default_tab: e.default_tab ?? 0,
			remember: e.remember ?? !1,
			style: e.style ?? {}
		};
		return I`
      <ha-form
        .hass=${this.hass}
        .data=${n}
        .schema=${Ve}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._generalChanged}
      ></ha-form>

      <div class="tabbar">
        <div class="tabs">
          ${e.tabs.map((e, t) => I`<button
              class="tab ${t === this._selected ? "active" : ""}"
              @click=${() => this._selectTab(t)}
              title=${e.label ?? ""}
            >
              ${e.icon ? I`<ha-icon .icon=${e.icon}></ha-icon>` : R}<span
                >${e.label || `Tab ${t + 1}`}</span
              >
            </button>`)}
        </div>
        <button class="icon" title="Tab hinzufügen" @click=${this._addTab}><ha-icon icon="mdi:plus"></ha-icon></button>
      </div>

      <div class="toolbar">
        <ha-form
          class="tabform"
          .hass=${this.hass}
          .data=${{
			label: t.label ?? "",
			icon: t.icon ?? ""
		}}
          .schema=${He}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._tabChanged}
        ></ha-form>
        <div class="actions">
          <button class="icon" title="Nach links" ?disabled=${this._selected === 0} @click=${() => this._move(-1)}>
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </button>
          <button
            class="icon"
            title="Nach rechts"
            ?disabled=${this._selected === e.tabs.length - 1}
            @click=${() => this._move(1)}
          >
            <ha-icon icon="mdi:arrow-right"></ha-icon>
          </button>
          <button class="icon" title="Andere Karte wählen" @click=${() => this._picking = !0}>
            <ha-icon icon="mdi:swap-horizontal"></ha-icon>
          </button>
          <button
            class="icon danger"
            title="Tab löschen"
            ?disabled=${e.tabs.length <= 1}
            @click=${this._removeTab}
          >
            <ha-icon icon="mdi:delete"></ha-icon>
          </button>
        </div>
      </div>

      <div class="card">${this._renderCardArea(t)}</div>
    `;
	}
	static {
		this.styles = o`
    :host {
      display: block;
    }
    .tabbar {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 16px;
      border-bottom: 1px solid var(--divider-color);
    }
    .tabs {
      display: flex;
      flex: 1;
      overflow-x: auto;
    }
    .tab {
      position: relative;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 8px 12px;
      border: none;
      background: none;
      cursor: pointer;
      white-space: nowrap;
      font-family: inherit;
      font-size: 14px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 18px;
    }
    .tab.active {
      color: var(--primary-color);
    }
    .tab.active::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: currentColor;
    }
    .toolbar {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin: 12px 0;
    }
    .tabform {
      flex: 1;
    }
    .actions {
      display: flex;
      gap: 2px;
      padding-top: 8px;
    }
    button.icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border: none;
      border-radius: 50%;
      background: none;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    button.icon:hover:not([disabled]) {
      background: var(--secondary-background-color);
    }
    button.icon[disabled] {
      opacity: 0.35;
      cursor: default;
    }
    button.icon.danger {
      color: var(--error-color);
    }
    button.link {
      border: none;
      background: none;
      color: var(--primary-color);
      cursor: pointer;
      padding: 0 0 8px;
      font-family: inherit;
    }
    .card {
      border-left: 2px solid var(--divider-color);
      padding-left: 12px;
    }
    .hint {
      color: var(--secondary-text-color);
      padding: 8px 0;
    }
  `;
	}
};
customElements.get("multitab-card-editor") || customElements.define("multitab-card-editor", qe);
// src/multitab/multitab-card.ts
var Je = {
	active_color: "--multitab-active-color",
	inactive_color: "--multitab-inactive-color",
	font_size: "--multitab-font-size",
	icon_size: "--multitab-icon-size",
	tab_height: "--multitab-tab-height",
	tab_padding: "--multitab-tab-padding"
};
function Ye(e) {
	return Object.entries(Je).map(([t, n]) => {
		let r = e?.[t];
		return r ? `${n}: ${r};` : void 0;
	}).filter((e) => e !== void 0).join(" ");
}
var $;
function Xe() {
	if (!$) {
		if (!window.loadCardHelpers) return Promise.reject(/* @__PURE__ */ Error("loadCardHelpers fehlt (nicht in Home Assistant?)"));
		$ = window.loadCardHelpers();
	}
	return $;
}
var Ze = class extends q {
	constructor(...e) {
		super(...e), this._selected = 0, this._cards = [], this._generation = 0, this.editMode = !1, this.preview = !1;
	}
	static {
		this.properties = {
			_config: { state: !0 },
			_selected: { state: !0 },
			editMode: { type: Boolean },
			preview: { type: Boolean }
		};
	}
	setConfig(e) {
		let t = Fe(e);
		Ie(t), this._config = t, this._cards = [], this._generation++, this._selected = Le(t, this._readRemembered(t));
	}
	set hass(e) {
		this._hass = e;
		for (let t of this._cards) t && e && (t.hass = e);
	}
	get hass() {
		return this._hass;
	}
	static getConfigElement() {
		return document.createElement("multitab-card-editor");
	}
	static getStubConfig() {
		return { tabs: [{
			label: "Tab 1",
			icon: "mdi:numeric-1-box-outline",
			card: {
				type: "markdown",
				content: "Erster Tab"
			}
		}, {
			label: "Tab 2",
			icon: "mdi:numeric-2-box-outline",
			card: {
				type: "markdown",
				content: "Zweiter Tab"
			}
		}] };
	}
	async getCardSize() {
		let e = this._cards[this._selected];
		return (e?.getCardSize ? await e.getCardSize() : 3) + 1;
	}
	_readRemembered(e) {
		if (e.remember) try {
			let t = window.localStorage.getItem(Re(e));
			return t === null ? void 0 : Number(t);
		} catch {
			return;
		}
	}
	_remember(e) {
		if (this._config?.remember) try {
			window.localStorage.setItem(Re(this._config), String(e));
		} catch {}
	}
	async _createCard(e) {
		let t = this._config?.tabs[e]?.card;
		if (!t) return;
		let n = this._generation, r;
		try {
			r = (await Xe()).createCardElement(t);
		} catch (e) {
			r = this._errorCard(String(e), t);
		}
		n === this._generation && (this._attach(r, e, t), this.requestUpdate());
	}
	_attach(e, t, n) {
		this._hass && (e.hass = this._hass), (this.editMode || this.preview) && (e.preview = !0), e.addEventListener("ll-rebuild", (e) => {
			e.stopPropagation(), this._rebuild(t, n);
		}, { once: !0 }), this._cards[t] = e;
	}
	async _rebuild(e, t) {
		let n = this._generation, r = await Xe();
		n === this._generation && (this._attach(r.createCardElement(t), e, t), this.requestUpdate());
	}
	_errorCard(e, t) {
		let n = document.createElement("hui-error-card");
		return n.setConfig?.({
			type: "error",
			error: e,
			origConfig: t
		}), n;
	}
	_select(e) {
		e !== this._selected && (this._selected = e, this._remember(e), this.dispatchEvent(new CustomEvent("iron-resize", {
			bubbles: !0,
			composed: !0
		})));
	}
	_onKeydown(e) {
		let t = this._config?.tabs.length ?? 0;
		if (t === 0) return;
		let n;
		e.key === "ArrowRight" ? n = (this._selected + 1) % t : e.key === "ArrowLeft" ? n = (this._selected - 1 + t) % t : e.key === "Home" ? n = 0 : e.key === "End" && (n = t - 1), n !== void 0 && (e.preventDefault(), this._select(n), (this.shadowRoot?.querySelectorAll(".tab"))?.[n]?.focus());
	}
	willUpdate(e) {
		if (this._config) {
			if (e.has("editMode") || e.has("preview")) for (let e of this._cards) e && (e.preview = this.editMode || this.preview);
			!this._cards[this._selected] && this._config.tabs[this._selected]?.card && this._createCard(this._selected);
		}
	}
	render() {
		let e = this._config;
		if (!e) return R;
		let t = this._selected, n = this._cards[t], r = e.tabs[t];
		return I`<div class="root ${e.style?.compact ? "compact" : ""}" style=${Ye(e.style)}>
      ${e.title ? I`<div class="title">${e.icon ? I`<ha-icon .icon=${e.icon}></ha-icon>` : R}${e.title}</div>` : R}
      <div class="tabs" role="tablist" @keydown=${this._onKeydown}>
        ${e.tabs.map((e, n) => I`<button
            class="tab ${n === t ? "active" : ""}"
            role="tab"
            aria-selected=${n === t ? "true" : "false"}
            tabindex=${n === t ? "0" : "-1"}
            title=${e.label ?? ""}
            @click=${() => this._select(n)}
          >
            ${e.icon ? I`<ha-icon .icon=${e.icon}></ha-icon>` : R}
            ${e.label ? I`<span class="label">${e.label}</span>` : R}
          </button>`)}
      </div>
      <div class="panel" role="tabpanel">
        ${n ?? (r?.card ? R : I`<div class="empty">Keine Karte in diesem Tab</div>`)}
      </div>
    </div>`;
	}
	static {
		this.styles = o`
    :host {
      display: block;
    }
    .title {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 4px 4px;
      font-size: var(--ha-card-header-font-size, 20px);
      color: var(--ha-card-header-color, var(--primary-text-color));
    }
    .tabs {
      display: flex;
      overflow-x: auto;
      scrollbar-width: none;
      border-bottom: 1px solid var(--divider-color);
      margin-bottom: 8px;
    }
    .tabs::-webkit-scrollbar {
      display: none;
    }
    .tab {
      flex: 1 1 0;
      min-width: max-content;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: var(--multitab-tab-height, 40px);
      padding: 0 var(--multitab-tab-padding, 12px);
      border: none;
      background: none;
      cursor: pointer;
      font-family: inherit;
      font-size: var(--multitab-font-size, 14px);
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      white-space: nowrap;
      color: var(--multitab-inactive-color, var(--secondary-text-color));
      --mdc-icon-size: var(--multitab-icon-size, 20px);
      -webkit-tap-highlight-color: transparent;
    }
    .compact .tabs {
      column-gap: 8px;
    }
    .compact .tab {
      flex: 0 0 auto;
    }
    .tab:hover {
      background: var(--secondary-background-color);
    }
    .tab:focus-visible {
      outline: 2px solid var(--multitab-active-color, var(--primary-color));
      outline-offset: -2px;
    }
    .tab.active {
      color: var(--multitab-active-color, var(--primary-color));
    }
    .tab.active::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: currentColor;
    }
    .empty {
      padding: 16px;
      color: var(--secondary-text-color);
    }
  `;
	}
};
customElements.get("multitab-card") || customElements.define("multitab-card", Ze), window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "multitab-card") || window.customCards.push({
	type: "multitab-card",
	name: "Multitab Card",
	description: "Tabs mit beliebigen Karten, verschachtelbar, mit grafischem Editor",
	preview: !0,
	documentationURL: "https://github.com/jgatringer/ha-cards"
});
