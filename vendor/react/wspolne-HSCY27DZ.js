/* React 19.3.1, github.com/facebook/react, licencja MIT (plik LICENSE obok). Złożone z kodu źródłowego skryptem zloz.mjs */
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
  REACT_SUSPENSE_LIST_TYPE,
  REACT_SUSPENSE_TYPE,
  REACT_TRACING_MARKER_TYPE,
  REACT_VIEW_TRANSITION_TYPE
} from "./wspolne-K4VFGEN4.js";

// ../facebook/react/packages/shared/getComponentNameFromType.js
function getWrappedName(outerType, innerType, wrapperName) {
  let displayName = outerType.displayName;
  if (displayName)
    return displayName;
  let functionName = innerType.displayName || innerType.name || "";
  return functionName !== "" ? `${wrapperName}(${functionName})` : wrapperName;
}
function getContextName(type) {
  return type.displayName || "Context";
}
var REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference");
function getComponentNameFromType(type) {
  if (type == null)
    return null;
  if (typeof type == "function")
    return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
  if (typeof type == "string")
    return type;
  switch (type) {
    case REACT_FRAGMENT_TYPE:
      return "Fragment";
    case REACT_PROFILER_TYPE:
      return "Profiler";
    case REACT_STRICT_MODE_TYPE:
      return "StrictMode";
    case REACT_SUSPENSE_TYPE:
      return "Suspense";
    case REACT_SUSPENSE_LIST_TYPE:
      return "SuspenseList";
    case REACT_ACTIVITY_TYPE:
      return "Activity";
    case REACT_VIEW_TRANSITION_TYPE:
      if (!0)
        return "ViewTransition";
    // Fall through
    case REACT_TRACING_MARKER_TYPE:
      if (!1)
        return "TracingMarker";
  }
  if (typeof type == "object")
    switch (type.$$typeof) {
      case REACT_PORTAL_TYPE:
        return "Portal";
      case REACT_CONTEXT_TYPE:
        return getContextName(type);
      case REACT_CONSUMER_TYPE:
        return getContextName(type._context) + ".Consumer";
      case REACT_FORWARD_REF_TYPE:
        return getWrappedName(type, type.render, "ForwardRef");
      case REACT_MEMO_TYPE:
        let outerName = type.displayName || null;
        return outerName !== null ? outerName : getComponentNameFromType(type.type) || "Memo";
      case REACT_LAZY_TYPE: {
        let lazyComponent = type, payload = lazyComponent._payload, init = lazyComponent._init;
        try {
          return getComponentNameFromType(init(payload));
        } catch {
          return null;
        }
      }
    }
  return null;
}

// ../facebook/react/packages/shared/hasOwnProperty.js
var hasOwnProperty = Object.prototype.hasOwnProperty, hasOwnProperty_default = hasOwnProperty;

// ../facebook/react/packages/shared/assign.js
var assign = Object.assign, assign_default = assign;

// ../facebook/react/packages/shared/isArray.js
var isArrayImpl = Array.isArray;
function isArray(a) {
  return isArrayImpl(a);
}
var isArray_default = isArray;

// ../facebook/react/packages/react/src/jsx/ReactJSXElement.js
function getOwner() {
  return null;
}
function hasValidRef(config) {
  return config.ref !== void 0;
}
function hasValidKey(config) {
  return config.key !== void 0;
}
function ReactElement(type, key, props, owner, debugStack, debugTask) {
  let refProp = props.ref, ref = refProp !== void 0 ? refProp : null, element;
  return element = {
    // This tag allows us to uniquely identify this as a React Element
    $$typeof: REACT_ELEMENT_TYPE,
    // Built-in properties that belong on the element
    type,
    key,
    ref,
    props
  }, element;
}
function jsxProd(type, config, maybeKey) {
  let key = null;
  maybeKey !== void 0 && (key = "" + maybeKey), hasValidKey(config) && (key = "" + config.key);
  let props;
  if (!("key" in config))
    props = config;
  else {
    props = {};
    for (let propName in config)
      propName !== "key" && (props[propName] = config[propName]);
  }
  return ReactElement(type, key, props, getOwner(), void 0, void 0);
}
function createElement(type, config, children) {
  let propName, props = {}, key = null;
  if (config != null) {
    hasValidKey(config) && (key = "" + config.key);
    for (propName in config)
      hasOwnProperty_default.call(config, propName) && // Skip over reserved prop names
      propName !== "key" && // Even though we don't use these anymore in the runtime, we don't want
      // them to appear as props, so in createElement we filter them out.
      // We don't have to do this in the jsx() runtime because the jsx()
      // transform never passed these as props; it used separate arguments.
      propName !== "__self" && propName !== "__source" && (props[propName] = config[propName]);
  }
  let childrenLength = arguments.length - 2;
  if (childrenLength === 1)
    props.children = children;
  else if (childrenLength > 1) {
    let childArray = Array(childrenLength);
    for (let i = 0; i < childrenLength; i++)
      childArray[i] = arguments[i + 2];
    props.children = childArray;
  }
  if (type && type.defaultProps) {
    let defaultProps = type.defaultProps;
    for (propName in defaultProps)
      props[propName] === void 0 && (props[propName] = defaultProps[propName]);
  }
  let trackActualOwner = !1;
  return ReactElement(
    type,
    key,
    props,
    getOwner(),
    !1,
    !1
  );
}
function cloneAndReplaceKey(oldElement, newKey) {
  return ReactElement(
    oldElement.type,
    newKey,
    oldElement.props,
    void 0,
    !1,
    !1
  );
}
function cloneElement(element, config, children) {
  if (element == null)
    throw new Error(
      `The argument must be a React element, but you passed ${element}.`
    );
  let propName, props = assign_default({}, element.props), key = element.key, owner;
  if (config != null) {
    hasValidRef(config) && (owner = void 0), hasValidKey(config) && (key = "" + config.key);
    for (propName in config)
      hasOwnProperty_default.call(config, propName) && // Skip over reserved prop names
      propName !== "key" && // ...and maybe these, too, though we currently rely on them for
      // warnings and debug information in dev. Need to decide if we're OK
      // with dropping them. In the jsx() runtime it's not an issue because
      // the data gets passed as separate arguments instead of props, but
      // it would be nice to stop relying on them entirely so we can drop
      // them from the internal Fiber field.
      propName !== "__self" && propName !== "__source" && // Undefined `ref` is ignored by cloneElement. We treat it the same as
      // if the property were missing. This is mostly for
      // backwards compatibility.
      !(propName === "ref" && config.ref === void 0) && (props[propName] = config[propName]);
  }
  let childrenLength = arguments.length - 2;
  if (childrenLength === 1)
    props.children = children;
  else if (childrenLength > 1) {
    let childArray = Array(childrenLength);
    for (let i = 0; i < childrenLength; i++)
      childArray[i] = arguments[i + 2];
    props.children = childArray;
  }
  let clonedElement = ReactElement(
    element.type,
    key,
    props,
    owner,
    !1,
    !1
  );
  for (let i = 2; i < arguments.length; i++)
    arguments[i];
  return clonedElement;
}
function isValidElement(object) {
  return typeof object == "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
}

export {
  assign_default,
  isArray_default,
  getComponentNameFromType,
  hasOwnProperty_default,
  jsxProd,
  createElement,
  cloneAndReplaceKey,
  cloneElement,
  isValidElement
};
