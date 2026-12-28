/* React 19.3.1, github.com/facebook/react, licencja MIT (plik LICENSE obok). Złożone z kodu źródłowego skryptem zloz.mjs */
import {
  assign_default,
  cloneAndReplaceKey,
  cloneElement,
  createElement,
  isArray_default,
  isValidElement
} from "./wspolne-HSCY27DZ.js";
import {
  ReactVersion_default,
  noop
} from "./wspolne-IAOYXTCO.js";
import {
  REACT_ACTIVITY_TYPE,
  REACT_CONSUMER_TYPE,
  REACT_CONTEXT_TYPE,
  REACT_ELEMENT_TYPE,
  REACT_FORWARD_REF_TYPE,
  REACT_FRAGMENT_TYPE,
  REACT_LAZY_TYPE,
  REACT_MEMO_TYPE,
  REACT_OPTIMISTIC_KEY,
  REACT_PORTAL_TYPE,
  REACT_PROFILER_TYPE,
  REACT_STRICT_MODE_TYPE,
  REACT_SUSPENSE_TYPE,
  REACT_VIEW_TRANSITION_TYPE,
  ReactSharedInternalsClient_default,
  __export,
  getIteratorFn
} from "./wspolne-K4VFGEN4.js";

// ../facebook/react/packages/react/src/ReactNoopUpdateQueue.js
var ReactNoopUpdateQueue = {
  /**
   * Checks whether or not this composite component is mounted.
   * @param {ReactClass} publicInstance The instance we want to test.
   * @return {boolean} True if mounted, false otherwise.
   * @protected
   * @final
   */
  isMounted: function(publicInstance) {
    return !1;
  },
  /**
   * Forces an update. This should only be invoked when it is known with
   * certainty that we are **not** in a DOM transaction.
   *
   * You may want to call this when you know that some deeper aspect of the
   * component's state has changed but `setState` was not called.
   *
   * This will not invoke `shouldComponentUpdate`, but it will invoke
   * `componentWillUpdate` and `componentDidUpdate`.
   *
   * @param {ReactClass} publicInstance The instance that should rerender.
   * @param {?function} callback Called after component is updated.
   * @param {?string} callerName name of the calling function in the public API.
   * @internal
   */
  enqueueForceUpdate: function(publicInstance, callback, callerName) {
  },
  /**
   * Replaces all of the state. Always use this or `setState` to mutate state.
   * You should treat `this.state` as immutable.
   *
   * There is no guarantee that `this.state` will be immediately updated, so
   * accessing `this.state` after calling this method may return the old value.
   *
   * @param {ReactClass} publicInstance The instance that should rerender.
   * @param {object} completeState Next state.
   * @param {?function} callback Called after component is updated.
   * @param {?string} callerName name of the calling function in the public API.
   * @internal
   */
  enqueueReplaceState: function(publicInstance, completeState, callback, callerName) {
  },
  /**
   * Sets a subset of the state. This only exists because _pendingState is
   * internal. This provides a merging strategy that is not available to deep
   * properties which is confusing. TODO: Expose pendingState or don't use it
   * during the merge.
   *
   * @param {ReactClass} publicInstance The instance that should rerender.
   * @param {object} partialState Next partial state to be merged with state.
   * @param {?function} callback Called after component is updated.
   * @param {?string} Name of the calling function in the public API.
   * @internal
   */
  enqueueSetState: function(publicInstance, partialState, callback, callerName) {
  }
}, ReactNoopUpdateQueue_default = ReactNoopUpdateQueue;

// ../facebook/react/packages/react/src/ReactBaseClasses.js
var emptyObject = {};
function Component(props, context, updater) {
  this.props = props, this.context = context, this.refs = emptyObject, this.updater = updater || ReactNoopUpdateQueue_default;
}
Component.prototype.isReactComponent = {};
Component.prototype.setState = function(partialState, callback) {
  if (typeof partialState != "object" && typeof partialState != "function" && partialState != null)
    throw new Error(
      "takes an object of state variables to update or a function which returns an object of state variables."
    );
  this.updater.enqueueSetState(this, partialState, callback, "setState");
};
Component.prototype.forceUpdate = function(callback) {
  this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
};
function ComponentDummy() {
}
ComponentDummy.prototype = Component.prototype;
function PureComponent(props, context, updater) {
  this.props = props, this.context = context, this.refs = emptyObject, this.updater = updater || ReactNoopUpdateQueue_default;
}
var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
pureComponentPrototype.constructor = PureComponent;
assign_default(pureComponentPrototype, Component.prototype);
pureComponentPrototype.isPureReactComponent = !0;

// ../facebook/react/packages/react/src/ReactCreateRef.js
function createRef() {
  return {
    current: null
  };
}

// ../facebook/react/packages/react/src/ReactContext.js
function createContext(defaultValue) {
  let context = {
    $$typeof: REACT_CONTEXT_TYPE,
    // As a workaround to support multiple concurrent renderers, we categorize
    // some renderers as primary and others as secondary. We only expect
    // there to be two concurrent renderers at most: React Native (primary) and
    // Fabric (secondary); React DOM (primary) and React ART (secondary).
    // Secondary renderers store their context values on separate fields.
    _currentValue: defaultValue,
    _currentValue2: defaultValue,
    // Used to track how many concurrent renderers this context currently
    // supports within in a single renderer. Such as parallel server rendering.
    _threadCount: 0,
    // These are circular
    Provider: null,
    Consumer: null
  };
  return context.Provider = context, context.Consumer = {
    $$typeof: REACT_CONSUMER_TYPE,
    _context: context
  }, context;
}

// ../facebook/react/packages/react/src/ReactLazy.js
var Uninitialized = -1, Pending = 0, Resolved = 1, Rejected = 2;
function lazyInitializer(payload) {
  if (payload._status === Uninitialized) {
    let resolveDebugValue = null, rejectDebugValue = null, ctor = payload._result, thenable = ctor();
    if (thenable.then(
      (moduleObject) => {
        if (payload._status === Pending || payload._status === Uninitialized) {
          let resolved = payload;
          if (resolved._status = Resolved, resolved._result = moduleObject, thenable.status === void 0) {
            let fulfilledThenable = thenable;
            fulfilledThenable.status = "fulfilled", fulfilledThenable.value = moduleObject;
          }
        }
      },
      (error) => {
        if (payload._status === Pending || payload._status === Uninitialized) {
          let rejected = payload;
          if (rejected._status = Rejected, rejected._result = error, thenable.status === void 0) {
            let rejectedThenable = thenable;
            rejectedThenable.status = "rejected", rejectedThenable.reason = error;
          }
        }
      }
    ), payload._status === Uninitialized) {
      let pending = payload;
      pending._status = Pending, pending._result = thenable;
    }
  }
  if (payload._status === Resolved)
    return payload._result.default;
  throw payload._result;
}
function lazy(ctor) {
  return {
    $$typeof: REACT_LAZY_TYPE,
    _payload: {
      // We use these fields to store the result.
      _status: Uninitialized,
      _result: ctor
    },
    _init: lazyInitializer
  };
}

// ../facebook/react/packages/react/src/ReactForwardRef.js
function forwardRef(render) {
  return {
    $$typeof: REACT_FORWARD_REF_TYPE,
    render
  };
}

// ../facebook/react/packages/react/src/ReactMemo.js
function memo(type, compare) {
  return {
    $$typeof: REACT_MEMO_TYPE,
    type,
    compare: compare === void 0 ? null : compare
  };
}

// ../facebook/react/packages/react/src/ReactCacheImpl.js
var UNTERMINATED = 0, TERMINATED = 1, ERRORED = 2;
function createCacheRoot() {
  return /* @__PURE__ */ new WeakMap();
}
function createCacheNode() {
  return {
    s: UNTERMINATED,
    // status, represents whether the cached computation returned a value or threw an error
    v: void 0,
    // value, either the cached result or an error, depending on s
    o: null,
    // object cache, a WeakMap where non-primitive arguments are stored
    p: null
    // primitive cache, a regular Map where primitive arguments are stored.
  };
}
function cache(fn) {
  return function() {
    let dispatcher = ReactSharedInternalsClient_default.A;
    if (!dispatcher)
      return fn.apply(null, arguments);
    let fnMap = dispatcher.getCacheForType(
      createCacheRoot
    ), fnNode = fnMap.get(fn), cacheNode;
    fnNode === void 0 ? (cacheNode = createCacheNode(), fnMap.set(fn, cacheNode)) : cacheNode = fnNode;
    for (let i = 0, l = arguments.length; i < l; i++) {
      let arg = arguments[i];
      if (typeof arg == "function" || // $FlowFixMe[invalid-compare]
      typeof arg == "object" && arg !== null) {
        let objectCache = cacheNode.o;
        objectCache === null && (cacheNode.o = objectCache = /* @__PURE__ */ new WeakMap());
        let objectNode = objectCache.get(arg);
        objectNode === void 0 ? (cacheNode = createCacheNode(), objectCache.set(arg, cacheNode)) : cacheNode = objectNode;
      } else {
        let primitiveCache = cacheNode.p;
        primitiveCache === null && (cacheNode.p = primitiveCache = /* @__PURE__ */ new Map());
        let primitiveNode = primitiveCache.get(arg);
        primitiveNode === void 0 ? (cacheNode = createCacheNode(), primitiveCache.set(arg, cacheNode)) : cacheNode = primitiveNode;
      }
    }
    if (cacheNode.s === TERMINATED)
      return cacheNode.v;
    if (cacheNode.s === ERRORED)
      throw cacheNode.v;
    try {
      let result = fn.apply(null, arguments), terminatedNode = cacheNode;
      return terminatedNode.s = TERMINATED, terminatedNode.v = result, result;
    } catch (error) {
      let erroredNode = cacheNode;
      throw erroredNode.s = ERRORED, erroredNode.v = error, error;
    }
  };
}
function cacheSignal() {
  let dispatcher = ReactSharedInternalsClient_default.A;
  return dispatcher ? dispatcher.cacheSignal() : null;
}

// ../facebook/react/packages/react/src/ReactCacheClient.js
function noopCache(fn) {
  return function() {
    return fn.apply(null, arguments);
  };
}
var cache2 = noopCache;
function noopCacheSignal() {
  return null;
}
var cacheSignal2 = noopCacheSignal;

// ../facebook/react/packages/react/src/ReactHooks.js
function resolveDispatcher() {
  return ReactSharedInternalsClient_default.H;
}
function useContext(Context) {
  return resolveDispatcher().useContext(Context);
}
function useState(initialState) {
  return resolveDispatcher().useState(initialState);
}
function useReducer(reducer, initialArg, init) {
  return resolveDispatcher().useReducer(reducer, initialArg, init);
}
function useRef(initialValue) {
  return resolveDispatcher().useRef(initialValue);
}
function useEffect(create, deps) {
  return resolveDispatcher().useEffect(create, deps);
}
function useInsertionEffect(create, deps) {
  return resolveDispatcher().useInsertionEffect(create, deps);
}
function useLayoutEffect(create, deps) {
  return resolveDispatcher().useLayoutEffect(create, deps);
}
function useCallback(callback, deps) {
  return resolveDispatcher().useCallback(callback, deps);
}
function useMemo(create, deps) {
  return resolveDispatcher().useMemo(create, deps);
}
function useImperativeHandle(ref, create, deps) {
  return resolveDispatcher().useImperativeHandle(ref, create, deps);
}
function useDebugValue(value, formatterFn) {
}
function useTransition() {
  return resolveDispatcher().useTransition();
}
function useDeferredValue(value, initialValue) {
  return resolveDispatcher().useDeferredValue(value, initialValue);
}
function useId() {
  return resolveDispatcher().useId();
}
function useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
  return resolveDispatcher().useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}
function useCacheRefresh() {
  return resolveDispatcher().useCacheRefresh();
}
function use(usable) {
  return resolveDispatcher().use(usable);
}
function useMemoCache(size) {
  return resolveDispatcher().useMemoCache(size);
}
function useEffectEvent(callback) {
  return resolveDispatcher().useEffectEvent(callback);
}
function useOptimistic(passthrough, reducer) {
  return resolveDispatcher().useOptimistic(passthrough, reducer);
}
function useActionState(action, initialState, permalink) {
  return resolveDispatcher().useActionState(action, initialState, permalink);
}

// ../facebook/react/packages/shared/reportGlobalError.js
var reportGlobalError = typeof reportError == "function" ? (
  // In modern browsers, reportError will dispatch an error event,
  // emulating an uncaught JavaScript error.
  reportError
) : (error) => {
  if (typeof window == "object" && typeof window.ErrorEvent == "function") {
    let message = typeof error == "object" && error !== null && typeof error.message == "string" ? (
      // eslint-disable-next-line react-internal/safe-string-coercion
      String(error.message)
    ) : (
      // eslint-disable-next-line react-internal/safe-string-coercion
      String(error)
    ), event = new window.ErrorEvent("error", {
      bubbles: !0,
      cancelable: !0,
      message,
      error
    });
    if (!window.dispatchEvent(event))
      return;
  } else if (typeof process == "object" && // $FlowFixMe[method-unbinding]
  typeof process.emit == "function") {
    process.emit("uncaughtException", error);
    return;
  }
  console.error(error);
}, reportGlobalError_default = reportGlobalError;

// ../facebook/react/packages/react/src/ReactStartTransition.js
function startTransition(scope, options) {
  let prevTransition = ReactSharedInternalsClient_default.T, currentTransition = {};
  currentTransition.types = prevTransition !== null ? (
    // If we're a nested transition, we should use the same set as the parent
    // since we're conceptually always joined into the same entangled transition.
    // In practice, this only matters if we add transition types in the inner
    // without setting state. In that case, the inner transition can finish
    // without waiting for the outer.
    prevTransition.types
  ) : null, !1, !1, ReactSharedInternalsClient_default.T = currentTransition;
  try {
    let returnValue = scope(), onStartTransitionFinish = ReactSharedInternalsClient_default.S;
    onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue), typeof returnValue == "object" && // $FlowFixMe[invalid-compare]
    returnValue !== null && typeof returnValue.then == "function" && returnValue.then(noop, reportGlobalError_default);
  } catch (error) {
    reportGlobalError_default(error);
  } finally {
    prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternalsClient_default.T = prevTransition;
  }
}

// ../facebook/react/packages/react/src/ReactTransitionType.js
function addTransitionType(type) {
  if (!0) {
    let transition = ReactSharedInternalsClient_default.T;
    if (transition !== null) {
      let transitionTypes = transition.types;
      transitionTypes === null ? transition.types = [type] : transitionTypes.indexOf(type) === -1 && transitionTypes.push(type);
    } else
      startTransition(addTransitionType.bind(null, type));
  }
}

// ../facebook/react/packages/react/src/ReactCompilerRuntime.js
var ReactCompilerRuntime_exports = {};
__export(ReactCompilerRuntime_exports, {
  c: () => useMemoCache
});

// ../facebook/react/packages/react/src/ReactChildren.js
var SEPARATOR = ".", SUBSEPARATOR = ":";
function escape(key) {
  let escapeRegex = /[=:]/g, escaperLookup = {
    "=": "=0",
    ":": "=2"
  };
  return "$" + key.replace(escapeRegex, function(match) {
    return escaperLookup[match];
  });
}
var userProvidedKeyEscapeRegex = /\/+/g;
function escapeUserProvidedKey(text) {
  return text.replace(userProvidedKeyEscapeRegex, "$&/");
}
function getElementKey(element, index) {
  return typeof element == "object" && element !== null && element.key != null ? escape("" + element.key) : index.toString(36);
}
function resolveThenable(thenable) {
  switch (thenable.status) {
    case "fulfilled":
      return thenable.value;
    case "rejected":
      throw thenable.reason;
    default: {
      if (typeof thenable.status == "string")
        thenable.then(noop, noop);
      else {
        let pendingThenable = thenable;
        pendingThenable.status = "pending", pendingThenable.then(
          (fulfilledValue) => {
            if (thenable.status === "pending") {
              let fulfilledThenable = thenable;
              fulfilledThenable.status = "fulfilled", fulfilledThenable.value = fulfilledValue;
            }
          },
          (error) => {
            if (thenable.status === "pending") {
              let rejectedThenable = thenable;
              rejectedThenable.status = "rejected", rejectedThenable.reason = error;
            }
          }
        );
      }
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenable.reason;
      }
    }
  }
  throw thenable;
}
function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
  let type = typeof children;
  (type === "undefined" || type === "boolean") && (children = null);
  let invokeCallback = !1;
  if (children === null)
    invokeCallback = !0;
  else
    switch (type) {
      case "bigint":
      case "string":
      case "number":
        invokeCallback = !0;
        break;
      case "object":
        switch (children.$$typeof) {
          case REACT_ELEMENT_TYPE:
          case REACT_PORTAL_TYPE:
            invokeCallback = !0;
            break;
          case REACT_LAZY_TYPE:
            let payload = children._payload, init = children._init;
            return mapIntoArray(
              init(payload),
              array,
              escapedPrefix,
              nameSoFar,
              callback
            );
        }
    }
  if (invokeCallback) {
    let child2 = children, mappedChild = callback(child2), childKey = nameSoFar === "" ? SEPARATOR + getElementKey(child2, 0) : nameSoFar;
    if (isArray_default(mappedChild)) {
      let escapedChildKey = "";
      childKey != null && (escapedChildKey = escapeUserProvidedKey(childKey) + "/"), mapIntoArray(mappedChild, array, escapedChildKey, "", (c) => c);
    } else mappedChild != null && (isValidElement(mappedChild) && (mappedChild = cloneAndReplaceKey(
      mappedChild,
      // Keep both the (mapped) and old keys if they differ, just as
      // traverseAllChildren used to do for objects as children
      escapedPrefix + // $FlowFixMe[incompatible-type] Flow incorrectly thinks React.Portal doesn't have a key
      (mappedChild.key != null && (!child2 || child2.key !== mappedChild.key) ? escapeUserProvidedKey(
        // $FlowFixMe[unsafe-addition]
        "" + mappedChild.key
        // eslint-disable-line react-internal/safe-string-coercion
      ) + "/" : "") + childKey
    )), array.push(mappedChild));
    return 1;
  }
  let child, nextName, subtreeCount = 0, nextNamePrefix = nameSoFar === "" ? SEPARATOR : nameSoFar + SUBSEPARATOR;
  if (isArray_default(children))
    for (let i = 0; i < children.length; i++)
      child = children[i], nextName = nextNamePrefix + getElementKey(child, i), subtreeCount += mapIntoArray(
        child,
        array,
        escapedPrefix,
        nextName,
        callback
      );
  else {
    let iteratorFn = getIteratorFn(children);
    if (typeof iteratorFn == "function") {
      let iterableChildren = children, iterator = iteratorFn.call(iterableChildren), step, ii = 0;
      for (; !(step = iterator.next()).done; )
        child = step.value, nextName = nextNamePrefix + getElementKey(child, ii++), subtreeCount += mapIntoArray(
          child,
          array,
          escapedPrefix,
          nextName,
          callback
        );
    } else if (type === "object") {
      if (typeof children.then == "function")
        return mapIntoArray(
          resolveThenable(children),
          array,
          escapedPrefix,
          nameSoFar,
          callback
        );
      let childrenString = String(children);
      throw new Error(
        `Objects are not valid as a React child (found: ${childrenString === "[object Object]" ? "object with keys {" + Object.keys(children).join(", ") + "}" : childrenString}). If you meant to render a collection of children, use an array instead.`
      );
    }
  }
  return subtreeCount;
}
function mapChildren(children, func, context) {
  if (children == null)
    return children;
  let result = [], count = 0;
  return mapIntoArray(children, result, "", "", function(child) {
    return func.call(context, child, count++);
  }), result;
}
function countChildren(children) {
  let n = 0;
  return mapChildren(children, () => {
    n++;
  }), n;
}
function forEachChildren(children, forEachFunc, forEachContext) {
  mapChildren(
    children,
    // $FlowFixMe[missing-this-annot]
    function() {
      forEachFunc.apply(this, arguments);
    },
    forEachContext
  );
}
function toArray(children) {
  return mapChildren(children, (child) => child) || [];
}
function onlyChild(children) {
  if (!isValidElement(children))
    throw new Error(
      "React.Children.only expected to receive a single React element child."
    );
  return children;
}

// ../facebook/react/packages/react/src/ReactClient.js
var Children = {
  map: mapChildren,
  forEach: forEachChildren,
  count: countChildren,
  toArray,
  only: onlyChild
};

// ../facebook/react/packages/react/index.stable.js
var index_stable_exports = {};
__export(index_stable_exports, {
  Activity: () => REACT_ACTIVITY_TYPE,
  Children: () => Children,
  Component: () => Component,
  Fragment: () => REACT_FRAGMENT_TYPE,
  Profiler: () => REACT_PROFILER_TYPE,
  PureComponent: () => PureComponent,
  StrictMode: () => REACT_STRICT_MODE_TYPE,
  Suspense: () => REACT_SUSPENSE_TYPE,
  ViewTransition: () => REACT_VIEW_TRANSITION_TYPE,
  __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: () => ReactSharedInternalsClient_default,
  __COMPILER_RUNTIME: () => ReactCompilerRuntime_exports,
  addTransitionType: () => addTransitionType,
  cache: () => cache2,
  cacheSignal: () => cacheSignal2,
  cloneElement: () => cloneElement,
  createContext: () => createContext,
  createElement: () => createElement,
  createRef: () => createRef,
  forwardRef: () => forwardRef,
  isValidElement: () => isValidElement,
  lazy: () => lazy,
  memo: () => memo,
  startTransition: () => startTransition,
  unstable_useCacheRefresh: () => useCacheRefresh,
  use: () => use,
  useActionState: () => useActionState,
  useCallback: () => useCallback,
  useContext: () => useContext,
  useDebugValue: () => useDebugValue,
  useDeferredValue: () => useDeferredValue,
  useEffect: () => useEffect,
  useEffectEvent: () => useEffectEvent,
  useId: () => useId,
  useImperativeHandle: () => useImperativeHandle,
  useInsertionEffect: () => useInsertionEffect,
  useLayoutEffect: () => useLayoutEffect,
  useMemo: () => useMemo,
  useOptimistic: () => useOptimistic,
  useReducer: () => useReducer,
  useRef: () => useRef,
  useState: () => useState,
  useSyncExternalStore: () => useSyncExternalStore,
  useTransition: () => useTransition,
  version: () => ReactVersion_default
});

export {
  Component,
  PureComponent,
  createRef,
  createContext,
  lazy,
  forwardRef,
  memo,
  cache2 as cache,
  cacheSignal2 as cacheSignal,
  useContext,
  useState,
  useReducer,
  useRef,
  useEffect,
  useInsertionEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
  useImperativeHandle,
  useDebugValue,
  useTransition,
  useDeferredValue,
  useId,
  useSyncExternalStore,
  useCacheRefresh,
  use,
  useEffectEvent,
  useOptimistic,
  useActionState,
  reportGlobalError_default,
  startTransition,
  addTransitionType,
  ReactCompilerRuntime_exports,
  Children,
  index_stable_exports
};
