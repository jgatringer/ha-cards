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
}, h = (e, t) => !l(e, t), oe = {
	attribute: !0,
	type: String,
	converter: m,
	reflect: !1,
	useDefault: !1,
	hasChanged: h
};
Symbol.metadata ??= Symbol("metadata"), f.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var g = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = oe) {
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
		return this.elementProperties.get(e) ?? oe;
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
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? h)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
g.elementStyles = [], g.shadowRootOptions = { mode: "open" }, g[p("elementProperties")] = /* @__PURE__ */ new Map(), g[p("finalized")] = /* @__PURE__ */ new Map(), ae?.({ ReactiveElement: g }), (f.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var _ = globalThis, se = (e) => e, v = _.trustedTypes, ce = v ? v.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, y = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, x = "?" + b, le = `<${x}>`, S = document, C = () => S.createComment(""), w = (e) => e === null || typeof e != "object" && typeof e != "function", T = Array.isArray, ue = (e) => T(e) || typeof e?.[Symbol.iterator] == "function", E = "[ 	\n\f\r]", D = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, de = /-->/g, fe = />/g, O = RegExp(`>|${E}(?:([^\\s"'>=/]+)(${E}*=${E}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), pe = /'/g, k = /"/g, me = /^(?:script|style|textarea|title)$/i, A = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), j = Symbol.for("lit-noChange"), M = Symbol.for("lit-nothing"), N = /* @__PURE__ */ new WeakMap(), P = S.createTreeWalker(S, 129);
function he(e, t) {
	if (!T(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ce === void 0 ? t : ce.createHTML(t);
}
var ge = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = D;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === D ? c[1] === "!--" ? o = de : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = O) : (me.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = O) : o = fe : o === O ? c[0] === ">" ? (o = i ?? D, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? O : c[3] === "\"" ? k : pe) : o === k || o === pe ? o = O : o === de || o === fe ? o = D : (o = O, i = void 0);
		let d = o === O && e[t + 1].startsWith("/>") ? " " : "";
		a += o === D ? n + le : l >= 0 ? (r.push(s), n.slice(0, l) + y + n.slice(l) + b + d) : n + b + (l === -2 ? t : d);
	}
	return [he(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, F = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ge(t, n);
		if (this.el = e.createElement(l, r), P.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = P.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(y)) {
					let t = u[o++], n = i.getAttribute(e).split(b), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ve : r[1] === "?" ? ye : r[1] === "@" ? be : R
					}), i.removeAttribute(e);
				} else e.startsWith(b) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (me.test(i.tagName)) {
					let e = i.textContent.split(b), t = e.length - 1;
					if (t > 0) {
						i.textContent = v ? v.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], C()), P.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], C());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === x) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(b, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += b.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = S.createElement("template");
		return n.innerHTML = e, n;
	}
};
function I(e, t, n = e, r) {
	if (t === j) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = w(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = I(e, i._$AS(e, t.values), i, r)), t;
}
var _e = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? S).importNode(t, !0);
		P.currentNode = r;
		let i = P.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new L(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new xe(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = P.nextNode(), a++);
		}
		return P.currentNode = S, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, L = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = M, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = I(this, e, t), w(e) ? e === M || e == null || e === "" ? (this._$AH !== M && this._$AR(), this._$AH = M) : e !== this._$AH && e !== j && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ue(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== M && w(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = F.createElement(he(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new _e(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = N.get(e.strings);
		return t === void 0 && N.set(e.strings, t = new F(e)), t;
	}
	k(t) {
		T(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(C()), this.O(C()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = se(e).nextSibling;
			se(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, R = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = M, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = M;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = I(this, e, t, 0), a = !w(e) || e !== this._$AH && e !== j, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = I(this, r[n + o], t, o), s === j && (s = this._$AH[o]), a ||= !w(s) || s !== this._$AH[o], s === M ? e = M : e !== M && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === M ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ve = class extends R {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === M ? void 0 : e;
	}
}, ye = class extends R {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== M);
	}
}, be = class extends R {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = I(this, e, t, 0) ?? M) === j) return;
		let n = this._$AH, r = e === M && n !== M || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== M && (n === M || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, xe = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		I(this, e);
	}
};
(0, _.litHtmlPolyfillSupport)?.(F, L), (_.litHtmlVersions ??= []).push("3.3.3");
var Se = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new L(t.insertBefore(C(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, z = globalThis, B = class extends g {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Se(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return j;
	}
};
B._$litElement$ = !0, B.finalized = !0, z.litElementHydrateSupport?.({ LitElement: B }), (0, z.litElementPolyfillSupport)?.({ LitElement: B }), (z.litElementVersions ??= []).push("4.2.2");
// src/entity-table/editor-model.ts
function V(e) {
	return e.separator ? "separator" : e.repeat ? "repeat" : "cells";
}
function Ce(e) {
	return e == null ? "empty" : typeof e == "string" ? "text" : e.entities && e.entities.length > 0 ? "entities" : e.entity ? "entity" : "text";
}
function we(e) {
	let t = Ce(e);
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
function H(e) {
	return e != null && e !== "" && !(typeof e == "number" && Number.isNaN(e));
}
function Te(e, t) {
	if (e.kind === "empty") return null;
	let n = t && typeof t == "object" ? t : {}, r = {};
	if (e.kind === "entity") H(e.entity) && (r.entity = e.entity);
	else if (e.kind === "entities") {
		let t = new Map((n.entities ?? []).map((e) => [typeof e == "string" ? e : e.entity, e]));
		r.entities = (e.entities ?? []).filter(H).map((e) => t.get(e) ?? e), H(e.separator) && e.separator !== "/" && (r.separator = e.separator);
	}
	H(e.text) && (r.text = e.text), e.kind !== "text" && (H(e.attribute) && (r.attribute = e.attribute), H(e.factor) && e.factor !== 1 && (r.factor = e.factor), H(e.precision) && (r.precision = e.precision), e.hide_unit ? r.unit = null : H(e.unit) && (r.unit = e.unit), n.colors && (r.colors = n.colors), n.state_map && (r.state_map = n.state_map), (H(e.highlight_max) || H(e.highlight_min)) && (r.highlight = {}, H(e.highlight_max) && (r.highlight.max = e.highlight_max), H(e.highlight_min) && (r.highlight.min = e.highlight_min))), H(e.color) && (r.color = e.color), H(e.align) && (r.align = e.align), H(e.colspan) && e.colspan !== 1 && (r.colspan = e.colspan), e.small && (r.small = !0), e.bold && (r.bold = !0);
	let i = Object.keys(r);
	return e.kind === "text" && i.length === 1 && i[0] === "text" ? r.text ?? "" : e.kind === "text" && i.length === 0 ? "" : r;
}
function Ee(e) {
	return Object.entries(e ?? {}).map(([e, t]) => {
		let n = typeof t == "string" ? { text: t } : t, r = { state: e };
		return n.text !== void 0 && (r.text = n.text), n.color === null ? r.no_color = !0 : n.color !== void 0 && (r.color = n.color), r;
	});
}
function De(e) {
	if (e.length === 0) return;
	let t = {};
	for (let n of e) {
		let e = n.state ?? "";
		if (n.no_color || H(n.color)) {
			let r = {};
			H(n.text) && (r.text = n.text), r.color = n.no_color ? null : n.color, t[e] = r;
		} else t[e] = n.text ?? "";
	}
	return t;
}
function Oe(e) {
	let t = e.map((e) => {
		let t = { color: e.color };
		return H(e.state) ? t.state = e.state : (H(e.from) && (t.from = e.from), H(e.to) && (t.to = e.to)), t;
	}).filter((e) => H(e.color));
	return t.length > 0 ? t : void 0;
}
function ke(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	let t = (e) => e.slice(e.indexOf(".") + 1);
	if (e.entities && e.entities.length > 0) {
		let n = e.entities[0], r = t(typeof n == "string" ? n : n.entity);
		return e.entities.length > 1 ? `${r} +${e.entities.length - 1}` : r;
	}
	return e.entity ? t(e.entity) : e.text ?? "";
}
function U(e, t, n) {
	if (n < 0 || n >= e.length || t === n) return e;
	let r = [...e], [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
function W(e, t) {
	return e.map((e) => e.separator ? e : {
		...e,
		cells: t([...e.cells ?? []])
	});
}
function Ae(e) {
	return {
		...e,
		columns: [...e.columns, { align: "right" }]
	};
}
function je(e, t) {
	return e.columns.length <= 1 ? e : {
		...e,
		columns: e.columns.filter((e, n) => n !== t),
		rows: W(e.rows, (e) => e.filter((e, n) => n !== t))
	};
}
function Me(e, t, n) {
	let r = U(e.columns, t, n);
	if (r === e.columns) return e;
	let i = e.columns.length;
	return {
		...e,
		columns: r,
		rows: W(e.rows, (e) => G(U([...e, ...Array(Math.max(0, i - e.length)).fill(null)], t, n)))
	};
}
function Ne(e, t, n) {
	let r = [...e.columns];
	return r[t] = n, {
		...e,
		columns: r
	};
}
function G(e) {
	let t = [...e];
	for (; t.length > 0 && t[t.length - 1] === null;) t.pop();
	return t;
}
function Pe(e, t) {
	if (e === "separator") return { separator: !0 };
	let n = Array(t).fill(null);
	return n[0] = e === "repeat" ? "Zeile {n}" : "Neue Zeile", e === "repeat" ? {
		repeat: {
			from: 1,
			to: 4
		},
		cells: n
	} : { cells: n };
}
function Fe(e, t, n) {
	let r = [...e.rows];
	return r.splice(n ?? r.length, 0, Pe(t, e.columns.length)), {
		...e,
		rows: r
	};
}
function Ie(e, t) {
	return {
		...e,
		rows: e.rows.filter((e, n) => n !== t)
	};
}
function Le(e, t) {
	let n = [...e.rows];
	return n.splice(t + 1, 0, structuredClone(n[t])), {
		...e,
		rows: n
	};
}
function Re(e, t, n) {
	let r = U(e.rows, t, n);
	return r === e.rows ? e : {
		...e,
		rows: r
	};
}
function ze(e, t, n, r) {
	let i = [...e.rows], a = i[t];
	if (n === "separator") i[t] = { separator: !0 };
	else {
		let o = a.separator ? Pe("cells", e.columns.length).cells : a.cells;
		i[t] = n === "repeat" ? {
			repeat: r ?? a.repeat ?? {
				from: 1,
				to: 4
			},
			cells: o
		} : { cells: o };
	}
	return {
		...e,
		rows: i
	};
}
function Be(e, t, n, r) {
	let i = [...e.rows], a = [...i[t].cells ?? []];
	for (; a.length <= n;) a.push(null);
	return a[n] = r, i[t] = {
		...i[t],
		cells: G(a)
	}, {
		...e,
		rows: i
	};
}
function Ve(e, t, n, r, i) {
	let a = e.rows[t].cells?.[n], o = a && typeof a == "object" ? { ...a } : typeof a == "string" ? { text: a } : {};
	return i === void 0 ? delete o[r] : o[r] = i, Be(e, t, n, o);
}
// src/entity-table/entity-table-card-editor.ts
var He = {
	title: "Titel",
	name: "Name",
	align: "Ausrichtung",
	width: "Breite",
	row_kind: "Zeilenart",
	from: "von",
	to: "bis",
	repeat_from: "von (n)",
	repeat_to: "bis (n)",
	kind: "Inhalt",
	text: "Text",
	entity: "Entität",
	entities: "Entitäten",
	entities_text: "Entitäten (mit Komma getrennt)",
	separator: "Trenner",
	attribute: "Attribut statt Zustand",
	factor: "Faktor",
	precision: "Nachkommastellen",
	unit: "Einheit",
	hide_unit: "Einheit ausblenden",
	color: "Farbe",
	colspan: "Spalten überspannen",
	small: "Klein",
	bold: "Fett",
	highlight_max: "Farbe Höchstwert",
	highlight_min: "Farbe Tiefstwert",
	state: "Zustand",
	no_color: "ohne Farbe"
}, Ue = {
	width: "CSS, z. B. 32% oder 80px",
	factor: "z. B. 1000 für V → mV",
	unit: "leer = Einheit der Entität (nur ohne Faktor)",
	color: "CSS-Farbe, z. B. red oder #3399ff",
	separator: "Vorgabe /",
	entity: "In Wiederholzeilen: {n} = 1, 2 …, {nn} = 01, 02 …",
	entities_text: "{n} = 1, 2 …, {nn} = 01, 02 …",
	from: "ab diesem Wert (nach Faktor)",
	to: "bis unter diesem Wert",
	state: "leer = leerer Zustand"
}, We = [
	{
		value: "",
		label: "Vorgabe der Spalte"
	},
	{
		value: "left",
		label: "links"
	},
	{
		value: "center",
		label: "Mitte"
	},
	{
		value: "right",
		label: "rechts"
	}
], Ge = [
	{
		value: "empty",
		label: "leer"
	},
	{
		value: "text",
		label: "Text"
	},
	{
		value: "entity",
		label: "Entität"
	},
	{
		value: "entities",
		label: "Mehrere Entitäten"
	}
], Ke = [
	{
		value: "cells",
		label: "Zeile"
	},
	{
		value: "repeat",
		label: "Wiederholzeile"
	},
	{
		value: "separator",
		label: "Trennlinie"
	}
], K = { text: {} }, q = (e) => ({ select: {
	mode: "dropdown",
	options: e
} }), qe = [{
	name: "name",
	selector: K
}, {
	type: "grid",
	name: "",
	schema: [{
		name: "align",
		required: !0,
		selector: q(We.slice(1))
	}, {
		name: "width",
		selector: K
	}]
}], Je = [{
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
}], Ye = [{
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
function Xe(e, t) {
	let n = [{
		name: "kind",
		required: !0,
		selector: q(Ge)
	}];
	return e === "empty" || (e === "text" ? n.push({
		name: "text",
		selector: K
	}) : (e === "entity" ? n.push({
		name: "entity",
		selector: t ? K : { entity: {} }
	}) : (n.push(t ? {
		name: "entities_text",
		selector: K
	} : {
		name: "entities",
		selector: { entity: { multiple: !0 } }
	}), n.push({
		name: "separator",
		selector: K
	})), n.push({
		name: "text",
		selector: K
	}), n.push({
		type: "expandable",
		name: "",
		title: "Wert",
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
	}), t && n.push({
		type: "expandable",
		name: "",
		title: "Höchst- und Tiefstwert der Spalte markieren",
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
	})), n.push({
		type: "expandable",
		name: "",
		title: "Darstellung",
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
					selector: q(We)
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
	})), n;
}
var Ze = class extends B {
	constructor(...e) {
		super(...e), this._label = (e) => He[e.name] ?? e.name, this._helper = (e) => Ue[e.name];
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
		return A`<ha-form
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
		return A`<button class="icon ${i ? "danger" : ""}" title=${t} ?disabled=${r} @click=${n}>
      <ha-icon .icon=${e}></ha-icon>
    </button>`;
	}
	_renderColumns(e) {
		let t = this._selection?.kind === "column" ? this._selection.index : void 0;
		return A`<div class="section">
      <div class="heading">
        <span>Spalten</span>
        ${this._iconButton("mdi:table-column-plus-after", "Spalte hinzufügen", () => {
			let t = Ae(e);
			this._selection = {
				kind: "column",
				index: t.columns.length - 1
			}, this._emit(t);
		})}
      </div>
      <div class="chips">
        ${e.columns.map((e, n) => A`<button
            class="chip ${t === n ? "selected" : ""}"
            @click=${() => this._selection = t === n ? void 0 : {
			kind: "column",
			index: n
		}}
          >
            ${e.name || `Spalte ${n + 1}`}
          </button>`)}
      </div>
      ${t === void 0 ? M : this._renderColumnDetails(e, t)}
    </div>`;
	}
	_renderColumnDetails(e, t) {
		let n = e.columns[t];
		return A`<div class="details">
      <div class="toolbar">
        <span class="subtitle">Spalte ${t + 1}</span>
        ${this._iconButton("mdi:arrow-left", "Nach links", () => this._moveColumn(t, -1), t === 0)}
        ${this._iconButton("mdi:arrow-right", "Nach rechts", () => this._moveColumn(t, 1), t === e.columns.length - 1)}
        ${this._iconButton("mdi:delete", "Spalte mit allen Zellen löschen", () => this._emit(je(e, t)), e.columns.length <= 1, !0)}
      </div>
      ${this._form({
			name: n.name ?? "",
			align: n.align ?? (t === 0 ? "left" : "right"),
			width: n.width ?? ""
		}, qe, (n) => {
			let r = {};
			n.name && (r.name = String(n.name));
			let i = t === 0 ? "left" : "right";
			n.align && n.align !== i && (r.align = n.align), n.width && (r.width = String(n.width)), this._emit(Ne(e, t, r));
		})}
    </div>`;
	}
	_moveColumn(e, t) {
		this._config && (this._selection = {
			kind: "column",
			index: e + t
		}, this._emit(Me(this._config, e, e + t)));
	}
	_renderRows(e) {
		let t = this._selection, n = t && t.kind !== "column" ? t.row : void 0, r = n === void 0 ? void 0 : n + 1, i = (t) => {
			let n = Fe(e, t, r);
			this._selection = {
				kind: "row",
				row: r ?? n.rows.length - 1
			}, this._emit(n);
		};
		return A`<div class="section">
      <div class="heading">
        <span>Zeilen</span>
        <span class="hint">Zelle anklicken zum Bearbeiten, Zeilennummer für die Zeile</span>
      </div>
      <div class="grid-wrap">
        <table class="grid">
          <thead>
            <tr>
              <th></th>
              ${e.columns.map((e, t) => A`<th>${e.name || `Spalte ${t + 1}`}</th>`)}
            </tr>
          </thead>
          <tbody>
            ${e.rows.map((t, r) => this._renderGridRow(e, r, n === r))}
          </tbody>
        </table>
      </div>
      <div class="add-row">
        <button class="text" @click=${() => i("cells")}><ha-icon icon="mdi:table-row-plus-after"></ha-icon>Zeile</button>
        <button class="text" @click=${() => i("repeat")}><ha-icon icon="mdi:repeat"></ha-icon>Wiederholzeile</button>
        <button class="text" @click=${() => i("separator")}><ha-icon icon="mdi:minus"></ha-icon>Trennlinie</button>
      </div>
      ${n === void 0 ? M : this._renderRowDetails(e, n)}
    </div>`;
	}
	_renderGridRow(e, t, n) {
		let r = e.rows[t], i = V(r), a = this._selection, o = A`<td
      class="rownum ${n && a?.kind === "row" ? "selected" : ""}"
      title=${i === "repeat" ? `Wiederholzeile ${r.repeat?.from}–${r.repeat?.to}` : "Zeile bearbeiten"}
      @click=${() => this._selection = {
			kind: "row",
			row: t
		}}
    >
      ${i === "repeat" ? A`<ha-icon icon="mdi:repeat"></ha-icon>` : t + 1}
    </td>`;
		if (i === "separator") return A`<tr class=${n ? "row-selected" : ""}>
        ${o}
        <td class="separator" colspan=${e.columns.length} @click=${() => this._selection = {
			kind: "row",
			row: t
		}}>
          <hr />
        </td>
      </tr>`;
		let s = r.cells ?? [];
		return A`<tr class=${n ? "row-selected" : ""}>
      ${o}
      ${e.columns.map((e, n) => {
			let r = s[n], i = a?.kind === "cell" && a.row === t && a.column === n, o = ke(r), c = typeof r == "object" && !!r && (r.entity || r.entities?.length);
			return A`<td
          class="cell ${i ? "selected" : ""} ${c ? "entity" : ""}"
          title=${o}
          @click=${() => this._selection = {
				kind: "cell",
				row: t,
				column: n
			}}
        >
          ${o || A`<span class="empty">–</span>`}
        </td>`;
		})}
    </tr>`;
	}
	_renderRowDetails(e, t) {
		let n = e.rows[t], r = V(n), i = this._selection, a = [{
			name: "row_kind",
			required: !0,
			selector: q(Ke)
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
		}), A`<div class="details">
      <div class="toolbar">
        <span class="subtitle">Zeile ${t + 1}</span>
        ${this._iconButton("mdi:arrow-up", "Nach oben", () => this._moveRow(t, -1), t === 0)}
        ${this._iconButton("mdi:arrow-down", "Nach unten", () => this._moveRow(t, 1), t === e.rows.length - 1)}
        ${this._iconButton("mdi:content-copy", "Zeile kopieren", () => {
			this._selection = {
				kind: "row",
				row: t + 1
			}, this._emit(Le(e, t));
		})}
        ${this._iconButton("mdi:delete", "Zeile löschen", () => {
			this._selection = void 0, this._emit(Ie(e, t));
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
			this._emit(ze(e, t, a, a === "repeat" ? c : void 0));
		})}
      ${i?.kind === "cell" && i.row === t && r !== "separator" ? this._renderCellDetails(e, t, i.column, r === "repeat") : M}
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
		}, this._emit(Re(this._config, e, e + t));
	}
	_renderCellDetails(e, t, n, r) {
		let i = e.rows[t].cells?.[n], a = we(i), o = {
			...a,
			entities_text: (a.entities ?? []).join(", "),
			align: a.align ?? ""
		}, s = e.columns[n]?.name || `Spalte ${n + 1}`, c = a.kind === "entity" || a.kind === "entities", l = i && typeof i == "object" ? i : {};
		return A`<div class="cell-details">
      <div class="subtitle">Zelle: Zeile ${t + 1}, ${s}</div>
      ${this._form(o, Xe(a.kind, r), (o) => {
			let s = { ...o };
			s.kind = s.kind ?? a.kind, r && s.kind === "entities" && (s.entities = String(o.entities_text ?? "").split(",").map((e) => e.trim()).filter((e) => e !== "")), delete s.entities_text, this._emit(Be(e, t, n, Te(s, i)));
		})}
      ${c ? this._renderColorRules(e, t, n, l.colors ?? []) : M}
      ${c ? this._renderStateMap(e, t, n, Ee(l.state_map)) : M}
    </div>`;
	}
	_renderColorRules(e, t, n, r) {
		let i = (r) => {
			let i = Oe(r.filter((e) => e.color)), a = r.filter((e) => !e.color);
			this._emit(Ve(e, t, n, "colors", a.length ? [...i ?? [], ...a] : i));
		};
		return A`<div class="list">
      <div class="list-heading">
        <span>Farbregeln</span>
        <span class="hint">erste passende gilt: Bereich von–bis oder ein Zustand</span>
        ${this._iconButton("mdi:plus", "Regel hinzufügen", () => i([...r, { color: "" }]))}
      </div>
      ${r.map((e, t) => A`<div class="list-row">
          ${this._form({ ...e }, Je, (e) => {
			let n = [...r];
			n[t] = e, i(n);
		})}
          ${this._iconButton("mdi:delete", "Regel löschen", () => i(r.filter((e, n) => n !== t)), !1, !0)}
        </div>`)}
    </div>`;
	}
	_renderStateMap(e, t, n, r) {
		let i = (r) => {
			this._emit(Ve(e, t, n, "state_map", De(r)));
		};
		return A`<div class="list">
      <div class="list-heading">
        <span>Zustandstexte</span>
        <span class="hint">z. B. on → ein, off → aus in Rot</span>
        ${this._iconButton("mdi:plus", "Zustand hinzufügen", () => i([...r, { state: `neu${r.length + 1}` }]))}
      </div>
      ${r.map((e, t) => A`<div class="list-row">
          ${this._form({ ...e }, Ye, (e) => {
			let n = [...r];
			n[t] = e, i(n);
		})}
          ${this._iconButton("mdi:delete", "Zustand löschen", () => i(r.filter((e, n) => n !== t)), !1, !0)}
        </div>`)}
    </div>`;
	}
	render() {
		let e = this._config;
		return !e || !this.hass ? M : A`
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
customElements.get("graphic-entity-table-card-editor") || customElements.define("graphic-entity-table-card-editor", Ze);
// src/entity-table/resolve.ts
var J = "–", Qe = /* @__PURE__ */ new Set(["unavailable", "unknown"]);
function $e(e) {
	if (!Array.isArray(e.columns) || e.columns.length === 0) throw Error("graphic-entity-table-card: columns fehlt oder ist leer");
	if (!Array.isArray(e.rows)) throw Error("graphic-entity-table-card: rows fehlt");
	e.rows.forEach((t, n) => {
		let r = n + 1;
		if (t.repeat) {
			let { from: e, to: n } = t.repeat;
			if (!Number.isInteger(e) || !Number.isInteger(n) || e > n) throw Error(`graphic-entity-table-card: Zeile ${r}: repeat braucht ganze Zahlen from <= to`);
		}
		let i = (t.cells ?? []).reduce((e, t) => e + (t && typeof t == "object" ? t.colspan ?? 1 : 1), 0);
		if (i > e.columns.length) throw Error(`graphic-entity-table-card: Zeile ${r} hat ${i} Zellen, aber nur ${e.columns.length} Spalten`);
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
function et(e) {
	return e.locale?.language ?? e.language ?? "de";
}
function tt(e, t, n) {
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
function nt(e, t) {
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
	if (Qe.has(a)) return {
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
		text: tt(u, e.precision, et(t)),
		unit: s,
		color: Z(e.colors, a, d) ?? e.color,
		title: r,
		numeric: d
	};
}
var rt = [
	"attribute",
	"precision",
	"factor",
	"unit",
	"color",
	"colors",
	"state_map"
];
function it(e) {
	let t = {};
	for (let n of rt) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
function at(e, t, n, r) {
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
		...it(a)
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
		value: nt(e, r)
	}));
	return o.parts = l.map(({ spec: e, value: t }) => {
		let n = {
			text: t.text,
			entity: e.entity
		};
		return t.color !== void 0 && (n.color = t.color), t.title !== void 0 && (n.title = t.title), t.numeric !== void 0 && (n.numeric = t.numeric), n;
	}), o.suffix = l.find(({ value: e }) => e.unit !== "")?.value.unit ?? "", a.text && o.parts.unshift({ text: a.text }), o;
}
function ot(e) {
	return e && typeof e == "object" ? e.highlight : void 0;
}
function st(e, t) {
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		e.group !== void 0 && n.set(e.group, [...n.get(e.group) ?? [], t]);
	});
	for (let r of n.values()) (e[r[0]].row.cells ?? []).forEach((e, n) => {
		let i = ot(e);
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
function ct(e, t) {
	let n = X(e.rows), r = e.defaults ?? {}, i = e.columns.length, a = n.map(({ row: n }) => {
		if (n.separator) return {
			kind: "separator",
			colspan: i
		};
		let a = 0;
		return {
			kind: "cells",
			cells: (n.cells ?? []).map((n) => {
				let i = at(n, e.columns[a]?.align ?? (a === 0 ? "left" : "right"), r, t);
				return a += i.colspan, i;
			})
		};
	});
	return st(n, a), a;
}
function lt(e) {
	let t = /* @__PURE__ */ new Set();
	for (let { row: n } of X(e.rows)) for (let e of n.cells ?? []) if (e && typeof e == "object") {
		e.entity && t.add(e.entity);
		for (let n of e.entities ?? []) t.add(typeof n == "string" ? n : n.entity);
	}
	return [...t];
}
// src/entity-table/entity-table-card.ts
var ut = "0.4.0", dt = class extends B {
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
		$e(e), this._config = e, this._entities = lt(e);
	}
	static getConfigElement() {
		return document.createElement("graphic-entity-table-card-editor");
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
		if (!e.entity) return A`<span style=${t}>${e.text}</span>`;
		let n = e.entity;
		return A`<span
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
		let t = e.parts.filter((e) => !e.entity), n = e.parts.filter((e) => e.entity), r = A`${t.map((e) => this._renderPart(e))}${t.length && n.length ? " " : M}${n.map((t, n) => A`${n > 0 ? e.separator : M}${this._renderPart(t)}`)}${e.suffix ? A`&nbsp;${e.suffix}` : M}`;
		return A`<td class=${e.bold ? "bold" : ""} style="text-align: ${e.align}" colspan=${e.colspan}>${e.small ? A`<small>${r}</small>` : r}</td>`;
	}
	render() {
		if (!this._config || !this.hass) return M;
		let e = this._config, t = ct(e, this.hass), n = e.columns.some((e) => e.name);
		return A`<ha-card .header=${e.title}>
      <div class="content ${e.title ? "titled" : ""}">
        <table>
          ${n ? A`<thead>
                <tr>
                  ${e.columns.map((e, t) => A`<th
                        style="text-align: ${e.align ?? (t === 0 ? "left" : "right")}; ${e.width ? `width: ${e.width}` : ""}"
                      >
                        ${e.name ?? ""}
                      </th>`)}
                </tr>
              </thead>` : M}
          <tbody>
            ${t.map((e) => e.kind === "separator" ? A`<tr class="separator"><td colspan=${e.colspan}><hr /></td></tr>` : A`<tr>${e.cells.map((e) => this._renderCell(e))}</tr>`)}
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
customElements.get("graphic-entity-table-card") || customElements.define("graphic-entity-table-card", dt), window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "graphic-entity-table-card") || window.customCards.push({
	type: "graphic-entity-table-card",
	name: "Graphic Entity Table Card",
	description: "Tabelle aus Entitäten; jeder Wert öffnet das Verlaufs-Popup",
	preview: !1,
	documentationURL: "https://github.com/jgatringer/ha-cards"
}), console.info(`%c graphic-entity-table-card %c ${ut} `, "background:#03a9f4;color:#fff", "background:#555;color:#fff");
// src/multitab/normalize.ts
var ft = {
	"--mdc-theme-primary": "active_color",
	"--mdc-tab-color-default": "inactive_color",
	"--mdc-tab-text-label-color-default": "inactive_color",
	"--mdc-typography-button-font-size": "font_size",
	"--mdc-icon-size": "icon_size",
	"--mdc-tab-height": "tab_height",
	"--mdc-tab-horizontal-padding": "tab_padding"
}, pt = [
	"title",
	"icon",
	"grid_options",
	"layout_options",
	"visibility"
];
function mt(e) {
	if ("styles" in e || "options" in e || "attributes" in e) return !0;
	let t = e.tabs;
	return Array.isArray(t) && t.some((e) => e && typeof e == "object" && "attributes" in e);
}
function ht(e) {
	let t = {};
	for (let [n, r] of Object.entries(e ?? {})) {
		let e = ft[n];
		e && e !== "compact" && t[e] === void 0 && (t[e] = r);
	}
	return t;
}
function gt(e) {
	let t = {};
	return e.attributes?.label !== void 0 && (t.label = e.attributes.label), e.attributes?.icon !== void 0 && (t.icon = e.attributes.icon), e.card !== void 0 && (t.card = e.card), t;
}
function _t(e) {
	if (!e || !Array.isArray(e.tabs)) throw Error("graphic-multitab-card: tabs fehlt");
	if (!mt(e)) return {
		...e,
		tabs: e.tabs.map((e) => ({ ...e }))
	};
	let t = e, n = {
		type: t.type,
		tabs: t.tabs.map(gt)
	};
	for (let e of pt) t[e] !== void 0 && (n[e] = t[e]);
	let r = ht(t.styles);
	(t.attributes?.minWidth === !0 || t.tabs.length > 0 && t.tabs.every((e) => e.attributes?.minWidth === !0)) && (r.compact = !0), Object.keys(r).length > 0 && (n.style = r);
	let i = t.options?.defaultTabIndex;
	return typeof i == "number" && (n.default_tab = i), n;
}
function vt(e) {
	if (!Array.isArray(e.tabs) || e.tabs.length === 0) throw Error("graphic-multitab-card: mindestens ein Tab nötig");
	e.tabs.forEach((e, t) => {
		if (e.card !== void 0 && (typeof e.card != "object" || typeof e.card.type != "string")) throw Error(`graphic-multitab-card: Tab ${t + 1} hat eine Karte ohne type`);
	});
}
function yt(e, t) {
	let n = e.tabs.length;
	if (e.remember && t !== void 0 && t >= 0 && t < n) return t;
	let r = e.default_tab ?? 0;
	return r >= 0 && r < n ? r : 0;
}
function bt(e) {
	let t = e.tabs.map((e, t) => e.label ?? e.icon ?? String(t));
	return `graphic-multitab-card:${e.title ?? ""}:${t.join("|")}`;
}
// src/multitab/multitab-card-editor.ts
var xt = {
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
}, St = {
	active_color: "CSS-Farbe, z. B. orange oder #ff9800",
	inactive_color: "CSS-Farbe, z. B. rgba(0, 102, 255, 0.8)",
	font_size: "z. B. 12px",
	icon_size: "z. B. 18px",
	tab_height: "z. B. 28px",
	tab_padding: "z. B. 2px"
}, Q = { text: {} }, Ct = [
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
], wt = [{
	type: "grid",
	name: "",
	schema: [{
		name: "label",
		selector: Q
	}, {
		name: "icon",
		selector: { icon: {} }
	}]
}], Tt;
function Et() {
	return Tt ||= (async () => {
		if (customElements.get("hui-card-element-editor") && customElements.get("hui-card-picker")) return;
		let e = (await window.loadCardHelpers()).createCardElement({
			type: "vertical-stack",
			cards: []
		});
		await (customElements.get("hui-vertical-stack-card") ?? e.constructor).getConfigElement();
	})();
}
function Dt(e) {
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
function Ot(e, t, n) {
	if (n < 0 || n >= e.length || t === n) return e;
	let r = [...e], [i] = r.splice(t, 1);
	return r.splice(n, 0, i), r;
}
var kt = class extends B {
	constructor(...e) {
		super(...e), this._selected = 0, this._picking = !1, this._ready = !1, this._computeLabel = (e) => xt[e.name] ?? e.name, this._computeHelper = (e) => St[e.name];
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
		this._config = _t(e), this._selected >= this._config.tabs.length && (this._selected = Math.max(0, this._config.tabs.length - 1));
	}
	connectedCallback() {
		super.connectedCallback(), Et().then(() => {
			this._ready = !0;
		}).catch((e) => {
			console.error("graphic-multitab-card: Karteneditor von Home Assistant nicht ladbar", e), this._ready = !0;
		});
	}
	_emit(e) {
		this._config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: Dt(e) },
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
		let t = this._selected + e, n = Ot(this._config.tabs, this._selected, t);
		n !== this._config.tabs && (this._selected = t, this._emit({
			...this._config,
			tabs: n
		}));
	}
	_selectTab(e) {
		this._selected = e, this._picking = !1;
	}
	_renderCardArea(e) {
		return this._ready ? this._picking || !e.card ? A`${e.card ? A`<button class="link" @click=${() => this._picking = !1}>Abbrechen, Karte behalten</button>` : M}
        <hui-card-picker .hass=${this.hass} .lovelace=${this.lovelace} @config-changed=${this._cardChanged}></hui-card-picker>` : A`<hui-card-element-editor
      .hass=${this.hass}
      .lovelace=${this.lovelace}
      .value=${e.card}
      @config-changed=${this._cardChanged}
    ></hui-card-element-editor>` : A`<div class="hint">Lade Karteneditor …</div>`;
	}
	render() {
		let e = this._config;
		if (!e || !this.hass) return M;
		let t = e.tabs[this._selected] ?? {}, n = {
			title: e.title ?? "",
			icon: e.icon ?? "",
			default_tab: e.default_tab ?? 0,
			remember: e.remember ?? !1,
			style: e.style ?? {}
		};
		return A`
      <ha-form
        .hass=${this.hass}
        .data=${n}
        .schema=${Ct}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._generalChanged}
      ></ha-form>

      <div class="tabbar">
        <div class="tabs">
          ${e.tabs.map((e, t) => A`<button
              class="tab ${t === this._selected ? "active" : ""}"
              @click=${() => this._selectTab(t)}
              title=${e.label ?? ""}
            >
              ${e.icon ? A`<ha-icon .icon=${e.icon}></ha-icon>` : M}<span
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
          .schema=${wt}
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
customElements.get("graphic-multitab-card-editor") || customElements.define("graphic-multitab-card-editor", kt);
// src/multitab/multitab-card.ts
var At = {
	active_color: "--multitab-active-color",
	inactive_color: "--multitab-inactive-color",
	font_size: "--multitab-font-size",
	icon_size: "--multitab-icon-size",
	tab_height: "--multitab-tab-height",
	tab_padding: "--multitab-tab-padding"
};
function jt(e) {
	return Object.entries(At).map(([t, n]) => {
		let r = e?.[t];
		return r ? `${n}: ${r};` : void 0;
	}).filter((e) => e !== void 0).join(" ");
}
var $;
function Mt() {
	if (!$) {
		if (!window.loadCardHelpers) return Promise.reject(/* @__PURE__ */ Error("loadCardHelpers fehlt (nicht in Home Assistant?)"));
		$ = window.loadCardHelpers();
	}
	return $;
}
var Nt = class extends B {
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
		let t = _t(e);
		vt(t), this._config = t, this._cards = [], this._generation++, this._selected = yt(t, this._readRemembered(t));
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
			let t = window.localStorage.getItem(bt(e));
			return t === null ? void 0 : Number(t);
		} catch {
			return;
		}
	}
	_remember(e) {
		if (this._config?.remember) try {
			window.localStorage.setItem(bt(this._config), String(e));
		} catch {}
	}
	async _createCard(e) {
		let t = this._config?.tabs[e]?.card;
		if (!t) return;
		let n = this._generation, r;
		try {
			r = (await Mt()).createCardElement(t);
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
		let n = this._generation, r = await Mt();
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
		if (!e) return M;
		let t = this._selected, n = this._cards[t], r = e.tabs[t];
		return A`<div class="root ${e.style?.compact ? "compact" : ""}" style=${jt(e.style)}>
      ${e.title ? A`<div class="title">${e.icon ? A`<ha-icon .icon=${e.icon}></ha-icon>` : M}${e.title}</div>` : M}
      <div class="tabs" role="tablist" @keydown=${this._onKeydown}>
        ${e.tabs.map((e, n) => A`<button
            class="tab ${n === t ? "active" : ""}"
            role="tab"
            aria-selected=${n === t ? "true" : "false"}
            tabindex=${n === t ? "0" : "-1"}
            title=${e.label ?? ""}
            @click=${() => this._select(n)}
          >
            ${e.icon ? A`<ha-icon .icon=${e.icon}></ha-icon>` : M}
            ${e.label ? A`<span class="label">${e.label}</span>` : M}
          </button>`)}
      </div>
      <div class="panel" role="tabpanel">
        ${n ?? (r?.card ? M : A`<div class="empty">Keine Karte in diesem Tab</div>`)}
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
customElements.get("graphic-multitab-card") || customElements.define("graphic-multitab-card", Nt), window.customCards = window.customCards ?? [], window.customCards.some((e) => e.type === "graphic-multitab-card") || window.customCards.push({
	type: "graphic-multitab-card",
	name: "Graphic Multitab Card",
	description: "Tabs mit beliebigen Karten, verschachtelbar, mit grafischem Editor",
	preview: !0,
	documentationURL: "https://github.com/jgatringer/ha-cards"
});
