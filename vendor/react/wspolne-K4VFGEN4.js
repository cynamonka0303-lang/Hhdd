/* React 19.3.1, github.com/facebook/react, licencja MIT (plik LICENSE obok). Złożone z kodu źródłowego skryptem zloz.mjs */
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// ../facebook/react/packages/shared/ReactSymbols.js
var REACT_LEGACY_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.element"), REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for(
  "react.transitional.element"
), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for(
  "react.suspense_list"
), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_SCOPE_TYPE = /* @__PURE__ */ Symbol.for("react.scope"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_LEGACY_HIDDEN_TYPE = /* @__PURE__ */ Symbol.for(
  "react.legacy_hidden"
), REACT_TRACING_MARKER_TYPE = /* @__PURE__ */ Symbol.for(
  "react.tracing_marker"
), REACT_MEMO_CACHE_SENTINEL = /* @__PURE__ */ Symbol.for(
  "react.memo_cache_sentinel"
), REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for(
  "react.view_transition"
), REACT_RECOVERABLE_TYPE = /* @__PURE__ */ Symbol.for("react.recoverable"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, FAUX_ITERATOR_SYMBOL = "@@iterator";
function getIteratorFn(maybeIterable) {
  if (maybeIterable === null || typeof maybeIterable != "object")
    return null;
  let maybeIterator = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable[FAUX_ITERATOR_SYMBOL];
  return typeof maybeIterator == "function" ? maybeIterator : null;
}
var ASYNC_ITERATOR = Symbol.asyncIterator, REACT_OPTIMISTIC_KEY = /* @__PURE__ */ Symbol.for(
  "react.optimistic_key"
);

// ../facebook/react/packages/react/src/ReactSharedInternalsClient.js
var ReactSharedInternals = {
  H: null,
  A: null,
  T: null,
  S: null
};
!1;
var ReactSharedInternalsClient_default = ReactSharedInternals;

export {
  __export,
  REACT_LEGACY_ELEMENT_TYPE,
  REACT_ELEMENT_TYPE,
  REACT_PORTAL_TYPE,
  REACT_FRAGMENT_TYPE,
  REACT_STRICT_MODE_TYPE,
  REACT_PROFILER_TYPE,
  REACT_CONSUMER_TYPE,
  REACT_CONTEXT_TYPE,
  REACT_FORWARD_REF_TYPE,
  REACT_SUSPENSE_TYPE,
  REACT_SUSPENSE_LIST_TYPE,
  REACT_MEMO_TYPE,
  REACT_LAZY_TYPE,
  REACT_SCOPE_TYPE,
  REACT_ACTIVITY_TYPE,
  REACT_LEGACY_HIDDEN_TYPE,
  REACT_TRACING_MARKER_TYPE,
  REACT_MEMO_CACHE_SENTINEL,
  REACT_VIEW_TRANSITION_TYPE,
  REACT_RECOVERABLE_TYPE,
  getIteratorFn,
  ASYNC_ITERATOR,
  REACT_OPTIMISTIC_KEY,
  ReactSharedInternalsClient_default
};
