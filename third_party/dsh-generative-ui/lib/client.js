window.__ModuleLoader__.load({ id: "dsh-generative-ui", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __toCommonJS = (from) => {
  var entry = (__moduleCache ??= new WeakMap).get(from), desc;
  if (entry)
    return entry;
  entry = __defProp({}, "__esModule", { value: true });
  if (from && typeof from === "object" || typeof from === "function") {
    for (var key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(entry, key))
        __defProp(entry, key, {
          get: __accessProp.bind(from, key),
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
  }
  __moduleCache.set(from, entry);
  return entry;
};
var __moduleCache;
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};
var __esm = (fn, res, err) => () => {
  if (fn)
    try {
      res = fn(fn = 0);
    } catch (e) {
      err = [e];
    }
  if (err)
    throw err[0];
  return res;
};

// node_modules/react-dom/cjs/react-dom-server-legacy.browser.production.min.js
var require_react_dom_server_legacy_browser_production_min = __commonJS(function(exports2) {
  var aa = require("react");
  function l(a) {
    for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1;c < arguments.length; c++)
      b += "&args[]=" + encodeURIComponent(arguments[c]);
    return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var p = Object.prototype.hasOwnProperty;
  var fa = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
  var ha = {};
  var ia = {};
  function ja(a) {
    if (p.call(ia, a))
      return true;
    if (p.call(ha, a))
      return false;
    if (fa.test(a))
      return ia[a] = true;
    ha[a] = true;
    return false;
  }
  function r(a, b, c, d, f, e, g) {
    this.acceptsBooleans = b === 2 || b === 3 || b === 4;
    this.attributeName = d;
    this.attributeNamespace = f;
    this.mustUseProperty = c;
    this.propertyName = a;
    this.type = b;
    this.sanitizeURL = e;
    this.removeEmptyString = g;
  }
  var t = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
    t[a] = new r(a, 0, false, a, null, false, false);
  });
  [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
    var b = a[0];
    t[b] = new r(b, 1, false, a[1], null, false, false);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
    t[a] = new r(a, 2, false, a.toLowerCase(), null, false, false);
  });
  ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
    t[a] = new r(a, 2, false, a, null, false, false);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
    t[a] = new r(a, 3, false, a.toLowerCase(), null, false, false);
  });
  ["checked", "multiple", "muted", "selected"].forEach(function(a) {
    t[a] = new r(a, 3, true, a, null, false, false);
  });
  ["capture", "download"].forEach(function(a) {
    t[a] = new r(a, 4, false, a, null, false, false);
  });
  ["cols", "rows", "size", "span"].forEach(function(a) {
    t[a] = new r(a, 6, false, a, null, false, false);
  });
  ["rowSpan", "start"].forEach(function(a) {
    t[a] = new r(a, 5, false, a.toLowerCase(), null, false, false);
  });
  var ka = /[\-:]([a-z])/g;
  function la(a) {
    return a[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
    var b = a.replace(ka, la);
    t[b] = new r(b, 1, false, a, null, false, false);
  });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
    var b = a.replace(ka, la);
    t[b] = new r(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
  });
  ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
    var b = a.replace(ka, la);
    t[b] = new r(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
  });
  ["tabIndex", "crossOrigin"].forEach(function(a) {
    t[a] = new r(a, 1, false, a.toLowerCase(), null, false, false);
  });
  t.xlinkHref = new r("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
  ["src", "href", "action", "formAction"].forEach(function(a) {
    t[a] = new r(a, 1, false, a.toLowerCase(), null, true, true);
  });
  var u = {
    animationIterationCount: true,
    aspectRatio: true,
    borderImageOutset: true,
    borderImageSlice: true,
    borderImageWidth: true,
    boxFlex: true,
    boxFlexGroup: true,
    boxOrdinalGroup: true,
    columnCount: true,
    columns: true,
    flex: true,
    flexGrow: true,
    flexPositive: true,
    flexShrink: true,
    flexNegative: true,
    flexOrder: true,
    gridArea: true,
    gridRow: true,
    gridRowEnd: true,
    gridRowSpan: true,
    gridRowStart: true,
    gridColumn: true,
    gridColumnEnd: true,
    gridColumnSpan: true,
    gridColumnStart: true,
    fontWeight: true,
    lineClamp: true,
    lineHeight: true,
    opacity: true,
    order: true,
    orphans: true,
    tabSize: true,
    widows: true,
    zIndex: true,
    zoom: true,
    fillOpacity: true,
    floodOpacity: true,
    stopOpacity: true,
    strokeDasharray: true,
    strokeDashoffset: true,
    strokeMiterlimit: true,
    strokeOpacity: true,
    strokeWidth: true
  };
  var ma = ["Webkit", "ms", "Moz", "O"];
  Object.keys(u).forEach(function(a) {
    ma.forEach(function(b) {
      b = b + a.charAt(0).toUpperCase() + a.substring(1);
      u[b] = u[a];
    });
  });
  var na = /["'&<>]/;
  function v(a) {
    if (typeof a === "boolean" || typeof a === "number")
      return "" + a;
    a = "" + a;
    var b = na.exec(a);
    if (b) {
      var c = "", d, f = 0;
      for (d = b.index;d < a.length; d++) {
        switch (a.charCodeAt(d)) {
          case 34:
            b = "&quot;";
            break;
          case 38:
            b = "&amp;";
            break;
          case 39:
            b = "&#x27;";
            break;
          case 60:
            b = "&lt;";
            break;
          case 62:
            b = "&gt;";
            break;
          default:
            continue;
        }
        f !== d && (c += a.substring(f, d));
        f = d + 1;
        c += b;
      }
      a = f !== d ? c + a.substring(f, d) : c;
    }
    return a;
  }
  var oa = /([A-Z])/g;
  var pa = /^ms-/;
  var qa = Array.isArray;
  function w(a, b) {
    return { insertionMode: a, selectedValue: b };
  }
  function ra(a, b, c) {
    switch (b) {
      case "select":
        return w(1, c.value != null ? c.value : c.defaultValue);
      case "svg":
        return w(2, null);
      case "math":
        return w(3, null);
      case "foreignObject":
        return w(1, null);
      case "table":
        return w(4, null);
      case "thead":
      case "tbody":
      case "tfoot":
        return w(5, null);
      case "colgroup":
        return w(7, null);
      case "tr":
        return w(6, null);
    }
    return 4 <= a.insertionMode || a.insertionMode === 0 ? w(1, null) : a;
  }
  var sa = new Map;
  function ta(a, b, c) {
    if (typeof c !== "object")
      throw Error(l(62));
    b = true;
    for (var d in c)
      if (p.call(c, d)) {
        var f = c[d];
        if (f != null && typeof f !== "boolean" && f !== "") {
          if (d.indexOf("--") === 0) {
            var e = v(d);
            f = v(("" + f).trim());
          } else {
            e = d;
            var g = sa.get(e);
            g !== undefined ? e = g : (g = v(e.replace(oa, "-$1").toLowerCase().replace(pa, "-ms-")), sa.set(e, g), e = g);
            f = typeof f === "number" ? f === 0 || p.call(u, d) ? "" + f : f + "px" : v(("" + f).trim());
          }
          b ? (b = false, a.push(' style="', e, ":", f)) : a.push(";", e, ":", f);
        }
      }
    b || a.push('"');
  }
  function x(a, b, c, d) {
    switch (c) {
      case "style":
        ta(a, b, d);
        return;
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
        return;
    }
    if (!(2 < c.length) || c[0] !== "o" && c[0] !== "O" || c[1] !== "n" && c[1] !== "N") {
      if (b = t.hasOwnProperty(c) ? t[c] : null, b !== null) {
        switch (typeof d) {
          case "function":
          case "symbol":
            return;
          case "boolean":
            if (!b.acceptsBooleans)
              return;
        }
        c = b.attributeName;
        switch (b.type) {
          case 3:
            d && a.push(" ", c, '=""');
            break;
          case 4:
            d === true ? a.push(" ", c, '=""') : d !== false && a.push(" ", c, '="', v(d), '"');
            break;
          case 5:
            isNaN(d) || a.push(" ", c, '="', v(d), '"');
            break;
          case 6:
            !isNaN(d) && 1 <= d && a.push(" ", c, '="', v(d), '"');
            break;
          default:
            b.sanitizeURL && (d = "" + d), a.push(" ", c, '="', v(d), '"');
        }
      } else if (ja(c)) {
        switch (typeof d) {
          case "function":
          case "symbol":
            return;
          case "boolean":
            if (b = c.toLowerCase().slice(0, 5), b !== "data-" && b !== "aria-")
              return;
        }
        a.push(" ", c, '="', v(d), '"');
      }
    }
  }
  function y(a, b, c) {
    if (b != null) {
      if (c != null)
        throw Error(l(60));
      if (typeof b !== "object" || !("__html" in b))
        throw Error(l(61));
      b = b.__html;
      b !== null && b !== undefined && a.push("" + b);
    }
  }
  function ua(a) {
    var b = "";
    aa.Children.forEach(a, function(a) {
      a != null && (b += a);
    });
    return b;
  }
  function va(a, b, c, d) {
    a.push(A(c));
    var f = c = null, e;
    for (e in b)
      if (p.call(b, e)) {
        var g = b[e];
        if (g != null)
          switch (e) {
            case "children":
              c = g;
              break;
            case "dangerouslySetInnerHTML":
              f = g;
              break;
            default:
              x(a, d, e, g);
          }
      }
    a.push(">");
    y(a, f, c);
    return typeof c === "string" ? (a.push(v(c)), null) : c;
  }
  var wa = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/;
  var xa = new Map;
  function A(a) {
    var b = xa.get(a);
    if (b === undefined) {
      if (!wa.test(a))
        throw Error(l(65, a));
      b = "<" + a;
      xa.set(a, b);
    }
    return b;
  }
  function ya(a, b, c, d, f) {
    switch (b) {
      case "select":
        a.push(A("select"));
        var e = null, g = null;
        for (n in c)
          if (p.call(c, n)) {
            var h = c[n];
            if (h != null)
              switch (n) {
                case "children":
                  e = h;
                  break;
                case "dangerouslySetInnerHTML":
                  g = h;
                  break;
                case "defaultValue":
                case "value":
                  break;
                default:
                  x(a, d, n, h);
              }
          }
        a.push(">");
        y(a, g, e);
        return e;
      case "option":
        g = f.selectedValue;
        a.push(A("option"));
        var k = h = null, m = null;
        var n = null;
        for (e in c)
          if (p.call(c, e)) {
            var q = c[e];
            if (q != null)
              switch (e) {
                case "children":
                  h = q;
                  break;
                case "selected":
                  m = q;
                  break;
                case "dangerouslySetInnerHTML":
                  n = q;
                  break;
                case "value":
                  k = q;
                default:
                  x(a, d, e, q);
              }
          }
        if (g != null)
          if (c = k !== null ? "" + k : ua(h), qa(g))
            for (d = 0;d < g.length; d++) {
              if ("" + g[d] === c) {
                a.push(' selected=""');
                break;
              }
            }
          else
            "" + g === c && a.push(' selected=""');
        else
          m && a.push(' selected=""');
        a.push(">");
        y(a, n, h);
        return h;
      case "textarea":
        a.push(A("textarea"));
        n = g = e = null;
        for (h in c)
          if (p.call(c, h) && (k = c[h], k != null))
            switch (h) {
              case "children":
                n = k;
                break;
              case "value":
                e = k;
                break;
              case "defaultValue":
                g = k;
                break;
              case "dangerouslySetInnerHTML":
                throw Error(l(91));
              default:
                x(a, d, h, k);
            }
        e === null && g !== null && (e = g);
        a.push(">");
        if (n != null) {
          if (e != null)
            throw Error(l(92));
          if (qa(n) && 1 < n.length)
            throw Error(l(93));
          e = "" + n;
        }
        typeof e === "string" && e[0] === `
` && a.push(`
`);
        e !== null && a.push(v("" + e));
        return null;
      case "input":
        a.push(A("input"));
        k = n = h = e = null;
        for (g in c)
          if (p.call(c, g) && (m = c[g], m != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(399, "input"));
              case "defaultChecked":
                k = m;
                break;
              case "defaultValue":
                h = m;
                break;
              case "checked":
                n = m;
                break;
              case "value":
                e = m;
                break;
              default:
                x(a, d, g, m);
            }
        n !== null ? x(a, d, "checked", n) : k !== null && x(a, d, "checked", k);
        e !== null ? x(a, d, "value", e) : h !== null && x(a, d, "value", h);
        a.push("/>");
        return null;
      case "menuitem":
        a.push(A("menuitem"));
        for (var C in c)
          if (p.call(c, C) && (e = c[C], e != null))
            switch (C) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(400));
              default:
                x(a, d, C, e);
            }
        a.push(">");
        return null;
      case "title":
        a.push(A("title"));
        e = null;
        for (q in c)
          if (p.call(c, q) && (g = c[q], g != null))
            switch (q) {
              case "children":
                e = g;
                break;
              case "dangerouslySetInnerHTML":
                throw Error(l(434));
              default:
                x(a, d, q, g);
            }
        a.push(">");
        return e;
      case "listing":
      case "pre":
        a.push(A(b));
        g = e = null;
        for (k in c)
          if (p.call(c, k) && (h = c[k], h != null))
            switch (k) {
              case "children":
                e = h;
                break;
              case "dangerouslySetInnerHTML":
                g = h;
                break;
              default:
                x(a, d, k, h);
            }
        a.push(">");
        if (g != null) {
          if (e != null)
            throw Error(l(60));
          if (typeof g !== "object" || !("__html" in g))
            throw Error(l(61));
          c = g.__html;
          c !== null && c !== undefined && (typeof c === "string" && 0 < c.length && c[0] === `
` ? a.push(`
`, c) : a.push("" + c));
        }
        typeof e === "string" && e[0] === `
` && a.push(`
`);
        return e;
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "img":
      case "keygen":
      case "link":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
        a.push(A(b));
        for (var D in c)
          if (p.call(c, D) && (e = c[D], e != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(399, b));
              default:
                x(a, d, D, e);
            }
        a.push("/>");
        return null;
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return va(a, c, b, d);
      case "html":
        return f.insertionMode === 0 && a.push("<!DOCTYPE html>"), va(a, c, b, d);
      default:
        if (b.indexOf("-") === -1 && typeof c.is !== "string")
          return va(a, c, b, d);
        a.push(A(b));
        g = e = null;
        for (m in c)
          if (p.call(c, m) && (h = c[m], h != null))
            switch (m) {
              case "children":
                e = h;
                break;
              case "dangerouslySetInnerHTML":
                g = h;
                break;
              case "style":
                ta(a, d, h);
                break;
              case "suppressContentEditableWarning":
              case "suppressHydrationWarning":
                break;
              default:
                ja(m) && typeof h !== "function" && typeof h !== "symbol" && a.push(" ", m, '="', v(h), '"');
            }
        a.push(">");
        y(a, g, e);
        return e;
    }
  }
  function za(a, b, c) {
    a.push('<!--$?--><template id="');
    if (c === null)
      throw Error(l(395));
    a.push(c);
    return a.push('"></template>');
  }
  function Aa(a, b, c, d) {
    switch (c.insertionMode) {
      case 0:
      case 1:
        return a.push('<div hidden id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
      case 2:
        return a.push('<svg aria-hidden="true" style="display:none" id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
      case 3:
        return a.push('<math aria-hidden="true" style="display:none" id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
      case 4:
        return a.push('<table hidden id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
      case 5:
        return a.push('<table hidden><tbody id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
      case 6:
        return a.push('<table hidden><tr id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
      case 7:
        return a.push('<table hidden><colgroup id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
      default:
        throw Error(l(397));
    }
  }
  function Ba(a, b) {
    switch (b.insertionMode) {
      case 0:
      case 1:
        return a.push("</div>");
      case 2:
        return a.push("</svg>");
      case 3:
        return a.push("</math>");
      case 4:
        return a.push("</table>");
      case 5:
        return a.push("</tbody></table>");
      case 6:
        return a.push("</tr></table>");
      case 7:
        return a.push("</colgroup></table>");
      default:
        throw Error(l(397));
    }
  }
  var Ca = /[<\u2028\u2029]/g;
  function Da(a) {
    return JSON.stringify(a).replace(Ca, function(a) {
      switch (a) {
        case "<":
          return "\\u003c";
        case "\u2028":
          return "\\u2028";
        case "\u2029":
          return "\\u2029";
        default:
          throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
      }
    });
  }
  function Ea(a, b) {
    b = b === undefined ? "" : b;
    return { bootstrapChunks: [], startInlineScript: "<script>", placeholderPrefix: b + "P:", segmentPrefix: b + "S:", boundaryPrefix: b + "B:", idPrefix: b, nextSuspenseID: 0, sentCompleteSegmentFunction: false, sentCompleteBoundaryFunction: false, sentClientRenderFunction: false, generateStaticMarkup: a };
  }
  function Fa(a, b, c, d) {
    if (c.generateStaticMarkup)
      return a.push(v(b)), false;
    b === "" ? a = d : (d && a.push("<!-- -->"), a.push(v(b)), a = true);
    return a;
  }
  var B = Object.assign;
  var Ga = Symbol.for("react.element");
  var Ha = Symbol.for("react.portal");
  var Ia = Symbol.for("react.fragment");
  var Ja = Symbol.for("react.strict_mode");
  var Ka = Symbol.for("react.profiler");
  var La = Symbol.for("react.provider");
  var Ma = Symbol.for("react.context");
  var Na = Symbol.for("react.forward_ref");
  var Oa = Symbol.for("react.suspense");
  var Pa = Symbol.for("react.suspense_list");
  var Qa = Symbol.for("react.memo");
  var Ra = Symbol.for("react.lazy");
  var Sa = Symbol.for("react.scope");
  var Ta = Symbol.for("react.debug_trace_mode");
  var Ua = Symbol.for("react.legacy_hidden");
  var Va = Symbol.for("react.default_value");
  var Wa = Symbol.iterator;
  function Xa(a) {
    if (a == null)
      return null;
    if (typeof a === "function")
      return a.displayName || a.name || null;
    if (typeof a === "string")
      return a;
    switch (a) {
      case Ia:
        return "Fragment";
      case Ha:
        return "Portal";
      case Ka:
        return "Profiler";
      case Ja:
        return "StrictMode";
      case Oa:
        return "Suspense";
      case Pa:
        return "SuspenseList";
    }
    if (typeof a === "object")
      switch (a.$$typeof) {
        case Ma:
          return (a.displayName || "Context") + ".Consumer";
        case La:
          return (a._context.displayName || "Context") + ".Provider";
        case Na:
          var b = a.render;
          a = a.displayName;
          a || (a = b.displayName || b.name || "", a = a !== "" ? "ForwardRef(" + a + ")" : "ForwardRef");
          return a;
        case Qa:
          return b = a.displayName || null, b !== null ? b : Xa(a.type) || "Memo";
        case Ra:
          b = a._payload;
          a = a._init;
          try {
            return Xa(a(b));
          } catch (c) {}
      }
    return null;
  }
  var Ya = {};
  function Za(a, b) {
    a = a.contextTypes;
    if (!a)
      return Ya;
    var c = {}, d;
    for (d in a)
      c[d] = b[d];
    return c;
  }
  var E = null;
  function F(a, b) {
    if (a !== b) {
      a.context._currentValue2 = a.parentValue;
      a = a.parent;
      var c = b.parent;
      if (a === null) {
        if (c !== null)
          throw Error(l(401));
      } else {
        if (c === null)
          throw Error(l(401));
        F(a, c);
      }
      b.context._currentValue2 = b.value;
    }
  }
  function $a(a) {
    a.context._currentValue2 = a.parentValue;
    a = a.parent;
    a !== null && $a(a);
  }
  function ab(a) {
    var b = a.parent;
    b !== null && ab(b);
    a.context._currentValue2 = a.value;
  }
  function bb(a, b) {
    a.context._currentValue2 = a.parentValue;
    a = a.parent;
    if (a === null)
      throw Error(l(402));
    a.depth === b.depth ? F(a, b) : bb(a, b);
  }
  function cb(a, b) {
    var c = b.parent;
    if (c === null)
      throw Error(l(402));
    a.depth === c.depth ? F(a, c) : cb(a, c);
    b.context._currentValue2 = b.value;
  }
  function G(a) {
    var b = E;
    b !== a && (b === null ? ab(a) : a === null ? $a(b) : b.depth === a.depth ? F(b, a) : b.depth > a.depth ? bb(b, a) : cb(b, a), E = a);
  }
  var db = { isMounted: function() {
    return false;
  }, enqueueSetState: function(a, b) {
    a = a._reactInternals;
    a.queue !== null && a.queue.push(b);
  }, enqueueReplaceState: function(a, b) {
    a = a._reactInternals;
    a.replace = true;
    a.queue = [b];
  }, enqueueForceUpdate: function() {} };
  function eb(a, b, c, d) {
    var f = a.state !== undefined ? a.state : null;
    a.updater = db;
    a.props = c;
    a.state = f;
    var e = { queue: [], replace: false };
    a._reactInternals = e;
    var g = b.contextType;
    a.context = typeof g === "object" && g !== null ? g._currentValue2 : d;
    g = b.getDerivedStateFromProps;
    typeof g === "function" && (g = g(c, f), f = g === null || g === undefined ? f : B({}, f, g), a.state = f);
    if (typeof b.getDerivedStateFromProps !== "function" && typeof a.getSnapshotBeforeUpdate !== "function" && (typeof a.UNSAFE_componentWillMount === "function" || typeof a.componentWillMount === "function"))
      if (b = a.state, typeof a.componentWillMount === "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount === "function" && a.UNSAFE_componentWillMount(), b !== a.state && db.enqueueReplaceState(a, a.state, null), e.queue !== null && 0 < e.queue.length)
        if (b = e.queue, g = e.replace, e.queue = null, e.replace = false, g && b.length === 1)
          a.state = b[0];
        else {
          e = g ? b[0] : a.state;
          f = true;
          for (g = g ? 1 : 0;g < b.length; g++) {
            var h = b[g];
            h = typeof h === "function" ? h.call(a, e, c, d) : h;
            h != null && (f ? (f = false, e = B({}, e, h)) : B(e, h));
          }
          a.state = e;
        }
      else
        e.queue = null;
  }
  var fb = { id: 1, overflow: "" };
  function gb(a, b, c) {
    var d = a.id;
    a = a.overflow;
    var f = 32 - H(d) - 1;
    d &= ~(1 << f);
    c += 1;
    var e = 32 - H(b) + f;
    if (30 < e) {
      var g = f - f % 5;
      e = (d & (1 << g) - 1).toString(32);
      d >>= g;
      f -= g;
      return { id: 1 << 32 - H(b) + f | c << f | d, overflow: e + a };
    }
    return { id: 1 << e | c << f | d, overflow: a };
  }
  var H = Math.clz32 ? Math.clz32 : hb;
  var ib = Math.log;
  var jb = Math.LN2;
  function hb(a) {
    a >>>= 0;
    return a === 0 ? 32 : 31 - (ib(a) / jb | 0) | 0;
  }
  function kb(a, b) {
    return a === b && (a !== 0 || 1 / a === 1 / b) || a !== a && b !== b;
  }
  var lb = typeof Object.is === "function" ? Object.is : kb;
  var I = null;
  var ob = null;
  var J = null;
  var K = null;
  var L = false;
  var M = false;
  var N = 0;
  var O = null;
  var P = 0;
  function Q() {
    if (I === null)
      throw Error(l(321));
    return I;
  }
  function pb() {
    if (0 < P)
      throw Error(l(312));
    return { memoizedState: null, queue: null, next: null };
  }
  function qb() {
    K === null ? J === null ? (L = false, J = K = pb()) : (L = true, K = J) : K.next === null ? (L = false, K = K.next = pb()) : (L = true, K = K.next);
    return K;
  }
  function rb() {
    ob = I = null;
    M = false;
    J = null;
    P = 0;
    K = O = null;
  }
  function sb(a, b) {
    return typeof b === "function" ? b(a) : b;
  }
  function tb(a, b, c) {
    I = Q();
    K = qb();
    if (L) {
      var d = K.queue;
      b = d.dispatch;
      if (O !== null && (c = O.get(d), c !== undefined)) {
        O.delete(d);
        d = K.memoizedState;
        do
          d = a(d, c.action), c = c.next;
        while (c !== null);
        K.memoizedState = d;
        return [d, b];
      }
      return [K.memoizedState, b];
    }
    a = a === sb ? typeof b === "function" ? b() : b : c !== undefined ? c(b) : b;
    K.memoizedState = a;
    a = K.queue = { last: null, dispatch: null };
    a = a.dispatch = ub.bind(null, I, a);
    return [K.memoizedState, a];
  }
  function vb(a, b) {
    I = Q();
    K = qb();
    b = b === undefined ? null : b;
    if (K !== null) {
      var c = K.memoizedState;
      if (c !== null && b !== null) {
        var d = c[1];
        a:
          if (d === null)
            d = false;
          else {
            for (var f = 0;f < d.length && f < b.length; f++)
              if (!lb(b[f], d[f])) {
                d = false;
                break a;
              }
            d = true;
          }
        if (d)
          return c[0];
      }
    }
    a = a();
    K.memoizedState = [a, b];
    return a;
  }
  function ub(a, b, c) {
    if (25 <= P)
      throw Error(l(301));
    if (a === I)
      if (M = true, a = { action: c, next: null }, O === null && (O = new Map), c = O.get(b), c === undefined)
        O.set(b, a);
      else {
        for (b = c;b.next !== null; )
          b = b.next;
        b.next = a;
      }
  }
  function wb() {
    throw Error(l(394));
  }
  function R() {}
  var xb = { readContext: function(a) {
    return a._currentValue2;
  }, useContext: function(a) {
    Q();
    return a._currentValue2;
  }, useMemo: vb, useReducer: tb, useRef: function(a) {
    I = Q();
    K = qb();
    var b = K.memoizedState;
    return b === null ? (a = { current: a }, K.memoizedState = a) : b;
  }, useState: function(a) {
    return tb(sb, a);
  }, useInsertionEffect: R, useLayoutEffect: function() {}, useCallback: function(a, b) {
    return vb(function() {
      return a;
    }, b);
  }, useImperativeHandle: R, useEffect: R, useDebugValue: R, useDeferredValue: function(a) {
    Q();
    return a;
  }, useTransition: function() {
    Q();
    return [
      false,
      wb
    ];
  }, useId: function() {
    var a = ob.treeContext;
    var b = a.overflow;
    a = a.id;
    a = (a & ~(1 << 32 - H(a) - 1)).toString(32) + b;
    var c = S;
    if (c === null)
      throw Error(l(404));
    b = N++;
    a = ":" + c.idPrefix + "R" + a;
    0 < b && (a += "H" + b.toString(32));
    return a + ":";
  }, useMutableSource: function(a, b) {
    Q();
    return b(a._source);
  }, useSyncExternalStore: function(a, b, c) {
    if (c === undefined)
      throw Error(l(407));
    return c();
  } };
  var S = null;
  var yb = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
  function zb(a) {
    console.error(a);
    return null;
  }
  function T() {}
  function Ab(a, b, c, d, f, e, g, h, k) {
    var m = [], n = new Set;
    b = { destination: null, responseState: b, progressiveChunkSize: d === undefined ? 12800 : d, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: n, pingedTasks: m, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: f === undefined ? zb : f, onAllReady: e === undefined ? T : e, onShellReady: g === undefined ? T : g, onShellError: h === undefined ? T : h, onFatalError: k === undefined ? T : k };
    c = U(b, 0, null, c, false, false);
    c.parentFlushed = true;
    a = Bb(b, a, null, c, n, Ya, null, fb);
    m.push(a);
    return b;
  }
  function Bb(a, b, c, d, f, e, g, h) {
    a.allPendingTasks++;
    c === null ? a.pendingRootTasks++ : c.pendingTasks++;
    var k = { node: b, ping: function() {
      var b = a.pingedTasks;
      b.push(k);
      b.length === 1 && Cb(a);
    }, blockedBoundary: c, blockedSegment: d, abortSet: f, legacyContext: e, context: g, treeContext: h };
    f.add(k);
    return k;
  }
  function U(a, b, c, d, f, e) {
    return { status: 0, id: -1, index: b, parentFlushed: false, chunks: [], children: [], formatContext: d, boundary: c, lastPushedText: f, textEmbedded: e };
  }
  function V(a, b) {
    a = a.onError(b);
    if (a != null && typeof a !== "string")
      throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof a + '" instead');
    return a;
  }
  function W(a, b) {
    var c = a.onShellError;
    c(b);
    c = a.onFatalError;
    c(b);
    a.destination !== null ? (a.status = 2, a.destination.destroy(b)) : (a.status = 1, a.fatalError = b);
  }
  function Db(a, b, c, d, f) {
    I = {};
    ob = b;
    N = 0;
    for (a = c(d, f);M; )
      M = false, N = 0, P += 1, K = null, a = c(d, f);
    rb();
    return a;
  }
  function Eb(a, b, c, d) {
    var f = c.render(), e = d.childContextTypes;
    if (e !== null && e !== undefined) {
      var g = b.legacyContext;
      if (typeof c.getChildContext !== "function")
        d = g;
      else {
        c = c.getChildContext();
        for (var h in c)
          if (!(h in e))
            throw Error(l(108, Xa(d) || "Unknown", h));
        d = B({}, g, c);
      }
      b.legacyContext = d;
      X(a, b, f);
      b.legacyContext = g;
    } else
      X(a, b, f);
  }
  function Fb(a, b) {
    if (a && a.defaultProps) {
      b = B({}, b);
      a = a.defaultProps;
      for (var c in a)
        b[c] === undefined && (b[c] = a[c]);
      return b;
    }
    return b;
  }
  function Gb(a, b, c, d, f) {
    if (typeof c === "function")
      if (c.prototype && c.prototype.isReactComponent) {
        f = Za(c, b.legacyContext);
        var e = c.contextType;
        e = new c(d, typeof e === "object" && e !== null ? e._currentValue2 : f);
        eb(e, c, d, f);
        Eb(a, b, e, c);
      } else {
        e = Za(c, b.legacyContext);
        f = Db(a, b, c, d, e);
        var g = N !== 0;
        if (typeof f === "object" && f !== null && typeof f.render === "function" && f.$$typeof === undefined)
          eb(f, c, d, e), Eb(a, b, f, c);
        else if (g) {
          d = b.treeContext;
          b.treeContext = gb(d, 1, 0);
          try {
            X(a, b, f);
          } finally {
            b.treeContext = d;
          }
        } else
          X(a, b, f);
      }
    else if (typeof c === "string") {
      f = b.blockedSegment;
      e = ya(f.chunks, c, d, a.responseState, f.formatContext);
      f.lastPushedText = false;
      g = f.formatContext;
      f.formatContext = ra(g, c, d);
      Hb(a, b, e);
      f.formatContext = g;
      switch (c) {
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "img":
        case "input":
        case "keygen":
        case "link":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
          break;
        default:
          f.chunks.push("</", c, ">");
      }
      f.lastPushedText = false;
    } else {
      switch (c) {
        case Ua:
        case Ta:
        case Ja:
        case Ka:
        case Ia:
          X(a, b, d.children);
          return;
        case Pa:
          X(a, b, d.children);
          return;
        case Sa:
          throw Error(l(343));
        case Oa:
          a: {
            c = b.blockedBoundary;
            f = b.blockedSegment;
            e = d.fallback;
            d = d.children;
            g = new Set;
            var h = { id: null, rootSegmentID: -1, parentFlushed: false, pendingTasks: 0, forceClientRender: false, completedSegments: [], byteSize: 0, fallbackAbortableTasks: g, errorDigest: null }, k = U(a, f.chunks.length, h, f.formatContext, false, false);
            f.children.push(k);
            f.lastPushedText = false;
            var m = U(a, 0, null, f.formatContext, false, false);
            m.parentFlushed = true;
            b.blockedBoundary = h;
            b.blockedSegment = m;
            try {
              if (Hb(a, b, d), a.responseState.generateStaticMarkup || m.lastPushedText && m.textEmbedded && m.chunks.push("<!-- -->"), m.status = 1, Y(h, m), h.pendingTasks === 0)
                break a;
            } catch (n) {
              m.status = 4, h.forceClientRender = true, h.errorDigest = V(a, n);
            } finally {
              b.blockedBoundary = c, b.blockedSegment = f;
            }
            b = Bb(a, e, c, k, g, b.legacyContext, b.context, b.treeContext);
            a.pingedTasks.push(b);
          }
          return;
      }
      if (typeof c === "object" && c !== null)
        switch (c.$$typeof) {
          case Na:
            d = Db(a, b, c.render, d, f);
            if (N !== 0) {
              c = b.treeContext;
              b.treeContext = gb(c, 1, 0);
              try {
                X(a, b, d);
              } finally {
                b.treeContext = c;
              }
            } else
              X(a, b, d);
            return;
          case Qa:
            c = c.type;
            d = Fb(c, d);
            Gb(a, b, c, d, f);
            return;
          case La:
            f = d.children;
            c = c._context;
            d = d.value;
            e = c._currentValue2;
            c._currentValue2 = d;
            g = E;
            E = d = { parent: g, depth: g === null ? 0 : g.depth + 1, context: c, parentValue: e, value: d };
            b.context = d;
            X(a, b, f);
            a = E;
            if (a === null)
              throw Error(l(403));
            d = a.parentValue;
            a.context._currentValue2 = d === Va ? a.context._defaultValue : d;
            a = E = a.parent;
            b.context = a;
            return;
          case Ma:
            d = d.children;
            d = d(c._currentValue2);
            X(a, b, d);
            return;
          case Ra:
            f = c._init;
            c = f(c._payload);
            d = Fb(c, d);
            Gb(a, b, c, d, undefined);
            return;
        }
      throw Error(l(130, c == null ? c : typeof c, ""));
    }
  }
  function X(a, b, c) {
    b.node = c;
    if (typeof c === "object" && c !== null) {
      switch (c.$$typeof) {
        case Ga:
          Gb(a, b, c.type, c.props, c.ref);
          return;
        case Ha:
          throw Error(l(257));
        case Ra:
          var d = c._init;
          c = d(c._payload);
          X(a, b, c);
          return;
      }
      if (qa(c)) {
        Ib(a, b, c);
        return;
      }
      c === null || typeof c !== "object" ? d = null : (d = Wa && c[Wa] || c["@@iterator"], d = typeof d === "function" ? d : null);
      if (d && (d = d.call(c))) {
        c = d.next();
        if (!c.done) {
          var f = [];
          do
            f.push(c.value), c = d.next();
          while (!c.done);
          Ib(a, b, f);
        }
        return;
      }
      a = Object.prototype.toString.call(c);
      throw Error(l(31, a === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : a));
    }
    typeof c === "string" ? (d = b.blockedSegment, d.lastPushedText = Fa(b.blockedSegment.chunks, c, a.responseState, d.lastPushedText)) : typeof c === "number" && (d = b.blockedSegment, d.lastPushedText = Fa(b.blockedSegment.chunks, "" + c, a.responseState, d.lastPushedText));
  }
  function Ib(a, b, c) {
    for (var d = c.length, f = 0;f < d; f++) {
      var e = b.treeContext;
      b.treeContext = gb(e, d, f);
      try {
        Hb(a, b, c[f]);
      } finally {
        b.treeContext = e;
      }
    }
  }
  function Hb(a, b, c) {
    var d = b.blockedSegment.formatContext, { legacyContext: f, context: e } = b;
    try {
      return X(a, b, c);
    } catch (k) {
      if (rb(), typeof k === "object" && k !== null && typeof k.then === "function") {
        c = k;
        var g = b.blockedSegment, h = U(a, g.chunks.length, null, g.formatContext, g.lastPushedText, true);
        g.children.push(h);
        g.lastPushedText = false;
        a = Bb(a, b.node, b.blockedBoundary, h, b.abortSet, b.legacyContext, b.context, b.treeContext).ping;
        c.then(a, a);
        b.blockedSegment.formatContext = d;
        b.legacyContext = f;
        b.context = e;
        G(e);
      } else
        throw b.blockedSegment.formatContext = d, b.legacyContext = f, b.context = e, G(e), k;
    }
  }
  function Jb(a) {
    var b = a.blockedBoundary;
    a = a.blockedSegment;
    a.status = 3;
    Kb(this, b, a);
  }
  function Lb(a, b, c) {
    var d = a.blockedBoundary;
    a.blockedSegment.status = 3;
    d === null ? (b.allPendingTasks--, b.status !== 2 && (b.status = 2, b.destination !== null && b.destination.push(null))) : (d.pendingTasks--, d.forceClientRender || (d.forceClientRender = true, a = c === undefined ? Error(l(432)) : c, d.errorDigest = b.onError(a), d.parentFlushed && b.clientRenderedBoundaries.push(d)), d.fallbackAbortableTasks.forEach(function(a) {
      return Lb(a, b, c);
    }), d.fallbackAbortableTasks.clear(), b.allPendingTasks--, b.allPendingTasks === 0 && (d = b.onAllReady, d()));
  }
  function Y(a, b) {
    if (b.chunks.length === 0 && b.children.length === 1 && b.children[0].boundary === null) {
      var c = b.children[0];
      c.id = b.id;
      c.parentFlushed = true;
      c.status === 1 && Y(a, c);
    } else
      a.completedSegments.push(b);
  }
  function Kb(a, b, c) {
    if (b === null) {
      if (c.parentFlushed) {
        if (a.completedRootSegment !== null)
          throw Error(l(389));
        a.completedRootSegment = c;
      }
      a.pendingRootTasks--;
      a.pendingRootTasks === 0 && (a.onShellError = T, b = a.onShellReady, b());
    } else
      b.pendingTasks--, b.forceClientRender || (b.pendingTasks === 0 ? (c.parentFlushed && c.status === 1 && Y(b, c), b.parentFlushed && a.completedBoundaries.push(b), b.fallbackAbortableTasks.forEach(Jb, a), b.fallbackAbortableTasks.clear()) : c.parentFlushed && c.status === 1 && (Y(b, c), b.completedSegments.length === 1 && b.parentFlushed && a.partialBoundaries.push(b)));
    a.allPendingTasks--;
    a.allPendingTasks === 0 && (a = a.onAllReady, a());
  }
  function Cb(a) {
    if (a.status !== 2) {
      var b = E, c = yb.current;
      yb.current = xb;
      var d = S;
      S = a.responseState;
      try {
        var f = a.pingedTasks, e;
        for (e = 0;e < f.length; e++) {
          var g = f[e];
          var h = a, k = g.blockedSegment;
          if (k.status === 0) {
            G(g.context);
            try {
              X(h, g, g.node), h.responseState.generateStaticMarkup || k.lastPushedText && k.textEmbedded && k.chunks.push("<!-- -->"), g.abortSet.delete(g), k.status = 1, Kb(h, g.blockedBoundary, k);
            } catch (z) {
              if (rb(), typeof z === "object" && z !== null && typeof z.then === "function") {
                var m = g.ping;
                z.then(m, m);
              } else {
                g.abortSet.delete(g);
                k.status = 4;
                var n = g.blockedBoundary, q = z, C = V(h, q);
                n === null ? W(h, q) : (n.pendingTasks--, n.forceClientRender || (n.forceClientRender = true, n.errorDigest = C, n.parentFlushed && h.clientRenderedBoundaries.push(n)));
                h.allPendingTasks--;
                if (h.allPendingTasks === 0) {
                  var D = h.onAllReady;
                  D();
                }
              }
            } finally {}
          }
        }
        f.splice(0, e);
        a.destination !== null && Mb(a, a.destination);
      } catch (z) {
        V(a, z), W(a, z);
      } finally {
        S = d, yb.current = c, c === xb && G(b);
      }
    }
  }
  function Z(a, b, c) {
    c.parentFlushed = true;
    switch (c.status) {
      case 0:
        var d = c.id = a.nextSegmentId++;
        c.lastPushedText = false;
        c.textEmbedded = false;
        a = a.responseState;
        b.push('<template id="');
        b.push(a.placeholderPrefix);
        a = d.toString(16);
        b.push(a);
        return b.push('"></template>');
      case 1:
        c.status = 2;
        var f = true;
        d = c.chunks;
        var e = 0;
        c = c.children;
        for (var g = 0;g < c.length; g++) {
          for (f = c[g];e < f.index; e++)
            b.push(d[e]);
          f = Nb(a, b, f);
        }
        for (;e < d.length - 1; e++)
          b.push(d[e]);
        e < d.length && (f = b.push(d[e]));
        return f;
      default:
        throw Error(l(390));
    }
  }
  function Nb(a, b, c) {
    var d = c.boundary;
    if (d === null)
      return Z(a, b, c);
    d.parentFlushed = true;
    if (d.forceClientRender)
      return a.responseState.generateStaticMarkup || (d = d.errorDigest, b.push("<!--$!-->"), b.push("<template"), d && (b.push(' data-dgst="'), d = v(d), b.push(d), b.push('"')), b.push("></template>")), Z(a, b, c), a = a.responseState.generateStaticMarkup ? true : b.push("<!--/$-->"), a;
    if (0 < d.pendingTasks) {
      d.rootSegmentID = a.nextSegmentId++;
      0 < d.completedSegments.length && a.partialBoundaries.push(d);
      var f = a.responseState;
      var e = f.nextSuspenseID++;
      f = f.boundaryPrefix + e.toString(16);
      d = d.id = f;
      za(b, a.responseState, d);
      Z(a, b, c);
      return b.push("<!--/$-->");
    }
    if (d.byteSize > a.progressiveChunkSize)
      return d.rootSegmentID = a.nextSegmentId++, a.completedBoundaries.push(d), za(b, a.responseState, d.id), Z(a, b, c), b.push("<!--/$-->");
    a.responseState.generateStaticMarkup || b.push("<!--$-->");
    c = d.completedSegments;
    if (c.length !== 1)
      throw Error(l(391));
    Nb(a, b, c[0]);
    a = a.responseState.generateStaticMarkup ? true : b.push("<!--/$-->");
    return a;
  }
  function Ob(a, b, c) {
    Aa(b, a.responseState, c.formatContext, c.id);
    Nb(a, b, c);
    return Ba(b, c.formatContext);
  }
  function Pb(a, b, c) {
    for (var d = c.completedSegments, f = 0;f < d.length; f++)
      Qb(a, b, c, d[f]);
    d.length = 0;
    a = a.responseState;
    d = c.id;
    c = c.rootSegmentID;
    b.push(a.startInlineScript);
    a.sentCompleteBoundaryFunction ? b.push('$RC("') : (a.sentCompleteBoundaryFunction = true, b.push('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("'));
    if (d === null)
      throw Error(l(395));
    c = c.toString(16);
    b.push(d);
    b.push('","');
    b.push(a.segmentPrefix);
    b.push(c);
    return b.push('")</script>');
  }
  function Qb(a, b, c, d) {
    if (d.status === 2)
      return true;
    var f = d.id;
    if (f === -1) {
      if ((d.id = c.rootSegmentID) === -1)
        throw Error(l(392));
      return Ob(a, b, d);
    }
    Ob(a, b, d);
    a = a.responseState;
    b.push(a.startInlineScript);
    a.sentCompleteSegmentFunction ? b.push('$RS("') : (a.sentCompleteSegmentFunction = true, b.push('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("'));
    b.push(a.segmentPrefix);
    f = f.toString(16);
    b.push(f);
    b.push('","');
    b.push(a.placeholderPrefix);
    b.push(f);
    return b.push('")</script>');
  }
  function Mb(a, b) {
    try {
      var c = a.completedRootSegment;
      if (c !== null && a.pendingRootTasks === 0) {
        Nb(a, b, c);
        a.completedRootSegment = null;
        var d = a.responseState.bootstrapChunks;
        for (c = 0;c < d.length - 1; c++)
          b.push(d[c]);
        c < d.length && b.push(d[c]);
      }
      var f = a.clientRenderedBoundaries, e;
      for (e = 0;e < f.length; e++) {
        var g = f[e];
        d = b;
        var h = a.responseState, k = g.id, m = g.errorDigest, n = g.errorMessage, q = g.errorComponentStack;
        d.push(h.startInlineScript);
        h.sentClientRenderFunction ? d.push('$RX("') : (h.sentClientRenderFunction = true, d.push('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("'));
        if (k === null)
          throw Error(l(395));
        d.push(k);
        d.push('"');
        if (m || n || q) {
          d.push(",");
          var C = Da(m || "");
          d.push(C);
        }
        if (n || q) {
          d.push(",");
          var D = Da(n || "");
          d.push(D);
        }
        if (q) {
          d.push(",");
          var z = Da(q);
          d.push(z);
        }
        if (!d.push(")</script>")) {
          a.destination = null;
          e++;
          f.splice(0, e);
          return;
        }
      }
      f.splice(0, e);
      var ba = a.completedBoundaries;
      for (e = 0;e < ba.length; e++)
        if (!Pb(a, b, ba[e])) {
          a.destination = null;
          e++;
          ba.splice(0, e);
          return;
        }
      ba.splice(0, e);
      var ca = a.partialBoundaries;
      for (e = 0;e < ca.length; e++) {
        var mb = ca[e];
        a: {
          f = a;
          g = b;
          var da = mb.completedSegments;
          for (h = 0;h < da.length; h++)
            if (!Qb(f, g, mb, da[h])) {
              h++;
              da.splice(0, h);
              var nb = false;
              break a;
            }
          da.splice(0, h);
          nb = true;
        }
        if (!nb) {
          a.destination = null;
          e++;
          ca.splice(0, e);
          return;
        }
      }
      ca.splice(0, e);
      var ea = a.completedBoundaries;
      for (e = 0;e < ea.length; e++)
        if (!Pb(a, b, ea[e])) {
          a.destination = null;
          e++;
          ea.splice(0, e);
          return;
        }
      ea.splice(0, e);
    } finally {
      a.allPendingTasks === 0 && a.pingedTasks.length === 0 && a.clientRenderedBoundaries.length === 0 && a.completedBoundaries.length === 0 && b.push(null);
    }
  }
  function Rb(a, b) {
    try {
      var c = a.abortableTasks;
      c.forEach(function(c) {
        return Lb(c, a, b);
      });
      c.clear();
      a.destination !== null && Mb(a, a.destination);
    } catch (d) {
      V(a, d), W(a, d);
    }
  }
  function Sb() {}
  function Tb(a, b, c, d) {
    var f = false, e = null, g = "", h = { push: function(a) {
      a !== null && (g += a);
      return true;
    }, destroy: function(a) {
      f = true;
      e = a;
    } }, k = false;
    a = Ab(a, Ea(c, b ? b.identifierPrefix : undefined), { insertionMode: 1, selectedValue: null }, Infinity, Sb, undefined, function() {
      k = true;
    }, undefined, undefined);
    Cb(a);
    Rb(a, d);
    if (a.status === 1)
      a.status = 2, h.destroy(a.fatalError);
    else if (a.status !== 2 && a.destination === null) {
      a.destination = h;
      try {
        Mb(a, h);
      } catch (m) {
        V(a, m), W(a, m);
      }
    }
    if (f)
      throw e;
    if (!k)
      throw Error(l(426));
    return g;
  }
  exports2.renderToNodeStream = function() {
    throw Error(l(207));
  };
  exports2.renderToStaticMarkup = function(a, b) {
    return Tb(a, b, true, 'The server used "renderToStaticMarkup" which does not support Suspense. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
  };
  exports2.renderToStaticNodeStream = function() {
    throw Error(l(208));
  };
  exports2.renderToString = function(a, b) {
    return Tb(a, b, false, 'The server used "renderToString" which does not support Suspense. If you intended for this Suspense boundary to render the fallback content on the server consider throwing an Error somewhere within the Suspense boundary. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
  };
  exports2.version = "18.3.1";
});

// node_modules/react-dom/cjs/react-dom-server.browser.production.min.js
var require_react_dom_server_browser_production_min = __commonJS(function(exports2) {
  var aa = require("react");
  function k(a) {
    for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1;c < arguments.length; c++)
      b += "&args[]=" + encodeURIComponent(arguments[c]);
    return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var l = null;
  var n = 0;
  function p(a, b) {
    if (b.length !== 0)
      if (512 < b.length)
        0 < n && (a.enqueue(new Uint8Array(l.buffer, 0, n)), l = new Uint8Array(512), n = 0), a.enqueue(b);
      else {
        var c = l.length - n;
        c < b.length && (c === 0 ? a.enqueue(l) : (l.set(b.subarray(0, c), n), a.enqueue(l), b = b.subarray(c)), l = new Uint8Array(512), n = 0);
        l.set(b, n);
        n += b.length;
      }
  }
  function t(a, b) {
    p(a, b);
    return true;
  }
  function ba(a) {
    l && 0 < n && (a.enqueue(new Uint8Array(l.buffer, 0, n)), l = null, n = 0);
  }
  var ca = new TextEncoder;
  function u(a) {
    return ca.encode(a);
  }
  function w(a) {
    return ca.encode(a);
  }
  function da(a, b) {
    typeof a.error === "function" ? a.error(b) : a.close();
  }
  var x = Object.prototype.hasOwnProperty;
  var ea = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
  var fa = {};
  var ha = {};
  function ia(a) {
    if (x.call(ha, a))
      return true;
    if (x.call(fa, a))
      return false;
    if (ea.test(a))
      return ha[a] = true;
    fa[a] = true;
    return false;
  }
  function y(a, b, c, d, f, e, g) {
    this.acceptsBooleans = b === 2 || b === 3 || b === 4;
    this.attributeName = d;
    this.attributeNamespace = f;
    this.mustUseProperty = c;
    this.propertyName = a;
    this.type = b;
    this.sanitizeURL = e;
    this.removeEmptyString = g;
  }
  var z = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
    z[a] = new y(a, 0, false, a, null, false, false);
  });
  [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
    var b = a[0];
    z[b] = new y(b, 1, false, a[1], null, false, false);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
    z[a] = new y(a, 2, false, a.toLowerCase(), null, false, false);
  });
  ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
    z[a] = new y(a, 2, false, a, null, false, false);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
    z[a] = new y(a, 3, false, a.toLowerCase(), null, false, false);
  });
  ["checked", "multiple", "muted", "selected"].forEach(function(a) {
    z[a] = new y(a, 3, true, a, null, false, false);
  });
  ["capture", "download"].forEach(function(a) {
    z[a] = new y(a, 4, false, a, null, false, false);
  });
  ["cols", "rows", "size", "span"].forEach(function(a) {
    z[a] = new y(a, 6, false, a, null, false, false);
  });
  ["rowSpan", "start"].forEach(function(a) {
    z[a] = new y(a, 5, false, a.toLowerCase(), null, false, false);
  });
  var ja = /[\-:]([a-z])/g;
  function ka(a) {
    return a[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
    var b = a.replace(ja, ka);
    z[b] = new y(b, 1, false, a, null, false, false);
  });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
    var b = a.replace(ja, ka);
    z[b] = new y(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
  });
  ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
    var b = a.replace(ja, ka);
    z[b] = new y(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
  });
  ["tabIndex", "crossOrigin"].forEach(function(a) {
    z[a] = new y(a, 1, false, a.toLowerCase(), null, false, false);
  });
  z.xlinkHref = new y("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
  ["src", "href", "action", "formAction"].forEach(function(a) {
    z[a] = new y(a, 1, false, a.toLowerCase(), null, true, true);
  });
  var B = {
    animationIterationCount: true,
    aspectRatio: true,
    borderImageOutset: true,
    borderImageSlice: true,
    borderImageWidth: true,
    boxFlex: true,
    boxFlexGroup: true,
    boxOrdinalGroup: true,
    columnCount: true,
    columns: true,
    flex: true,
    flexGrow: true,
    flexPositive: true,
    flexShrink: true,
    flexNegative: true,
    flexOrder: true,
    gridArea: true,
    gridRow: true,
    gridRowEnd: true,
    gridRowSpan: true,
    gridRowStart: true,
    gridColumn: true,
    gridColumnEnd: true,
    gridColumnSpan: true,
    gridColumnStart: true,
    fontWeight: true,
    lineClamp: true,
    lineHeight: true,
    opacity: true,
    order: true,
    orphans: true,
    tabSize: true,
    widows: true,
    zIndex: true,
    zoom: true,
    fillOpacity: true,
    floodOpacity: true,
    stopOpacity: true,
    strokeDasharray: true,
    strokeDashoffset: true,
    strokeMiterlimit: true,
    strokeOpacity: true,
    strokeWidth: true
  };
  var la = ["Webkit", "ms", "Moz", "O"];
  Object.keys(B).forEach(function(a) {
    la.forEach(function(b) {
      b = b + a.charAt(0).toUpperCase() + a.substring(1);
      B[b] = B[a];
    });
  });
  var oa = /["'&<>]/;
  function C(a) {
    if (typeof a === "boolean" || typeof a === "number")
      return "" + a;
    a = "" + a;
    var b = oa.exec(a);
    if (b) {
      var c = "", d, f = 0;
      for (d = b.index;d < a.length; d++) {
        switch (a.charCodeAt(d)) {
          case 34:
            b = "&quot;";
            break;
          case 38:
            b = "&amp;";
            break;
          case 39:
            b = "&#x27;";
            break;
          case 60:
            b = "&lt;";
            break;
          case 62:
            b = "&gt;";
            break;
          default:
            continue;
        }
        f !== d && (c += a.substring(f, d));
        f = d + 1;
        c += b;
      }
      a = f !== d ? c + a.substring(f, d) : c;
    }
    return a;
  }
  var pa = /([A-Z])/g;
  var qa = /^ms-/;
  var ra = Array.isArray;
  var sa = w("<script>");
  var ta = w("</script>");
  var ua = w('<script src="');
  var va = w('<script type="module" src="');
  var wa = w('" async=""></script>');
  var xa = /(<\/|<)(s)(cript)/gi;
  function ya(a, b, c, d) {
    return "" + b + (c === "s" ? "\\u0073" : "\\u0053") + d;
  }
  function za(a, b, c, d, f) {
    a = a === undefined ? "" : a;
    b = b === undefined ? sa : w('<script nonce="' + C(b) + '">');
    var e = [];
    c !== undefined && e.push(b, u(("" + c).replace(xa, ya)), ta);
    if (d !== undefined)
      for (c = 0;c < d.length; c++)
        e.push(ua, u(C(d[c])), wa);
    if (f !== undefined)
      for (d = 0;d < f.length; d++)
        e.push(va, u(C(f[d])), wa);
    return { bootstrapChunks: e, startInlineScript: b, placeholderPrefix: w(a + "P:"), segmentPrefix: w(a + "S:"), boundaryPrefix: a + "B:", idPrefix: a, nextSuspenseID: 0, sentCompleteSegmentFunction: false, sentCompleteBoundaryFunction: false, sentClientRenderFunction: false };
  }
  function D(a, b) {
    return { insertionMode: a, selectedValue: b };
  }
  function Aa(a) {
    return D(a === "http://www.w3.org/2000/svg" ? 2 : a === "http://www.w3.org/1998/Math/MathML" ? 3 : 0, null);
  }
  function Ba(a, b, c) {
    switch (b) {
      case "select":
        return D(1, c.value != null ? c.value : c.defaultValue);
      case "svg":
        return D(2, null);
      case "math":
        return D(3, null);
      case "foreignObject":
        return D(1, null);
      case "table":
        return D(4, null);
      case "thead":
      case "tbody":
      case "tfoot":
        return D(5, null);
      case "colgroup":
        return D(7, null);
      case "tr":
        return D(6, null);
    }
    return 4 <= a.insertionMode || a.insertionMode === 0 ? D(1, null) : a;
  }
  var Ca = w("<!-- -->");
  function Da(a, b, c, d) {
    if (b === "")
      return d;
    d && a.push(Ca);
    a.push(u(C(b)));
    return true;
  }
  var Ea = new Map;
  var Fa = w(' style="');
  var Ga = w(":");
  var Ha = w(";");
  function Ia(a, b, c) {
    if (typeof c !== "object")
      throw Error(k(62));
    b = true;
    for (var d in c)
      if (x.call(c, d)) {
        var f = c[d];
        if (f != null && typeof f !== "boolean" && f !== "") {
          if (d.indexOf("--") === 0) {
            var e = u(C(d));
            f = u(C(("" + f).trim()));
          } else {
            e = d;
            var g = Ea.get(e);
            g !== undefined ? e = g : (g = w(C(e.replace(pa, "-$1").toLowerCase().replace(qa, "-ms-"))), Ea.set(e, g), e = g);
            f = typeof f === "number" ? f === 0 || x.call(B, d) ? u("" + f) : u(f + "px") : u(C(("" + f).trim()));
          }
          b ? (b = false, a.push(Fa, e, Ga, f)) : a.push(Ha, e, Ga, f);
        }
      }
    b || a.push(E);
  }
  var H = w(" ");
  var I = w('="');
  var E = w('"');
  var Ja = w('=""');
  function J(a, b, c, d) {
    switch (c) {
      case "style":
        Ia(a, b, d);
        return;
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
        return;
    }
    if (!(2 < c.length) || c[0] !== "o" && c[0] !== "O" || c[1] !== "n" && c[1] !== "N") {
      if (b = z.hasOwnProperty(c) ? z[c] : null, b !== null) {
        switch (typeof d) {
          case "function":
          case "symbol":
            return;
          case "boolean":
            if (!b.acceptsBooleans)
              return;
        }
        c = u(b.attributeName);
        switch (b.type) {
          case 3:
            d && a.push(H, c, Ja);
            break;
          case 4:
            d === true ? a.push(H, c, Ja) : d !== false && a.push(H, c, I, u(C(d)), E);
            break;
          case 5:
            isNaN(d) || a.push(H, c, I, u(C(d)), E);
            break;
          case 6:
            !isNaN(d) && 1 <= d && a.push(H, c, I, u(C(d)), E);
            break;
          default:
            b.sanitizeURL && (d = "" + d), a.push(H, c, I, u(C(d)), E);
        }
      } else if (ia(c)) {
        switch (typeof d) {
          case "function":
          case "symbol":
            return;
          case "boolean":
            if (b = c.toLowerCase().slice(0, 5), b !== "data-" && b !== "aria-")
              return;
        }
        a.push(H, u(c), I, u(C(d)), E);
      }
    }
  }
  var K = w(">");
  var Ka = w("/>");
  function L(a, b, c) {
    if (b != null) {
      if (c != null)
        throw Error(k(60));
      if (typeof b !== "object" || !("__html" in b))
        throw Error(k(61));
      b = b.__html;
      b !== null && b !== undefined && a.push(u("" + b));
    }
  }
  function La(a) {
    var b = "";
    aa.Children.forEach(a, function(a) {
      a != null && (b += a);
    });
    return b;
  }
  var Ma = w(' selected=""');
  function Na(a, b, c, d) {
    a.push(M(c));
    var f = c = null, e;
    for (e in b)
      if (x.call(b, e)) {
        var g = b[e];
        if (g != null)
          switch (e) {
            case "children":
              c = g;
              break;
            case "dangerouslySetInnerHTML":
              f = g;
              break;
            default:
              J(a, d, e, g);
          }
      }
    a.push(K);
    L(a, f, c);
    return typeof c === "string" ? (a.push(u(C(c))), null) : c;
  }
  var Oa = w(`
`);
  var Pa = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/;
  var Qa = new Map;
  function M(a) {
    var b = Qa.get(a);
    if (b === undefined) {
      if (!Pa.test(a))
        throw Error(k(65, a));
      b = w("<" + a);
      Qa.set(a, b);
    }
    return b;
  }
  var Ra = w("<!DOCTYPE html>");
  function Sa(a, b, c, d, f) {
    switch (b) {
      case "select":
        a.push(M("select"));
        var e = null, g = null;
        for (r in c)
          if (x.call(c, r)) {
            var h = c[r];
            if (h != null)
              switch (r) {
                case "children":
                  e = h;
                  break;
                case "dangerouslySetInnerHTML":
                  g = h;
                  break;
                case "defaultValue":
                case "value":
                  break;
                default:
                  J(a, d, r, h);
              }
          }
        a.push(K);
        L(a, g, e);
        return e;
      case "option":
        g = f.selectedValue;
        a.push(M("option"));
        var m = h = null, q = null;
        var r = null;
        for (e in c)
          if (x.call(c, e)) {
            var v = c[e];
            if (v != null)
              switch (e) {
                case "children":
                  h = v;
                  break;
                case "selected":
                  q = v;
                  break;
                case "dangerouslySetInnerHTML":
                  r = v;
                  break;
                case "value":
                  m = v;
                default:
                  J(a, d, e, v);
              }
          }
        if (g != null)
          if (c = m !== null ? "" + m : La(h), ra(g))
            for (d = 0;d < g.length; d++) {
              if ("" + g[d] === c) {
                a.push(Ma);
                break;
              }
            }
          else
            "" + g === c && a.push(Ma);
        else
          q && a.push(Ma);
        a.push(K);
        L(a, r, h);
        return h;
      case "textarea":
        a.push(M("textarea"));
        r = g = e = null;
        for (h in c)
          if (x.call(c, h) && (m = c[h], m != null))
            switch (h) {
              case "children":
                r = m;
                break;
              case "value":
                e = m;
                break;
              case "defaultValue":
                g = m;
                break;
              case "dangerouslySetInnerHTML":
                throw Error(k(91));
              default:
                J(a, d, h, m);
            }
        e === null && g !== null && (e = g);
        a.push(K);
        if (r != null) {
          if (e != null)
            throw Error(k(92));
          if (ra(r) && 1 < r.length)
            throw Error(k(93));
          e = "" + r;
        }
        typeof e === "string" && e[0] === `
` && a.push(Oa);
        e !== null && a.push(u(C("" + e)));
        return null;
      case "input":
        a.push(M("input"));
        m = r = h = e = null;
        for (g in c)
          if (x.call(c, g) && (q = c[g], q != null))
            switch (g) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(k(399, "input"));
              case "defaultChecked":
                m = q;
                break;
              case "defaultValue":
                h = q;
                break;
              case "checked":
                r = q;
                break;
              case "value":
                e = q;
                break;
              default:
                J(a, d, g, q);
            }
        r !== null ? J(a, d, "checked", r) : m !== null && J(a, d, "checked", m);
        e !== null ? J(a, d, "value", e) : h !== null && J(a, d, "value", h);
        a.push(Ka);
        return null;
      case "menuitem":
        a.push(M("menuitem"));
        for (var A in c)
          if (x.call(c, A) && (e = c[A], e != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(k(400));
              default:
                J(a, d, A, e);
            }
        a.push(K);
        return null;
      case "title":
        a.push(M("title"));
        e = null;
        for (v in c)
          if (x.call(c, v) && (g = c[v], g != null))
            switch (v) {
              case "children":
                e = g;
                break;
              case "dangerouslySetInnerHTML":
                throw Error(k(434));
              default:
                J(a, d, v, g);
            }
        a.push(K);
        return e;
      case "listing":
      case "pre":
        a.push(M(b));
        g = e = null;
        for (m in c)
          if (x.call(c, m) && (h = c[m], h != null))
            switch (m) {
              case "children":
                e = h;
                break;
              case "dangerouslySetInnerHTML":
                g = h;
                break;
              default:
                J(a, d, m, h);
            }
        a.push(K);
        if (g != null) {
          if (e != null)
            throw Error(k(60));
          if (typeof g !== "object" || !("__html" in g))
            throw Error(k(61));
          c = g.__html;
          c !== null && c !== undefined && (typeof c === "string" && 0 < c.length && c[0] === `
` ? a.push(Oa, u(c)) : a.push(u("" + c)));
        }
        typeof e === "string" && e[0] === `
` && a.push(Oa);
        return e;
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "img":
      case "keygen":
      case "link":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
        a.push(M(b));
        for (var F in c)
          if (x.call(c, F) && (e = c[F], e != null))
            switch (F) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(k(399, b));
              default:
                J(a, d, F, e);
            }
        a.push(Ka);
        return null;
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return Na(a, c, b, d);
      case "html":
        return f.insertionMode === 0 && a.push(Ra), Na(a, c, b, d);
      default:
        if (b.indexOf("-") === -1 && typeof c.is !== "string")
          return Na(a, c, b, d);
        a.push(M(b));
        g = e = null;
        for (q in c)
          if (x.call(c, q) && (h = c[q], h != null))
            switch (q) {
              case "children":
                e = h;
                break;
              case "dangerouslySetInnerHTML":
                g = h;
                break;
              case "style":
                Ia(a, d, h);
                break;
              case "suppressContentEditableWarning":
              case "suppressHydrationWarning":
                break;
              default:
                ia(q) && typeof h !== "function" && typeof h !== "symbol" && a.push(H, u(q), I, u(C(h)), E);
            }
        a.push(K);
        L(a, g, e);
        return e;
    }
  }
  var Ta = w("</");
  var Ua = w(">");
  var Va = w('<template id="');
  var Wa = w('"></template>');
  var Xa = w("<!--$-->");
  var Ya = w('<!--$?--><template id="');
  var Za = w('"></template>');
  var $a = w("<!--$!-->");
  var ab = w("<!--/$-->");
  var bb = w("<template");
  var cb = w('"');
  var db = w(' data-dgst="');
  w(' data-msg="');
  w(' data-stck="');
  var eb = w("></template>");
  function fb(a, b, c) {
    p(a, Ya);
    if (c === null)
      throw Error(k(395));
    p(a, c);
    return t(a, Za);
  }
  var gb = w('<div hidden id="');
  var hb = w('">');
  var ib = w("</div>");
  var jb = w('<svg aria-hidden="true" style="display:none" id="');
  var kb = w('">');
  var lb = w("</svg>");
  var mb = w('<math aria-hidden="true" style="display:none" id="');
  var nb = w('">');
  var ob = w("</math>");
  var pb = w('<table hidden id="');
  var qb = w('">');
  var rb = w("</table>");
  var sb = w('<table hidden><tbody id="');
  var tb = w('">');
  var ub = w("</tbody></table>");
  var vb = w('<table hidden><tr id="');
  var wb = w('">');
  var xb = w("</tr></table>");
  var yb = w('<table hidden><colgroup id="');
  var zb = w('">');
  var Ab = w("</colgroup></table>");
  function Bb(a, b, c, d) {
    switch (c.insertionMode) {
      case 0:
      case 1:
        return p(a, gb), p(a, b.segmentPrefix), p(a, u(d.toString(16))), t(a, hb);
      case 2:
        return p(a, jb), p(a, b.segmentPrefix), p(a, u(d.toString(16))), t(a, kb);
      case 3:
        return p(a, mb), p(a, b.segmentPrefix), p(a, u(d.toString(16))), t(a, nb);
      case 4:
        return p(a, pb), p(a, b.segmentPrefix), p(a, u(d.toString(16))), t(a, qb);
      case 5:
        return p(a, sb), p(a, b.segmentPrefix), p(a, u(d.toString(16))), t(a, tb);
      case 6:
        return p(a, vb), p(a, b.segmentPrefix), p(a, u(d.toString(16))), t(a, wb);
      case 7:
        return p(a, yb), p(a, b.segmentPrefix), p(a, u(d.toString(16))), t(a, zb);
      default:
        throw Error(k(397));
    }
  }
  function Cb(a, b) {
    switch (b.insertionMode) {
      case 0:
      case 1:
        return t(a, ib);
      case 2:
        return t(a, lb);
      case 3:
        return t(a, ob);
      case 4:
        return t(a, rb);
      case 5:
        return t(a, ub);
      case 6:
        return t(a, xb);
      case 7:
        return t(a, Ab);
      default:
        throw Error(k(397));
    }
  }
  var Db = w('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("');
  var Eb = w('$RS("');
  var Gb = w('","');
  var Hb = w('")</script>');
  var Ib = w('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("');
  var Jb = w('$RC("');
  var Kb = w('","');
  var Lb = w('")</script>');
  var Mb = w('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("');
  var Nb = w('$RX("');
  var Ob = w('"');
  var Pb = w(")</script>");
  var Qb = w(",");
  var Rb = /[<\u2028\u2029]/g;
  function Sb(a) {
    return JSON.stringify(a).replace(Rb, function(a) {
      switch (a) {
        case "<":
          return "\\u003c";
        case "\u2028":
          return "\\u2028";
        case "\u2029":
          return "\\u2029";
        default:
          throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
      }
    });
  }
  var N = Object.assign;
  var Tb = Symbol.for("react.element");
  var Ub = Symbol.for("react.portal");
  var Vb = Symbol.for("react.fragment");
  var Wb = Symbol.for("react.strict_mode");
  var Xb = Symbol.for("react.profiler");
  var Yb = Symbol.for("react.provider");
  var Zb = Symbol.for("react.context");
  var $b = Symbol.for("react.forward_ref");
  var ac = Symbol.for("react.suspense");
  var bc = Symbol.for("react.suspense_list");
  var cc = Symbol.for("react.memo");
  var dc = Symbol.for("react.lazy");
  var ec = Symbol.for("react.scope");
  var fc = Symbol.for("react.debug_trace_mode");
  var gc = Symbol.for("react.legacy_hidden");
  var hc = Symbol.for("react.default_value");
  var ic = Symbol.iterator;
  function jc(a) {
    if (a == null)
      return null;
    if (typeof a === "function")
      return a.displayName || a.name || null;
    if (typeof a === "string")
      return a;
    switch (a) {
      case Vb:
        return "Fragment";
      case Ub:
        return "Portal";
      case Xb:
        return "Profiler";
      case Wb:
        return "StrictMode";
      case ac:
        return "Suspense";
      case bc:
        return "SuspenseList";
    }
    if (typeof a === "object")
      switch (a.$$typeof) {
        case Zb:
          return (a.displayName || "Context") + ".Consumer";
        case Yb:
          return (a._context.displayName || "Context") + ".Provider";
        case $b:
          var b = a.render;
          a = a.displayName;
          a || (a = b.displayName || b.name || "", a = a !== "" ? "ForwardRef(" + a + ")" : "ForwardRef");
          return a;
        case cc:
          return b = a.displayName || null, b !== null ? b : jc(a.type) || "Memo";
        case dc:
          b = a._payload;
          a = a._init;
          try {
            return jc(a(b));
          } catch (c) {}
      }
    return null;
  }
  var kc = {};
  function lc(a, b) {
    a = a.contextTypes;
    if (!a)
      return kc;
    var c = {}, d;
    for (d in a)
      c[d] = b[d];
    return c;
  }
  var O = null;
  function P(a, b) {
    if (a !== b) {
      a.context._currentValue = a.parentValue;
      a = a.parent;
      var c = b.parent;
      if (a === null) {
        if (c !== null)
          throw Error(k(401));
      } else {
        if (c === null)
          throw Error(k(401));
        P(a, c);
      }
      b.context._currentValue = b.value;
    }
  }
  function mc(a) {
    a.context._currentValue = a.parentValue;
    a = a.parent;
    a !== null && mc(a);
  }
  function nc(a) {
    var b = a.parent;
    b !== null && nc(b);
    a.context._currentValue = a.value;
  }
  function oc(a, b) {
    a.context._currentValue = a.parentValue;
    a = a.parent;
    if (a === null)
      throw Error(k(402));
    a.depth === b.depth ? P(a, b) : oc(a, b);
  }
  function pc(a, b) {
    var c = b.parent;
    if (c === null)
      throw Error(k(402));
    a.depth === c.depth ? P(a, c) : pc(a, c);
    b.context._currentValue = b.value;
  }
  function Q(a) {
    var b = O;
    b !== a && (b === null ? nc(a) : a === null ? mc(b) : b.depth === a.depth ? P(b, a) : b.depth > a.depth ? oc(b, a) : pc(b, a), O = a);
  }
  var qc = { isMounted: function() {
    return false;
  }, enqueueSetState: function(a, b) {
    a = a._reactInternals;
    a.queue !== null && a.queue.push(b);
  }, enqueueReplaceState: function(a, b) {
    a = a._reactInternals;
    a.replace = true;
    a.queue = [b];
  }, enqueueForceUpdate: function() {} };
  function rc(a, b, c, d) {
    var f = a.state !== undefined ? a.state : null;
    a.updater = qc;
    a.props = c;
    a.state = f;
    var e = { queue: [], replace: false };
    a._reactInternals = e;
    var g = b.contextType;
    a.context = typeof g === "object" && g !== null ? g._currentValue : d;
    g = b.getDerivedStateFromProps;
    typeof g === "function" && (g = g(c, f), f = g === null || g === undefined ? f : N({}, f, g), a.state = f);
    if (typeof b.getDerivedStateFromProps !== "function" && typeof a.getSnapshotBeforeUpdate !== "function" && (typeof a.UNSAFE_componentWillMount === "function" || typeof a.componentWillMount === "function"))
      if (b = a.state, typeof a.componentWillMount === "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount === "function" && a.UNSAFE_componentWillMount(), b !== a.state && qc.enqueueReplaceState(a, a.state, null), e.queue !== null && 0 < e.queue.length)
        if (b = e.queue, g = e.replace, e.queue = null, e.replace = false, g && b.length === 1)
          a.state = b[0];
        else {
          e = g ? b[0] : a.state;
          f = true;
          for (g = g ? 1 : 0;g < b.length; g++) {
            var h = b[g];
            h = typeof h === "function" ? h.call(a, e, c, d) : h;
            h != null && (f ? (f = false, e = N({}, e, h)) : N(e, h));
          }
          a.state = e;
        }
      else
        e.queue = null;
  }
  var sc = { id: 1, overflow: "" };
  function tc(a, b, c) {
    var d = a.id;
    a = a.overflow;
    var f = 32 - uc(d) - 1;
    d &= ~(1 << f);
    c += 1;
    var e = 32 - uc(b) + f;
    if (30 < e) {
      var g = f - f % 5;
      e = (d & (1 << g) - 1).toString(32);
      d >>= g;
      f -= g;
      return { id: 1 << 32 - uc(b) + f | c << f | d, overflow: e + a };
    }
    return { id: 1 << e | c << f | d, overflow: a };
  }
  var uc = Math.clz32 ? Math.clz32 : vc;
  var wc = Math.log;
  var xc = Math.LN2;
  function vc(a) {
    a >>>= 0;
    return a === 0 ? 32 : 31 - (wc(a) / xc | 0) | 0;
  }
  function yc(a, b) {
    return a === b && (a !== 0 || 1 / a === 1 / b) || a !== a && b !== b;
  }
  var zc = typeof Object.is === "function" ? Object.is : yc;
  var R = null;
  var Ac = null;
  var Bc = null;
  var S = null;
  var T = false;
  var Cc = false;
  var U = 0;
  var V = null;
  var Dc = 0;
  function W() {
    if (R === null)
      throw Error(k(321));
    return R;
  }
  function Ec() {
    if (0 < Dc)
      throw Error(k(312));
    return { memoizedState: null, queue: null, next: null };
  }
  function Fc() {
    S === null ? Bc === null ? (T = false, Bc = S = Ec()) : (T = true, S = Bc) : S.next === null ? (T = false, S = S.next = Ec()) : (T = true, S = S.next);
    return S;
  }
  function Gc() {
    Ac = R = null;
    Cc = false;
    Bc = null;
    Dc = 0;
    S = V = null;
  }
  function Hc(a, b) {
    return typeof b === "function" ? b(a) : b;
  }
  function Ic(a, b, c) {
    R = W();
    S = Fc();
    if (T) {
      var d = S.queue;
      b = d.dispatch;
      if (V !== null && (c = V.get(d), c !== undefined)) {
        V.delete(d);
        d = S.memoizedState;
        do
          d = a(d, c.action), c = c.next;
        while (c !== null);
        S.memoizedState = d;
        return [d, b];
      }
      return [S.memoizedState, b];
    }
    a = a === Hc ? typeof b === "function" ? b() : b : c !== undefined ? c(b) : b;
    S.memoizedState = a;
    a = S.queue = { last: null, dispatch: null };
    a = a.dispatch = Jc.bind(null, R, a);
    return [S.memoizedState, a];
  }
  function Kc(a, b) {
    R = W();
    S = Fc();
    b = b === undefined ? null : b;
    if (S !== null) {
      var c = S.memoizedState;
      if (c !== null && b !== null) {
        var d = c[1];
        a:
          if (d === null)
            d = false;
          else {
            for (var f = 0;f < d.length && f < b.length; f++)
              if (!zc(b[f], d[f])) {
                d = false;
                break a;
              }
            d = true;
          }
        if (d)
          return c[0];
      }
    }
    a = a();
    S.memoizedState = [a, b];
    return a;
  }
  function Jc(a, b, c) {
    if (25 <= Dc)
      throw Error(k(301));
    if (a === R)
      if (Cc = true, a = { action: c, next: null }, V === null && (V = new Map), c = V.get(b), c === undefined)
        V.set(b, a);
      else {
        for (b = c;b.next !== null; )
          b = b.next;
        b.next = a;
      }
  }
  function Lc() {
    throw Error(k(394));
  }
  function Mc() {}
  var Oc = { readContext: function(a) {
    return a._currentValue;
  }, useContext: function(a) {
    W();
    return a._currentValue;
  }, useMemo: Kc, useReducer: Ic, useRef: function(a) {
    R = W();
    S = Fc();
    var b = S.memoizedState;
    return b === null ? (a = { current: a }, S.memoizedState = a) : b;
  }, useState: function(a) {
    return Ic(Hc, a);
  }, useInsertionEffect: Mc, useLayoutEffect: function() {}, useCallback: function(a, b) {
    return Kc(function() {
      return a;
    }, b);
  }, useImperativeHandle: Mc, useEffect: Mc, useDebugValue: Mc, useDeferredValue: function(a) {
    W();
    return a;
  }, useTransition: function() {
    W();
    return [false, Lc];
  }, useId: function() {
    var a = Ac.treeContext;
    var b = a.overflow;
    a = a.id;
    a = (a & ~(1 << 32 - uc(a) - 1)).toString(32) + b;
    var c = Nc;
    if (c === null)
      throw Error(k(404));
    b = U++;
    a = ":" + c.idPrefix + "R" + a;
    0 < b && (a += "H" + b.toString(32));
    return a + ":";
  }, useMutableSource: function(a, b) {
    W();
    return b(a._source);
  }, useSyncExternalStore: function(a, b, c) {
    if (c === undefined)
      throw Error(k(407));
    return c();
  } };
  var Nc = null;
  var Pc = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
  function Qc(a) {
    console.error(a);
    return null;
  }
  function X() {}
  function Rc(a, b, c, d, f, e, g, h, m) {
    var q = [], r = new Set;
    b = { destination: null, responseState: b, progressiveChunkSize: d === undefined ? 12800 : d, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: r, pingedTasks: q, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: f === undefined ? Qc : f, onAllReady: e === undefined ? X : e, onShellReady: g === undefined ? X : g, onShellError: h === undefined ? X : h, onFatalError: m === undefined ? X : m };
    c = Sc(b, 0, null, c, false, false);
    c.parentFlushed = true;
    a = Tc(b, a, null, c, r, kc, null, sc);
    q.push(a);
    return b;
  }
  function Tc(a, b, c, d, f, e, g, h) {
    a.allPendingTasks++;
    c === null ? a.pendingRootTasks++ : c.pendingTasks++;
    var m = { node: b, ping: function() {
      var b = a.pingedTasks;
      b.push(m);
      b.length === 1 && Uc(a);
    }, blockedBoundary: c, blockedSegment: d, abortSet: f, legacyContext: e, context: g, treeContext: h };
    f.add(m);
    return m;
  }
  function Sc(a, b, c, d, f, e) {
    return { status: 0, id: -1, index: b, parentFlushed: false, chunks: [], children: [], formatContext: d, boundary: c, lastPushedText: f, textEmbedded: e };
  }
  function Y(a, b) {
    a = a.onError(b);
    if (a != null && typeof a !== "string")
      throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof a + '" instead');
    return a;
  }
  function Vc(a, b) {
    var c = a.onShellError;
    c(b);
    c = a.onFatalError;
    c(b);
    a.destination !== null ? (a.status = 2, da(a.destination, b)) : (a.status = 1, a.fatalError = b);
  }
  function Wc(a, b, c, d, f) {
    R = {};
    Ac = b;
    U = 0;
    for (a = c(d, f);Cc; )
      Cc = false, U = 0, Dc += 1, S = null, a = c(d, f);
    Gc();
    return a;
  }
  function Xc(a, b, c, d) {
    var f = c.render(), e = d.childContextTypes;
    if (e !== null && e !== undefined) {
      var g = b.legacyContext;
      if (typeof c.getChildContext !== "function")
        d = g;
      else {
        c = c.getChildContext();
        for (var h in c)
          if (!(h in e))
            throw Error(k(108, jc(d) || "Unknown", h));
        d = N({}, g, c);
      }
      b.legacyContext = d;
      Z(a, b, f);
      b.legacyContext = g;
    } else
      Z(a, b, f);
  }
  function Yc(a, b) {
    if (a && a.defaultProps) {
      b = N({}, b);
      a = a.defaultProps;
      for (var c in a)
        b[c] === undefined && (b[c] = a[c]);
      return b;
    }
    return b;
  }
  function Zc(a, b, c, d, f) {
    if (typeof c === "function")
      if (c.prototype && c.prototype.isReactComponent) {
        f = lc(c, b.legacyContext);
        var e = c.contextType;
        e = new c(d, typeof e === "object" && e !== null ? e._currentValue : f);
        rc(e, c, d, f);
        Xc(a, b, e, c);
      } else {
        e = lc(c, b.legacyContext);
        f = Wc(a, b, c, d, e);
        var g = U !== 0;
        if (typeof f === "object" && f !== null && typeof f.render === "function" && f.$$typeof === undefined)
          rc(f, c, d, e), Xc(a, b, f, c);
        else if (g) {
          d = b.treeContext;
          b.treeContext = tc(d, 1, 0);
          try {
            Z(a, b, f);
          } finally {
            b.treeContext = d;
          }
        } else
          Z(a, b, f);
      }
    else if (typeof c === "string") {
      f = b.blockedSegment;
      e = Sa(f.chunks, c, d, a.responseState, f.formatContext);
      f.lastPushedText = false;
      g = f.formatContext;
      f.formatContext = Ba(g, c, d);
      $c(a, b, e);
      f.formatContext = g;
      switch (c) {
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "img":
        case "input":
        case "keygen":
        case "link":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
          break;
        default:
          f.chunks.push(Ta, u(c), Ua);
      }
      f.lastPushedText = false;
    } else {
      switch (c) {
        case gc:
        case fc:
        case Wb:
        case Xb:
        case Vb:
          Z(a, b, d.children);
          return;
        case bc:
          Z(a, b, d.children);
          return;
        case ec:
          throw Error(k(343));
        case ac:
          a: {
            c = b.blockedBoundary;
            f = b.blockedSegment;
            e = d.fallback;
            d = d.children;
            g = new Set;
            var h = { id: null, rootSegmentID: -1, parentFlushed: false, pendingTasks: 0, forceClientRender: false, completedSegments: [], byteSize: 0, fallbackAbortableTasks: g, errorDigest: null }, m = Sc(a, f.chunks.length, h, f.formatContext, false, false);
            f.children.push(m);
            f.lastPushedText = false;
            var q = Sc(a, 0, null, f.formatContext, false, false);
            q.parentFlushed = true;
            b.blockedBoundary = h;
            b.blockedSegment = q;
            try {
              if ($c(a, b, d), q.lastPushedText && q.textEmbedded && q.chunks.push(Ca), q.status = 1, ad(h, q), h.pendingTasks === 0)
                break a;
            } catch (r) {
              q.status = 4, h.forceClientRender = true, h.errorDigest = Y(a, r);
            } finally {
              b.blockedBoundary = c, b.blockedSegment = f;
            }
            b = Tc(a, e, c, m, g, b.legacyContext, b.context, b.treeContext);
            a.pingedTasks.push(b);
          }
          return;
      }
      if (typeof c === "object" && c !== null)
        switch (c.$$typeof) {
          case $b:
            d = Wc(a, b, c.render, d, f);
            if (U !== 0) {
              c = b.treeContext;
              b.treeContext = tc(c, 1, 0);
              try {
                Z(a, b, d);
              } finally {
                b.treeContext = c;
              }
            } else
              Z(a, b, d);
            return;
          case cc:
            c = c.type;
            d = Yc(c, d);
            Zc(a, b, c, d, f);
            return;
          case Yb:
            f = d.children;
            c = c._context;
            d = d.value;
            e = c._currentValue;
            c._currentValue = d;
            g = O;
            O = d = { parent: g, depth: g === null ? 0 : g.depth + 1, context: c, parentValue: e, value: d };
            b.context = d;
            Z(a, b, f);
            a = O;
            if (a === null)
              throw Error(k(403));
            d = a.parentValue;
            a.context._currentValue = d === hc ? a.context._defaultValue : d;
            a = O = a.parent;
            b.context = a;
            return;
          case Zb:
            d = d.children;
            d = d(c._currentValue);
            Z(a, b, d);
            return;
          case dc:
            f = c._init;
            c = f(c._payload);
            d = Yc(c, d);
            Zc(a, b, c, d, undefined);
            return;
        }
      throw Error(k(130, c == null ? c : typeof c, ""));
    }
  }
  function Z(a, b, c) {
    b.node = c;
    if (typeof c === "object" && c !== null) {
      switch (c.$$typeof) {
        case Tb:
          Zc(a, b, c.type, c.props, c.ref);
          return;
        case Ub:
          throw Error(k(257));
        case dc:
          var d = c._init;
          c = d(c._payload);
          Z(a, b, c);
          return;
      }
      if (ra(c)) {
        bd(a, b, c);
        return;
      }
      c === null || typeof c !== "object" ? d = null : (d = ic && c[ic] || c["@@iterator"], d = typeof d === "function" ? d : null);
      if (d && (d = d.call(c))) {
        c = d.next();
        if (!c.done) {
          var f = [];
          do
            f.push(c.value), c = d.next();
          while (!c.done);
          bd(a, b, f);
        }
        return;
      }
      a = Object.prototype.toString.call(c);
      throw Error(k(31, a === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : a));
    }
    typeof c === "string" ? (d = b.blockedSegment, d.lastPushedText = Da(b.blockedSegment.chunks, c, a.responseState, d.lastPushedText)) : typeof c === "number" && (d = b.blockedSegment, d.lastPushedText = Da(b.blockedSegment.chunks, "" + c, a.responseState, d.lastPushedText));
  }
  function bd(a, b, c) {
    for (var d = c.length, f = 0;f < d; f++) {
      var e = b.treeContext;
      b.treeContext = tc(e, d, f);
      try {
        $c(a, b, c[f]);
      } finally {
        b.treeContext = e;
      }
    }
  }
  function $c(a, b, c) {
    var d = b.blockedSegment.formatContext, { legacyContext: f, context: e } = b;
    try {
      return Z(a, b, c);
    } catch (m) {
      if (Gc(), typeof m === "object" && m !== null && typeof m.then === "function") {
        c = m;
        var g = b.blockedSegment, h = Sc(a, g.chunks.length, null, g.formatContext, g.lastPushedText, true);
        g.children.push(h);
        g.lastPushedText = false;
        a = Tc(a, b.node, b.blockedBoundary, h, b.abortSet, b.legacyContext, b.context, b.treeContext).ping;
        c.then(a, a);
        b.blockedSegment.formatContext = d;
        b.legacyContext = f;
        b.context = e;
        Q(e);
      } else
        throw b.blockedSegment.formatContext = d, b.legacyContext = f, b.context = e, Q(e), m;
    }
  }
  function cd(a) {
    var b = a.blockedBoundary;
    a = a.blockedSegment;
    a.status = 3;
    dd(this, b, a);
  }
  function ed(a, b, c) {
    var d = a.blockedBoundary;
    a.blockedSegment.status = 3;
    d === null ? (b.allPendingTasks--, b.status !== 2 && (b.status = 2, b.destination !== null && b.destination.close())) : (d.pendingTasks--, d.forceClientRender || (d.forceClientRender = true, a = c === undefined ? Error(k(432)) : c, d.errorDigest = b.onError(a), d.parentFlushed && b.clientRenderedBoundaries.push(d)), d.fallbackAbortableTasks.forEach(function(a) {
      return ed(a, b, c);
    }), d.fallbackAbortableTasks.clear(), b.allPendingTasks--, b.allPendingTasks === 0 && (d = b.onAllReady, d()));
  }
  function ad(a, b) {
    if (b.chunks.length === 0 && b.children.length === 1 && b.children[0].boundary === null) {
      var c = b.children[0];
      c.id = b.id;
      c.parentFlushed = true;
      c.status === 1 && ad(a, c);
    } else
      a.completedSegments.push(b);
  }
  function dd(a, b, c) {
    if (b === null) {
      if (c.parentFlushed) {
        if (a.completedRootSegment !== null)
          throw Error(k(389));
        a.completedRootSegment = c;
      }
      a.pendingRootTasks--;
      a.pendingRootTasks === 0 && (a.onShellError = X, b = a.onShellReady, b());
    } else
      b.pendingTasks--, b.forceClientRender || (b.pendingTasks === 0 ? (c.parentFlushed && c.status === 1 && ad(b, c), b.parentFlushed && a.completedBoundaries.push(b), b.fallbackAbortableTasks.forEach(cd, a), b.fallbackAbortableTasks.clear()) : c.parentFlushed && c.status === 1 && (ad(b, c), b.completedSegments.length === 1 && b.parentFlushed && a.partialBoundaries.push(b)));
    a.allPendingTasks--;
    a.allPendingTasks === 0 && (a = a.onAllReady, a());
  }
  function Uc(a) {
    if (a.status !== 2) {
      var b = O, c = Pc.current;
      Pc.current = Oc;
      var d = Nc;
      Nc = a.responseState;
      try {
        var f = a.pingedTasks, e;
        for (e = 0;e < f.length; e++) {
          var g = f[e];
          var h = a, m = g.blockedSegment;
          if (m.status === 0) {
            Q(g.context);
            try {
              Z(h, g, g.node), m.lastPushedText && m.textEmbedded && m.chunks.push(Ca), g.abortSet.delete(g), m.status = 1, dd(h, g.blockedBoundary, m);
            } catch (G) {
              if (Gc(), typeof G === "object" && G !== null && typeof G.then === "function") {
                var q = g.ping;
                G.then(q, q);
              } else {
                g.abortSet.delete(g);
                m.status = 4;
                var r = g.blockedBoundary, v = G, A = Y(h, v);
                r === null ? Vc(h, v) : (r.pendingTasks--, r.forceClientRender || (r.forceClientRender = true, r.errorDigest = A, r.parentFlushed && h.clientRenderedBoundaries.push(r)));
                h.allPendingTasks--;
                if (h.allPendingTasks === 0) {
                  var F = h.onAllReady;
                  F();
                }
              }
            } finally {}
          }
        }
        f.splice(0, e);
        a.destination !== null && fd(a, a.destination);
      } catch (G) {
        Y(a, G), Vc(a, G);
      } finally {
        Nc = d, Pc.current = c, c === Oc && Q(b);
      }
    }
  }
  function gd(a, b, c) {
    c.parentFlushed = true;
    switch (c.status) {
      case 0:
        var d = c.id = a.nextSegmentId++;
        c.lastPushedText = false;
        c.textEmbedded = false;
        a = a.responseState;
        p(b, Va);
        p(b, a.placeholderPrefix);
        a = u(d.toString(16));
        p(b, a);
        return t(b, Wa);
      case 1:
        c.status = 2;
        var f = true;
        d = c.chunks;
        var e = 0;
        c = c.children;
        for (var g = 0;g < c.length; g++) {
          for (f = c[g];e < f.index; e++)
            p(b, d[e]);
          f = hd(a, b, f);
        }
        for (;e < d.length - 1; e++)
          p(b, d[e]);
        e < d.length && (f = t(b, d[e]));
        return f;
      default:
        throw Error(k(390));
    }
  }
  function hd(a, b, c) {
    var d = c.boundary;
    if (d === null)
      return gd(a, b, c);
    d.parentFlushed = true;
    if (d.forceClientRender)
      d = d.errorDigest, t(b, $a), p(b, bb), d && (p(b, db), p(b, u(C(d))), p(b, cb)), t(b, eb), gd(a, b, c);
    else if (0 < d.pendingTasks) {
      d.rootSegmentID = a.nextSegmentId++;
      0 < d.completedSegments.length && a.partialBoundaries.push(d);
      var f = a.responseState;
      var e = f.nextSuspenseID++;
      f = w(f.boundaryPrefix + e.toString(16));
      d = d.id = f;
      fb(b, a.responseState, d);
      gd(a, b, c);
    } else if (d.byteSize > a.progressiveChunkSize)
      d.rootSegmentID = a.nextSegmentId++, a.completedBoundaries.push(d), fb(b, a.responseState, d.id), gd(a, b, c);
    else {
      t(b, Xa);
      c = d.completedSegments;
      if (c.length !== 1)
        throw Error(k(391));
      hd(a, b, c[0]);
    }
    return t(b, ab);
  }
  function id(a, b, c) {
    Bb(b, a.responseState, c.formatContext, c.id);
    hd(a, b, c);
    return Cb(b, c.formatContext);
  }
  function jd(a, b, c) {
    for (var d = c.completedSegments, f = 0;f < d.length; f++)
      kd(a, b, c, d[f]);
    d.length = 0;
    a = a.responseState;
    d = c.id;
    c = c.rootSegmentID;
    p(b, a.startInlineScript);
    a.sentCompleteBoundaryFunction ? p(b, Jb) : (a.sentCompleteBoundaryFunction = true, p(b, Ib));
    if (d === null)
      throw Error(k(395));
    c = u(c.toString(16));
    p(b, d);
    p(b, Kb);
    p(b, a.segmentPrefix);
    p(b, c);
    return t(b, Lb);
  }
  function kd(a, b, c, d) {
    if (d.status === 2)
      return true;
    var f = d.id;
    if (f === -1) {
      if ((d.id = c.rootSegmentID) === -1)
        throw Error(k(392));
      return id(a, b, d);
    }
    id(a, b, d);
    a = a.responseState;
    p(b, a.startInlineScript);
    a.sentCompleteSegmentFunction ? p(b, Eb) : (a.sentCompleteSegmentFunction = true, p(b, Db));
    p(b, a.segmentPrefix);
    f = u(f.toString(16));
    p(b, f);
    p(b, Gb);
    p(b, a.placeholderPrefix);
    p(b, f);
    return t(b, Hb);
  }
  function fd(a, b) {
    l = new Uint8Array(512);
    n = 0;
    try {
      var c = a.completedRootSegment;
      if (c !== null && a.pendingRootTasks === 0) {
        hd(a, b, c);
        a.completedRootSegment = null;
        var d = a.responseState.bootstrapChunks;
        for (c = 0;c < d.length - 1; c++)
          p(b, d[c]);
        c < d.length && t(b, d[c]);
      }
      var f = a.clientRenderedBoundaries, e;
      for (e = 0;e < f.length; e++) {
        var g = f[e];
        d = b;
        var h = a.responseState, m = g.id, q = g.errorDigest, r = g.errorMessage, v = g.errorComponentStack;
        p(d, h.startInlineScript);
        h.sentClientRenderFunction ? p(d, Nb) : (h.sentClientRenderFunction = true, p(d, Mb));
        if (m === null)
          throw Error(k(395));
        p(d, m);
        p(d, Ob);
        if (q || r || v)
          p(d, Qb), p(d, u(Sb(q || "")));
        if (r || v)
          p(d, Qb), p(d, u(Sb(r || "")));
        v && (p(d, Qb), p(d, u(Sb(v))));
        if (!t(d, Pb)) {
          a.destination = null;
          e++;
          f.splice(0, e);
          return;
        }
      }
      f.splice(0, e);
      var A = a.completedBoundaries;
      for (e = 0;e < A.length; e++)
        if (!jd(a, b, A[e])) {
          a.destination = null;
          e++;
          A.splice(0, e);
          return;
        }
      A.splice(0, e);
      ba(b);
      l = new Uint8Array(512);
      n = 0;
      var F = a.partialBoundaries;
      for (e = 0;e < F.length; e++) {
        var G = F[e];
        a: {
          f = a;
          g = b;
          var ma = G.completedSegments;
          for (h = 0;h < ma.length; h++)
            if (!kd(f, g, G, ma[h])) {
              h++;
              ma.splice(0, h);
              var Fb = false;
              break a;
            }
          ma.splice(0, h);
          Fb = true;
        }
        if (!Fb) {
          a.destination = null;
          e++;
          F.splice(0, e);
          return;
        }
      }
      F.splice(0, e);
      var na = a.completedBoundaries;
      for (e = 0;e < na.length; e++)
        if (!jd(a, b, na[e])) {
          a.destination = null;
          e++;
          na.splice(0, e);
          return;
        }
      na.splice(0, e);
    } finally {
      ba(b), a.allPendingTasks === 0 && a.pingedTasks.length === 0 && a.clientRenderedBoundaries.length === 0 && a.completedBoundaries.length === 0 && b.close();
    }
  }
  function ld(a, b) {
    try {
      var c = a.abortableTasks;
      c.forEach(function(c) {
        return ed(c, a, b);
      });
      c.clear();
      a.destination !== null && fd(a, a.destination);
    } catch (d) {
      Y(a, d), Vc(a, d);
    }
  }
  exports2.renderToReadableStream = function(a, b) {
    return new Promise(function(c, d) {
      var f, e, g = new Promise(function(a, b) {
        e = a;
        f = b;
      }), h = Rc(a, za(b ? b.identifierPrefix : undefined, b ? b.nonce : undefined, b ? b.bootstrapScriptContent : undefined, b ? b.bootstrapScripts : undefined, b ? b.bootstrapModules : undefined), Aa(b ? b.namespaceURI : undefined), b ? b.progressiveChunkSize : undefined, b ? b.onError : undefined, e, function() {
        var a = new ReadableStream({ type: "bytes", pull: function(a) {
          if (h.status === 1)
            h.status = 2, da(a, h.fatalError);
          else if (h.status !== 2 && h.destination === null) {
            h.destination = a;
            try {
              fd(h, a);
            } catch (A) {
              Y(h, A), Vc(h, A);
            }
          }
        }, cancel: function() {
          ld(h);
        } }, { highWaterMark: 0 });
        a.allReady = g;
        c(a);
      }, function(a) {
        g.catch(function() {});
        d(a);
      }, f);
      if (b && b.signal) {
        var m = b.signal, q = function() {
          ld(h, m.reason);
          m.removeEventListener("abort", q);
        };
        m.addEventListener("abort", q);
      }
      Uc(h);
    });
  };
  exports2.version = "18.3.1";
});

// node_modules/react-dom/server.browser.js
var require_server_browser = __commonJS(function(exports2) {
  var l;
  var s;
  if (true) {
    l = require_react_dom_server_legacy_browser_production_min();
    s = require_react_dom_server_browser_production_min();
  }
  exports2.version = l.version;
  exports2.renderToString = l.renderToString;
  exports2.renderToStaticMarkup = l.renderToStaticMarkup;
  exports2.renderToNodeStream = l.renderToNodeStream;
  exports2.renderToStaticNodeStream = l.renderToStaticNodeStream;
  exports2.renderToReadableStream = s.renderToReadableStream;
});

// src/client/react-dom-server-18.ts
var exports_react_dom_server_18 = {};
__export(exports_react_dom_server_18, {
  renderToString: () => renderToString
});
var server, renderToString;
var init_react_dom_server_18 = __esm(() => {
  server = require_server_browser();
  renderToString = server.renderToString;
});

// node_modules/scheduler/cjs/scheduler.production.min.js
var require_scheduler_production_min = __commonJS(function(exports2) {
  function f(a, b) {
    var c = a.length;
    a.push(b);
    a:
      for (;0 < c; ) {
        var d = c - 1 >>> 1, e = a[d];
        if (0 < g(e, b))
          a[d] = b, a[c] = e, c = d;
        else
          break a;
      }
  }
  function h(a) {
    return a.length === 0 ? null : a[0];
  }
  function k(a) {
    if (a.length === 0)
      return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a:
        for (var d = 0, e = a.length, w = e >>> 1;d < w; ) {
          var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
          if (0 > g(C, c))
            n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
          else if (n < e && 0 > g(x, c))
            a[d] = x, a[n] = c, d = n;
          else
            break a;
        }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return c !== 0 ? c : a.id - b.id;
  }
  if (typeof performance === "object" && typeof performance.now === "function") {
    l = performance;
    exports2.unstable_now = function() {
      return l.now();
    };
  } else {
    p = Date, q = p.now();
    exports2.unstable_now = function() {
      return p.now() - q;
    };
  }
  var l;
  var p;
  var q;
  var r = [];
  var t = [];
  var u = 1;
  var v = null;
  var y = 3;
  var z = false;
  var A = false;
  var B = false;
  var D = typeof setTimeout === "function" ? setTimeout : null;
  var E = typeof clearTimeout === "function" ? clearTimeout : null;
  var F = typeof setImmediate !== "undefined" ? setImmediate : null;
  typeof navigator !== "undefined" && navigator.scheduling !== undefined && navigator.scheduling.isInputPending !== undefined && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G(a) {
    for (var b = h(t);b !== null; ) {
      if (b.callback === null)
        k(t);
      else if (b.startTime <= a)
        k(t), b.sortIndex = b.expirationTime, f(r, b);
      else
        break;
      b = h(t);
    }
  }
  function H(a) {
    B = false;
    G(a);
    if (!A)
      if (h(r) !== null)
        A = true, I(J);
      else {
        var b = h(t);
        b !== null && K(H, b.startTime - a);
      }
  }
  function J(a, b) {
    A = false;
    B && (B = false, E(L), L = -1);
    z = true;
    var c = y;
    try {
      G(b);
      for (v = h(r);v !== null && (!(v.expirationTime > b) || a && !M()); ) {
        var d = v.callback;
        if (typeof d === "function") {
          v.callback = null;
          y = v.priorityLevel;
          var e = d(v.expirationTime <= b);
          b = exports2.unstable_now();
          typeof e === "function" ? v.callback = e : v === h(r) && k(r);
          G(b);
        } else
          k(r);
        v = h(r);
      }
      if (v !== null)
        var w = true;
      else {
        var m = h(t);
        m !== null && K(H, m.startTime - b);
        w = false;
      }
      return w;
    } finally {
      v = null, y = c, z = false;
    }
  }
  var N = false;
  var O = null;
  var L = -1;
  var P = 5;
  var Q = -1;
  function M() {
    return exports2.unstable_now() - Q < P ? false : true;
  }
  function R() {
    if (O !== null) {
      var a = exports2.unstable_now();
      Q = a;
      var b = true;
      try {
        b = O(true, a);
      } finally {
        b ? S() : (N = false, O = null);
      }
    } else
      N = false;
  }
  var S;
  if (typeof F === "function")
    S = function() {
      F(R);
    };
  else if (typeof MessageChannel !== "undefined") {
    T = new MessageChannel, U = T.port2;
    T.port1.onmessage = R;
    S = function() {
      U.postMessage(null);
    };
  } else
    S = function() {
      D(R, 0);
    };
  var T;
  var U;
  function I(a) {
    O = a;
    N || (N = true, S());
  }
  function K(a, b) {
    L = D(function() {
      a(exports2.unstable_now());
    }, b);
  }
  exports2.unstable_IdlePriority = 5;
  exports2.unstable_ImmediatePriority = 1;
  exports2.unstable_LowPriority = 4;
  exports2.unstable_NormalPriority = 3;
  exports2.unstable_Profiling = null;
  exports2.unstable_UserBlockingPriority = 2;
  exports2.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports2.unstable_continueExecution = function() {
    A || z || (A = true, I(J));
  };
  exports2.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1000 / a) : 5;
  };
  exports2.unstable_getCurrentPriorityLevel = function() {
    return y;
  };
  exports2.unstable_getFirstCallbackNode = function() {
    return h(r);
  };
  exports2.unstable_next = function(a) {
    switch (y) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y;
    }
    var c = y;
    y = b;
    try {
      return a();
    } finally {
      y = c;
    }
  };
  exports2.unstable_pauseExecution = function() {};
  exports2.unstable_requestPaint = function() {};
  exports2.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y;
    y = a;
    try {
      return b();
    } finally {
      y = c;
    }
  };
  exports2.unstable_scheduleCallback = function(a, b, c) {
    var d = exports2.unstable_now();
    typeof c === "object" && c !== null ? (c = c.delay, c = typeof c === "number" && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5000;
    }
    e = c + e;
    a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f(t, a), h(r) === null && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
    return a;
  };
  exports2.unstable_shouldYield = M;
  exports2.unstable_wrapCallback = function(a) {
    var b = y;
    return function() {
      var c = y;
      y = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y = c;
      }
    };
  };
});

// node_modules/scheduler/index.js
var require_scheduler = __commonJS(function(exports2, module2) {
  if (true) {
    module2.exports = require_scheduler_production_min();
  }
});

// src/client/index.ts
var exports_client = {};
__export(exports_client, {
  apply: () => apply,
  callsKeyOf: () => callsKeyOf2,
  inject: () => inject,
  localImports: () => localImports,
  textOf: () => textOf
});
module.exports = __toCommonJS(exports_client);
var import_react9 = require("react");

// src/client/runtime/GenUISurface.tsx
var import_react4 = require("react");

// node_modules/partial-react/src/runtime.ts
var import_react3 = require("react");
var import_client = require("react-dom/client");

// src/client/react-dom-server.ts
var React = __toESM(require("react"));
var react18Internals = () => React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
var renderer;
function renderToString2(node) {
  if (typeof react18Internals() !== "object")
    return "";
  if (renderer === undefined) {
    try {
      renderer = (init_react_dom_server_18(), __toCommonJS(exports_react_dom_server_18));
    } catch {
      renderer = null;
    }
  }
  return renderer === null ? "" : renderer.renderToString(node);
}

// node_modules/partial-react/src/state.ts
var import_react = require("react");
var isClassComponent = (component) => typeof component === "function" && Boolean(component.prototype?.isReactComponent);
function createGeneratedComponentSlot() {
  const currentRef = { current: null };
  const lastGoodRef = { current: null };
  const Component = (props) => {
    const Current = currentRef.current;
    if (!Current)
      return null;
    if (typeof Current === "function" && !isClassComponent(Current))
      return Current(props);
    return import_react.createElement(Current, props);
  };
  return {
    Component,
    current: () => currentRef.current,
    lastGood: () => lastGoodRef.current,
    setCurrent(component) {
      currentRef.current = component;
    },
    markRendered(component = currentRef.current) {
      if (component)
        lastGoodRef.current = component;
    },
    restoreLastGood() {
      if (!lastGoodRef.current)
        return false;
      currentRef.current = lastGoodRef.current;
      return true;
    },
    clear() {
      currentRef.current = null;
      lastGoodRef.current = null;
    }
  };
}

// node_modules/partial-react/src/importMap.ts
var SHARED_INSTANCE_PACKAGES = new Set(["three"]);
var DEFAULT_ESM_SH_EXTERNALS = ["react", "react-dom", "scheduler"];
var IDENTIFIER_START_PATTERN = /[$_\p{ID_Start}]/u;
var IDENTIFIER_PART_PATTERN = /[$_\u200C\u200D\p{ID_Continue}]/u;
var JSX_TAG_START_PATTERN = new RegExp(`<(/\\s*)?(${IDENTIFIER_START_PATTERN.source}(?:${IDENTIFIER_PART_PATTERN.source}|[.:-])*|(?=>))(?=[\\s/><])`, "uy");
var STRING_ESCAPE_PATTERN = /\\(?:x([\da-fA-F]{2})|u\{([\da-fA-F]+)\}|u([\da-fA-F]{4}))/y;
var STRING_ESCAPE_VALUES = { b: "\b", f: "\f", n: `
`, r: "\r", t: "\t", v: "\v", "0": "\x00", "\n": "", "\r": "", "\u2028": "", "\u2029": "" };
var IDENTIFIER_ESCAPE_PATTERN = /\\u(?:\{([\da-fA-F]+)\}|([\da-fA-F]{4}))/y;
var isAsciiIdentifierStart = (value) => value === 36 || value === 95 || value >= 65 && value <= 90 || value >= 97 && value <= 122;
var isIdentifierCodePoint = (value, first) => value <= 127 ? isAsciiIdentifierStart(value) || !first && value >= 48 && value <= 57 : (first ? IDENTIFIER_START_PATTERN : IDENTIFIER_PART_PATTERN).test(String.fromCodePoint(value));
var EXPRESSION_PREFIX_WORDS = new Set(["return", "throw", "case", "delete", "typeof", "void", "new", "in", "of", "await", "yield", "default", "else", "do"]);
var isBareModuleSpecifier = (specifier) => !specifier.startsWith(".") && !specifier.startsWith("/") && !/^(?:[a-z][a-z\d+.-]*:|#)/i.test(specifier);
var getBarePackageName = (specifier) => specifier.startsWith("@") ? specifier.split("/").slice(0, 2).join("/") : specifier.split("/")[0] || specifier;
var isSharedInstancePackage = (specifier) => SHARED_INSTANCE_PACKAGES.has(getBarePackageName(specifier));
var canUseEsmShFallback = (specifier) => isBareModuleSpecifier(specifier) && !specifier.startsWith("@/");
var isKeywordAt = (code, index, keyword) => code.startsWith(keyword, index) && !IDENTIFIER_PART_PATTERN.test(code[index - 1] ?? "") && !IDENTIFIER_PART_PATTERN.test(code[index + keyword.length] ?? "");
var skipLineComment = (code, index) => {
  const newlineIndex = code.indexOf(`
`, index + 2);
  return newlineIndex === -1 ? code.length : newlineIndex;
};
var skipBlockComment = (code, index) => {
  const closeIndex = code.indexOf("*/", index + 2);
  return closeIndex === -1 ? code.length : closeIndex + 2;
};
var skipComment = (code, index) => code[index + 1] === "/" ? skipLineComment(code, index) : skipBlockComment(code, index);
var skipScannedComment = (code, index, commentStarts) => {
  const end = skipComment(code, index);
  commentStarts.set(end, index);
  return end;
};
var previousCodeIndex = (code, end, commentStarts) => {
  while (end > 0) {
    const commentStart = commentStarts.get(end);
    if (commentStart !== undefined)
      end = commentStart;
    else if (/\s/.test(code[end - 1]))
      end -= 1;
    else
      break;
  }
  return end - 1;
};
var skipWhitespaceAndComments = (code, index) => {
  while (index < code.length) {
    if (/\s/.test(code[index])) {
      index += 1;
      continue;
    }
    if (code[index] === "/" && (code[index + 1] === "/" || code[index + 1] === "*")) {
      index = skipComment(code, index);
      continue;
    }
    break;
  }
  return index;
};
var readStringLiteral = (code, index) => {
  const quote = code[index];
  if (quote !== '"' && quote !== "'")
    return null;
  let value = "";
  index += 1;
  while (index < code.length) {
    const char = code[index];
    if (char === "\\") {
      const next = code[index + 1];
      let escape = null;
      if (next === "x" || next === "u") {
        STRING_ESCAPE_PATTERN.lastIndex = index;
        escape = STRING_ESCAPE_PATTERN.exec(code);
      }
      if (escape) {
        const point = Number.parseInt(escape[1] ?? escape[2] ?? escape[3], 16);
        if (point <= 1114111) {
          value += String.fromCodePoint(point);
          index += escape[0].length;
          continue;
        }
      }
      if (next === undefined)
        break;
      value += STRING_ESCAPE_VALUES[next] ?? next;
      index += next === "\r" && code[index + 2] === `
` ? 3 : 2;
      continue;
    }
    if (char === quote)
      return { value, end: index + 1, terminated: true };
    value += char;
    index += 1;
  }
  return { value, end: code.length, terminated: false };
};
var skipTemplateLiteral = (code, index, jsxScanCache, onExpression) => {
  index += 1;
  while (index < code.length) {
    if (code[index] === "\\") {
      index += 2;
      continue;
    }
    if (code[index] === "`")
      return index + 1;
    if (code[index] === "$" && code[index + 1] === "{") {
      const expressionStart = index + 2;
      const expressionEnd = findBalancedBlockEnd(code, index + 1, "{", "}", jsxScanCache);
      onExpression?.(expressionStart, Math.max(expressionStart, expressionEnd - 1));
      index = expressionEnd;
      continue;
    }
    index += 1;
  }
  return code.length;
};
var findBalancedBlockEnd = (code, index, opener, closer, jsxScanCache) => {
  let depth = 0;
  const commentStarts = new Map;
  const openParens = [];
  let closedParen;
  while (index < code.length) {
    const char = code[index];
    if (char === "/" && (code[index + 1] === "/" || code[index + 1] === "*")) {
      index = skipScannedComment(code, index, commentStarts);
      continue;
    }
    if (char === "<" && opener !== "<" && isLikelyJsxStart(code, index, closedParen, commentStarts)) {
      const jsxEnd = skipJsxElement(code, index, jsxScanCache);
      if (jsxEnd > index) {
        index = jsxEnd;
        continue;
      }
    }
    if (char === "/" && isLikelyRegexLiteralStart(code, index, commentStarts)) {
      index = skipRegexLiteral(code, index);
      continue;
    }
    if (char === '"' || char === "'") {
      index = readStringLiteral(code, index)?.end ?? index + 1;
      continue;
    }
    if (char === "`") {
      index = skipTemplateLiteral(code, index, jsxScanCache);
      continue;
    }
    if (char === "(")
      openParens.push(index);
    else if (char === ")")
      closedParen = openParens.pop();
    if (char === opener)
      depth += 1;
    if (char === closer) {
      depth -= 1;
      if (depth === 0)
        return index + 1;
    }
    index += 1;
  }
  return code.length;
};
var isLikelyRegexLiteralStart = (code, index, commentStarts) => {
  if (code[index] !== "/" || code[index + 1] === "/" || code[index + 1] === "*")
    return false;
  const previous = previousCodeIndex(code, index, commentStarts);
  if (previous < 0)
    return true;
  const previousChar = code[previous];
  if (previous === index - 1 && previousChar === "<")
    return false;
  if ("([{=,:;!&|?+-*~^<>".includes(previousChar))
    return true;
  if (!/[A-Za-z_$]/.test(previousChar))
    return false;
  const { word, start } = wordEndingAt(code, previous + 1, commentStarts);
  return EXPRESSION_PREFIX_WORDS.has(word) && ![".", "#"].includes(code[previousCodeIndex(code, start, commentStarts)]);
};
var skipRegexLiteral = (code, index) => {
  index += 1;
  let inClass = false;
  while (index < code.length) {
    const char = code[index];
    if (char === "\\") {
      index += 2;
      continue;
    }
    index += 1;
    if (char === "[" && !inClass)
      inClass = true;
    else if (char === "]" && inClass)
      inClass = false;
    else if (char === "/" && !inClass) {
      while (index < code.length && /[A-Za-z]/.test(code[index]))
        index += 1;
      return index;
    }
  }
  return code.length;
};
var STATEMENT_CONDITION_WORDS = new Set(["if", "while", "for", "with", "switch", "catch"]);
var wordEndingAt = (code, end, commentStarts) => {
  end = previousCodeIndex(code, end, commentStarts) + 1;
  let start = end;
  while (start > 0) {
    if (code[start - 1] === "}") {
      let cursor = start - 2;
      while (cursor >= 0 && /[\da-fA-F]/.test(code[cursor]))
        cursor -= 1;
      if (code.slice(cursor - 2, cursor + 1) === "\\u{") {
        start = cursor - 2;
        continue;
      }
    }
    const previous = start - (code.charCodeAt(start - 1) >= 56320 && code.charCodeAt(start - 1) <= 57343 ? 2 : 1);
    if (!IDENTIFIER_PART_PATTERN.test(code.slice(previous, start)))
      break;
    start = previous;
  }
  return { word: code.slice(start, end), start };
};
var isStatementConditionOpen = (code, open, commentStarts) => {
  if (open === undefined)
    return false;
  let preceding = wordEndingAt(code, open, commentStarts);
  if (preceding.word === "await")
    preceding = wordEndingAt(code, preceding.start, commentStarts);
  return STATEMENT_CONDITION_WORDS.has(preceding.word);
};
var isLikelyJsxStart = (code, index, closedParen, commentStarts) => {
  let previous = index - 1;
  while (previous >= 0 && /\s/.test(code[previous])) {
    if (code[previous] === `
`)
      return true;
    previous -= 1;
  }
  if (previous === index - 1 && code[previous] === ")" && !isStatementConditionOpen(code, closedParen, commentStarts))
    return false;
  if (previous < 0 || !IDENTIFIER_PART_PATTERN.test(code[previous]))
    return true;
  return EXPRESSION_PREFIX_WORDS.has(wordEndingAt(code, previous + 1, commentStarts).word);
};
var skipJsxElement = (code, start, jsxScanCache, onExpression) => {
  const cached = jsxScanCache.get(start);
  if (cached) {
    for (const [expressionStart, expressionEnd] of cached.expressions)
      onExpression?.(expressionStart, expressionEnd);
    return cached.end;
  }
  let index = start;
  const tags = [];
  const expressions = [];
  const fail = () => {
    jsxScanCache.set(start, { end: start, expressions: [] });
    for (const tag of tags)
      jsxScanCache.set(tag.start, { end: tag.start, expressions: [] });
    return start;
  };
  const skipExpression = (at) => {
    const end = findBalancedBlockEnd(code, at, "{", "}", jsxScanCache);
    expressions.push([at + 1, Math.max(at + 1, end - 1)]);
    return end;
  };
  while (index < code.length) {
    if (code[index] === "{" && tags.length) {
      index = skipExpression(index);
      continue;
    }
    if (code[index] !== "<") {
      index += 1;
      continue;
    }
    JSX_TAG_START_PATTERN.lastIndex = index;
    const tag = JSX_TAG_START_PATTERN.exec(code);
    if (!tag) {
      if (!tags.length)
        return fail();
      index += 1;
      continue;
    }
    const closing = !!tag[1];
    if (closing && tags.at(-1)?.name !== tag[2])
      return fail();
    const tagStart = index;
    index += tag[0].length;
    const afterName = skipWhitespaceAndComments(code, index);
    if (!tags.length && (code[afterName] === "=" || isKeywordAt(code, afterName, "extends")))
      return fail();
    while (index < code.length && code[index] !== ">") {
      const char = code[index];
      if (char === '"' || char === "'") {
        const quoteEnd = code.indexOf(char, index + 1);
        if (quoteEnd === -1)
          return fail();
        index = quoteEnd + 1;
      } else if (char === "{")
        index = skipExpression(index);
      else if (char === "<")
        index = findBalancedBlockEnd(code, index, "<", ">", jsxScanCache);
      else if (char === "/" && code[index + 1] === "/")
        index = skipLineComment(code, index);
      else if (char === "/" && code[index + 1] === "*")
        index = skipBlockComment(code, index);
      else
        index += 1;
    }
    if (index === code.length)
      return fail();
    if (closing)
      tags.pop();
    else if (code[index - 1] !== "/")
      tags.push({ name: tag[2], start: tagStart });
    index += 1;
    if (!tags.length) {
      jsxScanCache.set(start, { end: index, expressions });
      for (const [expressionStart, expressionEnd] of expressions)
        onExpression?.(expressionStart, expressionEnd);
      return index;
    }
  }
  return fail();
};
var readFromSpecifier = (code, index, jsxScanCache) => {
  const commentStarts = new Map;
  while (index < code.length) {
    const char = code[index];
    if (char === ";")
      return null;
    if (char === "/" && (code[index + 1] === "/" || code[index + 1] === "*")) {
      index = skipScannedComment(code, index, commentStarts);
      continue;
    }
    if (char === "/" && isLikelyRegexLiteralStart(code, index, commentStarts)) {
      index = skipRegexLiteral(code, index);
      continue;
    }
    if (char === '"' || char === "'") {
      index = readStringLiteral(code, index)?.end ?? index + 1;
      continue;
    }
    if (char === "`") {
      index = skipTemplateLiteral(code, index, jsxScanCache);
      continue;
    }
    if (char === "f" && isKeywordAt(code, index, "from")) {
      const start = skipWhitespaceAndComments(code, index + "from".length);
      const literal = readStringLiteral(code, start);
      if (literal)
        return { specifier: literal.value, start, end: literal.end, terminated: literal.terminated };
      index += "from".length;
      continue;
    }
    index += 1;
  }
  return null;
};
var readExportFromSpecifier = (code, index, jsxScanCache) => {
  let next = skipWhitespaceAndComments(code, index);
  const typeOnly = isKeywordAt(code, next, "type");
  if (typeOnly)
    next = skipWhitespaceAndComments(code, next + "type".length);
  if (code[next] === "{") {
    const afterClause = skipWhitespaceAndComments(code, findBalancedBlockEnd(code, next, "{", "}", jsxScanCache));
    if (!isKeywordAt(code, afterClause, "from"))
      return null;
    next = afterClause;
  } else if (code[next] !== "*")
    return null;
  const from = readFromSpecifier(code, next, jsxScanCache);
  return from && { ...from, notLinked: typeOnly || undefined };
};
var readImportMetaResolveSpecifier = (code, dotIndex) => {
  let next = skipWhitespaceAndComments(code, dotIndex + 1);
  if (!isKeywordAt(code, next, "meta"))
    return null;
  next = skipWhitespaceAndComments(code, next + "meta".length);
  if (code[next] !== ".")
    return null;
  next = skipWhitespaceAndComments(code, next + 1);
  if (!isKeywordAt(code, next, "resolve"))
    return null;
  next = skipWhitespaceAndComments(code, next + "resolve".length);
  if (code[next] !== "(")
    return null;
  const start = skipWhitespaceAndComments(code, next + 1);
  const literal = readStringLiteral(code, start);
  return literal ? { ...literal, start, openParen: next } : { value: "", start, end: next, terminated: false, openParen: next };
};
var readIdentifierWord = (code, index) => {
  let end = index;
  let escapedName;
  while (end < code.length) {
    let escape = null;
    if (code[end] === "\\") {
      IDENTIFIER_ESCAPE_PATTERN.lastIndex = end;
      escape = IDENTIFIER_ESCAPE_PATTERN.exec(code);
    }
    const value = escape ? Number.parseInt(escape[1] ?? escape[2], 16) : code.codePointAt(end);
    if (value > 1114111 || !isIdentifierCodePoint(value, end === index))
      break;
    const characterLength = value > 65535 ? 2 : 1;
    if (escape)
      escapedName = `${escapedName ?? code.slice(index, end)}${String.fromCodePoint(value)}`;
    else if (escapedName !== undefined)
      escapedName += code.slice(end, end + characterLength);
    end += escape?.[0].length ?? characterLength;
  }
  return end > index ? { name: escapedName ?? code.slice(index, end), end } : null;
};
var readImportTypeModifierEnd = (code, index) => {
  if (!isKeywordAt(code, index, "type"))
    return;
  const after = skipWhitespaceAndComments(code, index + "type".length);
  return isKeywordAt(code, after, "from") || code[after] === "," ? undefined : after;
};
var readImportAttributes = (code, index, jsxScanCache) => {
  const next = skipWhitespaceAndComments(code, index);
  if (!isKeywordAt(code, next, "with"))
    return;
  const braceStart = skipWhitespaceAndComments(code, next + "with".length);
  if (code[braceStart] !== "{")
    return { end: braceStart, partial: true };
  const braceEnd = findBalancedBlockEnd(code, braceStart, "{", "}", jsxScanCache);
  let attributes;
  let partial = code[braceEnd - 1] !== "}";
  let cursor = braceStart + 1;
  while (cursor < braceEnd - 1) {
    cursor = skipWhitespaceAndComments(code, cursor);
    if (cursor >= braceEnd - 1)
      break;
    const quotedKey = readStringLiteral(code, cursor);
    const key = quotedKey ?? readIdentifierWord(code, cursor);
    if (!key || quotedKey && !quotedKey.terminated) {
      partial = true;
      break;
    }
    const keyName = "name" in key ? key.name : key.value;
    cursor = skipWhitespaceAndComments(code, key.end);
    if (code[cursor] !== ":") {
      partial = true;
      break;
    }
    cursor = skipWhitespaceAndComments(code, cursor + 1);
    const value = readStringLiteral(code, cursor);
    if (!value?.terminated) {
      partial = true;
      break;
    }
    attributes ??= Object.create(null);
    attributes[keyName] = value.value;
    cursor = skipWhitespaceAndComments(code, value.end);
    if (code[cursor] === ",")
      cursor += 1;
    else if (code[cursor] !== "}") {
      partial = true;
      break;
    }
  }
  return { attributes, end: braceEnd, partial: partial || undefined };
};
var readImportBindings = (code, index) => {
  const names = [];
  let typeOnlyNames;
  index = skipWhitespaceAndComments(code, index);
  const sideEffect = readStringLiteral(code, index);
  if (sideEffect)
    return sideEffect.value ? { specifier: sideEffect.value, names, allNames: names, start: index, end: sideEffect.end, terminated: sideEffect.terminated } : null;
  const afterType = readImportTypeModifierEnd(code, index);
  const typeOnlyImport = afterType !== undefined;
  index = afterType ?? index;
  if (code[index] !== "{" && code[index] !== "*") {
    const afterDefault = readIdentifierWord(code, index)?.end;
    if (afterDefault === undefined)
      return null;
    (typeOnlyImport ? typeOnlyNames ??= [] : names).push("default");
    index = skipWhitespaceAndComments(code, afterDefault);
    if (code[index] === ",")
      index = skipWhitespaceAndComments(code, index + 1);
  }
  if (code[index] === "*") {
    index = skipWhitespaceAndComments(code, index + 1);
    if (!isKeywordAt(code, index, "as"))
      return null;
    const afterNamespace = readIdentifierWord(code, skipWhitespaceAndComments(code, index + "as".length))?.end;
    if (afterNamespace === undefined)
      return null;
    index = skipWhitespaceAndComments(code, afterNamespace);
  } else if (code[index] === "{") {
    index = skipWhitespaceAndComments(code, index + 1);
    while (index < code.length && code[index] !== "}") {
      let typeOnly = false;
      if (isKeywordAt(code, index, "type")) {
        const after = skipWhitespaceAndComments(code, index + "type".length);
        if (code[after] !== "," && code[after] !== "}" && !isKeywordAt(code, after, "as")) {
          typeOnly = true;
          index = after;
        }
      }
      const literal = readStringLiteral(code, index);
      const imported = literal ? { name: literal.value, end: literal.end } : readIdentifierWord(code, index);
      if (!imported)
        return null;
      index = skipWhitespaceAndComments(code, imported.end);
      if (isKeywordAt(code, index, "as")) {
        const local = readIdentifierWord(code, skipWhitespaceAndComments(code, index + "as".length));
        if (!local)
          return null;
        index = skipWhitespaceAndComments(code, local.end);
      }
      (typeOnlyImport || typeOnly ? typeOnlyNames ??= [] : names).push(imported.name);
      if (code[index] === ",")
        index = skipWhitespaceAndComments(code, index + 1);
      else if (code[index] !== "}")
        return null;
    }
    if (code[index] !== "}")
      return null;
    index = skipWhitespaceAndComments(code, index + 1);
  }
  if (!isKeywordAt(code, index, "from"))
    return null;
  const start = skipWhitespaceAndComments(code, index + "from".length);
  const literal = readStringLiteral(code, start);
  return literal?.value ? { specifier: literal.value, names, allNames: typeOnlyNames ? [...names, ...typeOnlyNames] : names, start, end: literal.end, terminated: literal.terminated, ...typeOnlyImport ? { notLinked: true } : {} } : null;
};
var collectModuleSpecifiers = (code, onSpecifier, start = 0, end = code.length, jsxScanCache = new Map) => {
  const scanExpression = (expressionStart, expressionEnd) => collectModuleSpecifiers(code, onSpecifier, expressionStart, expressionEnd, jsxScanCache);
  const openParens = [];
  const commentStarts = new Map;
  let closedParen;
  let index = start;
  while (index < end) {
    const char = code[index];
    if (char === "<" && isLikelyJsxStart(code, index, closedParen, commentStarts)) {
      const jsxEnd = skipJsxElement(code, index, jsxScanCache, scanExpression);
      if (jsxEnd > index) {
        index = jsxEnd;
        continue;
      }
    }
    if (char === "/" && (code[index + 1] === "/" || code[index + 1] === "*")) {
      index = skipScannedComment(code, index, commentStarts);
      continue;
    }
    if (char === "/" && isLikelyRegexLiteralStart(code, index, commentStarts)) {
      index = skipRegexLiteral(code, index);
      continue;
    }
    if (char === '"' || char === "'") {
      index = readStringLiteral(code, index)?.end ?? index + 1;
      continue;
    }
    if (char === "`") {
      index = skipTemplateLiteral(code, index, jsxScanCache, scanExpression);
      continue;
    }
    if (char === "i" && isKeywordAt(code, index, "import")) {
      const afterImport = skipWhitespaceAndComments(code, index + "import".length);
      if (code[afterImport] === ".") {
        const literal = readImportMetaResolveSpecifier(code, afterImport);
        if (literal) {
          if (literal.terminated && literal.value)
            onSpecifier(literal.value, [], true, "meta-resolve", { start: literal.start, end: literal.end });
          if (literal.end > literal.openParen)
            openParens.push(literal.openParen);
          index = literal.end;
          continue;
        }
        index = afterImport;
        continue;
      }
      if (code[afterImport] === "(") {
        const literalStart = skipWhitespaceAndComments(code, afterImport + 1);
        const literal = readStringLiteral(code, literalStart);
        if (literal?.terminated && literal.value)
          onSpecifier(literal.value, [], true, "import", { start: literalStart, end: literal.end });
        if (literal)
          openParens.push(afterImport);
        index = literal?.end ?? afterImport;
        continue;
      }
      const bindings = readImportBindings(code, afterImport);
      const from = bindings ?? readFromSpecifier(code, afterImport, jsxScanCache);
      const notLinked = bindings ? bindings.notLinked : readImportTypeModifierEnd(code, afterImport) !== undefined;
      if (from?.terminated && from.specifier) {
        const clause = readImportAttributes(code, from.end, jsxScanCache);
        onSpecifier(from.specifier, bindings?.names ?? [], notLinked, "import", { start: from.start, end: from.end }, bindings?.allNames, clause?.attributes, clause?.partial);
        index = clause && !clause.partial ? clause.end : from.end;
      } else {
        index = from?.end ?? afterImport;
      }
      continue;
    }
    if (char === "e" && isKeywordAt(code, index, "export")) {
      const from = readExportFromSpecifier(code, index + "export".length, jsxScanCache);
      if (from?.terminated && from.specifier) {
        const clause = readImportAttributes(code, from.end, jsxScanCache);
        onSpecifier(from.specifier, [], from.notLinked, "import", { start: from.start, end: from.end }, undefined, clause?.attributes, clause?.partial);
        index = clause && !clause.partial ? clause.end : from.end;
      } else {
        index = from?.end ?? index + 1;
      }
      continue;
    }
    if (char === "(")
      openParens.push(index);
    else if (char === ")")
      closedParen = openParens.pop();
    index += 1;
  }
};
var extractSpecifiers = (code, keep) => {
  const specifiers = new Set;
  collectModuleSpecifiers(code, (specifier, _names, _notLinked, site) => {
    if (keep(specifier, site))
      specifiers.add(specifier);
  });
  return specifiers;
};
var extractBareModuleSpecifiers = (code) => extractSpecifiers(code, isBareModuleSpecifier);
function resolveImportMapSpecifier(imports, specifier) {
  if (Object.hasOwn(imports, specifier))
    return imports[specifier];
  let bestPrefix = "";
  for (const prefix of Object.keys(imports))
    if (prefix.endsWith("/") && specifier.startsWith(prefix) && prefix.length > bestPrefix.length)
      bestPrefix = prefix;
  return bestPrefix ? `${imports[bestPrefix]}${specifier.slice(bestPrefix.length)}` : undefined;
}
var rewriteSpecifiers = (code, imports, keepSite) => {
  const segments = [];
  let copied = 0;
  collectModuleSpecifiers(code, (specifier, _names, _notLinked, site, range) => {
    const target = site === keepSite ? resolveImportMapSpecifier(imports, specifier) : undefined;
    if (!target || !range)
      return;
    segments.push(code.slice(copied, range.start), JSON.stringify(target));
    copied = range.end;
  });
  if (!segments.length)
    return code;
  segments.push(code.slice(copied));
  return segments.join("");
};
var rewriteImportMetaResolveSpecifiers = (code, imports) => rewriteSpecifiers(code, imports, "meta-resolve");
function extractImportBindings(code) {
  const bindings = new Map;
  collectModuleSpecifiers(code, (specifier, names, notLinked, _site, _range, _allNames, attributes, attributesPartial) => {
    if (notLinked)
      return;
    if (attributesPartial)
      return;
    let entry = bindings.get(specifier);
    if (!entry)
      bindings.set(specifier, entry = { names: new Set, attributes });
    for (const name of names)
      entry.names.add(name);
  });
  return new Map([...bindings].map(([specifier, { names, attributes }]) => [specifier, { names: [...names], attributes }]));
}
function hasImportMapEntry(imports, specifier) {
  const keys = imports instanceof Set ? imports : imports instanceof Map ? new Set(imports.keys()) : new Set(Object.keys(imports));
  if (keys.has(specifier))
    return true;
  for (const key of keys)
    if (key.endsWith("/") && specifier.startsWith(key))
      return true;
  return false;
}
function toEsmShImportUrl(specifier, external = DEFAULT_ESM_SH_EXTERNALS, options) {
  if (!canUseEsmShFallback(specifier))
    throw new Error(`Cannot create an esm.sh fallback for ${specifier}`);
  const packageName = getBarePackageName(specifier);
  const devParam = options?.dev ? "&dev" : "";
  if (isSharedInstancePackage(specifier))
    return `https://esm.sh/${specifier}${specifier.includes("?") ? "&" : "?"}target=es2022${devParam}`;
  const dependencyRange = options?.dependencyRanges?.[packageName];
  const constrainedSpecifier = dependencyRange && !dependencyRange.includes(":") ? `${packageName}@${encodeURIComponent(dependencyRange)}${specifier.slice(packageName.length)}` : specifier;
  const separator = constrainedSpecifier.includes("?") ? "&" : "?";
  const externalParam = external.length ? `&external=${external.join(",")}` : "";
  return `https://esm.sh/${constrainedSpecifier}${separator}bundle&target=es2022${devParam}${externalParam}`;
}
var esmShPreloadCache = new Map;
var esmShProbeCache = new Map;
var remoteModuleProbeCache = new Map;
function literalImportMap(map) {
  return { resolve: () => map };
}
function esmShFallback(options) {
  return {
    kind: "fallback",
    resolve: async ({ missing }) => {
      const entries = await Promise.all(missing.filter(canUseEsmShFallback).map(async (specifier) => {
        const isLocal = await options?.hasLocalPackage?.(getBarePackageName(specifier));
        return [specifier, isLocal ? `/node_modules/${specifier}` : toEsmShImportUrl(specifier, options?.external, { dev: options?.dev, dependencyRanges: options?.dependencyRanges })];
      }));
      return { imports: Object.fromEntries(entries) };
    }
  };
}
function createImportMapResolver(providers) {
  return {
    prefetch: () => Promise.all(providers.filter((provider) => provider.kind !== "fallback").map((provider) => provider.prefetch?.())).then(() => {
      return;
    }),
    async resolve({ code = "" } = {}) {
      const required = [...extractBareModuleSpecifiers(code)];
      let imports = {};
      let scopes;
      let styles;
      for (const provider of providers) {
        const covered = new Set(Object.keys(imports));
        const missing = required.filter((specifier) => !hasImportMapEntry(covered, specifier));
        if (provider.kind === "fallback" && missing.length === 0)
          continue;
        const next = await provider.resolve({ code, missing, imports });
        imports = { ...imports, ...next.imports };
        if (next.scopes)
          scopes = { ...scopes, ...next.scopes };
        if (next.styles?.length)
          styles = [...styles ?? [], ...next.styles];
      }
      return { imports, ...scopes ? { scopes } : {}, ...styles?.length ? { styles: [...new Set(styles)] } : {} };
    }
  };
}
async function mergeFallbackImports(imports, code, options) {
  return (await createImportMapResolver([literalImportMap({ imports }), esmShFallback(options)]).resolve({ code })).imports;
}

// node_modules/partial-react/src/importProbe.ts
class GenUIImportError extends Error {
  diagnostics;
  constructor(diagnostics, cause) {
    super(`Unresolvable imports:
${diagnostics.map(({ specifier, target, detail }) => `- '${specifier}'${target === specifier ? "" : ` (→ ${target})`} ${detail}`).join(`
`)}`, { cause });
    this.name = "GenUIImportError";
    this.diagnostics = diagnostics;
  }
}
var MAX_EXPORT_HINTS = 20;
var listAvailableExports = (module2) => {
  const keys = Object.keys(module2).toSorted();
  if (!keys.length)
    return "";
  return `; module exports: ${keys.slice(0, MAX_EXPORT_HINTS).join(", ")}${keys.length > MAX_EXPORT_HINTS ? `, … (${keys.length - MAX_EXPORT_HINTS} more)` : ""}`;
};
var reverseResolveSpecifier = (entries, target) => {
  for (const [specifier, mapped] of entries)
    if (mapped === target)
      return specifier;
  for (const [specifier, mapped] of entries)
    if (specifier.endsWith("/") && target.startsWith(mapped))
      return specifier + target.slice(mapped.length);
  return target;
};
async function probeModuleImports(code, imports) {
  const importEntries = Object.entries(imports ?? {});
  const probes = [...extractImportBindings(code)].map(async ([target, { names, attributes }]) => {
    const specifier = reverseResolveSpecifier(importEntries, target);
    let module2;
    try {
      module2 = await import(target, attributes ? { with: attributes } : undefined);
    } catch (error) {
      return { specifier, target, detail: `failed to load: ${error instanceof Error ? error.message : String(error)}` };
    }
    const missing = names.filter((name) => !(name in module2));
    return missing.length ? { specifier, target, detail: `has no export named ${missing.map((name) => `'${name}'`).join(", ")}${listAvailableExports(module2)}` } : null;
  });
  return (await Promise.all(probes)).filter((diagnostic) => diagnostic !== null);
}
async function enrichModuleImportError(error, code, imports) {
  try {
    const diagnostics = await probeModuleImports(code, imports);
    return diagnostics.length ? new GenUIImportError(diagnostics, error) : error;
  } catch {
    return error;
  }
}

// node_modules/@esm.sh/tsx/pkg/tsx.js
function transform(swc_transform_options) {
  const ret = wasm.transform(swc_transform_options);
  if (ret[2]) {
    throw takeFromExternrefTable0(ret[1]);
  }
  return takeFromExternrefTable0(ret[0]);
}
function __wbg_get_imports() {
  const import0 = {
    __proto__: null,
    __wbg_Error_8c4e43fe74559d73: function(arg0, arg1) {
      const ret = Error(getStringFromWasm0(arg0, arg1));
      return ret;
    },
    __wbg_Number_04624de7d0e8332d: function(arg0) {
      const ret = Number(arg0);
      return ret;
    },
    __wbg___wbindgen_bigint_get_as_i64_8fcf4ce7f1ca72a2: function(arg0, arg1) {
      const v = arg1;
      const ret = typeof v === "bigint" ? v : undefined;
      getDataViewMemory0().setBigInt64(arg0 + 8 * 1, isLikeNone(ret) ? BigInt(0) : ret, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
    },
    __wbg___wbindgen_boolean_get_bbbb1c18aa2f5e25: function(arg0) {
      const v = arg0;
      const ret = typeof v === "boolean" ? v : undefined;
      return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
    },
    __wbg___wbindgen_debug_string_0bc8482c6e3508ae: function(arg0, arg1) {
      const ret = debugString(arg1);
      const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_in_47fa6863be6f2f25: function(arg0, arg1) {
      const ret = arg0 in arg1;
      return ret;
    },
    __wbg___wbindgen_is_bigint_31b12575b56f32fc: function(arg0) {
      const ret = typeof arg0 === "bigint";
      return ret;
    },
    __wbg___wbindgen_is_function_0095a73b8b156f76: function(arg0) {
      const ret = typeof arg0 === "function";
      return ret;
    },
    __wbg___wbindgen_is_object_5ae8e5880f2c1fbd: function(arg0) {
      const val = arg0;
      const ret = typeof val === "object" && val !== null;
      return ret;
    },
    __wbg___wbindgen_is_undefined_9e4d92534c42d778: function(arg0) {
      const ret = arg0 === undefined;
      return ret;
    },
    __wbg___wbindgen_jsval_eq_11888390b0186270: function(arg0, arg1) {
      const ret = arg0 === arg1;
      return ret;
    },
    __wbg___wbindgen_jsval_loose_eq_9dd77d8cd6671811: function(arg0, arg1) {
      const ret = arg0 == arg1;
      return ret;
    },
    __wbg___wbindgen_number_get_8ff4255516ccad3e: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "number" ? obj : undefined;
      getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
    },
    __wbg___wbindgen_string_get_72fb696202c56729: function(arg0, arg1) {
      const obj = arg1;
      const ret = typeof obj === "string" ? obj : undefined;
      var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      var len1 = WASM_VECTOR_LEN;
      getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
      getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    },
    __wbg___wbindgen_throw_be289d5034ed271b: function(arg0, arg1) {
      throw new Error(getStringFromWasm0(arg0, arg1));
    },
    __wbg_call_389efe28435a9388: function() {
      return handleError(function(arg0, arg1) {
        const ret = arg0.call(arg1);
        return ret;
      }, arguments);
    },
    __wbg_done_57b39ecd9addfe81: function(arg0) {
      const ret = arg0.done;
      return ret;
    },
    __wbg_entries_58c7934c745daac7: function(arg0) {
      const ret = Object.entries(arg0);
      return ret;
    },
    __wbg_from_bddd64e7d5ff6941: function(arg0) {
      const ret = Array.from(arg0);
      return ret;
    },
    __wbg_get_9b94d73e6221f75c: function(arg0, arg1) {
      const ret = arg0[arg1 >>> 0];
      return ret;
    },
    __wbg_get_b3ed3ad4be2bc8ac: function() {
      return handleError(function(arg0, arg1) {
        const ret = Reflect.get(arg0, arg1);
        return ret;
      }, arguments);
    },
    __wbg_get_with_ref_key_1dc361bd10053bfe: function(arg0, arg1) {
      const ret = arg0[arg1];
      return ret;
    },
    __wbg_instanceof_ArrayBuffer_c367199e2fa2aa04: function(arg0) {
      let result;
      try {
        result = arg0 instanceof ArrayBuffer;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_instanceof_Map_53af74335dec57f4: function(arg0) {
      let result;
      try {
        result = arg0 instanceof Map;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_instanceof_Uint8Array_9b9075935c74707c: function(arg0) {
      let result;
      try {
        result = arg0 instanceof Uint8Array;
      } catch (_) {
        result = false;
      }
      const ret = result;
      return ret;
    },
    __wbg_isArray_d314bb98fcf08331: function(arg0) {
      const ret = Array.isArray(arg0);
      return ret;
    },
    __wbg_isSafeInteger_bfbc7332a9768d2a: function(arg0) {
      const ret = Number.isSafeInteger(arg0);
      return ret;
    },
    __wbg_iterator_6ff6560ca1568e55: function() {
      const ret = Symbol.iterator;
      return ret;
    },
    __wbg_length_32ed9a279acd054c: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_length_35a7bace40f36eac: function(arg0) {
      const ret = arg0.length;
      return ret;
    },
    __wbg_new_361308b2356cecd0: function() {
      const ret = new Object;
      return ret;
    },
    __wbg_new_dd2b680c8bf6ae29: function(arg0) {
      const ret = new Uint8Array(arg0);
      return ret;
    },
    __wbg_next_3482f54c49e8af19: function() {
      return handleError(function(arg0) {
        const ret = arg0.next();
        return ret;
      }, arguments);
    },
    __wbg_next_418f80d8f5303233: function(arg0) {
      const ret = arg0.next;
      return ret;
    },
    __wbg_prototypesetcall_bdcdcc5842e4d77d: function(arg0, arg1, arg2) {
      Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
    },
    __wbg_set_3f1d0b984ed272ed: function(arg0, arg1, arg2) {
      arg0[arg1] = arg2;
    },
    __wbg_value_0546255b415e96c1: function(arg0) {
      const ret = arg0.value;
      return ret;
    },
    __wbindgen_cast_0000000000000001: function(arg0) {
      const ret = arg0;
      return ret;
    },
    __wbindgen_cast_0000000000000002: function(arg0, arg1) {
      const ret = getArrayU8FromWasm0(arg0, arg1);
      return ret;
    },
    __wbindgen_cast_0000000000000003: function(arg0, arg1) {
      const ret = getStringFromWasm0(arg0, arg1);
      return ret;
    },
    __wbindgen_cast_0000000000000004: function(arg0) {
      const ret = BigInt.asUintN(64, arg0);
      return ret;
    },
    __wbindgen_init_externref_table: function() {
      const table = wasm.__wbindgen_externrefs;
      const offset = table.grow(4);
      table.set(0, undefined);
      table.set(offset + 0, undefined);
      table.set(offset + 1, null);
      table.set(offset + 2, true);
      table.set(offset + 3, false);
    }
  };
  return {
    __proto__: null,
    "./tsx_bg.js": import0
  };
}
function addToExternrefTable0(obj) {
  const idx = wasm.__externref_table_alloc();
  wasm.__wbindgen_externrefs.set(idx, obj);
  return idx;
}
function debugString(val) {
  const type = typeof val;
  if (type == "number" || type == "boolean" || val == null) {
    return `${val}`;
  }
  if (type == "string") {
    return `"${val}"`;
  }
  if (type == "symbol") {
    const description = val.description;
    if (description == null) {
      return "Symbol";
    } else {
      return `Symbol(${description})`;
    }
  }
  if (type == "function") {
    const name = val.name;
    if (typeof name == "string" && name.length > 0) {
      return `Function(${name})`;
    } else {
      return "Function";
    }
  }
  if (Array.isArray(val)) {
    const length = val.length;
    let debug = "[";
    if (length > 0) {
      debug += debugString(val[0]);
    }
    for (let i = 1;i < length; i++) {
      debug += ", " + debugString(val[i]);
    }
    debug += "]";
    return debug;
  }
  const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
  let className;
  if (builtInMatches && builtInMatches.length > 1) {
    className = builtInMatches[1];
  } else {
    return toString.call(val);
  }
  if (className == "Object") {
    try {
      return "Object(" + JSON.stringify(val) + ")";
    } catch (_) {
      return "Object";
    }
  }
  if (val instanceof Error) {
    return `${val.name}: ${val.message}
${val.stack}`;
  }
  return className;
}
function getArrayU8FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
var cachedDataViewMemory0 = null;
function getDataViewMemory0() {
  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {
    cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
  }
  return cachedDataViewMemory0;
}
function getStringFromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return decodeText(ptr, len);
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8ArrayMemory0;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    const idx = addToExternrefTable0(e);
    wasm.__wbindgen_exn_store(idx);
  }
}
function isLikeNone(x) {
  return x === undefined || x === null;
}
function passStringToWasm0(arg, malloc, realloc) {
  if (realloc === undefined) {
    const buf = cachedTextEncoder.encode(arg);
    const ptr = malloc(buf.length, 1) >>> 0;
    getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
    WASM_VECTOR_LEN = buf.length;
    return ptr;
  }
  let len = arg.length;
  let ptr = malloc(len, 1) >>> 0;
  const mem = getUint8ArrayMemory0();
  let offset = 0;
  for (;offset < len; offset++) {
    const code = arg.charCodeAt(offset);
    if (code > 127)
      break;
    mem[ptr + offset] = code;
  }
  if (offset !== len) {
    if (offset !== 0) {
      arg = arg.slice(offset);
    }
    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
    const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
    const ret = cachedTextEncoder.encodeInto(arg, view);
    offset += ret.written;
    ptr = realloc(ptr, len, offset, 1) >>> 0;
  }
  WASM_VECTOR_LEN = offset;
  return ptr;
}
function takeFromExternrefTable0(idx) {
  const value = wasm.__wbindgen_externrefs.get(idx);
  wasm.__externref_table_dealloc(idx);
  return value;
}
var cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
var MAX_SAFARI_DECODE_BYTES = 2146435072;
var numBytesDecoded = 0;
function decodeText(ptr, len) {
  numBytesDecoded += len;
  if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
    cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    numBytesDecoded = len;
  }
  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
var cachedTextEncoder = new TextEncoder;
if (!("encodeInto" in cachedTextEncoder)) {
  cachedTextEncoder.encodeInto = function(arg, view) {
    const buf = cachedTextEncoder.encode(arg);
    view.set(buf);
    return {
      read: arg.length,
      written: buf.length
    };
  };
}
var WASM_VECTOR_LEN = 0;
var wasmModule;
var wasm;
function __wbg_finalize_init(instance, module2) {
  wasm = instance.exports;
  wasmModule = module2;
  cachedDataViewMemory0 = null;
  cachedUint8ArrayMemory0 = null;
  wasm.__wbindgen_start();
  return wasm;
}
async function __wbg_load(module2, imports) {
  if (typeof Response === "function" && module2 instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming === "function") {
      try {
        return await WebAssembly.instantiateStreaming(module2, imports);
      } catch (e) {
        const validResponse = module2.ok && expectedResponseType(module2.type);
        if (validResponse && module2.headers.get("Content-Type") !== "application/wasm") {
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
        } else {
          throw e;
        }
      }
    }
    const bytes = await module2.arrayBuffer();
    return await WebAssembly.instantiate(bytes, imports);
  } else {
    const instance = await WebAssembly.instantiate(module2, imports);
    if (instance instanceof WebAssembly.Instance) {
      return { instance, module: module2 };
    } else {
      return instance;
    }
  }
  function expectedResponseType(type) {
    switch (type) {
      case "basic":
      case "cors":
      case "default":
        return true;
    }
    return false;
  }
}
function initSync(module2) {
  if (wasm !== undefined)
    return wasm;
  if (module2 !== undefined) {
    if (Object.getPrototypeOf(module2) === Object.prototype) {
      ({ module: module2 } = module2);
    } else {
      console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
    }
  }
  const imports = __wbg_get_imports();
  if (!(module2 instanceof WebAssembly.Module)) {
    module2 = new WebAssembly.Module(module2);
  }
  const instance = new WebAssembly.Instance(module2, imports);
  return __wbg_finalize_init(instance, module2);
}
async function __wbg_init(module_or_path) {
  if (wasm !== undefined)
    return wasm;
  if (module_or_path !== undefined) {
    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
      ({ module_or_path } = module_or_path);
    } else {
      console.warn("using deprecated parameters for the initialization function; pass a single object instead");
    }
  }
  if (module_or_path === undefined) {
    module_or_path = new URL("tsx_bg.wasm", "https://dsh-generative-ui.invalid/");
  }
  const imports = __wbg_get_imports();
  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {
    module_or_path = fetch(module_or_path);
  }
  const { instance, module: module2 } = await __wbg_load(await module_or_path, imports);
  return __wbg_finalize_init(instance, module2);
}

// node_modules/@esm.sh/tsx/index.mjs
function transform2(options) {
  const { filename, code, importMap } = options;
  if (typeof filename !== "string" || filename === "") {
    throw new Error("filename is required");
  }
  if (typeof code === "string") {
    options.code = new TextEncoder().encode(code);
  }
  if (!(options.code instanceof Uint8Array)) {
    throw new Error("code is required");
  }
  if (importMap !== undefined && !(typeof importMap === "object" && importMap !== null && !Array.isArray(importMap))) {
    throw new Error("invalid importMap");
  }
  return transform(options);
}
async function init(module_or_path) {
  const importUrl = "https://dsh-generative-ui.invalid/";
  if (!module_or_path && importUrl.startsWith("file://") && globalThis.Deno) {
    const wasmUrl = new URL("./pkg/tsx_bg.wasm", importUrl);
    const wasmBytes = await Deno.readFile(wasmUrl);
    initSync({ module: wasmBytes });
    return;
  }
  const esmshBaseUrl = "https://esm.sh/@esm.sh/tsx@";
  if (!module_or_path && importUrl.startsWith(esmshBaseUrl)) {
    const version = importUrl.slice(esmshBaseUrl.length).split("/", 1)[0];
    module_or_path = esmshBaseUrl + version + "/pkg/tsx_bg.wasm";
  }
  return __wbg_init(module_or_path ? { module_or_path } : undefined);
}
var tsx_default = init;

// node_modules/partial-tsx/src/partial.ts
var VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
var BLOCK_FOLLOWERS = { "{": "}", "(": ")", "[": "]" };
var BLOCK_CLOSERS = new Set(Object.values(BLOCK_FOLLOWERS));
var isJsxTextBoundary = (char) => char === "<" || char === "{";
var stripMarkdownFence = (code) => {
  let next = code.trim();
  next = next.replace(/^```(?:[^\r\n]*)?(?:\r?\n|$)/i, "");
  next = next.replace(/\s*```$/i, "");
  return next;
};
var maskExportScanRange = (chars, start, end) => {
  for (let index = start;index < end; index += 1)
    if (chars[index] !== `
`)
      chars[index] = " ";
};
var findStringLiteralEnd = (code, index) => {
  const quote = code[index];
  index += 1;
  while (index < code.length) {
    if (code[index] === "\\")
      index += 2;
    else {
      if (code[index] === quote)
        return index + 1;
      index += 1;
    }
  }
  return code.length;
};
var scanTemplateLiteralEnd = (code, index) => {
  index += 1;
  while (index < code.length) {
    if (code[index] === "\\")
      index += 2;
    else if (code[index] === "`")
      return { end: index + 1, closed: true };
    else if (code[index] === "$" && code[index + 1] === "{") {
      index += 2;
      let depth = 1;
      for (;index < code.length && depth > 0; index += 1) {
        if (code[index] === "/" && code[index + 1] === "/") {
          const next = code.indexOf(`
`, index + 2);
          index = next === -1 ? code.length : next;
        } else if (code[index] === "/" && code[index + 1] === "*") {
          const next = code.indexOf("*/", index + 2);
          index = next === -1 ? code.length : next + 1;
        } else if (isLikelyRegexLiteralStart2(code, index))
          index = findRegexLiteralEnd(code, index) - 1;
        else if (code[index] === "`") {
          const nested = scanTemplateLiteralEnd(code, index);
          if (!nested.closed)
            return nested;
          index = nested.end - 1;
        } else if (code[index] === '"' || code[index] === "'")
          index = findStringLiteralEnd(code, index) - 1;
        else if (code[index] === "{")
          depth += 1;
        else if (code[index] === "}")
          depth -= 1;
      }
      if (depth > 0)
        return { end: code.length, closed: false };
    } else
      index += 1;
  }
  return { end: code.length, closed: false };
};
var findTemplateLiteralEnd = (code, index) => scanTemplateLiteralEnd(code, index).end;
var updateJsxStackForTag = (stack, tag, open) => {
  const match = /^<\/?\s*([A-Za-z][\w$.-]*)/.exec(tag);
  const tagName = match?.[1] ?? (tag === "<>" || tag === "</>" ? "" : null);
  if (tagName === null)
    return;
  if (tag.startsWith("</")) {
    const frame = stack.at(-1);
    if (frame?.type === "jsx" && frame.tag === tagName)
      stack.pop();
    return;
  }
  if (!tag.endsWith("/>") && !VOID_TAGS.has(tagName))
    stack.push({ type: "jsx", tag: tagName, open });
};
var maskIgnoredTextForExportScan = (code, regexLiteralStarts) => {
  const chars = code.split("");
  const stack = [];
  for (let index = 0;index < code.length; index += 1) {
    const char = code[index];
    if (isInsideJsxText(stack) && !isJsxTextBoundary(char)) {
      if (chars[index] !== `
`)
        chars[index] = " ";
      continue;
    }
    if (char === "/" && code[index + 1] === "/") {
      const end = code.indexOf(`
`, index + 2);
      const next = end === -1 ? code.length : end;
      maskExportScanRange(chars, index, next);
      index = next;
      continue;
    }
    if (char === "/" && code[index + 1] === "*") {
      const close = code.indexOf("*/", index + 2);
      const next = close === -1 ? code.length : close + 2;
      maskExportScanRange(chars, index, next);
      index = next - 1;
      continue;
    }
    if (regexLiteralStarts?.has(index) || isLikelyRegexLiteralStart2(code, index)) {
      const next = findRegexLiteralEnd(code, index);
      maskExportScanRange(chars, index, next);
      chars[index] = "/";
      index = next - 1;
      continue;
    }
    if (char === '"' || char === "'") {
      const next = findStringLiteralEnd(code, index);
      maskExportScanRange(chars, index, next);
      index = next - 1;
      continue;
    }
    if (char === "`") {
      const next = findTemplateLiteralEnd(code, index);
      maskExportScanRange(chars, index, next);
      index = next - 1;
      continue;
    }
    if (char === "<" && shouldStartJsxTag(code, index, stack)) {
      const closeIndex = findJsxTagEnd(code, index);
      if (closeIndex === -1)
        break;
      const tag = code.slice(index, closeIndex + 1);
      maskExportScanRange(chars, index, closeIndex + 1);
      chars[index] = "<";
      index = closeIndex;
      updateJsxStackForTag(stack, tag);
      continue;
    }
    if (char in BLOCK_FOLLOWERS) {
      stack.push({ type: "block", closer: BLOCK_FOLLOWERS[char], statement: false });
      continue;
    }
    if (BLOCK_CLOSERS.has(char)) {
      const frame = stack.at(-1);
      if (frame?.type === "block" && frame.closer === char)
        stack.pop();
    }
  }
  return chars.join("");
};
var findBalancedTypeArgumentsEnd = (code, index) => {
  if (code[index] !== "<")
    return index;
  let depth = 0;
  for (;index < code.length; index += 1) {
    const char = code[index];
    if (char === "<")
      depth += 1;
    else if (char === ">" && code[index - 1] === "=")
      continue;
    else if (char === ">") {
      depth -= 1;
      if (depth === 0)
        return index + 1;
    }
  }
  return -1;
};
var findWrappedComponentCallOpen = (code, index) => {
  index = findBalancedTypeArgumentsEnd(code, index);
  if (index === -1)
    return -1;
  while (/\s/.test(code[index] ?? ""))
    index += 1;
  return code[index] === "(" ? index : -1;
};
var isWrappedImplementationFunction = (code, index) => /\b(?:memo|forwardRef)\s*(?:<[\s\S]*>)?\s*\($/.test(code.slice(0, index).trimEnd());
var isAmbientDeclaration = (code, index) => /\bdeclare\s+(?:abstract\s+)?$/.test(code.slice(0, index));
var findExpressionBindingName = (code, index) => /\b(?:const|let|var)\s+([A-Z][\w$]*)\s*(?::[^=]+)?=\s*(?:[A-Za-z_$][\w$.]*\s*(?:<[^<>()]*>)?\s*\(\s*)?$/.exec(code.slice(0, index))?.[1] ?? null;
var isExpressionPosition = (code, index) => !/(?:^|[;}]|(?<!\$)\{|\n)\s*(?:(?:export\s+)?(?:default\s+)?(?:declare\s+)?(?:abstract\s+)?(?:async\s+)?)$/.test(code.slice(0, index));
var findExportableComponent = (code, preferredComponent, isTrailingOpen) => {
  const candidates = [];
  for (const match of code.matchAll(/\bfunction\s+([A-Z][\w$]*)\s*\(/g)) {
    const index = match.index ?? 0;
    if (isWrappedImplementationFunction(code, index) || isAmbientDeclaration(code, index))
      continue;
    const name = isExpressionPosition(code, index) ? findExpressionBindingName(code, index) : match[1];
    if (name)
      candidates.push({ name, index });
  }
  for (const match of code.matchAll(/\bclass\s+([A-Z][\w$]*)\s+extends\s+(?:[A-Za-z_$][\w$]*\.)?(?:Pure)?Component\b/g)) {
    const index = match.index ?? 0;
    if (isAmbientDeclaration(code, index))
      continue;
    const name = isExpressionPosition(code, index) ? findExpressionBindingName(code, index) : match[1];
    if (name)
      candidates.push({ name, index });
  }
  for (const match of code.matchAll(/\b(?:const|let|var)\s+([A-Z][\w$]*)\s*(?::[^=]+)?=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)?\s*(?::[^=;\n]+)?=>/g))
    candidates.push({ name: match[1], index: match.index ?? 0 });
  for (const match of code.matchAll(/\b(?:const|let|var)\s+([A-Z][\w$]*)\s*(?::[^=]+)?=\s*(?:[A-Za-z_$][\w$]*\.)?(?:memo|forwardRef)\s*/g)) {
    if (findWrappedComponentCallOpen(code, (match.index ?? 0) + match[0].length) !== -1)
      candidates.push({ name: match[1], index: match.index ?? 0 });
  }
  const last = candidates.toSorted((left, right) => left.index - right.index).at(-1)?.name;
  if (!last || last === preferredComponent || !candidates.some((candidate) => candidate.name === preferredComponent))
    return last;
  return isTrailingOpen?.() ? preferredComponent : last;
};
var isInsideStatement = (code) => {
  const { stack, unclosedLiteralStart, incompleteJsxTagStart } = scanStreamingSource(code);
  return stack.length > 0 || incompleteJsxTagStart !== null || unclosedLiteralStart !== null && !/^\/[/*]/.test(code.slice(unclosedLiteralStart));
};
var hasDefaultExportDeclaration = (code) => /(?:^|[\n;}])\s*export\s+default\s+(?:async\s+)?(?:function|class|[A-Za-z_$]|\(|<)/m.test(code) || /(?:^|[\n;}])\s*export\s*\{[^}]*\b(?:as\s+default|default\s*(?:,|}))[^}]*\}/m.test(code);
var maskAmbientBlocks = (scanned) => {
  const matches = [...scanned.matchAll(/\bdeclare\s+(?:namespace|module|global)\b[^{;]*\{/g)];
  if (!matches.length)
    return scanned;
  const chars = scanned.split("");
  for (const match of matches) {
    let depth = 1;
    let end = match.index + match[0].length;
    while (end < scanned.length && depth) {
      if (scanned[end] === "{")
        depth += 1;
      else if (scanned[end] === "}")
        depth -= 1;
      end += 1;
    }
    maskExportScanRange(chars, match.index, end);
  }
  return chars.join("");
};
var REACT_HOOK_NAMES = new Set([
  "useState",
  "useEffect",
  "useRef",
  "useMemo",
  "useCallback",
  "useReducer",
  "useContext",
  "useLayoutEffect",
  "useInsertionEffect",
  "useTransition",
  "useDeferredValue",
  "useId",
  "useImperativeHandle",
  "useDebugValue",
  "useSyncExternalStore",
  "useActionState",
  "useOptimistic",
  "useEffectEvent"
]);
var isUnmaskedImportMatch = (code, maskedCode, match) => {
  const importIndex = (match.index ?? 0) + match[0].indexOf("import");
  return code.slice(importIndex, importIndex + "import".length) === maskedCode.slice(importIndex, importIndex + "import".length);
};
var collectImportedBindings = (code, maskedCode) => {
  const bindings = new Set;
  for (const match of code.matchAll(/(?:^|[;\n])\s*import\s+([\s\S]*?)\s+from\s+["'][^"']*["']/g)) {
    if (!isUnmaskedImportMatch(code, maskedCode, match))
      continue;
    const clause = match[1].trim();
    if (!clause.startsWith("{") && !clause.startsWith("*")) {
      const defaultMatch = /^([A-Za-z_$][\w$]*)/.exec(clause);
      if (defaultMatch)
        bindings.add(defaultMatch[1]);
    }
    const namespaceMatch = /\*\s+as\s+([A-Za-z_$][\w$]*)/.exec(clause);
    if (namespaceMatch)
      bindings.add(namespaceMatch[1]);
    const namedMatch = /\{([\s\S]*?)\}/.exec(clause);
    if (!namedMatch)
      continue;
    for (const raw of namedMatch[1].split(",")) {
      const item = raw.trim().replace(/^type\s+/, "");
      if (!item)
        continue;
      const aliased = /^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)\s*$/.exec(item);
      if (aliased) {
        bindings.add(aliased[1]);
        bindings.add(aliased[2]);
        continue;
      }
      const name = /^([A-Za-z_$][\w$]*)/.exec(item)?.[1];
      if (name)
        bindings.add(name);
    }
  }
  return bindings;
};
var injectMissingReactHookImports = (code, maskedCode) => {
  if (!/\buse[A-Z]/.test(maskedCode))
    return code;
  const bindings = collectImportedBindings(code, maskedCode);
  const missing = new Set;
  for (const match of maskedCode.matchAll(/\b(use[A-Z][\w$]*)\b/g)) {
    const name = match[1];
    if (!REACT_HOOK_NAMES.has(name) || bindings.has(name))
      continue;
    if (maskedCode[(match.index ?? 0) - 1] === ".")
      continue;
    missing.add(name);
  }
  if (missing.size === 0)
    return code;
  const additions = [...missing].join(", ");
  const existing = /(?:^|[;\n])\s*import\s+(?:[A-Za-z_$][\w$]*\s*,\s*)?\{([^}]*)\}\s+from\s+["']react["']/.exec(code);
  if (existing) {
    if (!isUnmaskedImportMatch(code, maskedCode, existing))
      return `import { ${additions} } from "react";
${code}`;
    const inner = existing[1].trim().replace(/,\s*$/, "");
    const merged = inner ? `${inner}, ${additions}` : additions;
    const rewritten = existing[0].replace(/\{[^}]*\}/, `{ ${merged} }`);
    return `${code.slice(0, existing.index)}${rewritten}${code.slice(existing.index + existing[0].length)}`;
  }
  return `import { ${additions} } from "react";
${code}`;
};
var isLikelyJsxTagStart = (code, index) => {
  const next = code[index + 1] ?? "";
  if (!/[A-Za-z/>]/.test(next))
    return false;
  let previous = index - 1;
  while (previous >= 0 && /\s/.test(code[previous]))
    previous -= 1;
  if (previous < 0)
    return true;
  const previousChar = code[previous];
  if ("([{=:?!,&|^~*/%+-;".includes(previousChar))
    return true;
  if (previousChar === ">" && code[previous - 1] === "=")
    return true;
  if (/[)\]}"'`]/.test(previousChar))
    return false;
  if (/[A-Za-z0-9_$]/.test(previousChar)) {
    let word = "";
    for (let cursor = previous;cursor >= 0 && /[A-Za-z0-9_$]/.test(code[cursor]); cursor -= 1)
      word = code[cursor] + word;
    return new Set(["return", "throw", "await", "yield", "case", "default", "else", "typeof", "void", "delete", "new"]).has(word);
  }
  return previousChar !== ">";
};
var isLikelyStatementBlock = (code, index, headerEnd, stack) => {
  if (code[index] !== "{" || isInsideJsxText(stack))
    return false;
  const before = code.slice(0, headerEnd).trimEnd();
  return /\bfunction(?:\s+[\w$]+)?\s*\([^)]*\)$/.test(before) || /\b(?:if|for|while|switch|with)\s*\([^)]*\)$/.test(before) || /\bcatch(?:\s*\([^)]*\))?$/.test(before) || /(?:^|[^\w$])(?:else|try|finally|do)$/.test(before) || before.endsWith("=>");
};
var findCommentEnd = (code, index) => {
  if (code[index] !== "/")
    return null;
  if (code[index + 1] === "/") {
    const end = code.indexOf(`
`, index + 2);
    return end === -1 ? -1 : end + 1;
  }
  if (code[index + 1] === "*") {
    const end = code.indexOf("*/", index + 2);
    return end === -1 ? -1 : end + 2;
  }
  return null;
};
var findJsxTagEnd = (code, start) => {
  const stack = [];
  let quote = null;
  for (let index = start + 1;index < code.length; index += 1) {
    const char = code[index];
    if (quote) {
      if (char === "\\")
        index += 1;
      else if (char === quote)
        quote = null;
      continue;
    }
    if (stack.length > 0 && isLikelyRegexLiteralStart2(code, index)) {
      index = findRegexLiteralEnd(code, index) - 1;
      continue;
    }
    const commentEnd = findCommentEnd(code, index);
    if (commentEnd !== null) {
      if (commentEnd === -1)
        return -1;
      index = commentEnd - 1;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char in BLOCK_FOLLOWERS) {
      stack.push(BLOCK_FOLLOWERS[char]);
      continue;
    }
    if (BLOCK_CLOSERS.has(char)) {
      if (stack.at(-1) === char)
        stack.pop();
      continue;
    }
    if (char === ">" && stack.length === 0)
      return index;
  }
  return -1;
};
var findJsxAttributeExpressionEnd = (code, index) => {
  let depth = 1;
  while (index < code.length) {
    const commentEnd = findCommentEnd(code, index);
    if (commentEnd !== null) {
      index = commentEnd === -1 ? code.length : commentEnd;
      continue;
    }
    if (isLikelyRegexLiteralStart2(code, index)) {
      index = findRegexLiteralEnd(code, index);
      continue;
    }
    if (code[index] === '"' || code[index] === "'") {
      index = findStringLiteralEnd(code, index);
      continue;
    }
    if (code[index] === "`") {
      index = findTemplateLiteralEnd(code, index);
      continue;
    }
    if (code[index] === "{")
      depth += 1;
    else if (code[index] === "}") {
      depth -= 1;
      if (depth === 0)
        return index;
    }
    index += 1;
  }
  return -1;
};
var completeIncompleteJsxTag = (code, start) => {
  if (code[start + 1] === "/")
    return null;
  const tagMatch = /^<\s*([A-Za-z][\w$.-]*)/.exec(code.slice(start));
  if (!tagMatch)
    return null;
  const [matched, tagName] = tagMatch;
  if (start + matched.length >= code.length)
    return null;
  let index = start;
  let tag = "";
  while (index < code.length) {
    const char = code[index];
    const commentEnd = findCommentEnd(code, index);
    if (commentEnd !== null) {
      if (commentEnd === -1) {
        index = code.length;
        continue;
      }
      tag += code.slice(index, commentEnd);
      index = commentEnd;
      continue;
    }
    if (char === "`") {
      tag = tag.replace(/\s*[\w$:-]+\s*=\s*$/, "");
      index = findTemplateLiteralEnd(code, index);
      continue;
    }
    if (char === '"' || char === "'") {
      const end = findStringLiteralEnd(code, index);
      let literal = code.slice(index, end);
      const closed = literal.length > 1 && literal.endsWith(char);
      if (!closed) {
        if ((/\\*$/.exec(literal)?.[0].length ?? 0) % 2)
          literal = literal.slice(0, -1);
        literal += char;
      }
      tag += literal;
      index = end;
      continue;
    }
    if (char === "{") {
      const expressionEnd = findJsxAttributeExpressionEnd(code, index + 1);
      if (expressionEnd === -1) {
        tag = tag.replace(/\s*[\w$:-]+\s*=\s*$/, "");
        index = code.length;
        continue;
      }
      const expression = code.slice(index + 1, expressionEnd);
      const completedExpression = completeIncompleteExpressionPrefix(completePartialTsx(expression), true);
      if (!expression.trim() || !completedExpression.trim() || /^(?:const|let|var)\b/.test(completedExpression.trim())) {
        tag = tag.replace(/\s*[\w$:-]+\s*=\s*$/, "");
        index = expressionEnd + 1;
        continue;
      }
      tag += `{${completedExpression}}`;
      index = expressionEnd + 1;
      continue;
    }
    tag += char;
    index += 1;
    if (char === ">")
      return { tag: VOID_TAGS.has(tagName) ? tag.replace(/\s*\/?\s*>$/, " />") : tag, tagName };
  }
  if (/=\s*$/.test(tag))
    tag = tag.replace(/\s*[\w$:-]+\s*=\s*$/, "");
  else if (!/\s$/.test(tag))
    tag = tag.replace(/\s+[A-Za-z_$][\w$:-]*$/, "");
  if (/\/\/[^\n]*$|\*\/$/.test(tag))
    tag += `
`;
  const completedTag = VOID_TAGS.has(tagName) ? `${tag.replace(/\s*(?<!\*)\/\s*$/, "")} />` : `${tag}>`;
  return { tag: completedTag, tagName };
};
var consumeStringLiteral = (code, index, push) => {
  const quote = code[index];
  push(quote);
  index += 1;
  let closed = false;
  while (index < code.length) {
    const next = code[index];
    if (next === "\\") {
      push(code.slice(index, index + 2));
      index += 2;
      continue;
    }
    push(next);
    index += 1;
    if (next === quote) {
      closed = true;
      break;
    }
  }
  if (!closed)
    push(quote);
  return index;
};
var closeFrame = (frame) => {
  if (frame.type === "jsx")
    return frame.tag ? `</${frame.tag}>` : "</>";
  return frame.closer;
};
var isExpressionEnd = (value) => /(?:<\/[\w$.-]+>|<\/>|\/>|[>`'")\]\w])$/.test(value.trimEnd());
var collectCompletionStackBefore = (code, end) => {
  const stack = [];
  for (let index = 0;index < end; index += 1) {
    const char = code[index];
    if (isInsideJsxText(stack) && !isJsxTextBoundary(char))
      continue;
    if (char === "/" && code[index + 1] === "/") {
      const newlineIndex = code.indexOf(`
`, index + 2);
      index = (newlineIndex === -1 ? end : Math.min(newlineIndex, end)) - 1;
      continue;
    }
    if (char === "/" && code[index + 1] === "*") {
      const closeIndex = code.indexOf("*/", index + 2);
      index = (closeIndex === -1 ? end : Math.min(closeIndex + 2, end)) - 1;
      continue;
    }
    if (isLikelyRegexLiteralStart2(code, index)) {
      index = Math.min(findRegexLiteralEnd(code, index), end) - 1;
      continue;
    }
    if (char === '"' || char === "'") {
      index = Math.min(findStringLiteralEnd(code, index), end) - 1;
      continue;
    }
    if (char === "`") {
      index = Math.min(findTemplateLiteralEnd(code, index), end) - 1;
      continue;
    }
    if (char === "<" && shouldStartJsxTag(code, index, stack)) {
      const closeIndex = findJsxTagEnd(code, index);
      if (closeIndex === -1 || closeIndex >= end)
        break;
      updateJsxStackForTag(stack, code.slice(index, closeIndex + 1));
      index = closeIndex;
      continue;
    }
    if (char in BLOCK_FOLLOWERS)
      stack.push({ type: "block", closer: BLOCK_FOLLOWERS[char], statement: false });
    else if (BLOCK_CLOSERS.has(char)) {
      const frame = stack.at(-1);
      if (frame?.type === "block" && frame.closer === char)
        stack.pop();
    }
  }
  return stack;
};
var endsWithJsxTagHead = (value) => {
  const lastOpen = value.lastIndexOf("<");
  if (lastOpen === -1 || !shouldStartJsxTag(value, lastOpen, collectCompletionStackBefore(value, lastOpen)))
    return false;
  const tail = value.slice(lastOpen);
  return /^<\/?(?:[A-Za-z][\w$.-]*|$)/.test(tail) && findJsxTagEnd(value, lastOpen) === -1;
};
var endsWithCompleteJsxTag = (value) => {
  const trimmed = value.trimEnd();
  const lastOpen = trimmed.lastIndexOf("<");
  return lastOpen !== -1 && shouldStartJsxTag(trimmed, lastOpen, collectCompletionStackBefore(trimmed, lastOpen)) && findJsxTagEnd(trimmed, lastOpen) === trimmed.length - 1;
};
var hasCompleteRegexLiteralEndingAt = (value, endIndex) => {
  for (let index = 0;index <= endIndex; index += 1) {
    if (value[index] !== "/" || !isLikelyRegexLiteralStart2(value, index))
      continue;
    const end = findRegexLiteralEnd(value, index);
    if (end === endIndex + 1)
      return true;
    if (end > index)
      index = end - 1;
  }
  return false;
};
var TRAILING_OPERATOR_WINDOW = 8;
var endsWithPostfixUpdate = (value) => /[\w$)\]](?:\+\+|--)$/.test(value.trimEnd());
var dropTrailingOperator = (value, pattern, preservePostfixUpdate = false) => {
  const trimmed = value.trimEnd();
  const windowStart = Math.max(0, trimmed.length - TRAILING_OPERATOR_WINDOW);
  const match = pattern.exec(trimmed.slice(windowStart));
  if (!match)
    return value;
  const operator = match[1];
  const operatorIndex = trimmed.length - operator.length;
  const before = value.slice(0, operatorIndex).trimEnd();
  if (operator === "=>")
    return `${before} => null`;
  if (preservePostfixUpdate && (operator === "+" || operator === "-") && endsWithPostfixUpdate(value))
    return value;
  if (operator === "/" && before.endsWith("*") && before.lastIndexOf("/*") > before.lastIndexOf("*/"))
    return value;
  if (operator === "/" && hasCompleteRegexLiteralEndingAt(value, operatorIndex))
    return value;
  if (operator === ">" && /\/\s*$/.test(before))
    return value;
  if ((operator === ">" || operator === ">=") && endsWithJsxTagHead(before))
    return value;
  return before;
};
var dropTrailingIncompleteExpressionOperator = (value, preservePostfixUpdate = false) => dropTrailingOperator(value, /\s*(>>>=?|>>=?|<<=?|===|!==|=>|\*\*=|\?\?=|&&=|\|\|=|[+\-*/%&|^]=|\?\?|\?\.|\*\*|[=!<>]=?|&&|\|\||[+\-*/%&|^~]|(?<![.\d])\.)\s*$/s, preservePostfixUpdate);
var maskLiteralSpans = (body) => {
  let out = "";
  let index = 0;
  while (index < body.length) {
    const char = body[index];
    if (char === "/" && body[index + 1] === "/") {
      const end = body.indexOf(`
`, index + 2);
      const stop = end === -1 ? body.length : end;
      out += " ".repeat(stop - index);
      index = stop;
    } else if (char === "/" && body[index + 1] === "*") {
      const end = body.indexOf("*/", index + 2);
      const stop = end === -1 ? body.length : end + 2;
      out += " ".repeat(stop - index);
      index = stop;
    } else if (char === '"' || char === "'") {
      const stop = findStringLiteralEnd(body, index);
      out += " ".repeat(stop - index);
      index = stop;
    } else if (char === "`") {
      const stop = findTemplateLiteralEnd(body, index);
      out += " ".repeat(stop - index);
      index = stop;
    } else if (isLikelyRegexLiteralStart2(body, index)) {
      const stop = findRegexLiteralEnd(body, index);
      out += " ".repeat(stop - index);
      index = stop;
    } else {
      out += char;
      index += 1;
    }
  }
  return out;
};
var neutralizeAngleOperators = (masked) => masked.replace(/=>|<<=?|<=/g, (op) => " ".repeat(op.length));
var hasUnclosedTypeArgument = (body) => {
  const masked = neutralizeAngleOperators(body);
  let depth = 0;
  let firstUnclosed = -1;
  for (let index = 0;index < masked.length; index += 1) {
    const char = masked[index];
    if (char === "<") {
      if (depth === 0)
        firstUnclosed = index;
      depth += 1;
    } else if (char === ">") {
      if (depth > 0)
        depth -= 1;
      if (depth === 0)
        firstUnclosed = -1;
    }
  }
  if (firstUnclosed < 0)
    return false;
  if (!/[\w$)\]]$/.test(masked.slice(0, firstUnclosed).trimEnd()))
    return false;
  let bracketDepth = 0;
  for (let index = firstUnclosed + 1;index < masked.length; index += 1) {
    const char = masked[index];
    if (char === "(" || char === "[" || char === "{")
      bracketDepth += 1;
    else if (char === ")" || char === "]" || char === "}") {
      bracketDepth -= 1;
      if (bracketDepth < 0)
        return false;
    }
  }
  return true;
};
var locateTrailingDeclaration = (value) => {
  if (!/\b(?:const|let|var)\b/.test(value))
    return null;
  const masked = maskIgnoredTextForExportScan(value);
  const re = /(?:^|[{};\n]|=>)\s*(const(?!\s+enum\b)|let|var)\b/g;
  let match;
  let start = -1;
  let kind = "";
  while (match = re.exec(masked)) {
    const declarationStart = match.index + match[0].length - match[1].length;
    let depth = 0;
    let terminated = false;
    for (let index = declarationStart + match[1].length;index < masked.length; index += 1) {
      const char = masked[index];
      if (char === "(" || char === "[" || char === "{")
        depth += 1;
      else if (char === ")" || char === "]" || char === "}") {
        if (depth === 0) {
          terminated = true;
          break;
        }
        depth -= 1;
      } else if (char === ";" && depth === 0) {
        terminated = true;
        break;
      }
    }
    if (!terminated) {
      start = declarationStart;
      kind = match[1];
    }
  }
  return start === -1 ? null : { start, kind, body: value.slice(start + kind.length) };
};
var dropTrailingIncompleteStatement = (value) => {
  const declaration = locateTrailingDeclaration(value);
  if (!declaration)
    return value;
  const { start, kind, body } = declaration;
  let initializerDepth = 0;
  for (const char of maskLiteralSpans(body)) {
    if (char === "(" || char === "[" || char === "{")
      initializerDepth += 1;
    else if (char === ")" || char === "]" || char === "}")
      initializerDepth -= 1;
  }
  const incompleteInitializer = initializerDepth <= 0 && /=\s*$/.test(body);
  const unclosedGenericInitializer = body.includes("=") && hasUnclosedTypeArgument(maskLiteralSpans(body));
  const missingDeclaration = !body.trim() || !body.includes("=") && (kind === "const" || /^[\s,]*(?:\[|\{)/.test(body));
  if (!incompleteInitializer && !missingDeclaration && !unclosedGenericInitializer)
    return value;
  return value.slice(0, start);
};
var completeTrailingIncompleteTernary = (value) => {
  const masked = maskIgnoredTextForExportScan(value);
  if (/(?<!\?)\?(?![.?])[^?;{}]*:\s*$/s.test(masked) && /:\s*$/s.test(value))
    return `${value} null`;
  const match = /(?<!\?)\?(?![.?])(?<tail>[^?:;{}]*)$/s.exec(masked);
  if (!match?.groups)
    return value;
  return value.slice(match.index + 1).trim() ? `${value} : null` : `${value} null : null`;
};
var dropTrailingIncompleteFunctionDeclaration = (value) => {
  const match = /(?:^|[}\n;])\s*((?:export\s+(?:default\s+)?)?(?:async\s+)?function\b\s*\*?\s*[A-Za-z_$]?[\w$]*\s*)$/.exec(value);
  return match ? value.slice(0, match.index + (match[0].length - match[1].length)) : value;
};
var completeIncompleteExpressionPrefix = (value, dropStatement = false, preservePostfixUpdate = false) => completeTrailingIncompleteTernary(dropTrailingIncompleteExpressionOperator(dropStatement ? dropTrailingIncompleteFunctionDeclaration(dropTrailingIncompleteStatement(value)) : value, preservePostfixUpdate));
var fillEmptyReturnExpression = (value) => {
  if (/\breturn\s*$/.test(value))
    return `${value} null`;
  return value.replace(/(\breturn\s*\(\s*)\)$/s, "$1null)");
};
var findMatchingOpener = (text, open, close) => {
  let depth = 0;
  for (let index = text.length - 1;index >= 0; index -= 1) {
    if (text[index] === close)
      depth += 1;
    else if (text[index] === open && --depth === 0)
      return index;
  }
  return -1;
};
var controlStatementMatches = (code) => code.matchAll(/(^|[;{}\n):])(\s*)((?:[A-Za-z_$][\w$]*\s*:\s*)*)(if|for|while|with|try|do)\b/g);
var isCompleteDoWhileStatement = (value, scan = scanStreamingSource(value)) => {
  const masked = maskIgnoredTextForExportScan(value, scan.regexLiteralStarts);
  const isControlStatementContext = createControlStatementContextLookup(scan);
  for (const match of controlStatementMatches(masked)) {
    const start = (match.index ?? 0) + match[1].length;
    if (match[4] !== "do" || !isControlStatementContext(start))
      continue;
    const doStart = skipStatementLabels(masked, start);
    const end = findStatementEnd(masked, doStart);
    if (end !== -1 && !masked.slice(end).trim())
      return true;
  }
  return false;
};
var dropTrailingBareLoopHeader = (value) => {
  if (!value.includes(")") || !/\b(?:for|while)\b/.test(value))
    return value;
  const masked = maskIgnoredTextForExportScan(value).trimEnd();
  if (!masked.endsWith(")"))
    return value;
  const index = findMatchingOpener(masked, "(", ")");
  if (index <= 0)
    return value;
  const head = masked.slice(0, index).trimEnd();
  const match = /\b(for(?:\s+await)?|while)$/.exec(head);
  if (!match)
    return value;
  const before = head.slice(0, match.index);
  if (/[.#]$/.test(before.trimEnd()) || /[$\p{ID_Continue}\u200c\u200d]$|\\u\{[\da-f]+\}$/iu.test(before))
    return value;
  if (match[1] === "while" && isCompleteDoWhileStatement(value))
    return value;
  return value.slice(0, match.index).trimEnd();
};
var completeBlockFrame = (output, frame) => {
  if (frame.statement)
    return { text: `${output}${frame.closer}`, dropped: false };
  const completed = completeIncompleteExpressionPrefix(frame.jsxExpression ? dropTrailingBareLoopHeader(output) : output, true);
  const openerGone = frame.open !== undefined ? completed.length <= frame.open : completed.length < output.length;
  if (openerGone)
    return { text: completed, dropped: true };
  return { text: `${completed}${frame.closer}`, dropped: false };
};
var isCallArgumentParen = (value) => /(?:[\w$)\]]|\?\.)$/.test(value.slice(0, -1).trimEnd());
var completeStatementPrefixFrame = (output, frame) => {
  if (frame.type !== "block")
    return { text: `${output}${closeFrame(frame)}`, dropped: false };
  if (frame.closer === ")") {
    const completed = completeIncompleteExpressionPrefix(output);
    if (frame.open !== undefined && completed.slice(frame.open + 1).trim() === "()")
      return { text: `${completed} => null${frame.closer}`, dropped: false };
    return { text: `${completed.endsWith("(") && !isCallArgumentParen(completed) ? `${completed}null` : completed}${frame.closer}`, dropped: false };
  }
  return completeBlockFrame(output, frame);
};
var closeStackFrames = (output, frames, beforeCloser) => {
  let text = output;
  let dropPoint = Infinity;
  for (const frame of frames) {
    if (frame.type === "block" && frame.open !== undefined && frame.open >= dropPoint)
      continue;
    const result = completeStatementPrefixFrame(text, frame);
    if (beforeCloser && !result.dropped) {
      const closer = closeFrame(frame);
      result.text = beforeCloser(result.text.slice(0, -closer.length), closer);
    }
    if (result.dropped)
      dropPoint = Math.min(dropPoint, result.text.length);
    text = result.text;
  }
  return text;
};
var REGEX_PREFIX_WORDS = new Set(["return", "throw", "case", "delete", "typeof", "void", "new", "in", "of", "await", "yield"]);
var JSX_CLOSING_TAG_START = /^<\/\s*(?:[A-Za-z][\w$.-]*\s*)?>/;
function isLikelyRegexLiteralStart2(code, index) {
  if (code[index] !== "/" || code[index + 1] === "/" || code[index + 1] === "*")
    return false;
  if (code[index - 1] === "<" && JSX_CLOSING_TAG_START.test(code.slice(index - 1)))
    return false;
  let previous = index - 1;
  while (previous >= 0 && /\s/.test(code[previous]))
    previous -= 1;
  if (previous < 0)
    return true;
  const previousChar = code[previous];
  if ("([{=,:;!&|?+-*~^<>".includes(previousChar))
    return true;
  if (!/[A-Za-z_$]/.test(previousChar))
    return false;
  let word = "";
  for (let cursor = previous;cursor >= 0 && /[A-Za-z0-9_$]/.test(code[cursor]); cursor -= 1)
    word = code[cursor] + word;
  return REGEX_PREFIX_WORDS.has(word);
}
function findRegexLiteralEnd(code, index) {
  index += 1;
  let inClass = false;
  while (index < code.length) {
    const next = code[index];
    if (next === "\\") {
      index += 2;
      continue;
    }
    index += 1;
    if (next === "[" && !inClass)
      inClass = true;
    else if (next === "]" && inClass)
      inClass = false;
    else if (next === "/" && !inClass) {
      while (index < code.length) {
        const point = code.codePointAt(index) ?? 0;
        const char = String.fromCodePoint(point);
        if (!/[A-Za-z0-9_$\\]/.test(char) && (point <= 127 || /\s/u.test(char)))
          break;
        index += point > 65535 ? 2 : 1;
      }
      return index;
    }
  }
  return code.length;
}
var consumeRegexLiteral = (code, index, push) => {
  push("/");
  index += 1;
  let inClass = false;
  let closed = false;
  while (index < code.length) {
    const next = code[index];
    if (next === "\\") {
      push(code.slice(index, index + 2));
      index += 2;
      continue;
    }
    push(next);
    index += 1;
    if (next === "[" && !inClass)
      inClass = true;
    else if (next === "]" && inClass)
      inClass = false;
    else if (next === "/" && !inClass) {
      closed = true;
      break;
    }
  }
  while (closed && index < code.length && /[A-Za-z]/.test(code[index])) {
    push(code[index]);
    index += 1;
  }
  if (!closed)
    push("/");
  return index;
};
var isJsxTagHead = (code, index) => {
  const tail = code.slice(index);
  if (tail.startsWith("<>") || tail.startsWith("</>") || tail === "</")
    return true;
  if (tail.startsWith("</"))
    return /^<\/\s*[A-Za-z][\w$.-]*(?:\s*>|>|$)/.test(tail);
  const match = /^<[A-Za-z][\w$.-]*/.exec(tail);
  return match !== null && /^(?:$|[\s/>])/.test(tail.slice(match[0].length));
};
var isGenericTypeParamList = (code, index) => /^<\s*[A-Za-z_$][\w$]*\s*(?:,|extends\b|=)/.test(code.slice(index));
var shouldStartJsxTag = (code, index, stack) => {
  if (isGenericTypeParamList(code, index))
    return false;
  if (stack.at(-1)?.type === "jsx")
    return isJsxTagHead(code, index);
  return isLikelyJsxTagStart(code, index);
};
var isInsideJsxText = (stack) => stack.at(-1)?.type === "jsx";
var consumeTemplateExpression = (code, index, push) => {
  let depth = 1;
  const startIndex = index;
  while (index < code.length && depth > 0) {
    const expressionChar = code[index];
    if (expressionChar === "/" && code[index + 1] === "/") {
      const newlineIndex = code.indexOf(`
`, index + 2);
      const end = newlineIndex === -1 ? code.length : newlineIndex;
      push(code.slice(index, end));
      index = end;
      continue;
    }
    if (expressionChar === "/" && code[index + 1] === "*") {
      const closeIndex = code.indexOf("*/", index + 2);
      if (closeIndex === -1) {
        push(`${code.slice(index)}*/`);
        return code.length;
      }
      push(code.slice(index, closeIndex + 2));
      index = closeIndex + 2;
      continue;
    }
    if (isLikelyRegexLiteralStart2(code, index)) {
      index = consumeRegexLiteral(code, index, push);
      continue;
    }
    if (expressionChar === '"' || expressionChar === "'") {
      index = consumeStringLiteral(code, index, push);
      continue;
    }
    if (expressionChar === "`") {
      index = consumeTemplateLiteral(code, index, push);
      continue;
    }
    push(expressionChar);
    index += 1;
    if (expressionChar === "{")
      depth += 1;
    else if (expressionChar === "}")
      depth -= 1;
  }
  if (depth > 0)
    push((code.slice(startIndex, index).trim() ? "" : "null") + "}".repeat(depth));
  return index;
};
var consumeTemplateLiteral = (code, index, push) => {
  push("`");
  index += 1;
  let closed = false;
  while (index < code.length) {
    const next = code[index];
    if (next === "\\") {
      push(code.slice(index, index + 2));
      index += 2;
      continue;
    }
    if (next === "$" && code[index + 1] === "{") {
      push("${");
      index = consumeTemplateExpression(code, index + 2, push);
      continue;
    }
    push(next);
    index += 1;
    if (next === "`") {
      closed = true;
      break;
    }
  }
  if (!closed)
    push("`");
  return index;
};
var FUNCTION_HEADER = /^(?:export\s+(?:default\s+)?)?(?:async\s+)?function(?:\s*\*)?\s*([A-Za-z_$][\w$]*)?(?:\s*<[\s\S]*>)?\s*\([^)]*\)\s*(?::\s*[\s\S]+)?$/;
var CLASS_HEADER = /^(?:export\s+(?:default\s+)?)?(?:abstract\s+)?class\s+([A-Za-z_$][\w$]*)(?:\s+extends[\s\S]+)?(?:\s+implements[\s\S]+)?$/;
var METHOD_HEADER = /^(?:(?:public|private|protected|static|abstract|async|override|readonly|get|set)\s+)*([A-Za-z_$][\w$]*)(?:\s*<[\s\S]*>)?\s*\([^)]*\)\s*(?::\s*[\s\S]+)?$/;
var COMPONENT_ARROW_HEADER = /^(?:const|let|var)\s+([A-Z][\w$]*)\s*(?::[^=]+)?=\s*(?:async\s*)?(?:<[\s\S]*>\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)(?:\s*:\s*[^=]+)?\s*=>$/;
var hasTopLevelClassBody = (value) => {
  let angleDepth = 0;
  for (const char of maskLiteralSpans(value)) {
    if (char === "<")
      angleDepth += 1;
    else if (char === ">" && angleDepth > 0)
      angleDepth -= 1;
    else if (char === "{" && angleDepth === 0)
      return true;
  }
  return false;
};
var getBlockKind = (code, index, statementStart) => {
  const before = code.slice(statementStart, index).trim();
  if (!before || /^(?:[A-Za-z_$][\w$]*\s*:\s*)+$/.test(before) || before === "static")
    return "block";
  if (FUNCTION_HEADER.test(before))
    return "function";
  if (/^(?:if|for|while|switch|with)\s*\([^)]*\)$/.test(before) || /^catch(?:\s*\([^)]*\))?$/.test(before) || /^(?:else|try|finally|do)$/.test(before))
    return "control";
  if (before.endsWith("=>"))
    return "arrow";
  if (CLASS_HEADER.test(before) && !hasUnclosedTypeArgument(maskLiteralSpans(before)))
    return "class";
  if (METHOD_HEADER.test(before))
    return "method";
  return "other";
};
var findKeywordStart = (code, index, scopeStart, kind) => {
  if (kind !== "function" && kind !== "control")
    return scopeStart;
  const segment = code.slice(scopeStart, index);
  const pattern = kind === "function" ? /(?:^|[;\n{}])\s*((?:export\s+(?:default\s+)?)?(?:async\s+)?function)\b/g : /(?:^|[;\n{}])\s*((?:if|for|while|switch|catch|with|try|finally|do|else))\b/g;
  let start = scopeStart;
  let match;
  while (match = pattern.exec(segment))
    start = scopeStart + match.index + match[0].lastIndexOf(match[1]);
  return start;
};
var canCommitBoundary = (stack) => !stack.some((frame) => frame.type === "block" && (frame.closer !== "}" || !frame.statement));
var LINE_CONTINUING_KEYWORD_OPERATOR = /(?<![.\w$])(?:as|await|delete|in|instanceof|new|satisfies|throw|typeof|void)$/;
var isAsiBoundary = (before, after, leftEndsWithRegexLiteral = false) => {
  const left = before.trimEnd();
  const right = after.trimStart();
  const endsWithContinuingPunctuator = /[=+\-*/%&|^~?!<>.:,([]$/.test(left) && !endsWithPostfixUpdate(left) && !(left.endsWith("/") && leftEndsWithRegexLiteral) && !(left.endsWith(">") && endsWithCompleteJsxTag(left));
  if (!left || !right || endsWithContinuingPunctuator || right.startsWith(".") || LINE_CONTINUING_KEYWORD_OPERATOR.test(left))
    return false;
  if (FUNCTION_HEADER.test(left) || /(?:^|\n)\s*(?:export\s+(?:default\s+)?)?(?:abstract\s+)?class\b/.test(left) && !hasTopLevelClassBody(left))
    return false;
  return /^(?:const|let|var|return|throw|if|else|for|while|switch|try|catch|finally|do|function|class|import|export|type)\b|^[A-Za-z_$][\w$]*(?:\s*(?:[=(]|$))/.test(right);
};
var isClosedQuotedLiteral = (code, start, end, quote) => end > start + 1 && code[end - 1] === quote && (code.slice(start, end - 1).match(/\\+$/)?.[0].length ?? 0) % 2 === 0;
var findRegexLiteralClosingSlash = (code, start, end) => {
  let inClass = false;
  for (let index = start + 1;index < end; index += 1) {
    const char = code[index];
    if (/\r|\n|\u2028|\u2029/.test(char))
      return -1;
    if (char === "\\") {
      if (/\r|\n|\u2028|\u2029/.test(code[index + 1] ?? ""))
        return -1;
      index += 1;
    } else if (char === "[" && !inClass)
      inClass = true;
    else if (char === "]" && inClass)
      inClass = false;
    else if (char === "/" && !inClass)
      return index;
  }
  return -1;
};
var hasValidRegexLiteral = (code, start, end) => {
  const closingSlash = findRegexLiteralClosingSlash(code, start, end);
  if (closingSlash === -1)
    return false;
  const flags = code.slice(closingSlash + 1, end);
  return /^[dgimsuvy]*$/.test(flags) && new Set(flags).size === flags.length && !(flags.includes("u") && flags.includes("v"));
};
var isOnlyJsTrivia = (code, start, end) => {
  while (start < end) {
    if (/\s/.test(code[start]))
      start += 1;
    else if (code[start] === "/" && code[start + 1] === "/") {
      const newline = code.indexOf(`
`, start + 2);
      start = newline === -1 || newline >= end ? end : newline + 1;
    } else if (code[start] === "/" && code[start + 1] === "*") {
      const close = code.indexOf("*/", start + 2);
      if (close === -1 || close + 2 > end)
        return false;
      start = close + 2;
    } else
      return false;
  }
  return true;
};
var isTrailingClosedRegexLiteral = (code, end, start) => {
  if (start === null || start === undefined || start >= end)
    return false;
  const regexEnd = findRegexLiteralEnd(code, start);
  return regexEnd <= end && hasValidRegexLiteral(code, start, regexEnd) && isOnlyJsTrivia(code, regexEnd, end);
};
var findLastRegexLiteralStart = (starts, end) => {
  let last;
  for (const start of starts) {
    if (start >= end)
      break;
    last = start;
  }
  return last;
};
var STATEMENT_BLOCK_KINDS = new Set(["block", "class", "control", "function"]);
var scanStreamingSource = (code) => {
  const stack = [];
  const closedBlocks = [];
  const scopes = [{ statementStart: 0 }];
  const regexLiteralStarts = new Set;
  let unclosedLiteralStart = null;
  let unclosedLiteralStatementStart = null;
  let incompleteJsxTagStart = null;
  let statementRegexBoundary = false;
  let lastRegexLiteralStart = null;
  let lastSignificantEnd = 0;
  let index = 0;
  const currentStatementStart = () => scopes.at(-1)?.statementStart ?? 0;
  const markUnclosedLiteral = () => {
    unclosedLiteralStart = index;
    unclosedLiteralStatementStart = currentStatementStart();
  };
  const markDisposableComment = () => {
    const statementStart = currentStatementStart();
    const statement = code.slice(statementStart, index);
    unclosedLiteralStart = index;
    unclosedLiteralStatementStart = isTrailingClosedRegexLiteral(code, index, lastRegexLiteralStart) || Boolean(statement.trim()) && hasSafeExpressionTail(statement) ? index : statementStart;
  };
  while (index < code.length) {
    const insideJsxText = isInsideJsxText(stack);
    const char = code[index];
    if (insideJsxText && !isJsxTextBoundary(char)) {
      if (!/\s/.test(char)) {
        statementRegexBoundary = false;
        lastSignificantEnd = index + 1;
      }
      index += 1;
      continue;
    }
    if (char === "/" && code[index + 1] === "/") {
      const newlineIndex = code.indexOf(`
`, index + 2);
      if (newlineIndex === -1) {
        markDisposableComment();
        break;
      }
      const scope = scopes.at(-1);
      const boundaryEnd = Math.max(scope?.statementStart ?? 0, lastSignificantEnd);
      if (scope && canCommitBoundary(stack) && isAsiBoundary(code.slice(scope.statementStart, boundaryEnd), code.slice(newlineIndex + 1), isTrailingClosedRegexLiteral(code, boundaryEnd, lastRegexLiteralStart)))
        scope.statementStart = newlineIndex + 1;
      index = newlineIndex + 1;
      continue;
    }
    if (char === "/" && code[index + 1] === "*") {
      const closeIndex = code.indexOf("*/", index + 2);
      if (closeIndex === -1) {
        markDisposableComment();
        break;
      }
      index = closeIndex + 2;
      continue;
    }
    if (statementRegexBoundary && char === "/" || isLikelyRegexLiteralStart2(code, index)) {
      regexLiteralStarts.add(index);
      lastRegexLiteralStart = index;
      statementRegexBoundary = false;
      const end = findRegexLiteralEnd(code, index);
      if (!hasValidRegexLiteral(code, index, end)) {
        markUnclosedLiteral();
        break;
      }
      lastSignificantEnd = end;
      index = end;
      continue;
    }
    if (char === '"' || char === "'") {
      statementRegexBoundary = false;
      const end = findStringLiteralEnd(code, index);
      if (!isClosedQuotedLiteral(code, index, end, char)) {
        markUnclosedLiteral();
        break;
      }
      lastSignificantEnd = end;
      index = end;
      continue;
    }
    if (char === "`") {
      statementRegexBoundary = false;
      const literal = scanTemplateLiteralEnd(code, index);
      if (!literal.closed) {
        markUnclosedLiteral();
        break;
      }
      lastSignificantEnd = literal.end;
      index = literal.end;
      continue;
    }
    if (char === "<" && shouldStartJsxTag(code, index, stack)) {
      statementRegexBoundary = false;
      const closeIndex = findJsxTagEnd(code, index);
      if (closeIndex === -1) {
        incompleteJsxTagStart = index;
        break;
      }
      updateJsxStackForTag(stack, code.slice(index, closeIndex + 1), index);
      lastSignificantEnd = closeIndex + 1;
      index = closeIndex + 1;
      continue;
    }
    if (char in BLOCK_FOLLOWERS) {
      statementRegexBoundary = false;
      const inheritedStart = currentStatementStart();
      const jsxExpression = char === "{" && insideJsxText;
      const headerEnd = lastSignificantEnd;
      const kind = jsxExpression ? undefined : getBlockKind(code, headerEnd, inheritedStart);
      const statement = !jsxExpression && kind !== "other";
      const statementStart = statement ? findKeywordStart(code, headerEnd, inheritedStart, kind ?? "other") : inheritedStart;
      stack.push({ type: "block", closer: BLOCK_FOLLOWERS[char], statement, open: index, headerEnd, jsxExpression, statementStart, kind });
      if (statement && char === "{")
        scopes.push({ statementStart: index + 1 });
      lastSignificantEnd = index + 1;
      index += 1;
      continue;
    }
    if (BLOCK_CLOSERS.has(char)) {
      const frame = stack.at(-1);
      let closesStatementBlock = false;
      if (frame?.type === "block" && frame.closer === char) {
        stack.pop();
        frame.close = index;
        closedBlocks.push(frame);
        if (frame.statement && char === "}") {
          closesStatementBlock = STATEMENT_BLOCK_KINDS.has(frame.kind ?? "other");
          scopes.pop();
          const parent = scopes.at(-1);
          if (parent)
            parent.statementStart = index + 1;
        }
      }
      statementRegexBoundary = closesStatementBlock;
      lastSignificantEnd = index + 1;
      index += 1;
      continue;
    }
    if (char === ";" && canCommitBoundary(stack)) {
      const scope = scopes.at(-1);
      if (scope)
        scope.statementStart = index + 1;
    }
    if (char === `
` && canCommitBoundary(stack)) {
      const scope = scopes.at(-1);
      const boundaryEnd = Math.max(scope?.statementStart ?? 0, lastSignificantEnd);
      if (scope && isAsiBoundary(code.slice(scope.statementStart, boundaryEnd), code.slice(index + 1), isTrailingClosedRegexLiteral(code, boundaryEnd, lastRegexLiteralStart)))
        scope.statementStart = index + 1;
    }
    if (!/\s/.test(char)) {
      statementRegexBoundary = false;
      lastSignificantEnd = index + 1;
    }
    index += 1;
  }
  return { stack, closedBlocks, scopes, regexLiteralStarts, lastSignificantEnd, unclosedLiteralStart, unclosedLiteralStatementStart, incompleteJsxTagStart };
};
var getFrameHeader = (code, frame) => code.slice(frame.statementStart ?? 0, frame.headerEnd ?? frame.open ?? 0).trim();
var isComponentFunctionFrame = (code, frame) => /^[A-Z]/.test(FUNCTION_HEADER.exec(getFrameHeader(code, frame))?.[1] ?? "");
var isFunctionDeclarationFrame = (code, frame) => FUNCTION_HEADER.test(getFrameHeader(code, frame));
var isComponentClassFrame = (code, frame) => /^[A-Z]/.test(CLASS_HEADER.exec(getFrameHeader(code, frame))?.[1] ?? "");
var isRenderMethodFrame = (code, frame) => METHOD_HEADER.exec(getFrameHeader(code, frame))?.[1] === "render";
var isComponentArrowPrefix = (code, end) => {
  const before = code.slice(0, end).trimEnd().replace(/\(\s*$/, "").trimEnd();
  const match = /(?:^|[;}\n])\s*((?:const|let|var)\s+[A-Z][\s\S]*=>)\s*$/.exec(before);
  return Boolean(match && COMPONENT_ARROW_HEADER.test(match[1]));
};
var isComponentArrowFrame = (code, frame) => COMPONENT_ARROW_HEADER.test(getFrameHeader(code, frame));
var isCompleteJsxTail = (code, scan) => {
  const trimmed = code.trimEnd();
  if (!/(?:\/>|<\/[A-Za-z][\w$.-]*>)\s*;?\s*$/.test(trimmed))
    return false;
  const scopeStart = scan.scopes.at(-1)?.statementStart ?? 0;
  const tail = trimmed.slice(scopeStart).trim();
  if (/^(?:return\s*\(?[\s\S]*<|(?:const|let|var)\s+[A-Z][\w$]*\s*(?::[^=]+)?=[\s\S]*=>\s*\(?[\s\S]*<|<)/.test(tail))
    return true;
  const shellFrame = scan.stack.findLast((frame) => frame.type === "block" && (frame.kind === "function" || frame.kind === "arrow" || frame.kind === "method"));
  return shellFrame?.open !== undefined && /\breturn\s*\(?[\s\S]*</.test(trimmed.slice(shellFrame.open + 1));
};
var hasCompletedRenderMethodTail = (code, scan) => {
  const frame = scan.closedBlocks.findLast((candidate) => candidate.kind === "method" && isRenderMethodFrame(code, candidate));
  if (frame?.open === undefined || frame.close === undefined || code.slice(frame.close + 1).trim())
    return false;
  return /\breturn\s*\(?[\s\S]*<(?:[A-Za-z]|>)/.test(code.slice(frame.open + 1, frame.close));
};
var isAllowedJsxShellFrame = (code, frame, componentArrow) => {
  if (frame.jsxExpression || frame.kind === "control")
    return false;
  if (frame.kind === "function")
    return isComponentFunctionFrame(code, frame);
  if (frame.kind === "arrow")
    return componentArrow && isComponentArrowFrame(code, frame);
  if (frame.kind === "class")
    return isComponentClassFrame(code, frame);
  if (frame.kind === "method")
    return isRenderMethodFrame(code, frame);
  if (frame.statement)
    return false;
  const context = getFrameHeader(code, frame).trimEnd();
  return /(?:\breturn\s*|=>\s*)\(?$/.test(context);
};
var isJsxShellPreview = (code, scan) => {
  const jsxFrame = scan.stack.find((frame) => frame.type === "jsx");
  if (scan.unclosedLiteralStart !== null)
    return false;
  if (scan.stack.some((frame) => frame.type === "block" && frame.jsxExpression))
    return false;
  const allFramesAllowed = (componentArrow) => scan.stack.every((frame) => frame.type !== "block" || isAllowedJsxShellFrame(code, frame, componentArrow));
  const rootReturnBefore = (end) => {
    const before = code.slice(0, end);
    return /\breturn\s*\(?\s*$/.test(before.slice(Math.max(0, before.lastIndexOf(";"), before.lastIndexOf("{"))));
  };
  const arrowFrameActive = scan.stack.some((frame) => frame.type === "block" && frame.kind === "arrow" && isComponentArrowFrame(code, frame));
  if (!jsxFrame) {
    if (scan.incompleteJsxTagStart === null) {
      const componentArrow = isComponentArrowPrefix(code, code.length) || arrowFrameActive;
      return (isCompleteJsxTail(code, scan) || hasCompletedRenderMethodTail(code, scan)) && allFramesAllowed(componentArrow);
    }
    const jsxStart = scan.incompleteJsxTagStart;
    const incompleteComponentArrow = isComponentArrowPrefix(code, jsxStart);
    if (!rootReturnBefore(jsxStart) && !incompleteComponentArrow && !/^\s*</.test(code))
      return false;
    return allFramesAllowed(incompleteComponentArrow);
  }
  const jsxStart = jsxFrame.open ?? code.length;
  const componentArrow = isComponentArrowPrefix(code, jsxStart) || arrowFrameActive;
  if (!rootReturnBefore(jsxStart) && !componentArrow && !/^\s*</.test(code))
    return false;
  return allFramesAllowed(componentArrow);
};
var hasIncompleteControlTail = (tail) => {
  const trimmed = tail.trim();
  if (/^(?:if|for|while|switch|catch|with)\b[\s\S]*\)\s*$/.test(trimmed))
    return true;
  if (/^(?:else|finally)\s*$/.test(trimmed))
    return true;
  if (/^(?:if|for|while)\b[\s\S]*\)\s+[^;{][\s\S]*$/.test(trimmed) && !/[;} ]$/.test(trimmed))
    return true;
  if (/^try\b[\s\S]*\}\s*$/.test(trimmed) && !/\}\s*(?:catch|finally)\b/.test(trimmed))
    return true;
  if (/^do\b[\s\S]*\}\s*$/.test(trimmed) && !/\}\s*while\b/.test(trimmed))
    return true;
  return false;
};
var isTypedParameterList = (initializer) => {
  const match = /^(?:async\s+)?(?:<[\s\S]*>\s*)?\(([\s\S]*)\)$/.exec(initializer);
  if (!match || !match[1].includes(":"))
    return false;
  const parameters = maskLiteralSpans(match[1]);
  let segmentStart = 0;
  let parenDepth = 0;
  let bracketDepth = 0;
  let braceDepth = 0;
  const isBinding = (segment) => /^(?:\.\.\.)?[A-Za-z_$][\w$]*\??$/.test(segment.trim()) || /^(?:\{[\s\S]*\}|\[[\s\S]*\])$/.test(segment.trim());
  for (let index = 0;index < parameters.length; index += 1) {
    const char = parameters[index];
    if (char === "(")
      parenDepth += 1;
    else if (char === ")")
      parenDepth -= 1;
    else if (char === "[")
      bracketDepth += 1;
    else if (char === "]")
      bracketDepth -= 1;
    else if (char === "{")
      braceDepth += 1;
    else if (char === "}")
      braceDepth -= 1;
    else if (char === "," && parenDepth === 0 && bracketDepth === 0 && braceDepth === 0)
      segmentStart = index + 1;
    else if (char === ":" && parenDepth === 0 && bracketDepth === 0 && braceDepth === 0)
      return isBinding(parameters.slice(segmentStart, index));
  }
  return false;
};
var hasUnsafeStreamingTypeArgument = (code) => {
  const masked = maskIgnoredTextForExportScan(code);
  if (/(?:^|=)\s*<\s*[A-Za-z_$][\w$]*\s*(?:,|extends\b|=)[^>]*$/.test(neutralizeAngleOperators(masked)))
    return true;
  if (!hasUnclosedTypeArgument(masked))
    return false;
  const lastOpen = masked.lastIndexOf("<");
  if (lastOpen > 0 && /\s/.test(masked[lastOpen - 1] ?? "") && /^\s*(?:\[|\(|\{)/.test(masked.slice(lastOpen + 1)))
    return false;
  return true;
};
var hasSafeExpressionTail = (tail) => {
  const trimmed = tail.trim();
  if (!trimmed)
    return true;
  if (/^(?:[A-Za-z_$][\w$]*\s*:\s*)+$/.test(trimmed))
    return false;
  if (hasIncompleteControlTail(trimmed) || dropTrailingIncompleteExpressionOperator(trimmed) !== trimmed)
    return false;
  if (completeTrailingIncompleteTernary(trimmed) !== trimmed)
    return false;
  if (dropTrailingIncompleteFunctionDeclaration(trimmed) !== trimmed)
    return false;
  const lastJsxTagEnd = trimmed.lastIndexOf(">");
  const tailAfterJsx = lastJsxTagEnd >= 0 && endsWithCompleteJsxTag(trimmed.slice(0, lastJsxTagEnd + 1)) ? trimmed.slice(lastJsxTagEnd + 1).trimStart() : trimmed;
  if (tailAfterJsx && hasUnsafeStreamingTypeArgument(tailAfterJsx))
    return false;
  if (/^import\b/.test(trimmed) && !/^import\s+(?:["'][\s\S]*["']|[\s\S]+\s+from\s+["'][\s\S]*["'])\s*;?$/.test(trimmed))
    return false;
  if (/^export\s+(?:d(?:e(?:f(?:a(?:u(?:l(?:t)?)?)?)?)?)?)?\s*$/.test(trimmed) || /^export\s+default\s+[A-Za-z_$][\w$]*$/.test(trimmed))
    return false;
  if (/^(?:export\s+)?(?:default\s+)?(?:abstract\s+)?class(?:\s+[A-Za-z_$][\w$]*)?\s*$/.test(trimmed))
    return false;
  if (/^(?:export\s+(?:default\s+)?)?(?:abstract\s+)?class\b/.test(trimmed) && !hasTopLevelClassBody(trimmed))
    return false;
  if (FUNCTION_HEADER.test(trimmed) || /^(?:export\s+(?:default\s+)?)?(?:async\s+)?function\b[\s\S]*\)\s*:\s*$/.test(trimmed))
    return false;
  if (/^(?:export\s+)?type\b/.test(trimmed) && !/;\s*$/.test(trimmed))
    return false;
  if (/^(?:const|let|var)\b/.test(trimmed)) {
    const initializer = /\b(?:const|let|var)\b[\s\S]*?=\s*([\s\S]*)$/.exec(trimmed)?.[1]?.trim() ?? "";
    if (!initializer || /^(?:async\s+)?function\b[\s\S]*\)\s*$/.test(initializer) || /^class(?:\s+[A-Za-z_$][\w$]*)?\s*$/.test(initializer) || /^\(\s*\)$/.test(initializer) || isTypedParameterList(initializer) || /[.?]$/.test(initializer) || !/[)\]}"'`]$/.test(initializer))
      return false;
  }
  if (/^(?:return|throw|yield|await)\b[\s\S]*$/.test(trimmed)) {
    const expression = trimmed.replace(/^(?:return|throw|yield|await)\s+/, "").trim();
    if (!/[)\]}"'`]$/.test(expression))
      return false;
  }
  if (/^[A-Za-z_$][\w$]*$/.test(trimmed))
    return false;
  if (/(?<![\w$])(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*=\s*[A-Za-z_$][\w$]*$/.test(trimmed))
    return false;
  if (!/(?:null|true|false)$/.test(trimmed) && /[A-Za-z_$][\w$]*$/.test(trimmed))
    return false;
  if (/^(?:[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*|\[[^\]]+\])*)\s*=/.test(trimmed))
    return false;
  if (/[A-Za-z0-9_$]$/.test(trimmed) && !/[)\]}"'`]$/.test(trimmed))
    return false;
  return true;
};
var findTrailingUnsafeStatementStart = (code, scan) => {
  const start = scan.scopes.at(-1)?.statementStart ?? 0;
  const tail = code.slice(start, Math.max(start, scan.lastSignificantEnd));
  if (isTrailingClosedRegexLiteral(code, code.length, findLastRegexLiteralStart(scan.regexLiteralStarts, code.length)))
    return code.length;
  if (/^\s*while\s*\([\s\S]*\)\s*$/.test(tail) && isCompleteDoWhileStatement(code, scan))
    return code.length;
  return hasSafeExpressionTail(tail) ? code.length : start;
};
var skipMaskedWhitespace = (code, index) => {
  while (index < code.length && /\s/.test(code[index]))
    index += 1;
  return index;
};
var findBalancedDelimiterEnd = (code, index, open, close) => {
  if (code[index] !== open)
    return -1;
  let depth = 0;
  for (;index < code.length; index += 1) {
    if (code[index] === open)
      depth += 1;
    else if (code[index] === close && --depth === 0)
      return index + 1;
  }
  return -1;
};
var hasKeywordAt = (code, index, keyword) => code.slice(index, index + keyword.length) === keyword && !/[\w$]/.test(code[index + keyword.length] ?? "");
var isTrailingKeywordPrefix = (code, index, keywords) => {
  const tail = code.slice(index).trim();
  return !tail || keywords.some((keyword) => tail.length < keyword.length && keyword.startsWith(tail));
};
var findRequiredBlockEnd = (code, index) => {
  index = skipMaskedWhitespace(code, index);
  return code[index] === "{" ? findBalancedDelimiterEnd(code, index, "{", "}") : -1;
};
var findSimpleStatementEnd = (code, index) => {
  index = skipMaskedWhitespace(code, index);
  if (code[index] === "{")
    return findBalancedDelimiterEnd(code, index, "{", "}");
  const start = index;
  const stack = [];
  for (;index < code.length; index += 1) {
    const char = code[index];
    if (char in BLOCK_FOLLOWERS)
      stack.push(BLOCK_FOLLOWERS[char]);
    else if (BLOCK_CLOSERS.has(char)) {
      if (stack.at(-1) === char)
        stack.pop();
      else if (stack.length === 0)
        return index;
    } else if (char === `
` && stack.length === 0 && isAsiBoundary(code.slice(start, index), code.slice(index + 1)))
      return index + 1;
    else if (char === ";" && stack.length === 0)
      return index + 1;
  }
  return -1;
};
var skipStatementLabels = (code, index) => {
  index = skipMaskedWhitespace(code, index);
  let label;
  while ((label = /^([A-Za-z_$][\w$]*)\s*:\s*/.exec(code.slice(index))) && label[1] !== "case" && label[1] !== "default")
    index += label[0].length;
  return index;
};
function findIfStatementEnd(code, index) {
  const conditionEnd = findBalancedDelimiterEnd(code, skipMaskedWhitespace(code, index + "if".length), "(", ")");
  if (conditionEnd === -1)
    return -1;
  const consequentEnd = findStatementEnd(code, conditionEnd);
  if (consequentEnd === -1)
    return -1;
  const cursor = skipMaskedWhitespace(code, consequentEnd);
  if (isTrailingKeywordPrefix(code, cursor, ["else"]))
    return -1;
  return hasKeywordAt(code, cursor, "else") ? findStatementEnd(code, cursor + "else".length) : consequentEnd;
}
function findTryStatementEnd(code, index) {
  let cursor = findRequiredBlockEnd(code, index + "try".length);
  if (cursor === -1)
    return -1;
  cursor = skipMaskedWhitespace(code, cursor);
  if (isTrailingKeywordPrefix(code, cursor, ["catch", "finally"]))
    return -1;
  if (hasKeywordAt(code, cursor, "catch")) {
    cursor = skipMaskedWhitespace(code, cursor + "catch".length);
    if (code[cursor] === "(") {
      cursor = findBalancedDelimiterEnd(code, cursor, "(", ")");
      if (cursor === -1)
        return -1;
    }
    const catchEnd = findRequiredBlockEnd(code, cursor);
    if (catchEnd === -1)
      return -1;
    cursor = skipMaskedWhitespace(code, catchEnd);
    const tail = code.slice(cursor).trim();
    if (tail && tail.length < "finally".length && "finally".startsWith(tail))
      return -1;
    if (!hasKeywordAt(code, cursor, "finally"))
      return catchEnd;
    cursor += "finally".length;
  } else if (hasKeywordAt(code, cursor, "finally"))
    cursor += "finally".length;
  else
    return -1;
  return findRequiredBlockEnd(code, cursor);
}
function findDoStatementEnd(code, index) {
  const bodyEnd = findStatementEnd(code, index + "do".length);
  if (bodyEnd === -1)
    return -1;
  let cursor = skipMaskedWhitespace(code, bodyEnd);
  if (!hasKeywordAt(code, cursor, "while"))
    return -1;
  cursor = skipMaskedWhitespace(code, cursor + "while".length);
  const conditionEnd = findBalancedDelimiterEnd(code, cursor, "(", ")");
  if (conditionEnd === -1)
    return -1;
  cursor = skipMaskedWhitespace(code, conditionEnd);
  return code[cursor] === ";" ? cursor + 1 : conditionEnd;
}
function findHeaderBodyStatementEnd(code, index, keyword) {
  let cursor = skipMaskedWhitespace(code, index + keyword.length);
  if (keyword === "for" && hasKeywordAt(code, cursor, "await"))
    cursor = skipMaskedWhitespace(code, cursor + "await".length);
  const conditionEnd = findBalancedDelimiterEnd(code, cursor, "(", ")");
  return conditionEnd === -1 ? -1 : findStatementEnd(code, conditionEnd);
}
function findSwitchStatementEnd(code, index) {
  const conditionEnd = findBalancedDelimiterEnd(code, skipMaskedWhitespace(code, index + "switch".length), "(", ")");
  return conditionEnd === -1 ? -1 : findRequiredBlockEnd(code, conditionEnd);
}
function findStatementEnd(code, index) {
  index = skipStatementLabels(code, index);
  if (hasKeywordAt(code, index, "if"))
    return findIfStatementEnd(code, index);
  if (hasKeywordAt(code, index, "try"))
    return findTryStatementEnd(code, index);
  if (hasKeywordAt(code, index, "do"))
    return findDoStatementEnd(code, index);
  if (hasKeywordAt(code, index, "switch"))
    return findSwitchStatementEnd(code, index);
  for (const keyword of ["for", "while", "with"])
    if (hasKeywordAt(code, index, keyword))
      return findHeaderBodyStatementEnd(code, index, keyword);
  return findSimpleStatementEnd(code, index);
}
var createControlStatementContextLookup = (scan) => {
  const frames = [...scan.closedBlocks, ...scan.stack].filter((frame) => frame.type === "block" && frame.closer === "}" && frame.open !== undefined).toSorted((left, right) => left.open - right.open);
  const active = [];
  let frameIndex = 0;
  return (index) => {
    while (frameIndex < frames.length && frames[frameIndex].open < index) {
      const frame = frames[frameIndex++];
      while (active.length && (active.at(-1)?.close ?? Number.POSITIVE_INFINITY) <= frame.open)
        active.pop();
      active.push(frame);
    }
    while (active.length && (active.at(-1)?.close ?? Number.POSITIVE_INFINITY) <= index)
      active.pop();
    const container = active.at(-1);
    return !container || container.statement && container.kind !== "class" && !container.jsxExpression;
  };
};
var findPendingContinuationStart = (code, scan) => {
  const masked = maskIgnoredTextForExportScan(code, scan.regexLiteralStarts);
  const isControlStatementContext = createControlStatementContextLookup(scan);
  let coveredUntil = -1;
  for (const match of controlStatementMatches(masked)) {
    const start = (match.index ?? 0) + match[1].length;
    if (start < coveredUntil || !isControlStatementContext(start))
      continue;
    const end = findStatementEnd(masked, start);
    if (end === -1)
      return start;
    coveredUntil = end;
  }
  return code.length;
};
var trimToCommittedPrefix = (code) => {
  let scan = scanStreamingSource(code);
  const jsxExpression = scan.stack.find((frame) => frame.type === "block" && frame.jsxExpression === true);
  if (jsxExpression) {
    code = code.slice(0, jsxExpression.open ?? code.length);
    scan = scanStreamingSource(code);
  }
  let cut = code.length;
  if (scan.unclosedLiteralStart !== null)
    cut = Math.min(cut, scan.unclosedLiteralStatementStart ?? scan.unclosedLiteralStart);
  const safeJsxShell = isJsxShellPreview(code, scan);
  const componentArrow = safeJsxShell && (isComponentArrowPrefix(code, code.length) || scan.stack.some((frame) => frame.type === "block" && frame.kind === "arrow" && isComponentArrowFrame(code, frame)));
  for (const frame of scan.stack) {
    if (frame.type !== "block" || frame.jsxExpression)
      continue;
    if (safeJsxShell && isAllowedJsxShellFrame(code, frame, componentArrow))
      continue;
    if (frame.kind === "function" && isFunctionDeclarationFrame(code, frame))
      continue;
    cut = Math.min(cut, frame.statementStart ?? frame.open ?? code.length);
  }
  cut = Math.min(cut, findPendingContinuationStart(code, scan));
  if (scan.incompleteJsxTagStart !== null && !safeJsxShell)
    cut = Math.min(cut, scan.scopes.at(-1)?.statementStart ?? scan.incompleteJsxTagStart);
  if (cut === code.length && !safeJsxShell && scan.incompleteJsxTagStart === null)
    cut = findTrailingUnsafeStatementStart(code, scan);
  return { code: code.slice(0, cut), regexLiteralStarts: scan.regexLiteralStarts };
};
function completePartialTsx(code, options = {}) {
  let regexLiteralStarts;
  if (options.mode === "streaming") {
    const committed = trimToCommittedPrefix(code);
    code = committed.code;
    regexLiteralStarts = committed.regexLiteralStarts;
  }
  let output = "";
  let pendingTrivia = "";
  const finish = (text, suffix = "") => {
    const trivia = pendingTrivia;
    pendingTrivia = "";
    return `${text}${trivia}${suffix}`;
  };
  const stack = [];
  let index = 0;
  let lastSignificantEnd = 0;
  const push = (value) => {
    output += value;
  };
  while (index < code.length) {
    const char = code[index];
    if (isInsideJsxText(stack) && !isJsxTextBoundary(char)) {
      push(char);
      if (!/\s/.test(char))
        lastSignificantEnd = index + 1;
      index += 1;
      continue;
    }
    if (char === "/" && code[index + 1] === "/") {
      const newlineIndex = code.indexOf(`
`, index + 2);
      const end = newlineIndex === -1 ? code.length : newlineIndex;
      if (newlineIndex === -1 && stack.length)
        pendingTrivia = `${code.slice(index, end)}
`;
      else
        push(code.slice(index, end));
      index = end;
      continue;
    }
    if (char === "/" && code[index + 1] === "*") {
      const closeIndex = code.indexOf("*/", index + 2);
      if (closeIndex === -1) {
        push(`${code.slice(index)}*/`);
        index = code.length;
        continue;
      }
      push(code.slice(index, closeIndex + 2));
      index = closeIndex + 2;
      continue;
    }
    const headerEnd = lastSignificantEnd;
    if (!/\s/.test(char))
      lastSignificantEnd = index + 1;
    if (regexLiteralStarts?.has(index) || isLikelyRegexLiteralStart2(code, index)) {
      index = consumeRegexLiteral(code, index, push);
      lastSignificantEnd = index;
      continue;
    }
    if (char === '"' || char === "'") {
      index = consumeStringLiteral(code, index, push);
      lastSignificantEnd = index;
      continue;
    }
    if (char === "`") {
      index = consumeTemplateLiteral(code, index, push);
      lastSignificantEnd = index;
      continue;
    }
    if (char === "<" && isInsideJsxText(stack) && !shouldStartJsxTag(code, index, stack) && index < code.length - 1) {
      push("&lt;");
      index += 1;
      continue;
    }
    if (char === "<" && !shouldStartJsxTag(code, index, stack) && index === code.length - 1) {
      const frame = stack.at(-1);
      if (frame?.type === "block" && frame.closer === "}" && !frame.statement)
        output = output.trimEnd();
      break;
    }
    if (char === "<" && shouldStartJsxTag(code, index, stack)) {
      const closeIndex = findJsxTagEnd(code, index);
      if (closeIndex === -1) {
        const completedTag = completeIncompleteJsxTag(code, index);
        if (completedTag === null) {
          break;
        }
        push(completedTag.tag);
        if (!completedTag.tag.trimEnd().endsWith("/>") && !VOID_TAGS.has(completedTag.tagName))
          stack.push({ type: "jsx", tag: completedTag.tagName });
        break;
      }
      const tag = code.slice(index, closeIndex + 1);
      const match = /^<\/?\s*([A-Za-z][\w$.-]*)/.exec(tag);
      const tagName = match?.[1] ?? (tag === "<>" || tag === "</>" ? "" : null);
      if (!(tagName && VOID_TAGS.has(tagName) && tag.startsWith("</")))
        push(tagName && VOID_TAGS.has(tagName) && !tag.endsWith("/>") ? tag.replace(/\s*\/?\s*>$/, " />") : tag);
      index = closeIndex + 1;
      lastSignificantEnd = index;
      updateJsxStackForTag(stack, tag);
      continue;
    }
    if (char in BLOCK_FOLLOWERS) {
      stack.push({ type: "block", closer: BLOCK_FOLLOWERS[char], statement: isLikelyStatementBlock(code, index, headerEnd, stack), open: output.length, jsxExpression: char === "{" && isInsideJsxText(stack) });
      push(char);
      index += 1;
      continue;
    }
    if (BLOCK_CLOSERS.has(char)) {
      const frame = stack.at(-1);
      if (frame?.type === "block" && frame.closer === char)
        stack.pop();
      push(char);
      index += 1;
      continue;
    }
    push(char);
    index += 1;
  }
  const lastRegexLiteralStart = regexLiteralStarts ? findLastRegexLiteralStart(regexLiteralStarts, code.length) : undefined;
  if (isTrailingClosedRegexLiteral(code, code.length, lastRegexLiteralStart) && canCommitBoundary(stack))
    output += ";";
  const beforeCloser = pendingTrivia ? finish : undefined;
  const closingFrames = stack.toReversed();
  const closers = closingFrames.map(closeFrame).join("");
  if (!closers)
    return completeIncompleteExpressionPrefix(output, true, options.mode === "streaming");
  const statementIndex = closingFrames.findIndex((frame) => frame.type === "block" && frame.statement);
  if (statementIndex === -1)
    return finish(closeStackFrames(output, closingFrames, beforeCloser));
  const beforeStatement = closeStackFrames(output, closingFrames.slice(0, statementIndex), beforeCloser);
  const completedExpression = dropTrailingBareLoopHeader(fillEmptyReturnExpression(completeIncompleteExpressionPrefix(beforeStatement, true, options.mode === "streaming")));
  return finish(completedExpression, `${isExpressionEnd(completedExpression) ? ";" : ""}${closingFrames.slice(statementIndex).map(closeFrame).join("")}`);
}
function normalizeGeneratedTsx(code, options = {}) {
  return normalizeGeneratedTsxWithMetadata(code, options).source;
}
function normalizeGeneratedTsxWithMetadata(code, options = {}) {
  const raw = stripMarkdownFence(code);
  let next = completePartialTsx(raw, options).trim();
  let exportScanCode = maskIgnoredTextForExportScan(next);
  if (/}\s*\/(?![/*])/.test(exportScanCode))
    exportScanCode = maskIgnoredTextForExportScan(next, scanStreamingSource(next).regexLiteralStarts);
  exportScanCode = maskAmbientBlocks(exportScanCode);
  const inferredComponent = options.synthesizeDefaultExport !== false && !hasDefaultExportDeclaration(exportScanCode) ? findExportableComponent(exportScanCode, options.preferredComponent, () => isInsideStatement(raw)) : undefined;
  if (inferredComponent)
    next += `
export default ${inferredComponent};`;
  next = injectMissingReactHookImports(next, exportScanCode);
  return { source: next, inferredComponent };
}

// node_modules/partial-react/src/compiler.ts
var initPromise = null;
var initCompiler = () => initPromise ??= (async () => {
  try {
    if (typeof window === "undefined")
      return tsx_default(await (await import("./nodeWasm")).loadNodeWasm());
  } catch {}
  return tsx_default();
})().catch((error) => {
  initPromise = null;
  throw error;
});
function createTsxCompiler() {
  return {
    async compile(code, options = {}) {
      await initCompiler();
      const { source, inferredComponent } = options.partial ? normalizeGeneratedTsxWithMetadata(code, { mode: "streaming", synthesizeDefaultExport: options.synthesizeDefaultExport, preferredComponent: options.preferredComponent }) : { source: code };
      const resolvedSource = options.importMap?.imports ? rewriteImportMetaResolveSpecifiers(source, options.importMap.imports) : source;
      const result = transform2({ filename: options.filename ?? "_.tsx", code: resolvedSource, lang: options.lang, target: "es2022", importMap: options.importMap, jsxImportSource: options.jsxImportSource ?? "react" });
      const compiled = new TextDecoder().decode(result.code);
      return { code: compiled, source, changed: compiled !== options.previousCode, inferredComponent };
    }
  };
}

// node_modules/partial-react/src/renderContext.ts
var import_react2 = require("react");
var defaultRendererScope = "default";
var renderContextValues = new Map;
var getRenderContextValues = (rendererScope) => {
  const cached = renderContextValues.get(rendererScope);
  if (cached)
    return cached;
  const values = { complete: Object.freeze({ rendererScope, streamingPartialFrame: false }), streaming: Object.freeze({ rendererScope, streamingPartialFrame: true }) };
  renderContextValues.set(rendererScope, values);
  return values;
};
var completeRenderContextValue = getRenderContextValues(defaultRendererScope).complete;
var renderContextKey = Symbol.for("@macaron/genui-runtime:render-context");
var globalRenderContext = globalThis;
var getGenUIRenderContextValue = (streamingPartialFrame, rendererScope = defaultRendererScope, nextStreamingRenderKey) => {
  if (nextStreamingRenderKey)
    return { rendererScope, streamingPartialFrame, nextStreamingRenderKey };
  const values = getRenderContextValues(rendererScope);
  return streamingPartialFrame ? values.streaming : values.complete;
};
var GenUIRenderContext = globalRenderContext[renderContextKey] ??= import_react2.createContext(completeRenderContextValue);

// node_modules/partial-react/src/hookSignature.ts
var identifierPartPattern = /[\w$]/;
var hookCallPattern = /use[A-Z][\w$]*/y;
var regexPrefixKeywords = new Set(["return", "throw", "case", "delete", "void", "typeof", "yield", "await", "in", "of"]);
var jsxPrefixKeywords = new Set(["return", "throw", "case", "yield", "await"]);
var skipQuotedString = (code, index) => {
  const quote = code[index];
  index += 1;
  while (index < code.length) {
    if (code[index] === "\\")
      index += 2;
    else if (code[index] === quote)
      return index + 1;
    else
      index += 1;
  }
  return code.length;
};
var skipLineComment2 = (code, index) => {
  const end = code.indexOf(`
`, index + 2);
  return end === -1 ? code.length : end;
};
var skipBlockComment2 = (code, index) => {
  const end = code.indexOf("*/", index + 2);
  return end === -1 ? code.length : end + 2;
};
var isRegexLiteralStart = (code, index) => {
  const previous = previousNonSpaceIndex(code, index);
  if (previous < 0)
    return true;
  if ("([{=,:;!&|?+-*~^<>".includes(code[previous]))
    return true;
  if (!identifierPartPattern.test(code[previous]))
    return false;
  let word = "";
  for (let cursor = previous;cursor >= 0 && identifierPartPattern.test(code[cursor]); cursor -= 1)
    word = code[cursor] + word;
  return regexPrefixKeywords.has(word);
};
var skipRegexLiteral2 = (code, index) => {
  index += 1;
  let inClass = false;
  while (index < code.length) {
    const char = code[index];
    if (char === "\\")
      index += 2;
    else if (char === "[") {
      inClass = true;
      index += 1;
    } else if (char === "]") {
      inClass = false;
      index += 1;
    } else if (char === "/" && !inClass) {
      index += 1;
      while (/[A-Za-z]/.test(code[index] ?? ""))
        index += 1;
      return index;
    } else
      index += 1;
  }
  return code.length;
};
var previousNonSpaceIndex = (code, index) => {
  let previous = index - 1;
  while (previous >= 0 && /\s/.test(code[previous]))
    previous -= 1;
  return previous;
};
var readIdentifierEndingBefore = (code, index) => {
  let end = index;
  while (end > 0 && /\s/.test(code[end - 1] ?? ""))
    end -= 1;
  let start = end;
  while (start > 0 && identifierPartPattern.test(code[start - 1] ?? ""))
    start -= 1;
  return start === end ? null : { name: code.slice(start, end), start };
};
var readMemberNamespaceBefore = (code, index) => {
  const dot = previousNonSpaceIndex(code, index);
  if (dot < 0 || code[dot] !== ".")
    return null;
  const namespace = readIdentifierEndingBefore(code, code[dot - 1] === "?" ? dot - 1 : dot);
  if (!namespace)
    return "";
  const previous = previousNonSpaceIndex(code, namespace.start);
  if (previous >= 0 && (identifierPartPattern.test(code[previous]) || ".)]}".includes(code[previous])))
    return "";
  return namespace.name;
};
var skipHookTypeArguments = (code, index) => {
  if (code[index] !== "<")
    return index;
  let depth = 0;
  while (index < code.length) {
    const char = code[index];
    if (char === '"' || char === "'")
      index = skipQuotedString(code, index);
    else if (char === "/" && code[index + 1] === "/")
      index = skipLineComment2(code, index);
    else if (char === "/" && code[index + 1] === "*")
      index = skipBlockComment2(code, index);
    else if (char === "<") {
      depth += 1;
      index += 1;
    } else if (char === ">" && code[index - 1] === "=")
      index += 1;
    else if (char === ">") {
      depth -= 1;
      index += 1;
      if (depth === 0)
        return index;
    } else
      index += 1;
  }
  return -1;
};
var isFunctionDeclarationName = (code, index) => /\bfunction\s*\*?\s*$/.test(code.slice(0, index).trimEnd());
var collectReactHookNamespaces = (code) => {
  const namespaces = new Set(["React", "react"]);
  for (const match of code.matchAll(/(?:^|[;\n])\s*import\s+((?:(?![;\n]\s*import\b)[\s\S])*?)\s+from\s+["']react["']/g)) {
    const clause = match[1].trim();
    if (/^type\b/.test(clause))
      continue;
    if (!clause.startsWith("{") && !clause.startsWith("*")) {
      const defaultMatch = /^([A-Za-z_$][\w$]*)/.exec(clause);
      if (defaultMatch)
        namespaces.add(defaultMatch[1]);
    }
    const namespaceMatch = /\*\s+as\s+([A-Za-z_$][\w$]*)/.exec(clause);
    if (namespaceMatch)
      namespaces.add(namespaceMatch[1]);
  }
  return namespaces;
};
var collectLocalHookNames = (code) => {
  const names = new Set;
  for (const match of code.matchAll(/\bfunction\s*\*?\s+(use[A-Z][\w$]*)\s*\(/g))
    names.add(match[1]);
  for (const match of code.matchAll(/\b(?:const|let|var)\s+(use[A-Z][\w$]*)\s*=/g))
    names.add(match[1]);
  return names;
};
var readHookCall = (code, index, context) => {
  hookCallPattern.lastIndex = index;
  const match = hookCallPattern.exec(code);
  if (!match || match.index !== index)
    return null;
  const hookName = match[0];
  const namespace = readMemberNamespaceBefore(code, index);
  if (namespace !== null) {
    if (!context.reactNamespaces.has(namespace))
      return null;
  } else {
    if (identifierPartPattern.test(code[index - 1] ?? ""))
      return null;
    if (isFunctionDeclarationName(code, index))
      return null;
  }
  let end = index + hookName.length;
  while (/\s/.test(code[end] ?? ""))
    end += 1;
  if (code[end] === "<") {
    end = skipHookTypeArguments(code, end);
    if (end === -1)
      return null;
    while (/\s/.test(code[end] ?? ""))
      end += 1;
  }
  if (code[end] !== "(")
    return null;
  return { name: context.localHookNames.has(hookName) ? "useCustomHook" : hookName, end: end + 1 };
};
var shouldStartJsxTag2 = (code, index) => {
  if (!/[A-Za-z>]/.test(code[index + 1] ?? ""))
    return false;
  const previous = previousNonSpaceIndex(code, index);
  if (previous < 0 || "([{=,:;!?&|+-*~^<>".includes(code[previous]))
    return true;
  if (!identifierPartPattern.test(code[previous]))
    return false;
  let word = "";
  for (let cursor = previous;cursor >= 0 && identifierPartPattern.test(code[cursor]); cursor -= 1)
    word = code[cursor] + word;
  return jsxPrefixKeywords.has(word);
};
var scanHookSignatureJs = (code, hooks, context, start = 0, end = code.length) => {
  for (let index = start;index < end; ) {
    const char = code[index];
    if (char === "/" && code[index + 1] === "/")
      index = skipLineComment2(code, index);
    else if (char === "/" && code[index + 1] === "*")
      index = skipBlockComment2(code, index);
    else if (char === '"' || char === "'")
      index = skipQuotedString(code, index);
    else if (char === "`")
      index = scanHookSignatureTemplate(code, hooks, context, index);
    else if (char === "/" && isRegexLiteralStart(code, index))
      index = skipRegexLiteral2(code, index);
    else if (char === "<" && shouldStartJsxTag2(code, index))
      index = scanHookSignatureJsx(code, hooks, context, index);
    else {
      const hook = readHookCall(code, index, context);
      if (hook) {
        hooks.push(hook.name);
        index = hook.end;
      } else
        index += 1;
    }
  }
  return end;
};
var scanHookSignatureTemplate = (code, hooks, context, index) => {
  index += 1;
  while (index < code.length) {
    if (code[index] === "\\")
      index += 2;
    else if (code[index] === "`")
      return index + 1;
    else if (code[index] === "$" && code[index + 1] === "{")
      index = scanHookSignatureBraces(code, hooks, context, index + 1);
    else
      index += 1;
  }
  return code.length;
};
var scanHookSignatureBraces = (code, hooks, context, index) => {
  let depth = 1;
  index += 1;
  while (index < code.length) {
    const char = code[index];
    if (char === "/" && code[index + 1] === "/")
      index = skipLineComment2(code, index);
    else if (char === "/" && code[index + 1] === "*")
      index = skipBlockComment2(code, index);
    else if (char === '"' || char === "'")
      index = skipQuotedString(code, index);
    else if (char === "`")
      index = scanHookSignatureTemplate(code, hooks, context, index);
    else if (char === "/" && isRegexLiteralStart(code, index))
      index = skipRegexLiteral2(code, index);
    else if (char === "<" && shouldStartJsxTag2(code, index))
      index = scanHookSignatureJsx(code, hooks, context, index);
    else if (char === "{") {
      depth += 1;
      index += 1;
    } else if (char === "}") {
      depth -= 1;
      index += 1;
      if (depth === 0)
        return index;
    } else {
      const hook = readHookCall(code, index, context);
      if (hook) {
        hooks.push(hook.name);
        index = hook.end;
      } else
        index += 1;
    }
  }
  return code.length;
};
var scanJsxOpeningTag = (code, hooks, context, index) => {
  while (index < code.length) {
    const char = code[index];
    if (char === "`")
      index = scanHookSignatureTemplate(code, hooks, context, index);
    else if (char === '"' || char === "'")
      index = skipQuotedString(code, index);
    else if (char === "{")
      index = scanHookSignatureBraces(code, hooks, context, index);
    else if (char === ">") {
      const previous = previousNonSpaceIndex(code, index);
      return { index: index + 1, selfClosing: code[previous] === "/" };
    } else
      index += 1;
  }
  return { index: code.length, selfClosing: true };
};
var scanHookSignatureJsx = (code, hooks, context, index) => {
  let depth = 0;
  while (index < code.length) {
    if (code.startsWith("</>", index)) {
      index += 3;
      depth -= 1;
      if (depth <= 0)
        return index;
    } else if (code.startsWith("</", index)) {
      const close = code.indexOf(">", index + 2);
      index = close === -1 ? code.length : close + 1;
      depth -= 1;
      if (depth <= 0)
        return index;
    } else if (code.startsWith("<>", index)) {
      depth += 1;
      index += 2;
    } else if (code[index] === "<" && /[A-Za-z]/.test(code[index + 1] ?? "")) {
      const opened = scanJsxOpeningTag(code, hooks, context, index + 1);
      index = opened.index;
      if (!opened.selfClosing)
        depth += 1;
      else if (depth <= 0)
        return index;
    } else if (code[index] === "{")
      index = scanHookSignatureBraces(code, hooks, context, index);
    else
      index += 1;
  }
  return code.length;
};
var getGenUIHookSignature = (code) => {
  const hooks = [];
  scanHookSignatureJs(code, hooks, { localHookNames: collectLocalHookNames(code), reactNamespaces: collectReactHookNamespaces(code) });
  return hooks.join(`
`);
};

// node_modules/partial-react/src/runtime.ts
var attachedRenderer = Symbol.for("@macaron/genui-runtime:attached-renderer");
var normalizeError = (error) => error instanceof Error ? error : new Error(String(error));
var COMPILED_COMPONENT_CACHE_LIMIT = 256;
var rendererScopeSerial = 0;
var createRendererScope = () => `renderer:${(rendererScopeSerial += 1).toString(36)}`;
var compiledComponentCache = new Map;
var getPreserveBoundaryKey = (epoch) => epoch === 0 ? "boundary" : `boundary:${epoch}`;
var hasCommittedContent = (target) => {
  for (let node = target.firstChild;node; node = node.nextSibling) {
    if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE && /\S/.test(node.nodeValue ?? ""))
      return true;
  }
  return false;
};
var rememberCompiledComponent = (code, component) => {
  if (compiledComponentCache.has(code))
    compiledComponentCache.delete(code);
  compiledComponentCache.set(code, component);
  if (compiledComponentCache.size > COMPILED_COMPONENT_CACHE_LIMIT) {
    const oldestKey = compiledComponentCache.keys().next().value;
    if (oldestKey !== undefined)
      compiledComponentCache.delete(oldestKey);
  }
};

class RuntimeErrorBoundary extends import_react3.Component {
  state = { hasError: false };
  static getDerivedStateFromError(error) {
    return { hasError: true, message: normalizeError(error).message };
  }
  static getDerivedStateFromProps(props, state) {
    if (props.resetKey !== state.lastResetKey)
      return { hasError: false, message: undefined, lastResetKey: props.resetKey };
    return null;
  }
  componentDidCatch(error) {
    this.props.onError?.(normalizeError(error));
  }
  render() {
    if (this.state.hasError)
      return this.state.message ? `ERROR: ${this.state.message}` : "ERROR";
    return this.props.children;
  }
}
var RenderNotify = ({ onCommit, onReady }) => {
  import_react3.useEffect(() => {
    onCommit?.();
    if (typeof document !== "undefined" && document.hidden) {
      onReady?.();
      return;
    }
    const frameId = requestAnimationFrame(() => onReady?.());
    return () => cancelAnimationFrame(frameId);
  }, [onCommit, onReady]);
  return null;
};

class GenUIRenderer {
  callbacks;
  compiler;
  compileSerial = 0;
  currentBuffer = "";
  compileScheduled = false;
  compileScheduleToken = 0;
  compileRunning = false;
  compilePending = null;
  scheduledPartial = false;
  scheduledSerial;
  errorEpoch = 0;
  finished = false;
  flushMode;
  importmap;
  filename;
  synthesizeDefaultExport;
  inferredComponent;
  entryEpoch = 0;
  lastCompiledCode = "";
  lastRenderedComponent = null;
  lastGoodHookSignature = "";
  lastHookSignature = null;
  moduleUrl = null;
  preserveBoundaryEpoch = 0;
  preserveStateOnUpdate;
  renderRound = 0;
  rendererScope;
  root = null;
  slot;
  target = null;
  updateMode = "render";
  constructor(target, options) {
    this.callbacks = options.callbacks ?? {};
    this.compiler = options.compiler ?? createTsxCompiler();
    this.flushMode = options.flushMode ?? "microtask";
    this.importmap = options.importmap;
    this.filename = options.filename;
    this.synthesizeDefaultExport = options.synthesizeDefaultExport;
    this.preserveStateOnUpdate = options.preserveStateOnUpdate ?? true;
    this.rendererScope = createRendererScope();
    this.slot = createGeneratedComponentSlot();
    if (target)
      this.attach(target);
  }
  static async create(target, options = {}) {
    return new GenUIRenderer(target, options);
  }
  attach(target) {
    const element = target;
    if (element[attachedRenderer] && element[attachedRenderer] !== this)
      element[attachedRenderer].detach();
    if (this.target === target && this.root) {
      element[attachedRenderer] = this;
      return this;
    }
    const previous = this.target;
    if (previous && previous[attachedRenderer] === this)
      delete previous[attachedRenderer];
    this.root?.unmount();
    this.lastRenderedComponent = null;
    this.target = target;
    this.root = import_client.createRoot(target);
    element[attachedRenderer] = this;
    this.renderComponent();
    return this;
  }
  detach() {
    this.resetEntry();
    this.compileSerial += 1;
    this.compilePending = null;
    const previous = this.target;
    if (previous && previous[attachedRenderer] === this)
      delete previous[attachedRenderer];
    this.root?.unmount();
    this.root = null;
    this.lastRenderedComponent = null;
    this.target = null;
    this.rendererScope = createRendererScope();
    this.revokeModuleUrl();
    return this;
  }
  setPreserveStateOnUpdate(value) {
    this.preserveStateOnUpdate = value;
    return this;
  }
  setFlushMode(value) {
    this.flushMode = value;
    return this;
  }
  setImportMap(importmap) {
    this.importmap = importmap;
    return this;
  }
  render(code, serial) {
    if (!code.startsWith(this.currentBuffer))
      this.resetEntry();
    this.finished = true;
    this.currentBuffer = code;
    this.updateMode = "render";
    this.scheduleCompile(false, serial);
  }
  pushCode(code, serial) {
    this.finished = false;
    this.currentBuffer += code;
    this.updateMode = "push";
    this.scheduleCompile(true, serial);
  }
  finish(code, serial) {
    if (code !== undefined && !code.startsWith(this.currentBuffer))
      this.resetEntry();
    this.finished = true;
    if (code !== undefined)
      this.currentBuffer = code;
    this.scheduleCompile(false, serial);
  }
  getCurrentBuffer() {
    return this.currentBuffer;
  }
  getUpdateMode() {
    return this.updateMode;
  }
  restoreLastGood() {
    if (!this.slot.restoreLastGood())
      return false;
    this.errorEpoch += 1;
    this.renderComponent(this.slot.current(), this.currentBuffer, undefined, this.currentBuffer, this.lastGoodHookSignature);
    return true;
  }
  buildStreamingRenderContext(streamingPartialFrame) {
    let streamingRenderKeyIndex = 0;
    return getGenUIRenderContextValue(streamingPartialFrame, this.rendererScope, () => `chart-${streamingRenderKeyIndex++}`);
  }
  canRenderComponent(component, streamingPartialFrame) {
    const renderContext = this.buildStreamingRenderContext(streamingPartialFrame);
    const previousConsoleError = console.error;
    let firstConsoleError;
    let caughtError;
    try {
      console.error = (...args) => {
        firstConsoleError ??= args.map(String).join(" ");
      };
      renderToString2(import_react3.createElement(GenUIRenderContext.Provider, { value: renderContext }, import_react3.createElement(component)));
    } catch (error) {
      caughtError = error;
    } finally {
      console.error = previousConsoleError;
    }
    if (caughtError === undefined && firstConsoleError !== undefined)
      caughtError = new Error(firstConsoleError);
    if (caughtError === undefined)
      return true;
    this.callbacks.onError?.(normalizeError(caughtError), "render");
    return false;
  }
  clear(options = {}) {
    this.resetEntry();
    this.compileSerial += 1;
    this.currentBuffer = "";
    this.finished = true;
    this.compileScheduled = false;
    this.scheduledPartial = false;
    this.scheduledSerial = undefined;
    this.compileScheduleToken += 1;
    this.compilePending = null;
    this.lastCompiledCode = "";
    if (options.preserveVisualState)
      return this;
    this.lastRenderedComponent = null;
    this.lastGoodHookSignature = "";
    this.lastHookSignature = null;
    this.preserveBoundaryEpoch = 0;
    this.rendererScope = createRendererScope();
    this.slot.clear();
    this.revokeModuleUrl();
    this.root?.render(null);
    return this;
  }
  resetEntry() {
    this.inferredComponent = undefined;
    this.entryEpoch += 1;
  }
  scheduleCompile(partial, serial) {
    if (this.flushMode === "immediate") {
      this.compileScheduled = false;
      this.scheduledPartial = false;
      this.scheduledSerial = undefined;
      this.compileScheduleToken += 1;
      this.compile(partial, serial);
      return;
    }
    this.scheduledPartial = partial;
    this.scheduledSerial = serial;
    if (this.compileScheduled)
      return;
    this.compileScheduled = true;
    const scheduleToken = this.compileScheduleToken += 1;
    queueMicrotask(() => {
      if (scheduleToken !== this.compileScheduleToken)
        return;
      const nextPartial = this.scheduledPartial;
      const nextSerial = this.scheduledSerial;
      this.compileScheduled = false;
      this.scheduledPartial = false;
      this.scheduledSerial = undefined;
      this.compile(nextPartial, nextSerial);
    });
  }
  async compile(partial, renderSerial) {
    if (this.compileRunning) {
      this.compilePending = { partial, serial: renderSerial };
      return;
    }
    this.compileRunning = true;
    try {
      await this.compileOnce(partial, renderSerial);
    } finally {
      this.compileRunning = false;
      const pending = this.compilePending;
      this.compilePending = null;
      if (pending)
        this.compile(pending.partial, pending.serial);
    }
  }
  async compileOnce(partial, renderSerial) {
    const serial = this.compileSerial += 1;
    const entryEpoch = this.entryEpoch;
    const preferredComponent = this.inferredComponent;
    const code = this.currentBuffer;
    let result;
    try {
      result = await this.compiler.compile(code, { importMap: this.importmap, partial: partial && !this.finished, previousCode: this.lastCompiledCode, filename: this.filename, synthesizeDefaultExport: this.synthesizeDefaultExport, preferredComponent });
    } catch (error) {
      if (serial !== this.compileSerial || this.compilePending)
        return;
      this.callbacks.onError?.(normalizeError(error), "transform");
      return;
    }
    if (serial !== this.compileSerial)
      return;
    const entryChanged = () => entryEpoch === this.entryEpoch && preferredComponent !== this.inferredComponent && !!result.inferredComponent && result.inferredComponent !== this.inferredComponent;
    if (entryChanged()) {
      this.compilePending ??= { partial, serial: renderSerial };
      return;
    }
    if (!result.changed) {
      const component = this.slot.current();
      if (component && (this.lastRenderedComponent !== component || this.preserveStateOnUpdate && this.updateMode === "push" && this.finished)) {
        this.renderComponent(component, code, renderSerial, result.source);
        return;
      }
      if (component)
        this.scheduleRenderedCallback(component, code, renderSerial, serial);
      return;
    }
    try {
      const { component, moduleUrl } = await this.importCompiledComponent(result.code);
      if (serial !== this.compileSerial) {
        if (moduleUrl)
          URL.revokeObjectURL(moduleUrl);
        return;
      }
      if (entryChanged()) {
        if (moduleUrl)
          URL.revokeObjectURL(moduleUrl);
        this.compilePending ??= { partial, serial: renderSerial };
        return;
      }
      this.lastCompiledCode = result.code;
      if (moduleUrl)
        this.adoptModuleUrl(moduleUrl);
      else
        this.revokeModuleUrl();
      this.callbacks.onReady?.(component, moduleUrl, code);
      this.slot.setCurrent(component);
      this.renderComponent(component, code, renderSerial, result.source, undefined, result.inferredComponent ? { component: result.inferredComponent, epoch: entryEpoch } : undefined);
    } catch (error) {
      if (serial !== this.compileSerial || this.compilePending)
        return;
      this.callbacks.onError?.(normalizeError(error), "compile");
    }
  }
  async importCompiledComponent(code) {
    const cached = compiledComponentCache.get(code);
    if (cached)
      return { component: cached };
    const moduleUrl = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    try {
      let module2;
      try {
        module2 = await import(moduleUrl);
      } catch (error) {
        throw await enrichModuleImportError(error, code, this.importmap?.imports);
      }
      if (!module2.default)
        throw new Error("No default export found in compiled module.");
      rememberCompiledComponent(code, module2.default);
      return { component: module2.default, moduleUrl };
    } catch (error) {
      URL.revokeObjectURL(moduleUrl);
      throw error;
    }
  }
  adoptModuleUrl(moduleUrl) {
    if (this.moduleUrl && this.moduleUrl !== moduleUrl)
      URL.revokeObjectURL(this.moduleUrl);
    this.moduleUrl = moduleUrl;
  }
  revokeModuleUrl() {
    if (!this.moduleUrl)
      return;
    URL.revokeObjectURL(this.moduleUrl);
    this.moduleUrl = null;
  }
  scheduleRenderedCallback(component, code, renderSerial, compileSerial) {
    const notify = () => {
      if (compileSerial === this.compileSerial && this.lastRenderedComponent === component)
        this.callbacks.onRendered?.(component, code, renderSerial);
    };
    if (typeof document !== "undefined" && document.hidden) {
      notify();
      return;
    }
    if (typeof requestAnimationFrame === "function")
      requestAnimationFrame(notify);
    else
      queueMicrotask(notify);
  }
  renderComponent(component = this.slot.current(), renderedCode = this.currentBuffer, renderSerial, sourceCode = renderedCode, hookSignature = getGenUIHookSignature(sourceCode), entry) {
    if (!this.root || !component)
      return;
    this.renderRound += 1;
    const renderedComponent = component;
    const streamingPartialFrame = this.updateMode === "push" && !this.finished;
    const preserve = this.preserveStateOnUpdate;
    const renderedHookSignature = hookSignature;
    const lastGood = this.slot.lastGood();
    if (preserve && streamingPartialFrame && lastGood && lastGood !== renderedComponent && !this.canRenderComponent(renderedComponent, streamingPartialFrame)) {
      this.slot.restoreLastGood();
      return;
    }
    if (preserve) {
      if (this.lastHookSignature !== null && this.lastHookSignature !== renderedHookSignature)
        this.preserveBoundaryEpoch += 1;
      this.lastHookSignature = renderedHookSignature;
    }
    const renderContext = this.buildStreamingRenderContext(streamingPartialFrame);
    const onRenderError = (error) => {
      this.lastRenderedComponent = null;
      this.callbacks.onError?.(error, "render");
      if (!preserve)
        return;
      if (this.slot.lastGood() === renderedComponent || !this.restoreLastGood())
        this.errorEpoch += 1;
    };
    this.root.render(import_react3.createElement(RuntimeErrorBoundary, { key: preserve ? getPreserveBoundaryKey(this.preserveBoundaryEpoch) : `boundary:${this.renderRound}`, resetKey: this.errorEpoch, onError: onRenderError }, import_react3.createElement(GenUIRenderContext.Provider, { value: renderContext }, import_react3.createElement(preserve ? this.slot.Component : renderedComponent, { key: "generated-component" })), import_react3.createElement(RenderNotify, {
      key: `render-notify:${this.renderRound}`,
      onCommit: () => {
        if (this.slot.current() === renderedComponent) {
          this.lastRenderedComponent = renderedComponent;
          this.slot.markRendered(renderedComponent);
          if (preserve)
            this.lastGoodHookSignature = renderedHookSignature;
          if (entry && entry.component !== this.inferredComponent && entry.epoch === this.entryEpoch && this.target && hasCommittedContent(this.target))
            this.inferredComponent = entry.component;
        }
      },
      onReady: () => {
        if (this.lastRenderedComponent === renderedComponent)
          this.callbacks.onRendered?.(renderedComponent, renderedCode, renderSerial);
      }
    })));
  }
}

// src/contract-assets.ts
var ASSET_PREFIX = "/dsh-generative-ui/assets";
var WASM_PATH = `${ASSET_PREFIX}/tsx_bg.wasm`;
var CANVAS_READ_PATH = "/dsh-generative-ui/canvas";
var AI_STREAM_PATH = "/dsh-generative-ui/ai";
var FS_PATH = "/dsh-generative-ui/fs";
var EXEC_PATH = "/dsh-generative-ui/exec";
var WEB_SEARCH_PATH = "/dsh-generative-ui/web-search";
var CARD_ERROR_PATH = "/dsh-generative-ui/card-error";

// src/client/runtime/normalize.ts
var skipQuoted = (code, index) => {
  const quote = code[index];
  index += 1;
  while (index < code.length) {
    if (code[index] === "\\")
      index += 2;
    else if (code[index++] === quote)
      break;
  }
  return index;
};
var matchingParen = (code, start) => {
  let depth = 0;
  for (let index = start;index < code.length; index += 1) {
    if (code[index] === '"' || code[index] === "'" || code[index] === "`") {
      index = skipQuoted(code, index) - 1;
      continue;
    }
    if (code[index] === "/" && code[index + 1] === "/") {
      const end = code.indexOf(`
`, index + 2);
      index = (end === -1 ? code.length : end) - 1;
      continue;
    }
    if (code[index] === "/" && code[index + 1] === "*") {
      const end = code.indexOf("*/", index + 2);
      index = (end === -1 ? code.length : end + 2) - 1;
      continue;
    }
    if (code[index] === "(")
      depth += 1;
    else if (code[index] === ")" && --depth === 0)
      return index;
  }
  return -1;
};
var isGenericArrowContext = (code, start) => {
  const before = code.slice(0, start).trimEnd();
  const previous = before.at(-1);
  return previous === "=" || previous === ":" || /\basync\s*$/.test(before);
};
var findOutside = (code, token, start, boundary = false) => {
  for (let index = start;index < code.length; index += 1) {
    if (code[index] === '"' || code[index] === "'" || code[index] === "`") {
      index = skipQuoted(code, index) - 1;
      continue;
    }
    if (code[index] === "/" && code[index + 1] === "/") {
      const end = code.indexOf(`
`, index + 2);
      index = (end === -1 ? code.length : end) - 1;
      continue;
    }
    if (code[index] === "/" && code[index + 1] === "*") {
      const end = code.indexOf("*/", index + 2);
      index = (end === -1 ? code.length : end + 2) - 1;
      continue;
    }
    if (code.startsWith(token, index) && (!boundary || /[\s/>]/.test(code[index + token.length] ?? "")))
      return index;
  }
  return -1;
};
var hasDirectJsxClose = (code, arrow, name) => {
  const close = findOutside(code, `</${name}>`, arrow);
  if (close === -1)
    return false;
  if (/(?:^|\n)\s*(?:const|let|var|type|export|function|class)\b/.test(code.slice(arrow, close)))
    return false;
  const opener = findOutside(code, `<${name}`, arrow, true);
  return opener === -1 || opener > close;
};
var rewritePlainGenericArrows = (code) => {
  let next = "";
  let cursor = 0;
  for (let index = 0;index < code.length; index += 1) {
    if (code[index] === '"' || code[index] === "'" || code[index] === "`") {
      index = skipQuoted(code, index) - 1;
      continue;
    }
    if (code[index] === "/" && code[index + 1] === "/") {
      const end = code.indexOf(`
`, index + 2);
      index = (end === -1 ? code.length : end) - 1;
      continue;
    }
    if (code[index] === "/" && code[index + 1] === "*") {
      const end = code.indexOf("*/", index + 2);
      index = (end === -1 ? code.length : end + 2) - 1;
      continue;
    }
    if (code[index] !== "<")
      continue;
    const match = /^<\s*([A-Za-z_$][\w$]*)\s*>/.exec(code.slice(index));
    if (!match || !isGenericArrowContext(code, index))
      continue;
    let parameterEnd = index + match[0].length;
    while (/\s/.test(code[parameterEnd] ?? ""))
      parameterEnd += 1;
    if (code[parameterEnd] !== "(")
      continue;
    const close = matchingParen(code, parameterEnd);
    if (close === -1)
      continue;
    let arrow = close + 1;
    while (/\s/.test(code[arrow] ?? ""))
      arrow += 1;
    if (code.slice(arrow, arrow + 2) !== "=>")
      continue;
    if (hasDirectJsxClose(code, arrow + 2, match[1]))
      continue;
    next += code.slice(cursor, index) + `<${match[1]},>`;
    cursor = index + match[0].length;
    index = cursor - 1;
  }
  return cursor === 0 ? code : next + code.slice(cursor);
};
var normalizeGeneratedTsxCompat = (code, options = {}) => normalizeGeneratedTsx(rewritePlainGenericArrows(code), options);

// src/client/runtime/compiler.ts
var initPromise2 = null;
var initCompiler2 = () => initPromise2 ??= tsx_default(WASM_PATH).catch((error) => {
  initPromise2 = null;
  throw error;
});
var warmCompiler = () => {
  try {
    return initCompiler2().catch(() => {
      return;
    });
  } catch {
    initPromise2 = null;
    return Promise.resolve();
  }
};
function disposeCompiler() {
  initPromise2 = null;
}
var hasDefaultExport = (source) => /^\s*export\s+default\s/m.test(source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "")) || /\bexport\s*\{[^}]*\bas\s+default\b/.test(source);
function createBrowserTsxCompiler() {
  return {
    async compile(code, options = {}) {
      await initCompiler2();
      const importMap = options.importMap;
      const build = (source) => {
        const resolved = importMap?.imports ? rewriteImportMetaResolveSpecifiers(source, importMap.imports) : source;
        const result = transform2({ filename: options.filename ?? "_.tsx", code: resolved, target: "es2022", importMap, jsxImportSource: "react" });
        const compiled = new TextDecoder().decode(result.code);
        return { code: compiled, source, changed: compiled !== options.previousCode };
      };
      if (options.partial === true)
        return build(normalizeGeneratedTsxCompat(code, { mode: "streaming" }));
      try {
        return build(normalizeGeneratedTsxCompat(code, { mode: "final" }));
      } catch (error) {
        const cut = normalizeGeneratedTsxCompat(code, { mode: "streaming" });
        if (!hasDefaultExport(cut))
          throw error;
        return build(cut);
      }
    }
  };
}

// src/client/runtime/registry.ts
var REGISTRY_KEY = "__DSH_GENERATIVE_UI_MODULES__";
var registry = globalThis[REGISTRY_KEY] ??= {};
var objectURL = URL.createObjectURL.bind(URL);
var BlobCtor = Blob;
var urls = new Map;
var IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
function buildModuleSource(specifier) {
  const namespace = registry[specifier] ?? {};
  const lines = [`const ns = globalThis[${JSON.stringify(REGISTRY_KEY)}][${JSON.stringify(specifier)}];`];
  for (const name of Object.keys(namespace)) {
    if (name !== "default" && IDENTIFIER.test(name))
      lines.push(`export const ${name} = ns[${JSON.stringify(name)}];`);
  }
  lines.push("default" in namespace ? "export default ns.default;" : "export default ns;");
  return lines.join(`
`);
}
function registerModules(modules) {
  for (const [specifier, namespace] of Object.entries(modules)) {
    if (registry[specifier] === namespace)
      continue;
    registry[specifier] = namespace;
    const stale = urls.get(specifier);
    if (stale !== undefined) {
      URL.revokeObjectURL(stale);
      urls.delete(specifier);
    }
  }
}
function moduleUrl(specifier) {
  const cached = urls.get(specifier);
  if (cached !== undefined)
    return cached;
  const url = objectURL(new BlobCtor([buildModuleSource(specifier)], { type: "text/javascript" }));
  urls.set(specifier, url);
  return url;
}
var registryImports = () => Object.fromEntries(Object.keys(registry).map((specifier) => [specifier, moduleUrl(specifier)]));
function disposeRegistry() {
  for (const url of urls.values())
    URL.revokeObjectURL(url);
  urls.clear();
}

// src/contract.ts
var UI4A_DIR = ".dsh/ui4a";
var CANVAS_DIR = `${UI4A_DIR}/canvases`;
var CANVAS_SUFFIX = ".ui4a.tsx";
var FENCE_LANG = "ui4a/tsx";
var CAPABILITY_PREFIX = "$dsh";
var capabilityModule = (group) => `${CAPABILITY_PREFIX}/${group}`;
var CANVAS_ID = /^[^/\\.\s]+$/;
var isCanvasId = (id) => CANVAS_ID.test(id);
var canvasPath = (id) => `${CANVAS_DIR}/${id}${CANVAS_SUFFIX}`;
var normalize = (path) => {
  const at = path.replace(/\\/g, "/").lastIndexOf(`${CANVAS_DIR}/`);
  return at === -1 ? path.replace(/^\.?\//, "") : path.slice(at);
};
function canvasIdOf(path) {
  const relative = normalize(path);
  if (!relative.startsWith(`${CANVAS_DIR}/`) || !relative.endsWith(CANVAS_SUFFIX))
    return null;
  const id = relative.slice(CANVAS_DIR.length + 1, -CANVAS_SUFFIX.length);
  return isCanvasId(id) ? id : null;
}
function owningCanvasIdOf(path) {
  const direct = canvasIdOf(path);
  if (direct !== null)
    return direct;
  const relative = normalize(path);
  if (!relative.startsWith(`${CANVAS_DIR}/`))
    return null;
  const id = relative.slice(CANVAS_DIR.length + 1).split("/")[0];
  return id !== undefined && isCanvasId(id) ? id : null;
}

// src/client/runtime/register.ts
var React2 = __toESM(require("react"), 1);
var ReactJsxRuntime = __toESM(require("react/jsx-runtime"), 1);
var ReactDom = __toESM(require("react-dom"), 1);
var ReactDomClient = __toESM(require("react-dom/client"), 1);
var Scheduler = __toESM(require_scheduler(), 1);
var installed = false;
function installDocumentImportMap() {
  if (installed || typeof document === "undefined")
    return;
  installed = true;
  if (document.querySelector('script[type="importmap"]') !== null) {
    console.warn("[dsh-generative-ui] the shell already installs an import map; bare specifiers from esm.sh packages may not resolve");
    return;
  }
  const script = document.createElement("script");
  script.type = "importmap";
  script.textContent = JSON.stringify({ imports: registryImports() });
  document.head.prepend(script);
}
function registerRuntimeModules() {
  registerModules({
    react: React2,
    "react/jsx-runtime": ReactJsxRuntime,
    "react/jsx-dev-runtime": ReactJsxRuntime,
    "react-dom": ReactDom,
    "react-dom/client": ReactDomClient,
    scheduler: Scheduler
  });
  installDocumentImportMap();
}

// src/client/runtime/state.ts
var React3 = __toESM(require("react"), 1);
var scope = (key) => `dsh-genui:${key}`;
function read(key, initial) {
  const fallback = () => typeof initial === "function" ? initial() : initial;
  try {
    const raw = globalThis.localStorage?.getItem(scope(key));
    return raw === null || raw === undefined ? fallback() : JSON.parse(raw);
  } catch {
    return fallback();
  }
}
function usePersistedState(key, initial) {
  const [value, setValue] = React3.useState(() => read(key, initial));
  React3.useEffect(() => {
    try {
      globalThis.localStorage?.setItem(scope(key), JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}

// src/client/runtime/bindings.ts
var host = null;
var ENTROPY_KEY = "__dsh_generative_ui_entropy__";
var entropy = (() => {
  const existing = globalThis[ENTROPY_KEY];
  if (existing !== undefined)
    return existing;
  const crypto = globalThis.crypto;
  const fresh = Object.freeze({
    uuid: crypto?.randomUUID?.bind(crypto),
    random: Math.random,
    define: Object.defineProperty,
    create: Object.create,
    entries: Object.entries,
    keys: Object.keys,
    values: Object.values,
    objectURL: URL.createObjectURL.bind(URL),
    blob: Blob
  });
  Object.defineProperty(globalThis, ENTROPY_KEY, { value: fresh, writable: false, configurable: false, enumerable: false });
  return fresh;
})();
var { define, create, entries, keys, values, objectURL: objectURL2, blob } = entropy;
var intrinsicsReady = (holder) => typeof holder.objectURL === "function" && typeof holder.blob === "function" && typeof holder.entries === "function" && typeof holder.keys === "function" && typeof holder.values === "function";
var requireIntrinsics = () => {
  if (intrinsicsReady(entropy))
    return;
  throw new Error("[dsh-generative-ui] capability intrinsics predate this build; reload the page before rendering generated UI");
};
var ownersByUrl = create(null);
var token = () => entropy.uuid?.() ?? `${Date.now().toString(36)}-${entropy.random().toString(36).slice(2)}`;
function decodeBase64(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0;i < binary.length; i += 1)
    bytes[i] = binary.charCodeAt(i);
  return bytes;
}
function registerUi4aHost(next) {
  host = next;
  return () => {
    if (host === next)
      host = null;
  };
}
function bindOwner(capability) {
  if (!(capability in ownersByUrl))
    throw new Error("[dsh-generative-ui] no such capability");
  return bind(ownersByUrl[capability]);
}
function bind(sessionId) {
  const chat = {
    sendMessage: (text) => {
      if (host === null)
        throw new Error("[dsh-generative-ui] no host bound");
      host.send(text, sessionId);
    }
  };
  const ai = {
    streamText: (options) => {
      if (host === null)
        throw new Error("[dsh-generative-ui] no host bound");
      const workspace = host.cwd(sessionId);
      if (workspace === undefined)
        throw new Error("[dsh-generative-ui] $dsh/ai needs a session workspace");
      const request = typeof options === "string" ? { prompt: options } : options;
      return streamFrom(workspace, request, request.signal);
    }
  };
  const fs = {
    readFile: (path) => request("GET", path, undefined, undefined, sessionId).then((body) => body.content),
    readdir: (path) => request("GET", path, undefined, "list=1", sessionId).then((body) => body.entries),
    readBytes: (path) => request("GET", path, undefined, "bytes=1", sessionId).then((body) => decodeBase64(body.base64)),
    writeFile: async (path, content) => {
      await request("POST", path, content, undefined, sessionId);
    }
  };
  const exec = {
    bash: (command, options) => {
      if (host === null)
        throw new Error("[dsh-generative-ui] no host bound");
      const workspace = host.cwd(sessionId);
      if (workspace === undefined)
        throw new Error("[dsh-generative-ui] $dsh/exec needs a session workspace");
      return execRequest(workspace, sessionId ?? host.sessionId(), command, options?.signal);
    }
  };
  const web = {
    search: (query, options) => {
      if (host === null)
        throw new Error("[dsh-generative-ui] no host bound");
      const workspace = host.cwd(sessionId);
      if (workspace === undefined)
        throw new Error("[dsh-generative-ui] $dsh/web needs a session workspace");
      return searchRequest(workspace, query, options);
    }
  };
  const state = { usePersistedState };
  return { chat, ai, fs, exec, web, state };
}
async function searchRequest(cwd, query, options) {
  const response = await fetch(`${WEB_SEARCH_PATH}?cwd=${encodeURIComponent(cwd)}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query, ...options?.maxResults === undefined ? {} : { maxResults: options.maxResults } }),
    signal: options?.signal
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(`[dsh-generative-ui] $dsh/web: ${body.error ?? response.statusText}`);
  return body;
}
async function request(method, path, content, extra, sessionId) {
  if (host === null)
    throw new Error("[dsh-generative-ui] no host bound");
  const workspace = host.cwd(sessionId);
  if (workspace === undefined)
    throw new Error("[dsh-generative-ui] $dsh/fs needs a session workspace");
  const query = `cwd=${encodeURIComponent(workspace)}&session=${encodeURIComponent(sessionId ?? host.sessionId())}&path=${encodeURIComponent(path)}${extra === undefined ? "" : `&${extra}`}`;
  const response = await fetch(`${FS_PATH}?${query}`, content === undefined ? { method } : { method, headers: { "content-type": "application/json" }, body: JSON.stringify({ content }) });
  const body = await response.json().catch(() => ({}));
  if (!response.ok)
    throw Object.assign(new Error(`[dsh-generative-ui] $dsh/fs ${path}: ${body.error ?? response.statusText}`), { code: body.error, denied: response.status === 403 });
  return body;
}
async function execRequest(cwd, sessionId, command, signal) {
  const query = `cwd=${encodeURIComponent(cwd)}&session=${encodeURIComponent(sessionId)}`;
  const response = await fetch(`${EXEC_PATH}?${query}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ command }), signal });
  const body = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(`[dsh-generative-ui] $dsh/exec: ${body.error ?? response.statusText}`);
  return body;
}
async function* streamFrom(cwd, request, signal) {
  const response = await fetch(`${AI_STREAM_PATH}?cwd=${encodeURIComponent(cwd)}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(request),
    signal
  });
  if (!response.ok)
    throw new Error(`[dsh-generative-ui] $dsh/ai: ${response.status} ${response.statusText}`);
  if (response.body === null)
    throw new Error("[dsh-generative-ui] $dsh/ai: no response body");
  const reader = response.body.getReader();
  const decoder = new TextDecoder;
  while (true) {
    const { done, value } = await reader.read();
    if (done)
      break;
    const text = decoder.decode(value, { stream: true });
    if (text !== "")
      yield text;
  }
}
var cached = create(null);
var INTERNAL_KEY = `__dsh_generative_ui_bind_${token()}`;
define(globalThis, INTERNAL_KEY, { value: bindOwner, writable: false, configurable: false, enumerable: false });
var internal = null;
var internalModule = () => {
  if (internal !== null)
    return internal;
  internal = objectURL2(new blob(['export const bindOwner = globalThis["' + INTERNAL_KEY + '"];'], { type: "text/javascript" }));
  return internal;
};
function bindingImports(sessionId) {
  requireIntrinsics();
  const key = sessionId ?? "";
  const existing = cached[key];
  if (existing !== undefined)
    return existing;
  const source = internalModule();
  const imports = {};
  const bound = bind();
  const groups = entries(bound);
  for (let g = 0;g < groups.length; g += 1) {
    const group = groups[g][0];
    const names = keys(groups[g][1]);
    let body = 'import { bindOwner } from "' + source + `";
const g = bindOwner(import.meta.url).` + group + `;
`;
    for (let n = 0;n < names.length; n += 1)
      body += "export const " + names[n] + " = g." + names[n] + `;
`;
    body += "export default g;";
    const url = objectURL2(new blob([body], { type: "text/javascript" }));
    ownersByUrl[url] = sessionId;
    imports[capabilityModule(group)] = url;
  }
  cached[key] = imports;
  return imports;
}
function releaseBindings() {
  const owners = values(cached);
  for (let i = 0;i < owners.length; i += 1) {
    const urls = values(owners[i]);
    for (let j = 0;j < urls.length; j += 1)
      URL.revokeObjectURL(urls[j]);
  }
  const cachedKeys = keys(cached);
  for (let i = 0;i < cachedKeys.length; i += 1)
    delete cached[cachedKeys[i]];
  const ownedUrls = keys(ownersByUrl);
  for (let i = 0;i < ownedUrls.length; i += 1)
    delete ownersByUrl[ownedUrls[i]];
  if (internal !== null) {
    URL.revokeObjectURL(internal);
    internal = null;
  }
}
function localImports(sessionId) {
  registerRuntimeModules();
  return { ...registryImports(), ...bindingImports(sessionId) };
}

// node_modules/@unocss/core/dist/index.mjs
var LAYER_DEFAULT = "default";
var LAYER_PREFLIGHTS = "preflights";
var LAYER_SHORTCUTS = "shortcuts";
var LAYER_IMPORTS = "imports";
var DEFAULT_LAYERS = {
  [LAYER_IMPORTS]: -200,
  [LAYER_PREFLIGHTS]: -100,
  [LAYER_SHORTCUTS]: -10,
  [LAYER_DEFAULT]: 0
};
var defaultSplitRE = /[\\:]?[\s'"`;{}]+/g;
function splitCode(code) {
  return code.split(defaultSplitRE);
}
var extractorSplit = {
  name: "@unocss/core/extractor-split",
  order: 0,
  extract({ code }) {
    return splitCode(code);
  }
};
function toArray(value = []) {
  return Array.isArray(value) ? value : [value];
}
function uniq(value) {
  return Array.from(new Set(value));
}
function uniqueBy(array, equalFn) {
  return array.reduce((acc, cur) => {
    if (acc.findIndex((item) => equalFn(cur, item)) === -1)
      acc.push(cur);
    return acc;
  }, []);
}
function isString(s) {
  return typeof s === "string";
}
var CountableSet = class extends Set {
  _map = /* @__PURE__ */ new Map;
  constructor(values) {
    super();
    if (values)
      for (const key of values)
        this.add(key);
  }
  add(key) {
    this._map.set(key, (this._map.get(key) ?? 0) + 1);
    return super.add(key);
  }
  delete(key) {
    if (!this._map.has(key))
      return false;
    this._map.delete(key);
    return super.delete(key);
  }
  clear() {
    this._map.clear();
    super.clear();
  }
  getCount(key) {
    return this._map.get(key) ?? 0;
  }
  setCount(key, count) {
    this._map.set(key, count);
    return super.add(key);
  }
};
function isCountableSet(value) {
  return value instanceof CountableSet;
}
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function escapeSelector(str) {
  const length = str.length;
  let index = -1;
  let codeUnit;
  let result = "";
  const firstCodeUnit = str.charCodeAt(0);
  while (++index < length) {
    codeUnit = str.charCodeAt(index);
    if (codeUnit === 0) {
      result += "�";
      continue;
    }
    if (codeUnit === 37) {
      result += "\\%";
      continue;
    }
    if (codeUnit === 44) {
      result += "\\,";
      continue;
    }
    if (codeUnit >= 1 && codeUnit <= 31 || codeUnit === 127 || index === 0 && codeUnit >= 48 && codeUnit <= 57 || index === 1 && codeUnit >= 48 && codeUnit <= 57 && firstCodeUnit === 45) {
      result += `\\${codeUnit.toString(16)} `;
      continue;
    }
    if (index === 0 && length === 1 && codeUnit === 45) {
      result += `\\${str.charAt(index)}`;
      continue;
    }
    if (codeUnit >= 128 || codeUnit === 45 || codeUnit === 95 || codeUnit >= 48 && codeUnit <= 57 || codeUnit >= 65 && codeUnit <= 90 || codeUnit >= 97 && codeUnit <= 122) {
      result += str.charAt(index);
      continue;
    }
    result += `\\${str.charAt(index)}`;
  }
  return result;
}
var e = escapeSelector;
function createNanoEvents() {
  return {
    events: {},
    emit(event, ...args) {
      (this.events[event] || []).forEach((i) => i(...args));
    },
    on(event, cb) {
      (this.events[event] = this.events[event] || []).push(cb);
      return () => this.events[event] = (this.events[event] || []).filter((i) => i !== cb);
    }
  };
}
var validateFilterRE = /[\w\u00A0-\uFFFF%-?]/;
function isValidSelector(selector = "") {
  return validateFilterRE.test(selector);
}
function normalizeVariant(variant) {
  return typeof variant === "function" ? { match: variant } : variant;
}
function isRawUtil(util) {
  return util.length === 3;
}
function notNull(value) {
  return value != null;
}
function noop() {}
var TwoKeyMap = class {
  _map = /* @__PURE__ */ new Map;
  get(key1, key2) {
    const m2 = this._map.get(key1);
    if (m2)
      return m2.get(key2);
  }
  getFallback(key1, key2, fallback) {
    let m2 = this._map.get(key1);
    if (!m2) {
      m2 = /* @__PURE__ */ new Map;
      this._map.set(key1, m2);
    }
    if (!m2.has(key2))
      m2.set(key2, fallback);
    return m2.get(key2);
  }
  set(key1, key2, value) {
    let m2 = this._map.get(key1);
    if (!m2) {
      m2 = /* @__PURE__ */ new Map;
      this._map.set(key1, m2);
    }
    m2.set(key2, value);
    return this;
  }
  has(key1, key2) {
    return this._map.get(key1)?.has(key2);
  }
  delete(key1, key2) {
    return this._map.get(key1)?.delete(key2) || false;
  }
  deleteTop(key1) {
    return this._map.delete(key1);
  }
  map(fn) {
    return Array.from(this._map.entries()).flatMap(([k1, m2]) => Array.from(m2.entries()).map(([k2, v]) => {
      return fn(v, k1, k2);
    }));
  }
};
var BetterMap = class extends Map {
  getFallback(key, fallback) {
    const v = this.get(key);
    if (v === undefined) {
      this.set(key, fallback);
      return fallback;
    }
    return v;
  }
  map(mapFn) {
    const result = [];
    this.forEach((v, k) => {
      result.push(mapFn(v, k));
    });
    return result;
  }
  flatMap(mapFn) {
    const result = [];
    this.forEach((v, k) => {
      result.push(...mapFn(v, k));
    });
    return result;
  }
};
function normalizeCSSEntries(obj) {
  if (isString(obj))
    return obj;
  return (!Array.isArray(obj) ? Object.entries(obj) : obj).filter((i) => i[1] != null);
}
function normalizeCSSValues(obj) {
  if (Array.isArray(obj)) {
    if (obj.some((i) => !Array.isArray(i) || Array.isArray(i[0])))
      return obj.map((i) => normalizeCSSEntries(i));
    else
      return [obj];
  } else
    return [normalizeCSSEntries(obj)];
}
function clearIdenticalEntries(entry) {
  return entry.filter(([k, v], idx) => {
    if (k.startsWith("$$"))
      return false;
    for (let i = idx - 1;i >= 0; i--)
      if (entry[i][0] === k && entry[i][1] === v)
        return false;
    return true;
  });
}
var VirtualKey = "__virtual_key__";
function entriesToCss(arr) {
  if (arr == null)
    return "";
  return clearIdenticalEntries(arr).map(([key, value]) => {
    if (value == null || typeof value === "function")
      return;
    if (key === "__virtual_key__")
      return value;
    if (breaksOutOfDeclaration(String(value)))
      return;
    return `${key}:${value};`;
  }).filter(Boolean).join("");
}
function breaksOutOfDeclaration(value) {
  let quote;
  for (let i = 0;i < value.length; i++) {
    const c = value[i];
    if (quote) {
      if (c === "\\")
        i += 1;
      else if (c === quote)
        quote = undefined;
    } else if (c === '"' || c === "'" || c === "`")
      quote = c;
    else if (c === "{" || c === "}")
      return true;
  }
  return false;
}
function isObject(item) {
  return item && typeof item === "object" && !Array.isArray(item);
}
function mergeDeep(original, patch, mergeArray = false) {
  const o = original;
  const p = patch;
  if (Array.isArray(p)) {
    if (mergeArray && Array.isArray(p))
      return [...o, ...p];
    else
      return [...p];
  }
  const output = { ...o };
  if (isObject(o) && isObject(p))
    Object.keys(p).forEach((key) => {
      if (isObject(o[key]) && isObject(p[key]) || Array.isArray(o[key]) && Array.isArray(p[key]))
        output[key] = mergeDeep(o[key], p[key], mergeArray);
      else
        Object.assign(output, { [key]: p[key] });
    });
  return output;
}
function clone(val) {
  let k, out, tmp;
  if (Array.isArray(val)) {
    out = Array.from({ length: k = val.length });
    while (k--)
      out[k] = (tmp = val[k]) && typeof tmp === "object" ? clone(tmp) : tmp;
    return out;
  }
  if (Object.prototype.toString.call(val) === "[object Object]") {
    out = {};
    for (k in val)
      if (k === "__proto__")
        Object.defineProperty(out, k, {
          value: clone(val[k]),
          configurable: true,
          enumerable: true,
          writable: true
        });
      else
        out[k] = (tmp = val[k]) && typeof tmp === "object" ? clone(tmp) : tmp;
    return out;
  }
  return val;
}
function isStaticRule(rule) {
  return isString(rule[0]);
}
function isStaticShortcut(sc) {
  return isString(sc[0]);
}
var regexCache = {};
function splitVariantGroupBody(body) {
  const items = [];
  let start = -1;
  let depth = 0;
  let quote = "";
  let escaped = false;
  const push = (end) => {
    if (start >= 0)
      items.push({
        index: start,
        value: body.slice(start, end)
      });
    start = -1;
  };
  for (let i = 0;i < body.length; i++) {
    const char = body[i];
    if (quote) {
      if (escaped)
        escaped = false;
      else if (char === "\\")
        escaped = true;
      else if (char === quote)
        quote = "";
      continue;
    }
    if (depth > 0 && (char === "'" || char === '"')) {
      if (start < 0)
        start = i;
      quote = char;
      continue;
    }
    if (char === "[") {
      if (start < 0)
        start = i;
      depth++;
      continue;
    }
    if (char === "]") {
      if (start < 0)
        start = i;
      if (depth)
        depth--;
      continue;
    }
    if (/\s/.test(char) && depth === 0)
      push(i);
    else if (start < 0)
      start = i;
  }
  push(body.length);
  return items;
}
function makeRegexClassGroup(separators = ["-", ":"]) {
  const key = separators.map((s) => escapeRegExp(s)).join("|");
  if (!regexCache[key]) {
    const nestedBracket = "\\[[^\\[\\]]*\\]";
    const quotedValue = `'(?:\\\\.|[^'\\\\])*'|"(?:\\\\.|[^"\\\\])*"`;
    const prefixBracket = `\\[(?:[^\\s\\[\\]]|${nestedBracket})*\\]`;
    const bodyBracket = `\\[(?:[^\\[\\]'"]|${quotedValue}|${nestedBracket})*\\]`;
    regexCache[key] = new RegExp(`((?:[!@*<~\\w+:_-]|${prefixBracket})+?)(${key})\\(((?:[~!<>@*\\w\\s:/\\\\,%#.$?-]|${bodyBracket})+?)\\)(?!\\s*?=>)`, "gm");
  }
  regexCache[key].lastIndex = 0;
  return regexCache[key];
}
function parseVariantGroup(str, separators = ["-", ":"], depth = 5) {
  const regexClassGroup = makeRegexClassGroup(separators);
  let hasChanged;
  let content = str.toString();
  const prefixes = /* @__PURE__ */ new Set;
  const groupsByOffset = /* @__PURE__ */ new Map;
  do {
    hasChanged = false;
    content = content.replace(regexClassGroup, (from, pre, sep, body, groupOffset) => {
      if (!separators.includes(sep))
        return from;
      hasChanged = true;
      prefixes.add(pre + sep);
      const bodyOffset = groupOffset + pre.length + sep.length + 1;
      const group = {
        length: from.length,
        items: []
      };
      groupsByOffset.set(groupOffset, group);
      for (const itemMatch of splitVariantGroupBody(body)) {
        const itemOffset = bodyOffset + itemMatch.index;
        let innerItems = groupsByOffset.get(itemOffset)?.items;
        if (innerItems)
          groupsByOffset.delete(itemOffset);
        else
          innerItems = [{
            offset: itemOffset,
            length: itemMatch.value.length,
            className: itemMatch.value
          }];
        for (const item of innerItems) {
          item.className = item.className === "~" ? sep === ":" ? `${pre}${sep}~` : pre : item.className.replace(/^(!?)(.*)/, `$1${pre}${sep}$2`);
          group.items.push(item);
        }
      }
      return "$".repeat(from.length);
    });
    depth -= 1;
  } while (hasChanged && depth);
  let expanded;
  const groupsInOrder = [...groupsByOffset].sort(([a], [b]) => a - b);
  if (typeof str === "string") {
    expanded = "";
    let prevOffset = 0;
    for (const [offset, group] of groupsInOrder) {
      expanded += str.slice(prevOffset, offset);
      expanded += group.items.map((item) => item.className).join(" ");
      prevOffset = offset + group.length;
    }
    expanded += str.slice(prevOffset);
  } else {
    expanded = str;
    for (const [offset, group] of groupsInOrder)
      expanded.overwrite(offset, offset + group.length, group.items.map((item) => item.className).join(" "));
  }
  return {
    prefixes: Array.from(prefixes),
    hasChanged,
    groupsByOffset,
    get expanded() {
      return expanded.toString();
    }
  };
}
function expandVariantGroup(str, separators = ["-", ":"], depth = 5) {
  const res = parseVariantGroup(str, separators, depth);
  return typeof str === "string" ? res.expanded : str;
}
var warned = /* @__PURE__ */ new Set;
function warnOnce(msg) {
  if (warned.has(msg))
    return;
  console.warn("[unocss]", msg);
  warned.add(msg);
}
function resolveShortcuts(shortcuts) {
  return toArray(shortcuts).flatMap((s) => {
    if (Array.isArray(s))
      return [s];
    return Object.entries(s);
  });
}
function createDynamicRuleFilters(rules) {
  const filterSources = /* @__PURE__ */ new Map;
  const fallback = [];
  for (const rule of rules) {
    const [matcher, , meta] = rule;
    if (meta?.prefix || matcher.global || matcher.sticky || /\\(?:[1-9]|k<)|\(\?</.test(matcher.source)) {
      fallback.push(rule);
      continue;
    }
    const sources = filterSources.get(matcher.flags) ?? [];
    sources.push(`(?:${matcher.source})`);
    filterSources.set(matcher.flags, sources);
  }
  try {
    return {
      fallback,
      filters: Array.from(filterSources, ([flags, sources]) => new RegExp(sources.join("|"), flags))
    };
  } catch {
    return {
      fallback: [...rules],
      filters: []
    };
  }
}
var __RESOLVED = "_uno_resolved";
async function resolvePreset(presetInput) {
  let preset = typeof presetInput === "function" ? await presetInput() : await presetInput;
  if (__RESOLVED in preset)
    return preset;
  preset = { ...preset };
  Object.defineProperty(preset, __RESOLVED, {
    value: true,
    enumerable: false
  });
  const shortcuts = preset.shortcuts ? resolveShortcuts(preset.shortcuts) : undefined;
  preset.shortcuts = shortcuts;
  if (preset.prefix || preset.layer) {
    const apply = (i) => {
      if (!i[2])
        i[2] = {};
      const meta = i[2];
      if (meta.prefix == null && preset.prefix)
        meta.prefix = toArray(preset.prefix);
      if (meta.layer == null && preset.layer)
        meta.layer = preset.layer;
    };
    shortcuts?.forEach(apply);
    preset.rules?.forEach(apply);
  }
  return preset;
}
async function resolvePresets(preset) {
  const root = await resolvePreset(preset);
  if (!root.presets)
    return [root];
  return [root, ...(await Promise.all((root.presets || []).flatMap(toArray).flatMap(resolvePresets))).flat()];
}
function mergeContentOptions(optionsArray) {
  if (optionsArray.length === 0)
    return {};
  const pipelineIncludes = [];
  const pipelineExcludes = [];
  let pipelineDisabled = false;
  const filesystem = [];
  const inline = [];
  for (const options of optionsArray) {
    if (options.pipeline === false) {
      pipelineDisabled = true;
      break;
    } else {
      if (options.pipeline?.include)
        pipelineIncludes.push(options.pipeline.include);
      if (options.pipeline?.exclude)
        pipelineExcludes.push(options.pipeline.exclude);
    }
    if (options.filesystem)
      filesystem.push(options.filesystem);
    if (options.inline)
      inline.push(options.inline);
  }
  const mergedContent = { pipeline: pipelineDisabled ? false : {
    include: uniq(mergeFilterPatterns(...pipelineIncludes)),
    exclude: uniq(mergeFilterPatterns(...pipelineExcludes))
  } };
  if (filesystem.length)
    mergedContent.filesystem = uniq(filesystem.flat());
  if (inline.length)
    mergedContent.inline = uniq(inline.flat());
  return mergedContent;
}
async function resolveConfig(userConfig = {}, defaults = {}) {
  const config = Object.assign({}, defaults, userConfig);
  const rawPresets = uniqueBy((await Promise.all((config.presets || []).flatMap(toArray).flatMap(resolvePresets))).flat(), (a, b) => a.name === b.name);
  const sortedPresets = [
    ...rawPresets.filter((p) => p.enforce === "pre"),
    ...rawPresets.filter((p) => !p.enforce),
    ...rawPresets.filter((p) => p.enforce === "post")
  ];
  const sources = [...sortedPresets, config];
  const sourcesReversed = [...sources].reverse();
  const layers = Object.assign({}, DEFAULT_LAYERS, ...sources.map((i) => i.layers));
  function getMerged(key) {
    return uniq(sources.flatMap((p) => toArray(p[key] || [])));
  }
  const extractors = getMerged("extractors");
  let extractorDefault = sourcesReversed.find((i) => i.extractorDefault !== undefined)?.extractorDefault;
  if (extractorDefault === undefined)
    extractorDefault = extractorSplit;
  if (extractorDefault && !extractors.includes(extractorDefault))
    extractors.unshift(extractorDefault);
  extractors.sort((a, b) => (a.order || 0) - (b.order || 0));
  const rules = getMerged("rules");
  const rulesSize = rules.length;
  const rulesStaticMap = {};
  const rulesDynamic = [];
  for (const [index, rule] of rules.entries()) {
    const meta = rule[2] ?? (rule[2] = {});
    meta.__index = index;
    if (isStaticRule(rule))
      toArray(meta.prefix ?? "").forEach((prefix) => {
        rulesStaticMap[prefix + rule[0]] = rule;
      });
    else
      rulesDynamic.unshift(rule);
  }
  const autocomplete = {
    templates: uniq(sources.flatMap((p) => toArray(p.autocomplete?.templates))),
    extractors: sources.flatMap((p) => toArray(p.autocomplete?.extractors)).sort((a, b) => (a.order || 0) - (b.order || 0)),
    shorthands: mergeAutocompleteShorthands(sources.map((p) => p.autocomplete?.shorthands || {}))
  };
  let separators = getMerged("separators");
  if (!separators.length)
    separators = [":", "-"];
  const content = mergeContentOptions(getMerged("content"));
  const resolved = {
    mergeSelectors: true,
    warn: true,
    sortLayers: (layers) => layers,
    ...config,
    blocklist: getMerged("blocklist"),
    presets: sortedPresets,
    envMode: config.envMode || "build",
    shortcutsLayer: config.shortcutsLayer || "shortcuts",
    layers,
    theme: mergeThemes(sources.map((p) => p.theme)),
    rules,
    rulesSize,
    rulesDynamic,
    rulesStaticMap,
    preprocess: getMerged("preprocess"),
    postprocess: getMerged("postprocess"),
    preflights: getMerged("preflights"),
    autocomplete,
    variants: getMerged("variants").map(normalizeVariant).sort((a, b) => (a.order || 0) - (b.order || 0)),
    shortcuts: resolveShortcuts(getMerged("shortcuts")).reverse(),
    extractors,
    safelist: getMerged("safelist"),
    separators,
    details: config.details ?? config.envMode === "dev",
    content,
    transformers: uniqueBy(getMerged("transformers"), (a, b) => a.name === b.name),
    processors: uniqueBy(getMerged("processors"), (a, b) => a.name === b.name)
  };
  const extendThemes = getMerged("extendTheme");
  for (const extendTheme of extendThemes)
    resolved.theme = extendTheme(resolved.theme, resolved) || resolved.theme;
  for (const p of sources)
    p?.configResolved?.(resolved);
  resolved.rulesDynamicFilter = createDynamicRuleFilters(resolved.rulesDynamic);
  return resolved;
}
function mergeThemes(themes) {
  return themes.map((theme) => theme ? clone(theme) : {}).reduce((a, b) => mergeDeep(a, b), {});
}
function mergeAutocompleteShorthands(shorthands) {
  return shorthands.reduce((a, b) => {
    const rs = {};
    for (const key in b) {
      const value = b[key];
      if (Array.isArray(value))
        rs[key] = `(${value.join("|")})`;
      else
        rs[key] = value;
    }
    return {
      ...a,
      ...rs
    };
  }, {});
}
function mergeFilterPatterns(...filterPatterns) {
  return filterPatterns.flatMap(flatternFilterPattern);
}
function flatternFilterPattern(pattern) {
  return Array.isArray(pattern) ? pattern : pattern ? [pattern] : [];
}
function definePreset(preset) {
  return preset;
}
var version2 = "66.11.0";
var symbols = {
  shortcutsNoMerge: "$$symbol-shortcut-no-merge",
  noMerge: "$$symbol-no-merge",
  noScope: "$$symbol-no-scope",
  variants: "$$symbol-variants",
  parent: "$$symbol-parent",
  selector: "$$symbol-selector",
  layer: "$$symbol-layer",
  sort: "$$symbol-sort",
  body: "$$symbol-body"
};
var TOKEN_PARSE_BATCH_SIZE = 4096;
var TokenProcessor = class {
  cache = /* @__PURE__ */ new Map;
  blocked = /* @__PURE__ */ new Set;
  parentOrders = /* @__PURE__ */ new Map;
  activatedRules = /* @__PURE__ */ new Set;
  async parse(generator, raw, alias) {
    if (this.blocked.has(raw))
      return;
    const cacheKey = `${raw}${alias ? ` ${alias}` : ""}`;
    if (this.cache.has(cacheKey))
      return this.cache.get(cacheKey);
    const current = generator.config.preprocess.reduce((acc, p) => p(acc) ?? acc, raw);
    if (generator.isBlocked(current)) {
      this.blocked.add(raw);
      this.cache.set(cacheKey, null);
      return;
    }
    const variantResults = await generator.matchVariants(raw, current);
    if (variantResults.every((i) => !i || generator.isBlocked(i[1]))) {
      this.blocked.add(raw);
      this.cache.set(cacheKey, null);
      return;
    }
    const data = (await Promise.all(variantResults.map(async (matched) => {
      const context = generator.makeContext(raw, [
        alias || matched[0],
        matched[1],
        matched[2],
        matched[3]
      ]);
      if (generator.config.details)
        context.variants = [...matched[3]];
      const expanded = await generator.expandShortcut(context.currentSelector, context, 5, true);
      return expanded ? await generator.stringifyShortcuts(context.variantMatch, context, expanded[0], expanded[1]) : (await generator.parseUtil(context.variantMatch, context))?.flatMap((i) => generator.stringifyUtil(i, context)).filter(notNull);
    }))).flat().filter(notNull);
    this.cache.set(cacheKey, data.length ? data : null);
    return data.length ? data : undefined;
  }
  isBlocked(raw, blocklist) {
    if (!raw)
      return true;
    for (const rule of blocklist) {
      const value = Array.isArray(rule) ? rule[0] : rule;
      if (typeof value === "function" ? value(raw) : isString(value) ? value === raw : value.test(raw))
        return true;
    }
    return false;
  }
  getBlocked(raw, blocklist) {
    const rule = blocklist.find((e) => {
      const value = Array.isArray(e) ? e[0] : e;
      return typeof value === "function" ? value(raw) : isString(value) ? value === raw : value.test(raw);
    });
    return rule ? Array.isArray(rule) ? rule : [rule, undefined] : undefined;
  }
  setParentOrder(parent, order) {
    this.parentOrders.set(parent, order);
  }
  getParentOrder(parent) {
    return this.parentOrders.get(parent);
  }
  activateRule(rule) {
    this.activatedRules.add(rule);
  }
  getActivatedRules() {
    return this.activatedRules;
  }
  getCachedTokens(input) {
    return Array.from(this.cache).filter(([token, result]) => result && token.startsWith(input)).map(([token]) => token);
  }
  getCachedAliases(token) {
    const target = this.cache.get(token);
    if (!target)
      return;
    return Array.from(this.cache).filter(([, utilities]) => utilities?.length === target.length && utilities.every((utility, index) => utility[2] === target[index][2])).map(([alias]) => alias);
  }
  block(tokens) {
    for (const token of tokens)
      this.blocked.add(token);
  }
  invalidate(token) {
    this.cache.delete(token);
    this.blocked.delete(token);
  }
};
var UnoGeneratorInternal = class UnoGeneratorInternal {
  userConfig;
  defaults;
  version = version2;
  events = createNanoEvents();
  config = undefined;
  tokenProcessor = new TokenProcessor;
  constructor(userConfig = {}, defaults = {}) {
    this.userConfig = userConfig;
    this.defaults = defaults;
  }
  static async create(userConfig = {}, defaults = {}) {
    const uno = new UnoGeneratorInternal(userConfig, defaults);
    uno.config = await resolveConfig(uno.userConfig, uno.defaults);
    uno.events.emit("config", uno.config);
    return uno;
  }
  async setConfig(userConfig, defaults) {
    if (!userConfig)
      return;
    if (defaults)
      this.defaults = defaults;
    this.userConfig = userConfig;
    this.config = await resolveConfig(userConfig, this.defaults);
    this.resetTokenProcessing();
    this.events.emit("config", this.config);
  }
  async applyExtractors(code, id, extracted = /* @__PURE__ */ new Set) {
    const context = {
      original: code,
      code,
      id,
      extracted,
      envMode: this.config.envMode
    };
    for (const extractor of this.config.extractors) {
      const result = await extractor.extract?.(context);
      if (!result)
        continue;
      if (isCountableSet(result) && isCountableSet(extracted))
        for (const token of result)
          extracted.setCount(token, extracted.getCount(token) + result.getCount(token));
      else
        for (const token of result)
          extracted.add(token);
    }
    return extracted;
  }
  makeContext(raw, applied) {
    const context = {
      rawSelector: raw,
      currentSelector: applied[1],
      theme: this.config.theme,
      generator: this,
      symbols,
      variantHandlers: applied[2],
      constructCSS: (...args) => this.constructCustomCSS(context, ...args),
      variantMatch: applied
    };
    return context;
  }
  resetTokenProcessing() {
    this.tokenProcessor = new TokenProcessor;
  }
  getParentOrder(parent) {
    return this.tokenProcessor.getParentOrder(parent);
  }
  getActivatedRules() {
    return new Set(this.tokenProcessor.getActivatedRules());
  }
  getCachedTokens(input) {
    return this.tokenProcessor.getCachedTokens(input);
  }
  getCachedAliases(token) {
    return this.tokenProcessor.getCachedAliases(token);
  }
  blockTokens(tokens) {
    this.tokenProcessor.block(tokens);
  }
  invalidateToken(token) {
    this.tokenProcessor.invalidate(token);
  }
  async parseToken(raw, alias) {
    return this.tokenProcessor.parse(this, raw, alias);
  }
  async generate(input, options = {}) {
    const { id, scope, preflights = true, safelist = true, minify = false, extendedInfo = false } = options;
    const tokens = isString(input) ? await this.applyExtractors(input, id, extendedInfo ? new CountableSet : /* @__PURE__ */ new Set) : Array.isArray(input) ? new Set(input) : input;
    if (safelist) {
      const safelistContext = {
        generator: this,
        theme: this.config.theme
      };
      this.config.safelist.flatMap((s) => typeof s === "function" ? s(safelistContext) : s).forEach((s) => {
        const trimmedS = s.trim();
        if (trimmedS && !tokens.has(trimmedS))
          tokens.add(trimmedS);
      });
    }
    const nl = minify ? "" : `
`;
    const layerSet = /* @__PURE__ */ new Set([LAYER_DEFAULT]);
    const matched = extendedInfo ? /* @__PURE__ */ new Map : /* @__PURE__ */ new Set;
    const sheet = /* @__PURE__ */ new Map;
    let preflightsMap = {};
    const tokenList = Array.from(tokens);
    for (let offset = 0;offset < tokenList.length; offset += TOKEN_PARSE_BATCH_SIZE) {
      const batchSize = Math.min(TOKEN_PARSE_BATCH_SIZE, tokenList.length - offset);
      const tokenPromises = [];
      for (let index = 0;index < batchSize; index++) {
        const raw = tokenList[offset + index];
        tokenPromises[index] = (async () => {
          if (matched.has(raw))
            return;
          const payload = await this.parseToken(raw);
          if (payload == null)
            return;
          if (matched instanceof Map)
            matched.set(raw, {
              data: payload,
              count: isCountableSet(tokens) ? tokens.getCount(raw) : -1
            });
          else
            matched.add(raw);
          for (const item of payload) {
            const parent = item[3] || "";
            const layer = item[4]?.layer;
            if (!sheet.has(parent))
              sheet.set(parent, []);
            sheet.get(parent).push(item);
            if (layer)
              layerSet.add(layer);
          }
        })();
      }
      await Promise.all(tokenPromises);
    }
    await (async () => {
      if (!preflights)
        return;
      const preflightContext = {
        generator: this,
        theme: this.config.theme
      };
      const preflightLayerSet = /* @__PURE__ */ new Set([]);
      this.config.preflights.forEach(({ layer = LAYER_PREFLIGHTS }) => {
        layerSet.add(layer);
        preflightLayerSet.add(layer);
      });
      preflightsMap = Object.fromEntries(await Promise.all(Array.from(preflightLayerSet).map(async (layer) => {
        return [layer, (await Promise.all(this.config.preflights.filter((i) => (i.layer || "preflights") === layer).map(async (i) => await i.getCSS(preflightContext)))).filter(Boolean).join(nl)];
      })));
    })();
    const sortLayers = (layers) => this.config.sortLayers(layers.sort((a, b) => (this.config.layers[a] ?? 0) - (this.config.layers[b] ?? 0) || a.localeCompare(b)));
    const layers = sortLayers(Array.from(layerSet));
    const rawLayerCache = {};
    const processedLayerCache = {};
    const outputCssLayers = this.config.outputToCssLayers;
    const getLayerAlias = (layer) => {
      let alias = layer;
      if (typeof outputCssLayers === "object")
        alias = outputCssLayers.cssLayerName?.(layer);
      return alias === null ? null : alias ?? layer;
    };
    const getRawLayer = (layer = LAYER_DEFAULT) => {
      if (rawLayerCache[layer] != null)
        return rawLayerCache[layer];
      let css = Array.from(sheet).sort((a, b) => (this.tokenProcessor.getParentOrder(a[0]) ?? 0) - (this.tokenProcessor.getParentOrder(b[0]) ?? 0) || a[0]?.localeCompare(b[0] || "") || 0).map(([parent, items]) => {
        const sorted = items.filter((i) => (i[4]?.layer || "default") === layer).sort((a, b) => {
          return a[0] - b[0] || (a[4]?.sort || 0) - (b[4]?.sort || 0) || a[5]?.currentSelector?.localeCompare(b[5]?.currentSelector ?? "") || a[1]?.localeCompare(b[1] || "") || a[2]?.localeCompare(b[2] || "") || 0;
        }).map(([, selector, body, , meta, , variantNoMerge]) => {
          return [
            [[(selector && !meta?.noScope ? applyScope(selector, scope) : selector) ?? "", meta?.sort ?? 0]],
            body,
            !!(variantNoMerge ?? meta?.noMerge)
          ];
        });
        if (!sorted.length)
          return;
        sorted.reverse();
        const mergedRules = /* @__PURE__ */ new Set;
        if (this.config.mergeSelectors) {
          const mergeIndex = /* @__PURE__ */ new Map;
          for (let i = sorted.length - 1;i >= 0; i--) {
            const rule = sorted[i];
            const [selectorSortPair, body, noMerge] = rule;
            if (noMerge)
              continue;
            const selectorIndex = selectorSortPair ? 1 : 0;
            const candidates = mergeIndex.get(body) || [undefined, undefined];
            const candidate = candidates[selectorIndex];
            if (candidate) {
              if (selectorSortPair && candidate[0])
                candidate[0].push(...selectorSortPair);
              mergedRules.add(rule);
            } else {
              candidates[selectorIndex] = rule;
              mergeIndex.set(body, candidates);
            }
          }
        }
        const ruleLines = sorted.map(([selectorSortPair, body], idx) => {
          if (mergedRules.has(sorted[idx]))
            return null;
          const selectors = selectorSortPair ? uniq(selectorSortPair.sort((a, b) => a[1] - b[1] || a[0]?.localeCompare(b[0] || "") || 0).map((pair) => pair[0]).filter(Boolean)) : [];
          return selectors.length ? `${selectors.join(`,${nl}`)}{${body}}` : body;
        }).filter(Boolean);
        const css = Array.from(new Set(ruleLines)).reverse().join(nl);
        if (!parent)
          return css;
        return wrapWithParent(parent, css, nl);
      }).filter(Boolean).join(nl);
      if (preflights)
        css = [preflightsMap[layer], css].filter(Boolean).join(nl);
      if (!css)
        return rawLayerCache[layer] = "";
      let alias;
      if (outputCssLayers) {
        alias = getLayerAlias(layer);
        if (alias !== null)
          css = `@layer ${alias}{${nl}${css}${nl}}`;
      }
      css = (minify ? "" : `/* layer: ${layer}${alias && alias !== layer ? `, alias: ${alias}` : ""} */${nl}`) + css;
      return rawLayerCache[layer] = css;
    };
    const processors = this.config.processors?.slice().sort((a, b) => (a.order || 0) - (b.order || 0)) ?? [];
    const processLayer = async (css, layer) => {
      let processed = css;
      const context = {
        layer,
        theme: this.config.theme,
        envMode: this.config.envMode || "build"
      };
      for (const processor of processors)
        processed = await processor.process(processed, context);
      return processed;
    };
    const getLayer = (layer = LAYER_DEFAULT) => {
      return processedLayerCache[layer] ?? getRawLayer(layer);
    };
    const getLayers = (includes = layers, excludes) => {
      const layers2 = includes.filter((i) => !excludes?.includes(i));
      const css = layers2.map((layer) => getLayer(layer)).filter(Boolean);
      if (outputCssLayers) {
        let layerNames = layers2;
        if (typeof outputCssLayers === "object" && outputCssLayers.allLayers)
          layerNames = sortLayers(Object.keys(this.config.layers));
        if (layerNames.length > 0)
          css.unshift(`@layer ${layerNames.map(getLayerAlias).filter(notNull).join(", ")};`);
      }
      return css.join(nl);
    };
    const setLayer = async (layer, callback) => {
      const raw = await callback(getRawLayer(layer));
      const processed = await processLayer(raw, layer);
      rawLayerCache[layer] = raw;
      processedLayerCache[layer] = processed;
      return processed;
    };
    await Promise.all(layers.map(async (layer) => {
      const raw = getRawLayer(layer);
      processedLayerCache[layer] = raw ? await processLayer(raw, layer) : raw;
    }));
    return {
      get css() {
        return getLayers();
      },
      layers,
      matched,
      getLayers,
      getLayer,
      setLayer
    };
  }
  async matchVariants(raw, current) {
    const context = {
      rawSelector: raw,
      theme: this.config.theme,
      generator: this
    };
    const match = async (result) => {
      let applied = true;
      const [, , handlers, variants] = result;
      while (applied) {
        applied = false;
        const processed = result[1];
        for (const v of this.config.variants) {
          if (!v.multiPass && variants.has(v))
            continue;
          let handler = await v.match(processed, context);
          if (!handler)
            continue;
          if (isString(handler)) {
            if (handler === processed)
              continue;
            handler = { matcher: handler };
          }
          if (Array.isArray(handler)) {
            if (!handler.length)
              continue;
            if (handler.length === 1)
              handler = handler[0];
            else {
              if (v.multiPass)
                throw new Error("multiPass can not be used together with array return variants");
              const clones = handler.map((h) => {
                const _processed = h.matcher ?? processed;
                const _handlers = [h, ...handlers];
                const _variants = new Set(variants);
                _variants.add(v);
                return [
                  result[0],
                  _processed,
                  _handlers,
                  _variants
                ];
              });
              return (await Promise.all(clones.map((c) => match(c)))).flat();
            }
          }
          result[1] = handler.matcher ?? processed;
          handlers.unshift(handler);
          variants.add(v);
          applied = true;
          break;
        }
        if (!applied)
          break;
        if (handlers.length > 500)
          throw new Error(`Too many variants applied to "${raw}"`);
      }
      return [result];
    };
    return await match([
      raw,
      current || raw,
      [],
      /* @__PURE__ */ new Set
    ]);
  }
  applyVariants(parsed, variantHandlers = parsed[4], raw = parsed[1]) {
    const variantContextResult = variantHandlers.slice().sort((a, b) => (a.order || 0) - (b.order || 0)).reduceRight((previous, v) => (input) => {
      const entries = v.body?.(input.entries) || input.entries;
      const parents = Array.isArray(v.parent) ? v.parent : [v.parent, undefined];
      const selector = v.selector?.(input.selector, entries);
      return (v.handle ?? defaultVariantHandler)({
        ...input,
        entries,
        selector: selector || input.selector,
        parent: parents[0] || input.parent,
        parentOrder: parents[1] || input.parentOrder,
        layer: v.layer || input.layer,
        sort: v.sort || input.sort
      }, previous);
    }, (input) => input)({
      prefix: "",
      selector: toEscapedSelector(raw),
      pseudo: "",
      entries: parsed[2]
    });
    const { parent, parentOrder } = variantContextResult;
    if (parent != null && parentOrder != null)
      this.tokenProcessor.setParentOrder(parent, parentOrder);
    const obj = {
      selector: [
        variantContextResult.prefix,
        variantContextResult.selector,
        variantContextResult.pseudo
      ].join(""),
      entries: variantContextResult.entries,
      parent,
      layer: variantContextResult.layer,
      sort: variantContextResult.sort,
      noMerge: variantContextResult.noMerge
    };
    return this.config.postprocess.reduce((utilities, p) => {
      const result = [];
      for (const util of utilities) {
        const processed = p(util);
        if (Array.isArray(processed))
          result.push(...processed.filter(notNull));
        else
          result.push(processed || util);
      }
      return result;
    }, [obj]);
  }
  constructCustomCSS(context, body, overrideSelector) {
    const normalizedBody = normalizeCSSEntries(body);
    if (isString(normalizedBody))
      return normalizedBody;
    return this.applyVariants([
      0,
      overrideSelector || context.rawSelector,
      normalizedBody,
      undefined,
      context.variantHandlers
    ]).map(({ selector, entries, parent }) => {
      const css = `${applyScope(selector)}{${entriesToCss(entries)}}`;
      if (parent)
        return wrapWithParent(parent, css);
      return css;
    }).join("");
  }
  async parseUtil(input, context, internal = false, shortcutPrefix) {
    const variantResults = isString(input) ? await this.matchVariants(input) : [input];
    const parse = async ([raw, processed, variantHandlers]) => {
      if (this.config.details)
        context.rules = context.rules ?? [];
      const scopeContext = {
        ...context,
        variantHandlers
      };
      const staticMatch = this.config.rulesStaticMap[processed];
      if (staticMatch) {
        if (staticMatch[1] && (internal || !staticMatch[2]?.internal))
          return this.resolveCSSResult(raw, staticMatch[1], staticMatch, scopeContext);
      }
      const dynamicRuleFilter = this.config.rulesDynamicFilter;
      const dynamicRules = dynamicRuleFilter?.filters.length && !dynamicRuleFilter.filters.some((filter) => filter.test(processed)) ? dynamicRuleFilter.fallback : this.config.rulesDynamic;
      for (const rule of dynamicRules) {
        const [matcher, handler, meta] = rule;
        if (meta?.internal && !internal)
          continue;
        let unprefixed = processed;
        if (meta?.prefix) {
          const prefixes = toArray(meta.prefix);
          if (shortcutPrefix) {
            const shortcutPrefixes = toArray(shortcutPrefix);
            if (!prefixes.some((i) => shortcutPrefixes.includes(i)))
              continue;
          } else {
            const prefix = prefixes.find((i) => processed.startsWith(i));
            if (prefix == null)
              continue;
            unprefixed = processed.slice(prefix.length);
          }
        }
        const match = unprefixed.match(matcher);
        if (!match)
          continue;
        let result = await handler(match, scopeContext);
        if (!result)
          continue;
        if (typeof result !== "string") {
          if (Symbol.asyncIterator in result) {
            const entries = [];
            for await (const r of result)
              if (r)
                entries.push(r);
            result = entries;
          } else if (Symbol.iterator in result && !Array.isArray(result))
            result = Array.from(result).filter(notNull);
        }
        const resolvedResult = this.resolveCSSResult(raw, result, rule, scopeContext);
        if (resolvedResult)
          return resolvedResult;
      }
    };
    const parsed = (await Promise.all(variantResults.map((i) => parse(i)))).flat().filter((x) => !!x);
    if (!parsed.length)
      return;
    return parsed;
  }
  resolveCSSResult = (raw, result, rule, context) => {
    const entries = normalizeCSSValues(result).filter((i) => i.length);
    if (entries.length) {
      if (this.config.details)
        context.rules.push(rule);
      this.tokenProcessor.activateRule(rule);
      const meta = rule[2];
      return entries.map((css) => {
        if (isString(css))
          return [
            meta.__index,
            css,
            meta
          ];
        let variants = context.variantHandlers;
        let entryMeta = meta;
        const setVariant = (variant) => {
          variants = [variant, ...variants];
        };
        const setMeta = (partial) => {
          entryMeta = {
            ...entryMeta,
            ...partial
          };
        };
        for (const entry of css)
          switch (entry[0]) {
            case symbols.variants:
              if (typeof entry[1] === "function")
                variants = entry[1](variants) || variants;
              else
                variants = [...toArray(entry[1]), ...variants];
              break;
            case symbols.parent:
              setVariant({ parent: entry[1] });
              break;
            case symbols.selector:
              setVariant({ selector: entry[1] });
              break;
            case symbols.layer:
              setVariant({ layer: entry[1] });
              break;
            case symbols.sort:
              setMeta({ sort: entry[1] });
              break;
            case symbols.noMerge:
              setMeta({ noMerge: entry[1] });
              break;
            case symbols.noScope:
              setMeta({ noScope: entry[1] });
              break;
            case symbols.body:
              entry[0] = VirtualKey;
          }
        return [
          meta.__index,
          raw,
          css,
          entryMeta,
          variants
        ];
      });
    }
  };
  stringifyUtil(parsed, context) {
    if (!parsed)
      return;
    if (isRawUtil(parsed))
      return [[
        parsed[0],
        undefined,
        parsed[1],
        undefined,
        parsed[2],
        this.config.details ? context : undefined,
        undefined
      ]];
    const utilities = this.applyVariants(parsed);
    const result = [];
    for (const util of utilities) {
      const { selector, entries, parent, layer: variantLayer, sort: variantSort, noMerge } = util;
      const body = entriesToCss(entries);
      if (!body)
        continue;
      const { layer: metaLayer, sort: metaSort, ...meta } = parsed[3] ?? {};
      const ruleMeta = {
        ...meta,
        layer: variantLayer ?? metaLayer,
        sort: variantSort ?? metaSort
      };
      result.push([
        parsed[0],
        selector,
        body,
        parent,
        ruleMeta,
        this.config.details ? context : undefined,
        noMerge
      ]);
    }
    return result;
  }
  async expandShortcut(input, context, depth = 5, skipVariantMatch = false) {
    if (depth === 0)
      return;
    const recordShortcut = this.config.details ? (s) => {
      context.shortcuts = context.shortcuts ?? [];
      context.shortcuts.push(s);
    } : noop;
    let meta;
    let result;
    let stringResult;
    let inlineResult;
    for (const s of this.config.shortcuts) {
      let unprefixed = input;
      if (s[2]?.prefix) {
        const prefix = toArray(s[2].prefix).find((i) => input.startsWith(i));
        if (prefix == null)
          continue;
        unprefixed = input.slice(prefix.length);
      }
      if (isStaticShortcut(s)) {
        if (s[0] === unprefixed) {
          meta = meta || s[2];
          result = s[1];
          recordShortcut(s);
          break;
        }
      } else {
        const match = unprefixed.match(s[0]);
        if (match)
          result = s[1](match, context);
        if (result) {
          meta = meta || s[2];
          recordShortcut(s);
          break;
        }
      }
    }
    if (result) {
      stringResult = uniq(toArray(result).filter(isString).map((s) => expandVariantGroup(s.trim()).split(/\s+/g)).flat());
      inlineResult = toArray(result).filter((i) => !isString(i)).map((i) => ({
        handles: [],
        value: i
      }));
    }
    if (!result && !skipVariantMatch) {
      const matched = isString(input) ? await this.matchVariants(input) : [input];
      for (const match of matched) {
        const [raw, inputWithoutVariant, handles] = match;
        if (raw !== inputWithoutVariant) {
          const expanded = await this.expandShortcut(inputWithoutVariant, context, depth - 1);
          if (expanded) {
            const matcherIndex = raw.lastIndexOf(inputWithoutVariant);
            stringResult = expanded[0].filter(isString).map((item) => matcherIndex === -1 ? raw : raw.slice(0, matcherIndex) + item + raw.slice(matcherIndex + inputWithoutVariant.length));
            inlineResult = expanded[0].filter((i) => !isString(i)).map((item) => {
              return {
                handles: [...item.handles, ...handles],
                value: item.value
              };
            });
          }
        }
      }
    }
    if (!stringResult?.length && !inlineResult?.length)
      return;
    return [[await Promise.all(toArray(stringResult).map(async (s) => (await this.expandShortcut(s, context, depth - 1))?.[0] || [s])), inlineResult].flat(2).filter((x) => !!x), meta];
  }
  async stringifyShortcuts(parent, context, expanded, meta = { layer: this.config.shortcutsLayer }) {
    const layerMap = new BetterMap;
    const parsed = (await Promise.all(uniq(expanded).map(async (i) => {
      const result = isString(i) ? await this.parseUtil(i, context, true, meta.prefix) : [[
        Number.POSITIVE_INFINITY,
        "{inline}",
        normalizeCSSEntries(i.value),
        undefined,
        i.handles
      ]];
      if (!result && this.config.warn)
        warnOnce(`unmatched utility "${i}" in shortcut "${parent[1]}"`);
      return result || [];
    }))).flat(1).filter(Boolean).sort((a, b) => a[0] - b[0]);
    const [raw, , parentVariants] = parent;
    const rawStringifiedUtil = [];
    for (const item of parsed) {
      if (isRawUtil(item)) {
        rawStringifiedUtil.push([
          item[0],
          undefined,
          item[1],
          undefined,
          item[2],
          context,
          undefined
        ]);
        continue;
      }
      const isNoMerge = Object.fromEntries(item[2])[symbols.shortcutsNoMerge];
      const variants = [...item[4], ...!isNoMerge ? parentVariants : []];
      for (const { selector, entries, parent, sort, noMerge, layer } of this.applyVariants(item, variants, raw))
        layerMap.getFallback(layer ?? meta.layer, new TwoKeyMap).getFallback(selector, parent, [[], item[0]])[0].push([
          entries,
          !!(noMerge ?? item[3]?.noMerge),
          sort ?? 0
        ]);
    }
    return rawStringifiedUtil.concat(layerMap.flatMap((selectorMap, layer) => selectorMap.map(([e, index], selector, joinedParents) => {
      const stringify = (flatten, noMerge, entrySortPair) => {
        const maxSort = Math.max(...entrySortPair.map((e) => e[1]));
        const entriesList = entrySortPair.map((e) => e[0]);
        return (flatten ? [entriesList.flat(1)] : entriesList).map((entries) => {
          const body = entriesToCss(entries);
          if (body)
            return [
              index,
              selector,
              body,
              joinedParents,
              {
                ...meta,
                noMerge,
                sort: maxSort,
                layer
              },
              context,
              undefined
            ];
        });
      };
      return [[e.filter(([, noMerge]) => noMerge).map(([entries, , sort]) => [entries, sort]), true], [e.filter(([, noMerge]) => !noMerge).map(([entries, , sort]) => [entries, sort]), false]].map(([e, noMerge]) => [...stringify(false, noMerge, e.filter(([entries]) => entries.some((entry) => entry[0] === symbols.shortcutsNoMerge))), ...stringify(true, noMerge, e.filter(([entries]) => entries.every((entry) => entry[0] !== symbols.shortcutsNoMerge)))]);
    }).flat(2).filter(Boolean)));
  }
  isBlocked(raw) {
    return this.tokenProcessor.isBlocked(raw, this.config.blocklist);
  }
  getBlocked(raw) {
    return this.tokenProcessor.getBlocked(raw, this.config.blocklist);
  }
};
async function createGenerator(config, defaults) {
  return await UnoGeneratorInternal.create(config, defaults);
}
var regexScopePlaceholder = /\s\$\$\s+/g;
function hasScopePlaceholder(css) {
  return regexScopePlaceholder.test(css);
}
function applyScope(css, scope) {
  if (hasScopePlaceholder(css))
    return css.replace(regexScopePlaceholder, scope ? ` ${scope} ` : " ");
  else
    return scope ? `${scope} ${css}` : css;
}
function wrapWithParent(parent, css, nl = "") {
  const parents = parent.split(" $$ ");
  return `${parents.join("{")}{${nl}${css}${nl}${"}".repeat(parents.length)}`;
}
var attributifyRe = /^\[(.+?)(~?=)"(.*)"\]$/;
function toEscapedSelector(raw) {
  if (attributifyRe.test(raw))
    return raw.replace(attributifyRe, (_, n, s, i) => `[${e(n)}${s}"${e(i)}"]`);
  return `.${e(raw)}`;
}
function defaultVariantHandler(input, next) {
  return next(input);
}

// node_modules/@unocss/preset-wind4/dist/postprocess.mjs
function important({ important: option }) {
  if (option == null || option === false)
    return [];
  const wrapWithIs = (selector) => {
    if (selector.startsWith(":is(") && selector.endsWith(")"))
      return selector;
    if (selector.includes("::"))
      return selector.replace(/(.*?)((?:\s\*)?::.*)/, ":is($1)$2");
    return `:is(${selector})`;
  };
  return [(util) => {
    if (util.layer === "properties")
      return;
    if (option === true)
      util.entries.forEach((i) => {
        if (i[1] != null && !String(i[1]).endsWith("!important"))
          i[1] += " !important";
      });
    else if (!util.selector.startsWith(option))
      util.selector = `${option} ${wrapWithIs(util.selector)}`;
  }];
}
function varPrefix({ variablePrefix: prefix }) {
  const processor = (obj) => {
    if (obj.layer === "properties")
      obj.selector = obj.selector.replace(/^@property --un-/, `@property --${prefix}`);
    obj.entries.forEach((i) => {
      i[0] = i[0].replace(/^--un-/, `--${prefix}`);
      if (typeof i[1] === "string")
        i[1] = i[1].replace(/var\(--un-/g, `var(--${prefix}`);
    });
  };
  return prefix !== "un-" ? [processor] : [];
}
function postprocessors(options) {
  return [important, varPrefix].flatMap((i) => i(options));
}

// node_modules/@unocss/preset-wind4/dist/rolldown-runtime-BBjsoOtd.mjs
var __defProp2 = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
  let target = {};
  for (var name in all)
    __defProp2(target, name, {
      get: all[name],
      enumerable: true
    });
  if (!no_symbols)
    __defProp2(target, Symbol.toStringTag, { value: "Module" });
  return target;
};

// node_modules/@jridgewell/sourcemap-codec/dist/sourcemap-codec.mjs
var comma = 44;
var semicolon = 59;
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var intToChar = new Uint8Array(64);
var charToInt = new Uint8Array(128);
for (let i = 0;i < chars.length; i++) {
  const c = chars.charCodeAt(i);
  intToChar[i] = c;
  charToInt[c] = i;
}
function encodeInteger(builder, num) {
  do {
    let clamped = num & 31;
    num >>>= 5;
    if (num > 0)
      clamped |= 32;
    builder.write(intToChar[clamped]);
  } while (num > 0);
}
function encodeSign(num) {
  return num < 0 ? -num << 1 | 1 : num << 1;
}
var bufLength = 1024 * 16;
var td = typeof TextDecoder !== "undefined" ? /* @__PURE__ */ new TextDecoder : typeof Buffer !== "undefined" ? {
  decode(buf) {
    const out = Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength);
    return out.toString();
  }
} : {
  decode(buf) {
    let out = "";
    for (let i = 0;i < buf.length; i++) {
      out += String.fromCharCode(buf[i]);
    }
    return out;
  }
};
var StringWriter = class {
  constructor() {
    this.pos = 0;
    this.out = "";
    this.buffer = new Uint8Array(bufLength);
  }
  write(v) {
    const { buffer } = this;
    buffer[this.pos++] = v;
    if (this.pos === bufLength) {
      this.out += td.decode(buffer);
      this.pos = 0;
    }
  }
  flush() {
    const { buffer, out, pos } = this;
    return pos > 0 ? out + td.decode(buffer.subarray(0, pos)) : out;
  }
};
function encodeRangeMappings(decoded) {
  if (decoded.length === 0)
    return "";
  const writer = new StringWriter;
  for (let i = 0;i < decoded.length; i++) {
    const indices = decoded[i];
    if (i > 0)
      writer.write(semicolon);
    let index = 0;
    for (let j = 0;j < indices.length; j++) {
      const offset = indices[j];
      encodeInteger(writer, offset - index);
      index = offset;
    }
  }
  return writer.flush();
}
function encode(decoded) {
  const writer = new StringWriter;
  let sourcesIndex = 0;
  let sourceLine = 0;
  let sourceColumn = 0;
  let namesIndex = 0;
  for (let i = 0;i < decoded.length; i++) {
    const line = decoded[i];
    if (i > 0)
      writer.write(semicolon);
    if (line.length === 0)
      continue;
    let genColumn = 0;
    for (let j = 0;j < line.length; j++) {
      const segment = line[j];
      if (j > 0)
        writer.write(comma);
      encodeInteger(writer, encodeSign(segment[0] - genColumn));
      genColumn = segment[0];
      if (segment.length === 1)
        continue;
      encodeInteger(writer, encodeSign(segment[1] - sourcesIndex));
      encodeInteger(writer, encodeSign(segment[2] - sourceLine));
      encodeInteger(writer, encodeSign(segment[3] - sourceColumn));
      sourcesIndex = segment[1];
      sourceLine = segment[2];
      sourceColumn = segment[3];
      if (segment.length === 4)
        continue;
      encodeInteger(writer, encodeSign(segment[4] - namesIndex));
      namesIndex = segment[4];
    }
  }
  return writer.flush();
}

// node_modules/magic-string/dist/index.mjs
var BitSet = class BitSet {
  constructor(arg) {
    this.bits = arg instanceof BitSet ? arg.bits.slice() : [];
  }
  add(n) {
    this.bits[n >> 5] |= 1 << (n & 31);
  }
  has(n) {
    return !!(this.bits[n >> 5] & 1 << (n & 31));
  }
};
var Chunk = class Chunk {
  constructor(start, end, content) {
    this.start = start;
    this.end = end;
    this.original = content;
    this.intro = "";
    this.outro = "";
    this.content = content;
    this.storeName = false;
    this.edited = false;
    this.previous = null;
    this.next = null;
  }
  appendLeft(content) {
    this.outro += content;
  }
  appendRight(content) {
    this.intro = this.intro + content;
  }
  clone() {
    const chunk = new Chunk(this.start, this.end, this.original);
    chunk.intro = this.intro;
    chunk.outro = this.outro;
    chunk.content = this.content;
    chunk.storeName = this.storeName;
    chunk.edited = this.edited;
    return chunk;
  }
  contains(index) {
    return this.start < index && index < this.end;
  }
  eachNext(fn) {
    fn(this);
    let chunk = this.next;
    while (chunk) {
      fn(chunk);
      chunk = chunk.next;
    }
  }
  eachPrevious(fn) {
    fn(this);
    let chunk = this.previous;
    while (chunk) {
      fn(chunk);
      chunk = chunk.previous;
    }
  }
  edit(content, storeName, contentOnly) {
    this.content = content;
    if (!contentOnly) {
      this.intro = "";
      this.outro = "";
    }
    this.storeName = storeName;
    this.edited = true;
    return this;
  }
  prependLeft(content) {
    this.outro = content + this.outro;
  }
  prependRight(content) {
    this.intro = content + this.intro;
  }
  reset() {
    this.intro = "";
    this.outro = "";
    if (this.edited) {
      this.content = this.original;
      this.storeName = false;
      this.edited = false;
    }
  }
  split(index) {
    const sliceIndex = index - this.start;
    const originalBefore = this.original.slice(0, sliceIndex);
    const originalAfter = this.original.slice(sliceIndex);
    this.original = originalBefore;
    const newChunk = new Chunk(index, this.end, originalAfter);
    newChunk.outro = this.outro;
    this.outro = "";
    this.end = index;
    if (this.edited) {
      newChunk.edit("", false, true);
      this.content = "";
    } else
      this.content = originalBefore;
    newChunk.next = this.next;
    if (newChunk.next)
      newChunk.next.previous = newChunk;
    newChunk.previous = this;
    this.next = newChunk;
    return newChunk;
  }
  toString() {
    return this.intro + this.content + this.outro;
  }
  trimEnd(rx) {
    this.outro = this.outro.replace(rx, "");
    if (this.outro.length)
      return true;
    const trimmed = this.content.replace(rx, "");
    if (trimmed.length) {
      if (trimmed !== this.content) {
        if (this.edited)
          this.edit(trimmed, this.storeName, true);
        else
          this.split(this.start + trimmed.length).edit("", undefined, true);
      }
      return true;
    } else {
      this.edit("", undefined, true);
      this.intro = this.intro.replace(rx, "");
      if (this.intro.length)
        return true;
    }
  }
  trimStart(rx) {
    this.intro = this.intro.replace(rx, "");
    if (this.intro.length)
      return true;
    const trimmed = this.content.replace(rx, "");
    if (trimmed.length) {
      if (trimmed !== this.content) {
        if (this.edited)
          this.edit(trimmed, this.storeName, true);
        else {
          this.split(this.end - trimmed.length);
          this.edit("", undefined, true);
        }
      }
      return true;
    } else {
      this.edit("", undefined, true);
      this.outro = this.outro.replace(rx, "");
      if (this.outro.length)
        return true;
    }
  }
};
var MagicStringError = class extends Error {
  name = "MagicStringError";
  constructor(message, options) {
    super(`[MagicString] ${message}`, options);
  }
};
function getBtoa() {
  if (typeof globalThis !== "undefined" && typeof globalThis.btoa === "function")
    return (str) => globalThis.btoa(unescape(encodeURIComponent(str)));
  const buffer = globalThis["Buffer"];
  if (buffer)
    return (str) => buffer.from(str, "utf-8").toString("base64");
  return () => {
    throw new MagicStringError("unsupported environment: `btoa` or `Buffer` is required");
  };
}
var btoa = /* @__PURE__ */ getBtoa();
var SourceMap = class {
  constructor(properties) {
    this.version = 3;
    this.file = properties.file;
    this.sources = properties.sources;
    this.sourcesContent = properties.sourcesContent;
    this.names = properties.names;
    this.mappings = typeof properties.mappings === "string" ? properties.mappings : encode(properties.mappings);
    if (typeof properties.x_google_ignoreList !== "undefined")
      this.x_google_ignoreList = properties.x_google_ignoreList;
    if (typeof properties.debugId !== "undefined")
      this.debugId = properties.debugId;
    if (typeof properties.rangeMappings !== "undefined") {
      let shouldOutputRangeMapping = false;
      for (const line of properties.rangeMappings)
        if (line.length !== 0) {
          shouldOutputRangeMapping = true;
          break;
        }
      if (shouldOutputRangeMapping)
        this.rangeMappings = encodeRangeMappings(properties.rangeMappings);
    }
  }
  toString() {
    return JSON.stringify(this);
  }
  toUrl() {
    return `data:application/json;charset=utf-8;base64,${btoa(this.toString())}`;
  }
};
function getLocator(source) {
  const lineOffsets = [0];
  for (let i = source.indexOf(`
`);i !== -1; i = source.indexOf(`
`, i + 1))
    lineOffsets.push(i + 1);
  return function locate(index) {
    let i = 0;
    let j = lineOffsets.length;
    while (i < j) {
      const m = i + j >> 1;
      if (index < lineOffsets[m])
        j = m;
      else
        i = m + 1;
    }
    const line = i - 1;
    return {
      line,
      column: index - lineOffsets[line]
    };
  };
}
function getRelativePath(from, to) {
  const fromParts = from.split(/[/\\]/);
  const toParts = to.split(/[/\\]/);
  fromParts.pop();
  while (fromParts[0] === toParts[0]) {
    fromParts.shift();
    toParts.shift();
  }
  if (fromParts.length) {
    let i = fromParts.length;
    while (i--)
      fromParts[i] = "..";
  }
  return fromParts.concat(toParts).join("/");
}
function guessIndent(code) {
  const lines = code.split(`
`);
  const tabbed = lines.filter((line) => /^\t+/.test(line));
  const spaced = lines.filter((line) => /^ {2,}/.test(line));
  if (tabbed.length === 0 && spaced.length === 0)
    return null;
  if (tabbed.length >= spaced.length)
    return "\t";
  const min = spaced.reduce((previous, current) => {
    const numSpaces = /^ +/.exec(current)[0].length;
    return Math.min(numSpaces, previous);
  }, Infinity);
  return " ".repeat(min);
}
var toString2 = Object.prototype.toString;
function isObject2(thing) {
  return toString2.call(thing) === "[object Object]";
}
var BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var intToChar2 = /* @__PURE__ */ (() => {
  const chars = /* @__PURE__ */ new Uint8Array(64);
  for (let i = 0;i < 64; i++)
    chars[i] = BASE64_CHARS.charCodeAt(i);
  return chars;
})();
var COMMA = 44;
var SEMICOLON = 59;
var BUFFER_SIZE = 16384;
var FLUSH_THRESHOLD = 16348;
var scratch = /* @__PURE__ */ new Uint8Array(BUFFER_SIZE);
function writeVlq(pos, num) {
  num = num < 0 ? -num << 1 | 1 : num << 1;
  do {
    let clamped = num & 31;
    num >>>= 5;
    if (num > 0)
      clamped |= 32;
    scratch[pos++] = intToChar2[clamped];
  } while (num > 0);
  return pos;
}
var decoder = /* @__PURE__ */ new TextDecoder;
var MappingsEncoder = class {
  constructor() {
    this.out = "";
    this.pos = 0;
    this.lines = [];
    this.buffered = 0;
    this.needsComma = false;
    this.prevGenColumn = 0;
    this.prevSourceIndex = 0;
    this.prevSourceLine = 0;
    this.prevSourceColumn = 0;
    this.prevNameIndex = 0;
  }
  endLine(segments) {
    this.lines.push(segments);
    this.buffered += segments.length + 1;
    if (this.buffered >= 4096)
      this.drain(null);
  }
  segments(segments) {
    this.drain(segments);
  }
  finish(segments) {
    this.drain(segments);
    this.flush();
    return this.out;
  }
  drain(trailing) {
    const lines = this.lines;
    const lineCount = lines.length;
    for (let l = 0;l <= lineCount; l++) {
      const line = l < lineCount ? lines[l] : trailing;
      if (line === null)
        break;
      for (let i = 0;i < line.length; i++) {
        if (this.pos > FLUSH_THRESHOLD)
          this.flush();
        const segment = line[i];
        if (this.needsComma)
          scratch[this.pos++] = COMMA;
        this.needsComma = true;
        this.pos = writeVlq(this.pos, segment[0] - this.prevGenColumn);
        this.prevGenColumn = segment[0];
        this.pos = writeVlq(this.pos, segment[1] - this.prevSourceIndex);
        this.prevSourceIndex = segment[1];
        this.pos = writeVlq(this.pos, segment[2] - this.prevSourceLine);
        this.prevSourceLine = segment[2];
        this.pos = writeVlq(this.pos, segment[3] - this.prevSourceColumn);
        this.prevSourceColumn = segment[3];
        if (segment.length === 5) {
          this.pos = writeVlq(this.pos, segment[4] - this.prevNameIndex);
          this.prevNameIndex = segment[4];
        }
      }
      if (l < lineCount) {
        if (this.pos > FLUSH_THRESHOLD)
          this.flush();
        scratch[this.pos++] = SEMICOLON;
        this.needsComma = false;
        this.prevGenColumn = 0;
      }
    }
    lines.length = 0;
    this.buffered = 0;
    this.flush();
  }
  flush() {
    this.out += decoder.decode(scratch.subarray(0, this.pos));
    this.pos = 0;
  }
};
var NEWLINE_CHAR$1 = 10;
function isWordCode(code) {
  return code >= 97 && code <= 122 || code >= 65 && code <= 90 || code >= 48 && code <= 57 || code === 95;
}
var Mappings = class {
  constructor(hires, encoder = null) {
    this.hires = hires;
    this.generatedCodeLine = 0;
    this.generatedCodeColumn = 0;
    this.raw = [];
    this.rawSegments = this.raw[this.generatedCodeLine] = [];
    this.rawRangeMappings = [];
    this.rawRangeMappingsIndices = this.rawRangeMappings[this.generatedCodeLine] = [];
    this.encoder = encoder;
  }
  nextLine() {
    if (this.encoder === null) {
      this.generatedCodeLine += 1;
      this.raw[this.generatedCodeLine] = this.rawSegments = [];
    } else {
      this.encoder.endLine(this.rawSegments);
      this.rawSegments = [];
      this.generatedCodeLine += 1;
    }
    this.generatedCodeColumn = 0;
    this.rawRangeMappings[this.generatedCodeLine] = this.rawRangeMappingsIndices = [];
  }
  addEdit(sourceIndex, content, loc, nameIndex) {
    if (content.length) {
      const contentLengthMinusOne = content.length - 1;
      let contentLineEnd = content.indexOf(`
`, 0);
      let previousContentLineEnd = -1;
      while (contentLineEnd >= 0 && contentLengthMinusOne > contentLineEnd) {
        const segment = [
          this.generatedCodeColumn,
          sourceIndex,
          loc.line,
          loc.column
        ];
        if (nameIndex >= 0)
          segment.push(nameIndex);
        this.rawSegments.push(segment);
        this.nextLine();
        previousContentLineEnd = contentLineEnd;
        contentLineEnd = content.indexOf(`
`, contentLineEnd + 1);
      }
      const segment = [
        this.generatedCodeColumn,
        sourceIndex,
        loc.line,
        loc.column
      ];
      if (nameIndex >= 0)
        segment.push(nameIndex);
      this.rawSegments.push(segment);
      this.advance(content.slice(previousContentLineEnd + 1));
    }
  }
  addUneditedChunk(sourceIndex, chunk, original, loc, sourcemapLocations) {
    const end = chunk.end;
    let i = chunk.start;
    if (this.hires) {
      const boundary = this.hires === "boundary";
      const experimentalRange = this.hires === "experimental-range";
      const encoder = experimentalRange ? null : this.encoder;
      let charInHiresBoundary = false;
      while (i < end) {
        if (encoder !== null && this.rawSegments.length >= 4096) {
          encoder.segments(this.rawSegments);
          this.rawSegments.length = 0;
        }
        if (experimentalRange && i + 1 >= end)
          this.rawSegments.push([
            this.generatedCodeColumn,
            sourceIndex,
            loc.line,
            loc.column
          ]);
        const code = original.charCodeAt(i);
        if (code === NEWLINE_CHAR$1) {
          loc.line += 1;
          loc.column = 0;
          this.nextLine();
          charInHiresBoundary = false;
        } else {
          if (boundary) {
            if (isWordCode(code)) {
              if (!charInHiresBoundary) {
                this.rawSegments.push([
                  this.generatedCodeColumn,
                  sourceIndex,
                  loc.line,
                  loc.column
                ]);
                charInHiresBoundary = true;
              }
            } else {
              this.rawSegments.push([
                this.generatedCodeColumn,
                sourceIndex,
                loc.line,
                loc.column
              ]);
              charInHiresBoundary = false;
            }
          } else if (experimentalRange) {
            if (i === chunk.start) {
              this.rawRangeMappingsIndices.push(this.rawSegments.length);
              this.rawSegments.push([
                this.generatedCodeColumn,
                sourceIndex,
                loc.line,
                loc.column
              ]);
            }
          } else
            this.rawSegments.push([
              this.generatedCodeColumn,
              sourceIndex,
              loc.line,
              loc.column
            ]);
          loc.column += 1;
          this.generatedCodeColumn += 1;
        }
        i += 1;
      }
    } else {
      const bits = sourcemapLocations.bits;
      while (i < end) {
        let newline = original.indexOf(`
`, i);
        if (newline === -1 || newline > end)
          newline = end;
        if (newline > i) {
          this.rawSegments.push([
            this.generatedCodeColumn,
            sourceIndex,
            loc.line,
            loc.column
          ]);
          for (let w = i + 1 >> 5, last = newline - 1 >> 5;w <= last; w++) {
            let word = bits[w];
            if (!word)
              continue;
            const base = w << 5;
            while (word) {
              const lowest = word & -word;
              const index = base + 31 - Math.clz32(lowest);
              if (index > i && index < newline) {
                const offset = index - i;
                this.rawSegments.push([
                  this.generatedCodeColumn + offset,
                  sourceIndex,
                  loc.line,
                  loc.column + offset
                ]);
              }
              word ^= lowest;
            }
          }
          loc.column += newline - i;
          this.generatedCodeColumn += newline - i;
        }
        if (newline === end)
          break;
        loc.line += 1;
        loc.column = 0;
        this.nextLine();
        i = newline + 1;
      }
    }
  }
  advance(str) {
    if (!str)
      return;
    const lastNewline = str.lastIndexOf(`
`);
    for (let i = str.indexOf(`
`);i !== -1; i = str.indexOf(`
`, i + 1))
      this.nextLine();
    this.generatedCodeColumn += str.length - lastNewline - 1;
  }
};
var n = `
`;
var NEWLINE_CHAR = 10;
var CR_CHAR = 13;
var warned2 = {
  insertLeft: false,
  insertRight: false,
  storeName: false
};
function expandReplacement(replacement, matched, position, str, captures, namedCaptures) {
  if (!replacement.includes("$"))
    return replacement;
  let result = "";
  let index = 0;
  while (index < replacement.length) {
    const dollar = replacement.indexOf("$", index);
    if (dollar === -1) {
      result += replacement.slice(index);
      break;
    }
    result += replacement.slice(index, dollar);
    const char = replacement[dollar + 1];
    let expansion = "$";
    let consumed = 1;
    if (char === "$")
      consumed = 2;
    else if (char === "&") {
      expansion = matched;
      consumed = 2;
    } else if (char === "`") {
      expansion = str.slice(0, position);
      consumed = 2;
    } else if (char === "'") {
      expansion = str.slice(position + matched.length);
      consumed = 2;
    } else if (char === "<" && namedCaptures !== undefined) {
      const close = replacement.indexOf(">", dollar + 2);
      if (close !== -1) {
        expansion = namedCaptures[replacement.slice(dollar + 2, close)] ?? "";
        consumed = close + 1 - dollar;
      }
    } else if (char >= "0" && char <= "9") {
      const second = replacement[dollar + 2];
      const double = second >= "0" && second <= "9" ? Number(char + second) : NaN;
      const single = Number(char);
      if (double >= 1 && double <= captures.length) {
        expansion = captures[double - 1] ?? "";
        consumed = 3;
      } else if (single >= 1 && single <= captures.length) {
        expansion = captures[single - 1] ?? "";
        consumed = 2;
      }
    }
    result += expansion;
    index = dollar + consumed;
  }
  return result;
}
var MagicString = class MagicString {
  constructor(string, options = {}) {
    const chunk = new Chunk(0, string.length, string);
    Object.defineProperties(this, {
      original: {
        writable: true,
        value: string
      },
      outro: {
        writable: true,
        value: ""
      },
      intro: {
        writable: true,
        value: ""
      },
      firstChunk: {
        writable: true,
        value: chunk
      },
      lastChunk: {
        writable: true,
        value: chunk
      },
      lastSearchedChunk: {
        writable: true,
        value: chunk
      },
      byStart: {
        writable: true,
        value: /* @__PURE__ */ new Map([[0, chunk]])
      },
      byEnd: {
        writable: true,
        value: /* @__PURE__ */ new Map([[string.length, chunk]])
      },
      filename: {
        writable: true,
        value: options.filename
      },
      indentExclusionRanges: {
        writable: true,
        value: options.indentExclusionRanges
      },
      sourcemapLocations: {
        writable: true,
        value: new BitSet
      },
      storedNames: {
        writable: true,
        value: {}
      },
      indentStr: {
        writable: true,
        value: undefined
      },
      ignoreList: {
        writable: true,
        value: options.ignoreList
      },
      offset: {
        writable: true,
        value: options.offset || 0
      },
      hasMovedChunks: {
        writable: true,
        value: false
      }
    });
  }
  addSourcemapLocation(char) {
    this.sourcemapLocations.add(char);
  }
  append(content) {
    if (typeof content !== "string")
      throw new MagicStringError(`content must be a string, got ${typeof content}`);
    this.outro += content;
    return this;
  }
  appendLeft(index, content) {
    index = index + this.offset;
    if (typeof content !== "string")
      throw new MagicStringError(`content must be a string, got ${typeof content}`);
    this._split(index);
    const chunk = this.byEnd.get(index);
    if (chunk)
      chunk.appendLeft(content);
    else
      this.intro += content;
    return this;
  }
  appendRight(index, content) {
    index = index + this.offset;
    if (typeof content !== "string")
      throw new MagicStringError(`content must be a string, got ${typeof content}`);
    this._split(index);
    const chunk = this.byStart.get(index);
    if (chunk)
      chunk.appendRight(content);
    else
      this.outro += content;
    return this;
  }
  clone() {
    const cloned = new MagicString(this.original, {
      filename: this.filename,
      ignoreList: this.ignoreList,
      offset: this.offset
    });
    let originalChunk = this.firstChunk;
    let clonedChunk = cloned.firstChunk = cloned.lastSearchedChunk = originalChunk.clone();
    while (originalChunk) {
      cloned.byStart.set(clonedChunk.start, clonedChunk);
      cloned.byEnd.set(clonedChunk.end, clonedChunk);
      const nextOriginalChunk = originalChunk.next;
      const nextClonedChunk = nextOriginalChunk && nextOriginalChunk.clone();
      if (nextClonedChunk) {
        clonedChunk.next = nextClonedChunk;
        nextClonedChunk.previous = clonedChunk;
        clonedChunk = nextClonedChunk;
      }
      originalChunk = nextOriginalChunk;
    }
    cloned.lastChunk = clonedChunk;
    if (this.indentExclusionRanges)
      cloned.indentExclusionRanges = this.indentExclusionRanges.slice();
    cloned.sourcemapLocations = new BitSet(this.sourcemapLocations);
    cloned.storedNames = { ...this.storedNames };
    cloned.intro = this.intro;
    cloned.outro = this.outro;
    cloned.hasMovedChunks = this.hasMovedChunks;
    return cloned;
  }
  generateDecodedMap(options) {
    options = options || {};
    const mappings = new Mappings(options.hires);
    const names = this._generateMappings(mappings);
    return {
      ...this._mapProperties(options, names),
      mappings: mappings.raw,
      rangeMappings: mappings.rawRangeMappings
    };
  }
  generateMap(options) {
    options = options || {};
    const encoder = new MappingsEncoder;
    const mappings = new Mappings(options.hires, encoder);
    const names = this._generateMappings(mappings);
    return new SourceMap({
      ...this._mapProperties(options, names),
      mappings: encoder.finish(mappings.rawSegments),
      rangeMappings: mappings.rawRangeMappings
    });
  }
  _generateMappings(mappings) {
    const sourceIndex = 0;
    const names = Object.keys(this.storedNames);
    const locate = getLocator(this.original);
    if (this.intro)
      mappings.advance(this.intro);
    this.firstChunk.eachNext((chunk) => {
      const loc = locate(chunk.start);
      if (chunk.intro.length)
        mappings.advance(chunk.intro);
      if (chunk.edited)
        mappings.addEdit(sourceIndex, chunk.content, loc, chunk.storeName ? names.indexOf(chunk.original) : -1);
      else
        mappings.addUneditedChunk(sourceIndex, chunk, this.original, loc, this.sourcemapLocations);
      if (chunk.outro.length)
        mappings.advance(chunk.outro);
    });
    if (this.outro)
      mappings.advance(this.outro);
    return names;
  }
  _mapProperties(options, names) {
    return {
      file: options.file ? options.file.split(/[/\\]/).pop() : undefined,
      sources: [options.source ? getRelativePath(options.file || "", options.source) : options.file || ""],
      sourcesContent: options.includeContent ? [this.original] : undefined,
      names,
      x_google_ignoreList: this.ignoreList ? [0] : undefined
    };
  }
  _ensureindentStr() {
    if (this.indentStr === undefined)
      this.indentStr = guessIndent(this.original);
  }
  _getRawIndentString() {
    this._ensureindentStr();
    return this.indentStr;
  }
  getIndentString() {
    this._ensureindentStr();
    return this.indentStr === null ? "\t" : this.indentStr;
  }
  indent(indentStr, options) {
    const pattern = /^[^\r\n]/gm;
    if (isObject2(indentStr)) {
      options = indentStr;
      indentStr = undefined;
    }
    if (indentStr === undefined) {
      this._ensureindentStr();
      indentStr = this.indentStr || "\t";
    }
    if (indentStr === "")
      return this;
    const resolvedIndentStr = indentStr;
    options = options || {};
    const isExcluded = {};
    if (options.exclude)
      (typeof options.exclude[0] === "number" ? [options.exclude] : options.exclude).forEach((exclusion) => {
        for (let i = exclusion[0];i < exclusion[1]; i += 1)
          isExcluded[i] = true;
      });
    let shouldIndentNextCharacter = options.indentStart !== false;
    const indentPiece = (str) => {
      if (str === "")
        return str;
      const indented = str.replace(pattern, (match, offset) => offset > 0 || shouldIndentNextCharacter ? `${resolvedIndentStr}${match}` : match);
      shouldIndentNextCharacter = str[str.length - 1] === `
`;
      return indented;
    };
    this.intro = indentPiece(this.intro);
    let charIndex = 0;
    let chunk = this.firstChunk;
    const indentAt = (index) => {
      shouldIndentNextCharacter = false;
      if (index === chunk.start)
        chunk.appendRight(resolvedIndentStr);
      else {
        this._splitChunk(chunk, index);
        chunk = chunk.next;
        chunk.prependRight(resolvedIndentStr);
      }
    };
    while (chunk) {
      const end = chunk.end;
      if (!isExcluded[chunk.start])
        chunk.intro = indentPiece(chunk.intro);
      if (chunk.edited) {
        if (!isExcluded[charIndex])
          chunk.content = indentPiece(chunk.content);
      } else if (options.exclude) {
        charIndex = chunk.start;
        while (charIndex < end) {
          if (!isExcluded[charIndex]) {
            const char = this.original.charCodeAt(charIndex);
            if (char === NEWLINE_CHAR)
              shouldIndentNextCharacter = true;
            else if (char !== CR_CHAR && shouldIndentNextCharacter)
              indentAt(charIndex);
          }
          charIndex += 1;
        }
      } else {
        charIndex = chunk.start;
        while (charIndex < end) {
          if (!shouldIndentNextCharacter) {
            const nextLine = this.original.indexOf(n, charIndex);
            if (nextLine === -1 || nextLine >= end)
              break;
            shouldIndentNextCharacter = true;
            charIndex = nextLine + 1;
            continue;
          }
          const char = this.original.charCodeAt(charIndex);
          if (char === NEWLINE_CHAR || char === CR_CHAR) {
            charIndex += 1;
            continue;
          }
          indentAt(charIndex);
          charIndex += 1;
        }
      }
      if (!isExcluded[chunk.end - 1])
        chunk.outro = indentPiece(chunk.outro);
      charIndex = chunk.end;
      chunk = chunk.next;
    }
    this.outro = indentPiece(this.outro);
    return this;
  }
  insert() {
    throw new MagicStringError("insert() is deprecated, use appendLeft() or prependRight()");
  }
  insertLeft(index, content) {
    if (!warned2.insertLeft) {
      console.warn("magicString.insertLeft(...) is deprecated. Use magicString.appendLeft(...) instead");
      warned2.insertLeft = true;
    }
    return this.appendLeft(index, content);
  }
  insertRight(index, content) {
    if (!warned2.insertRight) {
      console.warn("magicString.insertRight(...) is deprecated. Use magicString.prependRight(...) instead");
      warned2.insertRight = true;
    }
    return this.prependRight(index, content);
  }
  move(start, end, index, affinity = "right") {
    start = start + this.offset;
    end = end + this.offset;
    index = index + this.offset;
    if (start === end)
      return this;
    if (index >= start && index <= end)
      throw new MagicStringError("cannot move a selection inside itself");
    this._split(start);
    this._split(end);
    this._split(index);
    const first = this.byStart.get(start);
    const last = this.byEnd.get(end);
    if (this.hasMovedChunks) {
      let cursor = first;
      while (cursor !== last) {
        cursor = cursor.next;
        if (!cursor || cursor.start < start || cursor.end > end)
          throw new MagicStringError(`cannot move ${start} to ${end} because an earlier move split that range`);
      }
    }
    const oldLeft = first.previous;
    const oldRight = last.next;
    let newLeft;
    let newRight;
    if (affinity === "left") {
      newLeft = this.byEnd.get(index) ?? null;
      if (!newLeft) {
        if (first === this.firstChunk)
          return this;
        newRight = this.firstChunk;
      } else {
        if (newLeft.next === first)
          return this;
        newRight = newLeft.next;
      }
    } else {
      newRight = this.byStart.get(index) ?? null;
      if (!newRight) {
        if (last === this.lastChunk)
          return this;
        newLeft = this.lastChunk;
      } else {
        if (newRight.previous === last)
          return this;
        newLeft = newRight.previous;
      }
    }
    if (oldLeft)
      oldLeft.next = oldRight;
    if (oldRight)
      oldRight.previous = oldLeft;
    if (newLeft)
      newLeft.next = first;
    if (newRight)
      newRight.previous = last;
    if (!first.previous)
      this.firstChunk = last.next;
    if (!last.next) {
      this.lastChunk = first.previous;
      this.lastChunk.next = null;
    }
    first.previous = newLeft;
    last.next = newRight || null;
    if (!newLeft)
      this.firstChunk = first;
    if (!newRight)
      this.lastChunk = last;
    this.hasMovedChunks = true;
    return this;
  }
  overwrite(start, end, content, options) {
    const optionObject = typeof options === "object" && options ? options : {};
    return this.update(start, end, content, {
      ...optionObject,
      overwrite: !optionObject.contentOnly
    });
  }
  update(start, end, content, options) {
    start = start + this.offset;
    end = end + this.offset;
    if (typeof content !== "string")
      throw new MagicStringError(`content must be a string, got ${typeof content}`);
    if (this.original.length !== 0) {
      if (start < 0)
        start = Math.max(0, start + this.original.length);
      if (end < 0)
        end = Math.max(0, end + this.original.length);
    }
    if (start < 0)
      throw new MagicStringError(`start ${start} is out of bounds`);
    if (end > this.original.length)
      throw new MagicStringError(`end ${end} is out of bounds`);
    if (start === end)
      throw new MagicStringError(`cannot overwrite a zero-length range at ${start}, use appendLeft() or prependRight()`);
    if (start > end)
      throw new MagicStringError(`end must be greater than start (start: ${start}, end: ${end})`);
    this._split(start);
    this._split(end);
    if (options === true) {
      if (!warned2.storeName) {
        console.warn("The final argument to magicString.overwrite(...) should be an options object. See https://github.com/rich-harris/magic-string");
        warned2.storeName = true;
      }
      options = { storeName: true };
    }
    const optionObject = typeof options === "object" && options ? options : {};
    const storeName = optionObject.storeName || false;
    const overwrite = optionObject.overwrite || false;
    if (storeName) {
      const original = this.original.slice(start, end);
      Object.defineProperty(this.storedNames, original, {
        writable: true,
        value: true,
        enumerable: true
      });
    }
    const first = this.byStart.get(start);
    const last = this.byEnd.get(end);
    if (first) {
      let chunk = first;
      while (chunk !== last) {
        if (chunk.next !== this.byStart.get(chunk.end))
          throw new MagicStringError("cannot overwrite across a split point");
        chunk = chunk.next;
        chunk.edit("", false, !overwrite);
      }
      first.edit(content, storeName, !overwrite);
    } else {
      const newChunk = new Chunk(start, end, "").edit(content, storeName);
      last.next = newChunk;
      newChunk.previous = last;
    }
    return this;
  }
  prepend(content) {
    if (typeof content !== "string")
      throw new MagicStringError(`content must be a string, got ${typeof content}`);
    this.intro = content + this.intro;
    return this;
  }
  prependLeft(index, content) {
    index = index + this.offset;
    if (typeof content !== "string")
      throw new MagicStringError(`content must be a string, got ${typeof content}`);
    this._split(index);
    const chunk = this.byEnd.get(index);
    if (chunk)
      chunk.prependLeft(content);
    else
      this.intro = content + this.intro;
    return this;
  }
  prependRight(index, content) {
    index = index + this.offset;
    if (typeof content !== "string")
      throw new MagicStringError(`content must be a string, got ${typeof content}`);
    this._split(index);
    const chunk = this.byStart.get(index);
    if (chunk)
      chunk.prependRight(content);
    else
      this.outro = content + this.outro;
    return this;
  }
  remove(start, end) {
    start = start + this.offset;
    end = end + this.offset;
    if (this.original.length !== 0) {
      if (start < 0)
        start = Math.max(0, start + this.original.length);
      if (end < 0)
        end = Math.max(0, end + this.original.length);
    }
    if (start === end)
      return this;
    if (start < 0 || end > this.original.length)
      throw new MagicStringError(`range ${start}–${end} is out of bounds`);
    if (start > end)
      throw new MagicStringError(`end must be greater than start (start: ${start}, end: ${end})`);
    this._split(start);
    this._split(end);
    let chunk = this.byStart.get(start);
    while (chunk) {
      if (chunk.start > start)
        chunk.intro = "";
      if (chunk.end < end)
        chunk.outro = "";
      chunk.edit("", false, true);
      chunk = end > chunk.end ? this.byStart.get(chunk.end) : null;
    }
    return this;
  }
  reset(start, end) {
    start = start + this.offset;
    end = end + this.offset;
    if (this.original.length !== 0) {
      if (start < 0)
        start = Math.max(0, start + this.original.length);
      if (end < 0)
        end = Math.max(0, end + this.original.length);
    }
    if (start === end)
      return this;
    if (start < 0 || end > this.original.length)
      throw new MagicStringError(`range ${start}–${end} is out of bounds`);
    if (start > end)
      throw new MagicStringError(`end must be greater than start (start: ${start}, end: ${end})`);
    this._split(start);
    this._split(end);
    let chunk = this.byStart.get(start);
    while (chunk) {
      chunk.reset();
      chunk = end > chunk.end ? this.byStart.get(chunk.end) : null;
    }
    return this;
  }
  lastChar() {
    if (this.outro.length)
      return this.outro[this.outro.length - 1];
    let chunk = this.lastChunk;
    while (chunk) {
      if (chunk.outro.length)
        return chunk.outro[chunk.outro.length - 1];
      if (chunk.content.length)
        return chunk.content[chunk.content.length - 1];
      if (chunk.intro.length)
        return chunk.intro[chunk.intro.length - 1];
      chunk = chunk.previous;
    }
    if (this.intro.length)
      return this.intro[this.intro.length - 1];
    return "";
  }
  lastLine() {
    let lineIndex = this.outro.lastIndexOf(n);
    if (lineIndex !== -1)
      return this.outro.substr(lineIndex + 1);
    let lineStr = this.outro;
    let chunk = this.lastChunk;
    while (chunk) {
      if (chunk.outro.length > 0) {
        lineIndex = chunk.outro.lastIndexOf(n);
        if (lineIndex !== -1)
          return chunk.outro.substr(lineIndex + 1) + lineStr;
        lineStr = chunk.outro + lineStr;
      }
      if (chunk.content.length > 0) {
        lineIndex = chunk.content.lastIndexOf(n);
        if (lineIndex !== -1)
          return chunk.content.substr(lineIndex + 1) + lineStr;
        lineStr = chunk.content + lineStr;
      }
      if (chunk.intro.length > 0) {
        lineIndex = chunk.intro.lastIndexOf(n);
        if (lineIndex !== -1)
          return chunk.intro.substr(lineIndex + 1) + lineStr;
        lineStr = chunk.intro + lineStr;
      }
      chunk = chunk.previous;
    }
    lineIndex = this.intro.lastIndexOf(n);
    if (lineIndex !== -1)
      return this.intro.substr(lineIndex + 1) + lineStr;
    return this.intro + lineStr;
  }
  slice(start = 0, end = this.original.length - this.offset) {
    start = start + this.offset;
    end = end + this.offset;
    if (this.original.length !== 0) {
      if (start < 0)
        start = Math.max(0, start + this.original.length);
      if (end < 0)
        end = Math.max(0, end + this.original.length);
    }
    let result = "";
    let chunk = this.firstChunk;
    while (chunk && (chunk.start > start || chunk.end <= start)) {
      if (chunk.start < end && chunk.end >= end || end === 0 && chunk.start === 0)
        return result;
      chunk = chunk.next;
    }
    if (chunk && chunk.edited && chunk.start !== start)
      throw new MagicStringError(`cannot use edited character ${start} as slice start anchor`);
    const startChunk = chunk;
    while (chunk) {
      if (end === 0 && chunk.start === 0)
        break;
      if (chunk.intro && (startChunk !== chunk || chunk.start === start))
        result += chunk.intro;
      const containsEnd = chunk.start < end && chunk.end >= end;
      if (containsEnd && chunk.edited && chunk.end !== end)
        throw new MagicStringError(`cannot use edited character ${end} as slice end anchor`);
      const sliceStart = startChunk === chunk ? start - chunk.start : 0;
      const sliceEnd = containsEnd ? chunk.content.length + end - chunk.end : chunk.content.length;
      result += chunk.content.slice(sliceStart, sliceEnd);
      if (chunk.outro && (!containsEnd || chunk.end === end))
        result += chunk.outro;
      if (containsEnd)
        break;
      chunk = chunk.next;
    }
    return result;
  }
  snip(start, end) {
    const clone = this.clone();
    clone.remove(0, start);
    clone.remove(end, clone.original.length);
    return clone;
  }
  _split(index) {
    if (this.byStart.get(index) || this.byEnd.get(index))
      return;
    let chunk = this.lastSearchedChunk;
    let previousChunk = chunk;
    const searchForward = index > chunk.end;
    while (chunk) {
      if (chunk.contains(index))
        return this._splitChunk(chunk, index);
      chunk = searchForward ? this.byStart.get(chunk.end) : this.byEnd.get(chunk.start);
      if (chunk === previousChunk)
        return;
      previousChunk = chunk;
    }
  }
  _splitChunk(chunk, index) {
    if (chunk.edited && chunk.content.length) {
      const loc = getLocator(this.original)(index);
      throw new MagicStringError(`cannot split a chunk that has already been edited (${loc.line}:${loc.column} – "${chunk.original}")`);
    }
    const newChunk = chunk.split(index);
    this.byEnd.set(index, chunk);
    this.byStart.set(index, newChunk);
    this.byEnd.set(newChunk.end, newChunk);
    if (chunk === this.lastChunk)
      this.lastChunk = newChunk;
    this.lastSearchedChunk = chunk;
    return true;
  }
  toString() {
    let str = this.intro;
    let chunk = this.firstChunk;
    while (chunk) {
      str += chunk.toString();
      chunk = chunk.next;
    }
    return str + this.outro;
  }
  isEmpty() {
    if (this.intro.length && this.intro.trim())
      return false;
    let chunk = this.firstChunk;
    while (chunk) {
      if (chunk.intro.length && chunk.intro.trim() || chunk.content.length && chunk.content.trim() || chunk.outro.length && chunk.outro.trim())
        return false;
      chunk = chunk.next;
    }
    if (this.outro.length && this.outro.trim())
      return false;
    return true;
  }
  length() {
    let chunk = this.firstChunk;
    let length = 0;
    while (chunk) {
      length += chunk.intro.length + chunk.content.length + chunk.outro.length;
      chunk = chunk.next;
    }
    return length;
  }
  trimLines() {
    return this.trim("[\\r\\n]");
  }
  trim(charType) {
    return this.trimStart(charType).trimEnd(charType);
  }
  trimEndAborted(charType) {
    const rx = new RegExp(`${charType || "\\s"}+$`);
    this.outro = this.outro.replace(rx, "");
    if (this.outro.length)
      return true;
    let chunk = this.lastChunk;
    do {
      const end = chunk.end;
      const aborted = chunk.trimEnd(rx);
      if (chunk.end !== end) {
        if (this.lastChunk === chunk)
          this.lastChunk = chunk.next;
        this.byEnd.set(chunk.end, chunk);
        this.byStart.set(chunk.next.start, chunk.next);
        this.byEnd.set(chunk.next.end, chunk.next);
      }
      if (aborted)
        return true;
      chunk = chunk.previous;
    } while (chunk);
    this.intro = this.intro.replace(rx, "");
    return this.intro.length > 0;
  }
  trimEnd(charType) {
    this.trimEndAborted(charType);
    return this;
  }
  trimStartAborted(charType) {
    const rx = new RegExp(`^${charType || "\\s"}+`);
    this.intro = this.intro.replace(rx, "");
    if (this.intro.length)
      return true;
    let chunk = this.firstChunk;
    do {
      const end = chunk.end;
      const aborted = chunk.trimStart(rx);
      if (chunk.end !== end) {
        if (chunk === this.lastChunk)
          this.lastChunk = chunk.next;
        this.byEnd.set(chunk.end, chunk);
        this.byStart.set(chunk.next.start, chunk.next);
        this.byEnd.set(chunk.next.end, chunk.next);
      }
      if (aborted)
        return true;
      chunk = chunk.next;
    } while (chunk);
    this.outro = this.outro.replace(rx, "");
    return this.outro.length > 0;
  }
  trimStart(charType) {
    this.trimStartAborted(charType);
    return this;
  }
  hasChanged() {
    if (this.intro || this.outro)
      return true;
    let outputIndex = 0;
    let chunk = this.firstChunk;
    while (chunk) {
      if (chunk.intro || chunk.outro)
        return true;
      if (!chunk.edited && chunk.start === outputIndex)
        outputIndex = chunk.end;
      else {
        if (!this.original.startsWith(chunk.content, outputIndex))
          return true;
        outputIndex += chunk.content.length;
      }
      chunk = chunk.next;
    }
    return outputIndex !== this.original.length;
  }
  _hasRemovedContent(start, end) {
    let chunk = this.byStart.get(start);
    if (!chunk) {
      chunk = this.lastSearchedChunk;
      const searchForward = start >= chunk.end;
      while (chunk && !chunk.contains(start))
        chunk = searchForward ? this.byStart.get(chunk.end) : this.byEnd.get(chunk.start);
      if (chunk)
        this.lastSearchedChunk = chunk;
    }
    while (chunk && chunk.start < end) {
      if (chunk.content === "")
        return true;
      chunk = this.byStart.get(chunk.end);
    }
    return false;
  }
  _replaceRegexp(searchValue, replacement) {
    function getReplacement(match, str) {
      if (typeof replacement === "string")
        return expandReplacement(replacement, match[0], match.index, str, match.slice(1), match.groups);
      else
        return match.groups === undefined ? replacement(match[0], ...match.slice(1), match.index, str) : replacement(match[0], ...match.slice(1), match.index, str, match.groups);
    }
    const replaceMatch = (match) => {
      if (match.index == null)
        return false;
      if (this._hasRemovedContent(match.index, match.index + match[0].length))
        return false;
      const replacement = getReplacement(match, this.original);
      if (replacement === match[0])
        return true;
      if (match[0].length === 0)
        this.appendRight(match.index - this.offset, replacement);
      else
        this.overwrite(match.index - this.offset, match.index + match[0].length - this.offset, replacement);
      return true;
    };
    if (searchValue.global) {
      searchValue.lastIndex = 0;
      for (const match of this.original.matchAll(searchValue))
        replaceMatch(match);
    } else {
      const match = this.original.match(searchValue);
      if (match && !replaceMatch(match)) {
        const global = new RegExp(searchValue.source, `${searchValue.flags}g`);
        for (const next of this.original.matchAll(global))
          if (replaceMatch(next))
            break;
      }
    }
    return this;
  }
  _replaceString(string, replacement) {
    const { original } = this;
    let index = original.indexOf(string);
    while (index !== -1) {
      if (this._hasRemovedContent(index, index + string.length)) {
        index = original.indexOf(string, index + string.length);
        continue;
      }
      if (typeof replacement === "function")
        replacement = replacement(string, index, original);
      else
        replacement = expandReplacement(replacement, string, index, original, [], undefined);
      if (string !== replacement) {
        if (string.length === 0)
          this.appendRight(index - this.offset, replacement);
        else
          this.overwrite(index - this.offset, index + string.length - this.offset, replacement);
      }
      break;
    }
    return this;
  }
  replace(searchValue, replacement) {
    if (typeof searchValue === "string")
      return this._replaceString(searchValue, replacement);
    return this._replaceRegexp(searchValue, replacement);
  }
  _replaceAllString(string, replacement) {
    const { original } = this;
    const stringLength = string.length;
    if (stringLength === 0) {
      for (let index = 0;index <= original.length; index += 1) {
        if (this._hasRemovedContent(index, index))
          continue;
        const _replacement = typeof replacement === "function" ? replacement("", index, original) : expandReplacement(replacement, "", index, original, [], undefined);
        if (_replacement !== "")
          this.appendRight(index - this.offset, _replacement);
      }
      return this;
    }
    for (let index = original.indexOf(string);index !== -1; index = original.indexOf(string, index + stringLength)) {
      if (this._hasRemovedContent(index, index + stringLength))
        continue;
      const previous = original.slice(index, index + stringLength);
      const _replacement = typeof replacement === "function" ? replacement(previous, index, original) : expandReplacement(replacement, previous, index, original, [], undefined);
      if (previous !== _replacement)
        this.overwrite(index - this.offset, index + stringLength - this.offset, _replacement);
    }
    return this;
  }
  replaceAll(searchValue, replacement) {
    if (typeof searchValue === "string")
      return this._replaceAllString(searchValue, replacement);
    if (!searchValue.global)
      throw new MagicStringError("replaceAll() requires a global RegExp");
    return this._replaceRegexp(searchValue, replacement);
  }
};

// node_modules/@unocss/rule-utils/dist/index.mjs
var themeFnRE = /theme\(\s*(['"])?(.*?)\1?\s*\)/g;
function hasThemeFn(str) {
  return str.includes("theme(") && str.includes(")");
}
function transformThemeFn(code, theme, throwOnMissing = true) {
  const matches = Array.from(code.toString().matchAll(themeFnRE));
  if (!matches.length)
    return code;
  const s = new MagicString(code);
  for (const match of matches) {
    const rawArg = match[2];
    if (!rawArg)
      throw new Error("theme() expect exact one argument, but got 0");
    const value = transformThemeString(rawArg, theme, throwOnMissing);
    if (value)
      s.overwrite(match.index, match.index + match[0].length, value);
  }
  return s.toString();
}
function transformThemeString(code, theme, throwOnMissing = true) {
  const [rawKey, alpha] = code.split("/");
  let value = rawKey.trim().split(".").reduce((t, k) => t?.[k], theme);
  if (typeof value === "object")
    value = value.DEFAULT;
  if (typeof value === "string") {
    if (alpha) {
      const color = parseCssColor(value);
      if (color)
        value = colorToString(color, alpha);
    }
    return value;
  } else if (throwOnMissing)
    throw new Error(`theme of "${code}" did not found`);
}
function calcMaxWidthBySize(size) {
  const value = size.match(/^-?\d+\.?\d*/)?.[0] || "";
  const unit = size.slice(value.length);
  if (unit === "px") {
    const maxWidth = Number.parseFloat(value) - 0.1;
    return Number.isNaN(maxWidth) ? size : `${maxWidth}${unit}`;
  }
  return `calc(${size} - 0.1px)`;
}
function getBracket(str, open, close) {
  if (str === "")
    return;
  const l = str.length;
  let parenthesis = 0;
  let opened = false;
  let openAt = 0;
  for (let i = 0;i < l; i++)
    switch (str[i]) {
      case open:
        if (!opened) {
          opened = true;
          openAt = i;
        }
        parenthesis++;
        break;
      case close:
        --parenthesis;
        if (parenthesis < 0)
          return;
        if (parenthesis === 0)
          return [
            str.slice(openAt, i + 1),
            str.slice(i + 1),
            str.slice(0, openAt)
          ];
    }
}
function getStringComponent(str, open, close, separators) {
  if (str === "")
    return;
  if (isString(separators))
    separators = [separators];
  if (separators.length === 0)
    return;
  const l = str.length;
  let parenthesis = 0;
  for (let i = 0;i < l; i++)
    switch (str[i]) {
      case open:
        parenthesis++;
        break;
      case close:
        if (--parenthesis < 0)
          return;
        break;
      default:
        for (const separator of separators) {
          const separatorLength = separator.length;
          if (separatorLength && separator === str.slice(i, i + separatorLength) && parenthesis === 0) {
            if (i === 0 || i === l - separatorLength)
              return;
            return [str.slice(0, i), str.slice(i + separatorLength)];
          }
        }
    }
  return [str, ""];
}
function getStringComponents(str, separators, limit, open = "(", close = ")") {
  limit = limit ?? 10;
  const components = [];
  let i = 0;
  while (str !== "") {
    if (++i > limit)
      return;
    const componentPair = getStringComponent(str, open, close, separators);
    if (!componentPair)
      return;
    const [component, rest] = componentPair;
    components.push(component);
    str = rest;
  }
  if (components.length > 0)
    return components;
}
var reLetters = /[a-z]+/gi;
var resolvedBreakpointsCache = /* @__PURE__ */ new WeakMap;
function resolveBreakpoints({ theme, generator }, themeKey) {
  const resolvedTheme = theme;
  const userTheme = generator?.userConfig?.theme;
  const selectedKey = themeKey ?? (resolvedTheme.breakpoint != null ? "breakpoint" : "breakpoints");
  const breakpoints = userTheme?.[selectedKey] || resolvedTheme[selectedKey];
  if (!breakpoints)
    return;
  const cached = resolvedBreakpointsCache.get(breakpoints);
  if (cached)
    return cached;
  const resolved = Object.entries(breakpoints).sort((a, b) => Number.parseInt(a[1].replace(reLetters, "")) - Number.parseInt(b[1].replace(reLetters, ""))).map(([point, size]) => ({
    point,
    size
  }));
  resolvedBreakpointsCache.set(breakpoints, resolved);
  return resolved;
}
function generateBreakpointMediaQuery(size, prefix, nextSize) {
  if (prefix === "lt")
    return `(max-width: ${calcMaxWidthBySize(size)})`;
  if (prefix === "at" && nextSize != null)
    return `(min-width: ${size}) and (max-width: ${calcMaxWidthBySize(nextSize)})`;
  return `(min-width: ${size})`;
}
var cssColorFunctions = [
  "hsl",
  "hsla",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
  "rgb",
  "rgba"
];
var rectangularColorSpace = [
  "srgb",
  "srgb-linear",
  "display-p3",
  "a98-rgb",
  "prophoto-rgb",
  "rec2020",
  "lab",
  "oklab",
  "xyz",
  "xyz-d50",
  "xyz-d65"
];
var polarColorSpace = [
  "hsl",
  "hwb",
  "lch",
  "oklch"
];
var hueInterpolationMethods = [
  "shorter",
  "longer",
  "increasing",
  "decreasing"
];
var alphaPlaceholders = ["%alpha", "<alpha-value>"];
var alphaPlaceholdersRE = new RegExp(alphaPlaceholders.map((v) => escapeRegExp(v)).join("|"), "g");
function isInterpolatedMethod(type) {
  if (!type)
    return false;
  return rectangularColorSpace.some((space) => type.includes(space)) || polarColorSpace.some((space) => type.includes(space)) || hueInterpolationMethods.some((method) => type.includes(method));
}
function parseCssColor(str = "") {
  const color = parseColor(str);
  if (color == null || color === false)
    return;
  const { type: casedType, components, alpha } = color;
  const type = casedType.toLowerCase();
  if (components.length === 0)
    return;
  if (cssColorFunctions.includes(type) && ![1, 3].includes(components.length))
    return;
  return {
    type,
    components: components.map((c) => typeof c === "string" ? c.trim() : c),
    alpha: typeof alpha === "string" ? alpha.trim() : alpha
  };
}
function colorToString(color, alphaOverride) {
  if (typeof color === "string")
    return color.replace(alphaPlaceholdersRE, `${alphaOverride ?? 1}`);
  const { components } = color;
  let { alpha, type } = color;
  alpha = alphaOverride ?? alpha;
  type = type.toLowerCase();
  if (["hsla", "rgba"].includes(type))
    return `${type}(${components.join(", ")}${alpha == null ? "" : `, ${alpha}`})`;
  alpha = alpha == null ? "" : ` / ${alpha}`;
  if (cssColorFunctions.includes(type))
    return `${type}(${components.join(" ")}${alpha})`;
  return `color(${type} ${components.join(" ")}${alpha})`;
}
function parseColor(str) {
  if (!str)
    return;
  let color = parseHexColor(str);
  if (color != null)
    return color;
  color = cssColorKeyword(str);
  if (color != null)
    return color;
  color = parseCssCommaColorFunction(str);
  if (color != null)
    return color;
  color = parseCssSpaceColorFunction(str);
  if (color != null)
    return color;
  color = parseCssColorFunction(str);
  if (color != null)
    return color;
}
function parseHexColor(str) {
  const [, body] = str.match(/^#([\da-f]+)$/i) || [];
  if (!body)
    return;
  switch (body.length) {
    case 3:
    case 4: {
      const digits = Array.from(body, (s) => Number.parseInt(s, 16)).map((n) => n << 4 | n);
      return {
        type: "rgb",
        components: digits.slice(0, 3),
        alpha: body.length === 3 ? undefined : Math.round(digits[3] / 255 * 100) / 100
      };
    }
    case 6:
    case 8: {
      const value = Number.parseInt(body, 16);
      return {
        type: "rgb",
        components: body.length === 6 ? [
          value >> 16 & 255,
          value >> 8 & 255,
          value & 255
        ] : [
          value >> 24 & 255,
          value >> 16 & 255,
          value >> 8 & 255
        ],
        alpha: body.length === 6 ? undefined : Math.round((value & 255) / 255 * 100) / 100
      };
    }
  }
}
function cssColorKeyword(str) {
  const color = { rebeccapurple: [
    102,
    51,
    153,
    1
  ] }[str];
  if (color != null)
    return {
      type: "rgb",
      components: color.slice(0, 3),
      alpha: color[3]
    };
}
function parseCssCommaColorFunction(color) {
  const match = color.match(/^(rgb|rgba|hsl|hsla)\((.+)\)$/i);
  if (!match)
    return;
  const [, type, componentString] = match;
  const components = getStringComponents(componentString, ",", 5);
  if (components) {
    if ([3, 4].includes(components.length))
      return {
        type,
        components: components.slice(0, 3),
        alpha: components[3]
      };
    else if (components.length !== 1)
      return false;
  }
}
var cssColorFunctionsRe = new RegExp(`^(${cssColorFunctions.join("|")})\\((.+)\\)$`, "i");
function parseCssSpaceColorFunction(color) {
  const match = color.match(cssColorFunctionsRe);
  if (!match)
    return;
  const [, fn, componentString] = match;
  const parsed = parseCssSpaceColorValues(`${fn} ${componentString}`);
  if (parsed) {
    const { alpha, components: [type, ...components] } = parsed;
    return {
      type,
      components,
      alpha
    };
  }
}
function parseCssColorFunction(color) {
  const match = color.match(/^color\((.+)\)$/);
  if (!match)
    return;
  const parsed = parseCssSpaceColorValues(match[1]);
  if (parsed) {
    const { alpha, components: [type, ...components] } = parsed;
    return {
      type,
      components,
      alpha
    };
  }
}
function parseCssSpaceColorValues(componentString) {
  const components = getStringComponents(componentString, " ");
  if (!components)
    return;
  let totalComponents = components.length;
  if (components[totalComponents - 2] === "/")
    return {
      components: components.slice(0, totalComponents - 2),
      alpha: components[totalComponents - 1]
    };
  if (components[totalComponents - 2] != null && (components[totalComponents - 2].endsWith("/") || components[totalComponents - 1].startsWith("/"))) {
    const removed = components.splice(totalComponents - 2);
    components.push(removed.join(" "));
    --totalComponents;
  }
  const withAlpha = getStringComponents(components[totalComponents - 1], "/", 2);
  if (!withAlpha)
    return;
  if (withAlpha.length === 1 || withAlpha[withAlpha.length - 1] === "")
    return { components };
  const alpha = withAlpha.pop();
  components[totalComponents - 1] = withAlpha.join("/");
  return {
    components,
    alpha
  };
}
function createValueHandler(handlers) {
  const handler = function(str, theme) {
    const s = this.__options?.sequence || [];
    this.__options.sequence = [];
    for (const n of s) {
      const res = handlers[n](str, theme);
      if (res != null)
        return res;
    }
  };
  function addProcessor(that, name) {
    if (!that.__options)
      that.__options = { sequence: [] };
    that.__options.sequence.push(name);
    return that;
  }
  for (const name of Object.keys(handlers))
    Object.defineProperty(handler, name, {
      enumerable: true,
      configurable: true,
      get() {
        return addProcessor(this, name);
      }
    });
  return handler;
}
var PseudoPlaceholder = "__pseudo_placeholder__";
var PseudoClasses = Object.fromEntries([
  ["first-letter", "::first-letter"],
  ["first-line", "::first-line"],
  "any-link",
  "link",
  "visited",
  "target",
  ["open", ":is([open],:popover-open,:open)"],
  "default",
  "checked",
  "indeterminate",
  "placeholder-shown",
  "autofill",
  "optional",
  "required",
  "valid",
  "invalid",
  "user-valid",
  "user-invalid",
  "in-range",
  "out-of-range",
  "read-only",
  "read-write",
  "empty",
  "focus-within",
  "hover",
  "focus",
  "focus-visible",
  "active",
  "enabled",
  "disabled",
  "popover-open",
  "root",
  "empty",
  ["even-of-type", ":nth-of-type(even)"],
  ["even", ":nth-child(even)"],
  ["odd-of-type", ":nth-of-type(odd)"],
  ["odd", ":nth-child(odd)"],
  ["nth", `:nth-child(${PseudoPlaceholder})`],
  ["nth-last", `:nth-last-child(${PseudoPlaceholder})`],
  ["nth-last-of-type", `:nth-last-of-type(${PseudoPlaceholder})`],
  ["nth-of-type", `:nth-of-type(${PseudoPlaceholder})`],
  "first-of-type",
  ["first", ":first-child"],
  "last-of-type",
  ["last", ":last-child"],
  "only-child",
  "only-of-type",
  ["backdrop-element", "::backdrop"],
  ["placeholder", "::placeholder"],
  ["before", "::before"],
  ["after", "::after"],
  ["file", "::file-selector-button"],
  ["details-content", "::details-content"]
].map((key) => Array.isArray(key) ? key : [key, `:${key}`]));
var PseudoClassesKeys = Object.keys(PseudoClasses);
var PseudoClassesColon = Object.fromEntries([["backdrop", "::backdrop"]].map((key) => Array.isArray(key) ? key : [key, `:${key}`]));
var PseudoClassesColonKeys = Object.keys(PseudoClassesColon);
function getPseudoSortIndex(name) {
  let index = PseudoClassesKeys.indexOf(name);
  if (index === -1)
    index = PseudoClassesColonKeys.indexOf(name);
  return index === -1 ? undefined : index;
}
var PseudoClassFunctions = [
  "not",
  "is",
  "where",
  "has"
];
var PseudoClassesMulti = Object.fromEntries([["selection", ["::selection", " *::selection"]], ["marker", ["::marker", " *::marker"]]]);
var PseudoClassesStr = Object.entries(PseudoClasses).filter(([, pseudo]) => !pseudo.startsWith("::")).map(([key]) => key).sort((a, b) => b.length - a.length).join("|");
var PseudoClassesColonStr = Object.entries(PseudoClassesColon).filter(([, pseudo]) => !pseudo.startsWith("::")).map(([key]) => key).sort((a, b) => b.length - a.length).join("|");
var PseudoClassFunctionsStr = PseudoClassFunctions.join("|");
var PseudoClassesMultiStr = Object.keys(PseudoClassesMulti).sort((a, b) => b.length - a.length).join("|");
var excludedPseudo = [
  "::-webkit-resizer",
  "::-webkit-scrollbar",
  "::-webkit-scrollbar-button",
  "::-webkit-scrollbar-corner",
  "::-webkit-scrollbar-thumb",
  "::-webkit-scrollbar-track",
  "::-webkit-scrollbar-track-piece",
  "::file-selector-button"
];
var PseudoClassesAndElementsStr = Object.entries(PseudoClasses).map(([key]) => key).sort((a, b) => b.length - a.length).join("|");
var PseudoClassesAndElementsColonStr = Object.entries(PseudoClassesColon).map(([key]) => key).sort((a, b) => b.length - a.length).join("|");
function createTaggedPseudoClassMatcher(tag, parent, combinator, utils) {
  const { h, variantGetBracket } = utils;
  const rawRE = new RegExp(`^(${escapeRegExp(parent)}:)(\\S+)${escapeRegExp(combinator)}\\1`);
  let splitRE;
  let pseudoRE;
  let pseudoColonRE;
  let pseudoVarRE;
  const matchBracket = (input) => {
    const body = variantGetBracket(`${tag}-`, input, []);
    if (!body)
      return;
    const [match, rest] = body;
    const bracketValue = h.bracket(match);
    if (bracketValue == null)
      return;
    const label = rest.split(splitRE, 1)?.[0] ?? "";
    const prefix = `${parent}${escapeSelector(label)}`;
    return [
      label,
      input.slice(input.length - (rest.length - label.length - 1)),
      bracketValue.includes("&") ? bracketValue.replace(/&/g, prefix) : `${prefix}${bracketValue}`
    ];
  };
  const matchPseudo = (input) => {
    const match = input.match(pseudoRE) || input.match(pseudoColonRE);
    if (!match)
      return;
    const [original, fn, pseudoKey] = match;
    const label = match[3] ?? "";
    let pseudo = PseudoClasses[pseudoKey] || PseudoClassesColon[pseudoKey] || `:${pseudoKey}`;
    if (fn)
      pseudo = `:${fn}(${pseudo})`;
    return [
      label,
      input.slice(original.length),
      `${parent}${escapeSelector(label)}${pseudo}`,
      pseudoKey
    ];
  };
  const matchPseudoVar = (input) => {
    const match = input.match(pseudoVarRE);
    if (!match)
      return;
    const [original, fn, pseudoValue] = match;
    const label = match[3] ?? "";
    const pseudo = `:${fn}(${pseudoValue})`;
    return [
      label,
      input.slice(original.length),
      `${parent}${escapeSelector(label)}${pseudo}`
    ];
  };
  return {
    name: `pseudo:${tag}`,
    match(input, ctx) {
      if (!(splitRE && pseudoRE && pseudoColonRE)) {
        splitRE = new RegExp(`(?:${ctx.generator.config.separators.join("|")})`);
        pseudoRE = new RegExp(`^${tag}-(?:(?:(${PseudoClassFunctionsStr})-)?(${PseudoClassesStr}))(?:(/[\\w-]+))?(?:${ctx.generator.config.separators.join("|")})`);
        pseudoColonRE = new RegExp(`^${tag}-(?:(?:(${PseudoClassFunctionsStr})-)?(${PseudoClassesColonStr}))(?:(/[\\w-]+))?(?:${ctx.generator.config.separators.filter((x) => x !== "-").join("|")})`);
        pseudoVarRE = new RegExp(`^${tag}-(?:(${PseudoClassFunctionsStr})-)?\\[(.+)\\](?:(/[\\w-]+))?(?:${ctx.generator.config.separators.filter((x) => x !== "-").join("|")})`);
      }
      if (!input.startsWith(tag))
        return;
      const result = matchBracket(input) || matchPseudo(input) || matchPseudoVar(input);
      if (!result)
        return;
      const [_label, matcher, prefix, pseudoName = ""] = result;
      return {
        matcher,
        handle: (input, next) => next({
          ...input,
          prefix: `${prefix}${combinator}${input.prefix}`.replace(rawRE, "$1$2:"),
          sort: getPseudoSortIndex(pseudoName)
        })
      };
    },
    multiPass: true
  };
}
function createPseudoClassesAndElements(utils) {
  const { h } = utils;
  let PseudoClassesAndElementsRE;
  let PseudoClassesAndElementsColonRE;
  let PseudoClassesMultiRE;
  return [{
    name: "pseudo",
    match(input, ctx) {
      if (!(PseudoClassesAndElementsRE && PseudoClassesAndElementsColonRE)) {
        PseudoClassesAndElementsRE = new RegExp(`^(${PseudoClassesAndElementsStr})(?:-(\\d+|\\[(\\w|[+-.])+\\]))?(?:${ctx.generator.config.separators.join("|")})`);
        PseudoClassesAndElementsColonRE = new RegExp(`^(${PseudoClassesAndElementsColonStr})(?:${ctx.generator.config.separators.filter((x) => x !== "-").join("|")})`);
      }
      const match = input.match(PseudoClassesAndElementsRE) || input.match(PseudoClassesAndElementsColonRE);
      if (match) {
        let pseudo = PseudoClasses[match[1]] || PseudoClassesColon[match[1]] || `:${match[1]}`;
        if (match[2]) {
          let anPlusB;
          if (match[2].startsWith("[") && match[2].endsWith("]"))
            anPlusB = h.bracket(match[2]);
          else
            anPlusB = match[2];
          if (anPlusB)
            pseudo = pseudo.replace(PseudoPlaceholder, anPlusB);
        }
        const index = getPseudoSortIndex(match[1]);
        return {
          matcher: input.slice(match[0].length),
          handle: (input, next) => {
            const selectors = pseudo.includes("::") && !excludedPseudo.includes(pseudo) ? { pseudo: `${input.pseudo}${pseudo}` } : { selector: `${input.selector}${pseudo}` };
            return next({
              ...input,
              ...selectors,
              sort: index,
              noMerge: true
            });
          }
        };
      }
    },
    multiPass: true,
    autocomplete: `(${PseudoClassesAndElementsStr}|${PseudoClassesAndElementsColonStr}):`
  }, {
    name: "pseudo:multi",
    match(input, ctx) {
      if (!PseudoClassesMultiRE)
        PseudoClassesMultiRE = new RegExp(`^(${PseudoClassesMultiStr})(?:${ctx.generator.config.separators.join("|")})`);
      const match = input.match(PseudoClassesMultiRE);
      if (match)
        return PseudoClassesMulti[match[1]].map((pseudo) => {
          return {
            matcher: input.slice(match[0].length),
            handle: (input, next) => next({
              ...input,
              pseudo: `${input.pseudo}${pseudo}`
            })
          };
        });
    },
    multiPass: false,
    autocomplete: `(${PseudoClassesMultiStr}):`
  }];
}
function createPseudoClassFunctions(utils) {
  const { getBracket, h } = utils;
  let PseudoClassFunctionsRE;
  let PseudoClassColonFunctionsRE;
  let PseudoClassVarFunctionRE;
  return {
    match(input, ctx) {
      if (!(PseudoClassFunctionsRE && PseudoClassColonFunctionsRE)) {
        PseudoClassFunctionsRE = new RegExp(`^(${PseudoClassFunctionsStr})-(${PseudoClassesStr})(?:${ctx.generator.config.separators.join("|")})`);
        PseudoClassColonFunctionsRE = new RegExp(`^(${PseudoClassFunctionsStr})-(${PseudoClassesColonStr})(?:${ctx.generator.config.separators.filter((x) => x !== "-").join("|")})`);
        PseudoClassVarFunctionRE = new RegExp(`^(${PseudoClassFunctionsStr})-(\\[.+\\])(?:${ctx.generator.config.separators.filter((x) => x !== "-").join("|")})`);
      }
      const match = input.match(PseudoClassFunctionsRE) || input.match(PseudoClassColonFunctionsRE) || input.match(PseudoClassVarFunctionRE);
      if (match) {
        const fn = match[1];
        const pseudo = getBracket(match[2], "[", "]") ? h.bracket(match[2]) : PseudoClasses[match[2]] || PseudoClassesColon[match[2]] || `:${match[2]}`;
        return {
          matcher: input.slice(match[0].length),
          selector: (s) => `${s}:${fn}(${pseudo})`
        };
      }
    },
    multiPass: true,
    autocomplete: `(${PseudoClassFunctionsStr})-(${PseudoClassesStr}|${PseudoClassesColonStr}):`
  };
}
function createTaggedPseudoClasses(options, utils) {
  const attributify = !!options?.attributifyPseudo;
  let firstPrefix = options?.prefix ?? "";
  firstPrefix = escapeSelector((Array.isArray(firstPrefix) ? firstPrefix : [firstPrefix]).filter(Boolean)[0] ?? "");
  const tagWithPrefix = (tag, combinator) => createTaggedPseudoClassMatcher(tag, attributify ? `[${firstPrefix}${tag}=""]` : `.${firstPrefix}${tag}`, combinator, utils);
  return [
    tagWithPrefix("group", " "),
    tagWithPrefix("peer", "~"),
    tagWithPrefix("parent", ">"),
    tagWithPrefix("previous", "+")
  ];
}
var PartClassesRE = /^(part-\[(.+)\]:)(.+)/;
function createPartClasses() {
  return {
    match(input) {
      const match = input.match(PartClassesRE);
      if (match) {
        const part = `part(${match[2]})`;
        return {
          matcher: input.slice(match[1].length),
          selector: (s) => `${s}::${part}`
        };
      }
    },
    multiPass: true
  };
}
var sizePseudo = /(max|min)-\[([^\]]*)\]:/;
function variantBreakpoints(themeKey = "breakpoints") {
  const regexCache = {};
  return {
    name: "breakpoints",
    match(matcher, context) {
      if (sizePseudo.test(matcher)) {
        const match = matcher.match(sizePseudo);
        return {
          matcher: matcher.replace(match[0], ""),
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}@media (${match[1]}-width: ${match[2]})`
          })
        };
      }
      const breakpoints = resolveBreakpoints(context, themeKey) ?? [];
      for (const [index, { point, size }] of breakpoints.entries()) {
        if (!regexCache[point])
          regexCache[point] = new RegExp(`^((?:([al]t-|[<~]|max-))?${point}(?:${context.generator.config.separators.join("|")}))`);
        const match = matcher.match(regexCache[point]);
        if (!match)
          continue;
        const [matchedPrefix] = match;
        const remainingMatcher = matcher.slice(matchedPrefix.length);
        if (remainingMatcher === "container")
          continue;
        const isLtPrefix = matchedPrefix.startsWith("lt-") || matchedPrefix.startsWith("<") || matchedPrefix.startsWith("max-");
        const isAtPrefix = matchedPrefix.startsWith("at-") || matchedPrefix.startsWith("~");
        const mediaQuery = generateBreakpointMediaQuery(size, isLtPrefix ? "lt" : isAtPrefix ? "at" : undefined, breakpoints[index + 1]?.size);
        const parentOrder = 3000 + (isLtPrefix ? -(index + 1) : index + 1);
        return {
          matcher: remainingMatcher,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}@media ${mediaQuery}`,
            parentOrder
          })
        };
      }
    },
    multiPass: true,
    autocomplete: `(at-|lt-|max-|)$${themeKey}:`
  };
}
function variantMatcher(name, handler, options = {}) {
  let re;
  return {
    name,
    match(input, ctx) {
      if (!re)
        re = new RegExp(`^${escapeRegExp(name)}(?:${ctx.generator.config.separators.join("|")})`);
      const match = input.match(re);
      if (match) {
        const matcher = input.slice(match[0].length);
        const handlers = toArray(handler).map((handler) => ({
          matcher,
          handle: (input, next) => next({
            ...input,
            ...handler(input)
          }),
          ...options
        }));
        return handlers.length === 1 ? handlers[0] : handlers;
      }
    },
    autocomplete: `${name}:`
  };
}
function variantParentMatcher(name, parent) {
  let re;
  return {
    name,
    match(input, ctx) {
      if (!re)
        re = new RegExp(`^${escapeRegExp(name)}(?:${ctx.generator.config.separators.join("|")})`);
      const match = input.match(re);
      if (match)
        return {
          matcher: input.slice(match[0].length),
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}${parent}`
          })
        };
    },
    autocomplete: `${name}:`
  };
}
function variantGetBracket(prefix, matcher, separators) {
  if (matcher.startsWith(`${prefix}[`)) {
    const [match, rest] = getBracket(matcher.slice(prefix.length), "[", "]") ?? [];
    if (match && rest) {
      for (const separator of separators)
        if (rest.startsWith(separator))
          return [
            match,
            rest.slice(separator.length),
            separator
          ];
      return [
        match,
        rest,
        ""
      ];
    }
  }
}
function variantGetParameter(prefix, matcher, separators) {
  for (const p of toArray(prefix))
    if (matcher.startsWith(p)) {
      const body = variantGetBracket(p, matcher, separators);
      if (body) {
        const [label = "", rest = body[1]] = variantGetParameter("/", body[1], separators) ?? [];
        return [
          body[0],
          rest,
          label
        ];
      }
      for (const separator of separators.filter((x) => x !== "/")) {
        const pos = matcher.indexOf(separator, p.length);
        if (pos !== -1) {
          const labelPos = matcher.indexOf("/", p.length);
          const unlabelled = labelPos === -1 || pos <= labelPos;
          return [
            matcher.slice(p.length, unlabelled ? pos : labelPos),
            matcher.slice(pos + separator.length),
            unlabelled ? "" : matcher.slice(labelPos + 1, pos)
          ];
        }
      }
    }
}

// node_modules/@unocss/preset-wind4/dist/utils-n9akDO16.mjs
var PRESET_NAME = "@unocss/preset-wind4";
var CONTROL_NO_NEGATIVE = "$$mini-no-negative";
var SpecialColorKey = {
  transparent: "transparent",
  current: "currentColor",
  inherit: "inherit"
};
var directionMap = {
  l: ["-left"],
  r: ["-right"],
  t: ["-top"],
  b: ["-bottom"],
  s: ["-inline-start"],
  e: ["-inline-end"],
  x: ["-inline"],
  y: ["-block"],
  "": [""],
  bs: ["-block-start"],
  be: ["-block-end"],
  is: ["-inline-start"],
  ie: ["-inline-end"],
  block: ["-block-start", "-block-end"],
  inline: ["-inline-start", "-inline-end"]
};
var insetMap = {
  ...directionMap,
  x: ["-inset-inline"],
  y: ["-inset-block"],
  s: ["-inset-inline-start"],
  start: ["-inset-inline-start"],
  e: ["-inset-inline-end"],
  end: ["-inset-inline-end"],
  bs: ["-inset-block-start"],
  be: ["-inset-block-end"],
  is: ["-inset-inline-start"],
  ie: ["-inset-inline-end"],
  block: ["-inset-block-start", "-inset-block-end"],
  inline: ["-inset-inline-start", "-inset-inline-end"]
};
var cornerMap = {
  l: ["-top-left", "-bottom-left"],
  r: ["-top-right", "-bottom-right"],
  t: ["-top-left", "-top-right"],
  b: ["-bottom-left", "-bottom-right"],
  tl: ["-top-left"],
  lt: ["-top-left"],
  tr: ["-top-right"],
  rt: ["-top-right"],
  bl: ["-bottom-left"],
  lb: ["-bottom-left"],
  br: ["-bottom-right"],
  rb: ["-bottom-right"],
  "": [""],
  bs: ["-start-start", "-start-end"],
  be: ["-end-start", "-end-end"],
  s: ["-end-start", "-start-start"],
  is: ["-end-start", "-start-start"],
  e: ["-start-end", "-end-end"],
  ie: ["-start-end", "-end-end"],
  ss: ["-start-start"],
  "bs-is": ["-start-start"],
  "is-bs": ["-start-start"],
  se: ["-start-end"],
  "bs-ie": ["-start-end"],
  "ie-bs": ["-start-end"],
  es: ["-end-start"],
  "be-is": ["-end-start"],
  "is-be": ["-end-start"],
  ee: ["-end-end"],
  "be-ie": ["-end-end"],
  "ie-be": ["-end-end"]
};
var xyzMap = {
  x: ["-x"],
  y: ["-y"],
  z: ["-z"],
  "": ["-x", "-y"]
};
var xyzArray = [
  "x",
  "y",
  "z"
];
var basePositionMap = [
  "top",
  "top center",
  "top left",
  "top right",
  "bottom",
  "bottom center",
  "bottom left",
  "bottom right",
  "left",
  "left center",
  "left top",
  "left bottom",
  "right",
  "right center",
  "right top",
  "right bottom",
  "center",
  "center top",
  "center bottom",
  "center left",
  "center right",
  "center center"
];
var positionMap = Object.assign({}, ...basePositionMap.map((p) => ({ [p.replace(/ /, "-")]: p })), ...basePositionMap.map((p) => ({ [p.replace(/\b(\w)\w+/g, "$1").replace(/ /, "")]: p })));
var globalKeywords = [
  "inherit",
  "initial",
  "revert",
  "revert-layer",
  "unset"
];
var cssMathFnRE = /^(calc|clamp|min|max)\s*\((.+)\)(.*)/;
var cssVarFnRE = /^(var)\s*\((.+)\)(.*)/;
var numberWithUnitRE = /^(-?\d*(?:\.\d+)?)(px|pt|pc|%|r?(?:em|ex|lh|cap|ch|ic)|(?:[sld]?v|cq)(?:[whib]|min|max)|in|cm|mm|rpx)?$/i;
var numberRE = /^(-?\d*(?:\.\d+)?)$/;
var unitOnlyRE = /^(px|[sld]?v[wh])$/i;
var unitOnlyMap = {
  px: 1,
  vw: 100,
  vh: 100,
  svw: 100,
  svh: 100,
  dvw: 100,
  dvh: 100,
  lvh: 100,
  lvw: 100
};
var bracketTypeRe = /^\[(color|image|length|size|width|position|quoted|string|number|family):/i;
var splitComma = /,(?![^()]*\))/g;
var cssVarsRE = /(?<!var\()--([\w.-]+)(\([^)]+\)|,[#.\s\w]+)?/g;
var handlers_exports = /* @__PURE__ */ __exportAll({
  auto: () => auto,
  bracket: () => bracket,
  bracketOfColor: () => bracketOfColor,
  bracketOfFamily: () => bracketOfFamily,
  bracketOfLength: () => bracketOfLength,
  bracketOfNumber: () => bracketOfNumber,
  bracketOfPosition: () => bracketOfPosition,
  cssvar: () => cssvar,
  degree: () => degree,
  fraction: () => fraction,
  global: () => global,
  none: () => none,
  number: () => number,
  numberWithUnit: () => numberWithUnit,
  percent: () => percent,
  position: () => position,
  properties: () => properties,
  px: () => px,
  rem: () => rem,
  time: () => time
});
var cssProps = [
  "color",
  "border-color",
  "background-color",
  "outline-color",
  "text-decoration-color",
  "flex-grow",
  "flex",
  "flex-shrink",
  "grid",
  "grid-template-columns",
  "grid-template-rows",
  "caret-color",
  "font",
  "gap",
  "opacity",
  "visibility",
  "z-index",
  "font-weight",
  "zoom",
  "text-shadow",
  "transform",
  "box-shadow",
  "border",
  "background-position",
  "left",
  "right",
  "top",
  "bottom",
  "object-position",
  "max-height",
  "min-height",
  "max-width",
  "min-width",
  "height",
  "width",
  "border-width",
  "margin",
  "padding",
  "outline-width",
  "outline-offset",
  "font-size",
  "line-height",
  "text-indent",
  "vertical-align",
  "border-spacing",
  "letter-spacing",
  "word-spacing",
  "stroke",
  "filter",
  "backdrop-filter",
  "fill",
  "mask",
  "mask-size",
  "mask-border",
  "clip-path",
  "clip",
  "border-radius"
];
function round(n) {
  return +n.toFixed(10);
}
function numberWithUnit(str) {
  const match = str.match(numberWithUnitRE);
  if (!match)
    return;
  const [, n, unit] = match;
  const num = Number.parseFloat(n);
  if (unit && !Number.isNaN(num))
    return `${round(num)}${unit}`;
}
function auto(str) {
  if (str === "auto" || str === "a")
    return "auto";
}
function rem(str) {
  if (!str)
    return;
  if (unitOnlyRE.test(str))
    return `${unitOnlyMap[str]}${str}`;
  const match = str.match(numberWithUnitRE);
  if (!match)
    return;
  const [, n, unit] = match;
  const num = Number.parseFloat(n);
  if (!Number.isNaN(num)) {
    if (num === 0)
      return "0";
    return unit ? `${round(num)}${unit}` : `${round(num / 4)}rem`;
  }
}
function px(str) {
  if (unitOnlyRE.test(str))
    return `${unitOnlyMap[str]}${str}`;
  const match = str.match(numberWithUnitRE);
  if (!match)
    return;
  const [, n, unit] = match;
  const num = Number.parseFloat(n);
  if (!Number.isNaN(num))
    return unit ? `${round(num)}${unit}` : `${round(num)}px`;
}
function number(str) {
  if (!numberRE.test(str))
    return;
  const num = Number.parseFloat(str);
  if (!Number.isNaN(num))
    return round(num);
}
function percent(str) {
  if (str.endsWith("%"))
    str = str.slice(0, -1);
  const num = number(str);
  if (num != null)
    return `${num}%`;
}
function fraction(str) {
  if (!str)
    return;
  if (str === "full")
    return "100%";
  const [left, right] = str.split("/");
  const num = Number.parseFloat(left) / Number.parseFloat(right);
  if (!Number.isNaN(num)) {
    if (num === 0)
      return "0";
    return `${round(num * 100)}%`;
  }
}
function processThemeVariable(theme, themeKey, themeKeyPaths, varPaths) {
  const valOrObj = getThemeByKey(theme, themeKey, themeKeyPaths);
  const hasDefault = typeof valOrObj === "object" && "DEFAULT" in valOrObj;
  if (hasDefault)
    themeKeyPaths.push("DEFAULT");
  const val = hasDefault ? valOrObj.DEFAULT : valOrObj;
  const varKey = hasDefault && themeKey !== "spacing" ? `${varPaths}.DEFAULT` : varPaths;
  if (val != null)
    themeTracking(themeKey, themeKeyPaths.length ? themeKeyPaths : undefined);
  return {
    val,
    varKey
  };
}
function bracketWithType(str, requiredType, theme) {
  if (str && str.startsWith("[") && str.endsWith("]")) {
    let base;
    let hintedType;
    const match = str.match(bracketTypeRe);
    if (!match)
      base = str.slice(1, -1);
    else {
      if (!requiredType)
        hintedType = match[1];
      else if (match[1] !== requiredType)
        return;
      base = str.slice(match[0].length, -1);
    }
    if (!base)
      return;
    if (base === '=""')
      return;
    if (theme)
      base = transformThemeFn(base, theme);
    const matches = Array.from(base.matchAll(cssVarsRE));
    for (const match of matches) {
      const [full, varPaths, _value] = match;
      if (theme) {
        const [key, ...paths] = varPaths.split(".");
        const { val, varKey } = processThemeVariable(theme, key, paths, varPaths);
        if (val != null) {
          const cssVar = `--${varKey.replaceAll(".", "-")}`;
          if (_value && !_value.startsWith(","))
            base = base.replace(full, `calc(var(${cssVar}) * ${_value.slice(1, -1)})`);
          else {
            const fallback = _value?.slice(1);
            base = base.replace(full, `var(${cssVar}${fallback ? `, ${fallback}` : ""})`);
          }
          continue;
        }
      }
      base = base.replace(full, `var(${full})`);
    }
    let curly = 0;
    for (const i of base)
      if (i === "[")
        curly += 1;
      else if (i === "]") {
        curly -= 1;
        if (curly < 0)
          return;
      }
    if (curly)
      return;
    switch (hintedType) {
      case "string":
        return base.replace(/(^|[^\\])_/g, "$1 ").replace(/\\_/g, "_");
      case "quoted":
        return base.replace(/(^|[^\\])_/g, "$1 ").replace(/\\_/g, "_").replace(/(["\\])/g, "\\$1").replace(/^(.+)$/, '"$1"');
    }
    return base.replace(/(url\(.*?\))/g, (v) => v.replace(/_/g, "\\_")).replace(/(^|[^\\])_/g, "$1 ").replace(/\\_/g, "_").replace(/(?:calc|clamp|max|min)\((.*)/g, (match) => {
      const vars = [];
      return match.replace(/var\((--.+?)[,)]/g, (match, g1) => {
        vars.push(g1);
        return match.replace(g1, "--un-calc");
      }).replace(/(-?\d*\.?\d(?!-\d.+[,)](?![^+\-/*])\D)(?:%|[a-z]+)?|\))([+\-/*])/g, "$1 $2 ").replace(/--un-calc/g, () => vars.shift());
    });
  }
}
function bracket(str, theme) {
  return bracketWithType(str, undefined, theme);
}
function bracketOfColor(str, theme) {
  return bracketWithType(str, "color", theme);
}
function bracketOfLength(str, theme) {
  return bracketWithType(str, "length", theme) || bracketWithType(str, "size", theme) || bracketWithType(str, "width", theme);
}
function bracketOfPosition(str, theme) {
  return bracketWithType(str, "position", theme);
}
function bracketOfFamily(str, theme) {
  return bracketWithType(str, "family", theme);
}
function bracketOfNumber(str, theme) {
  return bracketWithType(str, "number", theme);
}
function cssvar(str) {
  if (str.startsWith("var("))
    return str;
  const match = str.match(/^(?:\$|--)([^\s'"`;{}]+)$/);
  if (match) {
    const body = match[1];
    const separator = body.indexOf(",");
    const name = separator === -1 ? body : body.slice(0, separator);
    const defaultValue = separator === -1 ? "" : body.slice(separator + 1);
    return `var(--${escapeSelector(name)}${defaultValue ? `, ${defaultValue}` : ""})`;
  }
}
function time(str) {
  const match = str.match(/^(-?[0-9.]+)(s|ms)?$/i);
  if (!match)
    return;
  const [, n, unit] = match;
  const num = Number.parseFloat(n);
  if (!Number.isNaN(num)) {
    if (num === 0 && !unit)
      return "0s";
    return unit ? `${round(num)}${unit}` : `${round(num)}ms`;
  }
}
function degree(str) {
  const match = str.match(/^(-?[0-9.]+)(deg|rad|grad|turn)?$/i);
  if (!match)
    return;
  const [, n, unit] = match;
  const num = Number.parseFloat(n);
  if (!Number.isNaN(num)) {
    if (num === 0)
      return "0deg";
    return unit ? `${round(num)}${unit}` : `${round(num)}deg`;
  }
}
function global(str) {
  if (globalKeywords.includes(str))
    return str;
}
function properties(str) {
  if (str.split(",").every((prop) => cssProps.includes(prop)))
    return str;
}
function position(str) {
  if ([
    "top",
    "left",
    "right",
    "bottom",
    "center"
  ].includes(str))
    return str;
}
function none(str) {
  if (str === "none")
    return "none";
}
var handler = createValueHandler(handlers_exports);
var h = handler;
function numberResolver(size, defaultValue) {
  const v = h.number(size) ?? defaultValue;
  if (v != null) {
    let num = Number(v);
    if (String(v).endsWith("%"))
      num = Number(String(v).slice(0, -1)) / 100;
    return num;
  }
}
function directionSize(property, map = directionMap, formatter = (p, d) => `${p}${d}`) {
  return ([_, direction, size = "4"], { theme }) => {
    if (size != null && direction != null) {
      let v;
      const isNegative = size.startsWith("-");
      if (isNegative)
        size = size.slice(1);
      v = numberResolver(size);
      if (v != null && !Number.isNaN(v)) {
        themeTracking("spacing");
        return map[direction].map((i) => [formatter(property, i), `calc(var(--spacing) * ${isNegative ? "-" : ""}${v})`]);
      } else if (theme.spacing && size in theme.spacing) {
        themeTracking("spacing", size);
        return map[direction].map((i) => [formatter(property, i), isNegative ? `calc(var(--${escapeSelector(`spacing-${size}`)}) * -1)` : `var(--${escapeSelector(`spacing-${size}`)})`]);
      }
      v = h.bracket.cssvar.global.auto.fraction.rem(isNegative ? `-${size}` : size, theme);
      if (v != null)
        return map[direction].map((i) => [formatter(property, i), v]);
    }
  };
}
function parseColor2(body, theme) {
  let split;
  const [front, ...rest] = getStringComponents(body, ["/", ":"], 3, "[", "]") ?? [];
  if (front != null) {
    const match = (front.match(bracketTypeRe) ?? [])[1];
    if (match == null || match === "color")
      split = [front, ...rest];
  }
  if (!split)
    return;
  let opacity;
  let [main, opacityOrModifier, modifier] = split;
  if (isInterpolatedMethod(opacityOrModifier) || isInterpolatedMethod(h.bracket(opacityOrModifier ?? "", theme)))
    modifier = opacityOrModifier;
  else
    opacity = opacityOrModifier;
  const colors = main.replace(/([a-z])(\d)(?![-_a-z])/g, "$1-$2").split(/-/g);
  const [name] = colors;
  if (!name)
    return;
  let parsed = parseThemeColor(theme, colors);
  if (!parsed && colors.length >= 2) {
    const last = colors.at(-1);
    const secondLast = colors.at(-2);
    if (/^\d+$/.test(last))
      parsed = parseThemeColor(theme, colors.slice(0, -2).concat([`${secondLast}${last}`]));
  }
  let { no, keys, color } = parsed ?? {};
  if (!color) {
    const bracket = h.bracketOfColor(main, theme);
    const bracketOrMain = bracket || main;
    if (h.numberWithUnit(bracketOrMain))
      return;
    if (/^#[\da-f]+$/i.test(bracketOrMain))
      color = bracketOrMain;
    else if (/^hex-[\da-fA-F]+$/.test(bracketOrMain))
      color = `#${bracketOrMain.slice(4)}`;
    else if (main.startsWith("$"))
      color = h.cssvar(main);
    color = color || bracket;
  }
  return {
    opacity,
    modifier: modifier && h.bracket.cssvar(modifier, theme) || modifier,
    name,
    no,
    color: color ?? SpecialColorKey[name],
    alpha: h.bracket.cssvar.percent(opacity ?? "", theme),
    keys,
    get cssColor() {
      return parseCssColor(this.color);
    }
  };
}
function parseThemeColor(theme, keys) {
  let color;
  let no;
  let key;
  const colorData = getThemeByKey(theme, "colors", keys);
  if (typeof colorData === "object") {
    if ("DEFAULT" in colorData) {
      color = colorData.DEFAULT;
      no = "DEFAULT";
      key = [...keys, no];
    }
  } else if (typeof colorData === "string") {
    color = colorData;
    key = keys;
    no = keys.at(-1);
  }
  if (!color)
    return;
  return {
    color,
    no,
    keys: key
  };
}
function getThemeByKey(theme, themeKey, keys) {
  const obj = theme[themeKey];
  function deepGet(current, path) {
    if (path.length === 0)
      return current;
    if (!current || typeof current !== "object")
      return;
    for (let i = path.length;i > 0; i--) {
      const flatKey = path.slice(0, i).join("-");
      if (flatKey in current) {
        const v = current[flatKey];
        if (i === path.length)
          return v;
        return deepGet(v, path.slice(i));
      }
    }
  }
  return deepGet(obj, keys);
}
function colorCSSGenerator(data, property, varName, ctx) {
  if (!data)
    return;
  const { color, keys, alpha, modifier } = data;
  const rawColorComment = ctx?.generator.config.envMode === "dev" && color ? ` /* ${color} */` : "";
  const css = {};
  if (color) {
    const result = [css];
    const isCSSVar = color.includes("var(");
    const isSpecial = Object.values(SpecialColorKey).includes(color);
    if (isSpecial && !alpha) {
      css[property] = color;
      return result;
    }
    const alphaKey = `--un-${varName}-opacity`;
    const value = keys && !isCSSVar && !isSpecial ? generateThemeVariable("colors", keys) : color;
    let method = modifier ?? (keys ? "in srgb" : "in oklab");
    if (!method.startsWith("in ") && !method.startsWith("var("))
      method = `in ${method}`;
    css[property] = `color-mix(${method}, ${value} ${alpha ?? `var(${alphaKey})`}, transparent)${rawColorComment}`;
    result.push(defineProperty(alphaKey, {
      syntax: "<percentage>",
      initialValue: "100%"
    }));
    if (!isSpecial) {
      if (keys && !isCSSVar) {
        themeTracking(`colors`, keys);
        if (!modifier) {
          const colorValue = [
            "shadow",
            "inset-shadow",
            "text-shadow",
            "drop-shadow"
          ].includes(varName) ? `${alpha ? `color-mix(in oklab, ${value} ${alpha}, transparent)` : `${value}`} var(${alphaKey})` : `${value} ${alpha ?? `var(${alphaKey})`}`;
          result.push({
            [symbols.parent]: "@supports (color: color-mix(in lab, red, red))",
            [symbols.noMerge]: true,
            [property]: `color-mix(in oklab, ${colorValue}, transparent)${rawColorComment}`
          });
        }
      }
      if (ctx?.theme)
        detectThemeValue(color, ctx.theme);
    }
    return result;
  }
}
function colorResolver(property, varName) {
  return ([, body], ctx) => {
    const data = parseColor2(body ?? "", ctx.theme);
    if (!data)
      return;
    return colorCSSGenerator(data, property, varName, ctx);
  };
}
function colorableShadows(shadows, colorVar, alpha) {
  const colored = [];
  shadows = toArray(shadows);
  for (let i = 0;i < shadows.length; i++) {
    const components = getStringComponents(shadows[i], " ", 6);
    if (!components || components.length < 3)
      return shadows;
    let isInset = false;
    const pos = components.indexOf("inset");
    if (pos !== -1) {
      components.splice(pos, 1);
      isInset = true;
    }
    let colorVarValue = "";
    const lastComp = components.at(-1);
    if (parseCssColor(components.at(0))) {
      const color = parseCssColor(components.shift());
      if (color)
        colorVarValue = colorToString(color);
    } else if (parseCssColor(lastComp)) {
      const color = parseCssColor(components.pop());
      if (color)
        colorVarValue = colorToString(color);
    } else if (lastComp && lastComp.startsWith("var(")) {
      const color = components.pop();
      if (color)
        colorVarValue = color;
    }
    colored.push(`${isInset ? "inset " : ""}${components.join(" ")} var(${colorVar}, ${alpha ? `oklab(from ${colorVarValue} l a b / ${alpha})` : colorVarValue})`);
  }
  return colored;
}
function hasParseableColor(color, theme) {
  return color != null && !!parseColor2(color, theme)?.color;
}
function makeGlobalStaticRules(prefix, property) {
  return globalKeywords.map((keyword) => [`${prefix}-${keyword}`, { [property ?? prefix]: keyword }]);
}
function defineProperty(property, options = {}) {
  const { syntax = "*", inherits = false, initialValue } = options;
  const value = {
    [symbols.shortcutsNoMerge]: true,
    [symbols.noMerge]: true,
    [symbols.noScope]: true,
    [symbols.variants]: () => [{
      parent: "",
      layer: "properties",
      selector: () => `@property ${property}`
    }],
    syntax: JSON.stringify(syntax),
    inherits: inherits ? "true" : "false"
  };
  if (initialValue != null)
    value["initial-value"] = initialValue;
  propertyTracking(property, initialValue ? String(initialValue) : "initial");
  return value;
}
function isSize(str) {
  if (str[0] === "[" && str.endsWith("]"))
    str = str.slice(1, -1);
  return cssMathFnRE.test(str) || numberWithUnitRE.test(str);
}
function hyphenate(str) {
  return str.replace(/(?:^|\B)([A-Z])/g, "-$1").toLowerCase();
}
function compressCSS(css, isDev = false) {
  if (isDev)
    return css.trim();
  return css.trim().replace(/\s+/g, " ").replace(/\/\*[\s\S]*?\*\//g, "");
}
var trackedTheme = /* @__PURE__ */ new Set([]);
function themeTracking(key, props = "DEFAULT") {
  const k = `${key}:${toArray(props).join("-")}`;
  if (!trackedTheme.has(k))
    trackedTheme.add(k);
}
function generateThemeVariable(key, props) {
  return `var(--${key}-${toArray(props).join("-")})`;
}
function detectThemeValue(value, theme) {
  if (value.startsWith("var(")) {
    const variable = value.match(/var\(--([\w-]+)(?:,.*)?\)/)?.[1];
    if (variable) {
      const [key, ...path] = variable.split("-");
      const themeValue = getThemeByKey(theme, key, path);
      if (typeof themeValue === "string") {
        themeTracking(key, path);
        detectThemeValue(themeValue, theme);
      }
    }
  }
}
var trackedProperties = /* @__PURE__ */ new Map;
function propertyTracking(property, value) {
  if (!trackedProperties.has(property))
    trackedProperties.set(property, value);
}

// node_modules/@unocss/preset-wind4/dist/container-CPJOPGCa.mjs
var containerParent = [[/^@container(?:\/(\w+))?(?:-(normal))?$/, ([, l, v]) => {
  return {
    "container-type": v ?? "inline-size",
    "container-name": l
  };
}]];
var queryMatcher = /@media \(min-width: (.+)\)/;
var container = [[
  /^__container$/,
  (_, context) => {
    const { theme, variantHandlers } = context;
    const themePadding = theme.containers?.padding;
    let padding;
    if (isString(themePadding))
      padding = themePadding;
    else
      padding = themePadding?.DEFAULT;
    const themeMaxWidth = theme.containers?.maxWidth;
    let maxWidth;
    for (const v of variantHandlers) {
      const query = v.handle?.({}, (x) => x)?.parent;
      if (isString(query)) {
        const match = query.match(queryMatcher)?.[1];
        if (match) {
          const matchBp = (resolveBreakpoints(context, "breakpoint") ?? []).find((i) => i.size === match)?.point;
          if (!themeMaxWidth)
            maxWidth = match;
          else if (matchBp)
            maxWidth = themeMaxWidth?.[matchBp];
          if (matchBp && !isString(themePadding))
            padding = themePadding?.[matchBp] ?? padding;
        }
      }
    }
    const css = { "max-width": maxWidth };
    if (!variantHandlers.length)
      css.width = "100%";
    if (theme.containers?.center) {
      css["margin-left"] = "auto";
      css["margin-right"] = "auto";
    }
    if (themePadding) {
      css["padding-left"] = padding;
      css["padding-right"] = padding;
    }
    return css;
  },
  { internal: true }
]];
var containerShortcuts = [[/^(?:(\w+)[:-])?container$/, ([, bp], context) => {
  let points = (resolveBreakpoints(context, "breakpoint") ?? []).map((i) => i.point);
  if (bp) {
    if (!points.includes(bp))
      return;
    points = points.slice(points.indexOf(bp));
  }
  const shortcuts = points.map((p) => `${p}:__container`);
  if (!bp)
    shortcuts.unshift("__container");
  return shortcuts;
}]];

// node_modules/@unocss/preset-wind4/dist/rules.mjs
var verticalAlignAlias = {
  mid: "middle",
  base: "baseline",
  btm: "bottom",
  baseline: "baseline",
  top: "top",
  start: "top",
  middle: "middle",
  bottom: "bottom",
  end: "bottom",
  "text-top": "text-top",
  "text-bottom": "text-bottom",
  sub: "sub",
  super: "super",
  ...Object.fromEntries(globalKeywords.map((x) => [x, x]))
};
var verticalAligns = [[
  /^(?:vertical|align|v)-(.+)$/,
  ([, v], { theme }) => ({ "vertical-align": verticalAlignAlias[v] ?? h.bracket.cssvar.numberWithUnit(v, theme) }),
  { autocomplete: [`(vertical|align|v)-(${Object.keys(verticalAlignAlias).join("|")})`, "(vertical|align|v)-<percentage>"] }
]];
var textAlignValues = [
  "center",
  "left",
  "right",
  "justify",
  "start",
  "end"
];
var textAligns = [...textAlignValues.map((v) => [`text-${v}`, { "text-align": v }]), ...[...globalKeywords, ...textAlignValues].map((v) => [`text-align-${v}`, { "text-align": v }])];
var animations = [
  [
    /^(?:animate-)?keyframes-(.+)$/,
    ([, name], { theme }) => {
      const kf = theme.animation?.keyframes?.[name];
      if (kf)
        return [`@keyframes ${name}${kf}`, { animation: name }];
    },
    { autocomplete: ["animate-keyframes-$animation.keyframes", "keyframes-$animation.keyframes"] }
  ],
  [
    /^animate-(.+)$/,
    ([, name], { theme }) => {
      const kf = theme.animation?.keyframes?.[name];
      if (kf) {
        const duration = theme.animation?.durations?.[name] ?? "1s";
        const timing = theme.animation?.timingFns?.[name] ?? "linear";
        const count = theme.animation?.counts?.[name] ?? 1;
        const props = theme.animation?.properties?.[name];
        return [`@keyframes ${name}${kf}`, {
          animation: `${name} ${duration} ${timing} ${count}`,
          ...props
        }];
      }
      return { animation: h.bracket.cssvar(name, theme) };
    },
    { autocomplete: "animate-$animation.keyframes" }
  ],
  [/^animate-name-(.+)/, ([, d], { theme }) => ({ "animation-name": h.bracket.cssvar(d, theme) ?? d })],
  [
    /^animate-duration-(.+)$/,
    ([, d], { theme }) => ({ "animation-duration": theme.duration?.[d || "DEFAULT"] ?? h.bracket.cssvar.time(d, theme) }),
    { autocomplete: ["animate-duration"] }
  ],
  [
    /^animate-delay-(.+)$/,
    ([, d], { theme }) => ({ "animation-delay": theme.duration?.[d || "DEFAULT"] ?? h.bracket.cssvar.time(d, theme) }),
    { autocomplete: ["animate-delay"] }
  ],
  [
    /^animate-ease(?:-(.+))?$/,
    ([, d], { theme }) => ({ "animation-timing-function": theme.ease?.[d || "DEFAULT"] ?? h.bracket.cssvar(d, theme) }),
    { autocomplete: ["animate-ease", "animate-ease-$ease"] }
  ],
  [
    /^animate-(fill-mode-|fill-|mode-)?(.+)$/,
    ([, t, d]) => [
      "none",
      "forwards",
      "backwards",
      "both",
      ...t ? globalKeywords : []
    ].includes(d) ? { "animation-fill-mode": d } : undefined,
    { autocomplete: [
      "animate-(fill|mode|fill-mode)",
      "animate-(fill|mode|fill-mode)-(none|forwards|backwards|both|inherit|initial|revert|revert-layer|unset)",
      "animate-(none|forwards|backwards|both|inherit|initial|revert|revert-layer|unset)"
    ] }
  ],
  [
    /^animate-(direction-)?(.+)$/,
    ([, t, d]) => [
      "normal",
      "reverse",
      "alternate",
      "alternate-reverse",
      ...t ? globalKeywords : []
    ].includes(d) ? { "animation-direction": d } : undefined,
    { autocomplete: [
      "animate-direction",
      "animate-direction-(normal|reverse|alternate|alternate-reverse|inherit|initial|revert|revert-layer|unset)",
      "animate-(normal|reverse|alternate|alternate-reverse|inherit|initial|revert|revert-layer|unset)"
    ] }
  ],
  [
    /^animate-(?:iteration-count-|iteration-|count-)(.+)$/,
    ([, d], { theme }) => ({ "animation-iteration-count": h.bracket.cssvar(d, theme) ?? d.replace(/-/g, ",") }),
    { autocomplete: ["animate-(iteration|count|iteration-count)", "animate-(iteration|count|iteration-count)-<num>"] }
  ],
  [
    /^animate-(play-state-|play-|state-)?(.+)$/,
    ([, t, d]) => [
      "paused",
      "running",
      ...t ? globalKeywords : []
    ].includes(d) ? { "animation-play-state": d } : undefined,
    { autocomplete: [
      "animate-(play|state|play-state)",
      "animate-(play|state|play-state)-(paused|running|inherit|initial|revert|revert-layer|unset)",
      "animate-(paused|running|inherit|initial|revert|revert-layer|unset)"
    ] }
  ],
  ["animate-none", { animation: "none" }],
  ...makeGlobalStaticRules("animate", "animation")
];
var properties2 = {
  "gradient-position": defineProperty("--un-gradient-position"),
  "gradient-from": defineProperty("--un-gradient-from", {
    syntax: "<color>",
    initialValue: "#0000"
  }),
  "gradient-via": defineProperty("--un-gradient-via", {
    syntax: "<color>",
    initialValue: "#0000"
  }),
  "gradient-to": defineProperty("--un-gradient-to", {
    syntax: "<color>",
    initialValue: "#0000"
  }),
  "gradient-stops": defineProperty("--un-gradient-stops"),
  "gradient-via-stops": defineProperty("--un-gradient-via-stops"),
  "gradient-from-position": defineProperty("--un-gradient-from-position", {
    syntax: "<length-percentage>",
    initialValue: "0%"
  }),
  "gradient-via-position": defineProperty("--un-gradient-via-position", {
    syntax: "<length-percentage>",
    initialValue: "50%"
  }),
  "gradient-to-position": defineProperty("--un-gradient-to-position", {
    syntax: "<length-percentage>",
    initialValue: "100%"
  })
};
function resolveModifier(modifier) {
  let interpolationMethod = "in oklab";
  if (modifier) {
    if (modifier.startsWith("[") && modifier.endsWith("]"))
      interpolationMethod = modifier.slice(1, -1);
    else
      switch (modifier) {
        case "longer":
        case "shorter":
        case "increasing":
        case "decreasing":
          interpolationMethod = `in oklch ${modifier} hue`;
          break;
        default:
          interpolationMethod = `in ${modifier}`;
      }
  }
  return interpolationMethod;
}
function bgGradientColorResolver() {
  return function* ([, position, body], { theme }) {
    const css = {};
    const data = parseColor2(body, theme);
    if (data) {
      const { color, keys, alpha } = data;
      if (color) {
        if (Object.values(SpecialColorKey).includes(color))
          css[`--un-gradient-${position}`] = color;
        else {
          css[`--un-${position}-opacity`] = alpha;
          const value = keys ? generateThemeVariable("colors", keys) : color;
          css[`--un-gradient-${position}`] = `color-mix(in oklab, ${value} var(--un-${position}-opacity), transparent)`;
          yield defineProperty(`--un-${position}-opacity`, {
            syntax: "<percentage>",
            initialValue: "100%"
          });
        }
        if (keys)
          themeTracking(`colors`, keys);
        if (theme)
          detectThemeValue(color, theme);
      }
    } else
      css[`--un-gradient-${position}`] = h.bracket.cssvar(body, theme);
    if (css[`--un-gradient-${position}`]) {
      switch (position) {
        case "from":
          yield {
            ...css,
            "--un-gradient-stops": "var(--un-gradient-via-stops, var(--un-gradient-position), var(--un-gradient-from) var(--un-gradient-from-position), var(--un-gradient-to) var(--un-gradient-to-position))"
          };
          break;
        case "via":
          yield {
            ...css,
            "--un-gradient-via-stops": `var(--un-gradient-position), var(--un-gradient-from) var(--un-gradient-from-position), var(--un-gradient-via) var(--un-gradient-via-position), var(--un-gradient-to) var(--un-gradient-to-position)`,
            "--un-gradient-stops": `var(--un-gradient-via-stops)`
          };
          break;
        case "to":
          yield {
            ...css,
            "--un-gradient-stops": "var(--un-gradient-via-stops, var(--un-gradient-position), var(--un-gradient-from) var(--un-gradient-from-position), var(--un-gradient-to) var(--un-gradient-to-position))"
          };
          break;
        case "stops":
          yield { ...css };
      }
      for (const p of Object.values(properties2))
        yield p;
    }
  };
}
function bgGradientPositionResolver() {
  return function* ([, mode, body], { theme }) {
    yield { [`--un-gradient-${mode}-position`]: `${h.bracket.cssvar.percent(body, theme)}` };
    for (const p of Object.values(properties2))
      yield p;
  };
}
var backgroundStyles = [
  [
    /^bg-(linear|radial|conic)-([^/]+)(?:\/(.+))?$/,
    ([, m, d, s], { theme }) => {
      let v;
      if (h.number(d) != null)
        v = `from ${h.number(d)}deg ${resolveModifier(s)};`;
      else
        v = h.bracket(d, theme);
      if (v)
        return {
          "--un-gradient-position": v,
          "background-image": `${m}-gradient(var(--un-gradient-stops))`
        };
    },
    { autocomplete: [
      "bg-(linear|radial|conic)",
      "(from|to|via)-$colors",
      "(from|to|via)-(op|opacity)",
      "(from|to|via)-(op|opacity)-<percent>"
    ] }
  ],
  [/^(from|via|to|stops)-(.+)$/, bgGradientColorResolver()],
  [/^(from|via|to)-op(?:acity)?-?(.+)$/, ([, position, opacity], { theme }) => ({ [`--un-${position}-opacity`]: h.bracket.percent(opacity, theme) })],
  [/^(from|via|to)-([\d.]+%)$/, bgGradientPositionResolver()],
  [
    /^bg-((?:repeating-)?(?:linear|radial|conic))$/,
    ([, s]) => ({ "background-image": `${s}-gradient(var(--un-gradient, var(--un-gradient-stops, rgb(255 255 255 / 0))))` }),
    { autocomplete: [
      "bg-gradient-repeating",
      "bg-gradient-(linear|radial|conic)",
      "bg-gradient-repeating-(linear|radial|conic)"
    ] }
  ],
  [
    /^bg-(gradient|linear|radial|conic)(?:-to-([rltb]{1,2}))?(?:\/(.+))?$/,
    ([, m, d, s]) => {
      return {
        "--un-gradient-position": `${d in positionMap ? `to ${positionMap[d]} ` : " "}${resolveModifier(s)}`,
        "background-image": `${m === "gradient" ? "linear" : m}-gradient(var(--un-gradient-stops))`
      };
    },
    { autocomplete: [
      "gradient",
      "linear",
      "radial",
      "conic"
    ].map((i) => {
      return `bg-${i}-to-(${Object.keys(positionMap).filter((k) => k.length <= 2 && Array.from(k).every((c) => "rltb".includes(c))).join("|")})`;
    }) }
  ],
  ["bg-none", { "background-image": "none" }],
  ["box-decoration-slice", { "box-decoration-break": "slice" }],
  ["box-decoration-clone", { "box-decoration-break": "clone" }],
  ...makeGlobalStaticRules("box-decoration", "box-decoration-break"),
  ["bg-auto", { "background-size": "auto" }],
  ["bg-cover", { "background-size": "cover" }],
  ["bg-contain", { "background-size": "contain" }],
  [/^bg-size-(.+)$/, ([, v], { theme }) => ({ "background-size": h.bracket.cssvar(v, theme) })],
  ["bg-fixed", { "background-attachment": "fixed" }],
  ["bg-local", { "background-attachment": "local" }],
  ["bg-scroll", { "background-attachment": "scroll" }],
  ["bg-clip-border", {
    "-webkit-background-clip": "border-box",
    "background-clip": "border-box"
  }],
  ["bg-clip-content", {
    "-webkit-background-clip": "content-box",
    "background-clip": "content-box"
  }],
  ["bg-clip-padding", {
    "-webkit-background-clip": "padding-box",
    "background-clip": "padding-box"
  }],
  ["bg-clip-text", {
    "-webkit-background-clip": "text",
    "background-clip": "text"
  }],
  ...globalKeywords.map((keyword) => [`bg-clip-${keyword}`, {
    "-webkit-background-clip": keyword,
    "background-clip": keyword
  }]),
  [/^bg-([-\w]{3,})$/, ([, s]) => ({ "background-position": positionMap[s] })],
  ["bg-repeat", { "background-repeat": "repeat" }],
  ["bg-no-repeat", { "background-repeat": "no-repeat" }],
  ["bg-repeat-x", { "background-repeat": "repeat-x" }],
  ["bg-repeat-y", { "background-repeat": "repeat-y" }],
  ["bg-repeat-round", { "background-repeat": "round" }],
  ["bg-repeat-space", { "background-repeat": "space" }],
  ...makeGlobalStaticRules("bg-repeat", "background-repeat"),
  ["bg-origin-border", { "background-origin": "border-box" }],
  ["bg-origin-padding", { "background-origin": "padding-box" }],
  ["bg-origin-content", { "background-origin": "content-box" }],
  ...makeGlobalStaticRules("bg-origin", "background-origin")
];
var outline = [
  [
    /^outline-(?:width-|size-)?(.+)$/,
    handleWidth$2,
    { autocomplete: "outline-(width|size)-<num>" }
  ],
  [
    /^outline-(?:color-)?(.+)$/,
    handleColorOrWidth$2,
    { autocomplete: "outline-$colors" }
  ],
  [
    /^outline-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-outline-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "outline-(op|opacity)-<percent>" }
  ],
  [
    /^outline-offset-(.+)$/,
    ([, d], { theme }) => ({ "outline-offset": h.bracket.cssvar.global.px(d, theme) }),
    { autocomplete: "outline-(offset)-<num>" }
  ],
  ["outline-offset-none", { "outline-offset": "0" }],
  ["outline", [{
    "outline-style": "var(--un-outline-style)",
    "outline-width": "1px"
  }, defineProperty("--un-outline-style", { initialValue: "solid" })]],
  ["outline-hidden", [{ "outline-style": "none" }, {
    [symbols.parent]: `@media (forced-colors: active)`,
    outline: `2px solid transparent`,
    "outline-offset": `2px`
  }]],
  ["outline-none", {
    "--un-outline-style": "none",
    "outline-style": "none"
  }],
  ...[
    "auto",
    "dashed",
    "dotted",
    "double",
    "solid",
    "groove",
    "ridge",
    "inset",
    "outset",
    ...globalKeywords
  ].map((v) => [`outline-${v}`, {
    "--un-outline-style": v,
    "outline-style": v
  }])
];
function* handleWidth$2([, b], { theme }) {
  const v = h.bracket.cssvar.global.px(b, theme);
  if (v != null) {
    yield {
      "outline-style": "var(--un-outline-style)",
      "outline-width": v
    };
    yield defineProperty("--un-outline-style", { initialValue: "solid" });
  }
}
function* handleColorOrWidth$2(match, ctx) {
  if (isSize(match[1]))
    yield* handleWidth$2(match, ctx);
  else {
    const result = colorResolver("outline-color", "outline")(match, ctx);
    if (result)
      for (const i of result)
        yield i;
  }
}
var appearance = [["appearance-auto", {
  "-webkit-appearance": "auto",
  appearance: "auto"
}], ["appearance-none", {
  "-webkit-appearance": "none",
  appearance: "none"
}]];
function willChangeProperty(prop, theme) {
  const v = h.bracket(prop, theme);
  if (v && h.properties(v))
    return v;
  return h.properties.auto.cssvar.global(prop) ?? {
    contents: "contents",
    scroll: "scroll-position"
  }[prop];
}
var willChange = [[/^will-change-(.+)/, ([, p], { theme }) => ({ "will-change": willChangeProperty(p, theme) })]];
var listStyles = {
  disc: "disc",
  circle: "circle",
  square: "square",
  decimal: "decimal",
  "zero-decimal": "decimal-leading-zero",
  greek: "lower-greek",
  roman: "lower-roman",
  "upper-roman": "upper-roman",
  alpha: "lower-alpha",
  "upper-alpha": "upper-alpha",
  latin: "lower-latin",
  "upper-latin": "upper-latin"
};
var listStyle = [
  [
    /^list-(.+?)(?:-(outside|inside))?$/,
    ([, alias, position]) => {
      const style = listStyles[alias];
      if (style) {
        if (position)
          return {
            "list-style-position": position,
            "list-style-type": style
          };
        return { "list-style-type": style };
      }
    },
    { autocomplete: [`list-(${Object.keys(listStyles).join("|")})`, `list-(${Object.keys(listStyles).join("|")})-(outside|inside)`] }
  ],
  ["list-outside", { "list-style-position": "outside" }],
  ["list-inside", { "list-style-position": "inside" }],
  ["list-none", { "list-style-type": "none" }],
  [/^list-image-(.+)$/, ([, d], { theme }) => {
    if (/^\[url\(.+\)\]$/.test(d))
      return { "list-style-image": h.bracket(d, theme) };
  }],
  ["list-image-none", { "list-style-image": "none" }],
  ...makeGlobalStaticRules("list", "list-style-type")
];
var accents = [[
  /^accent-(.+)$/,
  colorResolver("accent-color", "accent"),
  { autocomplete: "accent-$colors" }
], [
  /^accent-op(?:acity)?-?(.+)$/,
  ([, d], { theme }) => ({ "--un-accent-opacity": h.bracket.percent(d, theme) }),
  { autocomplete: ["accent-(op|opacity)", "accent-(op|opacity)-<percent>"] }
]];
var carets = [[
  /^caret-(.+)$/,
  colorResolver("caret-color", "caret"),
  { autocomplete: "caret-$colors" }
], [
  /^caret-op(?:acity)?-?(.+)$/,
  ([, d], { theme }) => ({ "--un-caret-opacity": h.bracket.percent(d, theme) }),
  { autocomplete: ["caret-(op|opacity)", "caret-(op|opacity)-<percent>"] }
]];
var imageRenderings = [
  ["image-render-auto", { "image-rendering": "auto" }],
  ["image-render-edge", { "image-rendering": "crisp-edges" }],
  ["image-render-pixel", [
    ["-ms-interpolation-mode", "nearest-neighbor"],
    ["image-rendering", "-webkit-optimize-contrast"],
    ["image-rendering", "-moz-crisp-edges"],
    ["image-rendering", "-o-pixelated"],
    ["image-rendering", "pixelated"]
  ]]
];
var overscrolls = [
  ["overscroll-auto", { "overscroll-behavior": "auto" }],
  ["overscroll-contain", { "overscroll-behavior": "contain" }],
  ["overscroll-none", { "overscroll-behavior": "none" }],
  ...makeGlobalStaticRules("overscroll", "overscroll-behavior"),
  ["overscroll-x-auto", { "overscroll-behavior-x": "auto" }],
  ["overscroll-x-contain", { "overscroll-behavior-x": "contain" }],
  ["overscroll-x-none", { "overscroll-behavior-x": "none" }],
  ...makeGlobalStaticRules("overscroll-x", "overscroll-behavior-x"),
  ["overscroll-y-auto", { "overscroll-behavior-y": "auto" }],
  ["overscroll-y-contain", { "overscroll-behavior-y": "contain" }],
  ["overscroll-y-none", { "overscroll-behavior-y": "none" }],
  ...makeGlobalStaticRules("overscroll-y", "overscroll-behavior-y")
];
var scrollBehaviors = [
  ["scroll-auto", { "scroll-behavior": "auto" }],
  ["scroll-smooth", { "scroll-behavior": "smooth" }],
  ...makeGlobalStaticRules("scroll", "scroll-behavior")
];
var borderStyles = [
  "solid",
  "dashed",
  "dotted",
  "double",
  "hidden",
  "none",
  "groove",
  "ridge",
  "inset",
  "outset",
  ...globalKeywords
];
var borders = [
  [
    /^(?:border|b)()(?:-(.+))?$/,
    handlerBorderSize,
    { autocomplete: "(border|b)-<directions>" }
  ],
  [/^(?:border|b)-([xy])(?:-(.+))?$/, handlerBorderSize],
  [/^(?:border|b)-([rltbse])(?:-(.+))?$/, handlerBorderSize],
  [/^(?:border|b)-(block|inline)(?:-(.+))?$/, handlerBorderSize],
  [/^(?:border|b)-([bi][se])(?:-(.+))?$/, handlerBorderSize],
  [
    /^(?:border|b)-()(?:width|size)-(.+)$/,
    handlerBorderSize,
    { autocomplete: ["(border|b)-<num>", "(border|b)-<directions>-<num>"] }
  ],
  [/^(?:border|b)-([xy])-(?:width|size)-(.+)$/, handlerBorderSize],
  [/^(?:border|b)-([rltbse])-(?:width|size)-(.+)$/, handlerBorderSize],
  [/^(?:border|b)-(block|inline)-(?:width|size)-(.+)$/, handlerBorderSize],
  [/^(?:border|b)-([bi][se])-(?:width|size)-(.+)$/, handlerBorderSize],
  [
    /^(?:border|b)-()(?:color-)?(.+)$/,
    handlerBorderColorOrSize,
    { autocomplete: ["(border|b)-$colors", "(border|b)-<directions>-$colors"] }
  ],
  [/^(?:border|b)-([xy])-(?:color-)?(.+)$/, handlerBorderColorOrSize],
  [/^(?:border|b)-([rltbse])-(?:color-)?(.+)$/, handlerBorderColorOrSize],
  [/^(?:border|b)-(block|inline)-(?:color-)?(.+)$/, handlerBorderColorOrSize],
  [/^(?:border|b)-([bi][se])-(?:color-)?(.+)$/, handlerBorderColorOrSize],
  [
    /^(?:border|b)-()op(?:acity)?-?(.+)$/,
    handlerBorderOpacity,
    { autocomplete: "(border|b)-(op|opacity)-<percent>" }
  ],
  [/^(?:border|b)-([xy])-op(?:acity)?-?(.+)$/, handlerBorderOpacity],
  [/^(?:border|b)-([rltbse])-op(?:acity)?-?(.+)$/, handlerBorderOpacity],
  [/^(?:border|b)-(block|inline)-op(?:acity)?-?(.+)$/, handlerBorderOpacity],
  [/^(?:border|b)-([bi][se])-op(?:acity)?-?(.+)$/, handlerBorderOpacity],
  [
    /^(?:border-|b-)?(?:rounded|rd)()(?:-(.+))?$/,
    handlerRounded,
    { autocomplete: [
      "(border|b)-(rounded|rd)",
      "(border|b)-(rounded|rd)-$radius",
      "(rounded|rd)",
      "(rounded|rd)-$radius"
    ] }
  ],
  [/^(?:border-|b-)?(?:rounded|rd)-([rltbse])(?:-(.+))?$/, handlerRounded],
  [/^(?:border-|b-)?(?:rounded|rd)-([rltb]{2})(?:-(.+))?$/, handlerRounded],
  [/^(?:border-|b-)?(?:rounded|rd)-([bise][se])(?:-(.+))?$/, handlerRounded],
  [/^(?:border-|b-)?(?:rounded|rd)-([bi][se]-[bi][se])(?:-(.+))?$/, handlerRounded],
  [
    /^(?:border|b)-(?:style-)?()(.+)$/,
    handlerBorderStyle,
    { autocomplete: [
      "(border|b)-style",
      `(border|b)-(${borderStyles.join("|")})`,
      "(border|b)-<directions>-style",
      `(border|b)-<directions>-(${borderStyles.join("|")})`,
      `(border|b)-<directions>-style-(${borderStyles.join("|")})`,
      `(border|b)-style-(${borderStyles.join("|")})`
    ] }
  ],
  [/^(?:border|b)-([xy])-(?:style-)?(.+)$/, handlerBorderStyle],
  [/^(?:border|b)-([rltbse])-(?:style-)?(.+)$/, handlerBorderStyle],
  [/^(?:border|b)-(block|inline)-(?:style-)?(.+)$/, handlerBorderStyle],
  [/^(?:border|b)-([bi][se])-(?:style-)?(.+)$/, handlerBorderStyle]
];
function borderColorResolver(direction) {
  return ([, body], ctx) => {
    const data = parseColor2(body, ctx.theme);
    const result = colorCSSGenerator(data, `border${direction}-color`, `border${direction}`, ctx);
    if (result) {
      const css = result[0];
      if (data?.color && !Object.values(SpecialColorKey).includes(data.color) && !data.alpha && direction && direction !== "")
        css[`--un-border${direction}-opacity`] = `var(--un-border-opacity)`;
      return result;
    }
  };
}
function handlerBorderSize([, a = "", b = "1"], { theme }) {
  const v = h.bracket.bracketOfLength.cssvar.global.px(b, theme);
  if (a in directionMap && v != null)
    return directionMap[a].map((i) => [`border${i}-width`, v]);
}
function handlerBorderColorOrSize([, a = "", b], ctx) {
  if (a in directionMap) {
    if (isSize(b))
      return handlerBorderSize([
        "",
        a,
        b
      ], ctx);
    const bracketColor = h.bracketOfColor(b, ctx.theme);
    b = bracketColor ?? b;
    if (bracketColor != null || hasParseableColor(b, ctx.theme)) {
      const directions = directionMap[a].map((i) => borderColorResolver(i)(["", b], ctx) ?? colorCSSGenerator({
        color: b,
        name: "_"
      }, `border${i}-color`, `border${i}`, ctx)).filter(notNull);
      return [directions.map((d) => d[0]).reduce((acc, item) => {
        Object.assign(acc, item);
        return acc;
      }, {}), ...directions.flatMap((d) => d.slice(1))];
    }
  }
}
function handlerBorderOpacity([, a = "", opacity], { theme }) {
  const v = h.bracket.percent.cssvar(opacity, theme);
  if (a in directionMap && v != null)
    return directionMap[a].map((i) => [`--un-border${i}-opacity`, v]);
}
function handlerRounded([, a = "", s = "DEFAULT"], { theme }) {
  if (a in cornerMap) {
    if (s === "full")
      return cornerMap[a].map((i) => [`border${i}-radius`, "calc(infinity * 1px)"]);
    const _v = theme.radius?.[s] ?? h.bracket.cssvar.global.fraction.rem(s, theme);
    if (_v != null) {
      const isVar = theme.radius && s in theme.radius;
      if (isVar)
        themeTracking(`radius`, s);
      return cornerMap[a].map((i) => [`border${i}-radius`, isVar ? generateThemeVariable("radius", s) : _v]);
    }
  }
}
function handlerBorderStyle([, a = "", s]) {
  if (borderStyles.includes(s) && a in directionMap)
    return [["--un-border-style", s], ...directionMap[a].map((i) => [`border${i}-style`, s])];
}
var opacity = [[/^op(?:acity)?-?(.+)$/, ([, d], { theme }) => ({ opacity: h.bracket.percent.cssvar(d, theme) })]];
var bgUrlRE = /^\[url\(.+\)\]$/;
var bgLengthRE = /^\[(?:length|size):.+\]$/;
var bgPositionRE = /^\[position:.+\]$/;
var bgGradientRE = /^\[(?:linear|conic|radial)-gradient\(.+\)\]$/;
var bgImageRE = /^\[image:.+\]$/;
var bgColors = [[
  /^bg-(.+)$/,
  (match, ctx) => {
    const d = match[1];
    const { theme } = ctx;
    if (bgUrlRE.test(d))
      return {
        "--un-url": h.bracket(d, theme),
        "background-image": "var(--un-url)"
      };
    const bracketLength = h.bracketOfLength(d, theme);
    if (bgLengthRE.test(d) && bracketLength != null)
      return { "background-size": bracketLength.split(" ").map((e) => h.fraction.auto.px.cssvar(e) ?? e).join(" ") };
    const bracketPosition = h.bracketOfPosition(d, theme);
    if ((isSize(d) || bgPositionRE.test(d)) && bracketPosition != null)
      return { "background-position": bracketPosition.split(" ").map((e) => h.position.fraction.auto.px.cssvar(e) ?? e).join(" ") };
    if (bgGradientRE.test(d) || bgImageRE.test(d)) {
      const s = h.bracket(d, theme);
      if (s)
        return { "background-image": (s.startsWith("http") ? `url(${s})` : h.cssvar(s)) ?? s };
    }
    return colorResolver("background-color", "bg")(match, ctx);
  },
  { autocomplete: "bg-$colors" }
], [
  /^bg-op(?:acity)?-?(.+)$/,
  ([, opacity], { theme }) => ({ "--un-bg-opacity": h.bracket.percent.cssvar(opacity, theme) }),
  { autocomplete: "bg-(op|opacity)-<percent>" }
]];
var colorScheme = [[/^(?:color-)?scheme-(.+)$/, ([, v]) => ({ "color-scheme": v.split("-").join(" ") })]];
var columns = [
  [
    /^columns-(.+)$/,
    ([, v], { theme }) => {
      if (theme.container && v in theme.container) {
        themeTracking("container", v);
        return { columns: generateThemeVariable("container", v) };
      }
      return { columns: h.bracket.numberWithUnit.number.cssvar(v, theme) };
    },
    { autocomplete: ["columns-<num>", "columns-$container"] }
  ],
  ["columns-auto", { columns: "auto" }],
  ["break-before-auto", { "break-before": "auto" }],
  ["break-before-avoid", { "break-before": "avoid" }],
  ["break-before-all", { "break-before": "all" }],
  ["break-before-avoid-page", { "break-before": "avoid-page" }],
  ["break-before-page", { "break-before": "page" }],
  ["break-before-left", { "break-before": "left" }],
  ["break-before-right", { "break-before": "right" }],
  ["break-before-column", { "break-before": "column" }],
  ...makeGlobalStaticRules("break-before"),
  ["break-inside-auto", { "break-inside": "auto" }],
  ["break-inside-avoid", { "break-inside": "avoid" }],
  ["break-inside-avoid-page", { "break-inside": "avoid-page" }],
  ["break-inside-avoid-column", { "break-inside": "avoid-column" }],
  ...makeGlobalStaticRules("break-inside"),
  ["break-after-auto", { "break-after": "auto" }],
  ["break-after-avoid", { "break-after": "avoid" }],
  ["break-after-all", { "break-after": "all" }],
  ["break-after-avoid-page", { "break-after": "avoid-page" }],
  ["break-after-page", { "break-after": "page" }],
  ["break-after-left", { "break-after": "left" }],
  ["break-after-right", { "break-after": "right" }],
  ["break-after-column", { "break-after": "column" }],
  ...makeGlobalStaticRules("break-after")
];
var decorationStyles = [
  "solid",
  "double",
  "dotted",
  "dashed",
  "wavy",
  ...globalKeywords
];
var textDecorations = [
  [
    /^(?:decoration-)?(underline|overline|line-through)$/,
    ([, s]) => ({ "text-decoration-line": s }),
    { autocomplete: "decoration-(underline|overline|line-through)" }
  ],
  [
    /^(?:underline|decoration)-(?:size-)?(.+)$/,
    handleWidth$1,
    { autocomplete: "(underline|decoration)-<num>" }
  ],
  [
    /^(?:underline|decoration)-(auto|from-font)$/,
    ([, s]) => ({ "text-decoration-thickness": s }),
    { autocomplete: "(underline|decoration)-(auto|from-font)" }
  ],
  [
    /^(?:underline|decoration)-(.+)$/,
    handleColorOrWidth$1,
    { autocomplete: "(underline|decoration)-$colors" }
  ],
  [
    /^(?:underline|decoration)-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-line-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "(underline|decoration)-(op|opacity)-<percent>" }
  ],
  [
    /^(?:underline|decoration)-offset-(.+)$/,
    ([, s], { theme }) => ({ "text-underline-offset": h.auto.bracket.cssvar.global.px(s, theme) }),
    { autocomplete: "(underline|decoration)-(offset)-<num>" }
  ],
  ...decorationStyles.map((v) => [`underline-${v}`, { "text-decoration-style": v }]),
  ...decorationStyles.map((v) => [`decoration-${v}`, { "text-decoration-style": v }]),
  ["no-underline", { "text-decoration": "none" }],
  ["decoration-none", { "text-decoration": "none" }]
];
function handleWidth$1([, b], { theme }) {
  return { "text-decoration-thickness": h.bracket.cssvar.global.px(b, theme) };
}
function handleColorOrWidth$1(match, ctx) {
  if (isSize(match[1]))
    return handleWidth$1(match, ctx);
  const result = colorResolver("text-decoration-color", "line")(match, ctx);
  if (result) {
    const css = result[0];
    css["-webkit-text-decoration-color"] = css["text-decoration-color"];
    return result;
  }
}
var paddings = [
  [
    /^pa?()-?(.+)$/,
    directionSize("padding"),
    { autocomplete: ["(m|p)<num>", "(m|p)-<num>"] }
  ],
  [
    /^p-?xy()()$/,
    directionSize("padding"),
    { autocomplete: "(m|p)-(xy)" }
  ],
  [/^p-?([xy])(?:-?(.+))?$/, directionSize("padding")],
  [
    /^p-?([rltbse])(?:-?(.+))?$/,
    directionSize("padding"),
    { autocomplete: "(m|p)<directions>-<num>" }
  ],
  [
    /^p-(block|inline)(?:-(.+))?$/,
    directionSize("padding"),
    { autocomplete: "(m|p)-(block|inline)-<num>" }
  ],
  [
    /^p-?([bi][se])(?:-?(.+))?$/,
    directionSize("padding"),
    { autocomplete: "(m|p)-(bs|be|is|ie)-<num>" }
  ]
];
var margins = [
  [/^ma?()-?(.+)$/, directionSize("margin")],
  [/^m-?xy()()$/, directionSize("margin")],
  [/^m-?([xy])(?:-?(.+))?$/, directionSize("margin")],
  [/^m-?([rltbse])(?:-?(.+))?$/, directionSize("margin")],
  [/^m-(block|inline)(?:-(.+))?$/, directionSize("margin")],
  [/^m-?([bi][se])(?:-?(.+))?$/, directionSize("margin")]
];
var spaces = [[
  /^space-([xy])-(.+)$/,
  handlerSpace,
  { autocomplete: [
    "space-(x|y)",
    "space-(x|y)-reverse",
    "space-(x|y)-$spacing"
  ] }
], [/^space-([xy])-reverse$/, function* ([m, d], { symbols: symbols2 }) {
  yield {
    [symbols2.variants]: [notLastChildSelectorVariant(m)],
    [`--un-space-${d}-reverse`]: "1"
  };
  yield defineProperty(`--un-space-${d}-reverse`, { initialValue: 0 });
}]];
function notLastChildSelectorVariant(s) {
  return {
    matcher: s,
    order: 1,
    handle: (input, next) => next({
      ...input,
      parent: `${input.parent ? `${input.parent} $$ ` : ""}${input.selector}`,
      selector: ":where(&>:not(:last-child))"
    })
  };
}
function* handlerSpace([m, d, s], { theme, symbols: symbols2 }) {
  let v;
  const num = numberResolver(s);
  if (num != null) {
    themeTracking(`spacing`);
    v = `calc(var(--spacing) * ${num})`;
  } else
    v = theme.spacing?.[s] ?? h.bracket.cssvar.auto.fraction.rem(s || "1", theme);
  if (v != null) {
    const results = directionMap[d === "x" ? "inline" : "block"].map((item, index) => {
      return [`margin${item}`, `calc(${v} * ${index === 0 ? `var(--un-space-${d}-reverse)` : `calc(1 - var(--un-space-${d}-reverse))`})`];
    });
    if (results) {
      yield {
        [symbols2.variants]: [notLastChildSelectorVariant(m)],
        [`--un-space-${d}-reverse`]: "0",
        ...Object.fromEntries(results)
      };
      yield defineProperty(`--un-space-${d}-reverse`, { initialValue: 0 });
    }
  }
}
var divides = [
  [
    /^divide-(.+)$/,
    function* (match, ctx) {
      const result = colorResolver("border-color", "divide")(match, ctx);
      if (result) {
        yield {
          [ctx.symbols.variants]: [notLastChildSelectorVariant(match[0])],
          ...result[0]
        };
        yield result[1];
      }
    },
    { autocomplete: "divide-$colors" }
  ],
  [
    /^divide-op(?:acity)?-?(.+)$/,
    function* ([match, opacity], { symbols: symbols2, theme }) {
      yield {
        [symbols2.variants]: [notLastChildSelectorVariant(match)],
        "--un-divide-opacity": h.bracket.percent(opacity, theme)
      };
    },
    { autocomplete: ["divide-(op|opacity)", "divide-(op|opacity)-<percent>"] }
  ],
  [
    /^divide-?([xy])$/,
    handlerDivide,
    { autocomplete: ["divide-(x|y)", "divide-(x|y)-reverse"] }
  ],
  [/^divide-?([xy])-?(.+)$/, handlerDivide],
  [/^divide-?([xy])-reverse$/, function* ([m, d], { symbols: symbols2 }) {
    yield {
      [symbols2.variants]: [notLastChildSelectorVariant(m)],
      [`--un-divide-${d}-reverse`]: "1"
    };
    yield defineProperty(`--un-divide-${d}-reverse`, { initialValue: 0 });
  }],
  [
    new RegExp(`^divide-(${borderStyles.join("|")})$`),
    function* ([match, style], { symbols: symbols2 }) {
      yield {
        [symbols2.variants]: [notLastChildSelectorVariant(match)],
        "border-style": style
      };
    },
    { autocomplete: borderStyles.map((i) => `divide-${i}`) }
  ]
];
function* handlerDivide([m, d, s], { symbols: symbols2, theme }) {
  let v = h.bracket.cssvar.px(s || "1", theme);
  if (v != null) {
    if (v === "0")
      v = "0px";
    const results = {
      x: ["-left", "-right"],
      y: ["-top", "-bottom"]
    }[d].map((item) => {
      const value = item.endsWith("left") || item.endsWith("top") ? `calc(${v} * var(--un-divide-${d}-reverse))` : `calc(${v} * calc(1 - var(--un-divide-${d}-reverse)))`;
      return [[`border${item}-width`, value], [`border${item}-style`, `var(--un-border-style)`]];
    });
    if (results) {
      yield {
        [symbols2.variants]: [notLastChildSelectorVariant(m)],
        [`--un-divide-${d}-reverse`]: 0,
        ...Object.fromEntries(results.flat())
      };
      yield defineProperty(`--un-divide-${d}-reverse`, { initialValue: 0 });
      yield defineProperty(`--un-border-style`, { initialValue: "solid" });
    }
  }
}
var filterBaseKeys = [
  "blur",
  "brightness",
  "contrast",
  "grayscale",
  "hue-rotate",
  "invert",
  "saturate",
  "sepia",
  "drop-shadow"
];
var filterProperties = filterBaseKeys.map((i) => defineProperty(`--un-${i}`));
var filterCSS = filterBaseKeys.map((i) => `var(--un-${i},)`).join(" ");
var backdropBaseKeys = [
  "backdrop-blur",
  "backdrop-brightness",
  "backdrop-contrast",
  "backdrop-grayscale",
  "backdrop-hue-rotate",
  "backdrop-invert",
  "backdrop-opacity",
  "backdrop-saturate",
  "backdrop-sepia"
];
var backdropProperties = backdropBaseKeys.map((i) => defineProperty(`--un-${i}`));
var backdropCSS = backdropBaseKeys.map((i) => `var(--un-${i},)`).join(" ");
function percentWithDefault(str, theme) {
  let v = h.bracket.cssvar(str || "", theme);
  if (v != null)
    return v;
  v = str ? h.percent(str) : "100%";
  if (v != null && Number.parseFloat(v.slice(0, -1)) <= 100)
    return v;
}
function toFilter(varName, resolver) {
  return ([, b, s], { theme }) => {
    const value = resolver(s, theme) ?? (s === "none" ? "0" : "");
    if (value !== "") {
      if (b)
        return [{
          [`--un-${b}${varName}`]: `${varName}(${value})`,
          "-webkit-backdrop-filter": backdropCSS,
          "backdrop-filter": backdropCSS
        }, ...backdropProperties];
      else
        return [{
          [`--un-${varName}`]: `${varName}(${value})`,
          filter: filterCSS
        }, ...filterProperties];
    }
  };
}
function dropShadowResolver(match, ctx) {
  const [, s] = match;
  const { theme } = ctx;
  let res = [];
  if (s) {
    res = getStringComponents(s, "/", 2) ?? [];
    if (s.startsWith("/"))
      res = ["", s.slice(1)];
  }
  let v = theme.dropShadow?.[res[0] || "DEFAULT"];
  const c = s ? h.bracket.cssvar(s, theme) : undefined;
  if ((v != null || c != null) && !hasParseableColor(c, theme)) {
    const alpha = res[1] ? h.bracket.percent.cssvar(res[1], theme) : undefined;
    return [{
      "--un-drop-shadow-opacity": alpha,
      "--un-drop-shadow": `drop-shadow(${colorableShadows(v || c, "--un-drop-shadow-color", alpha).join(") drop-shadow(")})`,
      filter: filterCSS
    }, ...filterProperties];
  }
  if (hasParseableColor(s, theme))
    return colorResolver("--un-drop-shadow-color", "drop-shadow")(match, ctx);
  v = h.bracket.cssvar(s, theme) ?? (s === "none" ? "" : undefined);
  if (v != null)
    return [{
      "--un-drop-shadow": v ? `drop-shadow(${v})` : v,
      filter: filterCSS
    }, ...filterProperties];
}
var filters = [
  [
    /^(?:(backdrop-)|filter-)?blur(?:-(.+))?$/,
    toFilter("blur", (s, theme) => theme.blur?.[s || "DEFAULT"] || h.bracket.cssvar.px(s, theme)),
    { autocomplete: [
      "(backdrop|filter)-blur-$blur",
      "blur-$blur",
      "filter-blur"
    ] }
  ],
  [
    /^(?:(backdrop-)|filter-)?brightness-(.+)$/,
    toFilter("brightness", (s, theme) => h.bracket.cssvar.percent(s, theme)),
    { autocomplete: ["(backdrop|filter)-brightness-<percent>", "brightness-<percent>"] }
  ],
  [
    /^(?:(backdrop-)|filter-)?contrast-(.+)$/,
    toFilter("contrast", (s, theme) => h.bracket.cssvar.percent(s, theme)),
    { autocomplete: ["(backdrop|filter)-contrast-<percent>", "contrast-<percent>"] }
  ],
  [
    /^(?:filter-)?drop-shadow(?:-?(.+))?$/,
    dropShadowResolver,
    { autocomplete: [
      "filter-drop",
      "filter-drop-shadow",
      "filter-drop-shadow-color",
      "drop-shadow",
      "drop-shadow-color",
      "filter-drop-shadow-$dropShadow",
      "drop-shadow-$dropShadow",
      "filter-drop-shadow-$colors",
      "drop-shadow-$colors",
      "filter-drop-shadow-color-$colors",
      "drop-shadow-color-$colors",
      "filter-drop-shadow-color-(op|opacity)",
      "drop-shadow-color-(op|opacity)",
      "filter-drop-shadow-color-(op|opacity)-<percent>",
      "drop-shadow(-color)?-(op|opacity)-<percent>"
    ] }
  ],
  [/^(?:filter-)?drop-shadow-color-(.+)$/, colorResolver("--un-drop-shadow-color", "drop-shadow")],
  [/^(?:filter-)?drop-shadow(?:-color)?-op(?:acity)?-?(.+)$/, ([, opacity], { theme }) => ({ "--un-drop-shadow-opacity": h.bracket.percent(opacity, theme) })],
  [
    /^(?:(backdrop-)|filter-)?grayscale(?:-(.+))?$/,
    toFilter("grayscale", percentWithDefault),
    { autocomplete: [
      "(backdrop|filter)-grayscale",
      "(backdrop|filter)-grayscale-<percent>",
      "grayscale-<percent>"
    ] }
  ],
  [/^(?:(backdrop-)|filter-)?hue-rotate-(.+)$/, toFilter("hue-rotate", (s, theme) => h.bracket.cssvar.degree(s, theme))],
  [
    /^(?:(backdrop-)|filter-)?invert(?:-(.+))?$/,
    toFilter("invert", percentWithDefault),
    { autocomplete: [
      "(backdrop|filter)-invert",
      "(backdrop|filter)-invert-<percent>",
      "invert-<percent>"
    ] }
  ],
  [
    /^(backdrop-)op(?:acity)?-(.+)$/,
    toFilter("opacity", (s, theme) => h.bracket.cssvar.percent(s, theme)),
    { autocomplete: ["backdrop-(op|opacity)", "backdrop-(op|opacity)-<percent>"] }
  ],
  [
    /^(?:(backdrop-)|filter-)?saturate-(.+)$/,
    toFilter("saturate", (s, theme) => h.bracket.cssvar.percent(s, theme)),
    { autocomplete: [
      "(backdrop|filter)-saturate",
      "(backdrop|filter)-saturate-<percent>",
      "saturate-<percent>"
    ] }
  ],
  [
    /^(?:(backdrop-)|filter-)?sepia(?:-(.+))?$/,
    toFilter("sepia", percentWithDefault),
    { autocomplete: [
      "(backdrop|filter)-sepia",
      "(backdrop|filter)-sepia-<percent>",
      "sepia-<percent>"
    ] }
  ],
  ["filter", { filter: filterCSS }],
  ["backdrop-filter", {
    "-webkit-backdrop-filter": backdropCSS,
    "backdrop-filter": backdropCSS
  }],
  ["filter-none", { filter: "none" }],
  ["backdrop-filter-none", {
    "-webkit-backdrop-filter": "none",
    "backdrop-filter": "none"
  }],
  ...globalKeywords.map((keyword) => [`filter-${keyword}`, { filter: keyword }]),
  ...globalKeywords.map((keyword) => [`backdrop-filter-${keyword}`, {
    "-webkit-backdrop-filter": keyword,
    "backdrop-filter": keyword
  }])
];
var flex = [
  ["flex", { display: "flex" }],
  ["inline-flex", { display: "inline-flex" }],
  ["flex-inline", { display: "inline-flex" }],
  [/^flex-(.*)$/, ([, d], { theme }) => {
    const value = h.bracket(d, theme);
    return { flex: value != null ? value.split(" ").map((e) => h.cssvar.fraction(e) ?? e).join(" ") : h.cssvar.fraction(d) };
  }],
  ["flex-1", { flex: "1 1 0%" }],
  ["flex-auto", { flex: "1 1 auto" }],
  ["flex-initial", { flex: "0 1 auto" }],
  ["flex-none", { flex: "none" }],
  [
    /^(?:flex-)?shrink(?:-(.*))?$/,
    ([, d = ""], { theme }) => ({ "flex-shrink": h.bracket.cssvar.number(d, theme) ?? 1 }),
    { autocomplete: ["flex-shrink-<num>", "shrink-<num>"] }
  ],
  [
    /^(?:flex-)?grow(?:-(.*))?$/,
    ([, d = ""], { theme }) => ({ "flex-grow": h.bracket.cssvar.number(d, theme) ?? 1 }),
    { autocomplete: ["flex-grow-<num>", "grow-<num>"] }
  ],
  [
    /^(?:flex-)?basis-(.+)$/,
    ([, d], { theme }) => {
      const v = numberResolver(d);
      if (v != null) {
        themeTracking(`spacing`);
        return { "flex-basis": `calc(var(--spacing) * ${v})` };
      }
      return { "flex-basis": h.bracket.cssvar.auto.fraction.rem(d, theme) };
    },
    { autocomplete: ["flex-basis-$spacing", "basis-$spacing"] }
  ],
  ["flex-row", { "flex-direction": "row" }],
  ["flex-row-reverse", { "flex-direction": "row-reverse" }],
  ["flex-col", { "flex-direction": "column" }],
  ["flex-col-reverse", { "flex-direction": "column-reverse" }],
  ["flex-wrap", { "flex-wrap": "wrap" }],
  ["flex-wrap-reverse", { "flex-wrap": "wrap-reverse" }],
  ["flex-nowrap", { "flex-wrap": "nowrap" }]
];
var directions = {
  "": [""],
  x: ["column-"],
  y: ["row-"],
  col: ["column-"],
  row: ["row-"]
};
var directionFormatter = (p, i) => `${i}${p}`;
var gaps = [[
  /^(?:flex-|grid-)?gap-?()(.+)$/,
  directionSize("gap", directions, directionFormatter),
  { autocomplete: ["gap-$spacing", "gap-<num>"] }
], [
  /^(?:flex-|grid-)?gap-(col|row|x|y)-?(.+)$/,
  directionSize("gap", directions, directionFormatter),
  { autocomplete: ["gap-(col|row|x|y)-$spacing", "gap-(col|row|x|y)-<num>"] }
]];
var ruleDirections = {
  "": "",
  x: "row-",
  y: "column-",
  col: "column-",
  row: "row-"
};
var gapRules = [
  [
    /^rule(?:-(x|y|col|row))?-(.+)$/,
    handlerRule,
    { autocomplete: [
      "rule-$spacing",
      "rule-<num>",
      "rule-(x|y|col|row)-$spacing",
      "rule-(x|y|col|row)-<num>"
    ] }
  ],
  [
    /^rule(?:-(x|y|col|row))?(-width)?-(.+)$/,
    handlerRuleSize,
    { autocomplete: [
      "rule-$spacing",
      "rule-<num>",
      "rule-(x|y|col|row)-$spacing",
      "rule-(x|y|col|row)-<num>"
    ] }
  ],
  [
    /^rule(?:-(x|y|col|row))?(-color)?-(.+)$/,
    handlerRuleColor,
    { autocomplete: ["rule-$colors", "rule-(x|y|col|row)-$colors"] }
  ],
  [
    /^rule(?:-(x|y|col|row))?-op(?:acity)?-?(.+)$/,
    ([, d = "", v]) => ({ [`--un-${ruleDirections[d]}rule-opacity`]: h.bracket.percent(v) }),
    { autocomplete: ["rule-(op|opacity)-<percent>", "rule-(x|y|col|row)-(op|opacity)-<percent>"] }
  ],
  [
    /^rule(?:-(x|y|col|row))?(?:-style)?-(.+)$/,
    handlerRuleStyle,
    { autocomplete: [`rule-style-(${borderStyles.join("|")})`, `rule-(x|y|col|row)-style-(${borderStyles.join(" | ")})`] }
  ],
  [
    /^rule(?:-(x|y|col|row))?-break-(normal|none|intersection)/,
    ([, d = "", v]) => ({ [`${ruleDirections[d]}rule-break`]: v }),
    { autocomplete: ["rule-break-(normal|none|intersection)", "rule-(x|y|col|row)-break-(normal|none|intersection)"] }
  ],
  [
    /^rule(?:-(x|y|col|row))?-visibility-(normal|all|none|between|around)$/,
    ([, d = "", v]) => ({ [`${ruleDirections[d]}rule-visibility-items`]: v }),
    { autocomplete: ["rule-visibility-(normal|all|none|between)", "rule-(x|y|col|row)-visibility-(normal|all|none|between)"] }
  ],
  [
    /^rule(?:-(x|y|col|row))?-inset(?:-(cap|junction))?(?:-(start|end))?-(.+)$/,
    ([, d = "", kind, edge, v]) => {
      const p = ruleDirections[d];
      const value = h.bracket.cssvar.px(v);
      if (value != null)
        return { [[
          p,
          "rule",
          "inset",
          kind,
          edge
        ].filter(Boolean).join("-")]: value };
    },
    { autocomplete: [
      "rule-inset-<num>",
      "rule-inset-(start|end)-<num>",
      "rule-inset-(cap|junction)-<num>",
      "rule-inset-(cap|junction)-(start|end)-<num>",
      "rule-(x|y|col|row)-inset-<num>",
      "rule-(x|y|col|row)-inset-(start|end)-<num>",
      "rule-(x|y|col|row)-inset-(cap|junction)-<num>",
      "rule-(x|y|col|row)-inset-(cap|junction)-(start|end)-<num>"
    ] }
  ],
  ["rule-overlap-row", { "rule-overlap": "row-over-column" }],
  ["rule-overlap-column", { "rule-overlap": "column-over-row" }]
];
function handlerRuleStyle([, a = "", s]) {
  const property = ruleProperty(a, "style");
  if (property && borderStyles.includes(s))
    return { [property]: s };
}
function handlerRuleColor([, d = "", colorLabel, v], ctx) {
  const property = ruleProperty(d, "color");
  const varName = ruleProperty(d);
  if (!property || !varName)
    return;
  const bracketColor = h.bracket(v);
  if (!colorLabel && hasRuleCSSVariable(bracketColor ?? v))
    return;
  if (bracketColor == null)
    return colorResolver(property, varName)(["", v], ctx);
  const values = splitRuleValues(bracketColor);
  if (values.every((c) => hasParseableColor(c, ctx.theme)))
    return { [property]: values.map((c) => parseColor2(c, ctx.theme).color).join(",") };
}
function handlerRuleSize([, d = "", widthLabel, s = "1"], { theme }) {
  const property = ruleProperty(d, "width");
  if (!property)
    return;
  const v = h.bracket.cssvar.px(s, theme);
  if (!v)
    return;
  const values = splitRuleValues(v).map((s) => h.cssvar.px(s) ?? s);
  if (!widthLabel && values.some(isRuleCSSVariable))
    return;
  if (values.every((s) => isSize(s) || s.startsWith("var(")))
    return { [property]: values.join(",") };
}
function handlerRule([, d = "", v], { theme }) {
  const property = ruleProperty(d);
  const value = h.bracket.cssvar(v, theme);
  const shorthand = value && resolveRuleShorthand(value, theme);
  if (property && shorthand)
    return { [property]: shorthand };
}
function ruleProperty(direction, suffix) {
  const prefix = ruleDirections[direction];
  if (prefix == null)
    return;
  return `${prefix}rule${suffix ? `-${suffix}` : ""}`;
}
function splitRuleValues(value) {
  return value.split(splitComma).map((v) => v.trim());
}
function isRuleCSSVariable(value) {
  return h.cssvar(value) != null;
}
function hasRuleCSSVariable(value) {
  return splitRuleValues(value).some(isRuleCSSVariable);
}
function resolveRuleShorthand(value, theme) {
  const components = getStringComponents(value, " ", 3);
  if (!components)
    return;
  if (!value.startsWith("var(") && !components.some((c) => borderStyles.includes(c)))
    return;
  return components.map((c) => {
    if (hasParseableColor(c, theme))
      return parseColor2(c, theme).color;
    return h.cssvar.px(c) ?? c;
  }).join(" ");
}
function rowCol(s) {
  return s.replace("col", "column");
}
function autoDirection(prop, theme) {
  switch (prop) {
    case "min":
      return "min-content";
    case "max":
      return "max-content";
    case "fr":
      return "minmax(0,1fr)";
  }
  return h.bracket.cssvar.auto.rem(prop, theme);
}
var grids = [
  ["grid", { display: "grid" }],
  ["inline-grid", { display: "inline-grid" }],
  [/^(?:grid-)?(row|col)-(.+)$/, ([, c, v], { theme }) => ({ [`grid-${rowCol(c)}`]: h.bracket.number.cssvar.auto(v, theme) })],
  [
    /^(?:grid-)?(row|col)-span-(.+)$/,
    ([, c, s], { theme }) => {
      if (s === "full")
        return { [`grid-${rowCol(c)}`]: "1/-1" };
      const v = h.bracket.number.cssvar(s, theme);
      if (v != null)
        return { [`grid-${rowCol(c)}`]: `span ${v}/span ${v}` };
    },
    { autocomplete: "(grid-row|grid-col|row|col)-span-<num>" }
  ],
  [/^(?:grid-)?(row|col)-start-(.+)$/, ([, c, v], { theme }) => ({ [`grid-${rowCol(c)}-start`]: h.bracket.cssvar(v, theme) ?? v })],
  [
    /^(?:grid-)?(row|col)-end-(.+)$/,
    ([, c, v], { theme }) => ({ [`grid-${rowCol(c)}-end`]: h.bracket.cssvar(v, theme) ?? v }),
    { autocomplete: "(grid-row|grid-col|row|col)-(start|end)-<num>" }
  ],
  [
    /^(?:grid-)?auto-(rows|cols)-(.+)$/,
    ([, c, v], { theme }) => ({ [`grid-auto-${rowCol(c)}`]: autoDirection(v, theme) }),
    { autocomplete: "(grid-auto|auto)-(rows|cols)-<num>" }
  ],
  [/^(?:grid-auto-flow|auto-flow|grid-flow)-(.+)$/, ([, v], { theme }) => ({ "grid-auto-flow": h.bracket.cssvar(v, theme) })],
  [
    /^(?:grid-auto-flow|auto-flow|grid-flow)-(row|col|dense|row-dense|col-dense)$/,
    ([, v]) => ({ "grid-auto-flow": rowCol(v).replace("-", " ") }),
    { autocomplete: ["(grid-auto-flow|auto-flow|grid-flow)-(row|col|dense|row-dense|col-dense)"] }
  ],
  [/^(?:grid-)?(rows|cols)-(.+)$/, ([, c, v], { theme }) => ({ [`grid-template-${rowCol(c)}`]: h.bracket.cssvar(v, theme) })],
  [/^(?:grid-)?(rows|cols)-minmax-([\w.-]+)$/, ([, c, d]) => ({ [`grid-template-${rowCol(c)}`]: `repeat(auto-fill,minmax(${d},1fr))` })],
  [
    /^(?:grid-)?(rows|cols)-(\d+)$/,
    ([, c, d]) => ({ [`grid-template-${rowCol(c)}`]: `repeat(${d},minmax(0,1fr))` }),
    { autocomplete: "(grid-rows|grid-cols|rows|cols)-<num>" }
  ],
  [/^grid-area(s)?-(.+)$/, ([, s, v], { theme }) => {
    if (s != null)
      return { "grid-template-areas": h.cssvar(v) ?? v.split("-").map((s) => `"${h.bracket(s, theme)}"`).join(" ") };
    return { "grid-area": h.bracket.cssvar(v, theme) };
  }],
  ["grid-rows-none", { "grid-template-rows": "none" }],
  ["grid-cols-none", { "grid-template-columns": "none" }],
  ["grid-rows-subgrid", { "grid-template-rows": "subgrid" }],
  ["grid-cols-subgrid", { "grid-template-columns": "subgrid" }]
];
var overflowValues = [
  "auto",
  "hidden",
  "clip",
  "visible",
  "scroll",
  "overlay",
  ...globalKeywords
];
var overflows = [[
  /^(?:overflow|of)-(.+)$/,
  ([, v]) => overflowValues.includes(v) ? { overflow: v } : undefined,
  { autocomplete: [`(overflow|of)-(${overflowValues.join("|")})`, `(overflow|of)-(x|y)-(${overflowValues.join("|")})`] }
], [/^(?:overflow|of)-([xy])-(.+)$/, ([, d, v]) => overflowValues.includes(v) ? { [`overflow-${d}`]: v } : undefined]];
var lineClamps = [[
  /^line-clamp-(\d+)$/,
  ([, v]) => ({
    overflow: "hidden",
    display: "-webkit-box",
    "-webkit-box-orient": "vertical",
    "-webkit-line-clamp": v
  }),
  { autocomplete: ["line-clamp", "line-clamp-(1|2|3|4|5|6|none)"] }
], ["line-clamp-none", {
  overflow: "visible",
  display: "block",
  "-webkit-box-orient": "horizontal",
  "-webkit-line-clamp": "unset"
}]];
var linearMap = {
  t: ["top"],
  b: ["bottom"],
  l: ["left"],
  r: ["right"],
  x: ["left", "right"],
  y: ["top", "bottom"]
};
var maskInitialValue = "linear-gradient(#fff, #fff)";
var baseMaskImage = {
  "mask-image": "var(--un-mask-linear), var(--un-mask-radial), var(--un-mask-conic)",
  "mask-composite": "intersect"
};
function handlePosition([, v = ""], ctx) {
  if (v in cornerMap)
    return { "mask-position": v.split("").flatMap((c) => linearMap[c]).join(" ") };
  const _v = h.bracket.cssvar.global.position(v, ctx?.theme);
  if (_v !== null)
    return { "mask-position": _v };
}
function handleImage([_, gradient = "", direction, val], ctx) {
  const css = { ...baseMaskImage };
  const props = [];
  props.push(...[
    "linear",
    "radial",
    "conic"
  ].map((g) => defineProperty(`--un-mask-${g}`, { initialValue: maskInitialValue })));
  if (gradient in linearMap) {
    css["--un-mask-linear"] = "var(--un-mask-left), var(--un-mask-right), var(--un-mask-bottom), var(--un-mask-top)";
    for (const dir of linearMap[gradient]) {
      css[`--un-mask-${dir}`] = `linear-gradient(to ${dir}, var(--un-mask-${dir}-from-color) var(--un-mask-${dir}-from-position), var(--un-mask-${dir}-to-color) var(--un-mask-${dir}-to-position))`;
      if (numberResolver(val) != null) {
        themeTracking("spacing");
        css[`--un-mask-${dir}-${direction}-position`] = `calc(var(--spacing) * ${h.bracket.cssvar.fraction.number(val, ctx.theme)})`;
      } else
        css[`--un-mask-${dir}-${direction}-position`] = h.bracket.cssvar.fraction.rem(val, ctx.theme);
      if (hasParseableColor(val, ctx.theme)) {
        const result = colorResolver(`--un-mask-${dir}-${direction}-color`, hyphenate("colors"))([_, val], ctx);
        if (result) {
          const [c, ...p] = result;
          Object.assign(css, c);
          props.push(...p);
        }
      }
      props.push(...["from", "to"].flatMap((p) => [defineProperty(`--un-mask-${dir}-${p}-position`, {
        syntax: "<length-percentage>",
        initialValue: p === "from" ? "0%" : "100%"
      }), defineProperty(`--un-mask-${dir}-${p}-color`, {
        syntax: "<color>",
        initialValue: p === "from" ? "black" : "transparent"
      })]));
    }
    props.push(...[
      "top",
      "right",
      "bottom",
      "left"
    ].map((d) => defineProperty(`--un-mask-${d}`, { initialValue: maskInitialValue })));
  } else {
    if (direction == null) {
      if (gradient === "radial") {
        css["--un-mask-radial"] = "radial-gradient(var(--un-mask-radial-stops, var(--un-mask-radial-size)))";
        css["--un-mask-radial-size"] = h.bracket.cssvar.rem(val, ctx.theme);
      } else {
        css[`--un-mask-${gradient}`] = `${gradient}-gradient(var(--un-mask-${gradient}-stops, var(--un-mask-${gradient}-position)))`;
        css[`--un-mask-${gradient}-position`] = numberResolver(val) ? `calc(1deg * ${h.bracket.cssvar.number(val, ctx.theme)})` : h.bracket.cssvar.fraction(val, ctx.theme);
      }
    } else {
      const gradientStopsPrefixMap = {
        linear: "",
        radial: "var(--un-mask-radial-shape) var(--un-mask-radial-size) at ",
        conic: "from "
      };
      css[`--un-mask-${gradient}-stops`] = `${gradientStopsPrefixMap[gradient]}var(--un-mask-${gradient}-position), var(--un-mask-${gradient}-from-color) var(--un-mask-${gradient}-from-position), var(--un-mask-${gradient}-to-color) var(--un-mask-${gradient}-to-position)`;
      css[`--un-mask-${gradient}`] = `${gradient}-gradient(var(--un-mask-${gradient}-stops))`;
      if (hasParseableColor(val, ctx.theme)) {
        const result = colorResolver(`--un-mask-${gradient}-${direction}-color`, hyphenate("colors"))([_, val], ctx);
        if (result) {
          const [c, ...p] = result;
          Object.assign(css, c);
          props.push(...p);
        }
      } else if (numberResolver(val) != null) {
        themeTracking("spacing");
        css[`--un-mask-${gradient}-${direction}-position`] = `calc(var(--spacing) * ${h.bracket.cssvar.fraction.number(val, ctx.theme)})`;
      } else
        css[`--un-mask-${gradient}-${direction}-position`] = h.bracket.cssvar.fraction.rem(val, ctx.theme);
    }
    if (gradient === "radial")
      props.push(...[defineProperty("--un-mask-radial-shape", { initialValue: "ellipse" }), defineProperty("--un-mask-radial-size", { initialValue: "farthest-corner" })]);
    props.push(...["from", "to"].flatMap((p) => [
      defineProperty(`--un-mask-${gradient}-position`, { initialValue: gradient === "radial" ? "center" : "0deg" }),
      defineProperty(`--un-mask-${gradient}-${p}-position`, {
        syntax: "<length-percentage>",
        initialValue: p === "from" ? "0%" : "100%"
      }),
      defineProperty(`--un-mask-${gradient}-${p}-color`, {
        syntax: "<color>",
        initialValue: p === "from" ? "black" : "transparent"
      })
    ]));
  }
  return [css, ...props];
}
function handleSize$1([, v = ""], ctx) {
  const _v = h.bracket.cssvar.global.fraction.rem(v, ctx?.theme);
  if (_v !== null)
    return { "mask-size": _v };
}
var masks = [
  ["mask-clip-border", { "mask-clip": "border-box" }],
  ["mask-clip-padding", { "mask-clip": "padding-box" }],
  ["mask-clip-content", { "mask-clip": "content-box" }],
  ["mask-clip-fill", { "mask-clip": "fill-box" }],
  ["mask-clip-stroke", { "mask-clip": "stroke-box" }],
  ["mask-clip-view", { "mask-clip": "view-box" }],
  ["mask-no-clip", { "mask-clip": "no-clip" }],
  ["mask-add", { "mask-composite": "add" }],
  ["mask-subtract", { "mask-composite": "subtract" }],
  ["mask-intersect", { "mask-composite": "intersect" }],
  ["mask-exclude", { "mask-composite": "exclude" }],
  [/^mask-(.+)$/, ([, v], { theme }) => ({ "mask-image": h.bracket.cssvar(v, theme) })],
  [
    /^mask-(linear|radial|conic|[xytblr])-(from|to)()(?:-(.+))?$/,
    handleImage,
    { autocomplete: [
      "mask-(linear|radial|conic)-(from|to)-$colors",
      "mask-(linear|radial|conic)-(from|to)-<percentage>",
      "mask-(linear|radial|conic)-(from|to)",
      "mask-(linear|radial|conic)-<percent>",
      "mask-(x|y|t|b|l|r)-(from|to)-$colors",
      "mask-(x|y|t|b|l|r)-(from|to)-<percentage>",
      "mask-(x|y|t|b|l|r)-(from|to)",
      "mask-(x|y|t|b|l|r)-<percent>"
    ] }
  ],
  [/^mask-(linear|radial|conic)-(from|to)?-?(.*)$/, handleImage],
  [/^mask-([trblxy])-(from|to)-(.*)$/, handleImage],
  ["mask-none", { "mask-image": "none" }],
  ["mask-radial-circle", { "--un-mask-radial-shape": "circle" }],
  ["mask-radial-ellipse", { "--un-mask-radial-shape": "ellipse" }],
  ["mask-radial-closest-side", { "--un-mask-radial-size": "closest-side" }],
  ["mask-radial-closest-corner", { "--un-mask-radial-size": "closest-corner" }],
  ["mask-radial-farthest-side", { "--un-mask-radial-size": "farthest-side" }],
  ["mask-radial-farthest-corner", { "--un-mask-radial-size": "farthest-corner" }],
  [
    /^mask-radial-at-([-\w]{3,})$/,
    ([, s]) => ({ "--un-mask-radial-position": positionMap[s] }),
    { autocomplete: [`mask-radial-at-(${Object.keys(positionMap).filter((p) => p.length > 2).join("|")})`] }
  ],
  ["mask-alpha", { "mask-mode": "alpha" }],
  ["mask-luminance", { "mask-mode": "luminance" }],
  ["mask-match", { "mask-mode": "match-source" }],
  ["mask-origin-border", { "mask-origin": "border-box" }],
  ["mask-origin-padding", { "mask-origin": "padding-box" }],
  ["mask-origin-content", { "mask-origin": "content-box" }],
  ["mask-origin-fill", { "mask-origin": "fill-box" }],
  ["mask-origin-stroke", { "mask-origin": "stroke-box" }],
  ["mask-origin-view", { "mask-origin": "view-box" }],
  [/^mask-([rltb]{1,2})$/, handlePosition],
  [/^mask-([-\w]{3,})$/, ([, s]) => ({ "mask-position": positionMap[s] })],
  [/^mask-(?:position-|pos-)(.+)$/, handlePosition],
  ["mask-repeat", { "mask-repeat": "repeat" }],
  ["mask-no-repeat", { "mask-repeat": "no-repeat" }],
  ["mask-repeat-x", { "mask-repeat": "repeat-x" }],
  ["mask-repeat-y", { "mask-repeat": "repeat-y" }],
  ["mask-repeat-space", { "mask-repeat": "space" }],
  ["mask-repeat-round", { "mask-repeat": "round" }],
  ["mask-auto", { "mask-size": "auto" }],
  ["mask-cover", { "mask-size": "cover" }],
  ["mask-contain", { "mask-size": "contain" }],
  [/^mask-size-(.+)$/, handleSize$1],
  ["mask-type-luminance", { "mask-type": "luminance" }],
  ["mask-type-alpha", { "mask-type": "alpha" }]
];
var placeholders = [[
  /^\$ placeholder-(.+)$/,
  colorResolver("color", "placeholder"),
  { autocomplete: "placeholder-$colors" }
], [
  /^\$ placeholder-op(?:acity)?-?(.+)$/,
  ([, opacity], { theme }) => ({ "--un-placeholder-opacity": h.bracket.percent(opacity, theme) }),
  { autocomplete: ["placeholder-(op|opacity)", "placeholder-(op|opacity)-<percent>"] }
]];
var positions = [
  [
    /^(?:position-|pos-)?(relative|absolute|fixed|sticky)$/,
    ([, v]) => ({ position: v }),
    { autocomplete: [
      "(position|pos)-<position>",
      "(position|pos)-<globalKeyword>",
      "<position>"
    ] }
  ],
  [/^(?:position-|pos-)([-\w]+)$/, ([, v]) => globalKeywords.includes(v) ? { position: v } : undefined],
  [/^(?:position-|pos-)?(static)$/, ([, v]) => ({ position: v })]
];
var justifies = [
  ["justify-start", { "justify-content": "flex-start" }],
  ["justify-end", { "justify-content": "flex-end" }],
  ["justify-center", { "justify-content": "center" }],
  ["justify-between", { "justify-content": "space-between" }],
  ["justify-around", { "justify-content": "space-around" }],
  ["justify-evenly", { "justify-content": "space-evenly" }],
  ["justify-stretch", { "justify-content": "stretch" }],
  ["justify-left", { "justify-content": "left" }],
  ["justify-right", { "justify-content": "right" }],
  ["justify-center-safe", { "justify-content": "safe center" }],
  ["justify-end-safe", { "justify-content": "safe flex-end" }],
  ["justify-normal", { "justify-content": "normal" }],
  ...makeGlobalStaticRules("justify", "justify-content"),
  ["justify-items-start", { "justify-items": "start" }],
  ["justify-items-end", { "justify-items": "end" }],
  ["justify-items-center", { "justify-items": "center" }],
  ["justify-items-stretch", { "justify-items": "stretch" }],
  ["justify-items-center-safe", { "justify-items": "safe center" }],
  ["justify-items-end-safe", { "justify-items": "safe flex-end" }],
  ...makeGlobalStaticRules("justify-items"),
  ["justify-self-auto", { "justify-self": "auto" }],
  ["justify-self-start", { "justify-self": "start" }],
  ["justify-self-end", { "justify-self": "end" }],
  ["justify-self-center", { "justify-self": "center" }],
  ["justify-self-stretch", { "justify-self": "stretch" }],
  ["justify-self-baseline", { "justify-self": "baseline" }],
  ["justify-self-center-safe", { "justify-self": "safe center" }],
  ["justify-self-end-safe", { "justify-self": "safe flex-end" }],
  ...makeGlobalStaticRules("justify-self")
];
var orders = [
  [/^order-(.+)$/, ([, v], { theme }) => ({ order: h.bracket.cssvar.number(v, theme) })],
  ["order-first", { order: "calc(-infinity)" }],
  ["order-last", { order: "calc(infinity)" }],
  ["order-none", { order: "0" }]
];
var alignments = [
  ["content-center", { "align-content": "center" }],
  ["content-start", { "align-content": "flex-start" }],
  ["content-end", { "align-content": "flex-end" }],
  ["content-between", { "align-content": "space-between" }],
  ["content-around", { "align-content": "space-around" }],
  ["content-evenly", { "align-content": "space-evenly" }],
  ["content-baseline", { "align-content": "baseline" }],
  ["content-center-safe", { "align-content": "safe center" }],
  ["content-end-safe", { "align-content": "safe flex-end" }],
  ["content-stretch", { "align-content": "stretch" }],
  ["content-normal", { "align-content": "normal" }],
  ...makeGlobalStaticRules("content", "align-content"),
  ["items-start", { "align-items": "flex-start" }],
  ["items-end", { "align-items": "flex-end" }],
  ["items-center", { "align-items": "center" }],
  ["items-baseline", { "align-items": "baseline" }],
  ["items-stretch", { "align-items": "stretch" }],
  ["items-baseline-last", { "align-items": "last baseline" }],
  ["items-center-safe", { "align-items": "safe center" }],
  ["items-end-safe", { "align-items": "safe flex-end" }],
  ...makeGlobalStaticRules("items", "align-items"),
  ["self-auto", { "align-self": "auto" }],
  ["self-start", { "align-self": "flex-start" }],
  ["self-end", { "align-self": "flex-end" }],
  ["self-center", { "align-self": "center" }],
  ["self-stretch", { "align-self": "stretch" }],
  ["self-baseline", { "align-self": "baseline" }],
  ["self-baseline-last", { "align-self": "last baseline" }],
  ["self-center-safe", { "align-self": "safe center" }],
  ["self-end-safe", { "align-self": "safe flex-end" }],
  ...makeGlobalStaticRules("self", "align-self")
];
var placements = [
  ["place-content-center", { "place-content": "center" }],
  ["place-content-start", { "place-content": "start" }],
  ["place-content-end", { "place-content": "end" }],
  ["place-content-between", { "place-content": "space-between" }],
  ["place-content-around", { "place-content": "space-around" }],
  ["place-content-evenly", { "place-content": "space-evenly" }],
  ["place-content-stretch", { "place-content": "stretch" }],
  ["place-content-baseline", { "place-content": "baseline" }],
  ["place-content-center-safe", { "place-content": "safe center" }],
  ["place-content-end-safe", { "place-content": "safe flex-end" }],
  ...makeGlobalStaticRules("place-content"),
  ["place-items-start", { "place-items": "start" }],
  ["place-items-end", { "place-items": "end" }],
  ["place-items-center", { "place-items": "center" }],
  ["place-items-stretch", { "place-items": "stretch" }],
  ["place-items-baseline", { "place-items": "baseline" }],
  ["place-items-center-safe", { "place-items": "safe center" }],
  ["place-items-end-safe", { "place-items": "safe flex-end" }],
  ...makeGlobalStaticRules("place-items"),
  ["place-self-auto", { "place-self": "auto" }],
  ["place-self-start", { "place-self": "start" }],
  ["place-self-end", { "place-self": "end" }],
  ["place-self-center", { "place-self": "center" }],
  ["place-self-stretch", { "place-self": "stretch" }],
  ["place-self-center-safe", { "place-self": "safe center" }],
  ["place-self-end-safe", { "place-self": "safe flex-end" }],
  ...makeGlobalStaticRules("place-self")
];
var flexGridJustifiesAlignments = [
  ...justifies,
  ...alignments,
  ...placements
].flatMap(([k, v]) => [[`flex-${k}`, v], [`grid-${k}`, v]]);
function handleInsetValue(v, theme) {
  const _v = numberResolver(v);
  if (_v != null) {
    themeTracking(`spacing`);
    return `calc(var(--spacing) * ${_v})`;
  } else
    return h.bracket.cssvar.global.auto.fraction.rem(v, theme);
}
function handleInsetValues([, d, v], { theme }) {
  const r = handleInsetValue(v, theme);
  if (r != null && d in insetMap)
    return insetMap[d].map((i) => [i.slice(1), r]);
}
var insets = [
  [
    /^(?:position-|pos-)?inset-(.+)$/,
    ([, v], { theme }) => ({ inset: handleInsetValue(v, theme) }),
    { autocomplete: [
      "(position|pos)-inset-<directions>-$spacing",
      "(position|pos)-inset-(block|inline)-$spacing",
      "(position|pos)-inset-(bs|be|is|ie)-$spacing",
      "(position|pos)-(top|left|right|bottom)-$spacing"
    ] }
  ],
  [/^(?:position-|pos-)?(start|end)-(.+)$/, handleInsetValues],
  [/^(?:position-|pos-)?inset-([xy])-(.+)$/, handleInsetValues],
  [/^(?:position-|pos-)?inset-([rltbse])-(.+)$/, handleInsetValues],
  [/^(?:position-|pos-)?inset-(block|inline)-(.+)$/, handleInsetValues],
  [/^(?:position-|pos-)?inset-([bi][se])-(.+)$/, handleInsetValues],
  [/^(?:position-|pos-)?(top|left|right|bottom)-(.+)$/, ([, d, v], { theme }) => ({ [d]: handleInsetValue(v, theme) })]
];
var floats = [
  ["float-left", { float: "left" }],
  ["float-right", { float: "right" }],
  ["float-start", { float: "inline-start" }],
  ["float-end", { float: "inline-end" }],
  ["float-none", { float: "none" }],
  ...makeGlobalStaticRules("float"),
  ["clear-left", { clear: "left" }],
  ["clear-right", { clear: "right" }],
  ["clear-both", { clear: "both" }],
  ["clear-start", { clear: "inline-start" }],
  ["clear-end", { clear: "inline-end" }],
  ["clear-none", { clear: "none" }],
  ...makeGlobalStaticRules("clear")
];
var zIndexes = [[/^(?:position-|pos-)?z([\d.]+)$/, ([, v]) => ({ "z-index": h.number(v) })], [
  /^(?:position-|pos-)?z-(.+)$/,
  ([, v], { theme }) => ({ "z-index": h.bracket.cssvar.global.auto.number(v, theme) }),
  { autocomplete: "z-<num>" }
]];
var boxSizing = [
  ["box-border", { "box-sizing": "border-box" }],
  ["box-content", { "box-sizing": "content-box" }],
  ...makeGlobalStaticRules("box", "box-sizing")
];
var questionMark = [[/^(where|\?)$/, (_, { constructCSS, generator }) => {
  if (generator.userConfig.envMode === "dev")
    return `@keyframes __un_qm{0%{box-shadow:inset 4px 4px #ff1e90, inset -4px -4px #ff1e90}100%{box-shadow:inset 8px 8px #3399ff, inset -8px -8px #3399ff}} ${constructCSS({ animation: "__un_qm 0.5s ease-in-out alternate infinite" })}`;
}]];
var shadowProperties = {
  shadow: defineProperty("--un-shadow", { initialValue: "0 0 #0000" }),
  shadowColor: defineProperty("--un-shadow-color"),
  insetShadow: defineProperty("--un-inset-shadow", { initialValue: "0 0 #0000" }),
  insetShadowColor: defineProperty("--un-inset-shadow-color"),
  ringColor: defineProperty("--un-ring-color"),
  ringShadow: defineProperty("--un-ring-shadow", { initialValue: "0 0 #0000" }),
  insetRingColor: defineProperty("--un-inset-ring-color"),
  insetRingShadow: defineProperty("--un-inset-ring-shadow", { initialValue: "0 0 #0000" }),
  ringInset: defineProperty("--un-ring-inset"),
  ringOffsetWidth: defineProperty("--un-ring-offset-width", {
    syntax: "<length>",
    initialValue: "0px"
  }),
  ringOffsetColor: defineProperty("--un-ring-offset-color"),
  ringOffsetShadow: defineProperty("--un-ring-offset-shadow", { initialValue: "0 0 #0000" })
};
var boxShadows = [
  [
    /^shadow(?:-?(.+))?$/,
    handleShadow("shadow"),
    { autocomplete: ["shadow-$colors", "shadow-$shadow"] }
  ],
  [
    /^shadow-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-shadow-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "shadow-(op|opacity)-<percent>" }
  ],
  [
    /^inset-shadow(?:-(.+))?$/,
    handleShadow("insetShadow"),
    { autocomplete: ["inset-shadow-$colors", "inset-shadow-$insetShadow"] }
  ],
  [
    /^inset-shadow-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-inset-shadow-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "shadow-(op|opacity)-<percent>" }
  ]
];
function handleShadow(themeKey) {
  return (match, ctx) => {
    const [, d] = match;
    const { theme } = ctx;
    let res = [];
    if (d) {
      res = getStringComponents(d, "/", 2) ?? [];
      if (d.startsWith("/"))
        res = ["", d.slice(1)];
    }
    const v = theme[themeKey]?.[res[0] || "DEFAULT"];
    const c = d ? h.bracket.cssvar(d, theme) : undefined;
    const shadowVar = hyphenate(themeKey);
    if ((v != null || c != null) && !hasParseableColor(c, theme)) {
      const alpha = res[1] ? h.bracket.percent.cssvar(res[1], theme) : undefined;
      return [{
        [`--un-${shadowVar}-opacity`]: alpha,
        [`--un-${shadowVar}`]: colorableShadows(v || c, `--un-${shadowVar}-color`, alpha).join(","),
        "box-shadow": "var(--un-inset-shadow), var(--un-inset-ring-shadow), var(--un-ring-offset-shadow), var(--un-ring-shadow), var(--un-shadow)"
      }, ...Object.values(shadowProperties)];
    }
    return colorResolver(`--un-${shadowVar}-color`, shadowVar)(match, ctx);
  };
}
var rings = [
  [/^ring(?:-(.+))?$/, ([, d], { theme }) => {
    const v = h.bracket.px(d || "1", theme);
    if (v != null)
      return [{
        "--un-ring-shadow": `var(--un-ring-inset,) 0 0 0 calc(${v} + var(--un-ring-offset-width)) var(--un-ring-color, currentColor)`,
        "box-shadow": "var(--un-inset-shadow), var(--un-inset-ring-shadow), var(--un-ring-offset-shadow), var(--un-ring-shadow), var(--un-shadow)"
      }, ...Object.values(shadowProperties)];
  }],
  [
    /^ring-(.+)$/,
    colorResolver(`--un-ring-color`, "ring"),
    { autocomplete: "ring-$colors" }
  ],
  [
    /^ring-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-ring-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "ring-(op|opacity)-<percent>" }
  ],
  [/^inset-ring(?:-(.+))?$/, ([, d], { theme }) => {
    const v = h.bracket.px(d || "1", theme);
    if (v != null)
      return [{
        "--un-inset-ring-shadow": `inset 0 0 0 ${v} var(--un-inset-ring-color, currentColor)`,
        "box-shadow": "var(--un-inset-shadow), var(--un-inset-ring-shadow), var(--un-ring-offset-shadow), var(--un-ring-shadow), var(--un-shadow)"
      }, ...Object.values(shadowProperties)];
  }],
  [
    /^inset-ring-(.+)$/,
    colorResolver(`--un-inset-ring-color`, "inset-ring"),
    { autocomplete: "inset-ring-$colors" }
  ],
  [
    /^inset-ring-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-inset-ring-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "inset-ring-(op|opacity)-<percent>" }
  ],
  [
    /^ring-offset(?:-(?:width-|size-)?(.+))?$/,
    ([, d], { theme }) => {
      const v = h.bracket.cssvar.px(d || "1", theme);
      if (v != null)
        return {
          "--un-ring-offset-width": v,
          "--un-ring-offset-shadow": "var(--un-ring-inset,) 0 0 0 var(--un-ring-offset-width) var(--un-ring-offset-color)"
        };
    },
    { autocomplete: "ring-offset-$colors" }
  ],
  [
    /^ring-offset-(.+)$/,
    colorResolver(`--un-ring-offset-color`, "ring-offset"),
    { autocomplete: "ring-offset-$colors" }
  ],
  [
    /^ring-offset-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-ring-offset-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "ring-offset-(op|opacity)-<percent>" }
  ],
  ["ring-inset", { "--un-ring-inset": "inset" }]
];
var scrolls = [
  ["scrollbar-gutter-auto", { "scrollbar-gutter": "auto" }],
  ["scrollbar-gutter-stable", { "scrollbar-gutter": "stable" }],
  ["scrollbar-gutter-both", { "scrollbar-gutter": "stable both-edges" }],
  ...[
    "x",
    "y",
    "both"
  ].map((d) => [`snap-${d}`, [{ "scroll-snap-type": `${d} var(--un-scroll-snap-strictness)` }, defineProperty("--un-scroll-snap-strictness", { initialValue: "proximity" })]]),
  ...["mandatory", "proximity"].map((d) => [`snap-${d}`, [{ "--un-scroll-snap-strictness": d }, defineProperty("--un-scroll-snap-strictness", { initialValue: "proximity" })]]),
  ["snap-none", { "scroll-snap-type": "none" }],
  ["snap-start", { "scroll-snap-align": "start" }],
  ["snap-end", { "scroll-snap-align": "end" }],
  ["snap-center", { "scroll-snap-align": "center" }],
  ["snap-align-none", { "scroll-snap-align": "none" }],
  ["snap-normal", { "scroll-snap-stop": "normal" }],
  ["snap-always", { "scroll-snap-stop": "always" }],
  [
    /^scroll-ma?()-?(.+)$/,
    directionSize("scroll-margin"),
    { autocomplete: [
      "scroll-(m|p|ma|pa|block|inline)",
      "scroll-(m|p|ma|pa|block|inline)-$spacing",
      "scroll-(m|p|ma|pa|block|inline)-(x|y|r|l|t|b|bs|be|is|ie)",
      "scroll-(m|p|ma|pa|block|inline)-(x|y|r|l|t|b|bs|be|is|ie)-$spacing"
    ] }
  ],
  [/^scroll-m-?([xy])-?(.+)$/, directionSize("scroll-margin")],
  [/^scroll-m-?([rltb])-?(.+)$/, directionSize("scroll-margin")],
  [/^scroll-m-(block|inline)-(.+)$/, directionSize("scroll-margin")],
  [/^scroll-m-?([bi][se])-?(.+)$/, directionSize("scroll-margin")],
  [/^scroll-pa?()-?(.+)$/, directionSize("scroll-padding")],
  [/^scroll-p-?([xy])-?(.+)$/, directionSize("scroll-padding")],
  [/^scroll-p-?([rltb])-?(.+)$/, directionSize("scroll-padding")],
  [/^scroll-p-(block|inline)-(.+)$/, directionSize("scroll-padding")],
  [/^scroll-p-?([bi][se])-?(.+)$/, directionSize("scroll-padding")]
];
var sizeMapping = {
  h: "height",
  w: "width",
  inline: "inline-size",
  block: "block-size"
};
function getPropName(minmax, hw) {
  return `${minmax || ""}${sizeMapping[hw]}`;
}
function getSizeValue(theme, hw, prop) {
  let v;
  for (const key of ["container", "spacing"])
    if (theme[key]?.[prop]) {
      themeTracking(key, prop);
      v = generateThemeVariable(key, prop);
      break;
    }
  if (!v)
    switch (prop) {
      case "fit":
      case "max":
      case "min":
        v = `${prop}-content`;
        break;
      case "stretch":
        v = "stretch";
        break;
      case "screen":
        v = hw === "w" ? "100vw" : "100vh";
    }
  if (!v && h.number(prop) != null) {
    themeTracking(`spacing`);
    v = `calc(var(--spacing) * ${h.number(prop)})`;
  }
  return v ?? h.bracket.cssvar.global.auto.none.fraction.rem(prop, theme);
}
var sizes = [
  [/^size-(min-|max-)?(.+)$/, ([, m, s], { theme }) => ({
    [getPropName(m, "w")]: getSizeValue(theme, "w", s),
    [getPropName(m, "h")]: getSizeValue(theme, "h", s)
  })],
  [/^(?:size-)?(min-|max-)?([wh])-?(.+)$/, ([, m, w, s], { theme }) => ({ [getPropName(m, w)]: getSizeValue(theme, w, s) })],
  [
    /^(?:size-)?(min-|max-)?(block|inline)-(.+)$/,
    ([, m, w, s], { theme }) => ({ [getPropName(m, w)]: getSizeValue(theme, w, s) }),
    { autocomplete: [
      "(w|h)-<num>",
      "(w|h)-(full|screen|fit|max|min)",
      "(max|min)-(w|h)-<num>",
      "(max|min)-(w|h)-(full|screen|fit|max|min)",
      "(block|inline)-<num>",
      "(block|inline)-(full|screen|fit|max|min)",
      "(max|min)-(w|h|block|inline)",
      "(max|min)-(w|h|block|inline)-<num>",
      "(max|min)-(w|h|block|inline)-(full|screen|fit|max|min)"
    ] }
  ],
  [/^(?:size-)?(min-|max-)?(h)-screen-(.+)$/, ([, m, h2, p], context) => ({ [getPropName(m, h2)]: handleBreakpoint(context, p, "verticalBreakpoint") })],
  [
    /^(?:size-)?(min-|max-)?(w)-screen-(.+)$/,
    ([, m, w, p], context) => ({ [getPropName(m, w)]: handleBreakpoint(context, p) }),
    { autocomplete: [
      "(w|h)-screen",
      "(min|max)-(w|h)-screen",
      "h-screen-$breakpoint",
      "(min|max)-h-screen-$breakpoint",
      "w-screen-$breakpoint",
      "(min|max)-w-screen-$breakpoint"
    ] }
  ]
];
function handleBreakpoint(context, point, key = "breakpoint") {
  const bp = resolveBreakpoints(context, key);
  if (bp)
    return bp.find((i) => i.point === point)?.size;
}
function getAspectRatio(prop, theme) {
  if (/^\d+\/\d+$/.test(prop))
    return prop;
  switch (prop) {
    case "square":
      return "1/1";
    case "video":
      return "16/9";
  }
  return h.bracket.cssvar.global.auto.number(prop, theme);
}
var aspectRatio = [[
  /^(?:size-)?aspect-(?:ratio-)?(.+)$/,
  ([, d], { theme }) => ({ "aspect-ratio": getAspectRatio(d, theme) }),
  { autocomplete: ["aspect-(square|video|ratio)", "aspect-ratio-(square|video)"] }
]];
var cursorValues = [
  "auto",
  "default",
  "none",
  "context-menu",
  "help",
  "pointer",
  "progress",
  "wait",
  "cell",
  "crosshair",
  "text",
  "vertical-text",
  "alias",
  "copy",
  "move",
  "no-drop",
  "not-allowed",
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
  "zoom-out"
];
var containValues = [
  "size",
  "layout",
  "paint",
  "style"
];
var displays = [
  ["inline", { display: "inline" }],
  ["block", { display: "block" }],
  ["inline-block", { display: "inline-block" }],
  ["contents", { display: "contents" }],
  ["flow-root", { display: "flow-root" }],
  ["list-item", { display: "list-item" }],
  ["hidden", { display: "none" }],
  [/^display-(.+)$/, ([, c], { theme }) => ({ display: h.bracket.cssvar.global(c, theme) })]
];
var appearances = [
  ["visible", { visibility: "visible" }],
  ["invisible", { visibility: "hidden" }],
  ["collapse", { visibility: "collapse" }],
  ["backface-visible", { "backface-visibility": "visible" }],
  ["backface-hidden", { "backface-visibility": "hidden" }],
  ...makeGlobalStaticRules("backface", "backface-visibility")
];
var cursors = [[/^cursor-(.+)$/, ([, c], { theme }) => ({ cursor: h.bracket.cssvar.global(c, theme) })], ...cursorValues.map((v) => [`cursor-${v}`, { cursor: v }])];
var contains = [
  [/^contain-(.*)$/, ([, d], { theme }) => {
    const value = h.bracket(d, theme);
    if (value != null)
      return { contain: value.split(" ").map((e) => h.cssvar.fraction(e) ?? e).join(" ") };
    return containValues.includes(d) ? [{
      "--un-contain-size": d,
      contain: containValues.map((i) => `var(--un-contain-${i})`).join(" ")
    }, ...containValues.map((i) => defineProperty(`--un-contain-${i}`))] : undefined;
  }],
  ["contain-strict", { contain: "strict" }],
  ["contain-content", { contain: "content" }],
  ["contain-none", { contain: "none" }]
];
var pointerEvents = [
  ["pointer-events-auto", { "pointer-events": "auto" }],
  ["pointer-events-none", { "pointer-events": "none" }],
  ...makeGlobalStaticRules("pointer-events")
];
var resizes = [
  ["resize-x", { resize: "horizontal" }],
  ["resize-y", { resize: "vertical" }],
  ["resize", { resize: "both" }],
  ["resize-none", { resize: "none" }],
  ...makeGlobalStaticRules("resize")
];
var userSelects = [
  ["select-auto", {
    "-webkit-user-select": "auto",
    "user-select": "auto"
  }],
  ["select-all", {
    "-webkit-user-select": "all",
    "user-select": "all"
  }],
  ["select-text", {
    "-webkit-user-select": "text",
    "user-select": "text"
  }],
  ["select-none", {
    "-webkit-user-select": "none",
    "user-select": "none"
  }],
  ...makeGlobalStaticRules("select", "user-select")
];
var whitespaces = [[
  /^(?:whitespace-|ws-)([-\w]+)$/,
  ([, v]) => [
    "normal",
    "nowrap",
    "pre",
    "pre-line",
    "pre-wrap",
    "break-spaces",
    ...globalKeywords
  ].includes(v) ? { "white-space": v } : undefined,
  { autocomplete: "(whitespace|ws)-(normal|nowrap|pre|pre-line|pre-wrap|break-spaces)" }
]];
var contentVisibility = [
  [
    /^intrinsic(?:-(block|inline|w|h))?(?:-size)?-(.+)$/,
    ([, d, s], { theme }) => {
      return { [`contain-intrinsic-${{
        block: "block-size",
        inline: "inline-size",
        w: "width",
        h: "height"
      }[d] ?? "size"}`]: h.bracket.cssvar.global.fraction.rem(s, theme) };
    },
    { autocomplete: [
      "intrinsic-size-<num>",
      "intrinsic-<num>",
      "intrinsic-(block|inline|w|h)-<num>"
    ] }
  ],
  ["content-visibility-visible", { "content-visibility": "visible" }],
  ["content-visibility-hidden", { "content-visibility": "hidden" }],
  ["content-visibility-auto", { "content-visibility": "auto" }],
  ...makeGlobalStaticRules("content-visibility")
];
var contents = [
  [/^content-(.+)$/, ([, v], { theme }) => {
    if (h.bracket.cssvar(v, theme) != null)
      return [{
        "--un-content": h.bracket.cssvar(v, theme),
        content: "var(--un-content)"
      }, defineProperty("--un-content", { initialValue: '""' })];
  }],
  ["content-empty", { content: '""' }],
  ["content-none", { content: "none" }]
];
var breaks = [
  ["break-normal", {
    "overflow-wrap": "normal",
    "word-break": "normal"
  }],
  ["break-words", { "overflow-wrap": "break-word" }],
  ["break-all", { "word-break": "break-all" }],
  ["break-keep", { "word-break": "keep-all" }],
  ["break-anywhere", { "overflow-wrap": "anywhere" }],
  ["wrap-break-word", { "overflow-wrap": "break-word" }],
  ["wrap-anywhere", { "overflow-wrap": "anywhere" }],
  ["wrap-normal", { "overflow-wrap": "normal" }]
];
var textWraps = [
  ["text-wrap", { "text-wrap": "wrap" }],
  ["text-nowrap", { "text-wrap": "nowrap" }],
  ["text-balance", { "text-wrap": "balance" }],
  ["text-pretty", { "text-wrap": "pretty" }]
];
var textOverflows = [
  ["truncate", {
    overflow: "hidden",
    "text-overflow": "ellipsis",
    "white-space": "nowrap"
  }],
  ["text-truncate", {
    overflow: "hidden",
    "text-overflow": "ellipsis",
    "white-space": "nowrap"
  }],
  ["text-ellipsis", { "text-overflow": "ellipsis" }],
  ["text-clip", { "text-overflow": "clip" }]
];
var textTransforms = [
  ["case-upper", { "text-transform": "uppercase" }],
  ["case-lower", { "text-transform": "lowercase" }],
  ["case-capital", { "text-transform": "capitalize" }],
  ["case-normal", { "text-transform": "none" }],
  ["uppercase", { "text-transform": "uppercase" }],
  ["lowercase", { "text-transform": "lowercase" }],
  ["capitalize", { "text-transform": "capitalize" }],
  ["normal-case", { "text-transform": "none" }],
  ...makeGlobalStaticRules("case", "text-transform")
];
var fontStyles = [
  ["italic", { "font-style": "italic" }],
  ["not-italic", { "font-style": "normal" }],
  ["font-italic", { "font-style": "italic" }],
  ["font-not-italic", { "font-style": "normal" }],
  ["oblique", { "font-style": "oblique" }],
  ["not-oblique", { "font-style": "normal" }],
  ["font-oblique", { "font-style": "oblique" }],
  ["font-not-oblique", { "font-style": "normal" }]
];
var fontSmoothings = [["antialiased", {
  "-webkit-font-smoothing": "antialiased",
  "-moz-osx-font-smoothing": "grayscale"
}], ["subpixel-antialiased", {
  "-webkit-font-smoothing": "auto",
  "-moz-osx-font-smoothing": "auto"
}]];
var hyphens = [...[
  "manual",
  "auto",
  "none",
  ...globalKeywords
].map((keyword) => [`hyphens-${keyword}`, {
  "-webkit-hyphens": keyword,
  "-ms-hyphens": keyword,
  hyphens: keyword
}])];
var writingModes = [
  ["write-vertical-right", { "writing-mode": "vertical-rl" }],
  ["write-vertical-left", { "writing-mode": "vertical-lr" }],
  ["write-normal", { "writing-mode": "horizontal-tb" }],
  ...makeGlobalStaticRules("write", "writing-mode")
];
var writingOrientations = [
  ["write-orient-mixed", { "text-orientation": "mixed" }],
  ["write-orient-sideways", { "text-orientation": "sideways" }],
  ["write-orient-upright", { "text-orientation": "upright" }],
  ...makeGlobalStaticRules("write-orient", "text-orientation")
];
var screenReadersAccess = [["sr-only", {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: "0",
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0,0,0,0)",
  "white-space": "nowrap",
  "border-width": 0
}], ["not-sr-only", {
  position: "static",
  width: "auto",
  height: "auto",
  padding: "0",
  margin: "0",
  overflow: "visible",
  clip: "auto",
  "white-space": "normal"
}]];
var isolations = [
  ["isolate", { isolation: "isolate" }],
  ["isolate-auto", { isolation: "auto" }],
  ["isolation-auto", { isolation: "auto" }]
];
var objectPositions = [
  ["object-cover", { "object-fit": "cover" }],
  ["object-contain", { "object-fit": "contain" }],
  ["object-fill", { "object-fit": "fill" }],
  ["object-scale-down", { "object-fit": "scale-down" }],
  ["object-none", { "object-fit": "none" }],
  [
    /^object-(.+)$/,
    ([, d], { theme }) => {
      if (positionMap[d])
        return { "object-position": positionMap[d] };
      const position = h.bracketOfPosition(d, theme);
      if (position != null)
        return { "object-position": position.split(" ").map((e) => h.position.fraction.auto.px.cssvar(e) ?? e).join(" ") };
    },
    { autocomplete: `object-(${Object.keys(positionMap).join("|")})` }
  ]
];
var backgroundBlendModes = [
  ["bg-blend-multiply", { "background-blend-mode": "multiply" }],
  ["bg-blend-screen", { "background-blend-mode": "screen" }],
  ["bg-blend-overlay", { "background-blend-mode": "overlay" }],
  ["bg-blend-darken", { "background-blend-mode": "darken" }],
  ["bg-blend-lighten", { "background-blend-mode": "lighten" }],
  ["bg-blend-color-dodge", { "background-blend-mode": "color-dodge" }],
  ["bg-blend-color-burn", { "background-blend-mode": "color-burn" }],
  ["bg-blend-hard-light", { "background-blend-mode": "hard-light" }],
  ["bg-blend-soft-light", { "background-blend-mode": "soft-light" }],
  ["bg-blend-difference", { "background-blend-mode": "difference" }],
  ["bg-blend-exclusion", { "background-blend-mode": "exclusion" }],
  ["bg-blend-hue", { "background-blend-mode": "hue" }],
  ["bg-blend-saturation", { "background-blend-mode": "saturation" }],
  ["bg-blend-color", { "background-blend-mode": "color" }],
  ["bg-blend-luminosity", { "background-blend-mode": "luminosity" }],
  ["bg-blend-normal", { "background-blend-mode": "normal" }],
  ...makeGlobalStaticRules("bg-blend", "background-blend-mode")
];
var mixBlendModes = [
  ["mix-blend-multiply", { "mix-blend-mode": "multiply" }],
  ["mix-blend-screen", { "mix-blend-mode": "screen" }],
  ["mix-blend-overlay", { "mix-blend-mode": "overlay" }],
  ["mix-blend-darken", { "mix-blend-mode": "darken" }],
  ["mix-blend-lighten", { "mix-blend-mode": "lighten" }],
  ["mix-blend-color-dodge", { "mix-blend-mode": "color-dodge" }],
  ["mix-blend-color-burn", { "mix-blend-mode": "color-burn" }],
  ["mix-blend-hard-light", { "mix-blend-mode": "hard-light" }],
  ["mix-blend-soft-light", { "mix-blend-mode": "soft-light" }],
  ["mix-blend-difference", { "mix-blend-mode": "difference" }],
  ["mix-blend-exclusion", { "mix-blend-mode": "exclusion" }],
  ["mix-blend-hue", { "mix-blend-mode": "hue" }],
  ["mix-blend-saturation", { "mix-blend-mode": "saturation" }],
  ["mix-blend-color", { "mix-blend-mode": "color" }],
  ["mix-blend-luminosity", { "mix-blend-mode": "luminosity" }],
  ["mix-blend-plus-lighter", { "mix-blend-mode": "plus-lighter" }],
  ["mix-blend-normal", { "mix-blend-mode": "normal" }],
  ...makeGlobalStaticRules("mix-blend", "mix-blend-mode")
];
var dynamicViewportHeight = [
  ["min-h-dvh", { "min-height": "100dvh" }],
  ["min-h-svh", { "min-height": "100svh" }],
  ["min-h-lvh", { "min-height": "100lvh" }],
  ["h-dvh", { height: "100dvh" }],
  ["h-svh", { height: "100svh" }],
  ["h-lvh", { height: "100lvh" }],
  ["max-h-dvh", { "max-height": "100dvh" }],
  ["max-h-svh", { "max-height": "100svh" }],
  ["max-h-lvh", { "max-height": "100lvh" }]
];
var accessibility = [["forced-color-adjust-auto", { "forced-color-adjust": "auto" }], ["forced-color-adjust-none", { "forced-color-adjust": "none" }]];
var fieldSizing = [["field-sizing-fixed", { "field-sizing": "fixed" }], ["field-sizing-content", { "field-sizing": "content" }]];
var svgUtilities = [
  [
    /^fill-(.+)$/,
    colorResolver("fill", "fill"),
    { autocomplete: "fill-$colors" }
  ],
  [
    /^fill-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-fill-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "fill-(op|opacity)-<percent>" }
  ],
  ["fill-none", { fill: "none" }],
  [/^stroke-(?:width-|size-)?(.+)$/, handleWidth],
  [
    /^stroke-dash-(.+)$/,
    ([, s], { theme }) => ({ "stroke-dasharray": h.bracket.cssvar.number(s, theme) }),
    { autocomplete: "stroke-dash-<num>" }
  ],
  [/^stroke-offset-(.+)$/, ([, s], { theme }) => ({ "stroke-dashoffset": h.bracket.cssvar.px.numberWithUnit(s, theme) })],
  [
    /^stroke-(.+)$/,
    handleColorOrWidth,
    { autocomplete: "stroke-$colors" }
  ],
  [
    /^stroke-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-stroke-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "stroke-(op|opacity)-<percent>" }
  ],
  ["stroke-cap-square", { "stroke-linecap": "square" }],
  ["stroke-cap-round", { "stroke-linecap": "round" }],
  ["stroke-cap-auto", { "stroke-linecap": "butt" }],
  ["stroke-join-arcs", { "stroke-linejoin": "arcs" }],
  ["stroke-join-bevel", { "stroke-linejoin": "bevel" }],
  ["stroke-join-clip", { "stroke-linejoin": "miter-clip" }],
  ["stroke-join-round", { "stroke-linejoin": "round" }],
  ["stroke-join-auto", { "stroke-linejoin": "miter" }],
  ["stroke-none", { stroke: "none" }]
];
function handleWidth([, b], { theme }) {
  return { "stroke-width": h.bracket.cssvar.fraction.px.number(b, theme) };
}
function handleColorOrWidth(match, ctx) {
  if (isSize(match[1]))
    return handleWidth(match, ctx);
  return colorResolver("stroke", "stroke")(match, ctx);
}
var tables = [
  ["inline-table", { display: "inline-table" }],
  ["table", { display: "table" }],
  ["table-caption", { display: "table-caption" }],
  ["table-cell", { display: "table-cell" }],
  ["table-column", { display: "table-column" }],
  ["table-column-group", { display: "table-column-group" }],
  ["table-footer-group", { display: "table-footer-group" }],
  ["table-header-group", { display: "table-header-group" }],
  ["table-row", { display: "table-row" }],
  ["table-row-group", { display: "table-row-group" }],
  ["border-collapse", { "border-collapse": "collapse" }],
  ["border-separate", { "border-collapse": "separate" }],
  [
    /^border-spacing-(.+)$/,
    function* ([, s], { theme }) {
      const v = resolveValue(s, theme);
      if (v != null) {
        yield {
          "--un-border-spacing-x": v,
          "--un-border-spacing-y": v,
          "border-spacing": "var(--un-border-spacing-x) var(--un-border-spacing-y)"
        };
        for (const d of ["x", "y"])
          yield defineProperty(`--un-border-spacing-${d}`, {
            syntax: "<length>",
            initialValue: "0"
          });
      }
    },
    { autocomplete: ["border-spacing", "border-spacing-$spacing"] }
  ],
  [
    /^border-spacing-([xy])-(.+)$/,
    function* ([, d, s], { theme }) {
      const v = resolveValue(s, theme);
      if (v != null) {
        yield {
          [`--un-border-spacing-${d}`]: v,
          "border-spacing": "var(--un-border-spacing-x) var(--un-border-spacing-y)"
        };
        for (const d of ["x", "y"])
          yield defineProperty(`--un-border-spacing-${d}`, {
            syntax: "<length>",
            initialValue: "0"
          });
      }
    },
    { autocomplete: ["border-spacing-(x|y)", "border-spacing-(x|y)-$spacing"] }
  ],
  ["caption-top", { "caption-side": "top" }],
  ["caption-bottom", { "caption-side": "bottom" }],
  ["table-auto", { "table-layout": "auto" }],
  ["table-fixed", { "table-layout": "fixed" }],
  ["table-empty-cells-visible", { "empty-cells": "show" }],
  ["table-empty-cells-hidden", { "empty-cells": "hide" }]
];
function resolveValue(s, theme) {
  let v = theme.spacing?.[s];
  if (!v) {
    const num = numberResolver(s);
    if (num != null) {
      themeTracking(`spacing`);
      v = `calc(var(--spacing) * ${num})`;
    } else
      v = h.bracket.cssvar.global.auto.fraction.rem(s, theme);
  }
  return v;
}
var touchActionValue = "var(--un-pan-x) var(--un-pan-y) var(--un-pinch-zoom)";
var touchActionProperties = [
  "pan-x",
  "pan-y",
  "pinch-zoom"
].map((d) => defineProperty(`--un-${d}`));
var touchActions = [
  [
    /^touch-pan-(x|left|right)$/,
    function* ([, d]) {
      yield {
        "--un-pan-x": `pan-${d}`,
        "touch-action": touchActionValue
      };
      for (const p of touchActionProperties)
        yield p;
    },
    { autocomplete: ["touch-pan", "touch-pan-(x|left|right|y|up|down)"] }
  ],
  [/^touch-pan-(y|up|down)$/, function* ([, d]) {
    yield {
      "--un-pan-y": `pan-${d}`,
      "touch-action": touchActionValue
    };
    for (const p of touchActionProperties)
      yield p;
  }],
  [/^touch-pinch-zoom$/, function* () {
    yield {
      "--un-pinch-zoom": "pinch-zoom",
      "touch-action": touchActionValue
    };
    for (const p of touchActionProperties)
      yield p;
  }],
  ["touch-auto", { "touch-action": "auto" }],
  ["touch-manipulation", { "touch-action": "manipulation" }],
  ["touch-none", { "touch-action": "none" }],
  ...makeGlobalStaticRules("touch", "touch-action")
];
var transformValues = [
  "translate",
  "rotate",
  "scale"
];
var transformCpu = [
  "var(--un-rotate-x)",
  "var(--un-rotate-y)",
  "var(--un-rotate-z)",
  "var(--un-skew-x)",
  "var(--un-skew-y)"
].join(" ");
var transform3 = transformCpu;
var transformGpu = ["translateZ(0)", transformCpu].join(" ");
var transforms = [
  [
    /^(?:transform-)?origin-(.+)$/,
    ([, s], { theme }) => ({ "transform-origin": positionMap[s] ?? h.bracket.cssvar(s, theme) }),
    { autocomplete: [`transform-origin-(${Object.keys(positionMap).join("|")})`, `origin-(${Object.keys(positionMap).join("|")})`] }
  ],
  [
    /^(transform-)?perspect(?:ive)?-(.+)$/,
    ([, t, s], { theme }) => {
      let v;
      if (theme.perspective?.[s]) {
        themeTracking(`perspective`, s);
        v = generateThemeVariable("perspective", s);
      } else
        v = h.bracket.cssvar.px.numberWithUnit(s, theme);
      if (v != null) {
        if (t)
          return {
            "--un-perspective": `perspective(${v})`,
            transform: `var(--un-perspective) ${transform3}`
          };
        return { perspective: v };
      }
    },
    { autocomplete: [`perspective-<num>`, `perspective-$perspective`] }
  ],
  [/^(?:transform-)?perspect(?:ive)?-origin-(.+)$/, ([, s], { theme }) => {
    const v = h.bracket.cssvar(s, theme) ?? (s.length >= 3 ? positionMap[s] : undefined);
    if (v != null)
      return { "perspective-origin": v };
  }],
  [/^(?:transform-)?translate-()(.+)$/, handleTranslate],
  [/^(?:transform-)?translate-([xyz])-(.+)$/, handleTranslate],
  [/^(?:transform-)?rotate-()(.+)$/, handleRotate],
  [/^(?:transform-)?rotate-([xyz])-(.+)$/, handleRotate],
  [/^(?:transform-)?skew-()(.+)$/, handleSkew],
  [
    /^(?:transform-)?skew-([xy])-(.+)$/,
    handleSkew,
    { autocomplete: ["transform-skew-(x|y)-<percent>", "skew-(x|y)-<percent>"] }
  ],
  [/^(?:transform-)?scale-()(.+)$/, handleScale],
  [
    /^(?:transform-)?scale-([xyz])-(.+)$/,
    handleScale,
    { autocomplete: [
      `transform-(${transformValues.join("|")})-<percent>`,
      `transform-(${transformValues.join("|")})-(x|y|z)-<percent>`,
      `(${transformValues.join("|")})-<percent>`,
      `(${transformValues.join("|")})-(x|y|z)-<percent>`
    ] }
  ],
  ["transform-3d", { "transform-style": "preserve-3d" }],
  ["transform-flat", { "transform-style": "flat" }],
  [/^transform-(border|content|fill|stroke|view)$/, ([, d]) => ({ "transform-box": `${d}-box` })],
  ["transform", { transform: transform3 }],
  ["transform-cpu", { transform: transformCpu }],
  ["transform-gpu", { transform: transformGpu }],
  ["transform-none", { transform: "none" }],
  ...makeGlobalStaticRules("transform"),
  [
    /^zoom-(.+)$/,
    ([, v], { theme }) => ({ zoom: h.bracket.percent.cssvar(v, theme) }),
    { autocomplete: "zoom-<percent>" }
  ]
];
function handleTranslate([, d, b], { theme }) {
  const v = numberResolver(b) ?? h.bracket.cssvar.none.fraction.rem(b, theme);
  if (v != null) {
    if (v === "none")
      return { translate: "none" };
    themeTracking(`spacing`);
    return [[...transformXYZ(d, typeof v === "number" ? `calc(var(--spacing) * ${v})` : v, "translate"), [
      "translate",
      `var(--un-translate-x) var(--un-translate-y)${d === "z" ? " var(--un-translate-z)" : ""}`,
      CONTROL_NO_NEGATIVE
    ]], ...[
      "x",
      "y",
      "z"
    ].map((d) => defineProperty(`--un-translate-${d}`, { initialValue: 0 }))];
  }
}
function handleScale([, d, b], { theme }) {
  const v = h.bracket.cssvar.none.fraction.percent(b, theme);
  if (v != null) {
    if (v === "none")
      return { scale: "none" };
    return [[...transformXYZ(d, v, "scale"), ["scale", `var(--un-scale-x) var(--un-scale-y)${d === "z" ? " var(--un-scale-z)" : ""}`]], ...[
      "x",
      "y",
      "z"
    ].map((d) => defineProperty(`--un-scale-${d}`, { initialValue: 1 }))];
  }
}
function handleRotate([, d = "", b], { theme }) {
  const v = h.bracket.cssvar.none.degree(b, theme);
  if (v != null) {
    if (v === "none")
      return { rotate: "none" };
    if (d)
      return [
        [...transformXYZ(d, v.endsWith("deg") ? `rotate${d.toUpperCase()}(${v})` : v, "rotate"), ["transform", transform3]],
        ...[
          "x",
          "y",
          "z"
        ].map((d) => defineProperty(`--un-rotate-${d}`, { initialValue: `rotate${d.toUpperCase()}(0)` })),
        ...["x", "y"].map((d) => defineProperty(`--un-skew-${d}`, { initialValue: `skew${d.toUpperCase()}(0)` }))
      ];
    else
      return { rotate: h.bracket.cssvar.degree(b, theme) };
  }
}
function handleSkew([, d, b], { theme }) {
  const v = h.bracket.cssvar.degree(b, theme);
  const ds = xyzMap[d];
  if (v != null && ds)
    return [
      [...ds.map((_d) => [`--un-skew${_d}`, v.endsWith("deg") ? `skew${_d.slice(1).toUpperCase()}(${v})` : v]), ["transform", transform3]],
      ...[
        "x",
        "y",
        "z"
      ].map((d) => defineProperty(`--un-rotate-${d}`, { initialValue: `rotate${d.toUpperCase()}(0)` })),
      ...["x", "y"].map((d) => defineProperty(`--un-skew-${d}`, { initialValue: `skew${d.toUpperCase()}(0)` }))
    ];
}
function transformXYZ(d, v, name) {
  const values = v.split(splitComma);
  if (d || !d && values.length === 1)
    return xyzMap[d].map((i) => [`--un-${name}${i}`, v]);
  return values.map((v, i) => [`--un-${name}-${xyzArray[i]}`, v]);
}
function resolveTransitionProperty(prop, theme) {
  let p;
  if (h.cssvar(prop) != null)
    p = h.cssvar(prop);
  else {
    if (prop.startsWith("[") && prop.endsWith("]"))
      prop = prop.slice(1, -1);
    const props = prop.split(",").map((p) => theme.property?.[p] ?? h.properties(p));
    if (props.every(Boolean))
      p = props.join(",");
  }
  return p;
}
var transitions = [
  [/^transition(?:-(\D+?))?(?:-(\d+))?$/, ([, prop, d], { theme }) => {
    themeTracking("default", ["transition", "timingFunction"]);
    themeTracking("default", ["transition", "duration"]);
    const defaultTransition = {
      "transition-property": theme.property?.DEFAULT,
      "transition-timing-function": `var(--un-ease, ${generateThemeVariable("default", ["transition", "timingFunction"])})`,
      "transition-duration": `var(--un-duration, ${generateThemeVariable("default", ["transition", "duration"])})`
    };
    if (!prop && !d)
      return { ...defaultTransition };
    else if (prop != null) {
      const p = resolveTransitionProperty(prop, theme);
      if (p)
        return {
          "--un-duration": d && h.time(d),
          ...defaultTransition,
          "transition-property": p
        };
    } else if (d != null)
      return {
        "--un-duration": h.time(d),
        ...defaultTransition
      };
  }],
  [/^(?:transition-)?duration-(.+)$/, ([, d], { theme }) => ({
    "--un-duration": h.bracket.cssvar.time(d, theme),
    "transition-duration": h.bracket.cssvar.time(d, theme)
  })],
  [/^(?:transition-)?delay-(.+)$/, ([, d], { theme }) => ({ "transition-delay": h.bracket.cssvar.time(d, theme) })],
  [
    /^(?:transition-)?ease(?:-(.+))?$/,
    ([, d = "DEFAULT"], { theme }) => {
      let v;
      if (theme.ease?.[d]) {
        themeTracking("ease", d);
        v = generateThemeVariable("ease", d);
      } else
        v = h.bracket.cssvar(d, theme);
      return [{
        "--un-ease": v,
        "transition-timing-function": v
      }, defineProperty("--un-ease")];
    },
    { autocomplete: ["transition-ease-(linear|in|out|in-out)", "ease-(linear|in|out|in-out)"] }
  ],
  [
    /^(?:transition-)?property-(.+)$/,
    ([, v], { theme }) => {
      const p = h.global(v) || resolveTransitionProperty(v, theme);
      if (p)
        return { "transition-property": p };
    },
    { autocomplete: [`transition-property-(${[...globalKeywords].join("|")})`] }
  ],
  ["transition-none", { transition: "none" }],
  ...makeGlobalStaticRules("transition"),
  ["transition-discrete", { "transition-behavior": "allow-discrete" }],
  ["transition-normal", { "transition-behavior": "normal" }]
];
var fonts = [
  [
    /^text-(.+)$/,
    handleText,
    { autocomplete: "text-$text" }
  ],
  [
    /^(?:text|font)-size-(.+)$/,
    handleSize,
    { autocomplete: "text-size-$text" }
  ],
  [
    /^text-(?:color-)?(.+)$/,
    handlerColorOrSize,
    { autocomplete: "text-$colors" }
  ],
  [/^(?:color|c)-(.+)$/, colorResolver("color", "text")],
  [
    /^(?:text|color|c)-(.+)$/,
    ([, v]) => globalKeywords.includes(v) ? { color: v } : undefined,
    { autocomplete: `(text|color|c)-(${globalKeywords.join("|")})` }
  ],
  [
    /^(?:text|color|c)-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-text-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "(text|color|c)-(op|opacity)-<percent>" }
  ],
  [
    /^fw-?([^-]+)$/,
    ([, s], { theme }) => {
      let v;
      if (theme.fontWeight?.[s]) {
        themeTracking(`fontWeight`, s);
        v = generateThemeVariable("fontWeight", s);
      } else
        v = h.bracket.cssvar.global.number(s, theme);
      return {
        "--un-font-weight": v,
        "font-weight": v
      };
    },
    { autocomplete: ["(font|fw)-(100|200|300|400|500|600|700|800|900)", "(font|fw)-$fontWeight"] }
  ],
  [
    /^(?:font-)?(?:leading|lh|line-height)-(.+)$/,
    ([, s], { theme }) => {
      let v;
      if (theme.leading?.[s]) {
        themeTracking("leading", s);
        v = generateThemeVariable("leading", s);
      } else if (numberResolver(s)) {
        themeTracking("spacing");
        v = `calc(var(--spacing) * ${numberResolver(s)})`;
      } else
        v = h.bracket.cssvar.global.rem(s, theme);
      if (v != null)
        return [{
          "--un-leading": v,
          "line-height": v
        }, defineProperty("--un-leading")];
    },
    { autocomplete: "(leading|lh|line-height)-$leading" }
  ],
  ["font-synthesis-weight", { "font-synthesis": "weight" }],
  ["font-synthesis-style", { "font-synthesis": "style" }],
  ["font-synthesis-small-caps", { "font-synthesis": "small-caps" }],
  ["font-synthesis-none", { "font-synthesis": "none" }],
  [/^font-synthesis-(.+)$/, ([, s], { theme }) => ({ "font-synthesis": h.bracket.cssvar.global(s, theme) })],
  [
    /^(?:font-)?tracking-(.+)$/,
    ([, s], { theme }) => {
      let v;
      if (theme.tracking?.[s]) {
        themeTracking(`tracking`, s);
        v = generateThemeVariable("tracking", s);
      } else
        v = h.bracket.cssvar.global.rem(s, theme);
      return {
        "--un-tracking": v,
        "letter-spacing": v
      };
    },
    { autocomplete: "tracking-$tracking" }
  ],
  [
    /^(?:font-)?word-spacing-(.+)$/,
    ([, s], { theme }) => {
      const v = theme.tracking?.[s] ? generateThemeVariable("tracking", s) : h.bracket.cssvar.global.rem(s, theme);
      return {
        "--un-word-spacing": v,
        "word-spacing": v
      };
    },
    { autocomplete: "word-spacing-$spacing" }
  ],
  ["font-stretch-normal", { "font-stretch": "normal" }],
  ["font-stretch-ultra-condensed", { "font-stretch": "ultra-condensed" }],
  ["font-stretch-extra-condensed", { "font-stretch": "extra-condensed" }],
  ["font-stretch-condensed", { "font-stretch": "condensed" }],
  ["font-stretch-semi-condensed", { "font-stretch": "semi-condensed" }],
  ["font-stretch-semi-expanded", { "font-stretch": "semi-expanded" }],
  ["font-stretch-expanded", { "font-stretch": "expanded" }],
  ["font-stretch-extra-expanded", { "font-stretch": "extra-expanded" }],
  ["font-stretch-ultra-expanded", { "font-stretch": "ultra-expanded" }],
  [
    /^font-stretch-(.+)$/,
    ([, s], { theme }) => ({ "font-stretch": h.bracket.cssvar.fraction.global(s, theme) }),
    { autocomplete: "font-stretch-<percentage>" }
  ],
  [
    /^font-(.+)$/,
    ([, d], { theme }) => {
      let v;
      if (theme.font?.[d]) {
        themeTracking("font", d);
        v = generateThemeVariable("font", d);
        return { "font-family": v };
      }
      if (theme.fontWeight?.[d]) {
        themeTracking("fontWeight", d);
        v = generateThemeVariable("fontWeight", d);
        return {
          "--un-font-weight": v,
          "font-weight": v
        };
      }
      v = h.number(d);
      if (v != null)
        return {
          "--un-font-weight": v,
          "font-weight": v
        };
      v = h.bracketOfFamily(d, theme);
      if (v != null && h.number(v) == null) {
        v = h.cssvar(v) ?? v;
        return { "font-family": v };
      }
      v = h.bracketOfNumber(d, theme);
      if (v != null) {
        v = h.cssvar.number(v);
        return {
          "--un-font-weight": v,
          "font-weight": v
        };
      }
      v = h.bracket(d, theme);
      if (v != null && h.number(v) != null) {
        const num = h.number(v);
        return {
          "--un-font-weight": num,
          "font-weight": num
        };
      }
      v = h.bracket.cssvar.global(d, theme);
      if (v != null)
        return { "font-family": v };
    },
    { autocomplete: ["font-$font", "font-$fontWeight"] }
  ]
];
var tabSizes = [[/^tab(?:-(.+))?$/, ([, s], { theme }) => {
  const v = h.bracket.cssvar.global.number(s || "4", theme);
  if (v != null)
    return {
      "-moz-tab-size": v,
      "-o-tab-size": v,
      "tab-size": v
    };
}]];
var textIndents = [[/^indent-(.+)$/, ([, s], { theme }) => {
  let v = numberResolver(s);
  if (v != null) {
    themeTracking(`spacing`);
    return { "text-indent": `calc(var(--spacing) * ${v})` };
  }
  v = h.bracket.cssvar.auto.global.rem(s, theme);
  if (v != null)
    return { "text-indent": v };
}]];
var textStrokes = [
  [
    /^text-stroke(?:-(.+))?$/,
    ([, s = "DEFAULT"], { theme }) => {
      if (theme.textStrokeWidth?.[s])
        themeTracking(`textStrokeWidth`, s);
      return { "-webkit-text-stroke-width": theme.textStrokeWidth?.[s] ? generateThemeVariable("textStrokeWidth", s) : h.bracket.cssvar.px(s, theme) };
    },
    { autocomplete: "text-stroke-$textStrokeWidth" }
  ],
  [
    /^text-stroke-(.+)$/,
    colorResolver("-webkit-text-stroke-color", "text-stroke"),
    { autocomplete: "text-stroke-$colors" }
  ],
  [
    /^text-stroke-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-text-stroke-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "text-stroke-(op|opacity)-<percent>" }
  ]
];
function handleTextShadow(match, ctx) {
  const [, s] = match;
  const { theme } = ctx;
  let res = [];
  if (s)
    res = getStringComponents(s, "/", 2) ?? [];
  const v = theme.textShadow?.[res[0]];
  const c = s ? h.bracket.cssvar(s, theme) : undefined;
  if ((v != null || c != null) && !hasParseableColor(c, theme)) {
    const alpha = res[1] ? h.bracket.percent.cssvar(res[1], theme) : undefined;
    return {
      "--un-text-shadow-opacity": alpha,
      "--un-text-shadow": colorableShadows(v || c, "--un-text-shadow-color", alpha).join(","),
      "text-shadow": "var(--un-text-shadow)"
    };
  }
  return colorResolver("--un-text-shadow-color", "text-shadow")(match, ctx) ?? { "text-shadow": h.bracket.cssvar.global(s, theme) };
}
var textShadows = [
  [
    /^text-shadow-(.+)$/,
    handleTextShadow,
    { autocomplete: [
      "text-shadow-$textShadow",
      "text-shadow(-color)?-$colors",
      "text-shadow(-color)?-(op|opacity)-<percent>"
    ] }
  ],
  [
    /^text-shadow-color-(.+)$/,
    colorResolver("--un-text-shadow-color", "text-shadow"),
    { autocomplete: "text-shadow-color-$colors" }
  ],
  [
    /^text-shadow(?:-color)?-op(?:acity)?-?(.+)$/,
    ([, opacity], { theme }) => ({ "--un-text-shadow-opacity": h.bracket.percent.cssvar(opacity, theme) }),
    { autocomplete: "text-shadow(-color)?-(op|opacity)-<percent>" }
  ]
];
var fontVariantNumericProperties = [
  defineProperty("--un-ordinal"),
  defineProperty("--un-slashed-zero"),
  defineProperty("--un-numeric-figure"),
  defineProperty("--un-numeric-spacing"),
  defineProperty("--un-numeric-fraction")
];
var baseFontVariantNumeric = { "font-variant-numeric": "var(--un-ordinal,) var(--un-slashed-zero,) var(--un-numeric-figure,) var(--un-numeric-spacing,) var(--un-numeric-fraction,)" };
var fontVariantNumeric = [
  ["ordinal", [{
    "--un-ordinal": "ordinal",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["slashed-zero", [{
    "--un-slashed-zero": "slashed-zero",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["lining-nums", [{
    "--un-numeric-figure": "lining-nums",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["oldstyle-nums", [{
    "--un-numeric-figure": "oldstyle-nums",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["proportional-nums", [{
    "--un-numeric-spacing": "proportional-nums",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["tabular-nums", [{
    "--un-numeric-spacing": "tabular-nums",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["diagonal-fractions", [{
    "--un-numeric-fraction": "diagonal-fractions",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["stacked-fractions", [{
    "--un-numeric-fraction": "stacked-fractions",
    ...baseFontVariantNumeric
  }, ...fontVariantNumericProperties]],
  ["normal-nums", [{ "font-variant-numeric": "normal" }]]
];
function handleText([, s = "base"], { theme }) {
  const split = splitShorthand(s, "length");
  if (!split)
    return;
  const [size, leading] = split;
  const sizePairs = theme.text?.[size];
  let lineHeight;
  if (leading) {
    if (theme.leading?.[leading]) {
      themeTracking(`leading`, leading);
      lineHeight = generateThemeVariable("leading", leading);
    } else
      lineHeight = h.bracket.cssvar.global.rem(leading, theme);
  }
  if (sizePairs) {
    themeTracking(`text`, [size, "fontSize"]);
    themeTracking(`text`, [size, "lineHeight"]);
    if (sizePairs.letterSpacing)
      themeTracking(`text`, [size, "letterSpacing"]);
    return {
      "font-size": generateThemeVariable("text", [size, "fontSize"]),
      "line-height": lineHeight ?? `var(--un-leading, ${generateThemeVariable("text", [size, "lineHeight"])})`,
      "letter-spacing": sizePairs.letterSpacing ? generateThemeVariable("text", [size, "letterSpacing"]) : undefined
    };
  }
  const fontSize = h.bracketOfLength.rem(size, theme);
  if (lineHeight && fontSize)
    return {
      "font-size": fontSize,
      "line-height": lineHeight
    };
  return { "font-size": h.bracketOfLength.rem(s, theme) };
}
function handleSize([, s], { theme }) {
  if (theme.text?.[s] != null) {
    themeTracking(`text`, [s, "fontSize"]);
    themeTracking(`text`, [s, "lineHeight"]);
    return {
      "font-size": generateThemeVariable("text", [s, "fontSize"]),
      "line-height": `var(--un-leading, ${generateThemeVariable("text", [s, "lineHeight"])})`
    };
  } else {
    const d = h.bracket.cssvar.global.rem(s, theme);
    if (d)
      return { "font-size": d };
  }
}
function handlerColorOrSize(match, ctx) {
  if (isSize(match[1]))
    return handleSize(match, ctx);
  return colorResolver("color", "text")(match, ctx);
}
function splitShorthand(body, type) {
  const [front, rest] = getStringComponent(body, "[", "]", ["/", ":"]) ?? [];
  if (front != null) {
    const match = (front.match(bracketTypeRe) ?? [])[1];
    if (match == null || match === type)
      return [front, rest];
  }
}
var variablesAbbrMap = {
  backface: "backface-visibility",
  break: "word-break",
  case: "text-transform",
  content: "align-content",
  fw: "font-weight",
  items: "align-items",
  justify: "justify-content",
  select: "user-select",
  self: "align-self",
  vertical: "vertical-align",
  visible: "visibility",
  whitespace: "white-space",
  ws: "white-space",
  "bg-blend": "background-blend-mode",
  "bg-clip": "-webkit-background-clip",
  "bg-image": "background-image",
  "bg-origin": "background-origin",
  "bg-position": "background-position",
  "bg-repeat": "background-repeat",
  "bg-size": "background-size",
  "mix-blend": "mix-blend-mode",
  object: "object-fit",
  "object-position": "object-position",
  write: "writing-mode",
  "write-orient": "text-orientation"
};
var cssVariables = [[/^(.+?)-(\$.+)$/, ([, name, varname]) => {
  const prop = variablesAbbrMap[name];
  if (prop)
    return { [prop]: h.cssvar(varname) };
}]];
var cssProperty = [[/^\[(.*)\]$/, ([_, body], { theme }) => {
  if (!body.includes(":"))
    return;
  const [prop, ...rest] = body.split(":");
  const value = rest.join(":");
  if (!isURI(body) && /^[\w-]+$/.test(prop) && isValidCSSBody(value)) {
    const parsed = h.bracket(`[${value}]`, theme);
    if (parsed)
      return { [prop]: parsed };
  }
}]];
function isValidCSSBody(body) {
  let i = 0;
  function findUntil(c) {
    while (i < body.length) {
      i += 1;
      if (body[i] === c)
        return true;
    }
    return false;
  }
  for (i = 0;i < body.length; i++) {
    const c = body[i];
    if ("\"`'".includes(c)) {
      if (!findUntil(c))
        return false;
    } else if (c === "(") {
      if (!findUntil(")"))
        return false;
    } else if ("[]{}:".includes(c))
      return false;
  }
  return true;
}
function isURI(declaration) {
  if (!declaration.includes("://"))
    return false;
  try {
    return new URL(declaration).host !== "";
  } catch {
    return false;
  }
}
var viewTransition = [[/^view-transition-([\w-]+)$/, ([, name]) => {
  return { "view-transition-name": name };
}]];
var rules = [
  fonts,
  tabSizes,
  textIndents,
  textStrokes,
  textShadows,
  margins,
  paddings,
  textAligns,
  verticalAligns,
  appearance,
  outline,
  willChange,
  listStyle,
  accents,
  carets,
  imageRenderings,
  overscrolls,
  outline,
  scrollBehaviors,
  willChange,
  borders,
  bgColors,
  opacity,
  colorScheme,
  container,
  containerParent,
  textDecorations,
  flex,
  gaps,
  grids,
  sizes,
  aspectRatio,
  displays,
  appearances,
  cursors,
  contains,
  pointerEvents,
  resizes,
  userSelects,
  whitespaces,
  contentVisibility,
  contents,
  breaks,
  textWraps,
  textOverflows,
  textTransforms,
  fontStyles,
  fontSmoothings,
  rings,
  boxShadows,
  transforms,
  transitions,
  cssVariables,
  cssProperty,
  alignments,
  boxSizing,
  flexGridJustifiesAlignments,
  floats,
  insets,
  justifies,
  orders,
  placements,
  positions,
  zIndexes,
  overflows,
  svgUtilities,
  animations,
  backgroundStyles,
  hyphens,
  writingModes,
  writingOrientations,
  accessibility,
  screenReadersAccess,
  isolations,
  objectPositions,
  backgroundBlendModes,
  mixBlendModes,
  dynamicViewportHeight,
  masks,
  columns,
  filters,
  lineClamps,
  placeholders,
  scrolls,
  tables,
  touchActions,
  fontVariantNumeric,
  viewTransition,
  spaces,
  divides,
  fieldSizing,
  gapRules,
  questionMark
].flat();

// node_modules/@unocss/preset-wind4/dist/shortcuts.mjs
var shortcuts = [...containerShortcuts];

// node_modules/@unocss/preset-wind4/dist/colors-LrxJAP6O.mjs
var colors = {
  black: "#000",
  white: "#fff",
  slate: {
    50: "oklch(98.4% 0.003 247.858)",
    100: "oklch(96.8% 0.007 247.896)",
    200: "oklch(92.9% 0.013 255.508)",
    300: "oklch(86.9% 0.022 252.894)",
    400: "oklch(70.4% 0.04 256.788)",
    500: "oklch(55.4% 0.046 257.417)",
    600: "oklch(44.6% 0.043 257.281)",
    700: "oklch(37.2% 0.044 257.287)",
    800: "oklch(27.9% 0.041 260.031)",
    900: "oklch(20.8% 0.042 265.755)",
    950: "oklch(12.9% 0.042 264.695)"
  },
  gray: {
    50: "oklch(98.5% 0.002 247.839)",
    100: "oklch(96.7% 0.003 264.542)",
    200: "oklch(92.8% 0.006 264.531)",
    300: "oklch(87.2% 0.01 258.338)",
    400: "oklch(70.7% 0.022 261.325)",
    500: "oklch(55.1% 0.027 264.364)",
    600: "oklch(44.6% 0.03 256.802)",
    700: "oklch(37.3% 0.034 259.733)",
    800: "oklch(27.8% 0.033 256.848)",
    900: "oklch(21% 0.034 264.665)",
    950: "oklch(13% 0.028 261.692)"
  },
  zinc: {
    50: "oklch(98.5% 0 0)",
    100: "oklch(96.7% 0.001 286.375)",
    200: "oklch(92% 0.004 286.32)",
    300: "oklch(87.1% 0.006 286.286)",
    400: "oklch(70.5% 0.015 286.067)",
    500: "oklch(55.2% 0.016 285.938)",
    600: "oklch(44.2% 0.017 285.786)",
    700: "oklch(37% 0.013 285.805)",
    800: "oklch(27.4% 0.006 286.033)",
    900: "oklch(21% 0.006 285.885)",
    950: "oklch(14.1% 0.005 285.823)"
  },
  neutral: {
    50: "oklch(98.5% 0 0)",
    100: "oklch(97% 0 0)",
    200: "oklch(92.2% 0 0)",
    300: "oklch(87% 0 0)",
    400: "oklch(70.8% 0 0)",
    500: "oklch(55.6% 0 0)",
    600: "oklch(43.9% 0 0)",
    700: "oklch(37.1% 0 0)",
    800: "oklch(26.9% 0 0)",
    900: "oklch(20.5% 0 0)",
    950: "oklch(14.5% 0 0)"
  },
  stone: {
    50: "oklch(98.5% 0.001 106.423)",
    100: "oklch(97% 0.001 106.424)",
    200: "oklch(92.3% 0.003 48.717)",
    300: "oklch(86.9% 0.005 56.366)",
    400: "oklch(70.9% 0.01 56.259)",
    500: "oklch(55.3% 0.013 58.071)",
    600: "oklch(44.4% 0.011 73.639)",
    700: "oklch(37.4% 0.01 67.558)",
    800: "oklch(26.8% 0.007 34.298)",
    900: "oklch(21.6% 0.006 56.043)",
    950: "oklch(14.7% 0.004 49.25)"
  },
  mauve: {
    50: "oklch(98.5% 0 0)",
    100: "oklch(96% 0.003 325.6)",
    200: "oklch(92.2% 0.005 325.62)",
    300: "oklch(86.5% 0.012 325.68)",
    400: "oklch(71.1% 0.019 323.02)",
    500: "oklch(54.2% 0.034 322.5)",
    600: "oklch(43.5% 0.029 321.78)",
    700: "oklch(36.4% 0.029 323.89)",
    800: "oklch(26.3% 0.024 320.12)",
    900: "oklch(21.2% 0.019 322.12)",
    950: "oklch(14.5% 0.008 326)"
  },
  olive: {
    50: "oklch(98.8% 0.003 106.5)",
    100: "oklch(96.6% 0.005 106.5)",
    200: "oklch(93% 0.007 106.5)",
    300: "oklch(88% 0.011 106.6)",
    400: "oklch(73.7% 0.021 106.9)",
    500: "oklch(58% 0.031 107.3)",
    600: "oklch(46.6% 0.025 107.3)",
    700: "oklch(39.4% 0.023 107.4)",
    800: "oklch(28.6% 0.016 107.4)",
    900: "oklch(22.8% 0.013 107.4)",
    950: "oklch(15.3% 0.006 107.1)"
  },
  mist: {
    50: "oklch(98.7% 0.002 197.1)",
    100: "oklch(96.3% 0.002 197.1)",
    200: "oklch(92.5% 0.005 214.3)",
    300: "oklch(87.2% 0.007 219.6)",
    400: "oklch(72.3% 0.014 214.4)",
    500: "oklch(56% 0.021 213.5)",
    600: "oklch(45% 0.017 213.2)",
    700: "oklch(37.8% 0.015 216)",
    800: "oklch(27.5% 0.011 216.9)",
    900: "oklch(21.8% 0.008 223.9)",
    950: "oklch(14.8% 0.004 228.8)"
  },
  taupe: {
    50: "oklch(98.6% 0.002 67.8)",
    100: "oklch(96% 0.002 17.2)",
    200: "oklch(92.2% 0.005 34.3)",
    300: "oklch(86.8% 0.007 39.5)",
    400: "oklch(71.4% 0.014 41.2)",
    500: "oklch(54.7% 0.021 43.1)",
    600: "oklch(43.8% 0.017 39.3)",
    700: "oklch(36.7% 0.016 35.7)",
    800: "oklch(26.8% 0.011 36.5)",
    900: "oklch(21.4% 0.009 43.1)",
    950: "oklch(14.7% 0.004 49.3)"
  },
  red: {
    50: "oklch(97.1% 0.013 17.38)",
    100: "oklch(93.6% 0.032 17.717)",
    200: "oklch(88.5% 0.062 18.334)",
    300: "oklch(80.8% 0.114 19.571)",
    400: "oklch(70.4% 0.191 22.216)",
    500: "oklch(63.7% 0.237 25.331)",
    600: "oklch(57.7% 0.245 27.325)",
    700: "oklch(50.5% 0.213 27.518)",
    800: "oklch(44.4% 0.177 26.899)",
    900: "oklch(39.6% 0.141 25.723)",
    950: "oklch(25.8% 0.092 26.042)"
  },
  orange: {
    50: "oklch(98% 0.016 73.684)",
    100: "oklch(95.4% 0.038 75.164)",
    200: "oklch(90.1% 0.076 70.697)",
    300: "oklch(83.7% 0.128 66.29)",
    400: "oklch(75% 0.183 55.934)",
    500: "oklch(70.5% 0.213 47.604)",
    600: "oklch(64.6% 0.222 41.116)",
    700: "oklch(55.3% 0.195 38.402)",
    800: "oklch(47% 0.157 37.304)",
    900: "oklch(40.8% 0.123 38.172)",
    950: "oklch(26.6% 0.079 36.259)"
  },
  amber: {
    50: "oklch(98.7% 0.022 95.277)",
    100: "oklch(96.2% 0.059 95.617)",
    200: "oklch(92.4% 0.12 95.746)",
    300: "oklch(87.9% 0.169 91.605)",
    400: "oklch(82.8% 0.189 84.429)",
    500: "oklch(76.9% 0.188 70.08)",
    600: "oklch(66.6% 0.179 58.318)",
    700: "oklch(55.5% 0.163 48.998)",
    800: "oklch(47.3% 0.137 46.201)",
    900: "oklch(41.4% 0.112 45.904)",
    950: "oklch(27.9% 0.077 45.635)"
  },
  yellow: {
    50: "oklch(98.7% 0.026 102.212)",
    100: "oklch(97.3% 0.071 103.193)",
    200: "oklch(94.5% 0.129 101.54)",
    300: "oklch(90.5% 0.182 98.111)",
    400: "oklch(85.2% 0.199 91.936)",
    500: "oklch(79.5% 0.184 86.047)",
    600: "oklch(68.1% 0.162 75.834)",
    700: "oklch(55.4% 0.135 66.442)",
    800: "oklch(47.6% 0.114 61.907)",
    900: "oklch(42.1% 0.095 57.708)",
    950: "oklch(28.6% 0.066 53.813)"
  },
  lime: {
    50: "oklch(98.6% 0.031 120.757)",
    100: "oklch(96.7% 0.067 122.328)",
    200: "oklch(93.8% 0.127 124.321)",
    300: "oklch(89.7% 0.196 126.665)",
    400: "oklch(84.1% 0.238 128.85)",
    500: "oklch(76.8% 0.233 130.85)",
    600: "oklch(64.8% 0.2 131.684)",
    700: "oklch(53.2% 0.157 131.589)",
    800: "oklch(45.3% 0.124 130.933)",
    900: "oklch(40.5% 0.101 131.063)",
    950: "oklch(27.4% 0.072 132.109)"
  },
  green: {
    50: "oklch(98.2% 0.018 155.826)",
    100: "oklch(96.2% 0.044 156.743)",
    200: "oklch(92.5% 0.084 155.995)",
    300: "oklch(87.1% 0.15 154.449)",
    400: "oklch(79.2% 0.209 151.711)",
    500: "oklch(72.3% 0.219 149.579)",
    600: "oklch(62.7% 0.194 149.214)",
    700: "oklch(52.7% 0.154 150.069)",
    800: "oklch(44.8% 0.119 151.328)",
    900: "oklch(39.3% 0.095 152.535)",
    950: "oklch(26.6% 0.065 152.934)"
  },
  emerald: {
    50: "oklch(97.9% 0.021 166.113)",
    100: "oklch(95% 0.052 163.051)",
    200: "oklch(90.5% 0.093 164.15)",
    300: "oklch(84.5% 0.143 164.978)",
    400: "oklch(76.5% 0.177 163.223)",
    500: "oklch(69.6% 0.17 162.48)",
    600: "oklch(59.6% 0.145 163.225)",
    700: "oklch(50.8% 0.118 165.612)",
    800: "oklch(43.2% 0.095 166.913)",
    900: "oklch(37.8% 0.077 168.94)",
    950: "oklch(26.2% 0.051 172.552)"
  },
  teal: {
    50: "oklch(98.4% 0.014 180.72)",
    100: "oklch(95.3% 0.051 180.801)",
    200: "oklch(91% 0.096 180.426)",
    300: "oklch(85.5% 0.138 181.071)",
    400: "oklch(77.7% 0.152 181.912)",
    500: "oklch(70.4% 0.14 182.503)",
    600: "oklch(60% 0.118 184.704)",
    700: "oklch(51.1% 0.096 186.391)",
    800: "oklch(43.7% 0.078 188.216)",
    900: "oklch(38.6% 0.063 188.416)",
    950: "oklch(27.7% 0.046 192.524)"
  },
  cyan: {
    50: "oklch(98.4% 0.019 200.873)",
    100: "oklch(95.6% 0.045 203.388)",
    200: "oklch(91.7% 0.08 205.041)",
    300: "oklch(86.5% 0.127 207.078)",
    400: "oklch(78.9% 0.154 211.53)",
    500: "oklch(71.5% 0.143 215.221)",
    600: "oklch(60.9% 0.126 221.723)",
    700: "oklch(52% 0.105 223.128)",
    800: "oklch(45% 0.085 224.283)",
    900: "oklch(39.8% 0.07 227.392)",
    950: "oklch(30.2% 0.056 229.695)"
  },
  sky: {
    50: "oklch(97.7% 0.013 236.62)",
    100: "oklch(95.1% 0.026 236.824)",
    200: "oklch(90.1% 0.058 230.902)",
    300: "oklch(82.8% 0.111 230.318)",
    400: "oklch(74.6% 0.16 232.661)",
    500: "oklch(68.5% 0.169 237.323)",
    600: "oklch(58.8% 0.158 241.966)",
    700: "oklch(50% 0.134 242.749)",
    800: "oklch(44.3% 0.11 240.79)",
    900: "oklch(39.1% 0.09 240.876)",
    950: "oklch(29.3% 0.066 243.157)"
  },
  blue: {
    50: "oklch(97% 0.014 254.604)",
    100: "oklch(93.2% 0.032 255.585)",
    200: "oklch(88.2% 0.059 254.128)",
    300: "oklch(80.9% 0.105 251.813)",
    400: "oklch(70.7% 0.165 254.624)",
    500: "oklch(62.3% 0.214 259.815)",
    600: "oklch(54.6% 0.245 262.881)",
    700: "oklch(48.8% 0.243 264.376)",
    800: "oklch(42.4% 0.199 265.638)",
    900: "oklch(37.9% 0.146 265.522)",
    950: "oklch(28.2% 0.091 267.935)"
  },
  indigo: {
    50: "oklch(96.2% 0.018 272.314)",
    100: "oklch(93% 0.034 272.788)",
    200: "oklch(87% 0.065 274.039)",
    300: "oklch(78.5% 0.115 274.713)",
    400: "oklch(67.3% 0.182 276.935)",
    500: "oklch(58.5% 0.233 277.117)",
    600: "oklch(51.1% 0.262 276.966)",
    700: "oklch(45.7% 0.24 277.023)",
    800: "oklch(39.8% 0.195 277.366)",
    900: "oklch(35.9% 0.144 278.697)",
    950: "oklch(25.7% 0.09 281.288)"
  },
  violet: {
    50: "oklch(96.9% 0.016 293.756)",
    100: "oklch(94.3% 0.029 294.588)",
    200: "oklch(89.4% 0.057 293.283)",
    300: "oklch(81.1% 0.111 293.571)",
    400: "oklch(70.2% 0.183 293.541)",
    500: "oklch(60.6% 0.25 292.717)",
    600: "oklch(54.1% 0.281 293.009)",
    700: "oklch(49.1% 0.27 292.581)",
    800: "oklch(43.2% 0.232 292.759)",
    900: "oklch(38% 0.189 293.745)",
    950: "oklch(28.3% 0.141 291.089)"
  },
  purple: {
    50: "oklch(97.7% 0.014 308.299)",
    100: "oklch(94.6% 0.033 307.174)",
    200: "oklch(90.2% 0.063 306.703)",
    300: "oklch(82.7% 0.119 306.383)",
    400: "oklch(71.4% 0.203 305.504)",
    500: "oklch(62.7% 0.265 303.9)",
    600: "oklch(55.8% 0.288 302.321)",
    700: "oklch(49.6% 0.265 301.924)",
    800: "oklch(43.8% 0.218 303.724)",
    900: "oklch(38.1% 0.176 304.987)",
    950: "oklch(29.1% 0.149 302.717)"
  },
  fuchsia: {
    50: "oklch(97.7% 0.017 320.058)",
    100: "oklch(95.2% 0.037 318.852)",
    200: "oklch(90.3% 0.076 319.62)",
    300: "oklch(83.3% 0.145 321.434)",
    400: "oklch(74% 0.238 322.16)",
    500: "oklch(66.7% 0.295 322.15)",
    600: "oklch(59.1% 0.293 322.896)",
    700: "oklch(51.8% 0.253 323.949)",
    800: "oklch(45.2% 0.211 324.591)",
    900: "oklch(40.1% 0.17 325.612)",
    950: "oklch(29.3% 0.136 325.661)"
  },
  pink: {
    50: "oklch(97.1% 0.014 343.198)",
    100: "oklch(94.8% 0.028 342.258)",
    200: "oklch(89.9% 0.061 343.231)",
    300: "oklch(82.3% 0.12 346.018)",
    400: "oklch(71.8% 0.202 349.761)",
    500: "oklch(65.6% 0.241 354.308)",
    600: "oklch(59.2% 0.249 0.584)",
    700: "oklch(52.5% 0.223 3.958)",
    800: "oklch(45.9% 0.187 3.815)",
    900: "oklch(40.8% 0.153 2.432)",
    950: "oklch(28.4% 0.109 3.907)"
  },
  rose: {
    50: "oklch(96.9% 0.015 12.422)",
    100: "oklch(94.1% 0.03 12.58)",
    200: "oklch(89.2% 0.058 10.001)",
    300: "oklch(81% 0.117 11.638)",
    400: "oklch(71.2% 0.194 13.428)",
    500: "oklch(64.5% 0.246 16.439)",
    600: "oklch(58.6% 0.253 17.585)",
    700: "oklch(51.4% 0.222 16.935)",
    800: "oklch(45.5% 0.188 13.697)",
    900: "oklch(41% 0.159 10.272)",
    950: "oklch(27.1% 0.105 12.094)"
  },
  light: {
    50: "oklch(99.4% 0 0)",
    100: "oklch(99.11% 0 0)",
    200: "oklch(98.51% 0 0)",
    300: "oklch(98.16% 0.0017 247.84)",
    400: "oklch(97.31% 0 0)",
    500: "oklch(96.12% 0 0)",
    600: "oklch(96.32% 0.0034 247.86)",
    700: "oklch(94.17% 0.0052 247.88)",
    800: "oklch(91.09% 0.007 247.9)",
    900: "oklch(90.72% 0.0051 228.82)",
    950: "oklch(89.23% 0.006 239.83)"
  },
  dark: {
    50: "oklch(40.91% 0 0)",
    100: "oklch(35.62% 0 0)",
    200: "oklch(31.71% 0 0)",
    300: "oklch(29.72% 0 0)",
    400: "oklch(25.2% 0 0)",
    500: "oklch(23.93% 0 0)",
    600: "oklch(22.73% 0.0038 286.09)",
    700: "oklch(22.21% 0 0)",
    800: "oklch(20.9% 0 0)",
    900: "oklch(16.84% 0 0)",
    950: "oklch(13.44% 0 0)"
  }
};
Object.values(colors).forEach((color) => {
  if (typeof color !== "string" && color !== undefined)
    color.DEFAULT = color.DEFAULT || color[400];
});

// node_modules/@unocss/preset-wind4/dist/theme.mjs
var animation = {
  keyframes: {
    pulse: "{0%, 100% {opacity:1} 50% {opacity:.5}}",
    bounce: "{0%, 100% {transform:translateY(-25%);animation-timing-function:cubic-bezier(0.8,0,1,1)} 50% {transform:translateY(0);animation-timing-function:cubic-bezier(0,0,0.2,1)}}",
    spin: "{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}",
    ping: "{0%{transform:scale(1);opacity:1}75%,100%{transform:scale(2);opacity:0}}",
    "bounce-alt": "{from,20%,53%,80%,to{animation-timing-function:cubic-bezier(0.215,0.61,0.355,1);transform:translate3d(0,0,0)}40%,43%{animation-timing-function:cubic-bezier(0.755,0.05,0.855,0.06);transform:translate3d(0,-30px,0)}70%{animation-timing-function:cubic-bezier(0.755,0.05,0.855,0.06);transform:translate3d(0,-15px,0)}90%{transform:translate3d(0,-4px,0)}}",
    flash: "{from,50%,to{opacity:1}25%,75%{opacity:0}}",
    "pulse-alt": "{from{transform:scale3d(1,1,1)}50%{transform:scale3d(1.05,1.05,1.05)}to{transform:scale3d(1,1,1)}}",
    "rubber-band": "{from{transform:scale3d(1,1,1)}30%{transform:scale3d(1.25,0.75,1)}40%{transform:scale3d(0.75,1.25,1)}50%{transform:scale3d(1.15,0.85,1)}65%{transform:scale3d(0.95,1.05,1)}75%{transform:scale3d(1.05,0.95,1)}to{transform:scale3d(1,1,1)}}",
    "shake-x": "{from,to{transform:translate3d(0,0,0)}10%,30%,50%,70%,90%{transform:translate3d(-10px,0,0)}20%,40%,60%,80%{transform:translate3d(10px,0,0)}}",
    "shake-y": "{from,to{transform:translate3d(0,0,0)}10%,30%,50%,70%,90%{transform:translate3d(0,-10px,0)}20%,40%,60%,80%{transform:translate3d(0,10px,0)}}",
    "head-shake": "{0%{transform:translateX(0)}6.5%{transform:translateX(-6px) rotateY(-9deg)}18.5%{transform:translateX(5px) rotateY(7deg)}31.5%{transform:translateX(-3px) rotateY(-5deg)}43.5%{transform:translateX(2px) rotateY(3deg)}50%{transform:translateX(0)}}",
    swing: "{20%{transform:rotate3d(0,0,1,15deg)}40%{transform:rotate3d(0,0,1,-10deg)}60%{transform:rotate3d(0,0,1,5deg)}80%{transform:rotate3d(0,0,1,-5deg)}to{transform:rotate3d(0,0,1,0deg)}}",
    tada: "{from{transform:scale3d(1,1,1)}10%,20%{transform:scale3d(0.9,0.9,0.9) rotate3d(0,0,1,-3deg)}30%,50%,70%,90%{transform:scale3d(1.1,1.1,1.1) rotate3d(0,0,1,3deg)}40%,60%,80%{transform:scale3d(1.1,1.1,1.1) rotate3d(0,0,1,-3deg)}to{transform:scale3d(1,1,1)}}",
    wobble: "{from{transform:translate3d(0,0,0)}15%{transform:translate3d(-25%,0,0) rotate3d(0,0,1,-5deg)}30%{transform:translate3d(20%,0,0) rotate3d(0,0,1,3deg)}45%{transform:translate3d(-15%,0,0) rotate3d(0,0,1,-3deg)}60%{transform:translate3d(10%,0,0) rotate3d(0,0,1,2deg)}75%{transform:translate3d(-5%,0,0) rotate3d(0,0,1,-1deg)}to{transform:translate3d(0,0,0)}}",
    jello: "{from,11.1%,to{transform:translate3d(0,0,0)}22.2%{transform:skewX(-12.5deg) skewY(-12.5deg)}33.3%{transform:skewX(6.25deg) skewY(6.25deg)}44.4%{transform:skewX(-3.125deg)skewY(-3.125deg)}55.5%{transform:skewX(1.5625deg) skewY(1.5625deg)}66.6%{transform:skewX(-0.78125deg) skewY(-0.78125deg)}77.7%{transform:skewX(0.390625deg) skewY(0.390625deg)}88.8%{transform:skewX(-0.1953125deg) skewY(-0.1953125deg)}}",
    "heart-beat": "{0%{transform:scale(1)}14%{transform:scale(1.3)}28%{transform:scale(1)}42%{transform:scale(1.3)}70%{transform:scale(1)}}",
    hinge: "{0%{transform-origin:top left;animation-timing-function:ease-in-out}20%,60%{transform:rotate3d(0,0,1,80deg);transform-origin:top left;animation-timing-function:ease-in-out}40%,80%{transform:rotate3d(0,0,1,60deg);transform-origin:top left;animation-timing-function:ease-in-out}to{transform:translate3d(0,700px,0);opacity:0}}",
    "jack-in-the-box": "{from{opacity:0;transform-origin:center bottom;transform:scale(0.1) rotate(30deg)}50%{transform:rotate(-10deg)}70%{transform:rotate(3deg)}to{transform:scale(1)}}",
    "light-speed-in-left": "{from{opacity:0;transform:translate3d(-100%,0,0) skewX(-30deg)}60%{opacity:1;transform:skewX(20deg)}80%{transform:skewX(-5deg)}to{transform:translate3d(0,0,0)}}",
    "light-speed-in-right": "{from{opacity:0;transform:translate3d(100%,0,0) skewX(-30deg)}60%{opacity:1;transform:skewX(20deg)}80%{transform:skewX(-5deg)}to{transform:translate3d(0,0,0)}}",
    "light-speed-out-left": "{from{opacity:1}to{opacity:0;transform:translate3d(-100%,0,0) skewX(30deg)}}",
    "light-speed-out-right": "{from{opacity:1}to{opacity:0;transform:translate3d(100%,0,0) skewX(30deg)}}",
    flip: "{from{transform:perspective(400px) scale3d(1,1,1) translate3d(0,0,0) rotate3d(0,1,0,-360deg);animation-timing-function:ease-out}40%{transform:perspective(400px) scale3d(1,1,1) translate3d(0,0,150px) rotate3d(0,1,0,-190deg);animation-timing-function:ease-out}50%{transform:perspective(400px) scale3d(1,1,1) translate3d(0,0,150px) rotate3d(0,1,0,-170deg);animation-timing-function:ease-in}80%{transform:perspective(400px) scale3d(0.95,0.95,0.95) translate3d(0,0,0) rotate3d(0,1,0,0deg);animation-timing-function:ease-in}to{transform:perspective(400px) scale3d(1,1,1) translate3d(0,0,0) rotate3d(0,1,0,0deg);animation-timing-function:ease-in}}",
    "flip-in-x": "{from{transform:perspective(400px) rotate3d(1,0,0,90deg);animation-timing-function:ease-in;opacity:0}40%{transform:perspective(400px) rotate3d(1,0,0,-20deg);animation-timing-function:ease-in}60%{transform:perspective(400px) rotate3d(1,0,0,10deg);opacity:1}80%{transform:perspective(400px) rotate3d(1,0,0,-5deg)}to{transform:perspective(400px)}}",
    "flip-in-y": "{from{transform:perspective(400px) rotate3d(0,1,0,90deg);animation-timing-function:ease-in;opacity:0}40%{transform:perspective(400px) rotate3d(0,1,0,-20deg);animation-timing-function:ease-in}60%{transform:perspective(400px) rotate3d(0,1,0,10deg);opacity:1}80%{transform:perspective(400px) rotate3d(0,1,0,-5deg)}to{transform:perspective(400px)}}",
    "flip-out-x": "{from{transform:perspective(400px)}30%{transform:perspective(400px) rotate3d(1,0,0,-20deg);opacity:1}to{transform:perspective(400px) rotate3d(1,0,0,90deg);opacity:0}}",
    "flip-out-y": "{from{transform:perspective(400px)}30%{transform:perspective(400px) rotate3d(0,1,0,-15deg);opacity:1}to{transform:perspective(400px) rotate3d(0,1,0,90deg);opacity:0}}",
    "rotate-in": "{from{transform-origin:center;transform:rotate3d(0,0,1,-200deg);opacity:0}to{transform-origin:center;transform:translate3d(0,0,0);opacity:1}}",
    "rotate-in-down-left": "{from{transform-origin:left bottom;transform:rotate3d(0,0,1,-45deg);opacity:0}to{transform-origin:left bottom;transform:translate3d(0,0,0);opacity:1}}",
    "rotate-in-down-right": "{from{transform-origin:right bottom;transform:rotate3d(0,0,1,45deg);opacity:0}to{transform-origin:right bottom;transform:translate3d(0,0,0);opacity:1}}",
    "rotate-in-up-left": "{from{transform-origin:left top;transform:rotate3d(0,0,1,45deg);opacity:0}to{transform-origin:left top;transform:translate3d(0,0,0);opacity:1}}",
    "rotate-in-up-right": "{from{transform-origin:right bottom;transform:rotate3d(0,0,1,-90deg);opacity:0}to{transform-origin:right bottom;transform:translate3d(0,0,0);opacity:1}}",
    "rotate-out": "{from{transform-origin:center;opacity:1}to{transform-origin:center;transform:rotate3d(0,0,1,200deg);opacity:0}}",
    "rotate-out-down-left": "{from{transform-origin:left bottom;opacity:1}to{transform-origin:left bottom;transform:rotate3d(0,0,1,45deg);opacity:0}}",
    "rotate-out-down-right": "{from{transform-origin:right bottom;opacity:1}to{transform-origin:right bottom;transform:rotate3d(0,0,1,-45deg);opacity:0}}",
    "rotate-out-up-left": "{from{transform-origin:left bottom;opacity:1}to{transform-origin:left bottom;transform:rotate3d(0,0,1,-45deg);opacity:0}}",
    "rotate-out-up-right": "{from{transform-origin:right bottom;opacity:1}to{transform-origin:left bottom;transform:rotate3d(0,0,1,90deg);opacity:0}}",
    "roll-in": "{from{opacity:0;transform:translate3d(-100%,0,0) rotate3d(0,0,1,-120deg)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "roll-out": "{from{opacity:1}to{opacity:0;transform:translate3d(100%,0,0) rotate3d(0,0,1,120deg)}}",
    "zoom-in": "{from{opacity:0;transform:scale3d(0.3,0.3,0.3)}50%{opacity:1}}",
    "zoom-in-down": "{from{opacity:0;transform:scale3d(0.1,0.1,0.1) translate3d(0,-1000px,0);animation-timing-function:cubic-bezier(0.55,0.055,0.675,0.19)}60%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(0,60px,0);animation-timing-function:cubic-bezier(0.175,0.885,0.32,1)}}",
    "zoom-in-left": "{from{opacity:0;transform:scale3d(0.1,0.1,0.1) translate3d(-1000px,0,0);animation-timing-function:cubic-bezier(0.55,0.055,0.675,0.19)}60%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(10px,0,0);animation-timing-function:cubic-bezier(0.175,0.885,0.32,1)}}",
    "zoom-in-right": "{from{opacity:0;transform:scale3d(0.1,0.1,0.1) translate3d(1000px,0,0);animation-timing-function:cubic-bezier(0.55,0.055,0.675,0.19)}60%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(-10px,0,0);animation-timing-function:cubic-bezier(0.175,0.885,0.32,1)}}",
    "zoom-in-up": "{from{opacity:0;transform:scale3d(0.1,0.1,0.1) translate3d(0,1000px,0);animation-timing-function:cubic-bezier(0.55,0.055,0.675,0.19)}60%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(0,-60px,0);animation-timing-function:cubic-bezier(0.175,0.885,0.32,1)}}",
    "zoom-out": "{from{opacity:1}50%{opacity:0;transform:scale3d(0.3,0.3,0.3)}to{opacity:0}}",
    "zoom-out-down": "{40%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(0,-60px,0);animation-timing-function:cubic-bezier(0.55,0.055,0.675,0.19)}to{opacity:0;transform:scale3d(0.1,0.1,0.1) translate3d(0,2000px,0);transform-origin:center bottom;animation-timing-function:cubic-bezier(0.175,0.885,0.32,1)}}",
    "zoom-out-left": "{40%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(42px,0,0)}to{opacity:0;transform:scale(0.1) translate3d(-2000px,0,0);transform-origin:left center}}",
    "zoom-out-right": "{40%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(-42px,0,0)}to{opacity:0;transform:scale(0.1) translate3d(2000px,0,0);transform-origin:right center}}",
    "zoom-out-up": "{40%{opacity:1;transform:scale3d(0.475,0.475,0.475) translate3d(0,60px,0);animation-timing-function:cubic-bezier(0.55,0.055,0.675,0.19)}to{opacity:0;transform:scale3d(0.1,0.1,0.1) translate3d(0,-2000px,0);transform-origin:center bottom;animation-timing-function:cubic-bezier(0.175,0.885,0.32,1)}}",
    "bounce-in": "{from,20%,40%,60%,80%,to{animation-timing-function:ease-in-out}0%{opacity:0;transform:scale3d(0.3,0.3,0.3)}20%{transform:scale3d(1.1,1.1,1.1)}40%{transform:scale3d(0.9,0.9,0.9)}60%{transform:scale3d(1.03,1.03,1.03);opacity:1}80%{transform:scale3d(0.97,0.97,0.97)}to{opacity:1;transform:scale3d(1,1,1)}}",
    "bounce-in-down": "{from,60%,75%,90%,to{animation-timing-function:cubic-bezier(0.215,0.61,0.355,1)}0%{opacity:0;transform:translate3d(0,-3000px,0)}60%{opacity:1;transform:translate3d(0,25px,0)}75%{transform:translate3d(0,-10px,0)}90%{transform:translate3d(0,5px,0)}to{transform:translate3d(0,0,0)}}",
    "bounce-in-left": "{from,60%,75%,90%,to{animation-timing-function:cubic-bezier(0.215,0.61,0.355,1)}0%{opacity:0;transform:translate3d(-3000px,0,0)}60%{opacity:1;transform:translate3d(25px,0,0)}75%{transform:translate3d(-10px,0,0)}90%{transform:translate3d(5px,0,0)}to{transform:translate3d(0,0,0)}}",
    "bounce-in-right": "{from,60%,75%,90%,to{animation-timing-function:cubic-bezier(0.215,0.61,0.355,1)}0%{opacity:0;transform:translate3d(3000px,0,0)}60%{opacity:1;transform:translate3d(-25px,0,0)}75%{transform:translate3d(10px,0,0)}90%{transform:translate3d(-5px,0,0)}to{transform:translate3d(0,0,0)}}",
    "bounce-in-up": "{from,60%,75%,90%,to{animation-timing-function:cubic-bezier(0.215,0.61,0.355,1)}0%{opacity:0;transform:translate3d(0,3000px,0)}60%{opacity:1;transform:translate3d(0,-20px,0)}75%{transform:translate3d(0,10px,0)}90%{transform:translate3d(0,-5px,0)}to{transform:translate3d(0,0,0)}}",
    "bounce-out": "{20%{transform:scale3d(0.9,0.9,0.9)}50%,55%{opacity:1;transform:scale3d(1.1,1.1,1.1)}to{opacity:0;transform:scale3d(0.3,0.3,0.3)}}",
    "bounce-out-down": "{20%{transform:translate3d(0,10px,0)}40%,45%{opacity:1;transform:translate3d(0,-20px,0)}to{opacity:0;transform:translate3d(0,2000px,0)}}",
    "bounce-out-left": "{20%{opacity:1;transform:translate3d(20px,0,0)}to{opacity:0;transform:translate3d(-2000px,0,0)}}",
    "bounce-out-right": "{20%{opacity:1;transform:translate3d(-20px,0,0)}to{opacity:0;transform:translate3d(2000px,0,0)}}",
    "bounce-out-up": "{20%{transform:translate3d(0,-10px,0)}40%,45%{opacity:1;transform:translate3d(0,20px,0)}to{opacity:0;transform:translate3d(0,-2000px,0)}}",
    "slide-in-down": "{from{transform:translate3d(0,-100%,0);visibility:visible}to{transform:translate3d(0,0,0)}}",
    "slide-in-left": "{from{transform:translate3d(-100%,0,0);visibility:visible}to{transform:translate3d(0,0,0)}}",
    "slide-in-right": "{from{transform:translate3d(100%,0,0);visibility:visible}to{transform:translate3d(0,0,0)}}",
    "slide-in-up": "{from{transform:translate3d(0,100%,0);visibility:visible}to{transform:translate3d(0,0,0)}}",
    "slide-out-down": "{from{transform:translate3d(0,0,0)}to{visibility:hidden;transform:translate3d(0,100%,0)}}",
    "slide-out-left": "{from{transform:translate3d(0,0,0)}to{visibility:hidden;transform:translate3d(-100%,0,0)}}",
    "slide-out-right": "{from{transform:translate3d(0,0,0)}to{visibility:hidden;transform:translate3d(100%,0,0)}}",
    "slide-out-up": "{from{transform:translate3d(0,0,0)}to{visibility:hidden;transform:translate3d(0,-100%,0)}}",
    "fade-in": "{from{opacity:0}to{opacity:1}}",
    "fade-in-down": "{from{opacity:0;transform:translate3d(0,-100%,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-down-big": "{from{opacity:0;transform:translate3d(0,-2000px,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-left": "{from{opacity:0;transform:translate3d(-100%,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-left-big": "{from{opacity:0;transform:translate3d(-2000px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-right": "{from{opacity:0;transform:translate3d(100%,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-right-big": "{from{opacity:0;transform:translate3d(2000px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-up": "{from{opacity:0;transform:translate3d(0,100%,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-up-big": "{from{opacity:0;transform:translate3d(0,2000px,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-top-left": "{from{opacity:0;transform:translate3d(-100%,-100%,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-top-right": "{from{opacity:0;transform:translate3d(100%,-100%,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-bottom-left": "{from{opacity:0;transform:translate3d(-100%,100%,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-in-bottom-right": "{from{opacity:0;transform:translate3d(100%,100%,0)}to{opacity:1;transform:translate3d(0,0,0)}}",
    "fade-out": "{from{opacity:1}to{opacity:0}}",
    "fade-out-down": "{from{opacity:1}to{opacity:0;transform:translate3d(0,100%,0)}}",
    "fade-out-down-big": "{from{opacity:1}to{opacity:0;transform:translate3d(0,2000px,0)}}",
    "fade-out-left": "{from{opacity:1}to{opacity:0;transform:translate3d(-100%,0,0)}}",
    "fade-out-left-big": "{from{opacity:1}to{opacity:0;transform:translate3d(-2000px,0,0)}}",
    "fade-out-right": "{from{opacity:1}to{opacity:0;transform:translate3d(100%,0,0)}}",
    "fade-out-right-big": "{from{opacity:1}to{opacity:0;transform:translate3d(2000px,0,0)}}",
    "fade-out-up": "{from{opacity:1}to{opacity:0;transform:translate3d(0,-100%,0)}}",
    "fade-out-up-big": "{from{opacity:1}to{opacity:0;transform:translate3d(0,-2000px,0)}}",
    "fade-out-top-left": "{from{opacity:1;transform:translate3d(0,0,0)}to{opacity:0;transform:translate3d(-100%,-100%,0)}}",
    "fade-out-top-right": "{from{opacity:1;transform:translate3d(0,0,0)}to{opacity:0;transform:translate3d(100%,-100%,0)}}",
    "fade-out-bottom-left": "{from{opacity:1;transform:translate3d(0,0,0)}to{opacity:0;transform:translate3d(-100%,100%,0)}}",
    "fade-out-bottom-right": "{from{opacity:1;transform:translate3d(0,0,0)}to{opacity:0;transform:translate3d(100%,100%,0)}}",
    "back-in-up": "{0%{opacity:0.7;transform:translateY(1200px) scale(0.7)}80%{opacity:0.7;transform:translateY(0px) scale(0.7)}100%{opacity:1;transform:scale(1)}}",
    "back-in-down": "{0%{opacity:0.7;transform:translateY(-1200px) scale(0.7)}80%{opacity:0.7;transform:translateY(0px) scale(0.7)}100%{opacity:1;transform:scale(1)}}",
    "back-in-right": "{0%{opacity:0.7;transform:translateX(2000px) scale(0.7)}80%{opacity:0.7;transform:translateY(0px) scale(0.7)}100%{opacity:1;transform:scale(1)}}",
    "back-in-left": "{0%{opacity:0.7;transform:translateX(-2000px) scale(0.7)}80%{opacity:0.7;transform:translateX(0px) scale(0.7)}100%{opacity:1;transform:scale(1)}}",
    "back-out-up": "{0%{opacity:1;transform:scale(1)}80%{opacity:0.7;transform:translateY(0px) scale(0.7)}100%{opacity:0.7;transform:translateY(-700px) scale(0.7)}}",
    "back-out-down": "{0%{opacity:1;transform:scale(1)}80%{opacity:0.7;transform:translateY(0px) scale(0.7)}100%{opacity:0.7;transform:translateY(700px) scale(0.7)}}",
    "back-out-right": "{0%{opacity:1;transform:scale(1)}80%{opacity:0.7;transform:translateY(0px) scale(0.7)}100%{opacity:0.7;transform:translateX(2000px) scale(0.7)}}",
    "back-out-left": "{0%{opacity:1;transform:scale(1)}80%{opacity:0.7;transform:translateX(-2000px) scale(0.7)}100%{opacity:0.7;transform:translateY(-700px) scale(0.7)}}"
  },
  durations: {
    pulse: "2s",
    "heart-beat": "1.3s",
    "bounce-in": "0.75s",
    "bounce-out": "0.75s",
    "flip-out-x": "0.75s",
    "flip-out-y": "0.75s",
    hinge: "2s"
  },
  timingFns: {
    pulse: "cubic-bezier(0.4,0,.6,1)",
    ping: "cubic-bezier(0,0,.2,1)",
    "head-shake": "ease-in-out",
    "heart-beat": "ease-in-out",
    "pulse-alt": "ease-in-out",
    "light-speed-in-left": "ease-out",
    "light-speed-in-right": "ease-out",
    "light-speed-out-left": "ease-in",
    "light-speed-out-right": "ease-in"
  },
  properties: {
    "bounce-alt": { "transform-origin": "center bottom" },
    jello: { "transform-origin": "center" },
    swing: { "transform-origin": "top center" },
    flip: { "backface-visibility": "visible" },
    "flip-in-x": { "backface-visibility": "visible !important" },
    "flip-in-y": { "backface-visibility": "visible !important" },
    "flip-out-x": { "backface-visibility": "visible !important" },
    "flip-out-y": { "backface-visibility": "visible !important" },
    "rotate-in": { "transform-origin": "center" },
    "rotate-in-down-left": { "transform-origin": "left bottom" },
    "rotate-in-down-right": { "transform-origin": "right bottom" },
    "rotate-in-up-left": { "transform-origin": "left bottom" },
    "rotate-in-up-right": { "transform-origin": "right bottom" },
    "rotate-out": { "transform-origin": "center" },
    "rotate-out-down-left": { "transform-origin": "left bottom" },
    "rotate-out-down-right": { "transform-origin": "right bottom" },
    "rotate-out-up-left": { "transform-origin": "left bottom" },
    "rotate-out-up-right": { "transform-origin": "right bottom" },
    hinge: { "transform-origin": "top left" },
    "zoom-out-down": { "transform-origin": "center bottom" },
    "zoom-out-left": { "transform-origin": "left center" },
    "zoom-out-right": { "transform-origin": "right center" },
    "zoom-out-up": { "transform-origin": "center bottom" }
  },
  counts: {
    spin: "infinite",
    ping: "infinite",
    pulse: "infinite",
    "pulse-alt": "infinite",
    bounce: "infinite",
    "bounce-alt": "infinite"
  },
  category: {
    pulse: "Attention Seekers",
    bounce: "Attention Seekers",
    spin: "Attention Seekers",
    ping: "Attention Seekers",
    "bounce-alt": "Attention Seekers",
    flash: "Attention Seekers",
    "pulse-alt": "Attention Seekers",
    "rubber-band": "Attention Seekers",
    "shake-x": "Attention Seekers",
    "shake-y": "Attention Seekers",
    "head-shake": "Attention Seekers",
    swing: "Attention Seekers",
    tada: "Attention Seekers",
    wobble: "Attention Seekers",
    jello: "Attention Seekers",
    "heart-beat": "Attention Seekers",
    hinge: "Specials",
    "jack-in-the-box": "Specials",
    "light-speed-in-left": "Lightspeed",
    "light-speed-in-right": "Lightspeed",
    "light-speed-out-left": "Lightspeed",
    "light-speed-out-right": "Lightspeed",
    flip: "Flippers",
    "flip-in-x": "Flippers",
    "flip-in-y": "Flippers",
    "flip-out-x": "Flippers",
    "flip-out-y": "Flippers",
    "rotate-in": "Rotating Entrances",
    "rotate-in-down-left": "Rotating Entrances",
    "rotate-in-down-right": "Rotating Entrances",
    "rotate-in-up-left": "Rotating Entrances",
    "rotate-in-up-right": "Rotating Entrances",
    "rotate-out": "Rotating Exits",
    "rotate-out-down-left": "Rotating Exits",
    "rotate-out-down-right": "Rotating Exits",
    "rotate-out-up-left": "Rotating Exits",
    "rotate-out-up-right": "Rotating Exits",
    "roll-in": "Specials",
    "roll-out": "Specials",
    "zoom-in": "Zooming Entrances",
    "zoom-in-down": "Zooming Entrances",
    "zoom-in-left": "Zooming Entrances",
    "zoom-in-right": "Zooming Entrances",
    "zoom-in-up": "Zooming Entrances",
    "zoom-out": "Zooming Exits",
    "zoom-out-down": "Zooming Exits",
    "zoom-out-left": "Zooming Exits",
    "zoom-out-right": "Zooming Exits",
    "zoom-out-up": "Zooming Exits",
    "bounce-in": "Bouncing Entrances",
    "bounce-in-down": "Bouncing Entrances",
    "bounce-in-left": "Bouncing Entrances",
    "bounce-in-right": "Bouncing Entrances",
    "bounce-in-up": "Bouncing Entrances",
    "bounce-out": "Bouncing Exits",
    "bounce-out-down": "Bouncing Exits",
    "bounce-out-left": "Bouncing Exits",
    "bounce-out-right": "Bouncing Exits",
    "bounce-out-up": "Bouncing Exits",
    "slide-in-down": "Sliding Entrances",
    "slide-in-left": "Sliding Entrances",
    "slide-in-right": "Sliding Entrances",
    "slide-in-up": "Sliding Entrances",
    "slide-out-down": "Sliding Exits",
    "slide-out-left": "Sliding Exits",
    "slide-out-right": "Sliding Exits",
    "slide-out-up": "Sliding Exits",
    "fade-in": "Fading Entrances",
    "fade-in-down": "Fading Entrances",
    "fade-in-down-big": "Fading Entrances",
    "fade-in-left": "Fading Entrances",
    "fade-in-left-big": "Fading Entrances",
    "fade-in-right": "Fading Entrances",
    "fade-in-right-big": "Fading Entrances",
    "fade-in-up": "Fading Entrances",
    "fade-in-up-big": "Fading Entrances",
    "fade-in-top-left": "Fading Entrances",
    "fade-in-top-right": "Fading Entrances",
    "fade-in-bottom-left": "Fading Entrances",
    "fade-in-bottom-right": "Fading Entrances",
    "fade-out": "Fading Exits",
    "fade-out-down": "Fading Exits",
    "fade-out-down-big": "Fading Exits",
    "fade-out-left": "Fading Exits",
    "fade-out-left-big": "Fading Exits",
    "fade-out-right": "Fading Exits",
    "fade-out-right-big": "Fading Exits",
    "fade-out-up": "Fading Exits",
    "fade-out-up-big": "Fading Exits",
    "fade-out-top-left": "Fading Exits",
    "fade-out-top-right": "Fading Exits",
    "fade-out-bottom-left": "Fading Exits",
    "fade-out-bottom-right": "Fading Exits",
    "back-in-up": "Back Entrances",
    "back-in-down": "Back Entrances",
    "back-in-right": "Back Entrances",
    "back-in-left": "Back Entrances",
    "back-out-up": "Back Exits",
    "back-out-down": "Back Exits",
    "back-out-right": "Back Exits",
    "back-out-left": "Back Exits"
  }
};
var aria = {
  busy: 'busy="true"',
  checked: 'checked="true"',
  disabled: 'disabled="true"',
  expanded: 'expanded="true"',
  hidden: 'hidden="true"',
  pressed: 'pressed="true"',
  readonly: 'readonly="true"',
  required: 'required="true"',
  selected: 'selected="true"'
};
var blur = {
  DEFAULT: "8px",
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  "2xl": "40px",
  "3xl": "64px"
};
var font = {
  sans: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    '"Segoe UI"',
    "Roboto",
    '"Helvetica Neue"',
    "Arial",
    '"Noto Sans"',
    "sans-serif",
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
    '"Noto Color Emoji"'
  ].join(","),
  serif: [
    "ui-serif",
    "Georgia",
    "Cambria",
    '"Times New Roman"',
    "Times",
    "serif"
  ].join(","),
  mono: [
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Monaco",
    "Consolas",
    '"Liberation Mono"',
    '"Courier New"',
    "monospace"
  ].join(",")
};
var text = {
  xs: {
    fontSize: "0.75rem",
    lineHeight: "1rem"
  },
  sm: {
    fontSize: "0.875rem",
    lineHeight: "1.25rem"
  },
  base: {
    fontSize: "1rem",
    lineHeight: "1.5rem"
  },
  lg: {
    fontSize: "1.125rem",
    lineHeight: "1.75rem"
  },
  xl: {
    fontSize: "1.25rem",
    lineHeight: "1.75rem"
  },
  "2xl": {
    fontSize: "1.5rem",
    lineHeight: "2rem"
  },
  "3xl": {
    fontSize: "1.875rem",
    lineHeight: "2.25rem"
  },
  "4xl": {
    fontSize: "2.25rem",
    lineHeight: "2.5rem"
  },
  "5xl": {
    fontSize: "3rem",
    lineHeight: "1"
  },
  "6xl": {
    fontSize: "3.75rem",
    lineHeight: "1"
  },
  "7xl": {
    fontSize: "4.5rem",
    lineHeight: "1"
  },
  "8xl": {
    fontSize: "6rem",
    lineHeight: "1"
  },
  "9xl": {
    fontSize: "8rem",
    lineHeight: "1"
  }
};
var fontWeight = {
  thin: "100",
  extralight: "200",
  light: "300",
  normal: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
  black: "900"
};
var tracking = {
  tighter: "-0.05em",
  tight: "-0.025em",
  normal: "0em",
  wide: "0.025em",
  wider: "0.05em",
  widest: "0.1em"
};
var leading = {
  none: "1",
  tight: "1.25",
  snug: "1.375",
  normal: "1.5",
  relaxed: "1.625",
  loose: "2"
};
var textStrokeWidth = {
  DEFAULT: "1.5rem",
  none: "0",
  sm: "thin",
  md: "medium",
  lg: "thick"
};
var media = {
  portrait: "(orientation: portrait)",
  landscape: "(orientation: landscape)",
  os_dark: "(prefers-color-scheme: dark)",
  os_light: "(prefers-color-scheme: light)",
  motion_ok: "(prefers-reduced-motion: no-preference)",
  motion_not_ok: "(prefers-reduced-motion: reduce)",
  high_contrast: "(prefers-contrast: high)",
  low_contrast: "(prefers-contrast: low)",
  opacity_ok: "(prefers-reduced-transparency: no-preference)",
  opacity_not_ok: "(prefers-reduced-transparency: reduce)",
  use_data_ok: "(prefers-reduced-data: no-preference)",
  use_data_not_ok: "(prefers-reduced-data: reduce)",
  touch: "(hover: none) and (pointer: coarse)",
  stylus: "(hover: none) and (pointer: fine)",
  pointer: "(hover) and (pointer: coarse)",
  mouse: "(hover) and (pointer: fine)",
  hd_color: "(dynamic-range: high)"
};
var spacing = {
  DEFAULT: "0.25rem",
  xs: "0.75rem",
  sm: "0.875rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
  "6xl": "3.75rem",
  "7xl": "4.5rem",
  "8xl": "6rem",
  "9xl": "8rem"
};
var radius = {
  DEFAULT: "0.25rem",
  none: "0",
  xs: "0.125rem",
  sm: "0.25rem",
  md: "0.375rem",
  lg: "0.5rem",
  xl: "0.75rem",
  "2xl": "1rem",
  "3xl": "1.5rem",
  "4xl": "2rem"
};
var shadow = {
  DEFAULT: [`0 1px 3px 0 rgb(0 0 0 / 0.1)`, `0 1px 2px -1px rgb(0 0 0 / 0.1)`],
  "2xs": `0 1px rgb(0 0 0 / 0.05)`,
  xs: `0 1px 2px 0 rgb(0 0 0 / 0.05)`,
  sm: [`0 1px 3px 0 rgb(0 0 0 / 0.1)`, `0 1px 2px -1px rgb(0 0 0 / 0.1)`],
  md: [`0 4px 6px -1px rgb(0 0 0 / 0.1)`, `0 2px 4px -2px rgb(0 0 0 / 0.1)`],
  lg: [`0 10px 15px -3px rgb(0 0 0 / 0.1)`, `0 4px 6px -4px rgb(0 0 0 / 0.1)`],
  xl: [`0 20px 25px -5px rgb(0 0 0 / 0.1)`, `0 8px 10px -6px rgb(0 0 0 / 0.1)`],
  "2xl": `0 25px 50px -12px rgb(0 0 0 / 0.25)`,
  none: "0 0 rgb(0 0 0 / 0)",
  inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)"
};
var insetShadow = {
  "2xs": "inset 0 1px rgb(0 0 0 / 0.05)",
  xs: "inset 0 1px 1px rgb(0 0 0 / 0.05)",
  sm: "inset 0 2px 4px rgb(0 0 0 / 0.05)",
  none: "0 0 rgb(0 0 0 / 0)"
};
var dropShadow = {
  DEFAULT: ["0 1px 2px rgb(0 0 0 / 0.1)", "0 1px 1px rgb(0 0 0 / 0.06)"],
  xs: "0 1px 1px rgb(0 0 0 / 0.05)",
  sm: "0 1px 2px rgb(0 0 0 / 0.15)",
  md: "0 3px 3px rgb(0 0 0 / 0.12)",
  lg: "0 4px 4px rgb(0 0 0 / 0.15)",
  xl: "0 9px 7px rgb(0 0 0 / 0.1)",
  "2xl": "0 25px 25px rgb(0 0 0 / 0.15)"
};
var textShadow = {
  none: "0 0 rgb(0 0 0 / 0)",
  "2xs": "0 1px 0 rgb(0 0 0 / 0.15)",
  xs: "0 1px 1px rgb(0 0 0 / 0.2)",
  sm: [
    "0 1px 0 rgb(0 0 0 / 0.075)",
    "0 1px 1px rgb(0 0 0 / 0.075)",
    "0 2px 2px rgb(0 0 0 / 0.075)"
  ],
  md: [
    "0 1px 1px rgb(0 0 0 / 0.1)",
    "0 1px 2px rgb(0 0 0 / 0.1)",
    "0 2px 4px rgb(0 0 0 / 0.1)"
  ],
  lg: [
    "0 1px 2px rgb(0 0 0 / 0.1)",
    "0 3px 2px rgb(0 0 0 / 0.1)",
    "0 4px 8px rgb(0 0 0 / 0.1)"
  ]
};
var perspective = {
  dramatic: "100px",
  near: "300px",
  normal: "500px",
  midrange: "800px",
  distant: "1200px"
};
var defaults = {
  transition: {
    duration: "150ms",
    timingFunction: "cubic-bezier(0.4, 0, 0.2, 1)"
  },
  font: {
    family: "var(--font-sans)",
    featureSettings: "var(--font-sans--font-feature-settings)",
    variationSettings: "var(--font-sans--font-variation-settings)"
  },
  monoFont: {
    family: "var(--font-mono)",
    featureSettings: "var(--font-mono--font-feature-settings)",
    variationSettings: "var(--font-mono--font-variation-settings)"
  }
};
var container2 = {
  "3xs": "16rem",
  "2xs": "18rem",
  xs: "20rem",
  sm: "24rem",
  md: "28rem",
  lg: "32rem",
  xl: "36rem",
  "2xl": "42rem",
  "3xl": "48rem",
  "4xl": "56rem",
  "5xl": "64rem",
  "6xl": "72rem",
  "7xl": "80rem",
  prose: "65ch"
};
var breakpoint = {
  sm: "40rem",
  md: "48rem",
  lg: "64rem",
  xl: "80rem",
  "2xl": "96rem"
};
var verticalBreakpoint = { ...breakpoint };
var supports = { grid: "(display: grid)" };
var ease = {
  linear: "linear",
  in: "cubic-bezier(0.4, 0, 1, 1)",
  out: "cubic-bezier(0, 0, 0.2, 1)",
  "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
  DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)"
};
var property = {
  none: "none",
  all: "all",
  colors: [
    "color",
    "background-color",
    "border-color",
    "text-decoration-color",
    "fill",
    "stroke",
    "--un-gradient-from",
    "--un-gradient-via",
    "--un-gradient-to"
  ].join(","),
  opacity: "opacity",
  shadow: "box-shadow",
  transform: [
    "transform",
    "translate",
    "scale",
    "rotate"
  ].join(","),
  get DEFAULT() {
    return [
      this.colors,
      this.opacity,
      this.shadow,
      this.transform,
      "filter",
      "-webkit-backdrop-filter",
      "backdrop-filter"
    ].join(",");
  }
};
var theme = {
  font,
  colors,
  spacing,
  breakpoint,
  verticalBreakpoint,
  text,
  fontWeight,
  tracking,
  leading,
  textStrokeWidth,
  radius,
  shadow,
  insetShadow,
  dropShadow,
  textShadow,
  ease,
  animation,
  blur,
  perspective,
  property,
  default: defaults,
  container: container2,
  aria,
  media,
  supports
};

// node_modules/@unocss/preset-wind4/dist/variants.mjs
var variantAria = {
  name: "aria",
  match(matcher, ctx) {
    const variant = variantGetParameter("aria-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      const aria = h.bracket(match, ctx.theme) ?? ctx.theme.aria?.[match] ?? "";
      if (aria)
        return {
          matcher: rest,
          selector: (s) => `${s}[aria-${aria}]`
        };
    }
  },
  multiPass: true,
  autocomplete: "aria-$aria"
};
function taggedAria(tagName) {
  return {
    name: `${tagName}-aria`,
    match(matcher, ctx) {
      const variant = variantGetParameter(`${tagName}-aria-`, matcher, ctx.generator.config.separators);
      if (variant) {
        const [match, rest, label] = variant;
        const ariaAttribute = h.bracket(match, ctx.theme) ?? ctx.theme.aria?.[match] ?? "";
        if (ariaAttribute) {
          const tagSelectorMap = {
            group: `&:is(:where(.group${label ? `\\/${label}` : ""})[aria-${ariaAttribute}] *)`,
            peer: `&:is(:where(.peer${label ? `\\/${label}` : ""})[aria-${ariaAttribute}] ~ *)`,
            previous: `:where(*[aria-${ariaAttribute}] + &)`,
            parent: `:where(*[aria-${ariaAttribute}] > &)`,
            has: `&:has(*[aria-${ariaAttribute}])`,
            in: `:where(*[aria-${ariaAttribute}]) &`
          };
          return {
            matcher: rest,
            handle: (input, next) => next({
              ...input,
              parent: `${input.parent ? `${input.parent} $$ ` : ""}${input.selector}`,
              selector: tagSelectorMap[tagName]
            })
          };
        }
      }
    },
    multiPass: true
  };
}
var variantTaggedAriaAttributes = [
  taggedAria("group"),
  taggedAria("peer"),
  taggedAria("parent"),
  taggedAria("previous"),
  taggedAria("has"),
  taggedAria("in")
];
function variantBreakpoints2() {
  return variantBreakpoints("breakpoint");
}
var variantChildren = [variantMatcher("*", (input) => ({ selector: `${input.selector} > *` }), { order: -1 }), variantMatcher("**", (input) => ({ selector: `${input.selector} *` }), { order: -1 })];
function scopeMatcher(name, combinator) {
  return {
    name: `combinator:${name}`,
    match(matcher, ctx) {
      if (!matcher.startsWith(name))
        return;
      const separators = ctx.generator.config.separators;
      let body = variantGetBracket(`${name}-`, matcher, separators);
      if (!body) {
        for (const separator of separators)
          if (matcher.startsWith(`${name}${separator}`)) {
            body = ["", matcher.slice(name.length + separator.length)];
            break;
          }
        if (!body)
          return;
      }
      let bracketValue = h.bracket(body[0], ctx.theme) ?? "";
      if (bracketValue === "")
        bracketValue = "*";
      return {
        matcher: body[1],
        selector: (s) => `${s}${combinator}${bracketValue}`
      };
    },
    multiPass: true
  };
}
var variantCombinators = [
  scopeMatcher("all", " "),
  scopeMatcher("children", ">"),
  scopeMatcher("next", "+"),
  scopeMatcher("sibling", "+"),
  scopeMatcher("siblings", "~")
];
var variantSvgCombinators = [variantMatcher("svg", (input) => ({ selector: `${input.selector} svg` }))];
var variantContainerQuery = {
  name: "@",
  match(matcher, ctx) {
    if (matcher.startsWith("@container"))
      return;
    const variant = variantGetParameter("@", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest, label] = variant;
      const unbracket = h.bracket(match, ctx.theme);
      let container;
      if (unbracket)
        container = h.numberWithUnit(unbracket);
      else
        container = ctx.theme.container?.[match] ?? "";
      if (container) {
        let order = 1000 + Object.keys(ctx.theme.container ?? {}).indexOf(match);
        if (label)
          order += 1000;
        return {
          matcher: rest,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}@container${label ? ` ${label} ` : " "}(min-width: ${container})`,
            parentOrder: order
          })
        };
      }
    }
  },
  multiPass: true
};
function variantColorsMediaOrClass(options = {}) {
  if (options?.dark === "class" || typeof options.dark === "object") {
    const { dark = ".dark", light = ".light" } = typeof options.dark === "string" ? {} : options.dark;
    return [variantMatcher("dark", (input) => ({ prefix: `${dark} $$ ${input.prefix}` })), variantMatcher("light", (input) => ({ prefix: `${light} $$ ${input.prefix}` }))];
  }
  return [variantParentMatcher("dark", "@media (prefers-color-scheme: dark)"), variantParentMatcher("light", "@media (prefers-color-scheme: light)")];
}
var variantColorsScheme = [
  variantMatcher(".dark", (input) => ({ prefix: `.dark $$ ${input.prefix}` })),
  variantMatcher(".light", (input) => ({ prefix: `.light $$ ${input.prefix}` })),
  variantParentMatcher("@dark", "@media (prefers-color-scheme: dark)"),
  variantParentMatcher("@light", "@media (prefers-color-scheme: light)"),
  variantParentMatcher("not-dark", "@media not (prefers-color-scheme: dark)")
];
function matchDataAttribute(prefix, matcher, ctx) {
  const negated = matcher.startsWith(`${prefix}not-data-`);
  const variant = variantGetParameter(`${prefix}${negated ? "not-" : ""}data-`, matcher, ctx.generator.config.separators);
  if (variant) {
    const [match, rest, label] = variant;
    const dataAttribute = h.bracket(match, ctx.theme) ?? ctx.theme.data?.[match] ?? "";
    if (dataAttribute) {
      const selector = `[data-${dataAttribute}]`;
      return [
        negated ? `:not(${selector})` : selector,
        rest,
        label
      ];
    }
  }
}
var variantDataAttribute = {
  name: "data",
  match(matcher, ctx) {
    const variant = matchDataAttribute("", matcher, ctx);
    if (variant) {
      const [selector, rest] = variant;
      return {
        matcher: rest,
        selector: (s) => `${s}${selector}`
      };
    }
  },
  multiPass: true
};
function taggedData(tagName) {
  return {
    name: `${tagName}-data`,
    match(matcher, ctx) {
      const variant = matchDataAttribute(`${tagName}-`, matcher, ctx);
      if (variant) {
        const [selector, rest, label] = variant;
        const tagSelectorMap = {
          group: `&:is(:where(.group${label ? `\\/${label}` : ""})${selector} *)`,
          peer: `&:is(:where(.peer${label ? `\\/${label}` : ""})${selector} ~ *)`,
          previous: `:where(*${selector} + &)`,
          parent: `:where(*${selector} > &)`,
          has: `&:has(*${selector})`,
          in: `:where(*${selector}) &`
        };
        return {
          matcher: rest,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}${input.selector}`,
            selector: tagSelectorMap[tagName]
          })
        };
      }
    },
    multiPass: true
  };
}
var variantTaggedDataAttributes = [
  taggedData("group"),
  taggedData("peer"),
  taggedData("parent"),
  taggedData("previous"),
  taggedData("has"),
  taggedData("in")
];
var variantLanguageDirections = [variantMatcher("rtl", (input) => ({ prefix: `[dir="rtl"] $$ ${input.prefix}` })), variantMatcher("ltr", (input) => ({ prefix: `[dir="ltr"] $$ ${input.prefix}` }))];
function variantImportant() {
  let re;
  return {
    name: "important",
    match(matcher, ctx) {
      if (!re)
        re = new RegExp(`^(important(?:${ctx.generator.config.separators.join("|")})|!)`);
      let base;
      const match = matcher.match(re);
      if (match)
        base = matcher.slice(match[0].length);
      else if (matcher.endsWith("!"))
        base = matcher.slice(0, -1);
      if (base)
        return {
          matcher: base,
          body: (body) => {
            body.forEach((v) => {
              if (v[1] != null)
                v[1] += " !important";
            });
            return body;
          }
        };
    }
  };
}
var variantInert = variantMatcher("inert", (input) => ({
  parent: `${input.parent ? `${input.parent} $$ ` : ""}${input.selector}`,
  selector: "&:is([inert],[inert] *)"
}));
var variantNoscript = variantParentMatcher("noscript", "@media (scripting: none)");
var variantScripting = {
  name: "scripting",
  match(matcher, ctx) {
    const variant = variantGetParameter(["script-", "scripting-"], matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      if ([
        "none",
        "initial-only",
        "enabled"
      ].includes(match))
        return {
          matcher: rest,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}@media (scripting: ${match})`
          })
        };
    }
  },
  multiPass: true,
  autocomplete: ["(scripting|script)-(none|initial-only|enabled)"]
};
var variantPrint = variantParentMatcher("print", "@media print");
var variantCustomMedia = {
  name: "media",
  match(matcher, ctx) {
    const variant = variantGetParameter("media-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      let media = h.bracket(match, ctx.theme) ?? "";
      if (media === "")
        media = ctx.theme.media?.[match] ?? "";
      if (media)
        return {
          matcher: rest,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}@media ${media}`
          })
        };
    }
  },
  multiPass: true,
  autocomplete: "media-$media"
};
var variantContrasts = [variantParentMatcher("contrast-more", "@media (prefers-contrast: more)"), variantParentMatcher("contrast-less", "@media (prefers-contrast: less)")];
var variantMotions = [variantParentMatcher("motion-reduce", "@media (prefers-reduced-motion: reduce)"), variantParentMatcher("motion-safe", "@media (prefers-reduced-motion: no-preference)")];
var variantOrientations = [variantParentMatcher("landscape", "@media (orientation: landscape)"), variantParentMatcher("portrait", "@media (orientation: portrait)")];
var variantForcedColors = [variantParentMatcher("forced-colors", "@media (forced-colors: active)")];
var variantSelector = {
  name: "selector",
  match(matcher, ctx) {
    const variant = variantGetBracket("selector-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      const selector = h.bracket(match, ctx.theme);
      if (selector)
        return {
          matcher: rest,
          selector: () => selector
        };
    }
  }
};
var variantCssLayer = {
  name: "layer",
  match(matcher, ctx) {
    const variant = variantGetParameter("layer-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      const layer = h.bracket(match, ctx.theme) ?? match;
      if (layer)
        return {
          matcher: rest,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}@layer ${layer}`
          })
        };
    }
  }
};
var variantInternalLayer = {
  name: "uno-layer",
  match(matcher, ctx) {
    const variant = variantGetParameter("uno-layer-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      const layer = h.bracket(match, ctx.theme) ?? match;
      if (layer)
        return {
          matcher: rest,
          layer
        };
    }
  }
};
var variantScope = {
  name: "scope",
  match(matcher, ctx) {
    const variant = variantGetBracket("scope-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      const scope = h.bracket(match, ctx.theme);
      if (scope)
        return {
          matcher: rest,
          selector: (s) => `${scope} $$ ${s}`
        };
    }
  }
};
var variantVariables = {
  name: "variables",
  match(matcher, ctx) {
    if (!matcher.startsWith("["))
      return;
    const [match, rest] = getBracket(matcher, "[", "]") ?? [];
    if (!(match && rest))
      return;
    let newMatcher;
    for (const separator of ctx.generator.config.separators)
      if (rest.startsWith(separator)) {
        newMatcher = rest.slice(separator.length);
        break;
      }
    if (newMatcher == null)
      return;
    const variant = h.bracket(match, ctx.theme) ?? "";
    const useParent = variant.startsWith("@");
    if (!(useParent || variant.includes("&")))
      return;
    return {
      matcher: newMatcher,
      handle(input, next) {
        const updates = useParent ? { parent: `${input.parent ? `${input.parent} $$ ` : ""}${variant}` } : { selector: variant.replace(/&/g, input.selector) };
        return next({
          ...input,
          ...updates
        });
      }
    };
  },
  multiPass: true
};
var variantTheme = {
  name: "theme-variables",
  match(matcher, ctx) {
    if (!hasThemeFn(matcher))
      return;
    return {
      matcher,
      handle(input, next) {
        return next({
          ...input,
          entries: JSON.parse(transformThemeFn(JSON.stringify(input.entries), ctx.theme))
        });
      }
    };
  }
};
var variantStickyHover = [variantMatcher("@hover", (input) => ({
  parent: `${input.parent ? `${input.parent} $$ ` : ""}@media (hover: hover) and (pointer: fine)`,
  selector: `${input.selector || ""}:hover`
}))];
var variantImplicitGroup = {
  name: "implicit-group",
  match(matcher, ctx) {
    const variant = variantGetParameter("in-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      const pseudo = PseudoClassesKeys.includes(match) && !match.startsWith("nth") ? PseudoClasses[match] : undefined;
      const group = h.bracket(match, ctx.theme) ?? (pseudo && !pseudo.startsWith("::") ? pseudo : match);
      if (group)
        return {
          matcher: rest,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}${input.selector}`,
            selector: `:where(*:is(${group})) &`
          })
        };
    }
  }
};
var anchoredNumberRE = /^-?[0-9.]+(?:[a-z]+|%)?$/;
var numberRE2 = /-?[0-9.]+(?:[a-z]+|%)?/;
var spacingMultiplyRE = /var\(--spacing(?:-[\w-]+)?\)\s*\*\s*(-?[0-9.]+(?:[a-z]+|%)?)/;
var ignoreProps = [/\b(opacity|color|flex|backdrop-filter|^filter|^scale|transform|mask-image)\b/];
function negateMathFunction(value) {
  const match = value.match(cssMathFnRE) || value.match(cssVarFnRE);
  if (match) {
    const [fnBody, rest] = getStringComponent(`(${match[2]})${match[3]}`, "(", ")", " ") ?? [];
    if (fnBody) {
      const spacingMultiplyMatch = fnBody.match(spacingMultiplyRE);
      if (spacingMultiplyMatch) {
        const num = spacingMultiplyMatch[1];
        const nextNum = num.startsWith("-") ? num.slice(1) : `-${num}`;
        const nextFnBody = fnBody.replace(spacingMultiplyRE, (segment) => {
          return segment.replace(num, nextNum);
        });
        return `${match[1]}${nextFnBody}${rest ? ` ${rest}` : ""}`;
      }
      return `calc(${match[1]}${fnBody} * -1)${rest ? ` ${rest}` : ""}`;
    }
  }
}
var negateFunctionBodyRE = /\b(hue-rotate)\s*(\(.*)/;
function negateFunctionBody(value) {
  const match = value.match(negateFunctionBodyRE);
  if (match) {
    const [fnBody, rest] = getStringComponent(match[2], "(", ")", " ") ?? [];
    if (fnBody) {
      const body = anchoredNumberRE.test(fnBody.slice(1, -1)) ? fnBody.replace(numberRE2, (i) => i.startsWith("-") ? i.slice(1) : `-${i}`) : `(calc(${fnBody} * -1))`;
      return `${match[1]}${body}${rest ? ` ${rest}` : ""}`;
    }
  }
}
var variantNegative = {
  name: "negative",
  match(matcher) {
    if (!matcher.startsWith("-"))
      return;
    return {
      matcher: matcher.slice(1),
      body: (body) => {
        if (body.some((v) => v[0] === "$$mini-no-negative"))
          return;
        let changed = false;
        for (const v of body) {
          const [prop, rawValue, meta] = v;
          if (typeof rawValue === "object")
            continue;
          if (meta && toArray(meta).includes("$$mini-no-negative"))
            continue;
          const value = rawValue?.toString();
          if (!value || value === "0" || ignoreProps.some((i) => i.test(prop)))
            continue;
          const nextValue = negateMathFunction(value) ?? negateFunctionBody(value) ?? (anchoredNumberRE.test(value) ? value.replace(numberRE2, (i) => i.startsWith("-") ? i.slice(1) : `-${i}`) : undefined);
          if (!nextValue || nextValue === value)
            continue;
          v[1] = nextValue;
          changed = true;
        }
        if (changed)
          return body;
        return [];
      }
    };
  }
};
var placeholderModifier = (input, { theme }) => {
  const m = input.match(/^(.*)\b(placeholder-)(.+)$/);
  if (m) {
    const [, pre = "", p, body] = m;
    if (hasParseableColor(body, theme) || hasOpacityValue(body, theme))
      return { matcher: `${pre}placeholder-$ ${p}${body}` };
  }
};
function hasOpacityValue(body, theme) {
  const match = body.match(/^op(?:acity)?-?(.+)$/);
  if (match && match[1] != null)
    return h.bracket.percent(match[1], theme) != null;
  return false;
}
function variantPseudoClassesAndElements() {
  return createPseudoClassesAndElements({
    getBracket,
    h,
    variantGetBracket
  });
}
function variantPseudoClassFunctions() {
  return createPseudoClassFunctions({
    getBracket,
    h,
    variantGetBracket
  });
}
function variantTaggedPseudoClasses(options = {}) {
  return createTaggedPseudoClasses(options, {
    getBracket,
    h,
    variantGetBracket
  });
}
var variantPartClasses = createPartClasses();
var variantStartingStyle = {
  name: "starting",
  match(matcher) {
    if (!matcher.startsWith("starting:"))
      return;
    return {
      matcher: matcher.slice(9),
      handle: (input, next) => next({
        ...input,
        parent: `@starting-style`
      })
    };
  }
};
var variantSupports = {
  name: "supports",
  match(matcher, ctx) {
    const variant = variantGetParameter("supports-", matcher, ctx.generator.config.separators);
    if (variant) {
      const [match, rest] = variant;
      let supports = h.bracket(match, ctx.theme) ?? "";
      if (supports === "")
        supports = ctx.theme.supports?.[match] ?? "";
      if (supports) {
        if (/^[\w-]+$/.test(supports))
          supports = `(${supports}: var(--un))`;
        supports = supports.replace(/\b(and|or|not)\b/gi, " $1 ").replace(/\s+/g, " ").trim();
        if (!(supports.startsWith("(") && supports.endsWith(")")) && !/^not\b/i.test(supports))
          supports = `(${supports})`;
        return {
          matcher: rest,
          handle: (input, next) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ""}@supports ${supports}`
          })
        };
      }
    }
  },
  multiPass: true
};
function variants(options) {
  return [
    variantAria,
    variantDataAttribute,
    variantCssLayer,
    variantSelector,
    variantInternalLayer,
    variantNegative,
    variantStartingStyle,
    variantImportant(),
    variantSupports,
    variantNoscript,
    variantScripting,
    variantPrint,
    variantCustomMedia,
    ...variantContrasts,
    ...variantMotions,
    ...variantOrientations,
    ...variantForcedColors,
    variantBreakpoints2(),
    ...variantCombinators,
    ...variantSvgCombinators,
    placeholderModifier,
    ...variantPseudoClassesAndElements(),
    variantPseudoClassFunctions(),
    ...variantTaggedPseudoClasses(options),
    variantPartClasses,
    ...variantColorsMediaOrClass(options),
    ...variantColorsScheme,
    ...variantLanguageDirections,
    variantScope,
    ...variantChildren,
    variantInert,
    variantContainerQuery,
    variantVariables,
    ...variantTaggedDataAttributes,
    ...variantTaggedAriaAttributes,
    variantTheme,
    ...variantStickyHover,
    variantImplicitGroup
  ].flat();
}

// node_modules/@unocss/extractor-arbitrary-variants/dist/index.mjs
function hash(str) {
  let i;
  let l;
  let hval = 2166136261;
  for (i = 0, l = str.length;i < l; i++) {
    hval ^= str.charCodeAt(i);
    hval += (hval << 1) + (hval << 4) + (hval << 7) + (hval << 8) + (hval << 24);
  }
  return `00000${(hval >>> 0).toString(36)}`.slice(-6);
}
function transformSkipCode(code, map, SKIP_RULES_RE, keyFlag) {
  for (const item of Array.from(code.matchAll(SKIP_RULES_RE)))
    if (item != null) {
      const matched = item[0];
      const withHashKey = `${keyFlag}${hash(matched)}`;
      map.set(withHashKey, matched);
      code = code.replace(matched, withHashKey);
    }
  return code;
}
function restoreSkipCode(code, map) {
  for (const [withHashKey, matched] of map.entries())
    code = code.replaceAll(withHashKey, matched);
  return code;
}
var sourceMapRE = /\/\/#\s*sourceMappingURL=.*\n?/g;
function removeSourceMap(code) {
  if (code.includes("sourceMappingURL="))
    return code.replace(sourceMapRE, "");
  return code;
}
var quotedArbitraryValuesRE = /(?:[\w&:[\].(-]|\[\S{1,64}=\S{1,64}\]){1,64}\[\\?['"]?\S{1,64}?['"]\](?:\)?\])?[\w:-]{0,64}/g;
var arbitraryPropertyRE = /\[(\\\W|[\w-]){1,64}:[^\s:]{0,64}?("\S{1,64}?"|'\S{1,64}?'|`\S{1,64}?`|[^\s:]{1,64}?)[^\s:]{0,64}?\)?\]/g;
var arbitraryPropertyCandidateRE = /^\[(?:\\\W|[\w-]){1,64}:['"]?\S{1,64}?['"]?\]$/;
function splitCodeWithArbitraryVariants(code) {
  const result = [];
  for (const match of code.matchAll(arbitraryPropertyRE)) {
    if (match.index !== 0 && !/^[\s'"`]/.test(code[match.index - 1] ?? ""))
      continue;
    result.push(match[0]);
  }
  for (const match of code.matchAll(quotedArbitraryValuesRE))
    result.push(match[0]);
  const skipMap = /* @__PURE__ */ new Map;
  const skipFlag = "@unocss-skip-arbitrary-brackets";
  code = transformSkipCode(code, skipMap, /-\[(?!&.+?;)[^\]]*\]/g, skipFlag);
  if (!code)
    return result;
  code.split(defaultSplitRE).forEach((match) => {
    if (match.includes(skipFlag))
      match = restoreSkipCode(match, skipMap);
    if (isValidSelector(match) && !arbitraryPropertyCandidateRE.test(match))
      result.push(match);
  });
  return result;
}
function extractorArbitraryVariants() {
  return {
    name: "@unocss/extractor-arbitrary-variants",
    order: 0,
    extract({ code }) {
      return splitCodeWithArbitraryVariants(removeSourceMap(code));
    }
  };
}

// node_modules/@unocss/preset-wind4/dist/index.mjs
function property2(options) {
  if (options.preflights?.property === false)
    return;
  const propertyConfig = typeof options.preflights?.property === "object" ? options.preflights.property : undefined;
  const parentSelector = propertyConfig?.parent !== undefined ? propertyConfig.parent : "@supports ((-webkit-hyphens: none) and (not (margin-trim: inline))) or ((-moz-orient: inline) and (not (color:rgb(from red r g b))))";
  const selector = propertyConfig?.selector ?? "*, ::before, ::after, ::backdrop";
  const prefix = options.variablePrefix ?? "un-";
  return {
    getCSS: () => {
      if (trackedProperties.size === 0)
        return;
      const css = Array.from(trackedProperties.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([property, value]) => `${property.replace(/^--un-/, `--${prefix}`)}:${value};`).join("");
      return parentSelector === false ? `${selector}{${css}}` : `${parentSelector}{${selector}{${css}}}`;
    },
    layer: "properties"
  };
}
var resetCSS = `
/*
  1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
  2. Remove default margins and padding
  3. Reset all borders.
*/

*,
::after,
::before,
::backdrop,
::file-selector-button {
  box-sizing: border-box; /* 1 */
  margin: 0; /* 2 */
  padding: 0; /* 2 */
  border: 0 solid; /* 3 */
}

/*
  1. Use a consistent sensible line-height in all browsers.
  2. Prevent adjustments of font size after orientation changes in iOS.
  3. Use a more readable tab size.
  4. Use the user's configured \`sans\` font-family by default.
  5. Use the user's configured \`sans\` font-feature-settings by default.
  6. Use the user's configured \`sans\` font-variation-settings by default.
  7. Disable tap highlights on iOS.
*/

html,
:host {
  line-height: 1.5; /* 1 */
  -webkit-text-size-adjust: 100%; /* 2 */
  tab-size: 4; /* 3 */
  font-family: var(
    --default-font-family,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    'Noto Sans',
    Arial,
    sans-serif,
    'Apple Color Emoji',
    'Segoe UI Emoji',
    'Segoe UI Symbol',
    'Noto Color Emoji'
  ); /* 4 */
  font-feature-settings: var(--default-font-featureSettings, normal); /* 5 */
  font-variation-settings: var(--default-font-variationSettings, normal); /* 6 */
  -webkit-tap-highlight-color: transparent; /* 7 */
}

/*
  1. Add the correct height in Firefox.
  2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
  3. Reset the default border style to a 1px solid border.
*/

hr {
  height: 0; /* 1 */
  color: inherit; /* 2 */
  border-top-width: 1px; /* 3 */
}

/*
  Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
  text-decoration: underline dotted;
}

/*
  Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
  Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  -webkit-text-decoration: inherit;
  text-decoration: inherit;
}

/*
  Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
  1. Use the user's configured \`mono\` font-family by default.
  2. Use the user's configured \`mono\` font-feature-settings by default.
  3. Use the user's configured \`mono\` font-variation-settings by default.
  4. Correct the odd \`em\` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: var(
    --default-monoFont-family,
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    'Liberation Mono',
    'Courier New',
    monospace
  ); /* 1 */
  font-feature-settings: var(--default-monoFont-featureSettings, normal); /* 2 */
  font-variation-settings: var(--default-monoFont-variationSettings, normal); /* 3 */
  font-size: 1em; /* 4 */
}

/*
  Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
  Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
  1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
  2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
  3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0; /* 1 */
  border-color: inherit; /* 2 */
  border-collapse: collapse; /* 3 */
}

/*
  Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring:where(:not(iframe)) {
  outline: auto;
}

/*
  Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
  Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
  Make lists unstyled by default.
*/

ol,
ul,
menu {
  list-style: none;
}

/*
  1. Make replaced elements \`display: block\` by default. (https://github.com/mozdevs/cssremedy/issues/14)
  2. Add \`vertical-align: middle\` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
      This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block; /* 1 */
  vertical-align: middle; /* 2 */
}

/*
  Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/*
  1. Inherit font styles in all browsers.
  2. Remove border radius in all browsers.
  3. Remove background color in all browsers.
  4. Ensure consistent opacity for disabled states in all browsers.
*/

button,
input,
select,
optgroup,
textarea,
::file-selector-button {
  font: inherit; /* 1 */
  font-feature-settings: inherit; /* 1 */
  font-variation-settings: inherit; /* 1 */
  letter-spacing: inherit; /* 1 */
  color: inherit; /* 1 */
  border-radius: 0; /* 2 */
  background-color: transparent; /* 3 */
  opacity: 1; /* 4 */
}

/*
  Restore default font weight.
*/

:where(select:is([multiple], [size])) optgroup {
  font-weight: bolder;
}

/*
  Restore indentation.
*/

:where(select:is([multiple], [size])) optgroup option {
  padding-inline-start: 20px;
}

/*
  Restore space after button.
*/

::file-selector-button {
  margin-inline-end: 4px;
}

/*
  Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
*/

::placeholder {
  opacity: 1;
}

/*
  Set the default placeholder color to a semi-transparent version of the current text color in browsers that do not
  crash when using \`color-mix(…)\` with \`currentcolor\`. (https://github.com/tailwindlabs/tailwindcss/issues/17194)
*/

@supports (not (-webkit-appearance: -apple-pay-button)) /* Not Safari */ or
  (contain-intrinsic-size: 1px) /* Safari 17+ */ {
  ::placeholder {
    color: color-mix(in oklab, currentcolor 50%, transparent);
  }
}

/*
  Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
  Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
  1. Ensure date/time inputs have the same height when empty in iOS Safari.
  2. Ensure text alignment can be changed on date/time inputs in iOS Safari.
*/

::-webkit-date-and-time-value {
  min-height: 1lh; /* 1 */
  text-align: inherit; /* 2 */
}

/*
  Prevent height from changing on date/time inputs in macOS Safari when the input is set to \`display: block\`.
*/

::-webkit-datetime-edit {
  display: inline-flex;
}

/*
  Remove excess padding from pseudo-elements in date/time inputs to ensure consistent height across browsers.
*/

::-webkit-datetime-edit-fields-wrapper {
  padding: 0;
}

::-webkit-datetime-edit,
::-webkit-datetime-edit-year-field,
::-webkit-datetime-edit-month-field,
::-webkit-datetime-edit-day-field,
::-webkit-datetime-edit-hour-field,
::-webkit-datetime-edit-minute-field,
::-webkit-datetime-edit-second-field,
::-webkit-datetime-edit-millisecond-field,
::-webkit-datetime-edit-meridiem-field {
  padding-block: 0;
}

/*
  Center dropdown marker shown on inputs with paired \`<datalist>\`s in Chrome. (https://github.com/tailwindlabs/tailwindcss/issues/18499)
*/

::-webkit-calendar-picker-indicator {
  line-height: 1;
}

/*
  Remove the additional \`:invalid\` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
  Correct the inability to style the border radius in iOS Safari.
*/

button,
input:where([type='button'], [type='reset'], [type='submit']),
::file-selector-button {
  appearance: button;
}

/*
  Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
  Make elements with the HTML hidden attribute stay hidden by default.
*/

[hidden]:where(:not([hidden~='until-found'])) {
  display: none !important;
}
`;
function reset(options) {
  if (options.preflights?.reset === false)
    return;
  return {
    getCSS: ({ generator }) => {
      themeTracking("font", "sans");
      themeTracking("font", "mono");
      themeTracking("default", ["font", "family"]);
      themeTracking("default", ["monoFont", "family"]);
      return compressCSS(resetCSS, generator.config.envMode === "dev");
    },
    layer: "base"
  };
}
var ExcludeCssVarKeys = [
  "spacing",
  "breakpoint",
  "verticalBreakpoint",
  "shadow",
  "insetShadow",
  "dropShadow",
  "textShadow",
  "animation",
  "property",
  "aria",
  "media",
  "supports",
  "containers"
];
function getThemeVarsMap(theme, keys) {
  const themeMap = /* @__PURE__ */ new Map([["--spacing", theme.spacing.DEFAULT]]);
  const normalizeValue = (value) => value.replace(alphaPlaceholdersRE, "1");
  function process(obj, prefix) {
    for (const key in obj)
      if (Array.isArray(obj[key]))
        themeMap.set(`--${prefix}-${key}`, normalizeValue(obj[key].join(",")));
      else if (typeof obj[key] === "object")
        process(obj[key], `${prefix}-${key}`);
      else
        themeMap.set(`--${prefix}-${key}`, normalizeValue(obj[key]));
  }
  for (const key in theme) {
    if (!keys.includes(key))
      continue;
    process(theme[key], key);
  }
  return themeMap;
}
function theme$1(options) {
  const preflightsTheme = typeof options.preflights?.theme === "boolean" || typeof options.preflights?.theme === "string" ? { mode: options.preflights.theme ?? "on-demand" } : {
    mode: options.preflights?.theme?.mode ?? "on-demand",
    ...options.preflights?.theme
  };
  return {
    layer: "theme",
    getCSS(ctx) {
      const { theme, generator } = ctx;
      const safelist = uniq(generator.config.safelist.flatMap((s) => typeof s === "function" ? s(ctx) : s));
      const { mode, process } = preflightsTheme;
      if (mode === false)
        return;
      if (safelist.length > 0)
        for (const s of safelist) {
          const [key, ...prop] = s.trim().split(":");
          if (key in theme && prop.length <= 1) {
            const props = prop.length === 0 ? ["DEFAULT"] : prop[0].split("-");
            const v = getThemeByKey(theme, key, props);
            if (typeof v === "string") {
              themeTracking(key, props);
              detectThemeValue(v, theme);
            }
          }
        }
      let deps;
      const generateCSS = (deps) => {
        if (process)
          for (const utility of deps)
            for (const p of toArray(process))
              p(utility, ctx);
        const resolvedDeps = deps.map(([key, value]) => key && value ? `${escapeSelector(key)}: ${value};` : undefined).filter(Boolean);
        if (resolvedDeps.length === 0)
          return;
        const depCSS = resolvedDeps.join(`
`);
        return compressCSS(`
:root, :host {
${depCSS}
}`, generator.config.envMode === "dev");
      };
      if (mode === "on-demand") {
        if (trackedTheme.size === 0)
          return;
        deps = Array.from(trackedTheme).map((k) => {
          const [key, prop] = k.split(":");
          const v = getThemeByKey(theme, key, prop.split("-"));
          if (typeof v === "string")
            return [`--${key}${`${key === "spacing" && prop === "DEFAULT" ? "" : `-${prop}`}`}`, v];
        }).filter(Boolean);
      } else {
        const keys = Object.keys(theme).filter((k) => !ExcludeCssVarKeys.includes(k));
        deps = Array.from(getThemeVarsMap(theme, keys));
      }
      return generateCSS(deps);
    }
  };
}
var preflights = (options) => {
  return [
    reset(options),
    theme$1(options),
    property2(options)
  ].filter(Boolean);
};
var shorthands = {
  position: [
    "relative",
    "absolute",
    "fixed",
    "sticky",
    "static"
  ],
  globalKeyword: globalKeywords
};
var presetWind4 = definePreset((options = {}) => {
  options.dark = options.dark ?? "class";
  options.attributifyPseudo = options.attributifyPseudo ?? false;
  options.variablePrefix = options.variablePrefix ?? "un-";
  options.important = options.important ?? false;
  return {
    name: PRESET_NAME,
    docs: "https://unocss.dev/presets/wind4",
    rules,
    shortcuts,
    theme,
    layers: {
      properties: -200,
      theme: -150,
      base: -100
    },
    preflights: preflights(options),
    variants: variants(options),
    prefix: options.prefix,
    postprocess: postprocessors(options),
    extractorDefault: options.arbitraryVariants === false ? undefined : extractorArbitraryVariants(),
    autocomplete: { shorthands },
    options,
    configResolved() {
      trackedTheme.clear();
      trackedProperties.clear();
    },
    meta: {
      themeDeps: trackedTheme,
      propertyDeps: trackedProperties
    }
  };
});

// src/client/runtime/uno-config.ts
var unoConfig = (scope) => ({
  presets: [presetWind4({ important: scope, preflights: { reset: false } })],
  preflights: [
    {
      getCSS: () => `${scope} *, ${scope} *::before, ${scope} *::after { box-sizing: border-box; }
      :where(${scope} *, ${scope} *::before, ${scope} *::after) { border: 0 solid; }
      ${scope} ul, ${scope} ol { list-style: none; margin: 0; padding: 0; }
      ${scope} h1, ${scope} h2, ${scope} h3, ${scope} h4, ${scope} h5, ${scope} h6,
      ${scope} p, ${scope} blockquote, ${scope} figure, ${scope} figcaption,
      ${scope} dl, ${scope} dd, ${scope} pre, ${scope} hr { margin: 0; }
      ${scope} button, ${scope} input, ${scope} select, ${scope} textarea {
        background: transparent; color: inherit; font: inherit; border: 0 solid; cursor: pointer;
      }
      ${scope} input, ${scope} select, ${scope} textarea { cursor: auto; }`
    }
  ],
  theme: {
    colors: {
      page: "var(--dsw-alias-bg-base)",
      layer: "var(--dsw-alias-bg-layer-1)",
      "layer-2": "var(--dsw-alias-bg-layer-2)",
      line: "var(--dsw-alias-border-l1)",
      "line-2": "var(--dsw-alias-border-l2)",
      label: "var(--dsw-alias-label-primary)",
      muted: "var(--dsw-alias-label-secondary)",
      accent: "var(--dsw-alias-state-business-primary)",
      hover: "var(--dsw-alias-interactive-bg-hover)",
      danger: "var(--dsw-alias-state-error-primary)",
      success: "var(--dsw-alias-state-success-primary)",
      warn: "var(--dsw-alias-state-warn-primary)"
    }
  }
});

// src/client/runtime/uno.ts
var UI4A_ROOT_CLASS = "ui4a-root";
var PLUGIN_ID = "dsh-generative-ui";
var generator = null;
var tokens = new Set;
var sheet = null;
var preflighted = false;
var themeWritten = "";
async function ensureUnoStyles(code, streaming = false) {
  if (typeof document === "undefined")
    return;
  const uno = await (generator ??= createGenerator(unoConfig(`.${UI4A_ROOT_CLASS}`)));
  const extracted = await uno.applyExtractors(code);
  const fresh = [...extracted].filter((token) => !tokens.has(token));
  if (fresh.length === 0 && streaming && preflighted)
    return;
  for (const token of fresh)
    tokens.add(token);
  sheet ??= createSheet();
  if (streaming) {
    if (!preflighted) {
      preflighted = true;
      const { css } = await uno.generate([], { preflights: true });
      sheet.textContent += splitVendorRules(css);
    }
    if (fresh.length === 0)
      return;
    const generated = await uno.generate(fresh, { preflights: true });
    sheet.textContent += splitVendorRules(generated.getLayers(undefined, ["preflights", "base", "theme"]));
    const theme = generated.getLayer("theme") ?? "";
    if (theme && theme !== themeWritten) {
      themeWritten = theme;
      sheet.textContent += splitVendorRules(theme);
    }
    return;
  }
  preflighted = true;
  const { css, getLayer } = await uno.generate(tokens, { preflights: true });
  sheet.textContent = splitVendorRules(css);
  themeWritten = getLayer("theme") ?? "";
}
function splitVendorRules(css) {
  return css.replaceAll(/(^|\})\s*([^{}]*::-moz-[^{}]*)\{([^}]*)\}/g, (whole, lead, selectors, body) => {
    const parts = selectors.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length < 2)
      return whole;
    const moz = parts.filter((s) => s.includes("::-moz-"));
    const rest = parts.filter((s) => !s.includes("::-moz-"));
    if (moz.length === 0 || rest.length === 0)
      return whole;
    return `${lead}
${rest.join(`,
`)}{${body}}
${moz.join(`,
`)}{${body}}`;
  });
}
function createSheet() {
  const style = document.createElement("style");
  style.setAttribute("data-plugin", PLUGIN_ID);
  style.setAttribute("data-plugin-css", `${PLUGIN_ID}/uno`);
  return document.head.appendChild(style);
}

// src/client/runtime/GenUISurface.tsx
var jsx_runtime = require("react/jsx-runtime");
function useLatest(value) {
  const ref = import_react4.useRef(value);
  import_react4.useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref;
}
var sharedCompiler = null;
var dropSharedCompiler = () => {
  sharedCompiler = null;
};
var compiler = () => {
  if (sharedCompiler === null) {
    sharedCompiler = createBrowserTsxCompiler();
  }
  return sharedCompiler;
};
var TRANSIENT_LOAD = /failed to fetch|failed to load|networkerror|load failed/i;
var MAX_RETRIES = 3;
var shouldRetry = (message, phase, streaming, attempts) => phase === "compile" && !streaming && TRANSIENT_LOAD.test(message) && attempts < MAX_RETRIES;
var deliveryFor = (code, delivered, streaming) => {
  if (!streaming)
    return code.trimEnd() === delivered.trimEnd() ? { do: "nothing" } : { do: "replace", code };
  if (!code.startsWith(delivered))
    return { do: "restart", code };
  const delta = code.slice(delivered.length);
  return delta === "" ? { do: "nothing" } : { do: "append", delta };
};
var deliver = (renderer, delivery) => {
  if (delivery.do === "nothing")
    return false;
  if (delivery.do === "replace")
    renderer.render(delivery.code);
  else if (delivery.do === "append")
    renderer.pushCode(delivery.delta);
  else {
    renderer.clear({ preserveVisualState: true });
    renderer.pushCode(delivery.code);
  }
  return true;
};
var importSignature = (code) => [...code.matchAll(/from\s+["']([^"']+)["']/g)].map((match) => match[1]).join(" ");
var reportStranded = (streaming, stranded, code, reportedFor) => !streaming && stranded !== null && reportedFor !== code;
var errorAction = (message, phase, streaming, attempts) => {
  if (streaming)
    return "ignore";
  return shouldRetry(message, phase, streaming, attempts) ? "retry" : "report";
};
var RETRY_BACKOFF_MS = 500;
var RETRY_FACTOR = 4;
var probeOutcome = (signature, current, streaming, delivered, probed) => {
  if (signature !== current)
    return "stale";
  if (delivered === "")
    return "store";
  return !streaming || delivered === probed ? "redeliver" : "store";
};
var dispatchError = (action, effects) => {
  if (action === "ignore")
    return;
  if (action === "retry") {
    const next = effects.attempts() + 1;
    effects.setAttempts(next);
    effects.schedule(RETRY_BACKOFF_MS * RETRY_FACTOR ** (next - 1));
    return;
  }
  effects.report();
};
var unbundleFetchedImports = (imports) => Object.fromEntries(Object.entries(imports).map(([key, url]) => {
  if (!url.startsWith("https://esm.sh/"))
    return [key, url];
  const parsed = new URL(url);
  parsed.searchParams.delete("bundle");
  return [key, parsed.toString()];
}));
var bustFetchedImports = (imports, attempt) => Object.fromEntries(Object.entries(imports).map(([key, url]) => [key, url.startsWith("https://esm.sh/") ? `${url}${url.includes("?") ? "&" : "?"}ui4a-retry=${attempt}` : url]));
function GenUISurface(props) {
  return /* @__PURE__ */ jsx_runtime.jsx(SessionSurface, {
    ...props
  }, props.sessionId);
}
function SessionSurface({ code, streaming = false, preserveState = true, onError, onRendered, className, sessionId }) {
  const hostRef = import_react4.useRef(null);
  const [renderer, setRenderer] = import_react4.useState(null);
  const onErrorRef = useLatest(onError);
  const onRenderedRef = useLatest(onRendered);
  const threwRef = import_react4.useRef(false);
  const strandedRef = import_react4.useRef(null);
  const strandedReportedRef = import_react4.useRef("");
  const retryTimers = import_react4.useRef(new Set);
  const streamingRef = useLatest(streaming);
  const preserveStateRef = import_react4.useRef(preserveState);
  const retriesRef = import_react4.useRef(0);
  const aliveRef = import_react4.useRef(false);
  const revisionRef = import_react4.useRef(0);
  const stylePassRef = import_react4.useRef(0);
  const probeRef = import_react4.useRef(0);
  const retrySequenceRef = import_react4.useRef(0);
  const asyncErrorRef = useLatest((reason) => {
    if (!aliveRef.current)
      return;
    const error = reason instanceof Error ? reason : new Error(String(reason));
    if (streamingRef.current)
      strandedRef.current = { error, phase: "compile" };
    else
      onErrorRef.current?.(error, "compile");
  });
  const handleFailureRef = useLatest((error, phase, retry, streaming = streamingRef.current) => {
    if (!aliveRef.current)
      return;
    if (phase === "render")
      threwRef.current = true;
    const action = errorAction(error.message, phase, streaming, retriesRef.current);
    if (action === "ignore")
      strandedRef.current = { error, phase };
    dispatchError(action, {
      attempts: () => retriesRef.current,
      setAttempts: (n) => {
        retriesRef.current = n;
      },
      schedule: (ms) => {
        const timer = setTimeout(() => {
          retryTimers.current.delete(timer);
          retry();
        }, ms);
        retryTimers.current.add(timer);
      },
      report: () => onErrorRef.current?.(error, phase)
    });
  });
  const retryRef = useLatest(function retry() {
    if (!aliveRef.current || renderer === null || code === "")
      return;
    const attempt = retriesRef.current;
    const revision = revisionRef.current;
    const sequence = ++retrySequenceRef.current;
    mergeFallbackImports(localImports(sessionId), code).then((imports) => {
      if (!aliveRef.current || revision !== revisionRef.current || sequence !== retrySequenceRef.current)
        return;
      probeRef.current++;
      const fresh = attempt > 0 ? unbundleFetchedImports(imports) : imports;
      renderer.setImportMap({ imports: bustFetchedImports(fresh, attempt) });
      renderer.clear({ preserveVisualState: true });
      renderer.render(code);
    }).catch((reason) => {
      if (revision !== revisionRef.current || sequence !== retrySequenceRef.current)
        return;
      handleFailureRef.current(reason instanceof Error ? reason : new Error(String(reason)), "compile", retry);
    });
  });
  import_react4.useEffect(() => {
    const host = hostRef.current;
    if (host === null)
      return;
    let disposed = false;
    aliveRef.current = true;
    let attached = null;
    GenUIRenderer.create(host, {
      compiler: compiler(),
      importmap: { imports: localImports(sessionId) },
      preserveStateOnUpdate: preserveStateRef.current,
      callbacks: {
        onError: (error, phase) => {
          if (phase === "render")
            threwRef.current = true;
          const action = errorAction(error.message, phase, streamingRef.current, retriesRef.current);
          if (action === "ignore")
            strandedRef.current = { error, phase };
          handleFailureRef.current(error, phase, () => retryRef.current());
        },
        onRendered: (_component, rendered) => {
          const current = rendered.trimEnd() === deliveredRef.current.trimEnd();
          const restored = threwRef.current && !current;
          if (current)
            threwRef.current = false;
          if (!current)
            return;
          retriesRef.current = 0;
          for (const timer of retryTimers.current)
            clearTimeout(timer);
          retryTimers.current.clear();
          retrySequenceRef.current++;
          probeRef.current++;
          if (!restored)
            strandedRef.current = null;
          onRenderedRef.current?.(restored);
        }
      }
    }).then((created) => {
      if (disposed)
        return void created.detach();
      attached = created;
      setRenderer(created);
    }).catch((reason) => {
      if (disposed)
        return;
      onErrorRef.current?.(reason instanceof Error ? reason : new Error(String(reason)), "compile");
    });
    return () => {
      disposed = true;
      aliveRef.current = false;
      revisionRef.current++;
      stylePassRef.current++;
      probeRef.current++;
      attached?.detach();
      attached = null;
      setRenderer(null);
      for (const timer of retryTimers.current)
        clearTimeout(timer);
      retryTimers.current.clear();
    };
  }, []);
  const importedRef = import_react4.useRef("");
  const deliveredRef = import_react4.useRef("");
  import_react4.useEffect(() => {
    if (renderer === null)
      return;
    const stylePass = ++stylePassRef.current;
    const signature = importSignature(code);
    if (signature !== importedRef.current) {
      importedRef.current = signature;
      const probe = ++probeRef.current;
      mergeFallbackImports(localImports(sessionId), code).then((imports) => {
        if (!aliveRef.current || probe !== probeRef.current)
          return;
        const settle = probeOutcome(signature, importedRef.current, streamingRef.current, deliveredRef.current, code);
        if (settle === "stale")
          return;
        renderer.setImportMap({ imports });
        if (settle === "redeliver")
          renderer.render(deliveredRef.current);
      }).catch((reason) => {
        if (probe !== probeRef.current)
          return;
        handleFailureRef.current(reason instanceof Error ? reason : new Error(String(reason)), "compile", () => retryRef.current());
      });
    }
    ensureUnoStyles(code, streaming).catch((error) => {
      if (stylePass === stylePassRef.current)
        asyncErrorRef.current(error);
    });
    if (!deliver(renderer, deliveryFor(code, deliveredRef.current, streaming))) {
      const stranded = strandedRef.current;
      if (stranded !== null && reportStranded(streaming, stranded, code, strandedReportedRef.current)) {
        strandedReportedRef.current = code;
        handleFailureRef.current(stranded.error, stranded.phase, () => retryRef.current(), false);
      }
      return;
    }
    revisionRef.current++;
    retriesRef.current = 0;
    for (const timer of retryTimers.current)
      clearTimeout(timer);
    retryTimers.current.clear();
    deliveredRef.current = code;
  }, [renderer, code, streaming]);
  return /* @__PURE__ */ jsx_runtime.jsx("div", {
    ref: hostRef,
    className: [UI4A_ROOT_CLASS, className].filter(Boolean).join(" "),
    style: { containerType: "inline-size" }
  });
}

// src/client/runtime/report-error.ts
var SETTLE_MS = 1000;
var pending = null;
var outstanding = null;
function cancelPendingReport() {
  if (pending === null)
    return;
  clearTimeout(pending.timer);
  pending = null;
}
function cardRendered(restored = false, current = () => true) {
  if (restored)
    return;
  if (!current())
    return;
  cancelPendingReport();
  const send = outstanding;
  outstanding = null;
  send?.(null);
}
function reportCardError(send, message, phase, current = () => true) {
  if (send === undefined)
    return;
  if (!current())
    return;
  if (pending !== null)
    clearTimeout(pending.timer);
  pending = {
    timer: setTimeout(() => {
      pending = null;
      if (!current())
        return;
      outstanding = send;
      send({ message, phase });
    }, SETTLE_MS),
    message
  };
}

// src/client/runtime/inline-fence.ts
var import_client2 = require("react-dom/client");
var import_react5 = require("react");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/runtime/segments.ts
var FENCE = new RegExp(String.raw`(?<!\x60)(\x60{3,})${FENCE_LANG.replace("/", "\\/")}([^\n]*)(\n|$)`);
function findClose(body, fence) {
  const marker = fence[0] ?? "`";
  const anchored = body.indexOf(`
${fence}`);
  if (anchored >= 0 && /^[^\S\n]*(?:\n|$)/.test(body.slice(anchored + 1 + fence.length)) && body[anchored + 1 + fence.length] !== marker)
    return anchored + 1;
  for (let at = body.indexOf(fence);at >= 0; at = body.indexOf(fence, at + 1)) {
    if (body[at - 1] === marker || body[at + fence.length] === marker)
      continue;
    if (/^[^\S\n]*(?:\n|$)/.test(body.slice(at + fence.length)))
      return at;
  }
  const short = new RegExp(String.raw`(?:^|\n)[^\S\n]*([${marker}]{3,})[^\S\n]*(?:\n|$)`).exec(body);
  return short === undefined || short === null ? -1 : short.index + (short[0].startsWith(`
`) ? 1 : 0);
}
var TOOL_CALL_MARKUP = /\n?(?:<\/(?:antml:|｜｜DSML｜｜)?(?:parameter|invoke|tool_calls)>\s*)+$/;
var CODE_LINE = /^(import|export|const|function|type|interface|let|\/\/)\b/;
var FENCE_META = /^[\w-]+=/;
function parseUi4aSegments(text) {
  const segments = [];
  let rest = text;
  while (true) {
    const open = FENCE.exec(rest);
    if (open === null)
      return segments;
    const trailing = open[2].trim();
    const bodyStart = open.index + open[0].length;
    if (trailing !== "" && !CODE_LINE.test(trailing) && !FENCE_META.test(trailing)) {
      rest = rest.slice(bodyStart);
      continue;
    }
    if (/^[^\S\n]*`{3,}ui4a\/tsx/.test(rest.slice(bodyStart))) {
      rest = rest.slice(bodyStart);
      continue;
    }
    const inlineCode = CODE_LINE.test(trailing) ? `${trailing}
` : "";
    const closeIndex = findClose(rest.slice(bodyStart), open[1]);
    if (closeIndex === -1) {
      segments.push({ code: (inlineCode + rest.slice(bodyStart)).replace(TOOL_CALL_MARKUP, ""), complete: false });
      return segments;
    }
    segments.push({ code: (inlineCode + rest.slice(bodyStart, bodyStart + closeIndex)).replace(TOOL_CALL_MARKUP, ""), complete: true });
    rest = rest.slice(bodyStart + closeIndex).replace(new RegExp(String.raw`^${open[1]}[^\n]*\n?`), "");
  }
}
var ANY_FENCE = /(?<![`~])(`{3,}|~{3,})([^\n]*)(\n|$)/;
function parseFences(text) {
  const fences = [];
  let rest = text;
  while (true) {
    const open = ANY_FENCE.exec(rest);
    if (open === null)
      return fences;
    const lang = (open[2] ?? "").trim().split(/\s+/)[0] ?? "";
    const bodyStart = open.index + open[0].length;
    const closeIndex = findClose(rest.slice(bodyStart), open[1]);
    if (closeIndex === -1) {
      fences.push({ lang, code: rest.slice(bodyStart), complete: false });
      return fences;
    }
    fences.push({ lang, code: rest.slice(bodyStart, bodyStart + closeIndex), complete: true });
    rest = rest.slice(bodyStart + closeIndex).replace(new RegExp(String.raw`^${open[1]}[^\n]*\n?`), "");
  }
}

// src/client/runtime/observe.ts
var listeners = new Set;
var observer = null;
var frame = 0;
var flush = () => {
  frame = 0;
  for (const listener of listeners)
    listener();
};
var schedule = () => {
  if (frame !== 0)
    return;
  frame = requestAnimationFrame(flush);
};
function observeTranscript(listener) {
  listeners.add(listener);
  if (observer === null) {
    observer = new MutationObserver(schedule);
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  }
  schedule();
  return () => {
    listeners.delete(listener);
    if (listeners.size > 0)
      return;
    observer?.disconnect();
    observer = null;
    if (frame !== 0)
      cancelAnimationFrame(frame);
    frame = 0;
  };
}

// src/client/runtime/inline-fence.ts
var CLAIMED = "data-ui4a-claimed";
var MOUNT = "data-ui4a-mount";
var PREVIEW = "data-ui4a-preview";
var NODE_KEY = "data-chat-node-key";
var dropPreview = (claim) => {
  const preview = claim.preview;
  if (preview === null)
    return;
  claim.preview = null;
  clearTimeout(preview.timer);
  queueMicrotask(() => {
    preview.root.unmount();
    preview.host.remove();
  });
};
var PREVIEW_DELAY_MS = 300;
var DRAWS = new Set(["SVG", "CANVAS", "IMG", "VIDEO", "IFRAME", "PICTURE"]);
var BOUNDARY_ERROR = /^ERROR(:|$)/;
var isPaintedText = (text) => {
  const trimmed = text.trim();
  return trimmed !== "" && !BOUNDARY_ERROR.test(trimmed);
};
var hasPainted = (mount) => {
  if (isPaintedText(mount.textContent ?? ""))
    return true;
  for (const el of mount.querySelectorAll("*")) {
    const tag = el.tagName.toUpperCase();
    if (!DRAWS.has(tag) && !tag.includes("-"))
      continue;
    const box = el.getBoundingClientRect();
    if (box.width > 0 && box.height > 0)
      return true;
  }
  return false;
};
var LEADING_UI4A_FENCE = new RegExp(String.raw`^\s*\x60{3,}${FENCE_LANG.replace("/", "\\/")}(?:[^\n]*)(?:\n|$)`);
var codeOf = (block) => {
  const rendered = block.querySelector("pre")?.textContent ?? "";
  if (!LEADING_UI4A_FENCE.test(rendered))
    return rendered;
  return parseUi4aSegments(rendered)[0]?.code ?? rendered;
};
var sameCode = (a, b) => a.trimEnd() === b.trimEnd();
var matchSegment = (segments, rendered) => segments.find((segment) => sameCode(segment.code, rendered)) ?? segments.find((segment) => !segment.complete && segment.code.startsWith(rendered));
var isLastSegment = (segments, code) => {
  const last = segments.at(-1);
  return last !== undefined && (sameCode(last.code, code) || last.code.startsWith(code));
};
var NEAR_VIEWPORT = "100% 0px";
function claimInlineFences({ segments, fences, render, t, subscribeLocale, owner, subscribeOwner, scope }) {
  const claims = new Map;
  const root = scope ?? document.body;
  const parked = new Set;
  const woken = new Set;
  const nearby = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
    let woke = false;
    for (const entry of entries) {
      if (!entry.isIntersecting)
        continue;
      const block = entry.target;
      nearby?.unobserve(block);
      parked.delete(block);
      woken.add(block);
      woke = true;
    }
    if (woke)
      sweep();
  }, { rootMargin: NEAR_VIEWPORT });
  const defer = (block, segment) => {
    if (nearby === null || !segment.complete)
      return false;
    if (woken.delete(block))
      return false;
    if (parked.has(block))
      return true;
    const box = block.getBoundingClientRect();
    const limit = globalThis.innerHeight || 0 || 0;
    if (limit === 0 || box.height === 0 && box.width === 0)
      return false;
    if (box.bottom > -limit && box.top < limit * 2)
      return false;
    parked.add(block);
    nearby.observe(block);
    return true;
  };
  const renderPreview = (claim) => {
    const preview = claim.preview;
    if (!preview?.shown)
      return;
    claim.block.style.display = "none";
    preview.root.render(import_react5.createElement(import_dsh_client_ui_primitives.CodeBlock, { code: claim.code, lang: "tsx", copyLabel: t("copy"), copiedLabel: t("copied") }));
  };
  const release = (claim, restore) => {
    claim.painted?.disconnect();
    claim.root.unmount();
    claim.mount.remove();
    dropPreview(claim);
    if (restore && claim.block.isConnected) {
      claim.block.style.display = "";
      claim.block.removeAttribute(CLAIMED);
    }
    claims.delete(claim.block);
  };
  const sweep = () => {
    const current = segments();
    const byKey = fences?.();
    const isForeignFence = (block, code) => {
      if (byKey === undefined || code === "")
        return false;
      const key = block.closest(`[${NODE_KEY}]`)?.getAttribute(NODE_KEY);
      if (key === undefined || key === null)
        return false;
      const fences = byKey.get(key);
      if (fences === undefined)
        return false;
      const exact = fences.filter((fence) => sameCode(fence.code, code));
      const candidates = exact.length > 0 ? exact : fences.filter((fence) => fence.code.startsWith(code));
      if (candidates.length !== 1)
        return false;
      const [only] = candidates;
      return only !== undefined && only.lang !== FENCE_LANG;
    };
    for (const claim of claims.values())
      if (!claim.block.isConnected)
        release(claim, false);
    const taken = new Set([...claims.values()].map((claim) => claim.reserved));
    for (const block of root.querySelectorAll(`.md-code-block:not([${CLAIMED}])`)) {
      if (block.closest(`[${PREVIEW}]`) !== null || block.closest(`[${MOUNT}]`) !== null)
        continue;
      const code = codeOf(block);
      if (code === "")
        continue;
      if (isForeignFence(block, code))
        continue;
      const segment = matchSegment(current.filter((candidate) => !taken.has(candidate.code)), code);
      if (segment === undefined)
        continue;
      taken.add(segment.code);
      if (defer(block, segment))
        continue;
      block.setAttribute(CLAIMED, "");
      const mount = document.createElement("div");
      mount.setAttribute(MOUNT, "");
      block.parentElement?.insertBefore(mount, block.nextSibling);
      const previewHost = document.createElement("div");
      previewHost.setAttribute(PREVIEW, "");
      block.parentElement?.insertBefore(previewHost, block);
      const preview = { host: previewHost, root: import_client2.createRoot(previewHost), shown: false };
      const claim = { block, mount, root: import_client2.createRoot(mount), code: "", reserved: segment.code, complete: false, rendered: "", painted: null, preview, owner: owner() };
      preview.timer = setTimeout(() => {
        preview.shown = true;
        renderPreview(claim);
      }, PREVIEW_DELAY_MS);
      let queued = 0;
      claim.painted = new MutationObserver(() => {
        if (queued !== 0)
          return;
        queued = requestAnimationFrame(() => {
          queued = 0;
          if (!hasPainted(mount))
            return;
          claim.painted?.disconnect();
          claim.painted = null;
          claim.block.style.display = "none";
          dropPreview(claim);
        });
      });
      claim.painted.observe(mount, { childList: true, subtree: true, characterData: true });
      claims.set(block, claim);
    }
    for (const claim of claims.values()) {
      if (!claim.block.isConnected) {
        release(claim, false);
        continue;
      }
      const rendered = codeOf(claim.block);
      if (rendered !== "" && isForeignFence(claim.block, rendered)) {
        release(claim, true);
        continue;
      }
      if (rendered === claim.rendered && claim.code !== "" && claim.complete && claim.owner === owner())
        continue;
      claim.rendered = rendered;
      const segment = matchSegment(current.filter((candidate) => candidate.code === claim.reserved || !taken.has(candidate.code)), rendered);
      if (segment === undefined) {
        if (claim.owner === owner() && claim.code.startsWith(rendered))
          continue;
        release(claim, true);
        continue;
      }
      const { code, complete } = segment;
      taken.delete(claim.reserved);
      taken.add(code);
      claim.reserved = code;
      if (code === claim.code && complete === claim.complete && claim.owner === owner())
        continue;
      claim.code = code;
      claim.complete = complete;
      claim.owner = owner();
      claim.root.render(render({ code, streaming: !complete, last: () => isLastSegment(segments(), code) }));
      renderPreview(claim);
    }
  };
  const stop = observeTranscript(sweep);
  const stopOwner = subscribeOwner?.(sweep) ?? (() => {});
  const stopLocale = subscribeLocale(() => {
    for (const claim of claims.values())
      renderPreview(claim);
  });
  return () => {
    stop();
    stopOwner();
    stopLocale();
    nearby?.disconnect();
    parked.clear();
    woken.clear();
    for (const claim of claims.values())
      release(claim, true);
  };
}

// src/client/session.ts
function selectedSessionId(ctx) {
  const uiSession = ctx.get("uiSession");
  const key = uiSession === undefined ? ctx.sessions.list.getSnapshot().current : uiSession.adapter?.current.getSnapshot().key;
  return key;
}
function chatNodes(ctx) {
  const sessionId = selectedSessionId(ctx);
  if (sessionId === undefined)
    return [];
  const binding = ctx.sessions.binding(sessionId);
  if (binding === undefined)
    return [];
  const uiConversation = ctx.get("uiConversation");
  const chat = uiConversation === undefined ? binding.session.getSnapshot()?.chat : uiConversation.binding(binding).target("chat").getSnapshot();
  if (chat === undefined)
    return [];
  return [...chat.nodes.values()];
}
function perNode(key, derive) {
  let cache = new Map;
  return (nodes) => {
    const next = new Map;
    const results = [];
    for (const node of nodes) {
      const id = key(node);
      const value = cache.get(id) ?? derive(node);
      next.set(id, value);
      results.push(value);
    }
    cache = next;
    return results;
  };
}

// node_modules/@deepseek-ai/dsh-util-workspace-path/lib/index.js
var FILE_ADDRESS_PREFIX = "dsh-resource://file/";
function encodeSegment(segment) {
  return encodeURIComponent(segment).replace(/%3A/gi, ":");
}
function encodePath(path) {
  return path.split("/").map(encodeSegment).join("/");
}
function isDriveSegment(segment) {
  return segment !== undefined && /^[A-Za-z]:$/.test(segment);
}
function sessionFileAddress(sessionId, path) {
  const normalized = path.replace(/\\/g, "/").replace(/^(?:\.\/)+/, "");
  return `${FILE_ADDRESS_PREFIX}session/${encodeSegment(sessionId)}/${encodePath(normalized)}`;
}
function parseFileAddress(address) {
  try {
    if (!address.startsWith(FILE_ADDRESS_PREFIX))
      return;
    const end = address.search(/[?#]/);
    const [scope, ...rest] = address.slice(20, end === -1 ? undefined : end).split("/");
    if (scope === "session") {
      const [id, ...segments] = rest;
      if (id === undefined || id === "" || segments.length === 0)
        return;
      return {
        scope,
        sessionId: decodeURIComponent(id),
        path: segments.map(decodeURIComponent).join("/")
      };
    }
    if (scope === "absolute") {
      const unc = rest[0] === "" && rest.length > 1;
      const segments = (unc ? rest.slice(1) : rest).map(decodeURIComponent);
      if (segments.length === 0 || segments[0] === "")
        return;
      if (unc)
        return {
          scope,
          path: `//${segments.join("/")}`
        };
      return {
        scope,
        path: isDriveSegment(segments[0]) ? segments.join("/") : `/${segments.join("/")}`
      };
    }
    return;
  } catch {
    return;
  }
}

// src/client/canvas/definition.ts
var import_dsh_client_ui_primitives2 = require("@deepseek-ai/dsh-client-ui-primitives");
var CANVAS_KIND = "ui4a-canvas";
var CANVAS_TAB_ID = "dsh-generative-ui";
function canvasIdOfAddress(address) {
  const parsed = parseFileAddress(address);
  return parsed === undefined ? null : canvasIdOf(parsed.path);
}
function isCanvasAddress(address) {
  return parseFileAddress(address)?.scope === "session" && canvasIdOfAddress(address) !== null;
}
var canvasTabDefinition = {
  id: CANVAS_TAB_ID,
  kind: CANVAS_KIND,
  keepMounted: true,
  patterns: ["*.ui4a.tsx"],
  priority: "extension",
  canOpen: isCanvasAddress,
  title: (address) => canvasIdOfAddress(address) ?? address.split("/").at(-1) ?? address
};
var CANVAS_BROWSER_KIND = "ui4a-canvases";
var CANVAS_BROWSER_ID = "dsh-generative-ui/canvases";
var canvasBrowserDefinition = (t) => ({
  id: CANVAS_BROWSER_ID,
  kind: CANVAS_BROWSER_KIND,
  title: () => t("guide.title"),
  guide: [{ id: "canvases", order: 20, title: () => t("guide.title"), description: () => t("guide.description"), icon: import_dsh_client_ui_primitives2.GuideArtworkBrowser }]
});

// src/client/canvas/body.tsx
var import_react7 = require("react");

// src/client/canvas/read.ts
var readSerial = 0;
async function listCanvasIds(cwd) {
  const response = await fetch(`${CANVAS_READ_PATH}?cwd=${encodeURIComponent(cwd)}`, { cache: "no-store" });
  if (!response.ok)
    throw new Error(`HTTP ${response.status}`);
  return await response.json();
}
async function readCanvasFile(cwd, id) {
  readSerial += 1;
  const url = `${CANVAS_READ_PATH}?cwd=${encodeURIComponent(cwd)}&id=${encodeURIComponent(id)}&r=${readSerial}`;
  const response = await fetch(url, { cache: "no-store" });
  if (response.status === 404)
    return null;
  if (!response.ok)
    throw new Error(`HTTP ${response.status}`);
  return await response.text();
}
async function readCanvasChild(cwd, id, specifier, from) {
  readSerial += 1;
  const url = `${CANVAS_READ_PATH}?cwd=${encodeURIComponent(cwd)}&id=${encodeURIComponent(id)}&child=${encodeURIComponent(specifier)}&from=${encodeURIComponent(from)}&r=${readSerial}`;
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok)
      return null;
    return { source: await response.text(), filename: response.headers.get("x-ui4a-filename") ?? `${specifier}.tsx` };
  } catch {
    return null;
  }
}

// src/client/canvas/subpages.ts
var import_react6 = require("react");
var SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*)["'](\.[^"']*)["']/;
var SPECIFIER_ALL = new RegExp(SPECIFIER, "g");
var importsSibling = (code) => SPECIFIER.test(code);
async function inlineSubPages(code, entry, read, compile, urls) {
  const sources = new Map;
  const missing = new Set;
  const specifiersIn = (source) => new Set([...source.matchAll(SPECIFIER_ALL)].map((match) => match[2]));
  let frontier = [...specifiersIn(code)].map((specifier) => ({ specifier, from: entry }));
  const entryTargets = new Map;
  while (frontier.length > 0) {
    const bodies = await Promise.all(frontier.map(async (want) => [want, await read(want.specifier, want.from)]));
    const next = [];
    for (const [want, found] of bodies) {
      const targets = want.from === entry ? entryTargets : sources.get(want.from)?.specifiers;
      if (found === null) {
        missing.add(want.specifier);
        continue;
      }
      targets?.set(want.specifier, found.filename);
      if (sources.has(found.filename))
        continue;
      sources.set(found.filename, { ...found, specifiers: new Map });
      for (const specifier of specifiersIn(found.source))
        next.push({ specifier, from: found.filename });
    }
    frontier = next;
  }
  const urlFor = new Map;
  for (const filename of sources.keys())
    urlFor.set(filename, "");
  const rewrite = (source, specifiers) => source.replace(SPECIFIER_ALL, (whole, lead, specifier) => {
    const url = urlFor.get(specifiers.get(specifier) ?? "");
    return url === undefined || url === "" ? whole : `${lead}${JSON.stringify(url)}`;
  });
  for (let progress = true;progress; ) {
    progress = false;
    const ready = [...sources].filter(([filename, found]) => urlFor.get(filename) === "" && [...found.specifiers.values()].every((dep) => urlFor.get(dep) !== ""));
    const built = await Promise.all(ready.map(async ([filename, found]) => [filename, await compile(filename, rewrite(found.source, found.specifiers))]));
    for (const [filename, compiled] of built) {
      const url = URL.createObjectURL(new Blob([compiled], { type: "text/javascript" }));
      urlFor.set(filename, url);
      urls.push(url);
      progress = true;
    }
  }
  return rewrite(code, entryTargets);
}
var needsResolve = (code, streaming) => !streaming && importsSibling(code);
var revokeAll = (urls) => {
  while (urls.length > 0)
    URL.revokeObjectURL(urls.pop());
};
var resolvedSubPageCode = (resolved, cwd, id, source) => resolved !== null && resolved.cwd === cwd && resolved.id === id && resolved.source === source ? resolved.code : source;
function useSubPages(cwd, canvas, sessionId) {
  const [resolved, setResolved] = import_react6.useState(null);
  const id = canvas?.id;
  const code = canvas?.code;
  const streaming = canvas?.streaming;
  import_react6.useEffect(() => {
    if (cwd === undefined || id === undefined || code === undefined || !needsResolve(code, streaming))
      return;
    let live = true;
    const urls = [];
    const compile = async (filename, source) => (await compiler().compile(source, { filename, importMap: { imports: localImports(sessionId) } })).code;
    inlineSubPages(code, canvasPath(id), (specifier, from) => readCanvasChild(cwd, id, specifier, from), compile, urls).then((next) => {
      if (!live)
        return void revokeAll(urls);
      setResolved({ cwd, id, source: code, code: next });
    }).catch((error) => {
      revokeAll(urls);
      if (live)
        console.error("[dsh-generative-ui] could not resolve canvas sub-pages", error);
    });
    return () => {
      live = false;
      revokeAll(urls);
      setResolved(null);
    };
  }, [cwd, id, code, streaming, sessionId]);
  if (id === undefined || code === undefined)
    return "";
  return resolvedSubPageCode(resolved, cwd, id, code);
}

// src/client/canvas/read-status.tsx
var jsx_runtime2 = require("react/jsx-runtime");
function CanvasReadStatus({ t, error, retry }) {
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    role: error ? "alert" : "status",
    style: { padding: 24, color: "var(--dsw-alias-label-secondary)" },
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("p", {
        children: t(error ? "read.error" : retry ? "read.missing" : "read.loading")
      }),
      error instanceof Error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
        children: error.message
      }),
      retry && /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        onClick: retry,
        children: t("read.retry")
      })
    ]
  });
}

// src/client/canvas/body.tsx
var jsx_runtime3 = require("react/jsx-runtime");
function CanvasBody({ useTabInfo, cwdOf, onCardError, onCardRendered, t }) {
  const { tab } = useTabInfo();
  const address = tab.contentId;
  const id = canvasIdOfAddress(address);
  const parsed = parseFileAddress(address);
  const sessionId = parsed?.scope === "session" ? parsed.sessionId : undefined;
  const cwd = sessionId === undefined ? undefined : cwdOf(sessionId);
  const [body, setBody] = import_react7.useState(null);
  const [error, setError] = import_react7.useState(null);
  const [loading, setLoading] = import_react7.useState(true);
  const [retry, setRetry] = import_react7.useState(0);
  import_react7.useEffect(() => {
    if (cwd === undefined || id === null)
      return;
    let live = true;
    setError(null);
    setLoading(true);
    setBody(null);
    readCanvasFile(cwd, id).then((code) => {
      if (live) {
        setBody(code);
        setLoading(false);
      }
    }).catch((reason) => {
      if (live) {
        setError(reason);
        setLoading(false);
      }
    });
    return () => {
      live = false;
    };
  }, [cwd, id, tab.navigation.revision, retry]);
  const resolved = useSubPages(cwd, body === null || id === null ? undefined : { id, code: body, streaming: false }, sessionId);
  const retryRead = () => {
    setBody(null);
    setError(null);
    setLoading(true);
    setRetry((n) => n + 1);
  };
  if (id === null)
    return null;
  if (error !== null)
    return /* @__PURE__ */ jsx_runtime3.jsx(CanvasReadStatus, {
      t,
      error,
      retry: retryRead
    });
  if (body === null)
    return /* @__PURE__ */ jsx_runtime3.jsx(CanvasReadStatus, {
      t,
      retry: loading ? undefined : retryRead
    });
  return /* @__PURE__ */ jsx_runtime3.jsx("div", {
    style: { boxSizing: "border-box", height: "100%", minHeight: 0, overflow: "auto", padding: "24px", display: "grid", gridTemplateRows: "minmax(100%, auto)" },
    children: /* @__PURE__ */ jsx_runtime3.jsx(GenUISurface, {
      sessionId,
      code: resolved,
      streaming: false,
      onError: (error, phase) => onCardError(error.message, phase),
      onRendered: onCardRendered
    }, `${sessionId}:${id}`)
  });
}

// src/client/canvas/browser.tsx
var import_react8 = require("react");

// src/client/canvas/collect.ts
var PATH_KEYS = ["path", "file_path", "filename", "file", "target_file"];
var CONTENT_KEYS = ["content", "contents", "text", "file_text"];
var PATCH_KEYS = ["old_str", "new_str", "old_string", "new_string", "diff", "patch", "edits", "replacements"];
var ESCAPES = { n: `
`, t: "\t", r: "\r", b: "\b", f: "\f" };
function readString(argsRaw, keys) {
  let at = -1;
  let key;
  for (const candidate of keys) {
    const found = argsRaw.indexOf(`"${candidate}"`);
    if (found !== -1 && (at === -1 || found < at)) {
      at = found;
      key = candidate;
    }
  }
  if (key === undefined)
    return;
  const colon = argsRaw.indexOf(":", at + key.length + 2);
  if (colon === -1)
    return;
  const quote = argsRaw.indexOf('"', colon + 1);
  if (quote === -1)
    return;
  let out = "";
  for (let i = quote + 1;i < argsRaw.length; i += 1) {
    const char = argsRaw[i];
    if (char === "\\") {
      const escape = argsRaw[i + 1];
      if (escape === undefined)
        return out;
      if (escape === "u") {
        const hex = argsRaw.slice(i + 2, i + 6);
        if (hex.length < 4)
          return out;
        out += String.fromCharCode(Number.parseInt(hex, 16) || 0);
        i += 5;
        continue;
      }
      out += ESCAPES[escape] ?? escape;
      i += 1;
      continue;
    }
    if (char === '"')
      return out;
    out += char;
  }
  return out;
}
function viewOf(block) {
  const name = block.call?.name ?? block.name;
  const argsRaw = block.call?.argsRaw ?? block.argsRaw;
  if (name === undefined || argsRaw === undefined)
    return null;
  return { name, argsRaw, settled: block.kind === "tool-result" };
}
function toolCallsOf(data) {
  const root = data?.root;
  if (root === undefined)
    return [];
  const found = [];
  const walk = (block) => {
    const view = viewOf(block);
    if (view !== null)
      found.push(view);
    for (const child of block.subCalls ?? [])
      walk(child);
  };
  walk(root);
  return found;
}
function collectCanvases(calls) {
  const byId = new Map;
  const stale = new Map;
  for (const call of calls) {
    const path = readString(call.argsRaw, PATH_KEYS);
    if (path === undefined)
      continue;
    const id = owningCanvasIdOf(path);
    if (id === null)
      continue;
    const code = readString(call.argsRaw, CONTENT_KEYS);
    const isWrite = code !== undefined && code !== "";
    if (!isWrite) {
      const patches = PATCH_KEYS.some((key) => call.argsRaw.includes(`"${key}"`));
      if (patches && call.settled)
        stale.set(id, (stale.get(id) ?? 0) + 1);
      continue;
    }
    byId.delete(id);
    byId.set(id, { id, code, streaming: !call.settled });
    stale.delete(id);
  }
  for (const id of stale.keys())
    if (!byId.has(id))
      byId.set(id, { id, code: "", streaming: false });
  return { canvases: [...byId.values()], stale };
}

// src/client/canvas/auto-open.ts
var OPAQUE_WRITE = /"(?:code|command)"\s*:[\s\S]*canvases/;
var openSignature = (id, collected) => {
  const canvas = collected.canvases.find((entry) => entry.id === id);
  const stale = collected.stale.get(id) ?? 0;
  return canvas === undefined ? `stale:${stale}` : canvas.streaming ? "streaming" : `s${stale}:c${canvas.code.length}`;
};
var callsKeyOf = (views) => `${views.length}:${views.reduce((total, call) => total + call.argsRaw.length + (call.settled ? 1 : 0), 0)}`;
function createCanvasAutoOpen({ calls, sessionId, open, cwd, list }) {
  const opened = new Map;
  const listings = new Map;
  const listingFor = (session) => {
    const existing = listings.get(session);
    if (existing !== undefined)
      return existing;
    const fresh = { listed: null, marker: 0, queued: null, inFlight: false };
    listings.set(session, fresh);
    return fresh;
  };
  let callsKey = null;
  let collected = collectCanvases([]);
  let opaqueAfter = -1;
  const relist = (session, settledOpaque, root) => {
    if (list === undefined)
      return;
    const state = listingFor(session);
    if (state.inFlight) {
      if (state.queued === null || settledOpaque > state.queued.marker)
        state.queued = { marker: settledOpaque, root };
      return;
    }
    if (settledOpaque === state.marker)
      return;
    state.inFlight = true;
    const drain = () => {
      const next = state.queued;
      state.queued = null;
      if (next !== null)
        relist(session, next.marker, next.root);
    };
    list(root).then((ids) => {
      state.inFlight = false;
      state.marker = settledOpaque;
      const known = state.listed;
      const fresh = known === null ? [] : ids.filter((id) => !known.has(id));
      state.listed = new Set(ids);
      for (const id of fresh)
        open(session, id);
      drain();
    }).catch((error) => {
      state.inFlight = false;
      console.error("[dsh-generative-ui] could not list canvases", error);
      drain();
    });
  };
  const sweep = () => {
    const allCalls = calls();
    const key = callsKeyOf(allCalls);
    if (key !== callsKey) {
      callsKey = key;
      collected = collectCanvases(allCalls);
      opaqueAfter = allCalls.filter((call) => call.settled && OPAQUE_WRITE.test(call.argsRaw)).length;
    }
    const session = sessionId();
    if (session === undefined)
      return;
    const ids = new Set([...collected.canvases.map((canvas) => canvas.id), ...collected.stale.keys()]);
    for (const id of ids) {
      const signature = openSignature(id, collected);
      if (signature === "streaming")
        continue;
      const mapKey = `${session}\x00${id}`;
      if (opened.get(mapKey) === signature)
        continue;
      opened.set(mapKey, signature);
      open(session, id);
    }
    const root = cwd?.();
    if (root !== undefined)
      relist(session, opaqueAfter, root);
  };
  return { sweep };
}
function startCanvasAutoOpen(options) {
  return observeTranscript(createCanvasAutoOpen(options).sweep);
}
var canvasAddress = (sessionId, id) => sessionFileAddress(sessionId, canvasPath(id));

// src/client/canvas/browser.tsx
var jsx_runtime4 = require("react/jsx-runtime");
var ROW = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  width: "100%",
  padding: "8px 12px",
  border: 0,
  borderRadius: 8,
  background: "transparent",
  color: "var(--dsw-alias-label-primary)",
  font: "inherit",
  textAlign: "left",
  cursor: "pointer"
};
var HOVER = "var(--dsw-alias-interactive-bg-hover)";
function CanvasBrowser({ useTabInfo, sessionId, cwdOf, t }) {
  const { tab } = useTabInfo();
  const cwd = cwdOf(String(sessionId));
  const [ids, setIds] = import_react8.useState(null);
  const [error, setError] = import_react8.useState(null);
  const [retry, setRetry] = import_react8.useState(0);
  import_react8.useEffect(() => {
    if (cwd === undefined)
      return;
    let live = true;
    setIds(null);
    setError(null);
    listCanvasIds(cwd).then((found) => {
      if (live)
        setIds(found);
    }).catch((reason) => {
      if (live)
        setError(reason);
    });
    return () => {
      live = false;
    };
  }, [cwd, retry]);
  if (cwd === undefined)
    return null;
  if (error !== null)
    return /* @__PURE__ */ jsx_runtime4.jsx(CanvasReadStatus, {
      t,
      error,
      retry: () => setRetry((n) => n + 1)
    });
  if (ids === null)
    return /* @__PURE__ */ jsx_runtime4.jsx(CanvasReadStatus, {
      t
    });
  if (ids.length === 0) {
    return /* @__PURE__ */ jsx_runtime4.jsxs("div", {
      style: { padding: 24, color: "var(--dsw-alias-label-secondary)", fontSize: 13, lineHeight: "20px" },
      children: [
        /* @__PURE__ */ jsx_runtime4.jsx("div", {
          style: { color: "var(--dsw-alias-label-primary)", fontWeight: 500, marginBottom: 4 },
          children: t("empty.title")
        }),
        /* @__PURE__ */ jsx_runtime4.jsx("div", {
          children: t("empty.body")
        })
      ]
    });
  }
  return /* @__PURE__ */ jsx_runtime4.jsx("div", {
    style: { padding: 8 },
    children: ids.map((id) => /* @__PURE__ */ jsx_runtime4.jsx("button", {
      type: "button",
      style: ROW,
      onMouseEnter: (event) => void (event.currentTarget.style.background = HOVER),
      onMouseLeave: (event) => void (event.currentTarget.style.background = "transparent"),
      onFocus: (event) => void (event.currentTarget.style.background = HOVER),
      onBlur: (event) => void (event.currentTarget.style.background = "transparent"),
      onClick: () => tab.actions.openResource(canvasAddress(String(sessionId), id)),
      children: /* @__PURE__ */ jsx_runtime4.jsx("span", {
        style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
        children: id
      })
    }, id))
  });
}

// src/client/canvas/locales.ts
var NS = "ui4aCanvas";
var zh = {
  "guide.title": "画布",
  "guide.description": "浏览工作区里的 canvas",
  "empty.title": "还没有 canvas",
  "empty.body": "让模型写一个到 .dsh/ui4a/canvases/，它会出现在这里。",
  "read.error": "无法读取画布",
  "read.loading": "正在读取画布…",
  "read.missing": "画布文件尚未生成，或已被移除。",
  "read.retry": "重试"
};
var en = {
  "guide.title": "Canvases",
  "guide.description": "Browse the canvases in this workspace",
  "empty.title": "No canvases yet",
  "empty.body": "Ask the model to write one into .dsh/ui4a/canvases/ and it will show up here.",
  "read.error": "Could not read canvases",
  "read.loading": "Loading canvases…",
  "read.missing": "The canvas file has not been written yet, or was removed.",
  "read.retry": "Retry"
};

// src/client/index.ts
var inject = ["sessions", "locale"];
function apply(ctx) {
  const sessions = ctx.sessions;
  const currentSession = () => selectedSessionId(ctx);
  warmCompiler();
  const segmentsOf = perNode((node) => `${node.anchorSeq}:${textOf(node).length}`, (node) => parseUi4aSegments(textOf(node)));
  const segments = () => segmentsOf(chatNodes(ctx)).flat();
  const fencesOf = perNode((node) => `${node.key ?? node.anchorSeq}:${textOf(node).length}`, (node) => parseFences(textOf(node)));
  const fencesByKey = () => {
    const nodes = chatNodes(ctx);
    const parsed = fencesOf(nodes);
    const byKey = new Map;
    for (let index = 0;index < nodes.length; index += 1) {
      const key = nodes[index]?.key;
      if (key !== undefined)
        byKey.set(key, parsed[index] ?? []);
    }
    return byKey;
  };
  const callsOf = perNode((node) => `${node.anchorSeq}:${callsKeyOf2(node)}`, (node) => node.kind === "tool-call" ? toolCallsOf(node.data) : []);
  const calls = () => {
    const nodes = chatNodes(ctx);
    return callsOf(nodes).map((calls, index) => ({ calls, seq: nodes[index]?.anchorSeq ?? 0 })).toSorted((a, b) => a.seq - b.seq).flatMap((entry) => entry.calls);
  };
  const cwd = (owner) => {
    const id = owner ?? currentSession();
    const byId = sessions.list.getSnapshot().byId;
    return id === undefined ? undefined : byId[id]?.cwd;
  };
  const sessionId = () => currentSession() ?? "";
  ctx.effect(() => disposeRegistry, "dsh-generative-ui: blob module URLs");
  ctx.effect(() => () => cancelPendingReport(), "dsh-generative-ui: pending error report");
  ctx.effect(() => () => {
    disposeCompiler();
    dropSharedCompiler();
  }, "dsh-generative-ui: tsx wasm instance");
  ctx.inject(["conversation"], (scoped) => {
    scoped.effect(() => {
      const release = registerUi4aHost({
        cwd,
        sessionId,
        send: (text, owner) => {
          const id = owner ?? currentSession();
          const store = scoped.sessions;
          const byId = store.list.getSnapshot().byId;
          const ownerId = id;
          const session = ownerId === undefined || byId[ownerId] === undefined ? undefined : store.scope(ownerId);
          if (session === undefined)
            throw new Error("[dsh-generative-ui] $dsh/chat: owning session is unavailable");
          session.inject(["conversation"], (addressed) => {
            addressed.conversation.send(text).catch((error) => console.error("[dsh-generative-ui] $dsh/chat send failed", error));
          });
        }
      });
      return () => {
        release();
        releaseBindings();
      };
    }, "dsh-generative-ui: $dsh host");
  });
  const sendToModel = (report) => {
    const id = currentSession();
    if (id === undefined)
      return;
    fetch(`${CARD_ERROR_PATH}?session=${encodeURIComponent(id)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(report ?? {})
    }).catch((error) => console.error("[dsh-generative-ui] card error report failed", error));
  };
  let sidebarArrived = false;
  ctx.inject(["slots", "sidebarRightTabs", "sidebarRight"], (scoped) => {
    sidebarArrived = true;
    const slots = scoped.slots;
    const cwdOf = (id) => {
      const byId = scoped.sessions.list.getSnapshot().byId;
      return byId[id]?.cwd;
    };
    scoped.effect(() => scoped.locale.register(NS, { zh, en }), "dsh-generative-ui: canvas copy");
    scoped.effect(() => scoped.sidebarRightTabs.register(canvasTabDefinition), "dsh-generative-ui: canvas tab type");
    scoped.effect(() => scoped.sidebarRightTabs.register(canvasBrowserDefinition(scoped.locale.bind(NS))), "dsh-generative-ui: canvas browser type");
    scoped.effect(() => slots.inject("sidebar.right.pane.tab", () => slots.register({
      name: "sidebar.right.pane.tab",
      key: CANVAS_TAB_ID,
      registrant: "dsh-generative-ui: canvas tab body",
      locale: NS,
      inject: () => ({
        cwdOf,
        onCardError: (message, phase) => reportCardError(sendToModel, message, phase),
        onCardRendered: cardRendered
      })
    }, CanvasBody)), "dsh-generative-ui: canvas tab body");
    scoped.effect(() => slots.inject("sidebar.right.pane.tab", () => slots.register({
      name: "sidebar.right.pane.tab",
      key: CANVAS_BROWSER_ID,
      registrant: "dsh-generative-ui: canvas browser",
      locale: NS,
      inject: () => ({ cwdOf })
    }, CanvasBrowser)), "dsh-generative-ui: canvas browser");
    scoped.effect(() => startCanvasAutoOpen({
      calls,
      sessionId: currentSession,
      cwd,
      list: listCanvasIds,
      open: (session, id) => {
        try {
          scoped.sidebarRight.openResource(canvasAddress(session, id));
        } catch (error) {
          console.error("[dsh-generative-ui] could not open canvas", id, error);
        }
      }
    }), "dsh-generative-ui: canvas auto-open");
  });
  ctx.effect(() => {
    const timer = setTimeout(() => {
      if (!sidebarArrived)
        console.warn("[dsh-generative-ui] no right Sidebar on this host — canvases have nowhere to render.");
    }, 5000);
    return () => clearTimeout(timer);
  }, "dsh-generative-ui: canvas tab availability");
  ctx.effect(() => claimInlineFences({
    segments,
    fences: fencesByKey,
    t: ctx.locale.bind("common"),
    subscribeLocale: (refresh) => ctx.locale.subscribe(refresh),
    owner: sessionId,
    subscribeOwner: (refresh) => {
      const selected = ctx.get("uiSession");
      const primary = selected?.adapter?.current.subscribe?.(refresh);
      if (primary !== undefined)
        return primary;
      const list = sessions.list;
      return list.subscribe?.(refresh) ?? (() => {});
    },
    render: ({ code, streaming, last }) => import_react9.createElement(GenUISurface, { key: sessionId(), sessionId: sessionId(), code, streaming, onError: (error, phase) => reportCardError(sendToModel, error.message, phase, last), onRendered: (restored) => cardRendered(restored, last) })
  }), "dsh-generative-ui: inline fences");
}
function textOf(node) {
  const blocks = node.data?.blocks;
  if (blocks === undefined)
    return "";
  let text = "";
  for (const block of blocks)
    if (block.kind === "text" && block.text !== undefined)
      text += block.text;
  return text;
}
function callsKeyOf2(node) {
  const parts = [];
  const walk = (block) => {
    if (block === undefined)
      return;
    parts.push(`${(block.call?.argsRaw ?? block.argsRaw)?.length ?? 0}${block.kind === "tool-result" ? "!" : ""}`);
    for (const child of block.subCalls ?? [])
      walk(child);
  };
  walk(node.data?.root);
  return parts.join(",");
}

return module.exports; } });

//# debugId=9CED66BF3DCE790564756E2164756E21
//# sourceMappingURL=client.js.map
