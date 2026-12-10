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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: ee, getOwnPropertySymbols: te, getPrototypeOf: ne } = Object, f = globalThis, re = f.trustedTypes, ie = re ? re.emptyScript : "", ae = f.reactiveElementPolyfillSupport, p = (e, t) => e, m = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ie : null;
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
}, oe = (e, t) => !l(e, t), se = {
	attribute: !0,
	type: String,
	converter: m,
	reflect: !1,
	useDefault: !1,
	hasChanged: oe
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var h = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = se) {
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
		return this.elementProperties.get(e) ?? se;
	}
	static _$Ei() {
		if (this.hasOwnProperty(p("elementProperties"))) return;
		let e = ne(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(p("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(p("properties"))) {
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
			let i = (n.converter?.toAttribute === void 0 ? m : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? m : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? oe)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
h.elementStyles = [], h.shadowRootOptions = { mode: "open" }, h[p("elementProperties")] = /* @__PURE__ */ new Map(), h[p("finalized")] = /* @__PURE__ */ new Map(), ae?.({ ReactiveElement: h }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var g = globalThis, ce = (e) => e, _ = g.trustedTypes, le = _ ? _.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ue = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, de = "?" + v, fe = `<${de}>`, y = document, b = () => y.createComment(""), x = (e) => e === null || typeof e != "object" && typeof e != "function", S = Array.isArray, pe = (e) => S(e) || typeof e?.[Symbol.iterator] == "function", C = "[ 	\n\f\r]", w = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, he = />/g, T = RegExp(`>|${C}(?:([^\\s"'>=/]+)(${C}*=${C}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, E = /"/g, D = /^(?:script|style|textarea|title)$/i, O = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), k = Symbol.for("lit-noChange"), A = Symbol.for("lit-nothing"), _e = /* @__PURE__ */ new WeakMap(), j = y.createTreeWalker(y, 129);
function ve(e, t) {
	if (!S(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return le === void 0 ? t : le.createHTML(t);
}
var ye = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = w;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === w ? c[1] === "!--" ? o = me : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = T) : (D.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = T) : o = he : o === T ? c[0] === ">" ? (o = i ?? w, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? T : c[3] === "\"" ? E : ge) : o === E || o === ge ? o = T : o === me || o === he ? o = w : (o = T, i = void 0);
		let d = o === T && e[t + 1].startsWith("/>") ? " " : "";
		a += o === w ? n + fe : l >= 0 ? (r.push(s), n.slice(0, l) + ue + n.slice(l) + v + d) : n + v + (l === -2 ? t : d);
	}
	return [ve(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, M = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ye(t, n);
		if (this.el = e.createElement(l, r), j.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = j.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ue)) {
					let t = u[o++], n = i.getAttribute(e).split(v), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? xe : r[1] === "?" ? Se : r[1] === "@" ? Ce : F
					}), i.removeAttribute(e);
				} else e.startsWith(v) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (D.test(i.tagName)) {
					let e = i.textContent.split(v), t = e.length - 1;
					if (t > 0) {
						i.textContent = _ ? _.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], b()), j.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], b());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === de) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(v, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += v.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = y.createElement("template");
		return n.innerHTML = e, n;
	}
};
function N(e, t, n = e, r) {
	if (t === k) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = x(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = N(e, i._$AS(e, t.values), i, r)), t;
}
var be = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? y).importNode(t, !0);
		j.currentNode = r;
		let i = j.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new P(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new we(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = j.nextNode(), a++);
		}
		return j.currentNode = y, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, P = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = N(this, e, t), x(e) ? e === A || e == null || e === "" ? (this._$AH !== A && this._$AR(), this._$AH = A) : e !== this._$AH && e !== k && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? pe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== A && x(this._$AH) ? this._$AA.nextSibling.data = e : this.T(y.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = M.createElement(ve(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new be(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = _e.get(e.strings);
		return t === void 0 && _e.set(e.strings, t = new M(e)), t;
	}
	k(t) {
		S(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(b()), this.O(b()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ce(e).nextSibling;
			ce(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, F = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = A, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = A;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = N(this, e, t, 0), a = !x(e) || e !== this._$AH && e !== k, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = N(this, r[n + o], t, o), s === k && (s = this._$AH[o]), a ||= !x(s) || s !== this._$AH[o], s === A ? e = A : e !== A && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, xe = class extends F {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === A ? void 0 : e;
	}
}, Se = class extends F {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== A);
	}
}, Ce = class extends F {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = N(this, e, t, 0) ?? A) === k) return;
		let n = this._$AH, r = e === A && n !== A || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== A && (n === A || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, we = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		N(this, e);
	}
};
(0, g.litHtmlPolyfillSupport)?.(M, P), (g.litHtmlVersions ??= []).push("3.3.3");
var Te = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new P(t.insertBefore(b(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, I = globalThis, L = class extends h {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Te(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return k;
	}
};
L._$litElement$ = !0, L.finalized = !0, I.litElementHydrateSupport?.({ LitElement: L }), (0, I.litElementPolyfillSupport)?.({ LitElement: L }), (I.litElementVersions ??= []).push("4.2.2");
// src/entity-table/editor-model.ts
function R(e) {
	return e.separator ? "separator" : e.repeat ? "repeat" : "cells";
}
function Ee(e) {
	return e == null ? "empty" : typeof e == "string" ? "text" : e.entities && e.entities.length > 0 ? "entities" : e.entity ? "entity" : "text";
}
function De(e) {
	let t = Ee(e);
	if (typeof e == "string") return {
		kind: t,
		text: e
	};
	if (!e) return { kind: t };
	let n = { kind: t }, r = (t) => {
		e[t] !== void 0 && e[t] !== null && (n[t] = e[t]);
	};
	return [
		"text",
		"entity",
		"separator",
		"attribute",
		"factor",
		"precision",
		"color",
		"align",
		"colspan",
		"small",
		"bold"
	].forEach((e) => r(e)), e.entities && (n.entities = e.entities.map((e) => typeof e == "string" ? e : e.entity)), e.unit === null || e.unit === "" ? n.hide_unit = !0 : e.unit !== void 0 && (n.unit = e.unit), e.highlight?.max && (n.highlight_max = e.highlight.max), e.highlight?.min && (n.highlight_min = e.highlight.min), n;
}
function z(e) {
	return e != null && e !== "" && !(typeof e == "number" && Number.isNaN(e));
}
function Oe(e, t) {
	if (e.kind === "empty") return null;
	let n = t && typeof t == "object" ? t : {}, r = {};
	if (e.kind === "entity") z(e.entity) && (r.entity = e.entity);
	else if (e.kind === "entities") {
		let t = new Map((n.entities ?? []).map((e) => [typeof e == "string" ? e : e.entity, e]));
		r.entities = (e.entities ?? []).filter(z).map((e) => t.get(e) ?? e), z(e.separator) && e.separator !== "/" && (r.separator = e.separator);
	}
	z(e.text) && (r.text = e.text), e.kind !== "text" && (z(e.attribute) && (r.attribute = e.attribute), z(e.factor) && e.factor !== 1 && (r.factor = e.factor), z(e.precision) && (r.precision = e.precision), e.hide_unit ? r.unit = null : z(e.unit) && (r.unit = e.unit), n.colors && (r.colors = n.colors), n.state_map && (r.state_map = n.state_map), (z(e.highlight_max) || z(e.highlight_min)) && (r.highlight = {}, z(e.highlight_max) && (r.highlight.max = e.highlight_max), z(e.highlight_min) && (r.highlight.min = e.highlight_min))), z(e.color) && (r.color = e.color), z(e.align) && (r.align = e.align), z(e.colspan) && e.colspan !== 1 && (r.colspan = e.colspan), e.small && (r.small = !0), e.bold && (r.bold = !0);
	let i = Object.keys(r);
	return e.kind === "text" && i.length === 1 && i[0] === "text" ? r.text ?? "" : e.kind === "text" && i.length === 0 ? "" : r;
}
function ke(e) {
	return Object.entries(e ?? {}).map(([e, t]) => {
		let n = typeof t == "string" ? { text: t } : t, r = { state: e };
		return n.text !== void 0 && (r.text = n.text), n.color === null ? r.no_color = !0 : n.color !== void 0 && (r.color = n.color), r;
	});
}
function Ae(e) {
	if (e.length === 0) return;
	let t = {};
	for (let n of e) {
		let e = n.state ?? "";
		if (n.no_color || z(n.color)) {
			let r = {};
			z(n.text) && (r.text = n.text), r.color = n.no_color ? null : n.color, t[e] = r;
		} else t[e] = n.text ?? "";
	}
	return t;
}
function je(e) {
	let t = e.map((e) => {
		let t = { color: e.color };
		return z(e.state) ? t.state = e.state : (z(e.from) && (t.from = e.from), z(e.to) && (t.to = e.to)), t;
	}).filter((e) => z(e.color));
	return t.length > 0 ? t : void 0;
}
function Me(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	let t = (e) => e.slice(e.indexOf(".") + 1);
	if (e.entities && e.entities.length > 0) {
		let n = e.entities[0], r = t(typeof n == "string" ? n : n.entity);
		return e.entities.length > 1 ? `${r} +${e.entities.length - 1}` : r;
	}
	return e.entity ? t(e.entity) : e.text ?? "";
}
function B(e, t, n) {
	if (n < 0 || n >= e.length || t === n) return e;
	let r = [...e], [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
function V(e, t) {
	return e.map((e) => e.separator ? e : {
		...e,
		cells: t([...e.cells ?? []])
	});
}
function Ne(e) {
	return {
		...e,
		columns: [...e.columns, { align: "right" }]
	};
}
function Pe(e, t) {
	return e.columns.length <= 1 ? e : {
		...e,
		columns: e.columns.filter((e, n) => n !== t),
		rows: V(e.rows, (e) => e.filter((e, n) => n !== t))
	};
}
function Fe(e, t, n) {
	let r = B(e.columns, t, n);
	if (r === e.columns) return e;
	let i = e.columns.length;
	return {
		...e,
		columns: r,
		rows: V(e.rows, (e) => H(B([...e, ...Array(Math.max(0, i - e.length)).fill(null)], t, n)))
	};
}
function Ie(e, t, n) {
	let r = [...e.columns];
	return r[t] = n, {
		...e,
		columns: r
	};
}
function H(e) {
	let t = [...e];
	for (; t.length > 0 && t[t.length - 1] === null;) t.pop();
	return t;
}
var Le = {
	row: "New row",
	repeat: "Row {n}"
};
function Re(e, t, n = Le) {
	if (e === "separator") return { separator: !0 };
	let r = Array(t).fill(null);
	return r[0] = e === "repeat" ? n.repeat : n.row, e === "repeat" ? {
		repeat: {
			from: 1,
			to: 4
		},
		cells: r
	} : { cells: r };
}
function ze(e, t, n, r) {
	let i = [...e.rows];
	return i.splice(n ?? i.length, 0, Re(t, e.columns.length, r)), {
		...e,
		rows: i
	};
}
function Be(e, t) {
	return {
		...e,
		rows: e.rows.filter((e, n) => n !== t)
	};
}
function Ve(e, t) {
	let n = [...e.rows];
	return n.splice(t + 1, 0, structuredClone(n[t])), {
		...e,
		rows: n
	};
}
function He(e, t, n) {
	let r = B(e.rows, t, n);
	return r === e.rows ? e : {
		...e,
		rows: r
	};
}
function Ue(e, t, n, r, i) {
	let a = [...e.rows], o = a[t];
	if (n === "separator") a[t] = { separator: !0 };
	else {
		let s = o.separator ? Re("cells", e.columns.length, i).cells : o.cells;
		a[t] = n === "repeat" ? {
			repeat: r ?? o.repeat ?? {
				from: 1,
				to: 4
			},
			cells: s
		} : { cells: s };
	}
	return {
		...e,
		rows: a
	};
}
function We(e, t, n, r) {
	let i = [...e.rows], a = [...i[t].cells ?? []];
	for (; a.length <= n;) a.push(null);
	return a[n] = r, i[t] = {
		...i[t],
		cells: H(a)
	}, {
		...e,
		rows: i
	};
}
function Ge(e, t, n, r, i) {
	let a = e.rows[t].cells?.[n], o = a && typeof a == "object" ? { ...a } : typeof a == "string" ? { text: a } : {};
	return i === void 0 ? delete o[r] : o[r] = i, We(e, t, n, o);
}
// src/i18n.ts
var U = {
	"common.move_left": "Move left",
	"common.move_right": "Move right",
	"common.move_up": "Move up",
	"common.move_down": "Move down",
	"multitab.description": "Tabs with any cards, nestable, with a visual editor",
	"multitab.empty_tab": "No card in this tab",
	"multitab.stub_first": "First tab",
	"multitab.stub_second": "Second tab",
	"multitab.field.title": "Title",
	"multitab.field.icon": "Icon",
	"multitab.field.default_tab": "Start tab (0 = first)",
	"multitab.field.remember": "Remember the last selected tab",
	"multitab.field.style": "Appearance",
	"multitab.field.active_color": "Active tab colour",
	"multitab.field.inactive_color": "Other tabs colour",
	"multitab.field.font_size": "Font size",
	"multitab.field.icon_size": "Icon size",
	"multitab.field.tab_height": "Tab height",
	"multitab.field.tab_padding": "Padding left/right",
	"multitab.field.compact": "Tabs only as wide as their content",
	"multitab.field.label": "Name",
	"multitab.helper.active_color": "CSS colour, e.g. orange or #ff9800",
	"multitab.helper.inactive_color": "CSS colour, e.g. rgba(0, 102, 255, 0.8)",
	"multitab.helper.font_size": "e.g. 12px",
	"multitab.helper.icon_size": "e.g. 18px",
	"multitab.helper.tab_height": "e.g. 28px",
	"multitab.helper.tab_padding": "e.g. 2px",
	"multitab.loading_editor": "Loading card editor …",
	"multitab.keep_card": "Cancel, keep card",
	"multitab.add_tab": "Add tab",
	"multitab.change_card": "Choose another card",
	"multitab.delete_tab": "Delete tab",
	"table.description": "Table of entities; every value opens the history popup",
	"table.stub_first_column": "Name",
	"table.stub_second_column": "Value",
	"table.stub_row": "Sun",
	"table.field.title": "Title",
	"table.field.name": "Name",
	"table.field.align": "Alignment",
	"table.field.width": "Width",
	"table.field.row_kind": "Row type",
	"table.field.repeat_from": "from (n)",
	"table.field.repeat_to": "to (n)",
	"table.field.from": "from",
	"table.field.to": "to",
	"table.field.kind": "Content",
	"table.field.text": "Text",
	"table.field.entity": "Entity",
	"table.field.entities": "Entities",
	"table.field.entities_text": "Entities (comma separated)",
	"table.field.separator": "Separator",
	"table.field.attribute": "Attribute instead of state",
	"table.field.factor": "Factor",
	"table.field.precision": "Decimals",
	"table.field.unit": "Unit",
	"table.field.hide_unit": "Hide unit",
	"table.field.color": "Colour",
	"table.field.colspan": "Span columns",
	"table.field.small": "Small",
	"table.field.bold": "Bold",
	"table.field.highlight_max": "Colour of highest value",
	"table.field.highlight_min": "Colour of lowest value",
	"table.field.state": "State",
	"table.field.no_color": "no colour",
	"table.helper.width": "CSS, e.g. 32% or 80px",
	"table.helper.factor": "e.g. 1000 for V → mV",
	"table.helper.unit": "empty = unit of the entity (only without factor)",
	"table.helper.color": "CSS colour, e.g. red or #3399ff",
	"table.helper.separator": "default /",
	"table.helper.entity": "In repeated rows: {n} = 1, 2 …, {nn} = 01, 02 …",
	"table.helper.entities_text": "{n} = 1, 2 …, {nn} = 01, 02 …",
	"table.helper.from": "from this value (after factor)",
	"table.helper.to": "up to below this value",
	"table.helper.state": "empty = empty state",
	"table.align.default": "Column default",
	"table.align.left": "left",
	"table.align.center": "centre",
	"table.align.right": "right",
	"table.kind.empty": "empty",
	"table.kind.text": "Text",
	"table.kind.entity": "Entity",
	"table.kind.entities": "Several entities",
	"table.row_kind.cells": "Row",
	"table.row_kind.repeat": "Repeated row",
	"table.row_kind.separator": "Divider",
	"table.section.value": "Value",
	"table.section.highlight": "Highlight highest and lowest value of the column",
	"table.section.display": "Display",
	"table.columns": "Columns",
	"table.column": "Column {n}",
	"table.add_column": "Add column",
	"table.delete_column": "Delete column with all its cells",
	"table.rows": "Rows",
	"table.rows_hint": "Click a cell to edit it, the row number for the row",
	"table.row": "Row {n}",
	"table.repeat_row_title": "Repeated row {from}–{to}",
	"table.edit_row": "Edit row",
	"table.copy_row": "Copy row",
	"table.delete_row": "Delete row",
	"table.new_row": "New row",
	"table.new_repeat_row": "Row {n}",
	"table.cell": "Cell: row {row}, {column}",
	"table.color_rules": "Colour rules",
	"table.color_rules_hint": "first match wins: range from–to or a state",
	"table.add_rule": "Add rule",
	"table.delete_rule": "Delete rule",
	"table.state_map": "State texts",
	"table.state_map_hint": "e.g. on → yes, off → no in red",
	"table.add_state": "Add state",
	"table.delete_state": "Delete state"
}, Ke = {
	en: U,
	de: {
		"common.move_left": "Nach links",
		"common.move_right": "Nach rechts",
		"common.move_up": "Nach oben",
		"common.move_down": "Nach unten",
		"multitab.description": "Tabs mit beliebigen Karten, verschachtelbar, mit grafischem Editor",
		"multitab.empty_tab": "Keine Karte in diesem Tab",
		"multitab.stub_first": "Erster Tab",
		"multitab.stub_second": "Zweiter Tab",
		"multitab.field.title": "Titel",
		"multitab.field.icon": "Symbol",
		"multitab.field.default_tab": "Start-Tab (0 = erster)",
		"multitab.field.remember": "Zuletzt gewählten Tab merken",
		"multitab.field.style": "Aussehen",
		"multitab.field.active_color": "Farbe aktiver Tab",
		"multitab.field.inactive_color": "Farbe übrige Tabs",
		"multitab.field.font_size": "Schriftgröße",
		"multitab.field.icon_size": "Symbolgröße",
		"multitab.field.tab_height": "Tab-Höhe",
		"multitab.field.tab_padding": "Innenabstand links/rechts",
		"multitab.field.compact": "Tabs nur so breit wie ihr Inhalt",
		"multitab.field.label": "Name",
		"multitab.helper.active_color": "CSS-Farbe, z. B. orange oder #ff9800",
		"multitab.helper.inactive_color": "CSS-Farbe, z. B. rgba(0, 102, 255, 0.8)",
		"multitab.helper.font_size": "z. B. 12px",
		"multitab.helper.icon_size": "z. B. 18px",
		"multitab.helper.tab_height": "z. B. 28px",
		"multitab.helper.tab_padding": "z. B. 2px",
		"multitab.loading_editor": "Lade Karteneditor …",
		"multitab.keep_card": "Abbrechen, Karte behalten",
		"multitab.add_tab": "Tab hinzufügen",
		"multitab.change_card": "Andere Karte wählen",
		"multitab.delete_tab": "Tab löschen",
		"table.description": "Tabelle aus Entitäten, jeder Wert öffnet das Verlaufs-Popup",
		"table.stub_first_column": "Name",
		"table.stub_second_column": "Wert",
		"table.stub_row": "Sonne",
		"table.field.title": "Titel",
		"table.field.name": "Name",
		"table.field.align": "Ausrichtung",
		"table.field.width": "Breite",
		"table.field.row_kind": "Zeilenart",
		"table.field.repeat_from": "von (n)",
		"table.field.repeat_to": "bis (n)",
		"table.field.from": "von",
		"table.field.to": "bis",
		"table.field.kind": "Inhalt",
		"table.field.text": "Text",
		"table.field.entity": "Entität",
		"table.field.entities": "Entitäten",
		"table.field.entities_text": "Entitäten (mit Komma getrennt)",
		"table.field.separator": "Trenner",
		"table.field.attribute": "Attribut statt Zustand",
		"table.field.factor": "Faktor",
		"table.field.precision": "Nachkommastellen",
		"table.field.unit": "Einheit",
		"table.field.hide_unit": "Einheit ausblenden",
		"table.field.color": "Farbe",
		"table.field.colspan": "Spalten überspannen",
		"table.field.small": "Klein",
		"table.field.bold": "Fett",
		"table.field.highlight_max": "Farbe Höchstwert",
		"table.field.highlight_min": "Farbe Tiefstwert",
		"table.field.state": "Zustand",
		"table.field.no_color": "ohne Farbe",
		"table.helper.width": "CSS, z. B. 32% oder 80px",
		"table.helper.factor": "z. B. 1000 für V → mV",
		"table.helper.unit": "leer = Einheit der Entität (nur ohne Faktor)",
		"table.helper.color": "CSS-Farbe, z. B. red oder #3399ff",
		"table.helper.separator": "Vorgabe /",
		"table.helper.entity": "In Wiederholzeilen: {n} = 1, 2 …, {nn} = 01, 02 …",
		"table.helper.entities_text": "{n} = 1, 2 …, {nn} = 01, 02 …",
		"table.helper.from": "ab diesem Wert (nach Faktor)",
		"table.helper.to": "bis unter diesem Wert",
		"table.helper.state": "leer = leerer Zustand",
		"table.align.default": "Vorgabe der Spalte",
		"table.align.left": "links",
		"table.align.center": "Mitte",
		"table.align.right": "rechts",
		"table.kind.empty": "leer",
		"table.kind.text": "Text",
		"table.kind.entity": "Entität",
		"table.kind.entities": "Mehrere Entitäten",
		"table.row_kind.cells": "Zeile",
		"table.row_kind.repeat": "Wiederholzeile",
		"table.row_kind.separator": "Trennlinie",
		"table.section.value": "Wert",
		"table.section.highlight": "Höchst- und Tiefstwert der Spalte markieren",
		"table.section.display": "Darstellung",
		"table.columns": "Spalten",
		"table.column": "Spalte {n}",
		"table.add_column": "Spalte hinzufügen",
		"table.delete_column": "Spalte mit allen Zellen löschen",
		"table.rows": "Zeilen",
		"table.rows_hint": "Zelle anklicken zum Bearbeiten, Zeilennummer für die Zeile",
		"table.row": "Zeile {n}",
		"table.repeat_row_title": "Wiederholzeile {from}–{to}",
		"table.edit_row": "Zeile bearbeiten",
		"table.copy_row": "Zeile kopieren",
		"table.delete_row": "Zeile löschen",
		"table.new_row": "Neue Zeile",
		"table.new_repeat_row": "Zeile {n}",
		"table.cell": "Zelle: Zeile {row}, {column}",
		"table.color_rules": "Farbregeln",
		"table.color_rules_hint": "erste passende gilt: Bereich von–bis oder ein Zustand",
		"table.add_rule": "Regel hinzufügen",
		"table.delete_rule": "Regel löschen",
		"table.state_map": "Zustandstexte",
		"table.state_map_hint": "z. B. on → ein, off → aus in Rot",
		"table.add_state": "Zustand hinzufügen",
		"table.delete_state": "Zustand löschen"
	}
};
function qe(e) {
	let t = e ?? {};
	return (t.locale?.language ?? t.language ?? globalThis.navigator?.language ?? "en").split("-")[0].toLowerCase();
}
function W(e, t, n = {}) {
	return ((Ke[qe(e)] ?? U)[t] ?? U[t]).replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t]) : e);
}
function G(e, t) {
	return (Ke[qe(e)] ?? U)[t] ?? U[t];
}
// src/entity-table/entity-table-card-editor.ts
var Je = (e, t) => [
	...t ? [{
		value: "",
		label: e("table.align.default")
	}] : [],
	{
		value: "left",
		label: e("table.align.left")
	},
	{
		value: "center",
		label: e("table.align.center")
	},
	{
		value: "right",
		label: e("table.align.right")
	}
], Ye = (e) => [
	"empty",
	"text",
	"entity",
	"entities"
].map((t) => ({
	value: t,
	label: e(`table.kind.${t}`)
})), Xe = (e) => [
	"cells",
	"repeat",
	"separator"
].map((t) => ({
	value: t,
	label: e(`table.row_kind.${t}`)
})), K = { text: {} }, q = (e) => ({ select: {
	mode: "dropdown",
	options: e
} }), Ze = (e) => [{
	name: "name",
	selector: K
}, {
	type: "grid",
	name: "",
	schema: [{
		name: "align",
		required: !0,
		selector: q(Je(e, !1))
	}, {
		name: "width",
		selector: K
	}]
}], Qe = [{
	type: "grid",
	name: "",
	schema: [
		{
			name: "from",
			selector: { number: {
				mode: "box",
				step: "any"
			} }
		},
		{
			name: "to",
			selector: { number: {
				mode: "box",
				step: "any"
			} }
		},
		{
			name: "state",
			selector: K
		},
		{
			name: "color",
			selector: K
		}
	]
}], $e = [{
	type: "grid",
	name: "",
	schema: [
		{
			name: "state",
			selector: K
		},
		{
			name: "text",
			selector: K
		},
		{
			name: "color",
			selector: K
		},
		{
			name: "no_color",
			selector: { boolean: {} }
		}
	]
}];
function et(e, t, n) {
	let r = [{
		name: "kind",
		required: !0,
		selector: q(Ye(e))
	}];
	return t === "empty" || (t === "text" ? r.push({
		name: "text",
		selector: K
	}) : (t === "entity" ? r.push({
		name: "entity",
		selector: n ? K : { entity: {} }
	}) : (r.push(n ? {
		name: "entities_text",
		selector: K
	} : {
		name: "entities",
		selector: { entity: { multiple: !0 } }
	}), r.push({
		name: "separator",
		selector: K
	})), r.push({
		name: "text",
		selector: K
	}), r.push({
		type: "expandable",
		name: "",
		title: e("table.section.value"),
		expanded: !0,
		schema: [{
			type: "grid",
			name: "",
			schema: [
				{
					name: "factor",
					selector: { number: {
						mode: "box",
						step: "any"
					} }
				},
				{
					name: "precision",
					selector: { number: {
						mode: "box",
						min: 0,
						max: 6
					} }
				},
				{
					name: "unit",
					selector: K
				},
				{
					name: "hide_unit",
					selector: { boolean: {} }
				}
			]
		}, {
			name: "attribute",
			selector: K
		}]
	}), n && r.push({
		type: "expandable",
		name: "",
		title: e("table.section.highlight"),
		schema: [{
			type: "grid",
			name: "",
			schema: [{
				name: "highlight_max",
				selector: K
			}, {
				name: "highlight_min",
				selector: K
			}]
		}]
	})), r.push({
		type: "expandable",
		name: "",
		title: e("table.section.display"),
		schema: [{
			type: "grid",
			name: "",
			schema: [
				{
					name: "color",
					selector: K
				},
				{
					name: "align",
					selector: q(Je(e, !0))
				},
				{
					name: "colspan",
					selector: { number: {
						mode: "box",
						min: 1,
						max: 12
					} }
				},
				{
					name: "small",
					selector: { boolean: {} }
				},
				{
					name: "bold",
					selector: { boolean: {} }
				}
			]
		}]
	})), r;
}
var tt = class extends L {
	constructor(...e) {
		super(...e), this._t = (e, t) => W(this.hass, e, t), this._label = (e) => G(this.hass, `table.field.${e.name}`) ?? e.name, this._helper = (e) => G(this.hass, `table.helper.${e.name}`), this._rowTexts = () => ({
			row: this._t("table.new_row"),
			repeat: this._t("table.new_repeat_row")
		});
	}
	static {
		this.properties = {
			hass: { attribute: !1 },
			_config: { state: !0 },
			_selection: { state: !0 }
		};
	}
	setConfig(e) {
		this._config = e, this._clampSelection();
	}
	_clampSelection() {
		let e = this._selection, t = this._config;
		e && t && (e.kind === "column" && e.index >= t.columns.length && (this._selection = void 0), e.kind !== "column" && e.row >= t.rows.length && (this._selection = void 0));
	}
	_emit(e) {
		this._config = e, this._clampSelection(), this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e },
			bubbles: !0,
			composed: !0
		}));
	}
	_form(e, t, n) {
		return O`<ha-form
      .hass=${this.hass}
      .data=${e}
      .schema=${t}
      .computeLabel=${this._label}
      .computeHelper=${this._helper}
      @value-changed=${(e) => {
			e.stopPropagation(), n(e.detail.value);
		}}
    ></ha-form>`;
	}
	_iconButton(e, t, n, r = !1, i = !1) {
		return O`<button class="icon ${i ? "danger" : ""}" title=${t} ?disabled=${r} @click=${n}>
      <ha-icon .icon=${e}></ha-icon>
    </button>`;
	}
	_renderColumns(e) {
		let t = this._selection?.kind === "column" ? this._selection.index : void 0;
		return O`<div class="section">
      <div class="heading">
        <span>${this._t("table.columns")}</span>
        ${this._iconButton("mdi:table-column-plus-after", this._t("table.add_column"), () => {
			let t = Ne(e);
			this._selection = {
				kind: "column",
				index: t.columns.length - 1
			}, this._emit(t);
		})}
      </div>
      <div class="chips">
        ${e.columns.map((e, n) => O`<button
            class="chip ${t === n ? "selected" : ""}"
            @click=${() => this._selection = t === n ? void 0 : {
			kind: "column",
			index: n
		}}
          >
            ${e.name || this._t("table.column", { n: n + 1 })}
          </button>`)}
      </div>
      ${t === void 0 ? A : this._renderColumnDetails(e, t)}
    </div>`;
	}
	_renderColumnDetails(e, t) {
		let n = e.columns[t];
		return O`<div class="details">
      <div class="toolbar">
        <span class="subtitle">${this._t("table.column", { n: t + 1 })}</span>
        ${this._iconButton("mdi:arrow-left", this._t("common.move_left"), () => this._moveColumn(t, -1), t === 0)}
        ${this._iconButton("mdi:arrow-right", this._t("common.move_right"), () => this._moveColumn(t, 1), t === e.columns.length - 1)}
        ${this._iconButton("mdi:delete", this._t("table.delete_column"), () => this._emit(Pe(e, t)), e.columns.length <= 1, !0)}
      </div>
      ${this._form({
			name: n.name ?? "",
			align: n.align ?? (t === 0 ? "left" : "right"),
			width: n.width ?? ""
		}, Ze(this._t), (n) => {
			let r = {};
			n.name && (r.name = String(n.name));
			let i = t === 0 ? "left" : "right";
			n.align && n.align !== i && (r.align = n.align), n.width && (r.width = String(n.width)), this._emit(Ie(e, t, r));
		})}
    </div>`;
	}
	_moveColumn(e, t) {
		this._config && (this._selection = {
			kind: "column",
			index: e + t
		}, this._emit(Fe(this._config, e, e + t)));
	}
	_renderRows(e) {
		let t = this._selection, n = t && t.kind !== "column" ? t.row : void 0, r = n === void 0 ? void 0 : n + 1, i = (t) => {
			let n = ze(e, t, r, this._rowTexts());
			this._selection = {
				kind: "row",
				row: r ?? n.rows.length - 1
			}, this._emit(n);
		};
		return O`<div class="section">
      <div class="heading">
        <span>${this._t("table.rows")}</span>
        <span class="hint">${this._t("table.rows_hint")}</span>
      </div>
      <div class="grid-wrap">
        <table class="grid">
          <thead>
            <tr>
              <th></th>
              ${e.columns.map((e, t) => O`<th>${e.name || this._t("table.column", { n: t + 1 })}</th>`)}
            </tr>
          </thead>
          <tbody>
            ${e.rows.map((t, r) => this._renderGridRow(e, r, n === r))}
          </tbody>
        </table>
      </div>
      <div class="add-row">
        <button class="text" @click=${() => i("cells")}><ha-icon icon="mdi:table-row-plus-after"></ha-icon>${this._t("table.row_kind.cells")}</button>
        <button class="text" @click=${() => i("repeat")}><ha-icon icon="mdi:repeat"></ha-icon>${this._t("table.row_kind.repeat")}</button>
        <button class="text" @click=${() => i("separator")}><ha-icon icon="mdi:minus"></ha-icon>${this._t("table.row_kind.separator")}</button>
      </div>
      ${n === void 0 ? A : this._renderRowDetails(e, n)}
    </div>`;
	}
	_renderGridRow(e, t, n) {
		let r = e.rows[t], i = R(r), a = this._selection, o = O`<td
      class="rownum ${n && a?.kind === "row" ? "selected" : ""}"
      title=${i === "repeat" ? this._t("table.repeat_row_title", {
			from: r.repeat?.from ?? "",
			to: r.repeat?.to ?? ""
		}) : this._t("table.edit_row")}
      @click=${() => this._selection = {
			kind: "row",
			row: t
		}}
    >
      ${i === "repeat" ? O`<ha-icon icon="mdi:repeat"></ha-icon>` : t + 1}
    </td>`;
		if (i === "separator") return O`<tr class=${n ? "row-selected" : ""}>
        ${o}
        <td class="separator" colspan=${e.columns.length} @click=${() => this._selection = {
			kind: "row",
			row: t
		}}>
          <hr />
        </td>
      </tr>`;
		let s = r.cells ?? [];
		return O`<tr class=${n ? "row-selected" : ""}>
      ${o}
      ${e.columns.map((e, n) => {
			let r = s[n], i = a?.kind === "cell" && a.row === t && a.column === n, o = Me(r), c = typeof r == "object" && !!r && (r.entity || r.entities?.length);
			return O`<td
          class="cell ${i ? "selected" : ""} ${c ? "entity" : ""}"
          title=${o}
          @click=${() => this._selection = {
				kind: "cell",
				row: t,
				column: n
			}}
        >
          ${o || O`<span class="empty">–</span>`}
        </td>`;
		})}
    </tr>`;
	}
	_renderRowDetails(e, t) {
		let n = e.rows[t], r = R(n), i = this._selection, a = [{
			name: "row_kind",
			required: !0,
			selector: q(Xe(this._t))
		}];
		return r === "repeat" && a.push({
			type: "grid",
			name: "",
			schema: [{
				name: "repeat_from",
				selector: { number: {
					mode: "box",
					min: 0
				} }
			}, {
				name: "repeat_to",
				selector: { number: {
					mode: "box",
					min: 0
				} }
			}]
		}), O`<div class="details">
      <div class="toolbar">
        <span class="subtitle">${this._t("table.row", { n: t + 1 })}</span>
        ${this._iconButton("mdi:arrow-up", this._t("common.move_up"), () => this._moveRow(t, -1), t === 0)}
        ${this._iconButton("mdi:arrow-down", this._t("common.move_down"), () => this._moveRow(t, 1), t === e.rows.length - 1)}
        ${this._iconButton("mdi:content-copy", this._t("table.copy_row"), () => {
			this._selection = {
				kind: "row",
				row: t + 1
			}, this._emit(Ve(e, t));
		})}
        ${this._iconButton("mdi:delete", this._t("table.delete_row"), () => {
			this._selection = void 0, this._emit(Be(e, t));
		}, !1, !0)}
      </div>
      ${this._form({
			row_kind: r,
			repeat_from: n.repeat?.from ?? 1,
			repeat_to: n.repeat?.to ?? 4
		}, a, (i) => {
			let a = i.row_kind ?? r, o = Number(i.repeat_from), s = Number(i.repeat_to), c = Number.isInteger(o) && Number.isInteger(s) && o <= s ? {
				from: o,
				to: s
			} : n.repeat;
			this._emit(Ue(e, t, a, a === "repeat" ? c : void 0, this._rowTexts()));
		})}
      ${i?.kind === "cell" && i.row === t && r !== "separator" ? this._renderCellDetails(e, t, i.column, r === "repeat") : A}
    </div>`;
	}
	_moveRow(e, t) {
		if (!this._config) return;
		let n = this._selection;
		this._selection = n?.kind === "cell" ? {
			...n,
			row: e + t
		} : {
			kind: "row",
			row: e + t
		}, this._emit(He(this._config, e, e + t));
	}
	_renderCellDetails(e, t, n, r) {
		let i = e.rows[t].cells?.[n], a = De(i), o = {
			...a,
			entities_text: (a.entities ?? []).join(", "),
			align: a.align ?? ""
		}, s = e.columns[n]?.name || this._t("table.column", { n: n + 1 }), c = a.kind === "entity" || a.kind === "entities", l = i && typeof i == "object" ? i : {};
		return O`<div class="cell-details">
      <div class="subtitle">${this._t("table.cell", {
			row: t + 1,
			column: s
		})}</div>
      ${this._form(o, et(this._t, a.kind, r), (o) => {
			let s = { ...o };
			s.kind = s.kind ?? a.kind, r && s.kind === "entities" && (s.entities = String(o.entities_text ?? "").split(",").map((e) => e.trim()).filter((e) => e !== "")), delete s.entities_text, this._emit(We(e, t, n, Oe(s, i)));
		})}
      ${c ? this._renderColorRules(e, t, n, l.colors ?? []) : A}
      ${c ? this._renderStateMap(e, t, n, ke(l.state_map)) : A}
    </div>`;
	}
	_renderColorRules(e, t, n, r) {
		let i = (r) => {
			let i = je(r.filter((e) => e.color)), a = r.filter((e) => !e.color);
			this._emit(Ge(e, t, n, "colors", a.length ? [...i ?? [], ...a] : i));
		};
		return O`<div class="list">
      <div class="list-heading">
        <span>${this._t("table.color_rules")}</span>
        <span class="hint">${this._t("table.color_rules_hint")}</span>
        ${this._iconButton("mdi:plus", this._t("table.add_rule"), () => i([...r, { color: "" }]))}
      </div>
      ${r.map((e, t) => O`<div class="list-row">
          ${this._form({ ...e }, Qe, (e) => {
			let n = [...r];
			n[t] = e, i(n);
		})}
          ${this._iconButton("mdi:delete", this._t("table.delete_rule"), () => i(r.filter((e, n) => n !== t)), !1, !0)}
        </div>`)}
    </div>`;
	}
	_renderStateMap(e, t, n, r) {
		let i = (r) => {
			this._emit(Ge(e, t, n, "state_map", Ae(r)));
		};
		return O`<div class="list">
      <div class="list-heading">
        <span>${this._t("table.state_map")}</span>
        <span class="hint">${this._t("table.state_map_hint")}</span>
        ${this._iconButton("mdi:plus", this._t("table.add_state"), () => i([...r, { state: `neu${r.length + 1}` }]))}
      </div>
      ${r.map((e, t) => O`<div class="list-row">
          ${this._form({ ...e }, $e, (e) => {
			let n = [...r];
			n[t] = e, i(n);
		})}
          ${this._iconButton("mdi:delete", this._t("table.delete_state"), () => i(r.filter((e, n) => n !== t)), !1, !0)}
        </div>`)}
    </div>`;
	}
	render() {
		let e = this._config;
		return !e || !this.hass ? A : O`
      ${this._form({ title: e.title ?? "" }, [{
			name: "title",
			selector: K
		}], (t) => {
			let n = { ...e };
			t.title ? n.title = String(t.title) : delete n.title, this._emit(n);
		})}
      ${this._renderColumns(e)} ${this._renderRows(e)}
    `;
	}
	static {
		this.styles = o`
    :host {
      display: block;
    }
    .section {
      margin-top: 16px;
    }
    .heading {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .hint {
      font-weight: normal;
      font-size: 12px;
      color: var(--secondary-text-color);
      flex: 1;
    }
    .subtitle {
      font-weight: 500;
      flex: 1;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip {
      border: 1px solid var(--divider-color);
      border-radius: 16px;
      padding: 4px 12px;
      background: none;
      color: var(--primary-text-color);
      cursor: pointer;
      font-family: inherit;
    }
    .chip.selected {
      border-color: var(--primary-color);
      color: var(--primary-color);
    }
    .details {
      margin-top: 12px;
      padding: 12px;
      border: 1px solid var(--divider-color);
      border-radius: 8px;
    }
    .toolbar {
      display: flex;
      align-items: center;
      gap: 2px;
      margin-bottom: 8px;
    }
    .cell-details {
      margin-top: 16px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    .cell-details .subtitle {
      display: block;
      margin-bottom: 8px;
    }
    .grid-wrap {
      overflow-x: auto;
    }
    table.grid {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      table-layout: fixed;
    }
    .grid th {
      font-weight: 500;
      text-align: left;
      padding: 4px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .grid th:first-child,
    .grid td.rownum {
      width: 32px;
    }
    .grid td {
      border: 1px solid var(--divider-color);
      padding: 4px;
      cursor: pointer;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .grid td.rownum {
      text-align: center;
      color: var(--secondary-text-color);
      --mdc-icon-size: 16px;
    }
    .grid td.entity {
      color: var(--primary-color);
    }
    .grid td.selected {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .grid tr.row-selected td {
      background: var(--secondary-background-color);
    }
    .grid td.separator hr {
      border: none;
      border-top: 2px solid var(--divider-color);
      margin: 4px 0;
    }
    .grid .empty {
      color: var(--disabled-text-color);
    }
    .add-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }
    button.text {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border: none;
      background: none;
      color: var(--primary-color);
      cursor: pointer;
      font-family: inherit;
      font-size: 14px;
      padding: 4px 6px;
      --mdc-icon-size: 18px;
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
      --mdc-icon-size: 20px;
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
    .list {
      margin-top: 12px;
    }
    .list-heading {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
    }
    .list-row {
      display: flex;
      align-items: flex-start;
      gap: 4px;
      margin-top: 4px;
    }
    .list-row ha-form {
      flex: 1;
    }
  `;
	}
};
customElements.get("graphic-entity-table-card-editor") || customElements.define("graphic-entity-table-card-editor", tt);
// src/entity-table/resolve.ts
var J = "–", nt = /* @__PURE__ */ new Set(["unavailable", "unknown"]);
function rt(e) {
	if (!Array.isArray(e.columns) || e.columns.length === 0) throw Error("graphic-entity-table-card: columns is missing or empty");
	if (!Array.isArray(e.rows)) throw Error("graphic-entity-table-card: rows is missing");
	e.rows.forEach((t, n) => {
		let r = n + 1;
		if (t.repeat) {
			let { from: e, to: n } = t.repeat;
			if (!Number.isInteger(e) || !Number.isInteger(n) || e > n) throw Error(`graphic-entity-table-card: row ${r}: repeat needs integers from <= to`);
		}
		let i = (t.cells ?? []).reduce((e, t) => e + (t && typeof t == "object" ? t.colspan ?? 1 : 1), 0);
		if (i > e.columns.length) throw Error(`graphic-entity-table-card: row ${r} has ${i} cells but only ${e.columns.length} columns`);
	});
}
function Y(e, t) {
	return typeof e == "string" ? e.replaceAll("{nn}", String(t).padStart(2, "0")).replaceAll("{n}", String(t)) : Array.isArray(e) ? e.map((e) => Y(e, t)) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, Y(n, t)])) : e;
}
function it(e) {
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
function at(e) {
	return e.locale?.language ?? e.language ?? "de";
}
function ot(e, t, n) {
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
function X(e, t, n) {
	for (let r of e ?? []) if (r.state !== void 0) {
		if (r.state === t) return r.color;
	} else if (n !== void 0 && !(r.from !== void 0 && n < r.from) && !(r.to !== void 0 && n >= r.to)) return r.color;
}
function st(e, t) {
	let n = t.states[e.entity];
	if (!n) return {
		text: J,
		unit: "",
		title: `${e.entity} (not found)`
	};
	let r = typeof n.attributes.friendly_name == "string" ? n.attributes.friendly_name : e.entity, i = e.attribute === void 0 ? n.state : n.attributes[e.attribute], a = i == null ? "" : String(i), o = e.factor ?? 1, s;
	s = e.unit === void 0 ? o === 1 && e.attribute === void 0 && typeof n.attributes.unit_of_measurement == "string" ? n.attributes.unit_of_measurement : "" : e.unit ?? "";
	let c = e.state_map?.[a];
	if (c !== void 0) {
		let t = typeof c == "string" ? { text: c } : c, n = t.color === null ? void 0 : t.color ?? X(e.colors, a, void 0) ?? e.color;
		return {
			text: t.text ?? a,
			unit: "",
			color: n,
			title: r
		};
	}
	if (nt.has(a)) return {
		text: J,
		unit: "",
		title: r
	};
	let l = a.trim() === "" ? NaN : Number(a);
	if (Number.isNaN(l)) return {
		text: a === "" ? J : a,
		unit: s,
		color: X(e.colors, a, void 0) ?? e.color,
		title: r
	};
	let u = l * o, d = e.precision === void 0 ? u : Number(u.toFixed(e.precision));
	return {
		text: ot(u, e.precision, at(t)),
		unit: s,
		color: X(e.colors, a, d) ?? e.color,
		title: r,
		numeric: d
	};
}
var ct = [
	"attribute",
	"precision",
	"factor",
	"unit",
	"color",
	"colors",
	"state_map"
];
function lt(e) {
	let t = {};
	for (let n of ct) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
function ut(e, t, n, r) {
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
		...lt(a)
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
		value: st(e, r)
	}));
	return o.parts = l.map(({ spec: e, value: t }) => {
		let n = {
			text: t.text,
			entity: e.entity
		};
		return t.color !== void 0 && (n.color = t.color), t.title !== void 0 && (n.title = t.title), t.numeric !== void 0 && (n.numeric = t.numeric), n;
	}), o.suffix = l.find(({ value: e }) => e.unit !== "")?.value.unit ?? "", a.text && o.parts.unshift({ text: a.text }), o;
}
function dt(e) {
	return e && typeof e == "object" ? e.highlight : void 0;
}
function ft(e, t) {
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		e.group !== void 0 && n.set(e.group, [...n.get(e.group) ?? [], t]);
	});
	for (let r of n.values()) (e[r[0]].row.cells ?? []).forEach((e, n) => {
		let i = dt(e);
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
function pt(e, t) {
	let n = it(e.rows), r = e.defaults ?? {}, i = e.columns.length, a = n.map(({ row: n }) => {
		if (n.separator) return {
			kind: "separator",
			colspan: i
		};
		let a = 0;
		return {
			kind: "cells",
			cells: (n.cells ?? []).map((n) => {
				let i = ut(n, e.columns[a]?.align ?? (a === 0 ? "left" : "right"), r, t);
				return a += i.colspan, i;
			})
		};
	});
	return ft(n, a), a;
}
function mt(e) {
	let t = /* @__PURE__ */ new Set();
	for (let { row: n } of it(e.rows)) for (let e of n.cells ?? []) if (e && typeof e == "object") {
		e.entity && t.add(e.entity);
		for (let n of e.entities ?? []) t.add(typeof n == "string" ? n : n.entity);
	}
	return [...t];
}
// src/entity-table/entity-table-card.ts
var ht = "0.5.1", gt = class extends L {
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
		rt(e), this._config = e, this._entities = mt(e);
	}
	static getConfigElement() {
		return document.createElement("graphic-entity-table-card-editor");
	}
	static getStubConfig() {
		return {
			columns: [{ name: W(void 0, "table.stub_first_column") }, {
				name: W(void 0, "table.stub_second_column"),
				align: "right"
			}],
			rows: [{ cells: [W(void 0, "table.stub_row"), { entity: "sun.sun" }] }]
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
		if (!e.entity) return O`<span style=${t}>${e.text}</span>`;
		let n = e.entity;
		return O`<span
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
		let t = e.parts.filter((e) => !e.entity), n = e.parts.filter((e) => e.entity), r = O`${t.map((e) => this._renderPart(e))}${t.length && n.length ? " " : A}${n.map((t, n) => O`${n > 0 ? e.separator : A}${this._renderPart(t)}`)}${e.suffix ? O`&nbsp;${e.suffix}` : A}`;
		return O`<td class=${e.bold ? "bold" : ""} style="text-align: ${e.align}" colspan=${e.colspan}>${e.small ? O`<small>${r}</small>` : r}</td>`;
	}
	render() {
		if (!this._config || !this.hass) return A;
		let e = this._config, t = pt(e, this.hass), n = e.columns.some((e) => e.name);
		return O`<ha-card .header=${e.title}>
      <div class="content ${e.title ? "titled" : ""}">
        <table>
          ${n ? O`<thead>
                <tr>
                  ${e.columns.map((e, t) => O`<th
                        style="text-align: ${e.align ?? (t === 0 ? "left" : "right")}; ${e.width ? `width: ${e.width}` : ""}"
                      >
                        ${e.name ?? ""}
                      </th>`)}
                </tr>
              </thead>` : A}
          <tbody>
            ${t.map((e) => e.kind === "separator" ? O`<tr class="separator"><td colspan=${e.colspan}><hr /></td></tr>` : O`<tr>${e.cells.map((e) => this._renderCell(e))}</tr>`)}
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
customElements.get("graphic-entity-table-card") || customElements.define("graphic-entity-table-card", gt), window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "graphic-entity-table-card") || window.customCards.push({
	type: "graphic-entity-table-card",
	name: "Graphic Entity Table Card",
	description: W(void 0, "table.description"),
	preview: !1,
	documentationURL: "https://github.com/jgatringer/ha-cards"
}), console.info(`%c graphic-entity-table-card %c ${ht} `, "background:#03a9f4;color:#fff", "background:#555;color:#fff");
// src/multitab/normalize.ts
var _t = {
	"--mdc-theme-primary": "active_color",
	"--mdc-tab-color-default": "inactive_color",
	"--mdc-tab-text-label-color-default": "inactive_color",
	"--mdc-typography-button-font-size": "font_size",
	"--mdc-icon-size": "icon_size",
	"--mdc-tab-height": "tab_height",
	"--mdc-tab-horizontal-padding": "tab_padding"
}, vt = [
	"title",
	"icon",
	"grid_options",
	"layout_options",
	"visibility"
];
function yt(e) {
	if ("styles" in e || "options" in e || "attributes" in e) return !0;
	let t = e.tabs;
	return Array.isArray(t) && t.some((e) => e && typeof e == "object" && "attributes" in e);
}
function bt(e) {
	let t = {};
	for (let [n, r] of Object.entries(e ?? {})) {
		let e = _t[n];
		e && e !== "compact" && t[e] === void 0 && (t[e] = r);
	}
	return t;
}
function xt(e) {
	let t = {};
	return e.attributes?.label !== void 0 && (t.label = e.attributes.label), e.attributes?.icon !== void 0 && (t.icon = e.attributes.icon), e.card !== void 0 && (t.card = e.card), t;
}
function St(e) {
	if (!e || !Array.isArray(e.tabs)) throw Error("graphic-multitab-card: tabs is missing");
	if (!yt(e)) return {
		...e,
		tabs: e.tabs.map((e) => ({ ...e }))
	};
	let t = e, n = {
		type: t.type,
		tabs: t.tabs.map(xt)
	};
	for (let e of vt) t[e] !== void 0 && (n[e] = t[e]);
	let r = bt(t.styles);
	(t.attributes?.minWidth === !0 || t.tabs.length > 0 && t.tabs.every((e) => e.attributes?.minWidth === !0)) && (r.compact = !0), Object.keys(r).length > 0 && (n.style = r);
	let i = t.options?.defaultTabIndex;
	return typeof i == "number" && (n.default_tab = i), n;
}
function Ct(e) {
	if (!Array.isArray(e.tabs) || e.tabs.length === 0) throw Error("graphic-multitab-card: at least one tab is required");
	e.tabs.forEach((e, t) => {
		if (e.card !== void 0 && (typeof e.card != "object" || typeof e.card.type != "string")) throw Error(`graphic-multitab-card: tab ${t + 1} has a card without type`);
	});
}
function wt(e, t) {
	let n = e.tabs.length;
	if (e.remember && t !== void 0 && t >= 0 && t < n) return t;
	let r = e.default_tab ?? 0;
	return r >= 0 && r < n ? r : 0;
}
function Z(e) {
	let t = e.tabs.map((e, t) => e.label ?? e.icon ?? String(t));
	return `graphic-multitab-card:${e.title ?? ""}:${t.join("|")}`;
}
// src/multitab/multitab-card-editor.ts
var Q = { text: {} }, Tt = (e) => [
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
		title: e,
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
], Et = [{
	type: "grid",
	name: "",
	schema: [{
		name: "label",
		selector: Q
	}, {
		name: "icon",
		selector: { icon: {} }
	}]
}], Dt;
function Ot() {
	return Dt ||= (async () => {
		if (customElements.get("hui-card-element-editor") && customElements.get("hui-card-picker")) return;
		let e = (await window.loadCardHelpers()).createCardElement({
			type: "vertical-stack",
			cards: []
		});
		await (customElements.get("hui-vertical-stack-card") ?? e.constructor).getConfigElement();
	})();
}
function kt(e) {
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
function At(e, t, n) {
	if (n < 0 || n >= e.length || t === n) return e;
	let r = [...e], [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
var jt = class extends L {
	constructor(...e) {
		super(...e), this._selected = 0, this._picking = !1, this._ready = !1, this._computeLabel = (e) => G(this.hass, `multitab.field.${e.name}`) ?? e.name, this._computeHelper = (e) => G(this.hass, `multitab.helper.${e.name}`);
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
		this._config = St(e), this._selected >= this._config.tabs.length && (this._selected = Math.max(0, this._config.tabs.length - 1));
	}
	connectedCallback() {
		super.connectedCallback(), Ot().then(() => {
			this._ready = !0;
		}).catch((e) => {
			console.error("graphic-multitab-card: cannot load the Home Assistant card editor", e), this._ready = !0;
		});
	}
	_emit(e) {
		this._config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: kt(e) },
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
		let t = this._selected + e, n = At(this._config.tabs, this._selected, t);
		n !== this._config.tabs && (this._selected = t, this._emit({
			...this._config,
			tabs: n
		}));
	}
	_selectTab(e) {
		this._selected = e, this._picking = !1;
	}
	_renderCardArea(e) {
		return this._ready ? this._picking || !e.card ? O`${e.card ? O`<button class="link" @click=${() => this._picking = !1}>${W(this.hass, "multitab.keep_card")}</button>` : A}
        <hui-card-picker .hass=${this.hass} .lovelace=${this.lovelace} @config-changed=${this._cardChanged}></hui-card-picker>` : O`<hui-card-element-editor
      .hass=${this.hass}
      .lovelace=${this.lovelace}
      .value=${e.card}
      @config-changed=${this._cardChanged}
    ></hui-card-element-editor>` : O`<div class="hint">${W(this.hass, "multitab.loading_editor")}</div>`;
	}
	render() {
		let e = this._config;
		if (!e || !this.hass) return A;
		let t = e.tabs[this._selected] ?? {}, n = {
			title: e.title ?? "",
			icon: e.icon ?? "",
			default_tab: e.default_tab ?? 0,
			remember: e.remember ?? !1,
			style: e.style ?? {}
		};
		return O`
      <ha-form
        .hass=${this.hass}
        .data=${n}
        .schema=${Tt(W(this.hass, "multitab.field.style"))}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._generalChanged}
      ></ha-form>

      <div class="tabbar">
        <div class="tabs">
          ${e.tabs.map((e, t) => O`<button
              class="tab ${t === this._selected ? "active" : ""}"
              @click=${() => this._selectTab(t)}
              title=${e.label ?? ""}
            >
              ${e.icon ? O`<ha-icon .icon=${e.icon}></ha-icon>` : A}<span
                >${e.label || `Tab ${t + 1}`}</span
              >
            </button>`)}
        </div>
        <button class="icon" title=${W(this.hass, "multitab.add_tab")} @click=${this._addTab}><ha-icon icon="mdi:plus"></ha-icon></button>
      </div>

      <div class="toolbar">
        <ha-form
          class="tabform"
          .hass=${this.hass}
          .data=${{
			label: t.label ?? "",
			icon: t.icon ?? ""
		}}
          .schema=${Et}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._tabChanged}
        ></ha-form>
        <div class="actions">
          <button class="icon" title=${W(this.hass, "common.move_left")} ?disabled=${this._selected === 0} @click=${() => this._move(-1)}>
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </button>
          <button
            class="icon"
            title=${W(this.hass, "common.move_right")}
            ?disabled=${this._selected === e.tabs.length - 1}
            @click=${() => this._move(1)}
          >
            <ha-icon icon="mdi:arrow-right"></ha-icon>
          </button>
          <button class="icon" title=${W(this.hass, "multitab.change_card")} @click=${() => this._picking = !0}>
            <ha-icon icon="mdi:swap-horizontal"></ha-icon>
          </button>
          <button
            class="icon danger"
            title=${W(this.hass, "multitab.delete_tab")}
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
customElements.get("graphic-multitab-card-editor") || customElements.define("graphic-multitab-card-editor", jt);
// src/multitab/multitab-card.ts
var Mt = {
	active_color: "--multitab-active-color",
	inactive_color: "--multitab-inactive-color",
	font_size: "--multitab-font-size",
	icon_size: "--multitab-icon-size",
	tab_height: "--multitab-tab-height",
	tab_padding: "--multitab-tab-padding"
};
function Nt(e) {
	return Object.entries(Mt).map(([t, n]) => {
		let r = e?.[t];
		return r ? `${n}: ${r};` : void 0;
	}).filter((e) => e !== void 0).join(" ");
}
var $;
function Pt() {
	if (!$) {
		if (!window.loadCardHelpers) return Promise.reject(/* @__PURE__ */ Error("loadCardHelpers is missing (not running in Home Assistant?)"));
		$ = window.loadCardHelpers();
	}
	return $;
}
var Ft = class extends L {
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
		let t = St(e);
		Ct(t), this._config = t, this._cards = [], this._generation++, this._selected = wt(t, this._readRemembered(t));
	}
	set hass(e) {
		this._hass = e;
		for (let t of this._cards) t && e && (t.hass = e);
	}
	get hass() {
		return this._hass;
	}
	static getConfigElement() {
		return document.createElement("graphic-multitab-card-editor");
	}
	static getStubConfig() {
		return { tabs: [{
			label: "Tab 1",
			icon: "mdi:numeric-1-box-outline",
			card: {
				type: "markdown",
				content: W(void 0, "multitab.stub_first")
			}
		}, {
			label: "Tab 2",
			icon: "mdi:numeric-2-box-outline",
			card: {
				type: "markdown",
				content: W(void 0, "multitab.stub_second")
			}
		}] };
	}
	async getCardSize() {
		let e = this._cards[this._selected];
		return (e?.getCardSize ? await e.getCardSize() : 3) + 1;
	}
	_readRemembered(e) {
		if (e.remember) try {
			let t = window.localStorage.getItem(Z(e));
			return t === null ? void 0 : Number(t);
		} catch {
			return;
		}
	}
	_remember(e) {
		if (this._config?.remember) try {
			window.localStorage.setItem(Z(this._config), String(e));
		} catch {}
	}
	async _createCard(e) {
		let t = this._config?.tabs[e]?.card;
		if (!t) return;
		let n = this._generation, r;
		try {
			r = (await Pt()).createCardElement(t);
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
		let n = this._generation, r = await Pt();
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
		if (!e) return A;
		let t = this._selected, n = this._cards[t], r = e.tabs[t];
		return O`<div class="root ${e.style?.compact ? "compact" : ""}" style=${Nt(e.style)}>
      ${e.title ? O`<div class="title">${e.icon ? O`<ha-icon .icon=${e.icon}></ha-icon>` : A}${e.title}</div>` : A}
      <div class="tabs" role="tablist" @keydown=${this._onKeydown}>
        ${e.tabs.map((e, n) => O`<button
            class="tab ${n === t ? "active" : ""}"
            role="tab"
            aria-selected=${n === t ? "true" : "false"}
            tabindex=${n === t ? "0" : "-1"}
            title=${e.label ?? ""}
            @click=${() => this._select(n)}
          >
            ${e.icon ? O`<ha-icon .icon=${e.icon}></ha-icon>` : A}
            ${e.label ? O`<span class="label">${e.label}</span>` : A}
          </button>`)}
      </div>
      <div class="panel" role="tabpanel">
        ${n ?? (r?.card ? A : O`<div class="empty">${W(this._hass, "multitab.empty_tab")}</div>`)}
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
customElements.get("graphic-multitab-card") || customElements.define("graphic-multitab-card", Ft), window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "graphic-multitab-card") || window.customCards.push({
	type: "graphic-multitab-card",
	name: "Graphic Multitab Card",
	description: W(void 0, "multitab.description"),
	preview: !0,
	documentationURL: "https://github.com/jgatringer/ha-cards"
});
