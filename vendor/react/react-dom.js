/* React 19.3.1, github.com/facebook/react, licencja MIT (plik LICENSE obok). Złożone z kodu źródłowego skryptem zloz.mjs */
import {
  DiscreteEventPriority,
  ReactDOMSharedInternals_default,
  createPortal,
  isValidContainer,
  requestFormReset,
  useFormState,
  useFormStatus
} from "./wspolne-34DNA5G6.js";
import {
  ReactVersion_default
} from "./wspolne-IAOYXTCO.js";
import {
  REACT_RECOVERABLE_TYPE,
  ReactSharedInternalsClient_default,
  __export
} from "./wspolne-K4VFGEN4.js";

// ../facebook/react/packages/react-dom/index.js
var react_dom_exports = {};
__export(react_dom_exports, {
  __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: () => ReactDOMSharedInternals_default,
  browser: () => browser2,
  createPortal: () => createPortal2,
  flushSync: () => flushSync,
  preconnect: () => preconnect,
  prefetchDNS: () => prefetchDNS,
  preinit: () => preinit,
  preinitModule: () => preinitModule,
  preload: () => preload,
  preloadModule: () => preloadModule,
  requestFormReset: () => requestFormReset,
  unstable_batchedUpdates: () => batchedUpdates,
  useFormState: () => useFormState,
  useFormStatus: () => useFormStatus,
  version: () => ReactVersion_default
});

// ../facebook/react/packages/react-dom/src/shared/ReactDOMFlushSync.js
function flushSyncImpl(fn) {
  let previousTransition = ReactSharedInternalsClient_default.T, previousUpdatePriority = ReactDOMSharedInternals_default.p;
  try {
    return ReactSharedInternalsClient_default.T = null, ReactDOMSharedInternals_default.p = DiscreteEventPriority, fn ? fn() : void 0;
  } finally {
    ReactSharedInternalsClient_default.T = previousTransition, ReactDOMSharedInternals_default.p = previousUpdatePriority;
    let wasInRender = ReactDOMSharedInternals_default.d.f();
  }
}
function flushSyncErrorInBuildsThatSupportLegacyMode() {
  throw new Error(
    "Expected this build of React to not support legacy mode but it does. This is a bug in React."
  );
}
var flushSync = flushSyncImpl;

// ../facebook/react/packages/react-dom-bindings/src/shared/crossOriginStrings.js
function getCrossOriginString(input) {
  if (typeof input == "string")
    return input === "use-credentials" ? input : "";
}
function getCrossOriginStringAs(as, input) {
  if (as === "font")
    return "";
  if (typeof input == "string")
    return input === "use-credentials" ? input : "";
}

// ../facebook/react/packages/react-dom/src/shared/ReactDOMFloat.js
function prefetchDNS(href) {
  typeof href == "string" && ReactDOMSharedInternals_default.d.D(
    /* prefetchDNS */
    href
  );
}
function preconnect(href, options) {
  if (typeof href == "string") {
    let crossOrigin = options ? getCrossOriginString(options.crossOrigin) : null;
    ReactDOMSharedInternals_default.d.C(
      /* preconnect */
      href,
      crossOrigin
    );
  }
}
function preload(href, options) {
  if (typeof href == "string" && // We check existence because we cannot enforce this function is actually called with the stated type
  typeof options == "object" && // $FlowFixMe[invalid-compare]
  options !== null && typeof options.as == "string") {
    let as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
    ReactDOMSharedInternals_default.d.L(
      /* preload */
      href,
      as,
      {
        crossOrigin,
        integrity: typeof options.integrity == "string" ? options.integrity : void 0,
        nonce: typeof options.nonce == "string" ? options.nonce : void 0,
        type: typeof options.type == "string" ? options.type : void 0,
        fetchPriority: typeof options.fetchPriority == "string" ? options.fetchPriority : void 0,
        referrerPolicy: typeof options.referrerPolicy == "string" ? options.referrerPolicy : void 0,
        imageSrcSet: typeof options.imageSrcSet == "string" ? options.imageSrcSet : void 0,
        imageSizes: typeof options.imageSizes == "string" ? options.imageSizes : void 0,
        media: typeof options.media == "string" ? options.media : void 0
      }
    );
  }
}
function preloadModule(href, options) {
  if (typeof href == "string")
    if (options) {
      let crossOrigin = getCrossOriginStringAs(
        options.as,
        options.crossOrigin
      );
      ReactDOMSharedInternals_default.d.m(
        /* preloadModule */
        href,
        {
          as: typeof options.as == "string" && options.as !== "script" ? options.as : void 0,
          crossOrigin,
          integrity: typeof options.integrity == "string" ? options.integrity : void 0,
          nonce: typeof options.nonce == "string" ? options.nonce : void 0,
          fetchPriority: typeof options.fetchPriority == "string" ? options.fetchPriority : void 0
        }
      );
    } else
      ReactDOMSharedInternals_default.d.m(
        /* preloadModule */
        href
      );
}
function preinit(href, options) {
  if (typeof href == "string" && options && typeof options.as == "string") {
    let as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = typeof options.integrity == "string" ? options.integrity : void 0, fetchPriority = typeof options.fetchPriority == "string" ? options.fetchPriority : void 0;
    as === "style" ? ReactDOMSharedInternals_default.d.S(
      /* preinitStyle */
      href,
      typeof options.precedence == "string" ? options.precedence : void 0,
      {
        crossOrigin,
        integrity,
        fetchPriority
      }
    ) : as === "script" && ReactDOMSharedInternals_default.d.X(
      /* preinitScript */
      href,
      {
        crossOrigin,
        integrity,
        fetchPriority,
        nonce: typeof options.nonce == "string" ? options.nonce : void 0
      }
    );
  }
}
function preinitModule(href, options) {
  if (typeof href == "string")
    if (typeof options == "object" && options !== null) {
      if (options.as == null || options.as === "script") {
        let crossOrigin = getCrossOriginStringAs(
          options.as,
          options.crossOrigin
        );
        ReactDOMSharedInternals_default.d.M(
          /* preinitModuleScript */
          href,
          {
            crossOrigin,
            integrity: typeof options.integrity == "string" ? options.integrity : void 0,
            nonce: typeof options.nonce == "string" ? options.nonce : void 0,
            fetchPriority: typeof options.fetchPriority == "string" ? options.fetchPriority : void 0
          }
        );
      }
    } else options == null && ReactDOMSharedInternals_default.d.M(
      /* preinitModuleScript */
      href
    );
}

// ../facebook/react/packages/react-dom/src/shared/ReactDOMBrowser.js
var browserImpl = function(reason) {
  return {
    $$typeof: REACT_RECOVERABLE_TYPE,
    _reason: reason
  };
}, browser2 = browserImpl;

// ../facebook/react/packages/react-dom/src/shared/ReactDOM.js
function batchedUpdates(fn, a) {
  return fn(a);
}
function createPortal2(children, container, key = null) {
  if (!isValidContainer(container))
    throw new Error("Target container is not a DOM element.");
  return createPortal(children, container, null, key);
}

// calosc:react-dom
var react_dom_default = react_dom_exports;
export {
  ReactDOMSharedInternals_default as __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
  browser2 as browser,
  createPortal2 as createPortal,
  react_dom_default as default,
  flushSync,
  preconnect,
  prefetchDNS,
  preinit,
  preinitModule,
  preload,
  preloadModule,
  requestFormReset,
  batchedUpdates as unstable_batchedUpdates,
  useFormState,
  useFormStatus,
  ReactVersion_default as version
};
