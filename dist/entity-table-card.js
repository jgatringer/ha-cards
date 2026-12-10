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
}, g = (e, t) => !l(e, t), _ = {
	attribute: !0,
	type: String,
	converter: h,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var v = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = _) {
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
		return this.elementProperties.get(e) ?? _;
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
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? g)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
v.elementStyles = [], v.shadowRootOptions = { mode: "open" }, v[m("elementProperties")] = /* @__PURE__ */ new Map(), v[m("finalized")] = /* @__PURE__ */ new Map(), ie?.({ ReactiveElement: v }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var y = globalThis, b = (e) => e, x = y.trustedTypes, S = x ? x.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, C = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, T = "?" + w, ae = `<${T}>`, E = document, D = () => E.createComment(""), O = (e) => e === null || typeof e != "object" && typeof e != "function", k = Array.isArray, oe = (e) => k(e) || typeof e?.[Symbol.iterator] == "function", A = "[ 	\n\f\r]", j = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, M = /-->/g, N = />/g, P = RegExp(`>|${A}(?:([^\\s"'>=/]+)(${A}*=${A}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), F = /'/g, I = /"/g, L = /^(?:script|style|textarea|title)$/i, R = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), z = Symbol.for("lit-noChange"), B = Symbol.for("lit-nothing"), V = /* @__PURE__ */ new WeakMap(), H = E.createTreeWalker(E, 129);
function U(e, t) {
	if (!k(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return S === void 0 ? t : S.createHTML(t);
}
var se = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = j;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === j ? c[1] === "!--" ? o = M : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = P) : (L.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = P) : o = N : o === P ? c[0] === ">" ? (o = i ?? j, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? P : c[3] === "\"" ? I : F) : o === I || o === F ? o = P : o === M || o === N ? o = j : (o = P, i = void 0);
		let d = o === P && e[t + 1].startsWith("/>") ? " " : "";
		a += o === j ? n + ae : l >= 0 ? (r.push(s), n.slice(0, l) + C + n.slice(l) + w + d) : n + w + (l === -2 ? t : d);
	}
	return [U(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, W = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = se(t, n);
		if (this.el = e.createElement(l, r), H.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = H.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(C)) {
					let t = u[o++], n = i.getAttribute(e).split(w), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? le : r[1] === "?" ? ue : r[1] === "@" ? de : q
					}), i.removeAttribute(e);
				} else e.startsWith(w) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (L.test(i.tagName)) {
					let e = i.textContent.split(w), t = e.length - 1;
					if (t > 0) {
						i.textContent = x ? x.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], D()), H.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], D());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === T) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(w, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += w.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = E.createElement("template");
		return n.innerHTML = e, n;
	}
};
function G(e, t, n = e, r) {
	if (t === z) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = O(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = G(e, i._$AS(e, t.values), i, r)), t;
}
var ce = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? E).importNode(t, !0);
		H.currentNode = r;
		let i = H.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new K(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new fe(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = H.nextNode(), a++);
		}
		return H.currentNode = E, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, K = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = B, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = G(this, e, t), O(e) ? e === B || e == null || e === "" ? (this._$AH !== B && this._$AR(), this._$AH = B) : e !== this._$AH && e !== z && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? oe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== B && O(this._$AH) ? this._$AA.nextSibling.data = e : this.T(E.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = W.createElement(U(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ce(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = V.get(e.strings);
		return t === void 0 && V.set(e.strings, t = new W(e)), t;
	}
	k(t) {
		k(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(D()), this.O(D()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = b(e).nextSibling;
			b(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, q = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = B, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = B;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = G(this, e, t, 0), a = !O(e) || e !== this._$AH && e !== z, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = G(this, r[n + o], t, o), s === z && (s = this._$AH[o]), a ||= !O(s) || s !== this._$AH[o], s === B ? e = B : e !== B && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === B ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, le = class extends q {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === B ? void 0 : e;
	}
}, ue = class extends q {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== B);
	}
}, de = class extends q {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = G(this, e, t, 0) ?? B) === z) return;
		let n = this._$AH, r = e === B && n !== B || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== B && (n === B || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, fe = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		G(this, e);
	}
};
(0, y.litHtmlPolyfillSupport)?.(W, K), (y.litHtmlVersions ??= []).push("3.3.3");
var pe = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new K(t.insertBefore(D(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, J = globalThis, Y = class extends v {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = pe(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return z;
	}
};
Y._$litElement$ = !0, Y.finalized = !0, J.litElementHydrateSupport?.({ LitElement: Y }), (0, J.litElementPolyfillSupport)?.({ LitElement: Y }), (J.litElementVersions ??= []).push("4.2.2");
// src/resolve.ts
var X = "–", me = /* @__PURE__ */ new Set(["unavailable", "unknown"]);
function he(e) {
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
function Z(e, t) {
	return typeof e == "string" ? e.replaceAll("{nn}", String(t).padStart(2, "0")).replaceAll("{n}", String(t)) : Array.isArray(e) ? e.map((e) => Z(e, t)) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, Z(n, t)])) : e;
}
function Q(e) {
	let t = [];
	return e.forEach((e, n) => {
		if (!e.repeat) {
			t.push({ row: e });
			return;
		}
		let { repeat: r, ...i } = e;
		for (let e = r.from; e <= r.to; e++) t.push({
			row: Z(i, e),
			group: n
		});
	}), t;
}
function ge(e) {
	return e.locale?.language ?? e.language ?? "de";
}
function _e(e, t, n) {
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
function $(e, t, n) {
	for (let r of e ?? []) if (r.state !== void 0) {
		if (r.state === t) return r.color;
	} else if (n !== void 0 && !(r.from !== void 0 && n < r.from) && !(r.to !== void 0 && n >= r.to)) return r.color;
}
function ve(e, t) {
	let n = t.states[e.entity];
	if (!n) return {
		text: X,
		unit: "",
		title: `${e.entity} (nicht gefunden)`
	};
	let r = typeof n.attributes.friendly_name == "string" ? n.attributes.friendly_name : e.entity, i = e.attribute === void 0 ? n.state : n.attributes[e.attribute], a = i == null ? "" : String(i), o = e.factor ?? 1, s;
	s = e.unit === void 0 ? o === 1 && e.attribute === void 0 && typeof n.attributes.unit_of_measurement == "string" ? n.attributes.unit_of_measurement : "" : e.unit ?? "";
	let c = e.state_map?.[a];
	if (c !== void 0) {
		let t = typeof c == "string" ? { text: c } : c, n = t.color === null ? void 0 : t.color ?? $(e.colors, a, void 0) ?? e.color;
		return {
			text: t.text ?? a,
			unit: "",
			color: n,
			title: r
		};
	}
	if (me.has(a)) return {
		text: X,
		unit: "",
		title: r
	};
	let l = a.trim() === "" ? NaN : Number(a);
	if (Number.isNaN(l)) return {
		text: a === "" ? X : a,
		unit: s,
		color: $(e.colors, a, void 0) ?? e.color,
		title: r
	};
	let u = l * o, d = e.precision === void 0 ? u : Number(u.toFixed(e.precision));
	return {
		text: _e(u, e.precision, ge(t)),
		unit: s,
		color: $(e.colors, a, d) ?? e.color,
		title: r,
		numeric: d
	};
}
var ye = [
	"attribute",
	"precision",
	"factor",
	"unit",
	"color",
	"colors",
	"state_map"
];
function be(e) {
	let t = {};
	for (let n of ye) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
function xe(e, t, n, r) {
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
		...be(a)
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
		value: ve(e, r)
	}));
	return o.parts = l.map(({ spec: e, value: t }) => {
		let n = {
			text: t.text,
			entity: e.entity
		};
		return t.color !== void 0 && (n.color = t.color), t.title !== void 0 && (n.title = t.title), t.numeric !== void 0 && (n.numeric = t.numeric), n;
	}), o.suffix = l.find(({ value: e }) => e.unit !== "")?.value.unit ?? "", a.text && o.parts.unshift({ text: a.text }), o;
}
function Se(e) {
	return e && typeof e == "object" ? e.highlight : void 0;
}
function Ce(e, t) {
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		e.group !== void 0 && n.set(e.group, [...n.get(e.group) ?? [], t]);
	});
	for (let r of n.values()) (e[r[0]].row.cells ?? []).forEach((e, n) => {
		let i = Se(e);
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
function we(e, t) {
	let n = Q(e.rows), r = e.defaults ?? {}, i = e.columns.length, a = n.map(({ row: n }) => {
		if (n.separator) return {
			kind: "separator",
			colspan: i
		};
		let a = 0;
		return {
			kind: "cells",
			cells: (n.cells ?? []).map((n) => {
				let i = xe(n, e.columns[a]?.align ?? (a === 0 ? "left" : "right"), r, t);
				return a += i.colspan, i;
			})
		};
	});
	return Ce(n, a), a;
}
function Te(e) {
	let t = /* @__PURE__ */ new Set();
	for (let { row: n } of Q(e.rows)) for (let e of n.cells ?? []) if (e && typeof e == "object") {
		e.entity && t.add(e.entity);
		for (let n of e.entities ?? []) t.add(typeof n == "string" ? n : n.entity);
	}
	return [...t];
}
// src/entity-table-card.ts
var Ee = "0.1.0", De = class extends Y {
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
		he(e), this._config = e, this._entities = Te(e);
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
		if (!e.entity) return R`<span style=${t}>${e.text}</span>`;
		let n = e.entity;
		return R`<span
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
		let t = e.parts.filter((e) => !e.entity), n = e.parts.filter((e) => e.entity), r = R`${t.map((e) => this._renderPart(e))}${t.length && n.length ? " " : B}${n.map((t, n) => R`${n > 0 ? e.separator : B}${this._renderPart(t)}`)}${e.suffix ? R`&nbsp;${e.suffix}` : B}`;
		return R`<td class=${e.bold ? "bold" : ""} style="text-align: ${e.align}" colspan=${e.colspan}>${e.small ? R`<small>${r}</small>` : r}</td>`;
	}
	render() {
		if (!this._config || !this.hass) return B;
		let e = this._config, t = we(e, this.hass), n = e.columns.some((e) => e.name);
		return R`<ha-card .header=${e.title}>
      <div class="content ${e.title ? "titled" : ""}">
        <table>
          ${n ? R`<thead>
                <tr>
                  ${e.columns.map((e, t) => R`<th
                        style="text-align: ${e.align ?? (t === 0 ? "left" : "right")}; ${e.width ? `width: ${e.width}` : ""}"
                      >
                        ${e.name ?? ""}
                      </th>`)}
                </tr>
              </thead>` : B}
          <tbody>
            ${t.map((e) => e.kind === "separator" ? R`<tr class="separator"><td colspan=${e.colspan}><hr /></td></tr>` : R`<tr>${e.cells.map((e) => this._renderCell(e))}</tr>`)}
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
customElements.get("entity-table-card") || customElements.define("entity-table-card", De), window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "entity-table-card") || window.customCards.push({
	type: "entity-table-card",
	name: "Entity Table Card",
	description: "Tabelle aus Entitäten; jeder Wert öffnet das Verlaufs-Popup",
	preview: !1,
	documentationURL: "https://github.com/jgatringer/entity-table-card"
}), console.info(`%c entity-table-card %c ${Ee} `, "background:#03a9f4;color:#fff", "background:#555;color:#fff");
export { De as EntityTableCard };
